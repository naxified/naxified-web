#!/usr/bin/env bash
# One-time production setup on the VPS, as root. Generated from the files next to it (deploy/vps); paste it whole.
# Adds naxified.com next to staging, inside /opt/naxified-web only:
# 1. a second container, naxified-web-prod (the main image), in /opt/naxified-web/production, same limits as staging,
# 2. its gateway blocks: port 80 now (only naxified.com, which still points at Hostinger), HTTPS once its certificate exists,
# 3. the hourly certificate timer, which only ever touches naxified's own certificates,
# 4. the redeploy command for "redeploy production". The deploy key and staging stay as they are.
# It does not touch DNS, the other products, their files or the gateway's own config. Safe to run again.
set -euo pipefail
[ -f /opt/naxified-web/.env ] || { echo "staging is not set up in /opt/naxified-web; stopping"; exit 1; }
install -d -m 755 /opt/naxified-web/production /opt/naxified-web/nginx /opt/naxified-web/bin
cat > /opt/naxified-web/production/docker-compose.yml <<'NAXIFIED_EOF'
# Naxified production (naxified.com). Own compose project and container, next to staging in
# /opt/naxified-web; joins the hatim gateway network so the nginx container that holds :80/:443 reaches it
# by name. No published ports. Same limits as staging, so it can never take memory or CPU from the
# other products. To roll back, set IMAGE in .env to a sha-xxxxxxx tag and run `docker compose up -d`.
name: naxified-prod
services:
  web:
    image: ${IMAGE}
    container_name: naxified-web-prod
    restart: unless-stopped
    env_file: .env
    environment:
      NODE_ENV: production
      PORT: "3000"
      HOSTNAME: 0.0.0.0
    expose:
      - "3000"
    networks:
      - proxy
    security_opt:
      - no-new-privileges:true
    cap_drop:
      - ALL
    deploy:
      resources:
        limits:
          memory: 512M
          cpus: "0.5"
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"
networks:
  proxy:
    name: hatim_backend_default
    external: true
NAXIFIED_EOF
chmod 644 /opt/naxified-web/production/docker-compose.yml
cat > /opt/naxified-web/nginx/naxified-prod-http.conf <<'NAXIFIED_EOF'
# Naxified production, port 80: certificate checks, then everything to https://naxified.com.
server {
    listen 80;
    server_name naxified.com www.naxified.com;
    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }
    location / {
        return 301 https://naxified.com$request_uri;
    }
}
NAXIFIED_EOF
chmod 644 /opt/naxified-web/nginx/naxified-prod-http.conf
cat > /opt/naxified-web/nginx/naxified-prod-https.conf <<'NAXIFIED_EOF'
# Naxified production, naxified.com. Loaded by naxified-gateway.sh only once the naxified.com
# certificate exists. Unlike staging there is no X-Robots-Tag: this is the site search engines index.
limit_req_zone $binary_remote_addr zone=naxified_prod_img:10m rate=10r/s;

# www.naxified.com -> naxified.com, the one canonical host.
server {
    listen 443 ssl;
    http2 on;
    server_name www.naxified.com;
    ssl_certificate /etc/letsencrypt/live/naxified.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/naxified.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_session_timeout 1d;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384:ECDHE-ECDSA-CHACHA20-POLY1305:ECDHE-RSA-CHACHA20-POLY1305;
    ssl_prefer_server_ciphers off;
    ssl_session_tickets off;
    # The redirect never reaches the site, so it carries the site's HSTS policy itself.
    add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
    return 301 https://naxified.com$request_uri;
}

server {
    listen 443 ssl;
    http2 on;
    server_name naxified.com;
    ssl_certificate /etc/letsencrypt/live/naxified.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/naxified.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_session_timeout 1d;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384:ECDHE-ECDSA-CHACHA20-POLY1305:ECDHE-RSA-CHACHA20-POLY1305;
    ssl_prefer_server_ciphers off;
    ssl_session_tickets off;
    # No Strict-Transport-Security here: the site sends it (next.config.ts), and a second header makes the policy
    # invalid (SSL Labs, security audit 21 Dec 2026).
    client_max_body_size 10m;
    # Variable upstream: if naxified-web-prod is down this host returns 502 and nginx still starts.
    resolver 127.0.0.11 valid=10s ipv6=off;

    location /_next/image {
        limit_req zone=naxified_prod_img burst=80 nodelay;
        limit_req_status 429;
        set $naxified_prod naxified-web-prod;
        proxy_pass http://$naxified_prod:3000;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_connect_timeout 5s;
        proxy_read_timeout 60s;
    }
    location / {
        set $naxified_prod naxified-web-prod;
        proxy_pass http://$naxified_prod:3000;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_connect_timeout 5s;
        proxy_read_timeout 60s;
    }
}
NAXIFIED_EOF
chmod 644 /opt/naxified-web/nginx/naxified-prod-https.conf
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
cat > /opt/naxified-web/bin/naxified-certs.sh <<'NAXIFIED_EOF'
#!/usr/bin/env bash
# Gets and renews naxified's own certificates, and only those (every certbot call names its certificate).
# They live in the gateway's certbot volume, next to the other projects' certificates, which this never
# reads, renews or changes. Validation is HTTP-01 through the gateway: the naxified port 80 blocks serve
# /.well-known/acme-challenge/ from the shared webroot volume.
#
# naxified.com is only requested once both naxified.com and www.naxified.com point at this server, so a
# request never fails on DNS (Let's Encrypt limits failed attempts). Run by a timer every hour and after
# each production redeploy. When a certificate changes it reloads the gateway, after nginx -t passes.
set -euo pipefail

