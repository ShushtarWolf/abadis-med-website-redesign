#!/usr/bin/env python3
"""Contact call-to-action on article pages.

Reuses the product-page inquiry band (.cta-band). Idempotent: a second run
replaces the marked block and leaves the rest of the page unchanged.

Run: python3 tools/redesign/article_contact_cta.py
"""
from __future__ import annotations

import re
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent.parent / 'site'

START = '<!-- article-contact-cta -->'
END = '<!-- /article-contact-cta -->'
CSS_VERSION = '20261229cta'

COPY = {
    'fa': {
        'h': 'آماده سفارش برای مرکز درمانی شما',
        'p': 'برای لیست قیمت، نمونه و هماهنگی نصب با تیم فروش مخازن طبی آبادیس در تماس باشید.',
        'contact': 'ارتباط با ما',
        'products': 'محصولات',
        'call': 'تماس با فروش',
        'wa': 'درخواست نمونه در واتس‌اپ',
        'contact_href': 'ارتباط-با-ما/',
        'products_href': 'محصولات/',
    },
    'en': {
        'h': 'Ready to supply your centre',
        'p': 'Contact the Abadis sales team for a price list, a sample, or installation.',
        'contact': 'Contact Us',
        'products': 'Products',
        'call': 'Call sales',
        'wa': 'Request a sample on WhatsApp',
        'contact_href': 'en/contact-us/',
        'products_href': 'en/products/',
    },
    'ar': {
        'h': 'جاهزون للتوريد إلى مركزكم',
        'p': 'للتسعير أو العينة أو تنسيق التركيب، تواصلوا مع مبيعات مخازن آباديس الطبية.',
        'contact': 'اتصل بنا',
        'products': 'المنتجات',
        'call': 'الاتصال بالمبيعات',
        'wa': 'طلب عينة عبر واتساب',
        'contact_href': 'arabic/اتصل-بنا/',
        'products_href': 'arabic/منتجات/',
    },
}

_BOX_RE = re.compile(r'[ \t]*' + re.escape(START) + r'.*?' + re.escape(END) + r'\n?', re.S)
_CRUMB_RE = re.compile(r'<p class="crumbs">(.*?)</p>', re.S)
_FOOT_OPEN_RE = re.compile(r'<div class="article-foot\b[^"]*">')
_ARTICLE_RE = re.compile(r'<article\b[^>]*class="[^"]*article prose[^"]*"[^>]*>.*?</article>', re.S)
_DIV_RE = re.compile(r'</?div\b[^>]*>', re.I)

SKIP_DIRS = {
    'مقالات', 'articles', 'blog', 'latest-news', 'الاخبار',
}


def lang_of(rel: str) -> str:
    if rel.startswith('en/'):
        return 'en'
    if rel.startswith('arabic/'):
        return 'ar'
    return 'fa'


def is_article_page(rel: str, html: str) -> bool:
    if not rel.endswith('/index.html') and rel != 'index.html':
        return False
    parts = rel.split('/')
    if len(parts) >= 2 and parts[-2] in SKIP_DIRS and len(parts) == 2:
        return False
    if 'article prose' not in html:
        return False
    m = _CRUMB_RE.search(html)
    if not m:
        return False
    crumbs = re.sub(r'<[^>]+>', '', m.group(1))
    lang = lang_of(rel)
    if lang == 'fa':
        return 'مقالات' in crumbs and 'آخرین اخبار' not in crumbs
    if lang == 'en':
        return 'Articles' in crumbs and 'News' not in crumbs
    # Arabic posts are listed on /arabic/articles/ even when the crumb says الاخبار.
    return 'article-foot' in html


def prefix_for(rel: str) -> str:
    return '../' * rel.count('/')


def block(lang: str, prefix: str) -> str:
    c = COPY[lang]
    contact = prefix + c['contact_href']
    products = prefix + c['products_href']
    return (
        f'{START}\n'
        f'    <div class="cta-band reveal article-cta">\n'
        f'      <h2>{c["h"]}</h2>\n'
        f'      <p>{c["p"]}</p>\n'
        f'      <div class="cta-actions">'
        f'<a class="btn btn-light" href="{contact}" data-track="article_cta_click" data-track-label="article_cta_contact">{c["contact"]}</a>'
        f'<a class="btn btn-ghost" href="{products}" data-track="article_cta_click" data-track-label="article_cta_products">{c["products"]}</a>'
        f'<a class="btn btn-ghost" href="tel:+982192001017" data-track="article_cta_click" data-track-label="article_cta_call">{c["call"]}</a>'
        f'<a class="btn btn-ghost" href="https://wa.me/989100145809" target="_blank" rel="noopener" data-track="article_cta_click" data-track-label="article_cta_whatsapp">{c["wa"]}</a>'
        f'</div>\n'
        f'    </div>\n'
        f'    {END}'
    )


def _foot_end(html: str) -> int | None:
    """Return the index just after the article-foot closing tag, including nested divs."""
    opened = _FOOT_OPEN_RE.search(html)
    if not opened:
        return None
    depth = 0
    for m in _DIV_RE.finditer(html, opened.start()):
        depth += -1 if m.group(0).startswith('</') else 1
        if depth == 0:
            return m.end()
    return None


def apply_html(html: str, rel: str) -> str:
    html = _BOX_RE.sub('', html)
    lang = lang_of(rel)
    snippet = block(lang, prefix_for(rel))
    at = _foot_end(html)
    if at is None:
        art = _ARTICLE_RE.search(html)
        if not art:
            raise SystemExit(f'article contact cta: no article body in {rel}')
        at = art.end()
    html = html[:at] + '\n    ' + snippet + html[at:]
    html = re.sub(r'(assets/css/site\.css\?v=)[^"\']+', r'\g<1>' + CSS_VERSION, html, count=1)
    return html


def iter_article_pages():
    for path in sorted(SITE.rglob('index.html')):
        rel = path.relative_to(SITE).as_posix()
        html = path.read_text(encoding='utf-8')
        if is_article_page(rel, html):
            yield path, rel, html


def apply() -> int:
    changed = 0
    for path, rel, html in iter_article_pages():
        new = apply_html(html, rel)
        if new != html:
            path.write_text(new, encoding='utf-8')
            changed += 1
    print(f'article contact cta: {changed} page(s) updated')
    return changed


if __name__ == '__main__':
    apply()
