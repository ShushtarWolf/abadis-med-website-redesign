"""Tests for the cookie-free visit counter. Uses DATABASE_URL (local Postgres)."""
import json
import os
import unittest
from datetime import timedelta

os.environ.setdefault('IP_HASH_SECRET', 'test-secret-0123456789')
os.environ['VISITS_ADMIN_KEY'] = 'k' * 40

import db  # noqa: E402
import visits  # noqa: E402
from app import app  # noqa: E402

UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
UA2 = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
ORIGIN = {'Origin': 'https://abadis-med.com'}


def xff(ip):
    # Direct (non-proxy) requests use one hop: the last X-Forwarded-For entry.
    return {'X-Forwarded-For': ip}


class VisitsTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        db.migrate()

    def setUp(self):
        visits.ensure_schema()
        visits.reset_limits()
        with db.connect() as conn:
            conn.execute('DELETE FROM visit_hits')
            conn.execute('DELETE FROM visit_salts')
        visits._salts.clear()
        self.c = app.test_client()

    def post(self, body, ua=UA, ip='203.0.113.5', headers=None):
        h = {'User-Agent': ua, **ORIGIN, **xff(ip)}
        h.update(headers or {})
        return self.c.post('/hit', data=json.dumps(body), content_type='text/plain', headers=h)

    def rows(self):
        with db.connect() as conn:
            return conn.execute('SELECT * FROM visit_hits ORDER BY id').fetchall()

    def stats(self, qs='', key='k' * 40):
        h = {'Authorization': 'Bearer ' + key} if key else {}
        return self.c.get('/stats' + qs, headers=h)

    def test_records_view(self):
        r = self.post({'p': '/en/products/suction-tube/?x=1', 'l': 'en-US', 'r': 'www.google.com'})
        self.assertEqual(r.status_code, 204)
        self.assertFalse(r.headers.getlist('Set-Cookie'))
        rows = self.rows()
        self.assertEqual(len(rows), 1)
        row = rows[0]
        self.assertEqual(row['path'], '/en/products/suction-tube/')
        self.assertEqual(row['lang'], 'en')
        self.assertEqual(row['ref_domain'], 'www.google.com')
        self.assertEqual(row['device'], 'mobile')
        self.assertEqual(row['day'], visits.tehran_today())
        self.assertEqual(len(row['visitor']), 64)
        self.assertNotIn('203.0.113.5', json.dumps(row, default=str))

    def test_same_visitor_same_hash_other_visitor_differs(self):
        self.post({'p': '/'})
        self.post({'p': '/about/'})
        self.post({'p': '/'}, ip='203.0.113.9')
        self.post({'p': '/'}, ua=UA2)
        hs = [r['visitor'] for r in self.rows()]
        self.assertEqual(hs[0], hs[1])
        self.assertNotEqual(hs[0], hs[2])
        self.assertNotEqual(hs[0], hs[3])

    def test_salt_changes_daily(self):
        today = visits.tehran_today()
        a = visits.visitor_hash('203.0.113.5', UA, today, visits.daily_salt(today), 'test-secret-0123456789')
        t2 = today + timedelta(days=1)
        b = visits.visitor_hash('203.0.113.5', UA, t2, visits.daily_salt(t2), 'test-secret-0123456789')
        self.assertNotEqual(a, b)

    def test_ignored(self):
        self.assertEqual(self.post({'p': '/'}, ua='Googlebot/2.1 (+http://www.google.com/bot.html)').status_code, 204)
        self.assertEqual(self.post({'p': '/'}, headers={'Origin': 'https://preview.example.com'}).status_code, 204)
        self.assertEqual(self.c.post('/hit', data='{"p":"/"}', headers={'User-Agent': UA}).status_code, 204)
        self.assertEqual(self.post({'p': '/'}, headers={'Sec-Purpose': 'prefetch'}).status_code, 204)
        self.assertEqual(self.post({'p': 'https://evil/'}).status_code, 204)
        self.assertEqual(self.rows(), [])

    def test_referer_fallback_and_internal_ref(self):
        r = self.c.post('/hit', data=json.dumps({'p': '/arabic/', 'r': 'https://abadis-med.com/x'}),
                        content_type='text/plain',
                        headers={'User-Agent': UA2, 'Referer': 'https://abadis-med.com/arabic/', **xff('203.0.113.7')})
        self.assertEqual(r.status_code, 204)
        row = self.rows()[0]
        self.assertEqual(row['lang'], 'ar')
        self.assertEqual(row['ref_domain'], '')
        self.assertEqual(row['device'], 'desktop')

    def test_rate_limit(self):
        os.environ['VISITS_RATE_PER_MIN'] = '3'
        try:
            codes = [self.post({'p': '/'}).status_code for _ in range(4)]
        finally:
            os.environ.pop('VISITS_RATE_PER_MIN', None)
        self.assertEqual(codes, [204, 204, 204, 429])

    def test_stats_auth(self):
        self.assertEqual(self.stats(key=None).status_code, 401)
        self.assertEqual(self.stats(key='wrong' * 8).status_code, 401)
        self.assertEqual(self.c.get('/stats', headers={'X-Admin-Key': 'k' * 40}).status_code, 200)

    def test_stats_numbers(self):
        self.post({'p': '/'})
        self.post({'p': '/'})
        self.post({'p': '/en/', 'l': 'en'}, ip='198.51.100.2', ua=UA2)
        today = visits.tehran_today()
        start = today - timedelta(days=2)
        r = self.stats(f'?from={start.isoformat()}&to={today.isoformat()}')
        self.assertEqual(r.status_code, 200)
        d = r.get_json()
        self.assertEqual(len(d['days']), 3)
        self.assertEqual(d['days'][-1], {'date': today.isoformat(), 'views': 3, 'visitors': 2})
        self.assertEqual(d['days'][0]['views'], 0)
        self.assertEqual(d['totals'], {'views': 3, 'visitors': 2})
        self.assertEqual(d['top_pages'][0], {'path': '/', 'views': 2, 'visitors': 1})
        d = self.stats('?lang=en').get_json()
        self.assertEqual(d['totals']['views'], 1)
        self.assertEqual(self.stats('?from=2026-01-10&to=2026-01-01').status_code, 400)
        self.assertEqual(self.stats('?from=bad').status_code, 400)

    def test_existing_routes(self):
        self.assertEqual(self.c.get('/health').status_code, 200)
        self.assertEqual(self.c.get('/products').status_code, 200)


if __name__ == '__main__':
    unittest.main()
