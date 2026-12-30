"""Product JSON-LD with no visitor rating on product pages.

Reads tools/redesign/data/product_ratings.json. There is no build-time
request. Product pages do not show a star widget and do not publish
AggregateRating or Review. A product with no votes gets no Product node.
A product with votes gets a Product node and no rating fields.

Run: python3 tools/redesign/product_ratings.py
build.py calls apply() after article_ratings.apply().
"""
from __future__ import annotations

import html as html_lib
import json
import re
import urllib.parse
from decimal import ROUND_HALF_UP, Decimal
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA_PATH = ROOT / 'data' / 'product_ratings.json'
SITE = ROOT.parent.parent / 'site'
FA_FILTERS_LD = ROOT / 'data' / 'ld-fa-filters.html'
LD_SNIPPET = {
    'محصولات/فیلترها/index.html': 'ld-fa-filters.html',
    'محصولات/مخزن/index.html': 'ld-fa-canister.html',
}

KEYS = (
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

SINGLES = {
    'محصولات/کیسه-ساکشن/index.html': 'suction-bag',
    'en/products/suction-bag/index.html': 'suction-bag',
    'arabic/كيس-الشفط/index.html': 'suction-bag',
    'محصولات/مخزن/index.html': 'canister',
    'en/products/canisters/index.html': 'canister',
    'arabic/خزانات/index.html': 'canister',
    'محصولات/اتصالات/index.html': 'connections',
    'en/products/connections/index.html': 'connections',
    'arabic/الوصلات/index.html': 'connections',
    'محصولات/پایه/index.html': 'base-holder',
    'en/products/base-and-holder/index.html': 'base-holder',
    'arabic/تثبیت/index.html': 'base-holder',
    'محصولات/ساکشن-تیوب/index.html': 'suction-tube',
    'en/suction-tube/index.html': 'suction-tube',
    'arabic/أنبوب-الشفط/index.html': 'suction-tube',
    'محصولات/سواب-های-دهانی-و-نگهدارنده/index.html': 'oral-hygiene',
    'en/products/oral-swabs-tube-holders/index.html': 'oral-hygiene',
    'arabic/نظافة-الفم/index.html': 'oral-hygiene',
    'محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/index.html': 'pva-bag',
    'en/products/specialized-bags-waste-management/index.html': 'pva-bag',
    'arabic/أكياس-متخصصة-وإدارة-النفايات/index.html': 'pva-bag',
}

FILTERS = (
    'محصولات/فیلترها/index.html',
    'en/products/filters/index.html',
    'arabic/الفلتر/index.html',
)

PREVIEWS = (
    'products-options/filters/index.html',
    'en/products-options/filters/index.html',
    'arabic/products-options/filters/index.html',
)

HUBS = ()

PVA_PAGES = (
    'محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/index.html',
    'en/products/specialized-bags-waste-management/index.html',
    'arabic/أكياس-متخصصة-وإدارة-النفايات/index.html',
)

FILTER_SPECS = (
    ('filter-antibacterial', 'anti', 'antibacterial', '040501'),
    ('filter-flow-stop', 'ght', 'flow-stop', '040502'),
    ('filter-porous', 'mot', 'porous', '011103'),
)

SITEMAP_DROP = (
    'https://abadis-med.com/products-options/filters/',
    'https://abadis-med.com/en/products-options/filters/',
    'https://abadis-med.com/arabic/products-options/filters/',
)

FILTER_HREFS = {
    'https://abadis-med.com/محصولات/فیلترها/',
    'https://abadis-med.com/en/products/filters/',
    'https://abadis-med.com/arabic/الفلتر/',
}

PVA_HREFLANG = (
    '<link rel="alternate" hreflang="fa-IR" href="https://abadis-med.com/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/">\n'
    '<link rel="alternate" hreflang="en" href="https://abadis-med.com/en/products/specialized-bags-waste-management/">\n'
    '<link rel="alternate" hreflang="ar" href="https://abadis-med.com/arabic/أكياس-متخصصة-وإدارة-النفايات/">\n'
    '<link rel="alternate" hreflang="x-default" href="https://abadis-med.com/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/">\n'
)

LANG_HREFS = {
    'محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/index.html': {
        '../../en/products/filters/': '../../en/products/specialized-bags-waste-management/',
        '../../arabic/الفلتر/': '../../arabic/أكياس-متخصصة-وإدارة-النفايات/',
    },
    'arabic/أكياس-متخصصة-وإدارة-النفايات/index.html': {
        '../../محصولات/فیلترها/': '../../محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/',
        '../../en/products/filters/': '../../en/products/specialized-bags-waste-management/',
        '../../arabic/الفلتر/': './',
    },
}

OLD_FILTER_DESC = {
    'fa': 'فیلتر — فیلتر آنتی باکتریال، فیلتر قطع کننده جریان (مسدود شونده)، فیلتر متخلخل',
    'ar': 'الفلاتر — الفلتر المضاد للبكتيريا، فلتر قاطع التدفق (انسدادي)، الفلتر المسامي',
}

_PRICE_KEYS = ('offers', 'price', 'priceCurrency', 'priceRange')
_RATING_TYPES = {'Review', 'AggregateRating'}
_SCRIPT_RE = re.compile(
    r'(<script\b[^>]*type="application/ld\+json"[^>]*>)(.*?)(</script>)',
    re.S,
)
_WIDGET_RE = re.compile(
    r'[ \t]*<!-- product-rate -->.*?<!-- /product-rate -->[ \t]*\n?',
    re.S,
)
_ROBOTS = '<meta name="robots" content="noindex, nofollow">'


def norm_rel(rel):
    return (rel or '').replace('\\', '/').lstrip('./')


def page_kind(rel):
    rel = norm_rel(rel)
    if rel in SINGLES:
        return 'single'
    if rel in FILTERS:
        return 'filters'
    if rel in PREVIEWS:
        return 'preview'
    if rel in HUBS:
        return 'hub'
    return None


def rating_number(average):
    """Same 2-decimal half-up rounding the ratings API publishes."""
    quantized = Decimal(str(average)).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)
    text = format(quantized, 'f')
    if '.' in text:
        text = text.rstrip('0').rstrip('.')
    return json.loads(text)


