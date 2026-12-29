"""Product pages have no rating widget and no AggregateRating.

Zero votes remove every Product node. Votes restore a Product node without
a rating. A second run does not change the HTML. Article widgets stay.
"""
import json
import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fetch_product_ratings as fetch
import product_ratings as pr

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'

CANISTER = '''<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<title>Medical Canisters</title>
<link rel="canonical" href="https://abadis-med.com/en/products/canisters/">
<meta name="description" content="Canister copy">
<link rel="stylesheet" href="../../../assets/css/site.css?v=old">
<script type="application/ld+json" data-abadis-ld>{"@context":"https://schema.org","@graph":[
{"@type":"Organization","name":"Abadis Medical Reservoirs"},
{"@type":"Product","name":"Medical Canisters","url":"https://abadis-med.com/en/products/canisters/","description":"Canister copy"},
{"@type":"BreadcrumbList","itemListElement":[]}
]}</script>
</head>
<body>
<script src="../../../assets/js/site.js?v=old"></script>
<main id="main">
<section class="section" id="inquiry"></section>
</main>
</body></html>
'''

FILTERS = '''<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<title>Filter</title>
<link rel="canonical" href="https://abadis-med.com/en/products/filters/">
<link rel="stylesheet" href="../../../assets/css/site.css?v=old">
<script type="application/ld+json" data-abadis-ld>{"@context":"https://schema.org","@graph":[
{"@type":"Organization","name":"Abadis Medical Reservoirs"},
{"@type":"Product","name":"Filter","url":"https://abadis-med.com/en/products/filters/"},
{"@type":"BreadcrumbList","itemListElement":[]}
]}</script>
</head>
<body>
<script src="../../../assets/js/site.js?v=old"></script>
<main id="main">
<h1>Filter</h1>
<article class="ptab" id="anti"><h2>Antibacterial filter</h2><p>Stops bacteria.</p></article>
<article class="ptab" id="ght"><h2>Flow-stopper filter (shutoff)</h2><p>Stops the flow.</p></article>
<article class="ptab" id="mot"><h2>Porous filter</h2><p>Porous polyethylene.</p></article>
<section class="section" id="inquiry"></section>
</main>
</body></html>
'''

PREVIEW = '''<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head><title>Filters preview</title>
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[
{"@type":"Organization","name":"مخازن طبی آبادیس"},
{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":1,"item":{"@type":"Product","name":"فیلتر"}}]},
{"@type":"BreadcrumbList","itemListElement":[]}
]}</script>
</head><body><main id="main"></main></body></html>
'''

HUB = '''<!DOCTYPE html>
<html lang="en" dir="ltr">
<head><title>Hub</title>
<script type="application/ld+json" data-abadis-ld>{"@context":"https://schema.org","@graph":[
{"@type":"Organization","name":"Abadis Medical Reservoirs"},
{"@type":"Product","name":"Specialized Bags & Waste Management","url":"https://abadis-med.com/en/products/specialized-bags-waste-management/"},
{"@type":"BreadcrumbList","itemListElement":[]}
]}</script>
</head><body><main id="main"></main></body></html>
'''


def zeros():
    return {key: {'average': None, 'count': 0} for key in pr.KEYS}


def with_votes(**rows):
    ratings = zeros()
    ratings.update(rows)
    return ratings


def products_in(html):
    found = []
    for match in re.finditer(
        r'<script\b[^>]*type="application/ld\+json"[^>]*>(.*?)</script>',
        html,
        re.S,
    ):
        data = json.loads(match.group(1))
        graph = data.get('@graph') if isinstance(data, dict) else []
        for node in graph:
            if isinstance(node, dict) and node.get('@type') == 'Product':
                found.append(node)
            if isinstance(node, dict) and node.get('@type') == 'ItemList':
                for el in node.get('itemListElement') or []:
                    item = el.get('item') if isinstance(el, dict) else None
                    if isinstance(item, dict) and item.get('@type') == 'Product':
                        found.append(item)
    return found


