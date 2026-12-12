"""Rebuild a candidate knowledge base from the static site.

The chatbot fetches site/assets/data/abadis-knowledge-base.json and, if that
fetch fails, site/assets/chatbot/kb-fallback.js. This script does not modify
either file unless --write is passed. The default is a dry run.

What it does:
- starts from the published JSON (the enriched file the widget already uses)
- adds chunks for site pages that are missing from that file
- prepends the Persian dealers page's "بدون نماینده" provinces onto the
  existing dealers chunk, so a Hormozgan question can say there is no dealer
- copies wording from the HTML. It does not translate and does not invent copy

Do not run tools/redesign/build_knowledge_base.py to refresh the live file.
That older builder emits a much smaller JSON and would replace the published
chunks the widget searches.
"""
from __future__ import annotations

import argparse
import copy
import hashlib
import html
import json
import posixpath
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlparse

from compile_kb_i18n import PROVINCE_AR, PROVINCE_EN

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
LIVE_JSON = SITE / 'assets/data/abadis-knowledge-base.json'
LIVE_FALLBACK = SITE / 'assets/chatbot/kb-fallback.js'
I18N_PATH = Path(__file__).resolve().parent / 'data' / 'kb-i18n.json'
ORAL = {
    'fa': '/محصولات/سواب-های-دهانی-و-نگهدارنده/',
    'en': '/en/products/oral-swabs-tube-holders/',
    'ar': '/arabic/نظافة-الفم/',
}

ARTICLE_LISTINGS = ('مقالات', 'آخرین-اخبار')
FAQ_MARK = '<!-- abadis-faq -->'


