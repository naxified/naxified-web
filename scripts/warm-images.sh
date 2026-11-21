#!/usr/bin/env bash
# Asks the live site once for every optimized image its pages use, so the image optimizer has each one in its
# cache before a visitor does (a fresh container starts with an empty cache, and a long full-page screenshot
# takes seconds to encode the first time). Usage: scripts/warm-images.sh https://naxified.softech.agency
set -euo pipefail
site="${1:?site URL}"
paths=$(curl -fsS "$site/sitemap.xml" | grep -oE '<loc>[^<]+' | sed -E 's#<loc>https?://[^/]+##')
urls=$(for path in $paths; do curl -fsS "$site${path:-/}"; done | grep -oE '/_next/image\?url=[^" ,]+' | sed 's/&amp;/\&/g' | sort -u)
echo "warming $(echo "$urls" | wc -l) image URLs"
# four at a time; every browser asks for WebP, so that is the version to have ready
echo "$urls" | xargs -P 4 -I{} curl -s -o /dev/null -H "Accept: image/webp,*/*" -w "%{http_code}\n" "$site{}" | sort | uniq -c
