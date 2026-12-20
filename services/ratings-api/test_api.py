"""Validation, dedupe, rate limit, CORS and the idempotent seed."""
import json
import os
import unittest
from decimal import Decimal
from pathlib import Path
from urllib.parse import quote

os.environ.setdefault('DATABASE_URL', 'postgresql:///ratings_test')
os.environ.setdefault('IP_HASH_SECRET', 'test-secret-not-a-real-key')
os.environ.setdefault('ALLOWED_ORIGINS', 'https://abadis-med.com')
os.environ.setdefault('RATE_PER_MIN', '10')
os.environ.setdefault('TRUSTED_PROXY_HOPS', '1')

import app as api
import db
from normalize import article_slug, client_ip, hash_ip, select_visitor_ip, site_proxy_request

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'tools' / 'redesign' / 'data' / 'article_ratings.json'
BAG = 'کیسه-ساکشن-چیست'
ORIGIN = 'https://abadis-med.com'


class NormalizeTest(unittest.TestCase):
    def test_slug_and_proxy_ip(self):
        self.assertEqual(article_slug('https://abadis-med.com/کیسه-ساکشن-چیست/?utm=1'), BAG)
        self.assertEqual(article_slug('/کیسه-ساکشن-چیست/'), BAG)
        self.assertEqual(article_slug(BAG), BAG)
        self.assertIsNone(article_slug(''))
        self.assertIsNone(article_slug('https://abadis-med.com/'))
        self.assertIsNone(article_slug('https://abadis-med.com/a/b/'))
        self.assertEqual(
            client_ip('198.51.100.9, 203.0.113.44', '', '10.0.0.1', 1),
            '203.0.113.44',
        )
        self.assertEqual(
            client_ip('198.51.100.9, 203.0.113.44, 10.8.0.4', '', '10.0.0.1', 2),
            '203.0.113.44',
        )
        self.assertEqual(
            client_ip('198.51.100.9, 203.0.113.44, 10.8.0.4, 10.9.0.5', '', '10.0.0.1', 3),
            '203.0.113.44',
        )
        self.assertEqual(client_ip('198.51.100.9, 203.0.113.44', '', '10.0.0.1', 0), '10.0.0.1')
        self.assertEqual(client_ip('', '203.0.113.8', '10.0.0.1', 1), '203.0.113.8')
        self.assertEqual(len(hash_ip('203.0.113.44', 'test-secret-not-a-real-key')), 64)
        self.assertTrue(site_proxy_request('abadis-ratings', '10.8.0.4'))
        self.assertTrue(site_proxy_request('abadis-ratings:8000', '127.0.0.1'))
        self.assertFalse(site_proxy_request('abadis-ratings.liara.run', '10.8.0.4'))
        self.assertFalse(site_proxy_request('abadis-ratings', '8.8.8.8'))
        # Proxy chain: spoof, visitor, abadis-med edge, ratings platform nginx.
        # Three hops lands on the visitor. A private X-Real-IP, which that
        # platform nginx sets from its own $remote_addr, must not replace it.
        self.assertEqual(
            select_visitor_ip(
                '198.51.100.9, 203.0.113.50, 10.8.0.4, 10.9.0.5',
                '10.9.0.5',
                '172.16.0.9',
                'abadis-ratings',
                3,
            ),
            '203.0.113.50',
        )
        # Hop count too low lands on the private edge. A public X-Real-IP,
        # set when that nginx's real-ip module already saw the visitor, wins.
        self.assertEqual(
            select_visitor_ip(
                '203.0.113.50, 10.8.0.4',
                '8.8.8.8',
                '172.16.0.9',
                'abadis-ratings',
                1,
            ),
            '8.8.8.8',
        )
        # Public host: one Liara hop. The spoofed prefix is not the visitor.
        self.assertEqual(
            select_visitor_ip(
                '198.51.100.9, 203.0.113.44',
                '',
                '10.0.0.8',
                'abadis-ratings.liara.run',
                1,
            ),
            '203.0.113.44',
        )


class RatingsApiTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        db.migrate()

    def setUp(self):
        os.environ['ALLOWED_ORIGINS'] = ORIGIN
        os.environ['RATE_PER_MIN'] = '10'
        os.environ['TRUSTED_PROXY_HOPS'] = '1'
        os.environ.pop('TRUSTED_PROXY_HOPS_PUBLIC', None)
        os.environ.pop('IP_BUCKET_DEBUG', None)
        os.environ['IP_HASH_SECRET'] = 'test-secret-not-a-real-key'
        with db.connect() as conn:
            conn.execute('TRUNCATE votes, rate_hits, articles RESTART IDENTITY')
        stats = db.seed(DATA)
        self.assertEqual(stats['accepted'], 101)
        self.assertEqual(stats['skipped'], 3)
        self.assertEqual(stats['inserted'], 101)
        self.client = api.app.test_client()

    def post(self, url, stars, ip, cookie=None, origin=ORIGIN, host=None, real_ip=None):
        # A fresh client so a Secure cookie from the previous response is not resent.
        # The test client ignores a raw Cookie header and only sends cookies it stored.
        client = api.app.test_client()
        if cookie:
            client.set_cookie('abadis_vid', cookie)
        headers = {'Origin': origin, 'X-Forwarded-For': ip}
        if host:
            headers['Host'] = host
        if real_ip:
            headers['X-Real-IP'] = real_ip
        return client.post('/vote', json={'url': url, 'stars': stars}, headers=headers)

    def test_seed_is_idempotent_and_skips_invalid_rows(self):
        again = db.seed(DATA)
        self.assertEqual(again['inserted'], 0)
        self.assertEqual(again['unchanged'], 101)
        self.assertEqual(again['skipped'], 3)
        with db.connect() as conn:
            count = conn.execute('SELECT COUNT(*) AS n FROM articles').fetchone()['n']
            bag = conn.execute(
                'SELECT vote_sum, vote_count, seeded_sum, seeded_count FROM articles WHERE slug = %s',
                (BAG,),
            ).fetchone()
        self.assertEqual(count, 101)
        self.assertEqual(bag['vote_count'], 254)
        self.assertEqual(bag['vote_sum'], Decimal('4.81') * 254)
        self.assertEqual(bag['seeded_sum'], bag['vote_sum'])
        self.assertEqual(bag['seeded_count'], 254)
        source = json.loads(DATA.read_text(encoding='utf-8'))
        for slug in again['skipped_slugs']:
            self.assertIsNone(db.get_rating(slug))
        for row in source['redirected_old_posts']:
            self.assertIsNone(db.get_rating(article_slug(row['old_url'])))
        for row in source['no_live_page']:
            self.assertIsNone(db.get_rating(article_slug(row['old_url'])))

    def test_get_and_validation(self):
        got = self.client.get('/ratings/' + quote(BAG), headers={'Origin': ORIGIN})
        self.assertEqual(got.status_code, 200)
        self.assertTrue(got.content_type.startswith('application/json'))
        self.assertEqual(got.headers['Cache-Control'], 'no-store')
        body = got.get_json()
        self.assertEqual(body['slug'], BAG)
        self.assertEqual(body['average'], 4.81)
        self.assertEqual(body['count'], 254)
        self.assertNotIn('already', body)
        health = self.client.get('/health')
        self.assertEqual(health.status_code, 200)
        self.assertTrue(health.content_type.startswith('application/json'))
        self.assertEqual(health.headers['Cache-Control'], 'no-store')
        self.assertEqual(health.get_json(), {'ok': True})

        missing = self.client.get('/ratings/no-such-article', headers={'Origin': ORIGIN})
        self.assertEqual(missing.status_code, 404)
        bad_slug = self.post('https://abadis-med.com/', 5, '203.0.113.1')
        self.assertEqual(bad_slug.status_code, 400)
        unknown = self.post('/no-such-article/', 5, '203.0.113.2')
        self.assertEqual(unknown.status_code, 404)
        for stars in (0, 6, True, 1.5, '5', None):
            rv = self.post('/' + BAG + '/', stars, '203.0.113.3')
            self.assertEqual(rv.status_code, 400, stars)
        empty = self.client.post(
            '/vote', data=b'not-json', headers={'Origin': ORIGIN, 'Content-Type': 'application/json',
                                                'X-Forwarded-For': '203.0.113.4'})
        self.assertEqual(empty.status_code, 400)
        ok = self.post('https://abadis-med.com/' + BAG + '/?utm=1', 5, '203.0.113.5')
        self.assertEqual(ok.status_code, 200)
        self.assertEqual(ok.get_json()['count'], 255)
        self.assertEqual(ok.get_json()['already'], False)
        encoded = self.client.get('/ratings/' + quote(BAG), headers={'Origin': ORIGIN})
        self.assertEqual(encoded.get_json()['count'], 255)

    def test_dedupe_by_hashed_ip_and_cookie_without_storing_ip(self):
        ip = '203.0.113.44'
        first = self.post('/' + BAG + '/', 1, ip)
        self.assertEqual(first.status_code, 200)
        body = first.get_json()
        self.assertEqual(body['already'], False)
        self.assertEqual(body['count'], 255)
        self.assertEqual(body['average'], 4.8)
        cookie = first.headers['Set-Cookie']
        self.assertIn('Secure', cookie)
        self.assertIn('HttpOnly', cookie)
        self.assertIn('SameSite=None', cookie)
        self.assertRegex(cookie, r'Path=/($|;)')
        self.assertNotIn('Path=/rating', cookie)
        token = cookie.split(';', 1)[0].split('=', 1)[1]
        second = self.post('/' + BAG + '/', 5, ip)
        self.assertEqual(second.get_json()['already'], True)
        self.assertEqual(second.get_json()['count'], 255)
        other = self.post('/دستگاه-ساکشن-چیست/', 5, ip)
        self.assertEqual(other.get_json()['already'], False)
        spoof = self.post('/' + BAG + '/', 5, '198.51.100.9, ' + ip)
        self.assertEqual(spoof.get_json()['already'], True)
        fresh_ip = self.post('/' + BAG + '/', 5, '198.51.100.20', cookie=token)
        self.assertEqual(fresh_ip.get_json()['already'], True)
        self.assertEqual(fresh_ip.get_json()['count'], 255)
        no_cookie = self.post('/' + BAG + '/', 4, '203.0.113.90')
        self.assertEqual(no_cookie.get_json()['already'], False)
        again = self.post('/' + BAG + '/', 4, '203.0.113.90')
        self.assertEqual(again.get_json()['already'], True)
        with db.connect() as conn:
            blob = json.dumps(conn.execute('SELECT slug, stars, ip_hash, cookie_id FROM votes').fetchall(), default=str)
            columns = [row['column_name'] for row in conn.execute(
                '''SELECT column_name FROM information_schema.columns
                   WHERE table_schema = 'public' AND table_name IN ('articles', 'votes', 'rate_hits')'''
            ).fetchall()]
        self.assertNotIn(ip, blob)
        self.assertNotIn('203.0.113.90', blob)
        self.assertNotIn('ip', columns)
        digest = hash_ip(ip, os.environ['IP_HASH_SECRET'])
        self.assertIn(digest, blob)
        kept = db.seed(DATA)
        self.assertEqual(kept['inserted'], 0)
        self.assertEqual(db.get_rating(BAG)['vote_count'], 256)

    def test_rate_limit_is_per_hashed_ip(self):
        ip = '203.0.113.80'
        for n in range(10):
            rv = self.post('/' + BAG + '/', 5, ip)
            self.assertEqual(rv.status_code, 200, n)
        blocked = self.post('/' + BAG + '/', 5, ip)
        self.assertEqual(blocked.status_code, 429)
        self.assertEqual(blocked.get_json()['error'], 'rate_limited')
        self.assertEqual(blocked.headers['Retry-After'], '60')
        self.assertNotIn(ip, blocked.get_data(as_text=True))
        other = self.post('/' + BAG + '/', 5, '203.0.113.81')
        self.assertEqual(other.status_code, 200)
        self.assertEqual(other.get_json()['already'], False)

    def test_cors_preflight_and_default_origin(self):
        pre = self.client.open('/vote', method='OPTIONS', headers={
            'Origin': ORIGIN,
            'Access-Control-Request-Method': 'POST',
            'Access-Control-Request-Headers': 'Content-Type',
        })
        self.assertEqual(pre.status_code, 204)
        self.assertEqual(pre.headers['Access-Control-Allow-Origin'], ORIGIN)
        self.assertEqual(pre.headers['Access-Control-Allow-Credentials'], 'true')
        self.assertIn('POST', pre.headers['Access-Control-Allow-Methods'])
        self.assertIn('Content-Type', pre.headers['Access-Control-Allow-Headers'])
        evil = self.post('/' + BAG + '/', 5, '203.0.113.70', origin='https://evil.example')
        self.assertEqual(evil.status_code, 403)
        self.assertNotIn('Access-Control-Allow-Origin', evil.headers)
        os.environ['ALLOWED_ORIGINS'] = ''
        allowed = self.post('/' + BAG + '/', 5, '203.0.113.71')
        self.assertEqual(allowed.status_code, 200)
        self.assertEqual(allowed.headers['Access-Control-Allow-Origin'], ORIGIN)
        bare = self.client.post('/vote', json={'url': '/' + BAG + '/', 'stars': 5},
                                headers={'X-Forwarded-For': '203.0.113.72'})
        self.assertEqual(bare.status_code, 200)
        self.assertNotIn('Access-Control-Allow-Origin', bare.headers)
        self.assertEqual(bare.headers['Cache-Control'], 'no-store')
        self.assertTrue(bare.content_type.startswith('application/json'))

    def test_same_origin_proxy_keeps_visitors_apart(self):
        os.environ.pop('TRUSTED_PROXY_HOPS', None)
        edge = '10.8.0.4'
        platform = '10.9.0.5'
        host = 'abadis-ratings'

        def cast(visitor, real_ip=platform):
            return self.post(
                '/' + BAG + '/',
                5,
                '198.51.100.9, ' + visitor + ', ' + edge + ', ' + platform,
                host=host,
                real_ip=real_ip,
            )

        first = cast('203.0.113.50')
        self.assertEqual(first.status_code, 200)
        self.assertEqual(first.get_json()['already'], False)
        cookie = first.headers['Set-Cookie']
        self.assertIn('Secure', cookie)
        self.assertIn('HttpOnly', cookie)
        self.assertIn('SameSite=Lax', cookie)
        self.assertIn('Path=/rating', cookie)
        self.assertNotIn('SameSite=None', cookie)
        other = cast('203.0.113.51')
        self.assertEqual(other.status_code, 200)
        self.assertEqual(other.get_json()['already'], False)
        self.assertEqual(other.get_json()['count'], 256)
        again = cast('203.0.113.50')
        self.assertEqual(again.get_json()['already'], True)
        # An explicit 3 matches the unset default for this path.
        os.environ['TRUSTED_PROXY_HOPS'] = '3'
        pinned = cast('203.0.113.52')
        self.assertEqual(pinned.get_json()['already'], False)
        # The public host ignores TRUSTED_PROXY_HOPS and still uses one hop,
        # so a forged prefix does not become the bucket.
        public = self.post(
            '/' + BAG + '/',
            4,
            '198.51.100.9, 203.0.113.60',
            host='abadis-ratings.liara.run',
        )
        self.assertEqual(public.get_json()['already'], False)
        public_cookie = public.headers['Set-Cookie']
        self.assertIn('SameSite=None', public_cookie)
        self.assertNotIn('Path=/rating', public_cookie)
        spoofed = self.post(
            '/' + BAG + '/',
            1,
            '203.0.113.60, 198.51.100.61',
            host='abadis-ratings.liara.run',
        )
        self.assertEqual(spoofed.get_json()['already'], False)
        # The previous default of 2 selects the edge our nginx appended, so
        # two visitors share one bucket. 3 is what keeps them apart.
        os.environ['TRUSTED_PROXY_HOPS'] = '2'
        shared_a = cast('203.0.113.70')
        shared_b = cast('203.0.113.71')
        self.assertEqual(shared_a.get_json()['already'], False)
        self.assertEqual(shared_b.get_json()['already'], True)
        os.environ['TRUSTED_PROXY_HOPS'] = '3'
        for n in range(10):
            blocked_later = cast('203.0.113.80')
            self.assertEqual(blocked_later.status_code, 200, n)
        limited = cast('203.0.113.80')
        self.assertEqual(limited.status_code, 429)
        still = cast('203.0.113.81')
        self.assertEqual(still.status_code, 200)
        self.assertEqual(still.get_json()['already'], False)
        os.environ['IP_BUCKET_DEBUG'] = '1'
        with self.assertLogs('ratings.ip', level='INFO') as captured:
            logged = cast('8.8.8.8', real_ip=platform)
        self.assertEqual(logged.status_code, 200)
        line = '\n'.join(captured.output)
        self.assertIn('via=proxy', line)
        self.assertIn('hops=3', line)
        self.assertIn('chosen_private=0', line)
        self.assertIn('xri_public=0', line)
        self.assertNotIn('8.8.8.8', line)
        self.assertNotIn('10.8.0.4', line)
        self.assertNotIn('10.9.0.5', line)
        self.assertNotIn('203.0.113', line)

    def test_sources_have_no_legacy_rating_plugin(self):
        folder = Path(__file__).resolve().parent
        for name in ('app.py', 'db.py', 'seed.py', 'normalize.py', 'schema.sql', 'README.md'):
            text = (folder / name).read_text(encoding='utf-8').lower()
            self.assertNotIn('wordpress', text, name)
            self.assertNotIn('kk-star', text, name)
            self.assertNotIn('kksr', text, name)
            self.assertNotIn('price', text, name)


class ProductRatingsApiTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        db.migrate()

    def setUp(self):
        os.environ['ALLOWED_ORIGINS'] = ORIGIN
        os.environ['RATE_PER_MIN'] = '10'
        os.environ['IP_HASH_SECRET'] = 'test-secret-not-a-real-key'
        with db.connect() as conn:
            conn.execute('TRUNCATE product_votes, rate_hits RESTART IDENTITY')
        db.ensure_products()
        with db.connect() as conn:
            conn.execute('UPDATE products SET vote_sum = 0, vote_count = 0')
        self.client = api.app.test_client()

    def post(self, key, stars, ip, cookie=None, origin=ORIGIN):
        client = api.app.test_client()
        if cookie:
            client.set_cookie('abadis_vid', cookie)
        return client.post(
            '/products/vote',
            json={'key': key, 'stars': stars},
            headers={'Origin': origin, 'X-Forwarded-For': ip},
        )

    def test_zero_vote_read_vote_duplicate_unknown_and_reset(self):
        self.assertEqual(len(db.PRODUCT_KEYS), 10)
        listed = self.client.get('/products', headers={'Origin': ORIGIN})
        self.assertEqual(listed.status_code, 200)
        body = listed.get_json()
        self.assertEqual([row['key'] for row in body['products']], list(db.PRODUCT_KEYS))
        for row in body['products']:
            self.assertEqual(row['count'], 0)
            self.assertIsNone(row['average'])
        empty = self.client.get('/products/suction-bag', headers={'Origin': ORIGIN})
        self.assertEqual(empty.status_code, 200)
        self.assertEqual(empty.get_json(), {'key': 'suction-bag', 'average': None, 'count': 0})
        missing = self.client.get('/products/no-such-product', headers={'Origin': ORIGIN})
        self.assertEqual(missing.status_code, 404)
        bad = self.post('not a key', 5, '203.0.113.10')
        self.assertEqual(bad.status_code, 400)
        unknown = self.post('no-such-product', 5, '203.0.113.11')
        self.assertEqual(unknown.status_code, 404)
        for stars in (0, 6, True, 1.5, '5', None):
            rv = self.post('canister', stars, '203.0.113.12')
            self.assertEqual(rv.status_code, 400, stars)

        first = self.post('canister', 4, '203.0.113.21')
        self.assertEqual(first.status_code, 200)
        self.assertEqual(first.get_json(), {
            'key': 'canister', 'average': 4, 'count': 1, 'already': False,
        })
        again = self.post('canister', 1, '203.0.113.21')
        self.assertEqual(again.get_json()['already'], True)
        self.assertEqual(again.get_json()['count'], 1)
        self.assertEqual(again.get_json()['average'], 4)
        other = self.post('canister', 5, '203.0.113.22')
        self.assertEqual(other.get_json()['already'], False)
        self.assertEqual(other.get_json()['count'], 2)
        self.assertEqual(other.get_json()['average'], 4.5)
        cookie = first.headers['Set-Cookie']
        token = cookie.split(';', 1)[0].split('=', 1)[1]
        fresh_ip = self.post('canister', 1, '203.0.113.23', cookie=token)
        self.assertEqual(fresh_ip.get_json()['already'], True)
        self.assertEqual(fresh_ip.get_json()['count'], 2)
        alone = self.client.get('/products/filter-porous', headers={'Origin': ORIGIN})
        self.assertEqual(alone.get_json()['count'], 0)
        self.assertIsNone(alone.get_json()['average'])

        evil = self.post('canister', 5, '203.0.113.24', origin='https://evil.example')
        self.assertEqual(evil.status_code, 403)

        cleared = db.reset_products(['canister'])
        self.assertEqual(cleared, ['canister'])
        after = self.client.get('/products/canister', headers={'Origin': ORIGIN})
        self.assertEqual(after.get_json()['count'], 0)
        self.assertIsNone(after.get_json()['average'])
        with db.connect() as conn:
            left = conn.execute('SELECT COUNT(*) AS n FROM product_votes').fetchone()['n']
        self.assertEqual(left, 0)

        self.post('suction-bag', 5, '203.0.113.30')
        self.post('pva-bag', 3, '203.0.113.31')
        db.reset_products()
        listed = self.client.get('/products', headers={'Origin': ORIGIN})
        for row in listed.get_json()['products']:
            self.assertEqual(row['count'], 0)
            self.assertIsNone(row['average'])
        with self.assertRaises(db.UnknownKey):
            db.reset_products(['not-a-product'])
        still = self.client.get('/products/base-holder', headers={'Origin': ORIGIN})
        self.assertEqual(still.get_json()['count'], 0)

    def test_product_rate_limit(self):
        ip = '203.0.113.40'
        for n in range(10):
            rv = self.post('oral-hygiene', 5, ip)
            self.assertEqual(rv.status_code, 200, n)
        blocked = self.post('oral-hygiene', 5, ip)
        self.assertEqual(blocked.status_code, 429)
        self.assertEqual(blocked.headers['Retry-After'], '60')
        self.assertNotIn(ip, blocked.get_data(as_text=True))


if __name__ == '__main__':
    unittest.main()
