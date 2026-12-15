"""Clear product votes. There is no HTTP route for this.

Staff votes must not stay in the totals. Run this after testing and before
customers are asked to rate.

    python3 reset_products.py
    python3 reset_products.py suction-bag filter-porous

DATABASE_URL must be set. A key that is not in the table exits with status 1
and changes nothing.
"""
import sys

import db


def main(argv):
    keys = argv[1:] or None
    try:
        cleared = db.reset_products(keys)
    except db.UnknownKey as exc:
        print('unknown product key: ' + str(exc), file=sys.stderr)
        return 1
    print('reset ' + str(len(cleared)) + ' products')
    return 0


if __name__ == '__main__':
    raise SystemExit(main(sys.argv))
