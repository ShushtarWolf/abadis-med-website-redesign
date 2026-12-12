"""Load starting totals from tools/redesign/data/article_ratings.json.

Uses only the ratings group. A row counts when its average is from 1 to 5
and its count is at least 1. The stored sum is average × count. Running this
again does not add those totals a second time.
"""
import sys

import db


def main():
    stats = db.seed()
    print(
        'seed accepted={accepted} skipped={skipped} inserted={inserted} '
        'updated={updated} unchanged={unchanged}'.format(**stats)
    )
    if stats['accepted'] != 101 or stats['skipped'] != 3:
        print('seed expected 101 accepted rows and 3 skipped rows', file=sys.stderr)
        raise SystemExit(1)


if __name__ == '__main__':
    main()
