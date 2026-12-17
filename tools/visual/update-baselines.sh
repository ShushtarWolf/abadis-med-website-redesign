#!/usr/bin/env bash
# Rewrite tools/visual/baselines/ from the site/ in this checkout.
# Review the PNGs and commit them. Does not deploy and does not edit site/.
set -euo pipefail
cd "$(dirname "$0")"
npm ci
npx playwright install --with-deps chromium webkit
npx playwright test --update-snapshots
echo "Baselines written under tools/visual/baselines/. Commit that directory."
