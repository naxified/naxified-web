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
