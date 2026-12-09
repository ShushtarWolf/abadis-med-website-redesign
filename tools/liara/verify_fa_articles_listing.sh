#!/usr/bin/env bash
# Fail if FA articles listing lacks Azar ۱۴۰۵ (live stale fingerprint: newest = ۲۶ مهر).
set -euo pipefail
SITE="${1:-site}"
idx="$SITE/مقالات/index.html"
if [ ! -f "$idx" ]; then
  echo "missing $idx"
  exit 1
fi
if rg -q 'آذر ۱۴۰۵|آبان ۱۴۰۵' "$idx"; then
  echo "OK: FA articles listing includes Azar/Aban 1405 dates in $idx"
  exit 0
fi
echo "FAIL: $idx has no آذر/آبان ۱۴۰۵ dates (check posts build + url_migrate)"
rg -o '<time[^>]*>[^<]+' "$idx" | head -5 || true
exit 1