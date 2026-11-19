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
# this copies naxified's server block into the running gateway and reloads it, only when it is missing or
# out of date, and only after `nginx -t` passes; if the test fails it takes the block out again, so the
# other sites are never left with a broken config. A systemd timer runs it every minute, and the deploy
# runs it after each redeploy. Safe to run any number of times.
set -euo pipefail

GATEWAY="${GATEWAY:-hatim_backend-nginx-1}"
NETWORK="${NETWORK:-hatim_backend_default}"
APP="${APP:-naxified-web}"
DOMAIN="${DOMAIN:-naxified.softech.agency}"
CONF_SRC="${CONF_SRC:-/opt/naxified-web/nginx/naxified.com.conf}"
CONF_DST="/etc/nginx/conf.d/naxified.com.conf"

log() { logger -t naxified-gateway -- "$*" 2>/dev/null || true; echo "naxified-gateway: $*"; }
running() { [ "$(docker inspect -f '{{.State.Running}}' "$1" 2>/dev/null)" = "true" ]; }

running "$GATEWAY" || { log "gateway $GATEWAY is not running; nothing to do"; exit 0; }
[ -f "$CONF_SRC" ] || { log "missing $CONF_SRC"; exit 1; }

# The gateway reaches the app by name on the hatim network; a hatim deploy can recreate that network.
if running "$APP" && ! docker inspect -f '{{range $n, $_ := .NetworkSettings.Networks}}{{$n}} {{end}}' "$APP" | grep -qw "$NETWORK"; then
  docker network connect "$NETWORK" "$APP"
  log "reconnected $APP to $NETWORK"
fi

# Already serving the current block: nothing to do (the usual case, every minute).
if docker exec "$GATEWAY" cat "$CONF_DST" 2>/dev/null | cmp -s - "$CONF_SRC"; then
  exit 0
fi

# The certificate lives in the gateway's certbot volume, which survives redeploys; without it the block
# could not load, so leave the gateway alone and say why.
if ! docker exec "$GATEWAY" test -f "/etc/letsencrypt/live/$DOMAIN/fullchain.pem"; then
  log "no certificate for $DOMAIN in the gateway; not loading the naxified block"
  exit 1
fi

docker cp "$CONF_SRC" "$GATEWAY:$CONF_DST"
if docker exec "$GATEWAY" nginx -t >/dev/null 2>&1; then
  docker exec "$GATEWAY" nginx -s reload >/dev/null 2>&1
  log "loaded the $DOMAIN block into $GATEWAY"
else
  docker exec "$GATEWAY" rm -f "$CONF_DST"
  log "nginx -t failed with the naxified block; removed it again, the other sites are untouched"
  exit 1
fi
NAXIFIED_EOF
chmod 755 /opt/naxified-web/bin/naxified-gateway.sh

cat > /opt/naxified-web/bin/redeploy.sh <<'NAXIFIED_EOF'
#!/usr/bin/env bash
# The only command the GitHub deploy key may run (forced in authorized_keys): pull the latest naxified-web
# image, restart that one container on it, and make sure the gateway serves it.
set -euo pipefail
cd /opt/naxified-web
docker compose pull -q
docker compose up -d
/opt/naxified-web/bin/naxified-gateway.sh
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
