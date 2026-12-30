#!/usr/bin/env python3
"""Checks for the December audit fixes. Safe to extend.

Search Console 404s can be appended to GSC_URLS later. Each entry is a
request path. The script requests it on the local nginx and fails if the
final response is 404.

Run from the repo root:
    python3 tools/seo_audit_check.py
"""
from __future__ import annotations

import csv
import http.client
import json
import os
import re
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import time
import urllib.parse
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'
sys.path.insert(0, str(ROOT / 'tools' / 'redesign'))

# Append Search Console URLs here, one request path per item, for example
# "/old-path/" or "/?p=123". Empty until a follow-up adds them.
GSC_URLS = []

PRODUCT_PAGES = (
    '/محصولات/کیسه-ساکشن/',
    '/arabic/كيس-الشفط/',
    '/محصولات/اتصالات/',
    '/محصولات/پایه/',
    '/محصولات/ساکشن-تیوب/',
    '/محصولات/سواب-های-دهانی-و-نگهدارنده/',
    '/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/',
    '/en/products/oral-swabs-tube-holders/',
    '/en/products/specialized-bags-waste-management/',
    '/arabic/أكياس-متخصصة-وإدارة-النفايات/',
    '/arabic/نظافة-الفم/',
)
PRICE_KEYS = {'offers', 'price', 'priceCurrency'}
ARTICLE_TYPES = {'Article', 'NewsArticle', 'BlogPosting'}
HOST = 'abadis-med.com'
DESC_FIX = 'دستگاه-ساکشن-چیست/index.html'
META_PREFIX = 'متا: '


class Failures(list):
    def add(self, msg):
        self.append(msg)
        print('FAIL', msg)


def walk_keys(obj, bad):
    if isinstance(obj, dict):
        for key, val in obj.items():
            if key in PRICE_KEYS:
                bad.append(key)
            walk_keys(val, bad)
    elif isinstance(obj, list):
        for item in obj:
            walk_keys(item, bad)


def ld_blocks(text):
    return re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', text, re.S)


