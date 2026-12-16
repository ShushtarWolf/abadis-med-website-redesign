"""Shown ratings are the valid rows of the live list.

The committed widget posts to VOTE_ENDPOINT. Passing endpoint='' still
renders the display-only stars.
"""
import json
import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import article_ratings as ar

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
DATA = json.loads((ROOT / 'tools/redesign/data/article_ratings.json').read_text(encoding='utf-8'))


class ArticleRatingsTest(unittest.TestCase):
    def test_only_the_live_group(self):
        self.assertEqual(ar.VOTE_ENDPOINT, 'https://abadis-med.com/rating')
        self.assertFalse(ar.VOTE_ENDPOINT.endswith('/'))
        self.assertEqual(len(DATA['ratings']), 104)
        self.assertEqual(len(ar.ratings_by_path()), 101)
        self.assertFalse(ar.rating_is_shown(0, 4))
        self.assertFalse(ar.rating_is_shown(3, 0.5))
        self.assertFalse(ar.rating_is_shown(3, 5.01))
        self.assertTrue(ar.rating_is_shown(1, 1))
        self.assertTrue(ar.rating_is_shown(2, 5))
        skipped = {item['path'] for item in ar.skipped_ratings()}
        self.assertEqual(skipped, {
            '/تصفیه-فاضلاب-بیمارستانی/',
            '/فیلتر-های-متخلخل-در-صنعت-پزشکی/',
            '/کاربرد-pvc-مدیکال-گرید-در-تولید-لوله-ساکش/',
        })
        for path in skipped:
            self.assertIsNone(ar.lookup(path))
        for row in DATA['redirected_old_posts']:
            self.assertIsNone(ar.lookup(row['old_url']))
        for row in DATA['no_live_page']:
            self.assertIsNone(ar.lookup(row['old_url']))
        bag = ar.lookup('/کیسه-ساکشن-چیست/')
        self.assertEqual(bag['votes'], 254)
        self.assertEqual(bag['avg'], 4.81)

    def test_display_only_markup_and_schema(self):
        rec = ar.lookup('/کیسه-ساکشن-چیست/')
        html = ar.render_widget(rec, endpoint='')
        self.assertNotIn('<button', html)
        self.assertNotIn('data-vote-endpoint', html)
        self.assertNotIn('fetch(', html)
        self.assertNotIn('kk-star', html.lower())
        self.assertNotIn('wordpress', html.lower())
        self.assertIn('۲۵۴ رأی', html)
        self.assertIn('۴٫۸۱', html)
        self.assertIn('dir="rtl"', html)
        self.assertIn('lang="fa"', html)
        live = ar.render_widget(rec)
        self.assertIn('data-vote-endpoint="https://abadis-med.com/rating"', live)
        self.assertEqual(live.count('<button'), 5)
        self.assertNotIn('fetch(', live)
        on = ar.render_widget(rec, endpoint='https://ratings.example.test')
        self.assertIn('data-vote-endpoint="https://ratings.example.test"', on)
        self.assertEqual(on.count('<button'), 5)
        self.assertLess(on.find('data-vote="1"'), on.find('data-vote="5"'))
        self.assertIn('aria-label="۱ از ۵"', on)
        self.assertIn('role="radiogroup"', on)
        self.assertIn('type="button"', on)
        self.assertNotIn('art-rate-vote-row', on)
        self.assertNotIn('example.test', html)
        self.assertNotIn('fetch(', on)
        agg = ar.aggregate_dict(rec)
        self.assertEqual(list(agg), ['@type', 'ratingValue', 'ratingCount', 'bestRating', 'worstRating'])
        self.assertEqual(agg['@type'], 'AggregateRating')
        self.assertEqual(agg['ratingValue'], 4.81)
        self.assertEqual(agg['ratingCount'], 254)
        self.assertEqual(agg['bestRating'], 5)
        self.assertEqual(agg['worstRating'], 1)
        self.assertNotIn('price', json.dumps(agg).lower())
        js = (SITE / 'assets' / 'js' / 'site.js').read_text(encoding='utf-8')
        css = (SITE / 'assets' / 'css' / 'site.css').read_text(encoding='utf-8')
        self.assertLess(js.find('if (!box) return;'), js.find("endpoint + '/vote'"))
        self.assertIn("endpoint + '/ratings/'", js)
        widget_js = js[js.find('Article votes'):]
        self.assertIn("endpoint + '/ratings/'", widget_js)
        self.assertIn("endpoint + '/vote'", widget_js)
        self.assertNotIn('new URL(', widget_js)
        base = 'https://abadis-med.com/rating'
        self.assertEqual(base + '/ratings/' + 'slug', 'https://abadis-med.com/rating/ratings/slug')
        self.assertEqual(base + '/vote', 'https://abadis-med.com/rating/vote')
        self.assertIn('stars: stars', js)
        self.assertIn('3000', js)
        self.assertIn("credentials = 'include'", js)
        self.assertIn('پیش‌تر رأی داده‌اید', js)
        self.assertIn('رأی شما ثبت شد', js)
        self.assertNotIn('kk-star', js.lower())
        self.assertNotIn('wordpress', js.lower())
        self.assertNotIn('rating: rating', js)
        self.assertIn('touch-action: manipulation', css)
        self.assertIn('.art-rate.is-static', css)

    def test_site_pages(self):
        before = {
            'index': (SITE / 'index.html').read_bytes(),
            'sitemap': (SITE / 'sitemap.xml').read_bytes(),
            'redirects': (SITE / '_redirects').read_bytes(),
            'robots': (SITE / 'robots.txt').read_bytes(),
            'nginx': (SITE / 'liara_nginx.conf').read_bytes(),
        }
        self.assertEqual(ar.apply(), 101)
        self.assertEqual((SITE / 'index.html').read_bytes(), before['index'])
        self.assertEqual((SITE / 'sitemap.xml').read_bytes(), before['sitemap'])
        self.assertEqual((SITE / '_redirects').read_bytes(), before['redirects'])
        self.assertEqual((SITE / 'robots.txt').read_bytes(), before['robots'])
        self.assertEqual((SITE / 'liara_nginx.conf').read_bytes(), before['nginx'])
        pages = list(SITE.rglob('*.html'))
        texts = {p: p.read_text(encoding='utf-8') for p in pages}
        rated = [p for p, text in texts.items() if 'CreativeWorkSeries' in text and 'aggregateRating' in text]
        widgets = [p for p, text in texts.items() if '<!-- art-rate -->' in text]
        endpoints = [
            p for p, text in texts.items()
            if '<!-- art-rate -->' in text and 'data-vote-endpoint="https://abadis-med.com/rating"' in text
        ]
        self.assertEqual(len(rated), 101)
        self.assertEqual(len(widgets), 101)
        self.assertEqual(set(endpoints), set(widgets))
        for slug in (
            'تصفیه-فاضلاب-بیمارستانی',
            'فیلتر-های-متخلخل-در-صنعت-پزشکی',
            'کاربرد-pvc-مدیکال-گرید-در-تولید-لوله-ساکش',
        ):
            page = (SITE / slug / 'index.html').read_text(encoding='utf-8')
            self.assertNotIn('art-rate', page)
            self.assertNotIn('aggregateRating', page)
            self.assertIn('site.css?v=20261205e', page)
            self.assertIn('site.js?v=20261205ltr', page)
        bag = (SITE / 'کیسه-ساکشن-چیست' / 'index.html').read_text(encoding='utf-8')
        block = re.search(r'<!-- art-rate -->.*?<!-- /art-rate -->', bag, re.S).group(0)
        self.assertEqual(block.count('<button'), 5)
        self.assertIn('data-vote-endpoint="https://abadis-med.com/rating"', block)
        self.assertNotIn('https://abadis-ratings.liara.run', block)
        self.assertNotIn('price', block.lower())
        self.assertIn('site.css?v=20261212w', bag)
        self.assertIn('site.js?v=20261212w', bag)
        data = json.loads(re.search(
            r'<script type="application/ld\+json" data-abadis-ld>(.*?)</script>', bag, re.S).group(1))
        node = next(n for n in data['@graph'] if n.get('@type') == 'Article')
        self.assertNotIn('aggregateRating', node)
        series = [n for n in data['@graph'] if n.get('@type') == 'CreativeWorkSeries']
        self.assertEqual(len(series), 1)
        self.assertEqual(series[0]['name'], node['headline'])
        self.assertEqual(series[0]['url'], node['url'])
        self.assertEqual(series[0]['aggregateRating'], ar.aggregate_dict(ar.lookup('/کیسه-ساکشن-چیست/')))
        tag = (SITE / 'tag' / 'کیسه-ساکشن-چیست' / 'index.html').read_text(encoding='utf-8')
        self.assertNotIn('art-rate', tag)
        self.assertNotIn('aggregateRating', tag)
        # A second pass does not rewrite the page.
        again = ar.apply_html(bag, ar.lookup('/کیسه-ساکشن-چیست/'))
        self.assertEqual(again, bag)

    def test_rating_proxy_is_only_added_before_the_prefix_location(self):
        import url_migrate
        text = (SITE / 'liara_nginx.conf').read_text(encoding='utf-8')
        rating = text.find('location ^~ /rating/')
        root = text.find('\nlocation / {')
        self.assertGreater(rating, 0)
        self.assertLess(rating, root)
        self.assertIn(url_migrate.RATING_LOCATION.strip(), text)
        self.assertEqual(text.count('location ^~ /rating/'), 1)
        self.assertEqual(url_migrate._ensure_rating_location(text), text)
        sample = 'rewrite "^/a/?$" "https://$host/b/" permanent;\n\nlocation / {\n  try_files $uri $uri/ =404;\n}\n'
        inserted = url_migrate._ensure_rating_location(sample)
        self.assertLess(inserted.find('location ^~ /rating/'), inserted.find('\nlocation / {'))
        self.assertEqual(url_migrate._ensure_rating_location(inserted), inserted)
        plain = (SITE / 'redirects-nginx.conf').read_text(encoding='utf-8')
        self.assertNotIn('location ^~ /rating/', plain)
        self.assertNotIn('proxy_pass', plain)
        robots = (SITE / 'robots.txt').read_text(encoding='utf-8')
        self.assertNotIn('Disallow:', robots)


if __name__ == '__main__':
    unittest.main()
