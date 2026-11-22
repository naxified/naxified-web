#!/usr/bin/env bash
# Asks the live site for the optimized images its pages use, so the image optimizer has them in its cache before
# a visitor does (a fresh container starts with an empty cache, and a long full-page screenshot takes seconds to
# encode the first time). Usage: scripts/warm-images.sh https://naxified.softech.agency
#
# Kept light on purpose: each image is warmed at two widths only (the one a phone asks for and the one a desktop
# asks for), two at a time and under 10 a second, under a user agent that names this script, so it never floods the server or its logs.
# An earlier version fetched every width of every image on every deploy (some 3,600 requests each time).
set -euo pipefail
site="${1:?site URL}"
agent="naxified-deploy-warmup/2 (+https://github.com/naxified/naxified-web)"
paths=$(curl -fsS -A "$agent" "$site/sitemap.xml" | grep -oE '<loc>[^<]+' | sed -E 's#<loc>https?://[^/]+##')
all=$(for path in $paths; do curl -fsS -A "$agent" "$site${path:-/}"; done | grep -oE '/_next/image\?url=[^" ,]+' | sed 's/&amp;/\&/g' | sort -u)
# per image: the width closest to 828 (a phone) and to 1440 (a desktop)
urls=$(echo "$all" | awk -F'[?&]' '
  { img = ""; w = 0
    for (i = 2; i <= NF; i++) { if ($i ~ /^url=/) img = $i; if ($i ~ /^w=/) w = substr($i, 3) + 0 }
    if (img == "" || w == 0) next
    for (k = 0; k < 2; k++) {
      target = k ? 1440 : 828; d = (w > target) ? w - target : target - w
      key = img SUBSEP k
      if (!(key in best) || d < bestd[key]) { best[key] = $0; bestd[key] = d }
    }
  }
  END { for (key in best) print best[key] }' | sort -u)
echo "warming $(echo "$urls" | grep -c . || true) of $(echo "$all" | grep -c . || true) image URLs"
# two at a time with a pause after each, so it stays under the server's limit of 10 image requests a second per IP
echo "$urls" | xargs -P 2 -I{} sh -c 'curl -s -o /dev/null -A "$1" -H "Accept: image/webp,*/*" -w "%{http_code}\n" "$2"; sleep 0.3' _ "$agent" "$site{}" | sort | uniq -c