def load_ratings(path=None):
    path = Path(path) if path else DATA_PATH
    if not path.is_file():
        raise SystemExit('product ratings: missing ' + str(path))
    data = json.loads(path.read_text(encoding='utf-8'))
    products = data.get('products')
    if not isinstance(products, dict):
        raise SystemExit('product ratings: products object missing')
    out = {}
    for key in KEYS:
        row = products.get(key)
        if not isinstance(row, dict):
            raise SystemExit('product ratings: missing key ' + key)
        count = row.get('count')
        if isinstance(count, bool) or not isinstance(count, int) or count < 0:
            raise SystemExit('product ratings: bad count for ' + key)
        average = row.get('average')
        if count == 0:
            average = None
        elif isinstance(average, bool) or not isinstance(average, (int, float)):
            raise SystemExit('product ratings: bad average for ' + key)
        out[key] = {'average': average, 'count': count}
    return out


def count_for_key(key, ratings=None):
    ratings = ratings if ratings is not None else load_ratings()
    row = ratings.get(key)
    return 0 if not row else int(row['count'])


def _reject_price(node):
    if isinstance(node, dict):
        for key, val in node.items():
            if key in _PRICE_KEYS:
                raise SystemExit('product JSON-LD must not carry a price or an offer')
            _reject_price(val)
    elif isinstance(node, list):
        for item in node:
            _reject_price(item)


def _lang(html):
    match = re.search(r'<html[^>]*\blang="([a-z]{2})', html)
    lang = match.group(1) if match else 'fa'
    return lang if lang in ('fa', 'en', 'ar') else 'fa'


def _canonical(html, rel):
    match = re.search(r'<link rel="canonical" href="([^"]+)"', html)
    if match:
        url = html_lib.unescape(match.group(1)).split('#', 1)[0]
        if not url.endswith('/'):
            url += '/'
        return url
    path = norm_rel(rel)
    if path.endswith('index.html'):
        path = path[: -len('index.html')]
    return 'https://abadis-med.com/' + path


def _h1(html):
    match = re.search(r'<h1[^>]*>(.*?)</h1>', html, re.S)
    if not match:
        return ''
    return re.sub(r'\s+', ' ', html_lib.unescape(re.sub(r'<[^>]+>', ' ', match.group(1)))).strip()


def _meta_desc(html):
    match = re.search(r'<meta name="description" content="([^"]*)"', html)
    return html_lib.unescape(match.group(1)).strip() if match else ''