SERVER_IP="${SERVER_IP:-187.127.124.251}"
GATEWAY="${GATEWAY:-hatim_backend-nginx-1}"
CERTBOT_IMAGE="certbot/certbot:v5.10.0"
LIVE=/var/lib/docker/volumes/hatim_backend_certbot_certs/_data/live

log() { logger -t naxified-certs -- "$*" 2>/dev/null || true; echo "naxified-certs: $*"; }
certbot() {
  docker run --rm \
    -v hatim_backend_certbot_certs:/etc/letsencrypt \
    -v hatim_backend_certbot_www:/var/www/certbot \
    "$CERTBOT_IMAGE" "$@"
}
points_here() { getent ahostsv4 "$1" | awk '{print $1}' | sort -u | grep -qx "$SERVER_IP" && \
  [ "$(getent ahostsv4 "$1" | awk '{print $1}' | sort -u | wc -l)" = 1 ]; }
fingerprint() { sha256sum "$LIVE/$1/fullchain.pem" 2>/dev/null | cut -d' ' -f1; }

before="$(fingerprint naxified.com)$(fingerprint naxified.softech.agency)"

if [ ! -f "$LIVE/naxified.com/fullchain.pem" ]; then
  if points_here naxified.com && points_here www.naxified.com; then
    log "naxified.com points here; requesting its certificate"
    certbot certonly --webroot -w /var/www/certbot --cert-name naxified.com \
      -d naxified.com -d www.naxified.com \
      --non-interactive --agree-tos --register-unsafely-without-email --keep-until-expiring
  else
    log "naxified.com or www.naxified.com does not point at $SERVER_IP yet; no certificate requested"
  fi
fi

# Renews only when a certificate is within 30 days of expiry; otherwise certbot does nothing.
for name in naxified.com naxified.softech.agency; do
  [ -f "$LIVE/$name/fullchain.pem" ] || continue
  certbot renew --cert-name "$name" --non-interactive --quiet || log "renewal of $name failed; will retry next hour"
done

after="$(fingerprint naxified.com)$(fingerprint naxified.softech.agency)"
if [ "$before" != "$after" ]; then
  # A new certificate loads the production HTTPS block (the guard) and needs a reload to be served.
  /opt/naxified-web/bin/naxified-gateway.sh || true
  if docker exec "$GATEWAY" nginx -t >/dev/null 2>&1; then
    docker exec "$GATEWAY" nginx -s reload >/dev/null 2>&1
    log "certificate changed; gateway reloaded"
  fi
fi
NAXIFIED_EOF
chmod 755 /opt/naxified-web/bin/naxified-certs.sh
cat > /etc/systemd/system/naxified-certs.service <<'NAXIFIED_EOF'
[Unit]
Description=Get and renew naxified's own certificates
After=docker.service
Requires=docker.service

[Service]
Type=oneshot
ExecStart=/opt/naxified-web/bin/naxified-certs.sh
NAXIFIED_EOF
chmod 644 /etc/systemd/system/naxified-certs.service
cat > /etc/systemd/system/naxified-certs.timer <<'NAXIFIED_EOF'
[Unit]
Description=Check naxified's certificates every hour

[Timer]
OnBootSec=5min
OnUnitActiveSec=1h
RandomizedDelaySec=5min

[Install]
WantedBy=timers.target
NAXIFIED_EOF
chmod 644 /etc/systemd/system/naxified-certs.timer

# Production settings: staging's, with its own image and address. Values are never printed.
if [ ! -f /opt/naxified-web/production/.env ]; then
  umask 077
  { grep -v -E '^(IMAGE|SITE_URL)=' /opt/naxified-web/.env || true
    echo "IMAGE=ghcr.io/naxified/naxified-web:main"
    echo "SITE_URL=https://naxified.com"; } > /opt/naxified-web/production/.env
  chmod 600 /opt/naxified-web/production/.env
fi

systemctl daemon-reload
systemctl enable --now naxified-gateway-watch.service
systemctl enable --now naxified-certs.timer
docker pull -q certbot/certbot:v5.10.0 >/dev/null

echo "== starting production (naxified-web-prod)"
SSH_ORIGINAL_COMMAND="redeploy production" /opt/naxified-web/bin/redeploy.sh

echo; echo "== check"
docker ps --filter name=naxified --format '{{.Names}}  {{.Image}}  {{.Status}}'
systemctl is-active naxified-gateway.timer naxified-certs.timer
docker exec hatim_backend-nginx-1 ls /etc/nginx/conf.d
printf 'naxified.com port 80 (301 expected): '; curl -s -o /dev/null -w '%{http_code}\n' -H 'Host: naxified.com' http://127.0.0.1/
printf 'staging health: '; curl -fsS --resolve naxified.softech.agency:443:127.0.0.1 https://naxified.softech.agency/api/health; echo
printf 'production health (inside the network): '; docker exec hatim_backend-nginx-1 wget -qO- http://naxified-web-prod:3000/api/health; echo
echo "Done. naxified.com still shows the Hostinger site until its DNS is changed."