def check_jsonld(failures):
    import article_ratings as ar
    pages = 0
    blocks = 0
    rated_ok = 0
    shown = ar.ratings_by_path()
    skipped = {item['path'] for item in ar.skipped_ratings()}
    rated_seen = set()
    for path in SITE.rglob('*.html'):
        rel = path.relative_to(SITE).as_posix()
        if rel.startswith('articles-options/'):
            continue
        text = path.read_text(encoding='utf-8')
        pages += 1
        url = '/' + str(path.parent.relative_to(SITE)).replace('\\', '/')
        if url == '/.':
            url = '/'
        if not url.endswith('/'):
            url += '/'
        # Article widgets use the art-rate comment. Product widgets reuse the
        # class and are not article ratings.
        has_widget = '<!-- art-rate -->' in text
        series_count = 0
        article_rating = False
        any_rating = False
        for raw in ld_blocks(text):
            blocks += 1
            try:
                data = json.loads(raw)
            except json.JSONDecodeError as exc:
                failures.add(f'JSON-LD parse {rel}: {exc}')
                continue
            bad = []
            walk_keys(data, bad)
            if bad:
                failures.add(f'price field in {rel}: {bad}')
            graph = data.get('@graph') if isinstance(data, dict) else None
            nodes = graph if isinstance(graph, list) else [data]
            for node in nodes:
                if not isinstance(node, dict):
                    continue
                if node.get('@type') in ARTICLE_TYPES and 'aggregateRating' in node:
                    article_rating = True
                    any_rating = True
                if node.get('@type') == 'CreativeWorkSeries':
                    series_count += 1
                    any_rating = True
                    rating = node.get('aggregateRating') or {}
                    if url in shown:
                        rec = shown[url]
                        if rating.get('ratingValue') != rec['avg'] or rating.get('ratingCount') != rec['votes']:
                            failures.add(f'rating mismatch {url}: schema {rating} visible data {rec["avg"]}/{rec["votes"]}')
                        if rating.get('bestRating') != 5 or rating.get('worstRating') != 1:
                            failures.add(f'rating scale {url}')
                        if node.get('name') != next((n.get('headline') for n in nodes if isinstance(n, dict) and n.get('@type') in ARTICLE_TYPES), None):
                            failures.add(f'series name is not the headline {url}')
                        if ar.format_avg(rec['avg']) not in text or ar.format_count(rec['votes']) not in text:
                            failures.add(f'visible stars missing {url}')
        if url in shown:
            rated_seen.add(url)
            if article_rating or series_count != 1 or not has_widget:
                failures.add(f'rated page schema {url}: series={series_count} articleRating={article_rating} widget={has_widget}')
            else:
                rated_ok += 1
        elif any_rating or has_widget:
            failures.add(f'unexpected rating markup {url}')
        if url in skipped and (any_rating or has_widget):
            failures.add(f'excluded article has rating {url}')
    missing = set(shown) - rated_seen
    if missing:
        failures.add(f'rated pages missing from the tree: {len(missing)}')
    import product_ratings as pr
    ratings = pr.load_ratings()
    products = 0
    for url in PRODUCT_PAGES:
        fp = SITE / url.strip('/') / 'index.html'
        if not fp.is_file():
            failures.add('missing product page ' + url)
            continue
        rel = url.strip('/') + '/index.html'
        key = pr.SINGLES.get(rel)
        votes = ratings[key]['count'] if key else 0
        found = False
        for raw in ld_blocks(fp.read_text(encoding='utf-8')):
            data = json.loads(raw)
            graph = data.get('@graph') if isinstance(data, dict) else [data]
            if any(isinstance(n, dict) and n.get('@type') == 'Product' for n in graph):
                found = True
            if isinstance(data, dict):
                for node in graph:
                    if isinstance(node, dict) and node.get('@type') == 'ItemList':
                        for el in node.get('itemListElement') or []:
                            item = el.get('item') if isinstance(el, dict) else None
                            if isinstance(item, dict) and item.get('@type') == 'Product':
                                found = True
        if votes > 0:
            if not found:
                failures.add('no Product schema ' + url)
            else:
                products += 1
        elif found:
            failures.add('Product schema on a page with no votes ' + url)
    bag = (SITE / 'کیسه-ساکشن-چیست' / 'index.html').read_text(encoding='utf-8')
    if '۴٫۸۱' not in bag or '۲۵۴ رأی' not in bag or bag.count('art-rate-star') < 5:
        failures.add('visible stars on /کیسه-ساکشن-چیست/ are not 4.81 from 254')
    print(f'json-ld: {pages} pages, {blocks} blocks, {products} product pages, {rated_ok} rated pages')
    return rated_ok, products


def seo_fields(html):
    def one(pat):
        match = re.search(pat, html, re.S)
        return match.group(1) if match else ''
    hreflang = tuple(re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]*)"', html))
    return {
        'title': one(r'<title>(.*?)</title>'),
        'description': one(r'<meta name="description" content="([^"]*)"'),
        'og': one(r'<meta property="og:description" content="([^"]*)"'),
        'twitter': one(r'<meta name="twitter:description" content="([^"]*)"'),
        'canonical': one(r'<link rel="canonical" href="([^"]*)"'),
        'robots': one(r'<meta name="robots" content="([^"]*)"'),
        'hreflang': hreflang,
    }


# Filter previews are noindex and are the only sitemap URLs this change drops.
SITEMAP_DROPPED = {
    b'https://abadis-med.com/products-options/filters/',
    b'https://abadis-med.com/en/products-options/filters/',
    b'https://abadis-med.com/arabic/products-options/filters/',
}
PREVIEW_ROBOTS = {
    'site/products-options/filters/index.html',
    'site/en/products-options/filters/index.html',
    'site/arabic/products-options/filters/index.html',
}
PVA_PAGES = {
    'site/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/index.html',
    'site/en/products/specialized-bags-waste-management/index.html',
    'site/arabic/أكياس-متخصصة-وإدارة-النفايات/index.html',
}
ERROR_PAGES = {
    'site/404.html',
    'site/403.html',
    'site/50x.html',
}
PVA_HREFLANG = (
    ('fa-IR', 'https://abadis-med.com/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/'),
    ('en', 'https://abadis-med.com/en/products/specialized-bags-waste-management/'),
    ('ar', 'https://abadis-med.com/arabic/أكياس-متخصصة-وإدارة-النفايات/'),
    ('x-default', 'https://abadis-med.com/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/'),
)