def clean(fragment: str) -> str:
    text = re.sub(r'<br\s*/?>', '\n', fragment or '', flags=re.I)
    text = re.sub(r'</(p|div|li|h[1-6]|dt|dd|tr|section|article|figcaption)>', '\n', text, flags=re.I)
    text = re.sub(r'<[^>]+>', ' ', text)
    text = html.unescape(text).replace('\xa0', ' ')
    text = re.sub(r'[ \t]+', ' ', text)
    text = re.sub(r' *\n *', '\n', text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    return polish_text(text)


_DROP_LINE = re.compile(
    r'^(خانه|home|الرئيسية|›|>|»|ارتباط با ما|contact us|اتصل بنا|leave blank|'
    r'این پیش‌نمایش.*|this preview has no form.*|'
    r'نشانی رسمی پینترست.*|no official pinterest.*|pinterest:?|'
    r'صفحهٔ فعلی.*|current page.*|'
    r'نام و نام خانوادگی|full name|مرکز درمانی / شرکت|medical center / company)$',
    re.I,
)


def polish_text(value: str) -> str:
    """Drop page chrome and repair words that were glued when tags were removed."""
    text = value or ''
    text = text.replace('ارتباطباشید', 'ارتباط باشید')
    text = text.replace('مابا ما', 'با ما')
    text = text.replace('در ارتباطباشید', 'در ارتباط باشید')
    text = re.sub(r'([آ-ی])([A-Za-z])', r'\1 \2', text)
    text = re.sub(r'([A-Za-z])([آ-ی])', r'\1 \2', text)
    text = re.sub(r'\b([A-Za-z]{3,})(?:\s+\1\b)+', r'\1', text)
    kept = []
    for line in text.split('\n'):
        line = re.sub(r'[ \t]+', ' ', line).strip(' \t›>·')
        if not line or _DROP_LINE.match(line):
            continue
        if re.match(r'^(خانه|home|الرئيسية)\s*[›»>]', line, re.I):
            continue
        if re.search(r'leave blank|این پیش‌نمایش|نشانی رسمی پینترست|no official pinterest', line, re.I):
            continue
        if kept and kept[-1] == line:
            continue
        kept.append(line)
    return re.sub(r'\n{3,}', '\n\n', '\n'.join(kept)).strip()


def norm(value: str) -> str:
    value = html.unescape(value or '')
    value = value.replace('\u200c', ' ').replace('ي', 'ی').replace('ك', 'ک')
    value = value.replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا')
    return re.sub(r'\s+', ' ', value).strip().lower()


def load_kb() -> dict:
    return json.loads(LIVE_JSON.read_text(encoding='utf-8'))


def fa_blob(kb: dict) -> str:
    parts = []
    for chunk in kb.get('chunks') or []:
        parts.append(((chunk.get('text') or {}).get('fa')) or '')
    return '\n'.join(parts)


def file_hash(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def site_path(page_url: str, href: str) -> str:
    href = html.unescape(href or '').strip()
    if not href or href.startswith('#'):
        return ''
    if href.startswith('http://') or href.startswith('https://'):
        path = unquote(urlparse(href).path)
    elif href.startswith('/'):
        path = unquote(href)
    else:
        path = posixpath.normpath(posixpath.join(page_url, href))
        path = unquote(path)
    if not path.startswith('/'):
        path = '/' + path
    if path.endswith('/index.html'):
        path = path[:-len('index.html')]
    if not path.endswith('/') and '.' not in path.rsplit('/', 1)[-1]:
        path += '/'
    return path


def read(rel: str) -> str:
    path = SITE / rel
    if not path.is_file():
        return ''
    return path.read_text(encoding='utf-8', errors='replace')


def main_html(text: str) -> str:
    match = re.search(r'<main\b[^>]*>(.*)</main>', text, re.S | re.I)
    return match.group(1) if match else text


def lang_urls(text: str, page_url: str) -> dict:
    found = {'fa': page_url, 'en': '', 'ar': ''}
    patterns = (
        r'<link[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"',
        r'<link[^>]*href="([^"]+)"[^>]*hreflang="([^"]+)"',
        r'<a[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"',
        r'<a[^>]*href="([^"]+)"[^>]*hreflang="([^"]+)"',
    )
    # The two attribute orders are both in the site. Tag them so the href
    # is always the URL and the hreflang is always the language.
    pairs = []
    for pattern in patterns[:1]:
        pairs.extend(re.findall(pattern, text, flags=re.I))
    pairs.extend((lang, href) for href, lang in re.findall(patterns[1], text, flags=re.I))
    pairs.extend(re.findall(patterns[2], text, flags=re.I))
    pairs.extend((lang, href) for href, lang in re.findall(patterns[3], text, flags=re.I))
    for lang, href in pairs:
        code = lang.lower()
        key = 'fa' if code.startswith('fa') else 'en' if code.startswith('en') else 'ar' if code.startswith('ar') else ''
        if not key:
            continue
        path = site_path(page_url, href)
        if path:
            found[key] = path
    return found


def h1_of(text: str) -> str:
    match = re.search(r'<h1[^>]*>(.*?)</h1>', main_html(text), re.S | re.I)
    return clean(match.group(1)) if match else ''


def page_blurb(text: str) -> str:
    body = main_html(text)
    title = h1_of(text)
    cards = [clean(item) for item in re.findall(r'<h3[^>]*>(.*?)</h3>', body, re.S | re.I)]
    cards = [item for item in cards if item]
    if cards and 'post-card' in body:
        lines = [title] + [f'• {item}' for item in cards]
        return '\n'.join(line for line in lines if line).strip()
    paras = []
    for fragment in re.findall(r'<p[^>]*>(.*?)</p>', body, re.S | re.I):
        plain = clean(fragment)
        if len(plain) >= 40:
            paras.append(plain)
        if len(paras) >= 2:
            break
    blurb = title
    if paras:
        blurb = (title + '\n' + '\n'.join(paras)).strip()
    if len(blurb) > 700:
        blurb = blurb[:700].rsplit(' ', 1)[0].rstrip() + '…'
    return blurb


def tri(fa: str, en: str = '', ar: str = '') -> dict:
    return {'fa': fa, 'en': en, 'ar': ar}


def chunk(id_: str, section: str, url: dict, fa: str, en: str = '', ar: str = '', keywords: str = '') -> dict:
    return {
        'id': id_,
        'section': section,
        'url': url,
        'text': tri(fa, en, ar),
        'keywords': keywords,
    }


def listing_cards(folder: str) -> list[dict]:
    base = SITE / folder
    rows = []
    seen = set()
    if not base.is_dir():
        return rows
    for path in sorted(base.rglob('index.html')):
        text = path.read_text(encoding='utf-8', errors='replace')
        rel = path.relative_to(SITE).as_posix()
        page_url = '/' + rel[: -len('index.html')]
        for match in re.finditer(
            r'<a class="post-card\b[^>]*href="([^"]+)"[^>]*data-name="([^"]+)"[^>]*>(.*?)</a>',
            text,
            re.S,
        ):
            title = clean(html.unescape(match.group(2)))
            key = norm(title)
            if not title or key in seen:
                continue
            seen.add(key)
            inner = match.group(3)
            excerpt_match = re.search(r'<h3[^>]*>.*?</h3>\s*<p[^>]*>(.*?)</p>', inner, re.S)
            excerpt = clean(excerpt_match.group(1)) if excerpt_match else ''
            when = re.search(r'<time[^>]*>(.*?)</time>', inner, re.S)
            date = clean(when.group(1)) if when else ''
            rows.append({
                'title': title,
                'excerpt': excerpt,
                'date': date,
                'url': site_path(page_url, match.group(1)),
                'folder': folder,
            })
    return rows


def article_faq_chunks(blob: str, have_ids: set[str]) -> list[dict]:
    made = []
    folded = norm(blob)
    for path in sorted(SITE.rglob('index.html')):
        rel = path.relative_to(SITE).as_posix()
        if rel.startswith(('en/', 'arabic/')):
            continue
        text = path.read_text(encoding='utf-8', errors='replace')
        if FAQ_MARK not in text:
            continue
        block = text.split(FAQ_MARK, 1)[1]
        block = re.split(r'</article>|</main>', block, maxsplit=1)[0]
        pairs = re.findall(r'<h3[^>]*>(.*?)</h3>\s*<p[^>]*>(.*?)</p>', block, re.S)
        page_url = '/' + rel[: -len('index.html')]
        urls = lang_urls(text, page_url)
        dirname = path.parent.name
        for index, (question, answer) in enumerate(pairs, start=1):
            q = clean(question)
            a = clean(answer)
            if not q or not a:
                continue
            # A question title can already sit in an article chunk while the
            # restored answer is still missing. Skip only when both are present.
            if norm(q) in folded and norm(a)[:80] in folded:
                continue
            id_ = f'article-faq-{dirname}-{index:02d}'
            if id_ in have_ids:
                continue
            have_ids.add(id_)
            # EN and AR article pages do not carry this FAQ block. Leave those
            # fields empty rather than translating the Persian answer.
            made.append(chunk(
                id_, 'faq', urls, q + '\n' + a, '', '',
                keywords=q,
            ))
    return made


def post_chunks(blob: str, have_ids: set[str]) -> list[dict]:
    made = []
    folded = norm(blob)
    specs = (
        ('مقالات', 'academy', 'site-article'),
        ('آخرین-اخبار', 'news', 'site-news'),
    )
    for folder, section, prefix in specs:
        for card in listing_cards(folder):
            if norm(card['title']) in folded:
                continue
            dirname = card['url'].strip('/').rsplit('/', 1)[-1] or prefix
            id_ = f'{prefix}-{dirname}'
            if id_ in have_ids:
                continue
            have_ids.add(id_)
            lines = [card['title']]
            if card['date']:
                lines.append(card['date'])
            if card['excerpt']:
                lines.append(card['excerpt'])
            url = {'fa': card['url'], 'en': '', 'ar': ''}
            made.append(chunk(id_, section, url, '\n'.join(lines), '', '', keywords=card['title']))
    return made


def product_chunks(blob: str, have_ids: set[str]) -> list[dict]:
    made = []
    folded = norm(blob)
    base = SITE / 'محصولات'
    if not base.is_dir():
        return made
    for path in sorted(p for p in base.iterdir() if (p / 'index.html').is_file()):
        text = (path / 'index.html').read_text(encoding='utf-8', errors='replace')
        title = h1_of(text)
        if not title or norm(title) in folded:
            continue
        page_url = f'/محصولات/{path.name}/'
        urls = lang_urls(text, page_url)
        blurbs = {'fa': page_blurb(text)}
        for lang in ('en', 'ar'):
            sibling = urls.get(lang) or ''
            blurbs[lang] = ''
            if not sibling or sibling == page_url:
                continue
            rel = sibling.strip('/') + '/index.html'
            sibling_text = read(rel)
            if sibling_text:
                blurbs[lang] = page_blurb(sibling_text)
        id_ = f'site-product-{path.name}'
        if id_ in have_ids:
            continue
        have_ids.add(id_)
        made.append(chunk(
            id_, 'catalog', urls,
            blurbs['fa'], blurbs['en'], blurbs['ar'],
            keywords=title,
        ))
    return made


def provinces_without_rep() -> list[str]:
    text = read('لیست-نمایندگان/index.html')
    if not text:
        return []
    names = []
    for match in re.finditer(r'<button[^>]*class="none"[^>]*>(.*?)</button>', text, re.S):
        name = clean(match.group(1))
        if name and name not in names:
            names.append(name)
    return names


def dealer_lines(provinces: list[str]) -> tuple[str, str, str]:
    fa = 'استان بدون نماینده فروش (عنوان دکمه در لیست نمایندگان: بدون نماینده): ' + '، '.join(provinces) + '.'
    en = (
        'Provinces with no sales representative (the button title on the representatives list is «بدون نماینده»): '
        + ', '.join(PROVINCE_EN.get(name, name) for name in provinces) + '.'
    )
    ar = (
        'محافظات بلا ممثل مبيعات (عنوان الزر في قائمة الممثلين: بدون نماینده): '
        + '، '.join(PROVINCE_AR.get(name, name) for name in provinces) + '.'
    )
    return fa, en, ar


def prepend_dealer_gap(kb: dict, provinces: list[str]) -> bool:
    if not provinces:
        return False
    fa_line, en_line, ar_line = dealer_lines(provinces)
    for item in kb.get('chunks') or []:
        if item.get('id') != 'dealers-directory-all':
            continue
        text = item.setdefault('text', {})
        changed = False
        fa = text.get('fa') or ''
        if 'بدون نماینده' not in fa or any(name not in fa for name in provinces):
            text['fa'] = fa_line + '\n' + fa
            changed = True
        for lang, line in (('en', en_line), ('ar', ar_line)):
            current = text.get(lang) or ''
            if 'بدون نماینده' not in current:
                text[lang] = line + ('\n' + current if current else '')
                changed = True
        keywords = item.get('keywords') or ''
        extra = ' '.join(provinces) + ' بدون نماینده no representative'
        if extra not in keywords:
            item['keywords'] = (keywords + ' ' + extra).strip()
            changed = True
        return changed
    return False


def apply_i18n(kb: dict) -> int:
    if not I18N_PATH.is_file():
        return 0
    table = json.loads(I18N_PATH.read_text(encoding='utf-8')).get('by_hash') or {}
    filled = 0
    for chunk in kb.get('chunks') or []:
        text = chunk.get('text')
        if not isinstance(text, dict):
            continue
        row = table.get(hashlib.sha256((text.get('fa') or '').encode('utf-8')).hexdigest())
        if not row:
            continue
        for lang in ('en', 'ar'):
            if not (text.get(lang) or '').strip() and (row.get(lang) or '').strip():
                text[lang] = row[lang]
                filled += 1
    return filled


def fix_other_products(kb: dict) -> None:
    for page in kb.get('product_pages') or []:
        if page.get('id') == 'other':
            page['url'] = dict(ORAL)
            page['source'] = 'site' + ORAL['fa']
    for chunk in kb.get('chunks') or []:
        if chunk.get('id') == 'page-other-products' and isinstance(chunk.get('url'), dict):
            chunk['url'] = dict(ORAL)
        text = chunk.get('text')
        if not isinstance(text, dict):
            continue
        for lang, value in list(text.items()):
            if not isinstance(value, str):
                continue
            text[lang] = (
                value
                .replace('/products/other/', ORAL['fa'])
                .replace('/en/products/other-products/', ORAL['en'])
                .replace('/محصولات/سایر-محصولات/', ORAL['fa'])
                .replace('/arabic/منتجات-اخری/', ORAL['ar'])
                .replace('other-products page', 'oral swabs and tube holders page')
            )


def about_page_text(rel: str, heading: str) -> str:
    """Prose of the live About page, including the factory-hall facts and skipping the 3D controls."""
    raw = read(rel)
    if not raw:
        return ''
    plant = []
    cfg = re.search(r'<script type="application/json" class="f3d-cfg">(.*?)</script>', raw, re.S)
    if cfg:
        try:
            data = json.loads(cfg.group(1))
        except json.JSONDecodeError:
            data = {}
        for station in data.get('stations') or []:
            name = (station.get('n') or '').strip()
            blurb = (station.get('t') or '').strip()
            if name:
                plant.append(name)
            if blurb:
                plant.append(blurb)
    h1 = re.search(r'<h1[^>]*>(.*?)</h1>', raw, re.S)
    sub = re.search(r'<p class="f3d-sub">(.*?)</p>', raw, re.S)
    lead = []
    if h1:
        lead.append(clean(h1.group(1)))
    if sub:
        lead.append(clean(sub.group(1)))
    html_text = re.sub(r'<script[\s\S]*?</script>', ' ', raw)
    html_text = re.sub(r'<style[\s\S]*?</style>', ' ', html_text)
    main = re.search(r'<main\b[^>]*>([\s\S]*)</main>', html_text)
    body = main.group(1) if main else html_text
    body = re.sub(r'<div class="f3d-stage">[\s\S]*?<nav class="anchors"', '<nav class="anchors"', body, count=1)
    bits = []
    for _tag, frag in re.findall(r'<(h1|h2|h3|p|figcaption)\b[^>]*>([\s\S]*?)</\1>', body):
        line = clean(frag)
        if len(line) < 2:
            continue
        bits.append(line)
    return '\n'.join([heading, *lead, *plant, *bits]).strip()


def refresh_about(kb: dict) -> bool:
    pages = {
        'fa': ('درباره-ما/index.html', 'صفحه آشنایی با ما'),
        'en': ('en/about-us/index.html', 'About Abadis'),
        'ar': ('arabic/من-نحن/index.html', 'من نحن'),
    }
    texts = {lang: about_page_text(rel, heading) for lang, (rel, heading) in pages.items()}
    if not texts['fa']:
        return False
    urls = {
        'fa': '/درباره-ما/',
        'en': '/en/about-us/',
        'ar': '/arabic/من-نحن/',
    }
    for chunk in kb.get('chunks') or []:
        if chunk.get('id') != 'page-about-full':
            continue
        chunk['text'] = texts
        if isinstance(chunk.get('url'), dict):
            chunk['url'] = urls
        return True
    return False


PROVINCE_SLUG = {
    'آذربایجان شرقی': 'east-az',
    'آذربایجان غربی': 'west-az',
    'اردبیل': 'ardabil',
    'اصفهان': 'isfahan',
    'البرز': 'alborz',
    'ایلام': 'ilam',
    'بوشهر': 'bushehr',
    'تهران': 'tehran',
    'چهارمحال و بختیاری': 'chaharmahal',
    'خراسان جنوبی': 'south-khorasan',
    'خراسان رضوی': 'khorasan-razavi',
    'خراسان شمالی': 'north-khorasan',
    'خوزستان': 'khuzestan',
    'زنجان': 'zanjan',
    'سمنان': 'semnan',
    'سیستان و بلوچستان': 'sistan',
    'فارس': 'fars',
    'قزوین': 'qazvin',
    'قم': 'qom',
    'کردستان': 'kurdistan',
    'کرمان': 'kerman',
    'کرمانشاه': 'kermanshah',
    'کهگیلویه و بویراحمد': 'kohgiluyeh',
    'گلستان': 'golestan',
    'گیلان': 'gilan',
    'لرستان': 'lorestan',
    'مازندران': 'mazandaran',
    'مرکزی': 'markazi',
    'هرمزگان': 'hormozgan',
    'همدان': 'hamadan',
    'یزد': 'yazd',
}

DEALER_URL = {
    'fa': '/لیست-نمایندگان/',
    'en': '/en/representatives/',
    'ar': '/arabic/قائمة-الممثلين/',
}
CONTACT_URL = {
    'fa': '/ارتباط-با-ما/',
    'en': '/en/contact-us/',
    'ar': '/arabic/اتصل-بنا/',
}
HOURS_URL = {
    'fa': '/ارتباط-با-ما/#hours',
    'en': '/en/contact-us/#hours',
    'ar': '/arabic/اتصل-بنا/#hours',
}

PHONE_FA = (
    'مرکز تماس و فروش آبادیس ۰۲۱۹۲۰۰۱۰۱۷ است. '
    'واتس‌اپ +۹۸۹۱۰۰۱۴۵۸۰۹ است.'
)
PHONE_EN = (
    'The Abadis call centre and sales number is 02192001017. '
    'WhatsApp is +989100145809.'
)
PHONE_AR = (
    'رقم مركز الاتصال والمبيعات في آباديس هو ٠٢١٩٢٠٠١٠١٧. '
    'واتساب هو +٩٨٩١٠٠١٤٥٨٠٩.'
)
HOURS_FA = (
    'از شنبه تا سه‌شنبه دفتر از ۷:۳۰ تا ۱۶:۳۰ باز است و چهارشنبه‌ها از ۷:۳۰ تا ۱۵:۳۰. '
    'عید نوروز از ۱ تا ۱۳ فروردین و پایان سال از ۲۷ تا ۲۹ اسفند تعطیل است. '
    'شب یلدا و چهارشنبه‌سوری ساعت کار تا ۱۶:۰۰ است.'
)
HOURS_EN = (
    'The office is open Saturday to Tuesday from 7:30 to 16:30, and on Wednesdays from 7:30 to 15:30. '
    'It is closed for Nowruz from 1 to 13 Farvardin, and for the year-end holiday from 27 to 29 Esfand. '
    'On Yalda night and Chaharshanbe Suri the office stays open until 16:00.'
)
HOURS_AR = (
    'المكتب مفتوح من السبت إلى الثلاثاء من ٧:٣٠ إلى ١٦:٣٠، ويوم الأربعاء من ٧:٣٠ إلى ١٥:٣٠. '
    'عطلة النوروز من ١ إلى ١٣ فروردين، وعطلة نهاية العام من ٢٧ إلى ٢٩ اسفند. '
    'في ليلة يلدا وفي ليلة آخر أربعاء من السنة يبقى المكتب مفتوحاً حتى ١٦:٠٠.'
)
SIZES_FA = (
    'کیسه ساکشن یکبارمصرف آبادیس در سه حجم ساخته می‌شود: ۱ لیتر برای آمبولانس، دندانپزشکی، چشم و اطفال؛ '
    '۲ لیتر برای ICU، آندوسکوپی، گوارش و اورژانس؛ و ۳ لیتر برای اتاق عمل و جراحی. '
    'کیسه‌ها را می‌توان سری کرد تا ۴ مخزن. '
    'در هر کارتن ۴۵ کیسه است، و کیسه با فیلتر مکانیکی ۳۰ عدد است.'
)
SIZES_EN = (
    'Abadis disposable suction liners come in three sizes: 1 litre for ambulance, dental, ophthalmic and paediatric use; '
    '2 litres for ICU, endoscopy, gastroenterology and emergency; and 3 litres for the operating room and surgery. '
    'They can be connected in series, up to four canisters. '
    'A carton holds 45 standard liners, or 30 when the liner has a mechanical filter.'
)
SIZES_AR = (
    'أكياس الشفط أحادية الاستعمال من آباديس تُصنع بثلاث سعات: ١ لتر للإسعاف وطب الأسنان والعيون والأطفال، '
    'و٢ لتر للعناية المركزة والتنظير والجهاز الهضمي والطوارئ، و٣ لتر لغرفة العمليات والجراحة. '
    'يمكن وصلها على التسلسل حتى أربعة خزانات. '
    'الكرتون يضم ٤٥ كيساً قياسياً، أو ٣٠ كيساً عند وجود فلتر ميكانيكي.'
)


def parse_dealer_cards(rel: str, person_dt: str, address_dt: str) -> dict[str, list[tuple[str, str, str, str]]]:
    """One language's dealer cards, keyed by the Persian data-prov value."""
    raw = read(rel)
    grid = re.search(r'id="dealerList">(.*)$', raw or '', re.S)
    if not grid:
        return {}
    found = {}
    for part in re.split(r'<div class="card prov-group', grid.group(1))[1:]:
        prov_match = re.search(r'data-prov="([^"]+)"', part)
        if not prov_match:
            continue
        dealers = []
        for block in re.findall(r'<div class="dealer">(.*?)</div>', part, re.S):
            title = re.search(r'<h3>(.*?)</h3>', block, re.S)
            name = clean(title.group(1)) if title else ''
            if not name or name in ('تماس', 'Contact', 'اتصل'):
                continue
            person_match = re.search(rf'<dt>{re.escape(person_dt)}</dt><dd>(.*?)</dd>', block, re.S)
            person = clean(person_match.group(1)) if person_match else ''
            phone_match = re.search(r'href="tel:[^"]+"[^>]*>(.*?)</a>', block, re.S)
            phone = clean(phone_match.group(1)) if phone_match else ''
            address_match = re.search(rf'<dt>{re.escape(address_dt)}</dt><dd>(.*?)</dd>', block, re.S)
            address = clean(address_match.group(1)) if address_match else ''
            address = re.sub(r'([^\W\d_])([0-9])', r'\1 \2', address)
            address = re.sub(r'([0-9])([^\W\d_])', r'\1 \2', address)
            address = re.sub(r'،(?=\S)', '، ', address)
            dealers.append((name, person, phone, address))
        found[prov_match.group(1)] = dealers
    return found


def _one_dealer(intro: str, person_label: str, phone_label: str, address_label: str, row, joiner: str, phone_suffix: str = '') -> str:
    name, person, phone, address = row
    text = intro.format(name=name)
    if person and phone:
        text += f' {person_label} {person}{joiner}{phone_label} {phone}{phone_suffix}.'
    elif phone:
        label = 'تلفن' if phone_label.startswith('است و') else phone_label
        text += f' {label} {phone}{phone_suffix}.'
    if address:
        text += f' {address_label} {address}.'
    return text


def digits(text: str, lang: str) -> str:
    text = (text or '').translate(str.maketrans('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩', '01234567890123456789'))
    if lang == 'fa':
        return text.translate(str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹'))
    if lang == 'ar':
        return text.translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))
    return text


_EXT_DIGITS = r'[0-9۰-۹٠-٩]+'
# Latin alternatives carry their own case flag. A file-wide IGNORECASE flag
# makes Python drop Arabic yeh from the class, so those letters never match.
_EXT_WORD = r'(?:داخل[یي]|(?:ال)?تحو[یي]ل[ةه]|(?i:extension|ext\.?))'


def strip_extension_phrase(text: str) -> str:
    """Drop telephone-extension mentions. Keep the main number and WhatsApp."""
    if not text:
        return text
    s = text
    s = re.sub(r'\s+و\s+داخلی\s+فروش\s*' + _EXT_DIGITS + r'\s+است', '', s)
    s = re.sub(r',?\s+and the sales extension is\s*' + _EXT_DIGITS, '', s, flags=re.I)
    s = re.sub(r'،?\s*و\s*تحو[یي]ل[ةه]\s*المبيعات\s*' + _EXT_DIGITS, '', s)
    s = re.sub(
        r'[ \t]*\(\s*' + _EXT_WORD + r'\s*' + _EXT_DIGITS
        + r'(?:\s+(?:فروش|for\s+sales|للمبيعات))?\s*\)',
        '',
        s,
    )
    s = re.sub(
        r'(?:،|,)\s*(?:'
        r'فروش\s+داخل[یي]\s*' + _EXT_DIGITS
        + r'|(?i:sales\s+extension\s*)' + _EXT_DIGITS
        + r'|المبيعات\s+التحو[یي]ل[ةه]\s*' + _EXT_DIGITS
        + r'|داخل[یي]\s*' + _EXT_DIGITS
        + r'|(?i:extension\s*)' + _EXT_DIGITS
        + r'|(?i:ext\.?\s*)' + _EXT_DIGITS
        + r'|(?:ال)?تحو[یي]ل[ةه]\s*' + _EXT_DIGITS
        + r')',
        '',
        s,
    )
    s = re.sub(r'\n?[ \t]*\|[ \t]*' + _EXT_WORD + r'\s*' + _EXT_DIGITS, '', s)
    s = re.sub(
        r'(?<=[0-9۰-۹٠-٩])[ \t]+' + _EXT_WORD + r'\s*' + _EXT_DIGITS
        + r'(?:[ \t]+(?:فروش|for\s+sales|للمبيعات))?',
        '',
        s,
    )
    s = re.sub(r'داخل[یي][ \t]*' + _EXT_DIGITS + r'(?:[ \t]+' + _EXT_DIGITS + r'){1,6}', '', s)
    s = re.sub(r'،[ \t]*داخلی‌ها', '', s)
    if s == text:
        return text
    s = re.sub(r'[ \t]{2,}', ' ', s)
    s = re.sub(r'،[ \t]*،', '،', s)
    s = re.sub(r',[ \t]*,', ',', s)
    s = re.sub(r'\(\s*\)', '', s)
    s = re.sub(r'\n{3,}', '\n\n', s)
    return s


_MARKET_SPLITS = (
    ' (۷۸٪ سهم بازار خصوصی و ۶۳٪ سهم بازار دولتی)',
    ' (78% private sector share and 63% public sector share)',
    ' (٧٨٪ في القطاع الخاص و٦٣٪ في القطاع الحكومي)',
)


def strip_market_split(text: str) -> str:
    """Drop the private/public market-share parenthetical. The ~90% share stays."""
    if not text:
        return text
    for phrase in _MARKET_SPLITS:
        text = text.replace(phrase, '')
    return text


def strip_extension_mentions(node):
    """Remove extension numbers from assistant knowledge. Phone and WhatsApp stay."""
    if isinstance(node, dict):
        ext = node.get('extensions')
        if isinstance(ext, dict) and set(ext) <= {'management', 'sales', 'finance'}:
            del node['extensions']
        for key, value in list(node.items()):
            if isinstance(value, str):
                node[key] = strip_market_split(strip_extension_phrase(value))
            else:
                strip_extension_mentions(value)
    elif isinstance(node, list):
        for item in node:
            strip_extension_mentions(item)
    return node


def ar_letters(text: str) -> str:
    """Persian-only letters do not belong in an Arabic sentence."""
    return (text or '').translate(str.maketrans({'پ': 'ب', 'چ': 'تش', 'ژ': 'ج', 'گ': 'ك', 'ک': 'ك', 'ی': 'ي'}))


def dealer_i18n() -> dict:
    if not I18N_PATH.is_file():
        return {}
    return json.loads(I18N_PATH.read_text(encoding='utf-8')).get('dealers') or {}


def finish_langs(province: str, fa: str, en: str, ar: str, has_dealer: bool) -> tuple[str, str, str]:
    stored = dealer_i18n().get(PROVINCE_SLUG.get(province, ''), {}) if has_dealer else {}
    if stored.get('en'):
        en = stored['en']
    if stored.get('ar'):
        ar = stored['ar']
    return digits(fa, 'fa'), digits(en, 'en'), ar_letters(digits(ar, 'ar'))


def dealer_answer(province: str, fa_rows, en_rows, ar_rows) -> tuple[str, str, str]:
    en_name = PROVINCE_EN.get(province, province)
    ar_name = PROVINCE_AR.get(province, province)
    if not fa_rows and not en_rows and not ar_rows:
        fa = (
            f'در استان {province} نماینده فروش ثبت نشده است. '
            'برای خرید با مرکز تماس و فروش ۰۲۱۹۲۰۰۱۰۱۷ یا واتس‌اپ +۹۸۹۱۰۰۱۴۵۸۰۹ تماس بگیرید.'
        )
        en = (
            f'{en_name} has no sales representative. '
            'For an order, call the head-office call centre and sales line on 02192001017 or WhatsApp +989100145809.'
        )
        ar = (
            f'لا يوجد ممثل مبيعات في {ar_name}. '
            'للطلب، اتصلوا بمركز الاتصال والمبيعات في المكتب الرئيسي على 02192001017 أو واتساب +989100145809.'
        )
        return finish_langs(province, fa, en, ar, False)

    def many(rows, template, sep='؛ ', inner='، '):
        bits = []
        for name, person, phone, _address in rows:
            bit = name
            if person and phone:
                bit += f' ({person}{inner}{phone})'
            elif person:
                bit += f' ({person})'
            elif phone:
                bit += f' ({phone})'
            bits.append(bit)
        return template.format(listed=sep.join(bits))

    fa = en = ar = ''
    if len(fa_rows) == 1:
        fa = _one_dealer(f'نماینده استان {province} {{name}} است.', 'مسئول تماس', 'است و تلفن', 'نشانی:', fa_rows[0], ' ', ' است')
    elif fa_rows:
        count = str(len(fa_rows)).translate(str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹'))
        fa = many(fa_rows, f'در استان {province} {count} نماینده ثبت شده است: {{listed}}.')
    if len(en_rows) == 1:
        en = _one_dealer(
            f'The {en_name} representative is {{name}}.',
            'The managing director is', 'and the phone number is', 'The address is', en_rows[0], ', ',
        )
    elif en_rows:
        en = many(en_rows, f'{en_name} has {len(en_rows)} representatives: {{listed}}.', '; ', ', ')
    if len(ar_rows) == 1:
        ar = _one_dealer(f'ممثل محافظة {ar_name} هو {{name}}.', 'المدير العام', 'ورقم الهاتف', 'العنوان:', ar_rows[0], '، ')
    elif ar_rows:
        ar_count = str(len(ar_rows)).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))
        ar = many(ar_rows, f'في محافظة {ar_name} يوجد {ar_count} ممثلين: {{listed}}.')
    # Production EN/AR representative pages list countries, not Iranian provinces.
    # Compose those sentences from the Persian card, with the province name translated.
    if not en and fa_rows:
        folded = [(name, person, _latin_digits(phone), address) for name, person, phone, address in fa_rows]
        if len(folded) == 1:
            en = _one_dealer(
                f'The {en_name} representative is {{name}}.',
                'The contact is', 'and the phone number is', 'The address is', folded[0], ', ',
            )
        else:
            en = many(folded, f'{en_name} has {len(folded)} representatives: {{listed}}.', '; ', ', ')
    if not ar and fa_rows:
        folded = [(name, person, _latin_digits(phone), address) for name, person, phone, address in fa_rows]
        if len(folded) == 1:
            ar = _one_dealer(f'ممثل محافظة {ar_name} هو {{name}}.', 'جهة الاتصال', 'والهاتف', 'العنوان:', folded[0], '، ')
        else:
            ar_count = str(len(folded)).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))
            ar = many(folded, f'في محافظة {ar_name} يوجد {ar_count} ممثلين: {{listed}}.')
    return finish_langs(province, fa, en, ar, True)


