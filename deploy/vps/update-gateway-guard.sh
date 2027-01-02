#!/usr/bin/env bash
# Updates only the gateway guard on the VPS and adds the watcher. Run as root on the VPS; safe to run again.
# It does not restart any container, and does not touch DNS, the deploy key or the other projects. The old
# guard is kept beside the new one as naxified-gateway.sh.bak. Undo:
#   systemctl disable --now naxified-gateway-watch; mv /opt/naxified-web/bin/naxified-gateway.sh{.bak,}
set -euo pipefail

[ -f /opt/naxified-web/bin/naxified-gateway.sh ] || { echo "naxified is not installed here" >&2; exit 1; }
[ -f /opt/naxified-web/bin/naxified-gateway.sh.bak ] || cp -p /opt/naxified-web/bin/naxified-gateway.sh{,.bak}

cat > /opt/naxified-web/bin/naxified-gateway.sh.new <<'NAXIFIED_EOF'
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
chmod 755 /opt/naxified-web/bin/naxified-gateway.sh.new
mv /opt/naxified-web/bin/naxified-gateway.sh.new /opt/naxified-web/bin/naxified-gateway.sh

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

systemctl daemon-reload
systemctl enable naxified-gateway-watch.service
systemctl restart naxified-gateway-watch.service

echo; echo "== check"
/opt/naxified-web/bin/naxified-gateway.sh && echo "guard ok"
systemctl is-active naxified-gateway-watch.service naxified-gateway.timer
for name in naxified.com naxified.softech.agency; do
  curl -fsS -o /dev/null --resolve "$name:443:127.0.0.1" "https://$name/" && echo "$name: certificate and page ok"
done
echo; echo "== what the guard did lately (each \"loaded\" is a time the gateway had lost naxified)"
journalctl -t naxified-gateway --since "-20 days" --no-pager | grep -v "gateway reloaded" | tail -n 40 || true