def check_seo(failures):
    base_sm = subprocess.check_output(['git', 'show', 'origin/main:site/sitemap.xml'], cwd=ROOT)
    new_sm = (SITE / 'sitemap.xml').read_bytes()
    def locs(blob):
        return re.findall(rb'<loc>([^<]*)</loc>', blob)
    old_locs, new_locs = locs(base_sm), locs(new_sm)
    removed = set(old_locs) - set(new_locs)
    added = set(new_locs) - set(old_locs)
    if added or removed != SITEMAP_DROPPED:
        failures.add(
            f'sitemap locs changed ({len(old_locs)} -> {len(new_locs)}); '
            f'removed {sorted(removed)} added {sorted(added)}'
        )
    else:
        print(f'seo: sitemap {len(new_locs)} urls, filter previews removed')
    base_robots = subprocess.check_output(['git', 'show', 'origin/main:site/robots.txt'], cwd=ROOT)
    new_robots = (SITE / 'robots.txt').read_bytes()
    if base_robots != new_robots:
        failures.add('robots.txt changed')
    if b'Disallow:' in new_robots:
        failures.add('robots.txt contains Disallow')
    names = subprocess.check_output(
        ['git', 'diff', '--name-only', 'origin/main', '--', 'site'],
        cwd=ROOT, text=True,
    ).splitlines()
    desc_changes = []
    for rel in names:
        if not rel.endswith('.html') or not rel.startswith('site/'):
            continue
        path = ROOT / rel
        if not path.is_file():
            failures.add('html removed ' + rel)
            continue
        present = subprocess.run(
            ['git', 'cat-file', '-e', f'origin/main:{rel}'],
            cwd=ROOT, capture_output=True,
        )
        if present.returncode != 0:
            if rel in ERROR_PAGES:
                continue
            failures.add('html added ' + rel)
            continue
        old = subprocess.check_output(['git', 'show', f'origin/main:{rel}'], cwd=ROOT, text=True, errors='replace')
        new = path.read_text(encoding='utf-8')
        a, b = seo_fields(old), seo_fields(new)
        lead = ''
        if rel in PVA_PAGES:
            lead_match = re.search(r'<p class="lead">(.*?)</p>', new, re.S)
            if lead_match:
                lead = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', lead_match.group(1))).strip()
        for key in ('title', 'canonical', 'robots', 'hreflang'):
            if a[key] == b[key]:
                continue
            if key == 'robots' and rel in PREVIEW_ROBOTS and not a[key] and b[key] == 'noindex, nofollow':
                continue
            if key == 'hreflang' and rel in PVA_PAGES and b[key] == PVA_HREFLANG:
                continue
            failures.add(f'{key} changed {rel}')
        for key in ('description', 'og', 'twitter'):
            if a[key] == b[key]:
                continue
            prefix_fix = rel == 'site/' + DESC_FIX and a[key].startswith(META_PREFIX) and b[key] == a[key][len(META_PREFIX):]
            pva_fix = rel in PVA_PAGES and lead and b[key] == lead and ('فیلتر' in a[key] or 'الفلاتر' in a[key])
            error_fix = rel == 'site/404.html'
            if prefix_fix:
                desc_changes.append(key)
            elif not pva_fix and not error_fix:
                failures.add(f'{key} changed {rel}')
    # The old "متا:" prefix removal is already on main, so this diff is empty
    # unless that page changes again. A partial description edit still fails.
    if desc_changes and set(desc_changes) != {'description', 'og', 'twitter'}:
        failures.add(f'description fix keys: {desc_changes}')
    else:
        print('seo: titles and canonicals unchanged; filter previews noindex; PVA descriptions corrected')


