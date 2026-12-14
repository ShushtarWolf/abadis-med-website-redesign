"""301s for the December Search Console 404 export.

Real pages point at the current page in one hop. /path/feed/ points at
/path/ when that page is published. Old /wp-content/ and junk URLs are
left alone.

Run: python3 tools/redesign/gsc_404.py
"""
from __future__ import annotations

import csv
import os
import urllib.parse

# Source path -> current page. Both forms (with and without the slash)
# are written. Destinations are published pages, not other redirects.
PAGE_MAPPINGS = [
    ('/راهنمای-نصب-مخازن/', '/نحوه-نصب-مخازن/'),
    ('/blog/the-most-common-pathogens/', '/en/the-most-common-pathogens/'),
    ('/منتجات/', '/arabic/منتجات/'),
    ('/_citynmg/ایلام/', '/لیست-نمایندگان/'),
    ('/blog/introduction-of-single-dose-suction-bag/', '/en/introduction-of-single-dose-suction-bag/'),
    ('/products/fixture/', '/fixture/'),
    ('/blog/اطلاعیه-شماره-۱-بیست-و-دومین-نمایشگاه-ب/', '/صورة-للمعرض-الدولي-الثاني-والعشرون-في/'),
    ('/۲۰-ژورنال-تجهیزات-پزشکی-که-هر-پژوهشگر-ب/', '/20-ژورنال-معتبر-تجهیزات-پزشکی/'),
    ('/tag/آبادیس-نیوز/', '/آخرین-اخبار/'),
    ('/news/رونمایی-از-محصول-فیکسر-آبادیس/', '/رونمایی-از-محصول-فیکسر-آبادیس/'),
    ('/کیسه-ساکشن/', '/محصولات/کیسه-ساکشن/'),
    ('/ar/انواع-دستگاه-ساکشن/', '/دستگاه-ساکشن-چیست/'),
]
# GSC truncated this slug. The prefix matches the saved URL and any longer form.
PREFIX_REDIRECTS = [
    ('/ضرورت-استفاده-از-کیسه-های-ساکشن-یک',
     '/strategicity-and-necessity-of-using-disposable-suction-bags-part-ii/'),
]
# Already one hop, or only missing its trailing slash. No new rule.
ALREADY = [
    ('/types-of-hospital-infections/', '/اصول-و-مبانی-کنترل-عفونت-های-بیمارستان/'),
    ('/_citynmg/خوزستان', '/_citynmg/خوزستان/'),
]


def _site():
    import url_migrate
    return url_migrate.SITE


def _encode(path):
    return urllib.parse.quote(path, safe='/-_.~')


def _existing_sources(text):
    import redirect_chains as rc
    keys = set()
    for line in text.splitlines():
        parts = line.split()
        if len(parts) >= 3 and parts[-1] == '301' and not line.startswith('#'):
            keys.add(rc.redirect_key(parts[0]))
    return keys


def _nginx_has(text, src):
    import redirect_chains as rc
    want = rc.redirect_key(src)
    for line in text.splitlines():
        matched = rc.RE_REWRITE.match(line.strip())
        if not matched or rc._is_generated_slash_rule(matched.group(4)):
            continue
        if rc.source_from_pattern(matched.group(2)) == want:
            return True
    return False


def _append_redirect(lines, src, dst):
    enc_src = _encode(src if src.endswith('/') else src + '/')
    enc_dst = _encode(dst if dst.endswith('/') else dst + '/')
    bare = enc_src[:-1] if enc_src.endswith('/') else enc_src
    lines.append(f'{enc_src} {enc_dst} 301\n')
    lines.append(f'{bare} {enc_dst} 301\n')


def _nginx_line(src, dst):
    import redirect_chains as rc
    key = src.rstrip('/')
    pat = rc._unescape_nginx(key) if False else key
    # re.escape is wrong for nginx; mirror url_migrate.emit_nginx
    import re
    pat = re.escape(key).replace('\\/', '/').replace('\\-', '-')
    return f'rewrite "^{pat}/?$" "https://$host{_encode(dst if dst.endswith("/") else dst + "/")}" permanent;\n'


def _prefix_line(src, dst):
    import re
    pat = re.escape(src).replace('\\/', '/').replace('\\-', '-')
    return f'rewrite "^{pat}" "https://$host{_encode(dst)}" permanent;\n'


