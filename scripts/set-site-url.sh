#!/usr/bin/env bash
# Usage: scripts/set-site-url.sh https://voidlabs.in   (no trailing slash)
# Replaces the __SITE_URL__ placeholder in canonical tags, structured data, sitemap and robots.txt.
# Only needed if you do NOT deploy with the included GitHub Actions workflow (which does this automatically).
set -euo pipefail
URL="${1:?Pass the site URL, e.g. https://voidlabs.in}"; URL="${URL%/}"
cd "$(dirname "$0")/.."
sed -i "s|__SITE_URL__|$URL|g" index.html 404.html sitemap.xml robots.txt site.webmanifest
echo "Set site URL to $URL"