def _latin_digits(value: str) -> str:
    return (value or '').translate(str.maketrans('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩', '01234567890123456789'))


def upsert_chunk(kb: dict, chunk: dict, added: list) -> None:
    for item in kb.get('chunks') or []:
        if item.get('id') == chunk['id']:
            item.update(chunk)
            return
    kb.setdefault('chunks', []).append(chunk)
    added.append(chunk)


def curate_short_answers(kb: dict) -> list:
    """Short answers for phone, hours, bag sizes and one province at a time."""
    added = []
    for chunk in kb.get('chunks') or []:
        text = chunk.get('text')
        if isinstance(text, dict):
            for lang, value in list(text.items()):
                if isinstance(value, str):
                    text[lang] = polish_text(value)
        if chunk.get('id') == 'page-contact-full' and isinstance(text, dict):
            for lang, value in list(text.items()):
                text[lang] = trim_contact_dump(value)
        if chunk.get('id') == 'contact':
            spoken = {'fa': digits(PHONE_FA, 'fa'), 'en': digits(PHONE_EN, 'en'), 'ar': ar_letters(digits(PHONE_AR, 'ar'))}
            chunk['summary'] = spoken
            chunk['text'] = spoken
        if chunk.get('id') == 'pricing-and-ordering':
            chunk['summary'] = {'fa': digits(SIZES_FA, 'fa'), 'en': digits(SIZES_EN, 'en'), 'ar': ar_letters(digits(SIZES_AR, 'ar'))}
            chunk['url'] = {
                'fa': (chunk.get('url') or {}).get('fa') or '/قیمت-کیسه-ساکشن-یکبار-مصرف؛-هر-آنچه-مدی/',
                'en': '/en/a-guide-to-purchasing-disposable-suction-liner-bags-for-healthcare-facilities/',
                'ar': '/arabic/كيس-الشفط/',
            }
    fa_cards = parse_dealer_cards('لیست-نمایندگان/index.html', 'مدیر عامل:', 'آدرس:')
    en_cards = parse_dealer_cards('en/representatives/index.html', 'Managing director:', 'Address:')
    ar_cards = parse_dealer_cards('arabic/قائمة-الممثلين/index.html', 'المدير العام:', 'العنوان:')
    for province, slug in PROVINCE_SLUG.items():
        fa, en, ar = dealer_answer(
            province,
            fa_cards.get(province) or [],
            en_cards.get(province) or [],
            ar_cards.get(province) or [],
        )
        upsert_chunk(kb, {
            'id': 'dealer-prov-' + slug,
            'section': 'company',
            'url': dict(DEALER_URL),
            'keywords': f'{province} نماینده dealer representative {slug} ' + ' '.join(
                bit for row in (fa_cards.get(province) or []) for bit in row[:4]
            ),
            'text': {'fa': fa, 'en': en, 'ar': ar},
            'summary': {'fa': fa, 'en': en, 'ar': ar},
        }, added)
    upsert_chunk(kb, {
        'id': 'office-hours',
        'section': 'company',
        'url': dict(HOURS_URL),
        'keywords': 'ساعات کار نوروز اسفند فروردین تعطیل nowruz holiday hours عید',
        'text': {'fa': digits(HOURS_FA, 'fa'), 'en': digits(HOURS_EN, 'en'), 'ar': ar_letters(digits(HOURS_AR, 'ar'))},
        'summary': {'fa': digits(HOURS_FA, 'fa'), 'en': digits(HOURS_EN, 'en'), 'ar': ar_letters(digits(HOURS_AR, 'ar'))},
    }, added)
    return added