def free_port():
    sock = socket.socket()
    sock.bind(('127.0.0.1', 0))
    port = sock.getsockname()[1]
    sock.close()
    return port


def start_nginx(port, work):
    binary = shutil.which('nginx')
    if not binary:
        raise SystemExit('nginx is not installed')
    for name in ('client_body', 'proxy', 'fastcgi', 'uwsgi', 'scgi'):
        (work / name).mkdir()
    conf = work / 'nginx.conf'
    conf.write_text(
        'worker_processes 1;\n'
        f'error_log {work / "error.log"} warn;\n'
        f'pid {work / "nginx.pid"};\n'
        'events { worker_connections 1024; }\n'
        'http {\n'
        f'  client_body_temp_path {work / "client_body"};\n'
        f'  proxy_temp_path {work / "proxy"};\n'
        f'  fastcgi_temp_path {work / "fastcgi"};\n'
        f'  uwsgi_temp_path {work / "uwsgi"};\n'
        f'  scgi_temp_path {work / "scgi"};\n'
        f'  access_log {work / "access.log"};\n'
        '  server {\n'
        f'    listen 127.0.0.1:{port};\n'
        f'    server_name {HOST};\n'
        f'    root {SITE};\n'
        f'    include {SITE / "liara_nginx.conf"};\n'
        '  }\n'
        '}\n',
        encoding='utf-8',
    )
    test = subprocess.run([binary, '-t', '-c', str(conf), '-p', str(work)], capture_output=True, text=True)
    if test.returncode != 0:
        raise SystemExit('nginx -t failed\n' + test.stderr + test.stdout)
    print('nginx -t ok')
    proc = subprocess.Popen([binary, '-c', str(conf), '-p', str(work), '-g', 'daemon off;'])
    deadline = time.time() + 5
    while time.time() < deadline:
        try:
            conn = http.client.HTTPConnection('127.0.0.1', port, timeout=1)
            conn.request('GET', '/', headers={'Host': HOST})
            conn.getresponse().read()
            conn.close()
            return proc
        except OSError:
            if proc.poll() is not None:
                err = (work / 'error.log').read_text(encoding='utf-8', errors='replace') if (work / 'error.log').is_file() else ''
                raise SystemExit('nginx exited\n' + err)
            time.sleep(0.05)
    raise SystemExit('nginx did not listen')


def request(port, target):
    conn = http.client.HTTPConnection('127.0.0.1', port, timeout=8)
    try:
        conn.request('GET', target, headers={'Host': HOST})
        resp = conn.getresponse()
        loc = resp.getheader('Location')
        body = resp.read(4096)
        return resp.status, loc, body
    finally:
        conn.close()


_NGINX_SOURCES = None


def _served_page(target):
    """True when nginx has no rewrite for this path and the page is published."""
    global _NGINX_SOURCES
    import redirect_chains as rc
    if _NGINX_SOURCES is None:
        text = (SITE / 'liara_nginx.conf').read_text(encoding='utf-8')
        _NGINX_SOURCES = rc._nginx_sources({'liara': text})
    path = urllib.parse.unquote(target.split('?', 1)[0])
    return rc._published(rc.redirect_key(path), _NGINX_SOURCES)


def same_host_path(loc):
    if not loc:
        return None
    if loc.startswith('/'):
        return loc
    parsed = urllib.parse.urlsplit(loc)
    if parsed.netloc in (HOST, 'www.' + HOST):
        return urllib.parse.urlunsplit(('', '', parsed.path, parsed.query, ''))
    return None


