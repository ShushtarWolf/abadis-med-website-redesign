#!/usr/bin/env python3
"""Product call-to-action boxes in the top articles (approved by Hamid, 16 Dec 2026).

Adds one box (aside.apc) to each article whose product match is exact, in FA and
in the EN versions of the same articles, plus 1-3 in-text links where the article
has fewer than 3 links to that product. Also points the 13 receiver-article links
at /محصولات/مخزن/#receiver.

No box on no-match or weak-match articles, none for the PVA bag, no rating stars.
Idempotent. build.py calls apply() last, so a posts rebuild keeps the boxes.

Run: python3 tools/redesign/article_product_cta.py
"""
from __future__ import annotations

import re
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent.parent / 'site'

START = '<!-- article-product-cta -->'
END = '<!-- /article-product-cta -->'
CSS_VERSION = '20261216cta'

ARROW = ('<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">'
         '<path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" '
         'stroke-linecap="round" stroke-linejoin="round"/></svg>')

PRODUCTS = {
    'fa-tube': dict(href='محصولات/ساکشن-تیوب/', img='suction-tube.webp', kicker='محصول آبادیس',
                    title='لوله ساکشن (ساکشن تیوب) آبادیس', alt='لوله ساکشن (ساکشن تیوب) آبادیس',
                    text='لوله رابط PVC گرید پزشکی در سه سایز ۲۵، ۳۰ و ۳۵.',
                    label='محصول مرتبط: لوله ساکشن آبادیس', button='مشاهده محصول'),
    'fa-fingertip': dict(href='محصولات/ساکشن-تیوب/#Fingertip', img='fingertip.webp', kicker='محصول آبادیس',
                         title='فینگرتیپ (رابط ساکشن) آبادیس', alt='فینگرتیپ (رابط ساکشن) آبادیس',
                         text='کنترل دستی و لحظه‌ای مکش، ساخته‌شده از PVC گرید پزشکی.',
                         label='محصول مرتبط: فینگرتیپ آبادیس', button='مشاهده محصول'),
    'fa-receiver': dict(href='محصولات/مخزن/#receiver', img='receiver.webp', kicker='محصول آبادیس',
                        title='رسیور پزشکی یکبارمصرف آبادیس', alt='رسیور پزشکی یکبارمصرف آبادیس',
                        text='ظرف مدرج کلیوی برای نگهداری نمونه، ابزار و پانسمان.',
                        label='محصول مرتبط: رسیور پزشکی آبادیس', button='مشاهده محصول'),
    'fa-bag': dict(href='محصولات/کیسه-ساکشن/', img='suction-bag.webp', kicker='محصول آبادیس',
                   title='کیسه ساکشن یکبارمصرف آبادیس', alt='کیسه ساکشن یکبارمصرف آبادیس',
                   text='جمع‌آوری ایمن و بهداشتی ترشحات، با پودر جاذب برای ژل شدن مایع.',
                   label='محصول مرتبط: کیسه ساکشن آبادیس', button='مشاهده محصول'),
    'en-tube': dict(href='en/suction-tube/', img='suction-tube.webp', kicker='Abadis product',
                    title='Abadis Suction Tube', alt='Abadis suction tube',
                    text='Medical-grade PVC connecting tube in three sizes (25, 30 and 35), with a fingertip connector option.',
                    label='Related product: Abadis suction tube', button='View product'),
    'en-bag': dict(href='en/products/suction-bag/', img='suction-bag.webp', kicker='Abadis product',
                   title='Abadis Disposable Suction Bag', alt='Abadis disposable suction bag',
                   text='Safe, hygienic collection of fluids and secretions, with absorbent powder that gels the liquid.',
                   label='Related product: Abadis suction bag', button='View product'),
}

# page dir -> (product, heading text the box goes before, in-text link snippets)
# Placement follows the spec: right before the heading that starts the third content
# section, skipping a repeated title and a چکیده block. The two mockup pages keep
# the mockup positions.
PAGES = {
    'suctiontube': ('fa-tube', 'کاربردهای لوله ساکشن (ساکشن تیوب)', []),
    'فینگرتیپ-رابط-ساکشن-چیست؟': ('fa-fingertip', 'تعریف فینگرتیپ', []),
    'رسیور-پزشکی-چیست؟': ('fa-receiver', 'کاربردهای رسیور پزشکی', []),
    'پودر-جاذب-در-صنعت-تجهیزات-پزشکی': ('fa-bag', 'ترکیبات اصلی پودر جاذب چیست؟', []),
    'hospital-infection-control-indicators': ('fa-bag', 'انواع شاخص‌های کنترل عفونت بیمارستانی', []),
    'en/what-is-suction-tube': ('en-tube', 'PVC Suction Tubes in the Medical Industry', []),
    'en/what-is-a-suction-tube': ('en-tube', 'Applications of the Abadis', [
        '<strong data-start="503" data-end="527">Abadis Suction Tubes</strong>',
        'Abadis suction tubes',
    ]),
    'en/super-absorbent-powder-in-the-medical-equipment-industry': ('en-bag', 'What Are the Main Components of Super Absorbent Powder?', [
        '<strong>Disposable Suction Bags</strong>',
        'disposable suction bags.',
    ]),
}