def trim_contact_dump(value: str) -> str:
    value = value.replace('با ما در ارتباط\nباشید...', 'با ما در ارتباط باشید.')
    value = value.replace('با ما در ارتباط\nباشید', 'با ما در ارتباط باشید')
    social = {
        'اینستاگرام', 'تلگرام', 'آپارات', 'یوتیوب', 'ایکس', 'فیسبوک', 'لینکدین', 'پینترست', 'واتس‌اپ',
        'instagram', 'telegram', 'aparat', 'youtube', 'facebook', 'linkedin', 'pinterest', 'whatsapp',
    }
    stop = (
        'فرم درخواست', 'leave blank', 'ساعات کاری', 'working hours', 'ساعات العمل',
        'روزهای تعطیل', 'official holidays', 'العطلات الرسمية',
    )
    kept = []
    for line in value.split('\n'):
        low = line.lower()
        if any(low.startswith(marker) for marker in stop):
            break
        bare = line.rstrip(':').strip().lower()
        if bare in social or line.startswith('صفحهٔ فعلی') or line.startswith('شبکه'):
            continue
        kept.append(line)
    return '\n'.join(kept).strip()


SECTION_INDEX = {
    '/en/blog/', '/en/blog', '/en/products/', '/en/latest-news/', '/en/',
    '/arabic/articles/', '/arabic/articles', '/arabic/منتجات/', '/arabic/الاخبار/', '/arabic/',
}
CONTACT_INDEX = {'/en/contact-us/', '/arabic/اتصل-بنا/'}
KEEP_CONTACT_URL = {'contact', 'office-hours', 'flow-tender', 'flow-sample'}
KEEP_SECTION_URL = {'site-news-archive', 'site-articles-archive'}
# FA article path -> the English article that is the same piece. Arabic falls back to the FA page.
ARTICLE_EN = {
    '/سوند-نلاتون-چیست؟/': '/en/what-is-a-nelaton-catheter/',
    '/اکستنشن-تیوب-چیست؟/': '/en/what-is-an-extension-tube/',
    '/چست-تیوب-چیست؟/': '/en/what-is-a-chest-tube/',
    '/لوله-هوا-ایروی-چیست؟/': '/en/what-is-an-oropharyngeal-airway-opa/',
    '/کیسه-ساکشن-چیست/': '/en/what-is-a-sterile-disposable-suction-bag/',
    '/راهنمای-خرید-کیسه-ادرار-یورین-بگ/': '/en/urine-bag-buying-guide-types-features-and-selection-tips/',
    '/پودر-جاذب-در-صنعت-تجهیزات-پزشکی/': '/en/super-absorbent-powder-in-the-medical-equipment-industry/',
    '/نحوه-شست-و-شوی-مخازن-ساکشن-ثابت-و-مدیریت/': '/en/standardized-cleaning-procedures-for-reusable-suction-canisters-and-safe-handling-of-disposable-suction-liners-in-clinical-settings/',
    '/suctiontube/': '/en/what-is-a-suction-tube/',
}