def hop_ok(port, target):
    """One redirect, then a local 200 that is not a stub. External 301 is one hop."""
    status, loc, body = request(port, target)
    if status == 200 and _served_page(target):
        # Published page that _redirects also names. Nginx serves the page.
        return None
    if status not in (301, 302, 307, 308):
        return f'{target} status {status}'
    if not loc:
        return f'{target} redirect without Location'
    nxt = same_host_path(loc)
    if nxt is None:
        if not loc.startswith('https://'):
            return f'{target} external Location is not https: {loc[:120]}'
        return None
    # /media/ is proxied to the Liara bucket. The old map sent these off-site,
    # and hop_ok accepted that external 301 without fetching the object.
    if nxt.startswith('/media/'):
        if not loc.startswith('https://') and not loc.startswith('/'):
            return f'{target} Location is not https: {loc[:120]}'
        return None
    if not loc.startswith('https://') and not loc.startswith('/'):
        return f'{target} Location is not https: {loc[:120]}'
    # Relative Location stays on the visitor's https page. Absolute must be https.
    if loc.startswith('http://'):
        return f'{target} Location is http: {loc[:120]}'
    status2, loc2, body2 = request(port, nxt)
    if status2 != 200:
        return f'{target} -> {nxt} status {status2}'
    if loc2:
        return f'{target} second hop {loc2[:120]}'
    if b'abadis-moved' in body2:
        return f'{target} landed on a redirect stub'
    return None


def redirect_targets():
    targets = []
    for line in (SITE / '_redirects').read_text(encoding='utf-8').splitlines():
        if not line or line.startswith('#') or not line.endswith(' 301'):
            continue
        parts = line.split()
        if len(parts) >= 3 and parts[-1] == '301':
            targets.append(parts[0])
    text = (SITE / 'liara_nginx.conf').read_text(encoding='utf-8')
    loc = None
    for line in text.splitlines():
        stripped = line.strip()
        match = re.match(r'^location = (/|/[A-Za-z0-9_-]+/) \{', stripped)
        if match:
            loc = match.group(1)
            continue
        if stripped.startswith('location '):
            loc = None
            continue
        query = re.search(r'if \(\$arg_(p|page_id) = "(\d+)"\)', line)
        if query and loc:
            base = loc if loc.endswith('/') else loc + '/'
            key = 'p' if query.group(1) == 'p' else 'page_id'
            targets.append(f'{base}?{key}={query.group(2)}')
    # literal percent-encoded query paths, even when the source line is already that
    extra = [t for t in targets if '%3Fp%3D' in t or '%3fp%3d' in t.lower()]
    return targets, len(extra)


def check_redirects(port, failures):
    targets, encoded = redirect_targets()
    print(f'redirects: {len(targets)} requests ({encoded} literal %3Fp%3D paths)')
    bad = []
    lock = threading.Lock()

    def one(target):
        try:
            err = hop_ok(port, target)
        except Exception as exc:
            err = f'{target} {exc}'
        if err:
            with lock:
                bad.append(err)

    with ThreadPoolExecutor(max_workers=24) as pool:
        futures = [pool.submit(one, t) for t in targets]
        for fut in as_completed(futures):
            fut.result()
    for err in bad[:12]:
        failures.add(err)
    if len(bad) > 12:
        failures.add(f'{len(bad) - 12} more redirect failures')
    if not bad:
        print(f'redirects: {len(targets)} sources are one hop')
    return len(targets) - len(bad)


def page_dirs():
    found = []
    for path in SITE.rglob('index.html'):
        rel = path.parent.relative_to(SITE).as_posix()
        if rel == '.':
            continue
        if rel.startswith('articles-options') or '/options' in rel:
            continue
        head = path.read_text(encoding='utf-8', errors='ignore')[:4000]
        if 'abadis-moved' in head:
            continue
        found.append('/' + rel)
    return found


def redirect_source_keys():
    import redirect_chains as rc
    keys = set()
    for line in (SITE / '_redirects').read_text(encoding='utf-8').splitlines():
        parts = line.split()
        if len(parts) >= 3 and parts[-1] == '301' and not line.startswith('#'):
            keys.add(rc.redirect_key(parts[0]).split('?')[0].rstrip('/'))
    return keys


