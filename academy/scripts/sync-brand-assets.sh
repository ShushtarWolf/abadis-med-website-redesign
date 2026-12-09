#!/usr/bin/env bash
# Copy Abadis Med brand assets from site/ for standalone academy deploy.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SITE="$ROOT/site/assets"
BRAND="$ROOT/academy/assets/brand"
mkdir -p "$BRAND/css" "$BRAND/fonts/kalameh" "$BRAND/img"
cp "$SITE/css/site.css" "$BRAND/css/site.css"
cp "$SITE/fonts/kalameh/"*.woff2 "$BRAND/fonts/kalameh/"
cp "$SITE/img/abadis-logo-teal.svg" "$SITE/img/abadis-logo-white.svg" "$BRAND/img/"