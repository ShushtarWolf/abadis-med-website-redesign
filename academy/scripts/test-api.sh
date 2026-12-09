#!/usr/bin/env bash
# Smoke test against BASE_URL (default http://127.0.0.1:3000). Does not print secrets.
set -euo pipefail
BASE="${1:-http://127.0.0.1:3000}"
CJ="$(mktemp)"; trap 'rm -f "$CJ"' EXIT

curl -sf "$BASE/api/health" >/dev/null
curl -sf -c "$CJ" -b "$CJ" -X POST "$BASE/api/auth/login" \
  -H 'Content-Type: application/json' \
  -d '{"username":"employee","password":"employee-demo"}' | grep -q '"role":"employee"'
curl -sf -b "$CJ" -X POST "$BASE/api/knowledge/progress" \
  -H 'Content-Type: application/json' \
  -d '{"positionId":"sample-qc-operator","instructionViewed":true}' | grep -q '"ok":true'
curl -sf -b "$CJ" "$BASE/api/knowledge/progress" | grep -q 'sample-qc-operator'
curl -sf -b "$CJ" "$BASE/api/experience/access" | grep -q '"allowed":true'
code=$(curl -s -o /dev/null -w '%{http_code}' -b "$CJ" -X POST "$BASE/api/hiring/applications" \
  -H 'Content-Type: application/json' -d '{"fullName":"T","phone":"09120000000"}')
test "$code" = "403"
echo "OK: employee login, progress, experience allowed, hiring blocked"