def check_slashes(port, failures):
    sources = redirect_source_keys()
    targets = []
    for folder in page_dirs():
        bare = folder.rstrip('/')
        if bare in sources or bare + '/' in sources:
            continue
        targets.append(bare)
    targets.append('/rating')
    bad = []
    for target in targets:
        status, loc, _body = request(port, urllib.parse.quote(target, safe='/%'))
        if status not in (301, 302, 307, 308) or not loc:
            bad.append(f'{target} status {status} loc {loc}')
            continue
        if loc.startswith('http://'):
            bad.append(f'{target} http Location {loc}')
            continue
        nxt = same_host_path(loc)
        if target == '/rating':
            if nxt != '/rating/':
                bad.append(f'/rating Location {loc}')
            continue
        expected = target + '/'
        if urllib.parse.unquote(nxt or '') != expected and nxt != expected:
            bad.append(f'{target} -> {loc}')
            continue
        status2, loc2, body2 = request(port, nxt)
        if status2 != 200 or loc2 or b'abadis-moved' in body2:
            bad.append(f'{target} final {status2} {loc2}')
    for err in bad[:12]:
        failures.add(err)
    if len(bad) > 12:
        failures.add(f'{len(bad) - 12} more slash failures')
    if not bad:
        print(f'slash: {len(targets)} slashless urls 301 to https in one hop')


def check_rating_proxy(port, failures, work):
    try:
        status, loc, body = request(port, '/rating/health')
    except (TimeoutError, OSError):
        status, loc, body = 502, None, b''
    err = (work / 'error.log').read_text(encoding='utf-8', errors='replace') if work else ''
    proxied = status == 200 or status == 502 or 'abadis-ratings' in err or 'upstream' in err or 'resolver' in err
    if not proxied:
        failures.add(f'/rating/health status {status} body {body[:80]!r}')
    else:
        print(f'rating proxy: /rating/health status {status} (upstream is not on this machine)')
    status, loc, _body = request(port, '/rating')
    if status not in (301, 302) or same_host_path(loc) != '/rating/':
        failures.add(f'/rating without slash -> {status} {loc}')
    elif loc.startswith('http://'):
        failures.add('/rating Location is http')
    else:
        print('rating proxy: /rating redirects to /rating/')


def _final_local(port, target):
    status, loc, body = request(port, target)
    if status == 200:
        return status, urllib.parse.unquote(target.split('?', 1)[0]), loc
    if status not in (301, 302, 307, 308) or not loc:
        return status, None, loc
    nxt = same_host_path(loc)
    if nxt is None:
        return status, None, loc
    status2, loc2, body2 = request(port, nxt)
    path = urllib.parse.unquote(nxt.split('?', 1)[0])
    if not path.endswith('/') and '?' not in nxt:
        path += '/'
    return status2, path, loc2


def _norm_dir(path):
    path = urllib.parse.unquote(path or '')
    if not path.startswith('/'):
        path = '/' + path
    if path != '/' and not path.endswith('/'):
        path += '/'
    return path


