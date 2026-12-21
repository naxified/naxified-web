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
