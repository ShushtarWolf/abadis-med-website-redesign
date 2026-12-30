#!/usr/bin/env bash
# Local stand-in for tools/liara/guard_deploy_forward.py.
set -euo pipefail
count_file="${ABADIS_GUARD_COUNT_FILE:?}"
n=0
if [ -f "$count_file" ]; then
  n=$(cat "$count_file")
fi
n=$((n + 1))
printf '%s\n' "$n" > "$count_file"
echo "mock guard check ${n}"
fail_on="${ABADIS_GUARD_FAIL_ON:-}"
if [ -n "$fail_on" ] && [ "$n" -ge "$fail_on" ]; then
  echo "REFUSE: mock forward-only guard failed on check ${n}" >&2
  exit 1
fi
echo "OK: mock forward-only guard"
