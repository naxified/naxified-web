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