def _og_image(html, canonical):
    match = re.search(r'<meta property="og:image" content="([^"]+)"', html)
    if not match:
        return None
    return urllib.parse.urljoin(canonical, html_lib.unescape(match.group(1)).split('?', 1)[0])


def _strip_text(fragment):
    return re.sub(r'\s+', ' ', html_lib.unescape(re.sub(r'<[^>]+>', ' ', fragment))).strip()


def _without_products(graph):
    out = []
    for node in graph:
        if not isinstance(node, dict):
            out.append(node)
            continue
        if node.get('@type') == 'Product':
            continue
        if node.get('@type') == 'ItemList' and _contains_product(node):
            continue
        out.append(node)
    return out


def _contains_product(node):
    if isinstance(node, dict):
        if node.get('@type') == 'Product':
            return True
        return any(_contains_product(val) for val in node.values())
    if isinstance(node, list):
        return any(_contains_product(item) for item in node)
    return False


def _top_product(graph):
    for node in graph:
        if isinstance(node, dict) and node.get('@type') == 'Product':
            return json.loads(json.dumps(node))
    return None


def _insert_after_org(graph, nodes):
    if not nodes:
        return graph
    out = []
    placed = False
    for item in graph:
        out.append(item)
        if not placed and isinstance(item, dict) and item.get('@type') == 'Organization':
            out.extend(nodes)
            placed = True
    if not placed:
        out = list(nodes) + out
    return out


def _snippet_graph(rel):
    name = LD_SNIPPET.get(norm_rel(rel))
    if not name:
        return None
    path = ROOT / 'data' / name
    if not path.is_file():
        return None
    raw = path.read_text(encoding='utf-8')
    match = _SCRIPT_RE.search(raw)
    if not match:
        return None
    data = json.loads(match.group(2))
    graph = data.get('@graph') if isinstance(data, dict) else None
    return graph if isinstance(graph, list) else None


def _frozen_product(rel):
    from seo_postprocess import frozen_product
    return frozen_product(norm_rel(rel))


def _brand(lang):
    from seo_postprocess import ORG
    return ORG[lang][0]


def _strip_rating_schema(node):
    """Drop rating fields. Product pages do not publish them."""
    if isinstance(node, dict):
        node.pop('aggregateRating', None)
        node.pop('review', None)
        for val in list(node.values()):
            _strip_rating_schema(val)
    elif isinstance(node, list):
        kept = []
        for item in node:
            if isinstance(item, dict) and item.get('@type') in _RATING_TYPES:
                continue
            _strip_rating_schema(item)
            kept.append(item)
        if len(kept) != len(node):
            node[:] = kept


def _decorate(node, canonical, fragment, _rec):
    node = json.loads(json.dumps(node))
    _strip_rating_schema(node)
    node['@type'] = 'Product'
    node['@id'] = canonical + '#' + fragment
    node['url'] = canonical
    _reject_price(node)
    return node


def _synthesize(html, canonical, lang):
    name = _h1(html)
    if not name:
        raise SystemExit('product ratings: page has no h1 to restore a product')
    node = {
        '@type': 'Product',
        'name': name,
        'url': canonical,
        'brand': {'@type': 'Brand', 'name': _brand(lang)},
        'manufacturer': {'@id': 'https://abadis-med.com/#organization'},
        'inLanguage': lang,
    }
    desc = _meta_desc(html)
    if desc:
        node['description'] = desc
    image = _og_image(html, canonical)
    if image:
        node['image'] = image
    return node


def _single_source(rel, html, graph, canonical, lang):
    frozen = _frozen_product(rel)
    if frozen:
        return frozen
    snippet = _snippet_graph(rel)
    if snippet:
        found = _top_product(snippet)
        if found:
            return found
    found = _top_product(graph)
    if found:
        return found
    return _synthesize(html, canonical, lang)