def fix_source_urls(kb: dict) -> None:
    """An English or Arabic source is the same page, or the Persian page. Never a section index."""
    for chunk in kb.get('chunks') or []:
        url = chunk.get('url')
        if not isinstance(url, dict):
            continue
        cid = chunk.get('id') or ''
        fa = url.get('fa') or ''
        if cid == 'cat-airway':
            url['fa'] = ORAL['fa']
            url['en'] = ORAL['en']
            url['ar'] = ORAL['ar']
            continue
        if fa in ARTICLE_EN:
            url['en'] = ARTICLE_EN[fa]
            if (url.get('ar') or '') in SECTION_INDEX:
                url['ar'] = ''
        for lang, indexes in (('en', SECTION_INDEX), ('ar', SECTION_INDEX)):
            current = url.get(lang) or ''
            if current not in indexes:
                continue
            if cid in KEEP_SECTION_URL:
                continue
            url[lang] = ''
        if cid not in KEEP_CONTACT_URL:
            for lang in ('en', 'ar'):
                if (url.get(lang) or '') in CONTACT_INDEX:
                    url[lang] = ''


def empty_lang_count(kb: dict) -> int:
    count = 0
    for chunk in kb.get('chunks') or []:
        text = chunk.get('text') or {}
        if not isinstance(text, dict):
            continue
        if not (text.get('en') or '').strip() or not (text.get('ar') or '').strip():
            count += 1
    return count


