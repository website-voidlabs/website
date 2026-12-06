#!/usr/bin/env bash
# Usage: scripts/set-site-url.sh https://voidlabs.in   (no trailing slash)
# Replaces the site URL (or __SITE_URL__ placeholder) in canonical tags, structured data, sitemap and robots.txt.
set -euo pipefail
URL="${1:?Pass the site URL, e.g. https://www.voidlabs.tech}"; URL="${URL%/}"
cd "$(dirname "$0")/.."
sed -i -E "s|__SITE_URL__|${URL}|g; s|https://(www\.)?voidlabs\.tech|${URL}|g" index.html 404.html sitemap.xml robots.txt site.webmanifest oisl-demo/index.html
echo "Set site URL to $URL"
