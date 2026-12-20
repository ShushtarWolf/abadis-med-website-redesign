"""Postgres store for article totals, votes and the per-IP rate limit."""
import json
import os
from decimal import Decimal
from pathlib import Path

import psycopg
from psycopg.errors import UniqueViolation
from psycopg.rows import dict_row

from normalize import article_slug

SCHEMA_PATH = Path(__file__).resolve().parent / 'schema.sql'


class UnknownSlug(LookupError):
    pass


class UnknownKey(LookupError):
    pass


PRODUCT_KEYS = (
    'suction-bag',
    'canister',
    'connections',
    'base-holder',
    'suction-tube',
    'oral-hygiene',
    'pva-bag',
    'filter-antibacterial',
    'filter-flow-stop',
    'filter-porous',
)


def database_url():
    url = os.environ.get('DATABASE_URL', '').strip()
    if not url:
        raise RuntimeError('DATABASE_URL is not set')
    return url


def connect():
    return psycopg.connect(database_url(), row_factory=dict_row, connect_timeout=10)


def default_json_path():
    override = os.environ.get('RATINGS_JSON', '').strip()
    if override:
        return Path(override)
    return Path(__file__).resolve().parents[2] / 'tools' / 'redesign' / 'data' / 'article_ratings.json'


def _statements(sql):
    lines = []
    for line in sql.splitlines():
        if line.strip().startswith('--'):
            continue
        lines.append(line)
    return [part.strip() for part in '\n'.join(lines).split(';') if part.strip()]


def migrate():
    sql = SCHEMA_PATH.read_text(encoding='utf-8')
    count = 0
    with connect() as conn:
        for statement in _statements(sql):
            conn.execute(statement)
            count += 1
    return count


def _shown(votes, avg):
    if isinstance(votes, bool) or not isinstance(votes, int) or votes < 1:
        return False
    if isinstance(avg, bool) or not isinstance(avg, (int, float)):
        return False
    if avg < 1 or avg > 5:
        return False
    return True


def load_rows(path=None):
    """Valid ratings-group rows only. sum is average × count, not the file's sum."""
    path = Path(path) if path else default_json_path()
    if not path.is_file():
        raise FileNotFoundError('ratings file not found: ' + str(path))
    data = json.loads(path.read_text(encoding='utf-8'))
    rows = data.get('ratings')
    if not isinstance(rows, list):
        raise ValueError('ratings list missing')
    accepted = []
    skipped = []
    seen = set()
    for row in rows:
        slug = article_slug(row.get('url') or '')
        votes = row.get('votes')
        avg = row.get('avg')
        if not slug or slug in seen:
            raise ValueError('bad or duplicate rating row')
        seen.add(slug)
        if not _shown(votes, avg):
            skipped.append(slug)
            continue
        total = (Decimal(str(avg)) * Decimal(votes)).quantize(Decimal('0.0001'))
        accepted.append({
            'slug': slug,
            'vote_sum': total,
            'vote_count': int(votes),
        })
    return accepted, skipped


def seed(path=None):
    """Insert missing articles. A second run does not add the seed again.

    A row that already has visitor votes is left as it is, even if the file
    changes. A row that still matches its previous seed is refreshed.
    """
    accepted, skipped = load_rows(path)
    inserted = updated = unchanged = 0
    with connect() as conn:
        for row in accepted:
            current = conn.execute(
                '''SELECT vote_sum, vote_count, seeded_sum, seeded_count
                   FROM articles WHERE slug = %s''',
                (row['slug'],),
            ).fetchone()
            if current is None:
                conn.execute(
                    '''INSERT INTO articles
                       (slug, vote_sum, vote_count, seeded_sum, seeded_count)
                       VALUES (%s, %s, %s, %s, %s)''',
                    (row['slug'], row['vote_sum'], row['vote_count'],
                     row['vote_sum'], row['vote_count']),
                )
                inserted += 1
                continue
            if (current['seeded_sum'] == row['vote_sum']
                    and current['seeded_count'] == row['vote_count']):
                unchanged += 1
                continue
            untouched = (current['vote_sum'] == current['seeded_sum']
                         and current['vote_count'] == current['seeded_count'])
            if untouched:
                conn.execute(
                    '''UPDATE articles
                       SET vote_sum = %s, vote_count = %s,
                           seeded_sum = %s, seeded_count = %s
                       WHERE slug = %s''',
                    (row['vote_sum'], row['vote_count'],
                     row['vote_sum'], row['vote_count'], row['slug']),
                )
                updated += 1
            else:
                unchanged += 1
    return {
        'inserted': inserted,
        'updated': updated,
        'unchanged': unchanged,
        'skipped': len(skipped),
        'accepted': len(accepted),
        'skipped_slugs': skipped,
    }


def get_rating(slug):
    with connect() as conn:
        return conn.execute(
            'SELECT slug, vote_sum, vote_count FROM articles WHERE slug = %s',
            (slug,),
        ).fetchone()


