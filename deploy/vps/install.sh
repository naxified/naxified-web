#!/usr/bin/env bash
# One-time setup on the VPS, as root. Generated from the files next to it (deploy/vps); paste it whole.
# 1. installs the gateway guard and the redeploy command for naxified-web,
# 2. runs the guard every minute (systemd timer) and once now, which puts naxified.softech.agency back,
# 3. replaces the GitHub deploy key: the new private key stays in /root/naxified-deploy and is NOT printed.
# It touches no other project: the guard only adds naxified's block to the gateway after nginx -t passes.
set -euo pipefail
install -d -m 755 /opt/naxified-web/bin

cat > /opt/naxified-web/bin/naxified-gateway.sh <<'NAXIFIED_EOF'
#!/usr/bin/env bash
# Keeps the VPS's shared gateway nginx (the hatim_backend project's container) serving naxified-web.
#
# The gateway belongs to another project. Every hatim deploy puts its own docker-compose.yml back and
# recreates the container, which drops anything other projects added. Instead of editing hatim's files,
# this copies naxified's server blocks into the running gateway and reloads it, only when one is missing or
# out of date, and only after `nginx -t` passes; if the test fails it takes that block out again, so the
# other sites are never left with a broken config. naxified-gateway-watch runs it the moment the gateway
# starts, a systemd timer runs it every minute in case the watcher is down, and the deploy runs it after each
# redeploy. Safe to run any number of times.
#
# It also asks the gateway for each name and compares the certificate it really serves with the one on disk:
# on 2 Jan 2027 naxified.com answered with another project's certificate and page while the gateway was being
# recreated, so "the file is there" is not proof that nginx has loaded it.
#
# Each block below is "file in /opt/naxified-web/nginx | certificate it needs (- for none)". A block whose
# certificate is not in the gateway yet is left out (and taken out if it was there), so the production
# HTTPS block loads by itself once the naxified.com certificate exists.
set -euo pipefail

GATEWAY="${GATEWAY:-hatim_backend-nginx-1}"
NETWORK="${NETWORK:-hatim_backend_default}"
GATEWAY_ADDR="${GATEWAY_ADDR:-127.0.0.1:443}"
APPS="naxified-web naxified-web-prod"
SRC_DIR=/opt/naxified-web/nginx
BLOCKS="
naxified.com.conf|naxified.softech.agency
naxified-prod-http.conf|-
naxified-prod-https.conf|naxified.com
"

log() { logger -t naxified-gateway -- "$*" 2>/dev/null || true; echo "naxified-gateway: $*"; }
# nginx writes its pid file a moment after the container starts, and a reload before that fails: try for 10s.
reload() {
  for _ in $(seq 1 40); do
    docker exec "$GATEWAY" nginx -s reload >/dev/null 2>&1 && return 0
    sleep 0.25
  done
  return 1
}
# True when the gateway serves the certificate on disk for this name, or when that cannot be checked.
serves() {
  command -v openssl >/dev/null || return 0
  local want got
  want="$(docker exec "$GATEWAY" cat "/etc/letsencrypt/live/$1/fullchain.pem" 2>/dev/null | openssl x509 -noout -fingerprint -sha256 2>/dev/null)" || return 0
  got="$(timeout 5 openssl s_client -connect "$GATEWAY_ADDR" -servername "$1" </dev/null 2>/dev/null | openssl x509 -noout -fingerprint -sha256 2>/dev/null)" || true
  [ "$got" = "$want" ]
}
running() { [ "$(docker inspect -f '{{.State.Running}}' "$1" 2>/dev/null)" = "true" ]; }

# The watcher, the timer and the deploy can ask at the same moment: one at a time.
exec 9>"${LOCK:-/run/lock/naxified-gateway.lock}"
flock -w 60 9 || { log "another run is still busy; leaving it to that one"; exit 0; }

running "$GATEWAY" || { log "gateway $GATEWAY is not running; nothing to do"; exit 0; }

# The gateway reaches the apps by name on the hatim network; a hatim deploy can recreate that network.
for app in $APPS; do
  if running "$app" && ! docker inspect -f '{{range $n, $_ := .NetworkSettings.Networks}}{{$n}} {{end}}' "$app" | grep -qw "$NETWORK"; then
    docker network connect "$NETWORK" "$app"
    log "reconnected $app to $NETWORK"
  fi
done