def _fa_filter_sources(canonical):
    graph = _snippet_graph('محصولات/فیلترها/index.html')
    if not graph:
        raise SystemExit('product ratings: FA filters JSON-LD is missing')
    item = next((node for node in graph if isinstance(node, dict) and node.get('@type') == 'ItemList'), None)
    if not item:
        raise SystemExit('product ratings: FA filters ItemList is missing')
    by_frag = {}
    for el in item.get('itemListElement') or []:
        prod = el.get('item') if isinstance(el, dict) else None
        if not isinstance(prod, dict):
            continue
        frag = str(prod.get('@id') or '').rsplit('#', 1)[-1]
        by_frag[frag] = prod
    out = []
    for key, _tab, frag, _sku in FILTER_SPECS:
        prod = by_frag.get(frag)
        if not prod:
            raise SystemExit('product ratings: FA filter missing ' + frag)
        out.append((key, prod, item.get('name') or _h1('')))
    return out


def _tab_sources(html, canonical, lang):
    out = []
    for key, tab, frag, sku in FILTER_SPECS:
        match = re.search(
            r'<article\b[^>]*\bid="' + re.escape(tab) + r'"[^>]*>(.*?)</article>',
            html,
            re.S,
        )
        if not match:
            raise SystemExit('product ratings: missing filter tab ' + tab)
        body = match.group(1)
        heading = re.search(r'<h2[^>]*>(.*?)</h2>', body, re.S)
        name = _strip_text(heading.group(1)) if heading else ''
        if not name:
            raise SystemExit('product ratings: filter tab has no name ' + tab)
        node = {
            '@type': 'Product',
            'name': name,
            'sku': sku,
            'brand': {'@type': 'Brand', 'name': _brand(lang)},
            'manufacturer': {'@id': 'https://abadis-med.com/#organization'},
            'inLanguage': lang,
        }
        para = re.search(r'<p[^>]*>(.*?)</p>', body, re.S)
        if para:
            desc = _strip_text(para.group(1))
            if desc:
                node['description'] = desc
        image = re.search(r'<img\b[^>]*\bsrc="([^"]+)"', body)
        if image:
            node['image'] = urllib.parse.urljoin(canonical, html_lib.unescape(image.group(1)))
        out.append((key, node, frag))
    return out


def _filter_nodes(rel, html, canonical, lang, ratings):
    rel = norm_rel(rel)
    if rel == 'محصولات/فیلترها/index.html':
        sources = []
        for key, prod, _name in _fa_filter_sources(canonical):
            frag = next(frag for item_key, _tab, frag, _sku in FILTER_SPECS if item_key == key)
            sources.append((key, prod, frag))
        list_name = _fa_filter_sources(canonical)[0][2] or _h1(html) or 'فیلترها'
    else:
        sources = _tab_sources(html, canonical, lang)
        list_name = _h1(html)
    kept = []
    headings = []
    for key, prod, frag in sources:
        rec = ratings[key]
        headings.append((key, prod.get('name') or ''))
        if rec['count'] < 1:
            continue
        kept.append(_decorate(prod, canonical, frag, rec))
    if not kept:
        return [], headings
    item_list = {
        '@type': 'ItemList',
        'name': list_name,
        'url': canonical,
        'numberOfItems': len(kept),
        'itemListElement': [
            {'@type': 'ListItem', 'position': i, 'item': node}
            for i, node in enumerate(kept, 1)
        ],
    }
    _reject_price(item_list)
    return [item_list], headings


def _product_nodes(rel, html, graph, ratings):
    kind = page_kind(rel)
    if kind in ('preview', 'hub') or kind is None:
        return []
    canonical = _canonical(html, rel)
    lang = _lang(html)
    if kind == 'filters':
        nodes, _headings = _filter_nodes(rel, html, canonical, lang, ratings)
        return nodes
    key = SINGLES[norm_rel(rel)]
    rec = ratings[key]
    if rec['count'] < 1:
        return []
    source = _single_source(rel, html, graph, canonical, lang)
    return [_decorate(source, canonical, 'product', rec)]


def _parse_scripts(html, rel):
    matches = list(_SCRIPT_RE.finditer(html))
    if not matches:
        raise SystemExit('product ratings: missing JSON-LD ' + rel)
    parsed = []
    for match in matches:
        try:
            parsed.append(json.loads(match.group(2)))
        except json.JSONDecodeError as exc:
            raise SystemExit('product ratings: JSON-LD did not parse ' + rel) from exc
    return matches, parsed


