"""First-party visit stats: beacon, aggregation, login, DNT and bots."""
import json
import os
import unittest

os.environ.setdefault('DATABASE_URL', 'postgresql:///ratings_test')
os.environ.setdefault('IP_HASH_SECRET', 'test-secret-not-a-real-key')
os.environ.setdefault('ALLOWED_ORIGINS', 'https://abadis-med.com')
os.environ['STATS_ADMIN_USER'] = 'stats-admin'
os.environ['STATS_ADMIN_PASSWORD'] = 'local-sample-pass'
os.environ['TRUSTED_PROXY_HOPS'] = '1'

import db  # noqa: E402
import stats  # noqa: E402
from app import app  # noqa: E402

UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
ORIGIN = {'Origin': 'https://abadis-med.com'}


def xff(ip):
    return {'X-Forwarded-For': ip}


class StatsTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        db.migrate()

    def setUp(self):
        stats.ensure_schema()
        stats.reset_login_limits()
        with db.connect() as conn:
            for table in (
                'stats_daily', 'stats_pages', 'stats_sources', 'stats_events',
                'stats_visitors', 'stats_visitors_lang', 'stats_salts', 'stats_login_hits',
            ):
                conn.execute('DELETE FROM ' + table)
        stats._salts.clear()
        stats._schema_ready = True
        self.c = app.test_client()

    def post_hit(self, payload, ua=UA, ip='203.0.113.5', headers=None):
        h = {'User-Agent': ua, 'Content-Type': 'text/plain', **ORIGIN, **xff(ip)}
        h.update(headers or {})
        return self.c.post('/hit', data=json.dumps(payload), headers=h)

    def test_page_view_aggregates_and_skips_bot_and_dnt(self):
        ok = self.post_hit({'t': 'page_view', 'p': '/', 'l': 'fa', 'r': 'google.com'})
        self.assertEqual(ok.status_code, 204)
        again = self.post_hit({'t': 'page_view', 'p': '/محصولات/', 'l': 'fa', 'r': ''})
        self.assertEqual(again.status_code, 204)
        bot = self.post_hit({'t': 'page_view', 'p': '/', 'l': 'fa'}, ua='Googlebot/2.1')
        self.assertEqual(bot.status_code, 204)
        dnt = self.post_hit({'t': 'page_view', 'p': '/', 'l': 'fa'}, headers={'DNT': '1'})
        self.assertEqual(dnt.status_code, 204)
        with db.connect() as conn:
            daily = conn.execute('SELECT views, home_views, visitors FROM stats_daily WHERE lang = %s', ('fa',)).fetchone()
            sources = {row['source']: row['views'] for row in conn.execute('SELECT source, views FROM stats_sources')}
            pages = conn.execute('SELECT COUNT(*) AS n FROM stats_pages').fetchone()
        self.assertEqual(int(daily['views']), 2)
        self.assertEqual(int(daily['home_views']), 1)
        self.assertEqual(int(daily['visitors']), 1)
        self.assertEqual(sources.get('google.com'), 1)
        self.assertEqual(sources.get('direct'), 1)
        self.assertEqual(int(pages['n']), 2)

    def test_utm_and_clicks(self):
        self.post_hit({'t': 'page_view', 'p': '/en/', 'l': 'en', 'u': 'newsletter', 'r': 'google.com'})
        self.post_hit({'t': 'download', 'p': '/en/', 'l': 'en', 'n': 'Catalogue PDF'})
        self.post_hit({'t': 'whatsapp', 'p': '/en/', 'l': 'en', 'n': 'WhatsApp'})
        self.post_hit({'t': 'form_submit', 'p': '/en/contact-us/', 'l': 'en', 'n': 'contact'})
        with db.connect() as conn:
            source = conn.execute('SELECT source FROM stats_sources WHERE lang = %s', ('en',)).fetchone()
            kinds = {row['kind']: int(row['n']) for row in conn.execute('SELECT kind, SUM(n) AS n FROM stats_events GROUP BY kind')}
        self.assertEqual(source['source'], 'utm:newsletter')
        self.assertEqual(kinds['download'], 1)
        self.assertEqual(kinds['whatsapp'], 1)
        self.assertEqual(kinds['form_submit'], 1)

    def test_dashboard_requires_login_and_hides_password(self):
        denied = self.c.get('/admin/stats')
        self.assertEqual(denied.status_code, 401)
        self.assertIn('noindex', denied.headers.get('X-Robots-Tag', ''))
        self.assertNotIn('local-sample-pass', denied.get_data(as_text=True))
        bad = self.c.post('/admin/login', data={'username': 'stats-admin', 'password': 'wrong-password'})
        self.assertEqual(bad.status_code, 401)
        good = self.c.post('/admin/login', data={'username': 'stats-admin', 'password': 'local-sample-pass'})
        self.assertEqual(good.status_code, 303)
        cookie = good.headers.get('Set-Cookie', '')
        self.assertIn('abadis_stats=', cookie)
        self.assertIn('HttpOnly', cookie)
        page = self.c.get('/admin/stats?days=7', headers={'Cookie': cookie.split(';', 1)[0]})
        self.assertEqual(page.status_code, 200)
        html = page.get_data(as_text=True)
        self.assertIn('آمار بازدید آبادیس', html)
        self.assertIn('Kalameh', html)
        self.assertNotIn('local-sample-pass', html)

    def test_login_rate_limit(self):
        for _ in range(5):
            res = self.c.post(
                '/admin/login',
                data={'username': 'stats-admin', 'password': 'wrong-password'},
                headers=xff('203.0.113.9'),
            )
            self.assertEqual(res.status_code, 401)
        blocked = self.c.post(
            '/admin/login',
            data={'username': 'stats-admin', 'password': 'wrong-password'},
            headers=xff('203.0.113.9'),
        )
        self.assertEqual(blocked.status_code, 429)

    def test_ratings_health_still_works(self):
        res = self.c.get('/health')
        self.assertEqual(res.status_code, 200)
        self.assertTrue(res.get_json()['ok'])