changed=0
failed=0
served=""
for entry in $BLOCKS; do
  file="${entry%%|*}"
  cert="${entry#*|}"
  src="$SRC_DIR/$file"
  dst="/etc/nginx/conf.d/$file"
  [ -f "$src" ] || continue

  if [ "$cert" != "-" ] && ! docker exec "$GATEWAY" test -f "/etc/letsencrypt/live/$cert/fullchain.pem"; then
    if docker exec "$GATEWAY" test -f "$dst"; then
      docker exec "$GATEWAY" rm -f "$dst"
      changed=1
      log "no certificate for $cert; took $file out"
    fi
    continue
  fi

  [ "$cert" = "-" ] || served="$served $cert"

  # Already serving the current block: nothing to do (the usual case, every minute).
  if docker exec "$GATEWAY" cat "$dst" 2>/dev/null | cmp -s - "$src"; then
    continue
  fi

  # Keep the version the gateway has now, to put back if the new one does not pass nginx -t.
  prev="$(mktemp)"
  had_prev=0
  if docker exec "$GATEWAY" cat "$dst" > "$prev" 2>/dev/null; then had_prev=1; fi

  docker cp "$src" "$GATEWAY:$dst"
  if docker exec "$GATEWAY" nginx -t >/dev/null 2>&1; then
    changed=1
    log "loaded $file into $GATEWAY"
  else
    if [ "$had_prev" = 1 ]; then
      docker cp "$prev" "$GATEWAY:$dst"
      log "nginx -t failed with the new $file; put the previous one back, the other sites are untouched"
    else
      docker exec "$GATEWAY" rm -f "$dst"
      log "nginx -t failed with $file; removed it again, the other sites are untouched"
    fi
    failed=1
  fi
  rm -f "$prev"
done

# The blocks are in place, but is nginx using them? A reload that failed, or a renewed certificate, shows here.
if [ "$changed" = 0 ]; then
  for name in $served; do
    if ! serves "$name"; then
      changed=1
      log "the gateway does not serve the certificate of $name; reloading"
      break
    fi
  done
fi

if [ "$changed" = 1 ]; then
  if ! docker exec "$GATEWAY" nginx -t >/dev/null 2>&1; then
    log "nginx -t fails after the changes; not reloading"
    failed=1
  elif reload; then
    log "gateway reloaded"
  else
    log "the gateway did not take the reload; the next run tries again"
    failed=1
  fi
fi

exit "$failed"
NAXIFIED_EOF
chmod 755 /opt/naxified-web/bin/naxified-gateway.sh

cat > /opt/naxified-web/bin/naxified-gateway-watch.sh <<'NAXIFIED_EOF'
#!/usr/bin/env bash
# Puts naxified's blocks back the moment the shared gateway starts, instead of up to a minute later.
#
# Every deploy of the gateway's own project recreates its container without naxified's blocks. Until they are
# back, naxified.com answers with another project's certificate, and browsers say "Your connection is not
# private" (seen 15 Dec 2026 and 2 Jan 2027). This listens to Docker and runs naxified-gateway.sh on each start.
# The one-minute timer stays as the safety net. It only reads Docker's events; it changes nothing itself.
set -uo pipefail

GATEWAY="${GATEWAY:-hatim_backend-nginx-1}"
GUARD="${GUARD:-/opt/naxified-web/bin/naxified-gateway.sh}"

# Listen first, then check once, so a start in between is not missed. Compose can start a container under a
# temporary name and rename it, so a rename counts too. If Docker restarts, this ends and systemd starts it again.
docker events --filter type=container --filter event=start --filter event=rename \
  --format '{{.Actor.Attributes.name}}' | {
  "$GUARD" </dev/null || true
  while read -r name; do
    [ "$name" = "$GATEWAY" ] || continue
    "$GUARD" </dev/null || true
  done
}
exit 1
NAXIFIED_EOF
chmod 755 /opt/naxified-web/bin/naxified-gateway-watch.sh

cat > /etc/systemd/system/naxified-gateway-watch.service <<'NAXIFIED_EOF'
[Unit]
Description=Put naxified back the moment the shared gateway starts
After=docker.service
Wants=docker.service
StartLimitIntervalSec=0

[Service]
ExecStart=/opt/naxified-web/bin/naxified-gateway-watch.sh
Restart=always
RestartSec=2

[Install]
WantedBy=multi-user.target
NAXIFIED_EOF
chmod 644 /etc/systemd/system/naxified-gateway-watch.service


cat > /opt/naxified-web/bin/redeploy.sh <<'NAXIFIED_EOF'
#!/usr/bin/env bash
# The only command the GitHub deploy key may run (forced in authorized_keys). What the workflow asks for
# arrives in SSH_ORIGINAL_COMMAND and is matched against a fixed list, never run:
#   "redeploy" or "redeploy staging"  -> /opt/naxified-web            (naxified-web, the feat/home-page image)
#   "redeploy production"             -> /opt/naxified-web/production  (naxified-web-prod, the main image)
# It pulls that one image, restarts that one container, waits until it is healthy and makes sure the
# gateway serves it. Production also gets or renews its certificate here.
#
# Rollback: before pulling it notes the image the container runs now. If the new one is not healthy within two
# minutes, it puts that image back under the same tag, starts it again and still exits 1, so the deploy shows
# red while the site keeps running the last good version. Nothing is pushed to the registry; the next good
# deploy pulls the tag again.
set -euo pipefail