def cast_vote(slug, stars, ip_hash, cookie_id):
    """Add one vote, or return the current totals when this visitor already voted."""
    try:
        with connect() as conn:
            row = conn.execute(
                '''SELECT slug, vote_sum, vote_count FROM articles
                   WHERE slug = %s FOR UPDATE''',
                (slug,),
            ).fetchone()
            if row is None:
                raise UnknownSlug(slug)
            duplicate = conn.execute(
                '''SELECT 1 FROM votes
                   WHERE slug = %s
                     AND (ip_hash = %s OR (%s::text IS NOT NULL AND cookie_id = %s))
                   LIMIT 1''',
                (slug, ip_hash, cookie_id, cookie_id),
            ).fetchone()
            if duplicate:
                current = conn.execute(
                    'SELECT slug, vote_sum, vote_count FROM articles WHERE slug = %s',
                    (slug,),
                ).fetchone()
                return {**current, 'already': True}
            conn.execute(
                '''INSERT INTO votes (slug, stars, ip_hash, cookie_id)
                   VALUES (%s, %s, %s, %s)''',
                (slug, stars, ip_hash, cookie_id),
            )
            updated = conn.execute(
                '''UPDATE articles
                   SET vote_sum = vote_sum + %s, vote_count = vote_count + 1
                   WHERE slug = %s
                   RETURNING slug, vote_sum, vote_count''',
                (Decimal(stars), slug),
            ).fetchone()
            return {**updated, 'already': False}
    except UnknownSlug:
        raise
    except UniqueViolation:
        current = get_rating(slug)
        if current is None:
            raise UnknownSlug(slug)
        return {**current, 'already': True}


def ensure_products():
    """Insert any missing product key. Does not change totals."""
    with connect() as conn:
        for key in PRODUCT_KEYS:
            conn.execute(
                'INSERT INTO products (key) VALUES (%s) ON CONFLICT (key) DO NOTHING',
                (key,),
            )


def list_products():
    with connect() as conn:
        rows = conn.execute(
            'SELECT key, vote_sum, vote_count FROM products'
        ).fetchall()
    by_key = {row['key']: row for row in rows}
    return [by_key[key] for key in PRODUCT_KEYS if key in by_key]


def get_product(key):
    with connect() as conn:
        return conn.execute(
            'SELECT key, vote_sum, vote_count FROM products WHERE key = %s',
            (key,),
        ).fetchone()


def cast_product_vote(key, stars, ip_hash, cookie_id):
    """Add one product vote, or return the current totals when this visitor already voted."""
    try:
        with connect() as conn:
            row = conn.execute(
                '''SELECT key, vote_sum, vote_count FROM products
                   WHERE key = %s FOR UPDATE''',
                (key,),
            ).fetchone()
            if row is None:
                raise UnknownKey(key)
            duplicate = conn.execute(
                '''SELECT 1 FROM product_votes
                   WHERE key = %s
                     AND (ip_hash = %s OR (%s::text IS NOT NULL AND cookie_id = %s))
                   LIMIT 1''',
                (key, ip_hash, cookie_id, cookie_id),
            ).fetchone()
            if duplicate:
                current = conn.execute(
                    'SELECT key, vote_sum, vote_count FROM products WHERE key = %s',
                    (key,),
                ).fetchone()
                return {**current, 'already': True}
            conn.execute(
                '''INSERT INTO product_votes (key, stars, ip_hash, cookie_id)
                   VALUES (%s, %s, %s, %s)''',
                (key, stars, ip_hash, cookie_id),
            )
            updated = conn.execute(
                '''UPDATE products
                   SET vote_sum = vote_sum + %s, vote_count = vote_count + 1
                   WHERE key = %s
                   RETURNING key, vote_sum, vote_count''',
                (Decimal(stars), key),
            ).fetchone()
            return {**updated, 'already': False}
    except UnknownKey:
        raise
    except UniqueViolation:
        current = get_product(key)
        if current is None:
            raise UnknownKey(key)
        return {**current, 'already': True}


def reset_products(keys=None):
    """Delete product votes and set totals back to zero.

    ``keys`` None clears every product. A key that is not in the table raises
    UnknownKey and changes nothing.
    """
    chosen = list(PRODUCT_KEYS if keys is None else keys)
    with connect() as conn:
        if keys is not None:
            found = conn.execute(
                'SELECT key FROM products WHERE key = ANY(%s)',
                (chosen,),
            ).fetchall()
            have = {row['key'] for row in found}
            missing = [key for key in chosen if key not in have]
            if missing:
                raise UnknownKey(missing[0])
        if chosen:
            conn.execute('DELETE FROM product_votes WHERE key = ANY(%s)', (chosen,))
            conn.execute(
                'UPDATE products SET vote_sum = 0, vote_count = 0 WHERE key = ANY(%s)',
                (chosen,),
            )
    return chosen


def rate_limited(ip_hash, limit):
    """True when this hashed IP already made `limit` POSTs in the last minute."""
    with connect() as conn:
        conn.execute("DELETE FROM rate_hits WHERE hit_at < now() - interval '2 minutes'")
        row = conn.execute(
            '''SELECT COUNT(*) AS n FROM rate_hits
               WHERE ip_hash = %s AND hit_at > now() - interval '60 seconds' ''',
            (ip_hash,),
        ).fetchone()
        if row['n'] >= limit:
            return True
        conn.execute('INSERT INTO rate_hits (ip_hash) VALUES (%s)', (ip_hash,))
        return False
