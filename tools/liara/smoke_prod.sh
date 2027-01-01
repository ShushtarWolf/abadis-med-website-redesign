#!/usr/bin/env bash
# Post-deploy smoke checks against production (or BASE_URL).
set -euo pipefail

BASE="${BASE_URL:-https://abadis-med.com}"
fail=0

check() {
  local path="$1"
  local needle="${2:-}"
  local url="${BASE}${path}"
  local code body
  code=$(curl -fsSL -o /tmp/abadis-smoke-body.html -w '%{http_code}' "$url" || echo '000')
  body=$(cat /tmp/abadis-smoke-body.html 2>/dev/null || true)
  if [[ "$code" != '200' ]]; then
    echo "FAIL $url HTTP $code"
    fail=1
    return
  fi
  if [[ -n "$needle" && "$body" != *"$needle"* ]]; then
    echo "FAIL $url missing expected: $needle"
    fail=1
    return
  fi
  echo "OK   $url"
}

# Core locales
check '/' 'آبادیس'
check '/en/' 'Abadis'
check '/arabic/' 'آباديس'

check '/en/blog/' 'data-paged'
check '/en/blog/' 'news-finalist.js'
# Load-more label is set in news-finalist.js (not static HTML).
check '/assets/js/news-finalist.js' 'Read more'

check '/arabic/articles/'

check '/مقالات/' 'آذر ۱۴۰۵'
check '/articles/' 'مقالات'

# About certificates (EN)
check '/en/about-us/' 'cert'
check '/en/about-us/' 'assets/img/live/'

# Product grouping / canister tabs
check '/محصولات/مخزن/' '#lipo'
check '/محصولات/مخزن/' 'fat-injection'
check '/محصولات/مخزن/' '#sdv'

# New articles (FA + EN)
check '/ضدعفونی-و-نگهداری-دستگاه-ساکشن-بیمارستانی-راهکارهای-افزایش-طول-عمر-دستگاه/'
check '/en/suction-machine-maintenance-disinfection/'
check '/افت-فشار-دستگاه-ساکشن-دلایل-کاهش-قدرت-مکش-و-راهکارهای-رفع-آن-با-انتخاب-فیلتر-مناسب/'
check '/en/suction-pressure-drop-causes-solutions/'

check '/version.json' '"commit"'

# Duplicate static assets are stored once in the upload archive as tar hardlinks.
# Both public URLs must still extract to a real file.
check '/assets/js/three.module.js'
check '/assets/vendor/three/build/three.module.js'
check '/factory-history/14437fd4/assets/js/three.module.js'

if [[ "$fail" -ne 0 ]]; then
  echo "Smoke tests failed."
  exit 1
fi
echo "All smoke tests passed."