case "${SSH_ORIGINAL_COMMAND:-redeploy}" in
  "redeploy" | "redeploy staging") dir=/opt/naxified-web; app=naxified-web ;;
  "redeploy production") dir=/opt/naxified-web/production; app=naxified-web-prod ;;
  *) echo "unknown command" >&2; exit 2 ;;
esac

# Waits up to two minutes for the container's HEALTHCHECK (/api/health) to say healthy. Stops early on unhealthy.
wait_healthy() {
  status=missing
  for _ in $(seq 1 40); do
    status="$(docker inspect -f '{{.State.Health.Status}}' "$app" 2>/dev/null || echo missing)"
    case "$status" in healthy | unhealthy) break ;; esac
    sleep 3
  done
  [ "$status" = healthy ]
}

cd "$dir"
# The image the running container was started from: the last good version. And the tag compose starts it from
# (IMAGE in .env), which a rollback points back at that image.
prev_id="$(docker inspect -f '{{.Image}}' "$app" 2>/dev/null || true)"
ref="$(docker compose config --images | head -n 1)"

docker compose pull -q
docker compose up -d

if ! wait_healthy; then
  echo "$app is $status after the redeploy" >&2
  new_id="$(docker inspect -f '{{.Image}}' "$app" 2>/dev/null || true)"
  if [ -n "$prev_id" ] && [ -n "$ref" ] && [ "$prev_id" != "$new_id" ]; then
    echo "rolling $app back to the image it ran before (${prev_id:7:12})" >&2
    docker tag "$prev_id" "$ref"
    docker compose up -d
    if wait_healthy; then
      echo "$app is back on the previous version and healthy; the new version was not kept" >&2
      /opt/naxified-web/bin/naxified-gateway.sh || true
    else
      echo "$app is $status on the previous version too; look at: docker logs $app" >&2
    fi
  fi
  exit 1
fi

/opt/naxified-web/bin/naxified-gateway.sh
if [ "$app" = naxified-web-prod ]; then
  /opt/naxified-web/bin/naxified-certs.sh || echo "certificate step failed; the site itself is up" >&2
fi
echo "$app is healthy"
NAXIFIED_EOF
chmod 755 /opt/naxified-web/bin/redeploy.sh

cat > /etc/systemd/system/naxified-gateway.service <<'NAXIFIED_EOF'
[Unit]
Description=Keep the shared gateway nginx serving naxified-web
After=docker.service
Requires=docker.service

[Service]
Type=oneshot
ExecStart=/opt/naxified-web/bin/naxified-gateway.sh
NAXIFIED_EOF
chmod 644 /etc/systemd/system/naxified-gateway.service

cat > /etc/systemd/system/naxified-gateway.timer <<'NAXIFIED_EOF'
[Unit]
Description=Check every minute that the gateway serves naxified-web

[Timer]
OnBootSec=1min
OnUnitActiveSec=1min
AccuracySec=10s

[Install]
WantedBy=timers.target
NAXIFIED_EOF
chmod 644 /etc/systemd/system/naxified-gateway.timer

systemctl daemon-reload
systemctl enable --now naxified-gateway-watch.service
systemctl enable --now naxified-gateway.timer
/opt/naxified-web/bin/naxified-gateway.sh || echo "!! the guard could not load the naxified block yet; its message is above"

# New deploy key; the old one is removed from authorized_keys. Only the forced command can run with it.
sed -i "/github-deploy-naxified-web/d" /root/.ssh/authorized_keys
rm -f /root/naxified-deploy /root/naxified-deploy.pub
ssh-keygen -q -t ed25519 -N "" -C github-deploy-naxified-web -f /root/naxified-deploy
echo "restrict,command=\"/opt/naxified-web/bin/redeploy.sh\" $(cat /root/naxified-deploy.pub)" >> /root/.ssh/authorized_keys

echo; echo "== check"
systemctl is-active naxified-gateway.timer
grep -c github-deploy-naxified-web /root/.ssh/authorized_keys
# right after a reload nginx can answer a few more requests with the old config, so give it a moment
for i in 1 2 3 4 5 6; do
  curl -fsS --resolve naxified.softech.agency:443:127.0.0.1 https://naxified.softech.agency/api/health && break
  sleep 3
done
echo
echo "Done. Now copy the new private key (cat /root/naxified-deploy) into the VPS_SSH_KEY secret yourself, then rm /root/naxified-deploy."