def _feed_rows(csv_path):
    import redirect_chains as rc
    import url_migrate
    site = _site()
    text = open(os.path.join(site, 'liara_nginx.conf'), encoding='utf-8').read()
    redirects = open(os.path.join(site, '_redirects'), encoding='utf-8').read()
    plain = open(os.path.join(site, 'redirects-nginx.conf'), encoding='utf-8').read()
    graph = rc._load_graph({'_redirects': redirects, 'liara': text, 'plain': plain})
    nginx = rc._nginx_sources({'liara': text})
    rows = []
    seen = set()
    for row in csv.DictReader(open(csv_path, encoding='utf-8')):
        path = urllib.parse.unquote(urllib.parse.urlsplit(row['URL']).path)
        if not path.rstrip('/').endswith('/feed'):
            continue
        parent = path[:path.rfind('/feed')]
        if not parent.endswith('/'):
            parent += '/'
        key = rc.redirect_key(parent)
        if key in seen:
            continue
        seen.add(key)
        if rc._published(key, nginx):
            rows.append((key, key))
            continue
        if key in graph:
            ends = rc._terminals(graph, key, nginx_sources=nginx)
            if len(ends) == 1 and rc._live_page(next(iter(ends))):
                rows.append((key, next(iter(ends))))
    return rows


def apply_gsc_redirects(csv_path=None):
    import redirect_chains as rc
    import url_migrate
    site = _site()
    if csv_path is None:
        csv_path = os.path.join(os.path.dirname(__file__), 'data', 'gsc-404.csv')
    redir_path = os.path.join(site, '_redirects')
    nginx_path = os.path.join(site, 'liara_nginx.conf')
    plain_path = os.path.join(site, 'redirects-nginx.conf')
    redirects = open(redir_path, encoding='utf-8').read()
    nginx = open(nginx_path, encoding='utf-8').read()
    plain = open(plain_path, encoding='utf-8').read()
    have = _existing_sources(redirects)
    new_redir = []
    new_nginx = []
    added = []

    def consider(src, dst, prefix=False):
        key = rc.redirect_key(src)
        if not prefix and key in have:
            return
        if not rc._live_page(rc.redirect_key(dst)):
            raise SystemExit('gsc redirect target is not a page: ' + dst)
        if not prefix and rc._nginx_sources({'liara': nginx}) and rc.redirect_key(dst) in rc._nginx_sources({'liara': nginx}):
            raise SystemExit('gsc redirect target is itself a redirect: ' + dst)
        if prefix:
            line = _prefix_line(src, dst)
            if line.strip() in nginx:
                return
            new_nginx.append(line)
            added.append((src, dst, 'prefix'))
            return
        if _nginx_has(nginx, src):
            return
        _append_redirect(new_redir, src, dst)
        new_nginx.append(_nginx_line(src, dst))
        have.add(key)
        added.append((src, dst, 'exact'))

    for src, dst in PAGE_MAPPINGS:
        consider(src, dst)
    for src, dst in PREFIX_REDIRECTS:
        consider(src, dst, prefix=True)
    if os.path.isfile(csv_path):
        for src, dst in _feed_rows(csv_path):
            consider(src + 'feed/' if src.endswith('/') else src + '/feed/', dst)

    if new_redir:
        if not redirects.endswith('\n'):
            redirects += '\n'
        redirects += '# Search Console 404s, one hop to the current page\n' + ''.join(new_redir)
        open(redir_path, 'w', encoding='utf-8').write(redirects)
    if new_nginx:
        block = ''.join(new_nginx)
        marker = '\n# BEGIN abadis-https-slash'
        if marker in nginx:
            nginx = nginx.replace(marker, '\n' + block + marker, 1)
        else:
            nginx += block
        nginx = url_migrate._ensure_feed_location(nginx)
        open(nginx_path, 'w', encoding='utf-8').write(nginx)
        if marker in plain:
            plain = plain.replace(marker, '\n' + block + marker, 1)
        else:
            plain += ('\n' if plain and not plain.endswith('\n') else '') + block
        open(plain_path, 'w', encoding='utf-8').write(plain)
    else:
        updated = url_migrate._ensure_feed_location(nginx)
        if updated != nginx:
            open(nginx_path, 'w', encoding='utf-8').write(updated)
    print(f'gsc 404: {len(added)} new rules')
    return added


if __name__ == '__main__':
    apply_gsc_redirects()
