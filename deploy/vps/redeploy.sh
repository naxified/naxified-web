#!/usr/bin/env bash
# The only command the GitHub deploy key may run (forced in authorized_keys): pull the latest naxified-web
# image, restart that one container on it, and make sure the gateway serves it.
set -euo pipefail
cd /opt/naxified-web
docker compose pull -q
docker compose up -d
/opt/naxified-web/bin/naxified-gateway.sh
