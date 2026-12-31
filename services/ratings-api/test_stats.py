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
                'stats_hourly', 'stats_visit_sessions', 'stats_visitor_hours',
                'stats_utm', 'stats_click_ids', 'stats_ops_daily', 'daily_log_summary',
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
        page = self.c.get('/admin/stats?range=today', headers={'Cookie': cookie.split(';', 1)[0]})
        self.assertEqual(page.status_code, 200)
        html = page.get_data(as_text=True)
        self.assertIn('آمار بازدید آبادیس', html)
        self.assertIn('Kalameh', html)
        self.assertIn('بازدید واقعی محتمل', html)
        self.assertIn('کمپین UTM', html)
        self.assertIn('خلاصه لاگ سرور', html)
        self.assertIn('overflow-x: auto', html)
        self.assertIn('-webkit-overflow-scrolling: touch', html)
        self.assertIn('white-space: nowrap', html)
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

    def test_internal_utm_and_click_ids(self):
        self.post_hit({'t': 'page_view', 'p': '/en/', 'l': 'en', 'r': 'abadis-med.com'})
        self.post_hit({
            't': 'page_view', 'p': '/', 'l': 'fa', 'r': 'google.com',
            'u': 'newsletter', 'um': 'email', 'uc': 'nowruz', 'g': '1',
        })
        with db.connect() as conn:
            sources = {row['source'] for row in conn.execute('SELECT source FROM stats_sources')}
            utm = conn.execute(
                'SELECT utm_source, utm_medium, utm_campaign FROM stats_utm'
            ).fetchone()
            gclid = conn.execute(
                "SELECT views FROM stats_click_ids WHERE kind = 'gclid'"
            ).fetchone()
        self.assertIn('internal', sources)
        self.assertEqual(utm['utm_medium'], 'email')
        self.assertEqual(utm['utm_campaign'], 'nowruz')
        self.assertEqual(int(gclid['views']), 1)

    def test_import_summary_basic_auth_and_upsert(self):
        denied = self.c.post('/admin/import-summary', json={'date': '2026-12-30', 'page_views': 3})
        self.assertEqual(denied.status_code, 401)
        auth = {'Authorization': 'Basic ' + __import__('base64').b64encode(b'stats-admin:local-sample-pass').decode()}
        payload = {
            'date': '2026-12-30',
            'page_views': 12,
            'unique_visitors': 5,
            'homepage_fa': 4,
            'homepage_en': 2,
            'homepage_ar': 1,
            'referrers': {'google.com': 3, 'direct': 9},
            'top_pages': [{'path': '/', 'views': 4}],
            'hourly': [0] * 24,
            'gsc_clicks': 7,
            'gsc_impressions': 90,
            'source': 'liara-logs',
        }
        first = self.c.post('/admin/import-summary', json=payload, headers=auth)
        self.assertEqual(first.status_code, 200)
        payload['page_views'] = 15
        second = self.c.post('/admin/import-summary', json=payload, headers=auth)
        self.assertEqual(second.status_code, 200)
        with db.connect() as conn:
            row = conn.execute(
                'SELECT page_views, gsc_clicks FROM daily_log_summary WHERE date = %s',
                ('2026-12-30',),
            ).fetchone()
        self.assertEqual(int(row['page_views']), 15)
        self.assertEqual(int(row['gsc_clicks']), 7)

    def test_log_parser_counts_html_and_skips_bots(self):
        import importlib.util
        from pathlib import Path
        path = Path(__file__).resolve().parents[2] / 'scripts' / 'liara_log_summary.py'
        spec = importlib.util.spec_from_file_location('liara_log_summary', path)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        lines = [
            '203.0.113.5 - - [31/Dec/2026:10:00:00 +0330] "GET / HTTP/1.1" 200 123 "https://google.com/" "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15"',
            '203.0.113.5 - - [31/Dec/2026:10:01:00 +0330] "GET /assets/css/site.css HTTP/1.1" 200 123 "-" "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15"',
            '203.0.113.9 - - [31/Dec/2026:10:02:00 +0330] "GET /en/ HTTP/1.1" 200 123 "-" "Googlebot/2.1 (+http://www.google.com/bot.html)"',
            '203.0.113.8 - - [31/Dec/2026:11:00:00 +0330] "GET /arabic/ HTTP/1.1" 304 0 "-" "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0"',
        ]
        from datetime import date
        summary = mod.summarize(lines, date(2026, 12, 31), gsc_clicks=2, gsc_impressions=8)
        self.assertEqual(summary['page_views'], 2)
        self.assertEqual(summary['homepage_fa'], 1)
        self.assertEqual(summary['homepage_ar'], 1)
        self.assertEqual(summary['gsc_clicks'], 2)
        self.assertEqual(summary['referrers'].get('google.com'), 1)
