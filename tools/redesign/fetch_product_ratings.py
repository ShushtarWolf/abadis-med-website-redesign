"""Refresh tools/redesign/data/product_ratings.json from the live ratings API.

Fails without writing when the request fails or the payload is not the ten
product keys. There is no seed data in the file this writes.

    python3 tools/redesign/fetch_product_ratings.py
"""
from __future__ import annotations

import json
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import product_ratings as pr

SOURCE = 'https://abadis-med.com/rating/products'


def build_document(payload, fetched_at, source=SOURCE):
    if not isinstance(payload, dict):
        raise ValueError('ratings payload was not an object')
    rows = payload.get('products')
    if not isinstance(rows, list):
        raise ValueError('ratings payload has no products list')
    by_key = {}
    for row in rows:
        if not isinstance(row, dict):
            raise ValueError('ratings row was not an object')
        key = row.get('key')
        if key in by_key:
            raise ValueError('duplicate product key ' + str(key))
        count = row.get('count')
        if isinstance(count, bool) or not isinstance(count, int) or count < 0:
            raise ValueError('bad count for ' + str(key))
        average = row.get('average')
        if count == 0:
            average = None
        elif isinstance(average, bool) or not isinstance(average, (int, float)):
            raise ValueError('bad average for ' + str(key))
        else:
            average = pr.rating_number(average)
            if average < 1 or average > 5:
                raise ValueError('average out of range for ' + str(key))
        by_key[key] = {'average': average, 'count': count}
    missing = [key for key in pr.KEYS if key not in by_key]
    if missing:
        raise ValueError('missing product keys: ' + ', '.join(missing))
    return {
        'fetched_at': fetched_at,
        'source': source,
        'products': {key: by_key[key] for key in pr.KEYS},
    }


def main():
    req = urllib.request.Request(SOURCE, headers={'Accept': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            payload = json.loads(resp.read().decode('utf-8'))
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, OSError) as exc:
        print('product ratings: fetch failed: ' + str(exc), file=sys.stderr)
        return 1
    fetched_at = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    try:
        document = build_document(payload, fetched_at)
    except ValueError as exc:
        print('product ratings: ' + str(exc), file=sys.stderr)
        return 1
    tmp = pr.DATA_PATH.with_suffix('.json.tmp')
    tmp.write_text(json.dumps(document, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    tmp.replace(pr.DATA_PATH)
    print('product ratings: wrote ' + str(pr.DATA_PATH))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