RECEIVER_PAGE = 'رسیور-پزشکی-چیست؟'
RECEIVER_OLD = 'href="../محصولات/سواب-های-دهانی-و-نگهدارنده/#receiver"'
RECEIVER_NEW = 'href="../محصولات/مخزن/#receiver"'

_BOX_RE = re.compile(r'[ \t]*' + re.escape(START) + r'.*?' + re.escape(END) + r'\n?', re.S)
_ARTICLE_RE = re.compile(r'<article class="article prose[^"]*">')


def _prefix(page: str) -> str:
    return '../' * (page.count('/') + 1)


def render_box(page: str, key: str) -> str:
    p = PRODUCTS[key]
    pre = _prefix(page)
    href = pre + p['href']
    return (
        f'{START}\n'
        f'<aside class="apc" aria-label="{p["label"]}">\n'
        f'  <a class="apc__media" href="{href}" tabindex="-1" aria-hidden="true"><img src="{pre}assets/img/cta/{p["img"]}" width="480" height="480" alt="{p["alt"]}" loading="lazy" decoding="async"></a>\n'
        f'  <div class="apc__body">\n'
        f'    <span class="apc__kicker">{p["kicker"]}</span>\n'
        f'    <div class="apc__title">{p["title"]}</div>\n'
        f'    <p class="apc__text">{p["text"]}</p>\n'
        f'  </div>\n'
        f'  <div class="apc__action"><a class="btn btn-primary" href="{href}">{p["button"]} {ARROW}</a></div>\n'
        f'</aside>\n'
        f'{END}\n'
    )


def _heading_start(body: str, needle: str) -> int:
    for m in re.finditer(r'<h2\b[^>]*>.*?</h2>', body, re.S):
        text = re.sub(r'<[^>]+>', '', m.group(0))
        if needle in text:
            return m.start()
    raise SystemExit(f'article product cta: heading not found: {needle}')


def _add_links(body: str, page: str, key: str, snippets: list[str]) -> str:
    href = _prefix(page) + PRODUCTS[key]['href']
    for snip in snippets:
        if snip not in body:
            # already linked on an earlier run, or the text changed
            if f'href="{href}">{snip}' in body or f'">{snip}' in body:
                continue
            raise SystemExit(f'article product cta: link text not found in {page}: {snip}')
        i = body.find(snip)
        before = body[:i]
        if before.rfind('<a ') > before.rfind('</a>'):
            continue
        body = before + f'<a href="{href}">{snip}</a>' + body[i + len(snip):]
    return body


def apply_page(text: str, page: str) -> str:
    key, needle, snippets = PAGES[page]
    text = _BOX_RE.sub('', text)
    a = _ARTICLE_RE.search(text)
    if not a:
        raise SystemExit(f'article product cta: article element missing in {page}')
    end = text.find('</article>', a.end())
    body = text[a.end():end]
    body = _add_links(body, page, key, snippets)
    at = _heading_start(body, needle)
    body = body[:at] + render_box(page, key) + body[at:]
    text = text[:a.end()] + body + text[end:]
    text = re.sub(r'(assets/css/site\.css\?v=)[^"\']+', r'\g<1>' + CSS_VERSION, text, count=1)
    return text


def apply() -> None:
    recv = SITE / RECEIVER_PAGE / 'index.html'
    if recv.is_file():
        t = recv.read_text(encoding='utf-8')
        n = t.replace(RECEIVER_OLD, RECEIVER_NEW)
        if n != t:
            recv.write_text(n, encoding='utf-8')
    for page in PAGES:
        f = SITE / page / 'index.html'
        if not f.is_file():
            raise SystemExit(f'article product cta: missing page {page}')
        t = f.read_text(encoding='utf-8')
        n = apply_page(t, page)
        if n != t:
            f.write_text(n, encoding='utf-8')


if __name__ == '__main__':
    apply()