def check_gsc_csv(port, failures):
    """Every URL in the Search Console export, grouped the way the audit asked."""
    import gsc_404
    csv_path = ROOT / 'tools' / 'redesign' / 'data' / 'gsc-404.csv'
    expected = {_norm_dir(src): _norm_dir(dst) for src, dst in gsc_404.PAGE_MAPPINGS}
    for src, dst in gsc_404.ALREADY:
        expected.setdefault(_norm_dir(src), _norm_dir(dst))
    prefix = gsc_404.PREFIX_REDIRECTS
    rows = list(csv.DictReader(csv_path.open(encoding='utf-8')))
    counts = {'A': 0, 'B': 0, 'C': 0}
    for row in rows:
        raw = urllib.parse.urlsplit(row['URL'])
        path = urllib.parse.unquote(raw.path)
        query = raw.query
        request_target = urllib.parse.quote(path, safe='/%')
        if query:
            request_target += '?' + query
        norm = _norm_dir(path)
        is_feed = path.rstrip('/').endswith('/feed')
        is_prefix = any(path.startswith(src) for src, _dst in prefix)
        is_page = norm in expected or is_prefix
        # Author archives that are already published sitemap pages stay as they are.
        author_live = path.startswith('/author/') or path.startswith('/arabic/author/') or '/author/' in path
        junk = (
            path.startswith('/jet-reviews-api/')
            or path.startswith('/factory-history/')
            or 'Telegram.me/tmpagroup' in path
            or path in ('/*', '/wp-*.php', '/arabic/wp-*.php')
            or 'preview=true' in query
            or path.startswith('/wp-content/')
            or path.startswith('/wp-includes/')
            or path.startswith('/wp-admin')
            or path.startswith('/wp-json')
            or '/wp-content/' in path
            or '/wp-includes/' in path
            or '/wp-json' in path
            or path.endswith('.php')
        )
        if is_feed:
            counts['B'] += 1
            parent = path[:path.rfind('/feed')]
            parent = _norm_dir(parent)
            status, landed, loc2 = _final_local(port, request_target)
            if parent == '/tag/نمایشگاه-شیراز/':
                if status not in (404, 410):
                    failures.add(f'feed should 404 {path} status {status}')
                continue
            if status != 200 or loc2 or _norm_dir(landed or '') != parent:
                failures.add(f'feed {path} -> {status} {landed}')
            continue
        if author_live and _served_page(request_target.split('?', 1)[0]):
            counts['C'] += 1
            continue
        if is_page and not junk:
            counts['A'] += 1
            want = expected.get(norm)
            if want is None:
                want = next(dst for src, dst in prefix if path.startswith(src))
                want = _norm_dir(want)
            status, landed, loc2 = _final_local(port, request_target)
            if status != 200 or loc2 or _norm_dir(landed or '') != want:
                failures.add(f'gsc page {path} -> {status} {landed} want {want}')
            continue
        counts['C'] += 1
        status, loc, _body = request(port, request_target)
        offsite = bool(loc) and same_host_path(loc) is None and status in (301, 302, 307, 308)
        # Legacy uploads used to 301 off-site to the Liara bucket. They now 301
        # to same-origin /media/, which Nginx proxies to that bucket.
        media_hop = False
        if loc and status in (301, 302, 307, 308):
            landed = same_host_path(loc) or ''
            media_hop = landed.startswith('/media/')
        if status not in (404, 410) and not offsite and not media_hop:
            failures.add(f'old url should stay 404 {path} status {status} {loc}')
    print(f'gsc csv: {len(rows)} urls, A {counts["A"]} mapped, B {counts["B"]} feeds, C {counts["C"]} left 404')


def check_gsc(port, failures):
    if not GSC_URLS:
        print('gsc: 0 extra urls (list is empty)')
        return
    for path in GSC_URLS:
        seen = []
        target = path
        status = None
        for _ in range(5):
            status, loc, _body = request(port, target)
            seen.append((status, target))
            nxt = same_host_path(loc) if loc else None
            if status in (301, 302, 307, 308) and nxt:
                target = nxt
                continue
            break
        if status == 404:
            failures.add(f'gsc 404 {path} via {seen}')
        else:
            print(f'gsc {path} -> {status}')


def main():
    failures = Failures()
    check_jsonld(failures)
    check_seo(failures)
    work = Path(tempfile.mkdtemp(prefix='abadis-nginx-'))
    proc = None
    try:
        port = free_port()
        proc = start_nginx(port, work)
        check_redirects(port, failures)
        check_slashes(port, failures)
        check_rating_proxy(port, failures, work)
        check_gsc_csv(port, failures)
        check_gsc(port, failures)
        conn = http.client.HTTPConnection('127.0.0.1', port, timeout=8)
        conn.request('GET', urllib.parse.quote('/کیسه-ساکشن-چیست/', safe='/%'), headers={'Host': HOST})
        resp = conn.getresponse()
        page = resp.read().decode('utf-8', 'replace')
        conn.close()
        if resp.status != 200 or '۴٫۸۱' not in page or '۲۵۴ رأی' not in page or page.count('art-rate-star') < 5:
            failures.add('served article does not show 4.81 from 254')
        else:
            print('served /کیسه-ساکشن-چیست/ shows 4.81 from 254')
    finally:
        if proc and proc.poll() is None:
            proc.terminate()
            try:
                proc.wait(timeout=3)
            except subprocess.TimeoutExpired:
                proc.kill()
    if failures:
        print(f'{len(failures)} failure(s)')
        return 1
    print('seo audit check passed')
    return 0


if __name__ == '__main__':
    sys.exit(main())