class ProductRatingsTest(unittest.TestCase):
    def test_product_pages_have_no_widget_or_aggregate_rating(self):
        planted = CANISTER.replace(
            '{"@type":"BreadcrumbList","itemListElement":[]}',
            '{"@type":"Review","reviewRating":{"@type":"Rating","ratingValue":5}},'
            '{"@type":"BreadcrumbList","itemListElement":[]}',
        ).replace(
            '"description":"Canister copy"}',
            '"description":"Canister copy","aggregateRating":{"@type":"AggregateRating","ratingValue":4.5,"ratingCount":12}}',
        )
        planted = planted.replace(
            '<section class="section" id="inquiry"></section>',
            '<!-- product-rate -->\n<section class="art-rate product-rate"></section>\n<!-- /product-rate -->\n'
            '<section class="section" id="inquiry"></section>',
        )
        bare = pr.apply_html(planted, 'en/products/canisters/index.html', zeros())
        self.assertEqual(products_in(bare), [])
        self.assertNotIn('product-rate', bare)
        self.assertNotIn('AggregateRating', bare)
        self.assertNotIn('aggregateRating', bare)
        self.assertNotIn('"@type": "Review"', bare)
        self.assertNotIn('"@type":"Review"', bare)
        self.assertNotIn('Be the first to rate', bare)
        self.assertIn('site.css?v=old', bare)
        self.assertIn('site.js?v=old', bare)
        self.assertIn('"@type": "Organization"', bare)
        self.assertIn('"@type": "BreadcrumbList"', bare)
        self.assertNotIn('offers', bare.lower())
        self.assertLess(bare.find('id="main"'), bare.find('id="inquiry"'))
        again = pr.apply_html(bare, 'en/products/canisters/index.html', zeros())
        self.assertEqual(again, bare)

        rated = with_votes(**{'canister': {'average': 4.5, 'count': 12}})
        page = pr.apply_html(planted, 'en/products/canisters/index.html', rated)
        nodes = products_in(page)
        self.assertEqual(len(nodes), 1)
        node = nodes[0]
        self.assertEqual(node['@id'], 'https://abadis-med.com/en/products/canisters/#product')
        self.assertEqual(node['url'], 'https://abadis-med.com/en/products/canisters/')
        self.assertNotIn('aggregateRating', node)
        self.assertNotIn('review', node)
        self.assertNotIn('product-rate', page)
        self.assertNotIn('AggregateRating', page)
        self.assertNotIn('"Review"', page)
        self.assertEqual(pr.apply_html(page, 'en/products/canisters/index.html', rated), page)

    def test_filters_keep_only_rated_items_and_no_widgets(self):
        planted = FILTERS.replace(
            '<section class="section" id="inquiry"></section>',
            '<!-- product-rate -->\n<section class="section product-rate-group"></section>\n<!-- /product-rate -->\n'
            '<section class="section" id="inquiry"></section>',
        )
        empty = pr.apply_html(planted, 'en/products/filters/index.html', zeros())
        self.assertEqual(products_in(empty), [])
        self.assertNotIn('ItemList', empty)
        self.assertNotIn('product-rate', empty)
        self.assertNotIn('data-rating-key', empty)
        self.assertLess(empty.find('id="mot"'), empty.find('id="inquiry"'))
        self.assertEqual(pr.apply_html(empty, 'en/products/filters/index.html', zeros()), empty)

        rated = with_votes(**{
            'filter-antibacterial': {'average': 4.8, 'count': 5},
            'filter-porous': {'average': 3, 'count': 2},
        })
        page = pr.apply_html(planted, 'en/products/filters/index.html', rated)
        nodes = products_in(page)
        self.assertEqual([node['name'] for node in nodes], ['Antibacterial filter', 'Porous filter'])
        self.assertTrue(all('aggregateRating' not in node for node in nodes))
        self.assertEqual(nodes[0]['@id'], 'https://abadis-med.com/en/products/filters/#antibacterial')
        self.assertEqual(nodes[1]['@id'], 'https://abadis-med.com/en/products/filters/#porous')
        self.assertEqual(nodes[0]['url'], 'https://abadis-med.com/en/products/filters/')
        data = json.loads(re.search(
            r'<script\b[^>]*type="application/ld\+json"[^>]*>(.*?)</script>', page, re.S).group(1))
        item_list = next(node for node in data['@graph'] if node.get('@type') == 'ItemList')
        self.assertEqual([el['position'] for el in item_list['itemListElement']], [1, 2])
        self.assertEqual(item_list['numberOfItems'], 2)
        self.assertNotIn('product-rate', page)
        self.assertNotIn('AggregateRating', page)
        self.assertEqual(pr.apply_html(page, 'en/products/filters/index.html', rated), page)

    def test_preview_and_hub_have_no_product(self):
        preview = pr.apply_html(PREVIEW, 'products-options/filters/index.html', zeros())
        self.assertEqual(products_in(preview), [])
        self.assertNotIn('product-rate', preview)
        self.assertIn('<meta name="robots" content="noindex, nofollow">', preview)
        self.assertIn('"@type": "Organization"', preview)
        self.assertIn('"@type": "BreadcrumbList"', preview)
        self.assertEqual(pr.apply_html(preview, 'products-options/filters/index.html', zeros()), preview)
        hub = pr.apply_html(HUB, 'en/products/specialized-bags-waste-management/index.html', zeros())
        self.assertEqual(products_in(hub), [])
        self.assertNotIn('product-rate', hub)
        self.assertNotIn('name="robots"', hub)
        self.assertEqual(pr.apply_html(hub, 'en/products/specialized-bags-waste-management/index.html', zeros()), hub)

    def test_fa_page_and_snapshot_contract(self):
        html = CANISTER.replace('lang="en"', 'lang="fa"').replace('dir="ltr"', 'dir="rtl"')
        html = html.replace('en/products/canisters/', 'محصولات/مخزن/')
        page = pr.apply_html(html, 'محصولات/مخزن/index.html', zeros())
        self.assertIn('dir="rtl"', page)
        self.assertNotIn('product-rate', page)
        self.assertNotIn('رأی', page)
        rated = with_votes(**{'canister': {'average': 4.25, 'count': 2}})
        page = pr.apply_html(html, 'محصولات/مخزن/index.html', rated)
        self.assertNotIn('۴٫۲۵', page)
        self.assertNotIn('product-rate', page)
        node = products_in(page)[0]
        self.assertNotIn('aggregateRating', node)
        self.assertTrue(node.get('name'))
        snapshot = pr.load_ratings()
        self.assertEqual(set(snapshot), set(pr.KEYS))
        for row in snapshot.values():
            self.assertEqual(row['count'], 0)
            self.assertIsNone(row['average'])
        schema = (ROOT / 'services/ratings-api/schema.sql').read_text(encoding='utf-8')
        for key in pr.KEYS:
            self.assertIn("'" + key + "'", schema)
        with self.assertRaises(ValueError):
            fetch.build_document({'products': []}, '2026-12-15T00:00:00Z')
        document = fetch.build_document({
            'products': [
                {'key': key, 'average': None, 'count': 0} for key in pr.KEYS
            ]
        }, '2026-12-15T00:00:00Z')
        self.assertEqual(list(document['products']), list(pr.KEYS))
        self.assertIsNone(document['products']['suction-bag']['average'])

    def test_built_site_has_no_unrated_product_node(self):
        pr.apply()
        before = {}
        pages = list(pr.SINGLES) + list(pr.FILTERS) + list(pr.PREVIEWS) + list(pr.HUBS)
        for rel in pages:
            before[rel] = (SITE / rel).read_bytes()
        pr.apply()
        for rel in pages:
            self.assertEqual((SITE / rel).read_bytes(), before[rel], rel)
        sitemap = (SITE / 'sitemap.xml').read_text(encoding='utf-8')
        for loc in pr.SITEMAP_DROP:
            self.assertNotIn(loc, sitemap)
        js = (SITE / 'assets/js/site.js').read_text(encoding='utf-8')
        css = (SITE / 'assets/css/site.css').read_text(encoding='utf-8')
        self.assertIn(":not(.product-rate)", js)
        self.assertNotIn(".product-rate[data-rating-key]", js)
        self.assertNotIn("'/products/vote'", js)
        self.assertIn("endpoint + '/ratings/'", js)
        self.assertIn("endpoint + '/vote'", js)
        self.assertNotIn('.product-rate', css)
        self.assertIn('.art-rate', css)
        for rel in pages:
            text = (SITE / rel).read_text(encoding='utf-8')
            self.assertNotIn('"@type": "Product"', text, rel)
            self.assertNotIn('"@type":"Product"', text, rel)
            self.assertNotIn('AggregateRating', text, rel)
            self.assertNotIn('product-rate', text, rel)
            self.assertNotIn('data-rating-key', text, rel)
            if rel in pr.PREVIEWS:
                self.assertIn('noindex, nofollow', text)
        fa_filters = (SITE / 'محصولات/فیلترها/index.html').read_text(encoding='utf-8')
        self.assertLess(fa_filters.find('id="mot"'), fa_filters.find('id="inquiry"'))
        self.assertNotIn('امتیاز این محصول', fa_filters)
        en_filters = (SITE / 'en/products/filters/index.html').read_text(encoding='utf-8')
        self.assertIn('dir="ltr"', en_filters)
        self.assertNotIn('Rate this product', en_filters)
        ar_filters = (SITE / 'arabic/الفلتر/index.html').read_text(encoding='utf-8')
        self.assertNotIn('قيّم هذا المنتج', ar_filters)
        pva = (SITE / 'محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/index.html').read_text(encoding='utf-8')
        self.assertNotIn('https://abadis-med.com/محصولات/فیلترها/', pva)
        self.assertIn('https://abadis-med.com/arabic/أكياس-متخصصة-وإدارة-النفايات/', pva)
        self.assertIn('کیسه محلول در آب', pva)
        self.assertIn('به زودی', pva)
        article = (SITE / 'کیسه-ساکشن-چیست/index.html').read_text(encoding='utf-8')
        self.assertIn('<!-- art-rate -->', article)
        self.assertIn('CreativeWorkSeries', article)


if __name__ == '__main__':
    unittest.main()
