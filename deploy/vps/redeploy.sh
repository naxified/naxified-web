#!/usr/bin/env bash
# The only command the GitHub deploy key may run (forced in authorized_keys). What the workflow asks for
# arrives in SSH_ORIGINAL_COMMAND and is matched against a fixed list, never run:
#   "redeploy" or "redeploy staging"  -> /opt/naxified-web            (naxified-web, the feat/home-page image)
#   "redeploy production"             -> /opt/naxified-web/production  (naxified-web-prod, the main image)
# It pulls that one image, restarts that one container, waits until it is healthy and makes sure the
# gateway serves it. Production also gets or renews its certificate here.
set -euo pipefail

case "${SSH_ORIGINAL_COMMAND:-redeploy}" in
  "redeploy" | "redeploy staging") dir=/opt/naxified-web; app=naxified-web ;;
  "redeploy production") dir=/opt/naxified-web/production; app=naxified-web-prod ;;
  *) echo "unknown command" >&2; exit 2 ;;
esac

cd "$dir"
docker compose pull -q
docker compose up -d

# The image has a HEALTHCHECK on /api/health; give it up to two minutes.
for _ in $(seq 1 40); do
  status="$(docker inspect -f '{{.State.Health.Status}}' "$app" 2>/dev/null || echo missing)"
  [ "$status" = healthy ] && break
  sleep 3
done
if [ "$status" != healthy ]; then
  echo "$app is $status after the redeploy" >&2
  exit 1
fi

/opt/naxified-web/bin/naxified-gateway.sh
if [ "$app" = naxified-web-prod ]; then
  /opt/naxified-web/bin/naxified-certs.sh || echo "certificate step failed; the site itself is up" >&2
fi
echo "$app is healthy"