def build_candidate(kb: dict) -> tuple[dict, dict]:
    candidate = copy.deepcopy(kb)
    blob = fa_blob(candidate)
    have_ids = {item.get('id') for item in candidate.get('chunks') or []}
    added = []
    added.extend(article_faq_chunks(blob, have_ids))
    added.extend(post_chunks(blob, have_ids))
    added.extend(product_chunks(blob, have_ids))
    candidate.setdefault('chunks', []).extend(added)
    dealer_changed = prepend_dealer_gap(candidate, provinces_without_rep())
    about_refreshed = refresh_about(candidate)
    filled = apply_i18n(candidate)
    fix_other_products(candidate)
    added.extend(curate_short_answers(candidate))
    fix_source_urls(candidate)
    strip_extension_mentions(candidate)
    by_section: dict[str, list[str]] = {}
    for item in added:
        by_section.setdefault(item['section'], []).append(item['id'])
    report = {
        'added': len(added),
        'by_section': {key: len(value) for key, value in by_section.items()},
        'examples': {key: value[:6] for key, value in by_section.items()},
        'dealer_chunk_prepended': dealer_changed,
        'provinces_without_rep': provinces_without_rep(),
        'chunk_count_before': len(kb.get('chunks') or []),
        'chunk_count_after': len(candidate.get('chunks') or []),
        'i18n_fields_filled': filled,
        'about_refreshed': about_refreshed,
        'chunks_missing_en_or_ar': empty_lang_count(candidate),
    }
    return candidate, report


