"""Replace a stale products menu with the current header nav.

Hand-published articles keep their own HTML. A posts rebuild does not
rewrite that HTML, so an old products dropdown (Other Products /
سایر محصولات / منتجات أخرى, and the old FA product labels) can survive.
This pass rewrites only <nav id="mainNav"> on pages that still have it.
"""
import re
from pathlib import Path

from i18n import LANGS, NAV
from layout import header

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
STALE = ('Other Products', 'سایر محصولات', 'منتجات أخرى')


def _lang(html):
    m = re.search(r'<html[^>]*\blang="([^"]+)"', html)
    code = (m.group(1) if m else 'fa').split('-')[0].lower()
    return code if code in LANGS else 'fa'


def _prefix(html):
    m = re.search(r'src="((?:\.\./)*)assets/img/abadis-logo-teal', html)
    return m.group(1) if m else '../'


def _cur(old_nav, lang, prefix):
    found = set()
    for m in re.finditer(r'<a\b([^>]*)>', old_nav):
        attrs = m.group(1)
        if 'aria-current="page"' not in attrs:
            continue
        hm = re.search(r'href="([^"]+)"', attrs)
        if hm:
            found.add(hm.group(1))
    root = LANGS[lang]['root']
    for item in NAV[lang]:
        key, href = item[0], item[1]
        if href.startswith('~'):
            target = prefix + href[1:]
        else:
            target = prefix + root + href
        target_path = target.split('#', 1)[0]
        if any(f.split('#', 1)[0].rstrip('/') == target_path.rstrip('/') for f in found):
            return key
    return 'articles'


def refresh_stale_navs():
    n = 0
    for path in SITE.rglob('index.html'):
        html = path.read_text(encoding='utf-8')
        m = re.search(r'<nav[^>]*\bid="mainNav".*?</nav>', html, re.S)
        if not m or not any(s in m.group(0) for s in STALE):
            continue
        lang = _lang(html)
        prefix = _prefix(html)
        cur = _cur(m.group(0), lang, prefix)
        fresh = header(prefix, cur, lang=lang, fa_path='')
        nav = re.search(r'<nav[^>]*\bid="mainNav".*?</nav>', fresh, re.S)
        if not nav:
            raise SystemExit(f'nav_refresh: generated header has no nav for {path}')
        html = html[:m.start()] + nav.group(0) + html[m.end():]
        path.write_text(html, encoding='utf-8')
        n += 1
        print('nav_refresh:', path.relative_to(SITE))
    print(f'nav_refresh: {n} page(s)')
    return n