def finalize_ld(html, rel, ratings=None):
    """Drop Product nodes with no votes. Never write AggregateRating or Review."""
    if not page_kind(rel):
        return html
    ratings = ratings if ratings is not None else load_ratings()
    matches, parsed = _parse_scripts(html, rel)
    for data in parsed:
        _strip_rating_schema(data)
    graphs = []
    for data in parsed:
        graph = data.get('@graph') if isinstance(data, dict) else None
        graphs.append(graph if isinstance(graph, list) else [])
    combined = []
    for graph in graphs:
        combined.extend(graph)
    nodes = _product_nodes(rel, html, combined, ratings)
    for data, graph in zip(parsed, graphs):
        if isinstance(data, dict) and isinstance(data.get('@graph'), list):
            data['@graph'] = _without_products(graph)
    if nodes:
        index = None
        for i, match in enumerate(matches):
            if 'data-abadis-ld' in match.group(1) and isinstance(parsed[i], dict):
                index = i
                break
        if index is None:
            index = 0
        data = parsed[index]
        if not isinstance(data, dict):
            raise SystemExit('product ratings: JSON-LD was not an object ' + rel)
        graph = data.get('@graph')
        if not isinstance(graph, list):
            graph = []
        data['@graph'] = _insert_after_org(graph, nodes)
    out = html
    for match, data in zip(reversed(matches), reversed(parsed)):
        blob = json.dumps(data, ensure_ascii=False).replace('</', '<\\/')
        out = out[:match.start(2)] + blob + out[match.end(2):]
    return out


def _fix_pva(html, rel):
    if norm_rel(rel) not in PVA_PAGES:
        return html
    lang = _lang(html)
    lead_match = re.search(r'<p class="lead">(.*?)</p>', html, re.S)
    lead = _strip_text(lead_match.group(1)) if lead_match else ''
    old = OLD_FILTER_DESC.get(lang)
    if old and lead:
        html = html.replace(old, lead)
    html = re.sub(
        r'<link rel="alternate" hreflang="[^"]*" href="(?:'
        + '|'.join(re.escape(href) for href in FILTER_HREFS)
        + r')">\n?',
        '',
        html,
    )
    marker = 'hreflang="ar" href="https://abadis-med.com/arabic/أكياس-متخصصة-وإدارة-النفايات/"'
    if marker not in html:
        html = html.replace('<link rel="canonical"', PVA_HREFLANG + '<link rel="canonical"', 1)
    for old_href, new_href in LANG_HREFS.get(norm_rel(rel), {}).items():
        html = html.replace(
            'class="lang-link" href="' + old_href + '"',
            'class="lang-link" href="' + new_href + '"',
        )
    return html


def _robots(html):
    if 'name="robots"' not in html:
        if '</title>' in html:
            return html.replace('</title>', '</title>\n' + _ROBOTS, 1)
        return html.replace('<head>', '<head>\n' + _ROBOTS, 1)
    return re.sub(r'<meta name="robots" content="[^"]*">', _ROBOTS, html, count=1)


def apply_html(html, rel, ratings=None):
    ratings = ratings if ratings is not None else load_ratings()
    rel = norm_rel(rel)
    kind = page_kind(rel)
    if not kind:
        return html
    if kind == 'single' and rel in PVA_PAGES:
        html = _fix_pva(html, rel)
    html = finalize_ld(html, rel, ratings)
    html = _WIDGET_RE.sub('', html)
    if kind == 'preview':
        html = _robots(html)
    return html


def _strip_sitemap(text):
    def repl(match):
        block = match.group(0)
        if any(loc in block for loc in SITEMAP_DROP):
            return ''
        return block
    return re.sub(r'[ \t]*<url>\s*.*?</url>\n?', repl, text, flags=re.S)


def apply():
    ratings = load_ratings()
    written = 0
    pages = list(SINGLES) + list(FILTERS) + list(PREVIEWS) + list(HUBS)
    for rel in pages:
        path = SITE / rel
        if not path.is_file():
            raise SystemExit('product ratings: missing page ' + rel)
        original = path.read_text(encoding='utf-8')
        updated = apply_html(original, rel, ratings)
        if updated != original:
            path.write_text(updated, encoding='utf-8')
            written += 1
    sitemap = SITE / 'sitemap.xml'
    if sitemap.is_file():
        original = sitemap.read_text(encoding='utf-8')
        updated = _strip_sitemap(original)
        if updated != original:
            sitemap.write_text(updated, encoding='utf-8')
            written += 1
    print(f'product ratings: {written} files written')
    return written


if __name__ == '__main__':
    apply()
