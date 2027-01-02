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
