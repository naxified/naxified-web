#!/usr/bin/env bash
# Is the live site really ours? Checks each address the way a visitor's browser does: a valid certificate for that
# name with at least 14 days left, and the Naxified page behind it. /api/health alone is not enough: another project
# on the same server answers it with the same {"status":"ok"}.
#
#   bash scripts/check-live.sh [https://naxified.com ...]
#
# Each address gets three tries, 20 seconds apart, so a deploy's short restart is not an alarm. Exits 1 if any fails.
set -uo pipefail

MIN_DAYS=14
[ "$#" -gt 0 ] || set -- https://naxified.com https://www.naxified.com

page="$(mktemp)"
trap 'rm -f "$page"' EXIT

# Prints what is wrong and returns 1, or prints how it is and returns 0.
check() {
  local info expires days
  if ! info="$(curl -fsSL --max-time 20 -o "$page" -w '%{certs}' "$1/" 2>&1)"; then
    echo "$1: $(grep -m1 '^curl:' <<<"$info")"
    return 1
  fi
  if ! grep -q '<title>Naxified' "$page"; then
    echo "$1: another page answers: $(grep -oE -m1 '<title>[^<]{0,80}' "$page" | head -n 1)"
    return 1
  fi
  expires="$(sed -n 's/^Expire date: *//Ip' <<<"$info" | head -n 1)"
  days=$((($(date -d "$expires" +%s 2>/dev/null || echo 0) - $(date +%s)) / 86400))
  if [ "$days" -lt "$MIN_DAYS" ]; then
    echo "$1: the certificate has $days days left (${expires:-no date found})"
    return 1
  fi
  echo "$1: ok, certificate has $days days left"
}

failed=0
for url in "$@"; do
  for try in 1 2 3; do
    if result="$(check "$url")"; then break; fi
    [ "$try" = 3 ] && failed=1 || sleep "${WAIT:-20}"
  done
  echo "$result"
done
exit "$failed"