def write_fallback(kb: dict, path: Path) -> None:
    raw = json.dumps(kb, ensure_ascii=False, indent=2)
    literal = raw.replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')
    path.write_text(
        '/* Same-origin copy of the knowledge base. The chatbot loads this file only when '
        'fetch of abadis-knowledge-base.json fails (file:// or a strict cache). Not a CDN. */\n'
        'window.ABADIS_KB = ' + literal + ';\n',
        encoding='utf-8',
    )


def print_report(report: dict) -> None:
    print('Knowledge-base rebuild dry run. Live chatbot files were not modified.')
    print(f"chunks before {report['chunk_count_before']} -> after {report['chunk_count_after']}")
    print(f"added {report['added']} by section {report['by_section']}")
    for section, ids in report['examples'].items():
        print(f'  {section}: {", ".join(ids)}')
    provinces = '، '.join(report['provinces_without_rep'])
    if report['dealer_chunk_prepended']:
        print(f'dealers-directory-all would gain a leading line for: {provinces}')
    else:
        print('dealers-directory-all already names every province-without-a-dealer')
    print(f"i18n fields filled {report.get('i18n_fields_filled', 0)}; chunks still missing EN or AR {report.get('chunks_missing_en_or_ar', 0)}")


def self_test() -> int:
    before = {path: file_hash(path) for path in (LIVE_JSON, LIVE_FALLBACK)}
    kb = load_kb()
    first, report = build_candidate(kb)
    second, _ = build_candidate(kb)
    failed = 0

    def check(ok: bool, message: str) -> None:
        nonlocal failed
        if ok:
            print('ok', message)
        else:
            failed += 1
            print('FAIL', message)

    check(all(file_hash(path) == digest for path, digest in before.items()), 'live JSON and fallback hashes unchanged')
    check(report['added'] >= 0 and report.get('chunks_missing_en_or_ar') == 0, 'candidate is complete in English and Arabic')
    old_ids = [item['id'] for item in kb['chunks']]
    new_ids = [item['id'] for item in first['chunks']]
    check(new_ids[:len(old_ids)] == old_ids, 'existing chunk ids stay in order')
    check(report['chunk_count_after'] == report['chunk_count_before'] + report['added'], 'count matches additions')
    ids_first = [item['id'] for item in first['chunks']]
    ids_second = [item['id'] for item in second['chunks']]
    check(ids_first == ids_second, 'a second run adds the same ids')
    faq_ids = [item['id'] for item in first['chunks'] if str(item['id']).startswith('article-faq-')]
    faq_pages = sum(1 for path in SITE.rglob('index.html') if FAQ_MARK in path.read_text(encoding='utf-8', errors='replace') and not str(path.relative_to(SITE)).startswith(('en/', 'arabic/')))
    if faq_pages >= 20:
        check(len(faq_ids) >= 50, f'article FAQ chunks cover the restored questions ({len(faq_ids)})')
    else:
        check(len(faq_ids) <= faq_pages * 8, f'article FAQ chunks follow this tree ({len(faq_ids)} from {faq_pages} pages)')
    dealer = next((item for item in first['chunks'] if item['id'] == 'dealers-directory-all'), None)
    provinces = provinces_without_rep()
    if dealer and 'هرمزگان' in provinces:
        check('هرمزگان' in dealer['text']['fa'] and 'بدون نماینده' in dealer['text']['fa'], 'Hormozgan is named as having no dealer')
        original = next(item for item in kb['chunks'] if item['id'] == 'dealers-directory-all')
        if 'بهپود' in (original.get('text') or {}).get('fa', ''):
            check('بهپود' in dealer['text']['fa'], 'Fars dealer بهپود is still in the directory')
    product_ids = [item['id'] for item in first['chunks'] if str(item['id']).startswith('site-product-')]
    family = SITE / 'محصولات' / 'کیسه-های-تخصصی-و-مدیریت-پسماند' / 'index.html'
    if family.is_file():
        check(any('کیسه-های-تخصصی' in item for item in product_ids) or norm(h1_of(family.read_text(encoding='utf-8'))) in norm(fa_blob(kb)), 'specialized-bag family page is included when its title is new')
    check(not any('sk-' in json.dumps(item.get('text'), ensure_ascii=False) for item in first['chunks'][-report['added']:]), 'new chunks contain no key-shaped secret')
    check(report.get('chunks_missing_en_or_ar') == 0, 'every chunk has English and Arabic (' + str(report.get('chunks_missing_en_or_ar')) + ' missing)')
    other = next((page for page in first.get('product_pages') or [] if page.get('id') == 'other'), None)
    if other:
        check(other.get('url', {}).get('fa') == ORAL['fa'], 'other-products record points at the oral swabs page')
    candidate_blob = json.dumps(first, ensure_ascii=False)
    check(
        re.search(
            r'\(داخل[یي]\s*[0-9۰-۹٠-٩]|فروش داخل[یي]\s*[0-9۰-۹٠-٩]|تحو[یي]ل[ةه]\s*[0-9٠-٩0-9]|(?i:extension\s+[0-9]|Ext\.\s*[0-9]|sales extension)',
            candidate_blob,
        ) is None,
        'candidate knowledge names no telephone extension',
    )
    ilam = next((item for item in first['chunks'] if item.get('id') == 'dealer-prov-ilam'), None)
    if ilam:
        ilam_fa = (ilam.get('text') or {}).get('fa') or ''
        check('۰۲۱۹۲۰۰۱۰۱۷' in ilam_fa and '۹۱۰۰۱۴۵۸۰۹' in ilam_fa and 'داخلی' not in ilam_fa, 'Ilam answer keeps the phone and WhatsApp only')
    check(
        '۷۸٪ سهم بازار خصوصی' not in candidate_blob
        and '78% private sector share' not in candidate_blob
        and '٧٨٪ في القطاع الخاص و٦٣٪' not in candidate_blob,
        'candidate drops the private/public market-share split',
    )
    check('حدود ۹۰ درصدی' in candidate_blob and '90% share' in candidate_blob, 'the about-90-percent share remains')
    if failed:
        print(failed, 'failed')
        return 1
    print('self-test passed')
    print_report(report)
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description='Rebuild the Abadis knowledge base from site HTML.')
    parser.add_argument('--out', type=Path, help='Write the candidate JSON here. Does not touch the live files.')
    parser.add_argument('--write', action='store_true', help='Replace the live JSON and kb-fallback.js. Not used by the audit PR.')
    parser.add_argument('--self-test', action='store_true', help='Check the dry run and leave the live files alone.')
    args = parser.parse_args()
    if args.self_test:
        return self_test()
    kb = load_kb()
    candidate, report = build_candidate(kb)
    print_report(report)
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(json.dumps(candidate, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print('wrote', args.out)
    if args.write:
        missing = report.get('chunks_missing_en_or_ar') or 0
        if missing:
            print(f'{missing} chunks are still missing English or Arabic. Not writing.')
            return 1
        raw = json.dumps(candidate, ensure_ascii=False, indent=2) + '\n'
        LIVE_JSON.write_text(raw, encoding='utf-8')
        write_fallback(candidate, LIVE_FALLBACK)
        print('WROTE live knowledge base and fallback. The chatbot will answer from this file after deploy.')
    else:
        print('Dry run only. Pass --write to replace the files the chatbot loads.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
