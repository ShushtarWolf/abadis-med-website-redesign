#!/usr/bin/env python3
"""Import the suction-catheter (Yankauer) article in FA, EN and AR.

FA and EN bodies come from the client docx files. Arabic is a Modern Standard
Arabic translation of the English edition (the client's own English, not a
second translation of the Persian). Images are written as WebP under
site/assets/img/c/ and registered in imgmap.json.

    python3 tools/redesign/import_suction_catheter_post.py
"""
from __future__ import annotations

# The Arabic edition of this article was removed from the site on 2026-12-15 at the
# client's request (it is listed in tools/redesign/data/unpublished-posts.json with a
# 301 to /arabic/articles/). This one-shot importer would recreate it, so it must not
# be run again.
raise SystemExit('import_suction_catheter_post.py already applied; running it again would recreate the removed Arabic edition')

import hashlib
import html
import io
import json
import re
import shutil
import sys
import zipfile
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import quote
from xml.etree import ElementTree as ET

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
DATA = Path(__file__).resolve().parent / 'data'
SITE = ROOT / 'site'
sys.path.insert(0, str(Path(__file__).resolve().parent))
import lib  # noqa: E402

W_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
A_NS = 'http://schemas.openxmlformats.org/drawingml/2006/main'
R_NS = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'

FA_DOCX = ROOT / 'tools/redesign/content-inbox/2026-12-14-msg585/suction-catheter-fa.docx'
EN_DOCX = ROOT / 'tools/redesign/content-inbox/2026-12-14-msg585/suction-catheter-en.docx'
AR_JSON = DATA / 'suction_catheter_ar.json'

FA_TITLE = 'کاتتر ساکشن (یانکوئر) چیست؟ آشنایی با انواع، سایزها و کاربردها'
EN_TITLE = 'What Is a Suction Catheter (Yankauer)? Types, Sizes and Applications'
AR_TITLE = 'ما هي قسطرة الشفط (يانكاور)؟ الأنواع والمقاسات والاستخدامات'

FA_SLUG = 'کاتتر-ساکشن-یانکوئر-چیست-آشنایی-با-انواع-سایزها-و-کاربردها'
EN_SLUG = 'suction-catheter-yankauer'
AR_SLUG = 'قسطرة-الشفط-اليانكاور'

FA_ID = '20104'
EN_ID = 20105
DATE = '2026-12-14T08:00:00+00:00'
DATE_ISO = '2026-12-14'
FA_DATE = '۲۳ آذر ۱۴۰۵'
EN_DATE = '14 Dec 2026'
AR_DATE = '١٤ ديسمبر ٢٠٢٦'

ORIGIN = 'https://abadis-med.com'
SEO_HEADS = {'تنظیمات پیشنهادی سئو', 'Suggested SEO settings'}

FA_OLD_TITLE = 'افت فشار دستگاه ساکشن؛ دلایل کاهش قدرت مکش و راهکارهای رفع آن با انتخاب فیلتر مناسب'
EN_OLD_TITLE = 'Suction Pressure Drop: Causes, Troubleshooting, and the Role of Proper Filter Selection'
FA_OLD_DESC = 'با دلایل افت فشار دستگاه ساکشن، تأثیر دود الکتروکوتر، گرفتگی فیلتر ساکشن و روش‌های عیب‌یابی و جلوگیری از ضعیف شدن مکش آشنا شوید.'
EN_OLD_DESC = 'Discover the causes of suction pressure drop, the impact of electrocautery smoke and filter blockage, and practical troubleshooting and prevention strategies.'
FA_OLD_SLUG = 'افت-فشار-دستگاه-ساکشن-دلایل-کاهش-قدرت-مکش-و-راهکارهای-رفع-آن-با-انتخاب-فیلتر-مناسب'
EN_OLD_SLUG = 'suction-pressure-drop-causes-solutions'

CATS = 'infection_safety,medical_equipment,abadis_products'
AUDS = 'clinical_staff,infection_specialists,biomed_specialists'


def _w(local: str) -> str:
    return f'{{{W_NS}}}{local}'


def _text(el) -> str:
    parts = []
    for node in el.iter(_w('t')):
        if node.text:
            parts.append(node.text)
        if node.tail:
            parts.append(node.tail)
    return re.sub(r'[ \t]+', ' ', ''.join(parts)).strip()


def _style(p) -> str:
    ppr = p.find(_w('pPr'))
    if ppr is None:
        return ''
    st = ppr.find(_w('pStyle'))
    if st is None:
        return ''
    return st.get(_w('val')) or ''


def _embeds(p) -> list[str]:
    out = []
    for blip in p.iter(f'{{{A_NS}}}blip'):
        rid = blip.get(f'{{{R_NS}}}embed')
        if rid:
            out.append(rid)
    return out


def _rels(zf: zipfile.ZipFile) -> dict[str, str]:
    root = ET.fromstring(zf.read('word/_rels/document.xml.rels'))
    rels = {}
    for rel in root:
        rid = rel.attrib.get('Id')
        target = rel.attrib.get('Target')
        if rid and target:
            rels[rid] = target if target.startswith('word/') else 'word/' + target.lstrip('/')
    return rels


def parse_docx(path: Path) -> tuple[list[dict], dict[str, bytes], dict[str, str]]:
    chunks: list[dict] = []
    images: dict[str, bytes] = {}
    seo: dict[str, str] = {}
    with zipfile.ZipFile(path) as zf:
        rels = _rels(zf)
        root = ET.fromstring(zf.read('word/document.xml'))
        body = root.find(_w('body'))
        nimg = 0
        stop = False
        for child in list(body):
            if stop:
                break
            name = child.tag.split('}')[-1]
            if name == 'tbl':
                rows = []
                for tr in child.findall(_w('tr')):
                    cells = [_text(tc) for tc in tr.findall(_w('tc'))]
                    if any(cells):
                        rows.append(cells)
                if rows and rows[0] and rows[0][0] in ('مشخصات', 'Field'):
                    for row in rows[1:]:
                        if len(row) >= 2:
                            seo[row[0].strip()] = row[1].strip()
                    stop = True
                    continue
                if rows:
                    chunks.append({'k': 'table', 'rows': rows})
                continue
            if name != 'p':
                continue
            txt = _text(child)
            st = _style(child)
            if txt in SEO_HEADS:
                stop = True
                continue
            for rid in _embeds(child):
                nimg += 1
                rel = rels.get(rid, '')
                blob = zf.read(rel) if rel else b''
                key = f'image{nimg}'
                images[key] = blob
                chunks.append({'k': 'img', 'key': key})
            if not txt or st == 'Title':
                continue
            chunks.append({'k': 'p', 'style': st, 'text': txt})
    return chunks, images, seo


def _esc(text: str) -> str:
    return html.escape(text, quote=False)


def _outside(html_s: str, transform) -> str:
    out = []
    depth = 0
    for part in re.split(r'(<[^>]+>)', html_s):
        if part.startswith('<'):
            if re.match(r'<a\b', part, re.I):
                depth += 1
            elif re.match(r'</a\b', part, re.I):
                depth = max(0, depth - 1)
            out.append(part)
        elif depth:
            out.append(part)
        else:
            out.append(transform(part))
    return ''.join(out)


def _link_phrase(html_s: str, phrase: str, url: str, *, ignore_case: bool) -> tuple[str, int]:
    flags = re.I if ignore_case else 0
    if ignore_case:
        pat = re.compile(r'(?<![\w-])' + re.escape(phrase) + r'(?![\w-])', flags)
    else:
        pat = re.compile(re.escape(phrase))
    found = {'n': 0}

    def transform(text: str) -> str:
        if found['n']:
            return text

        def repl(m):
            found['n'] += 1
            return f'<a href="{html.escape(url, quote=True)}">{m.group(0)}</a>'

        return pat.sub(repl, text, count=1)

    return _outside(html_s, transform), found['n']


def _link_concept(html_s: str, phrases: list[str], url: str, *, ignore_case: bool) -> str:
    for phrase in phrases:
        html_s, n = _link_phrase(html_s, phrase, url, ignore_case=ignore_case)
        if n:
            return html_s
    return html_s


def _autolink(html_s: str) -> str:
    def transform(text: str) -> str:
        return re.sub(
            r'(https?://[^\s<]+)',
            lambda m: f'<a href="{m.group(1).rstrip(".,)")}" rel="noopener" target="_blank">{m.group(1).rstrip(".,)")}</a>',
            text,
        )

    return _outside(html_s, transform)


def linkify(html_s: str, lang: str) -> str:
    if lang == 'fa':
        concepts = [
            (['شرکت دانش\u200cبنیان مخازن طبی آبادیس', 'شرکت دانش بنیان مخازن طبی آبادیس', 'شرکت مخازن طبی آبادیس'], '../'),
            (['کیسه ساکشن یکبار مصرف', 'کیسه ساکشن یکبارمصرف', 'کیسه\u200cهای ساکشن', 'کیسه ساکشن', 'کیسه یکبار مصرف', 'کیسه یکبارمصرف'], '../محصولات/کیسه-ساکشن/'),
            (['مخازن ساکشن', 'مخزن ساکشن'], '../محصولات/مخزن/'),
            (['ساکشن تیوب', 'لوله رابط ساکشن', 'لوله ساکشن'], '../محصولات/ساکشن-تیوب/'),
            (['رگولاتور'], '../محصولات/اتصالات/'),
        ]
        ignore = False
    elif lang == 'en':
        concepts = [
            (['Abadis Med Co.', 'Abadis Med'], '../'),
            (['disposable suction liners', 'disposable suction liner', 'disposable liner', 'collection liner', 'suction liner'], '../products/suction-bag/'),
            (['suction canisters', 'suction canister', 'canisters', 'canister'], '../products/canisters/'),
            (['connecting suction tubing', 'suction tubing', 'connecting tubing', 'connecting tube'], '../suction-tube/'),
            (['vacuum regulator', 'regulators', 'regulator'], '../products/connections/'),
        ]
        ignore = True
    else:
        concepts = [
            (['شركة خزانات طبي آباديس القائمة على المعرفة', 'خزانات طبي آباديس'], '../'),
            (['أكياس الشفط أحادية الاستخدام', 'كيس الشفط أحادي الاستخدام', 'كيس الشفط'], '../كيس-الشفط/'),
            (['خزانات الشفط', 'خزان الشفط'], '../خزانات/'),
            (['أنبوب الشفط الواصل', 'أنابيب الشفط', 'أنبوب الشفط'], '../أنبوب-الشفط/'),
            (['منظم الشفط', 'منظم الضغط السلبي'], '../الوصلات/'),
        ]
        ignore = False
    sections = re.split(r'(?=<h2\b)', html_s)
    out = []
    for sec in sections:
        for phrases, url in concepts:
            sec = _link_concept(sec, phrases, url, ignore_case=ignore)
        sec = _autolink(sec)
        out.append(sec)
    return ''.join(out)


def chunks_to_html(chunks: list[dict], srcs: dict[str, dict], alts: dict[str, str], lang: str) -> str:
    bits = []
    i = 0
    items = list(chunks)
    while i < len(items):
        c = items[i]
        if c['k'] == 'img':
            cap = ''
            if i + 1 < len(items) and items[i + 1]['k'] == 'p' and items[i + 1].get('style') == 'Caption':
                cap = items[i + 1]['text']
                i += 1
            meta = srcs[c['key']]
            alt = alts.get(c['key']) or cap
            cap_html = f'<figcaption>{_esc(cap)}</figcaption>' if cap else ''
            bits.append(
                f'<figure><img src="{meta["src"]}" alt="{_esc(alt)}" width="{meta["w"]}" height="{meta["h"]}" '
                f'loading="lazy" decoding="async">{cap_html}</figure>'
            )
        elif c['k'] == 'table':
            rows = c['rows']
            head, body = rows[0], rows[1:]
            th = ''.join(f'<th>{_esc(cell)}</th>' for cell in head)
            tb = ''.join(
                '<tr>' + ''.join(f'<td>{_esc(cell)}</td>' for cell in row) + '</tr>'
                for row in body
            )
            bits.append(f'<div class="table-scroll" tabindex="0"><table><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>')
        else:
            text = c['text']
            style = c.get('style') or ''
            if style == 'Heading1':
                bits.append(f'<h2>{_esc(text)}</h2>')
            elif style == 'Heading2':
                bits.append(f'<h3>{_esc(text)}</h3>')
            elif text.startswith('•'):
                lis = [_esc(text.lstrip('•').strip())]
                while i + 1 < len(items) and items[i + 1]['k'] == 'p' and items[i + 1]['text'].startswith('•'):
                    i += 1
                    lis.append(_esc(items[i]['text'].lstrip('•').strip()))
                bits.append('<ul>' + ''.join(f'<li>{li}</li>' for li in lis) + '</ul>')
            else:
                bits.append(f'<p>{_esc(text)}</p>')
        i += 1
    return linkify('\n'.join(bits), lang)


def _save_webp(im: Image.Image, dest: Path, *, size=None) -> tuple[int, int]:
    if im.mode not in ('RGB', 'RGBA'):
        im = im.convert('RGB')
    if im.mode == 'RGBA':
        bg = Image.new('RGB', im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[-1])
        im = bg
    if size and size != im.size:
        im = im.resize(size, Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, 'WEBP', quality=78, method=5)
    return im.size


def _cover(im: Image.Image) -> Image.Image:
    im = im.convert('RGB')
    canvas = Image.new('RGB', (1200, 628), (255, 255, 255))
    scale = min(1200 / im.width, 628 / im.height)
    nw, nh = max(1, round(im.width * scale)), max(1, round(im.height * scale))
    fitted = im.resize((nw, nh), Image.LANCZOS)
    canvas.paste(fitted, ((1200 - nw) // 2, (628 - nh) // 2))
    return canvas


def _register(public: str, blob: bytes, *, cover: bool = False) -> dict:
    im = Image.open(io.BytesIO(blob))
    im.load()
    if cover:
        im = _cover(im)
    key_path = '/wp-content/uploads/2026/12/' + public.rsplit('/', 1)[-1]
    if not public.startswith('http'):
        public = ORIGIN + key_path
    raw_name = hashlib.sha1(key_path.encode()).hexdigest()[:16] + '.webp'
    lib.RAW.mkdir(parents=True, exist_ok=True)
    raw_path = lib.RAW / raw_name
    # store a webp of the source (or the composed cover) as the raw cache
    buf = io.BytesIO()
    work = im.convert('RGB')
    work.save(buf, 'WEBP', quality=82, method=5)
    raw_path.write_bytes(buf.getvalue())
    stem = hashlib.sha1(lib._key(public).encode()).hexdigest()[:12]
    lib.OUT_IMG.mkdir(parents=True, exist_ok=True)
    sizes = {}
    base = im.convert('RGB')
    for maxw in (1200, 640):
        w, h = base.size
        if w > maxw:
            nh = max(1, round(h * maxw / w))
            frame = base.resize((maxw, nh), Image.LANCZOS)
        else:
            frame = base
        dest = lib.OUT_IMG / f'{stem}-{maxw}.webp'
        frame.save(dest, 'WEBP', quality=78, method=5)
        sizes[maxw] = frame.size
    w, h = sizes[1200]
    return {
        'src': f'assets/img/c/{stem}-1200.webp',
        'w': w,
        'h': h,
        'public': public,
        'stem': stem,
        'raw': raw_name,
        'bytes': raw_path.stat().st_size,
    }


def build_images(fa_imgs: dict[str, bytes], en_imgs: dict[str, bytes]) -> tuple[dict, dict, dict]:
    fa_src, en_src, ar_src = {}, {}, {}
    cover_blob = fa_imgs['image1']
    cover = _register(ORIGIN + '/wp-content/uploads/2026/12/suction-catheter-yankauer-cover.png', cover_blob, cover=True)
    for n in range(1, 9):
        key = f'image{n}'
        fa_b, en_b = fa_imgs[key], en_imgs[key]
        same = hashlib.sha1(fa_b).digest() == hashlib.sha1(en_b).digest()
        fa_meta = _register(ORIGIN + f'/wp-content/uploads/2026/12/suction-catheter-yankauer-fa-{key}.png', fa_b)
        if same:
            en_meta = dict(fa_meta)
        else:
            en_meta = _register(ORIGIN + f'/wp-content/uploads/2026/12/suction-catheter-yankauer-en-{key}.png', en_b)
        fa_src[key] = {**fa_meta, 'src': '../' + fa_meta['src']}
        en_src[key] = {**en_meta, 'src': '../../' + en_meta['src']}
        ar_src[key] = {**en_meta, 'src': '../../' + en_meta['src']}
    entries = []
    for group in (fa_src, en_src):
        for meta in group.values():
            entries.append((meta['public'], meta))
    entries.append((cover['public'], cover))
    _append_imgmap(entries)
    return fa_src, en_src, ar_src, cover


def _append_imgmap(entries: list[tuple[str, dict]]):
    path = DATA / 'imgmap.json'
    text = path.read_text(encoding='utf-8').rstrip()
    if not text.endswith('}'):
        raise SystemExit('imgmap shape')
    body = text[:-1].rstrip()
    if body.endswith(','):
        body = body[:-1]
    seen = set()
    blobs = []
    for public, meta in entries:
        if public in seen or public in text:
            continue
        seen.add(public)
        payload = {'ok': True, 'file': meta['raw'], 'bytes': meta['bytes'], 'via': 'catheter-docx-webp'}
        rendered = json.dumps(payload, ensure_ascii=False, indent=2).replace('\n', '\n  ')
        blobs.append('  ' + json.dumps(public, ensure_ascii=False) + ': ' + rendered)
    if not blobs:
        return
    path.write_text(body + ',\n' + ',\n'.join(blobs) + '\n}\n', encoding='utf-8')


def _alts_from_captions(chunks, fallback: str) -> dict[str, str]:
    alts = {}
    items = list(chunks)
    for i, c in enumerate(items):
        if c['k'] != 'img':
            continue
        cap = ''
        if i + 1 < len(items) and items[i + 1]['k'] == 'p' and items[i + 1].get('style') == 'Caption':
            cap = items[i + 1]['text']
        alts[c['key']] = cap or fallback
    return alts


def _read_mins(body: str, wpm: int) -> int:
    words = len(re.sub(r'<[^>]+>', ' ', body).split())
    return max(1, round(words / wpm))


def _fa_num(n: int) -> str:
    return str(n).translate(str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹'))


def _ar_num(n: int) -> str:
    return str(n).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))


def _abs_html(body: str, lang: str) -> str:
    prefix = {'fa': ORIGIN + '/', 'en': ORIGIN + '/en/', 'ar': ORIGIN + '/arabic/'}[lang]

    def href(m):
        url = m.group(1)
        if url.startswith(('http://', 'https://', 'mailto:', 'tel:', '#')):
            return m.group(0)
        rest = url
        while rest.startswith('../'):
            rest = rest[3:]
        if lang == 'fa':
            return f'href="{ORIGIN}/{rest}"'
        if lang == 'en':
            return f'href="{ORIGIN}/en/{rest}"'
        return f'href="{ORIGIN}/arabic/{rest}"'

    def src(m):
        url = m.group(1)
        if url.startswith(('http://', 'https://')):
            return m.group(0)
        rest = url
        while rest.startswith('../'):
            rest = rest[3:]
        return f'src="{ORIGIN}/{rest}"'

    body = re.sub(r'href="([^"]*)"', href, body)
    return re.sub(r'src="([^"]*)"', src, body)


def _swap_article(page: str, inner: str) -> str:
    return re.sub(
        r'(<article class="article prose post-v2">).*?(</article>)',
        lambda m: m.group(1) + '\n' + inner + '\n' + m.group(2),
        page,
        count=1,
        flags=re.S,
    )


def _share(lang: str, url: str, title: str, date_label: str) -> str:
    qurl = quote(url, safe='')
    qtitle = quote(title, safe='')
    wa = quote(title + ' ' + url, safe='')
    if lang == 'fa':
        label, tg, wa_l, li, copy = 'اشتراک‌گذاری', 'تلگرام', 'واتس‌اپ', 'لینکدین', 'کپی لینک'
        published = f'تاریخ انتشار: {date_label}'
    elif lang == 'en':
        label, tg, wa_l, li, copy = 'Share', 'Telegram', 'WhatsApp', 'LinkedIn', 'Copy link'
        published = f'Published: {date_label}'
    else:
        label, tg, wa_l, li, copy = 'مشاركة', 'تلغرام', 'واتساب', 'لينكدإن', 'نسخ الرابط'
        published = f'تاريخ النشر: {date_label}'
    return (
        f'<div class="article-foot post-v2"><span>{published}</span>'
        f'<div aria-label="{label}" class="share"><span>{label}:</span>'
        f'<a href="https://t.me/share/url?url={qurl}&amp;text={qtitle}" rel="noopener" target="_blank">{tg}</a>'
        f'<a href="https://wa.me/?text={wa}" rel="noopener" target="_blank">{wa_l}</a>'
        f'<a href="https://www.linkedin.com/sharing/share-offsite/?url={qurl}" rel="noopener" target="_blank">{li}</a>'
        f'<button onclick="navigator.clipboard&amp;&amp;navigator.clipboard.writeText(location.href)" type="button">{copy}</button>'
        f'</div></div>'
    )


def _hreflang_block(canonical: str) -> str:
    fa = f'{ORIGIN}/{quote(FA_SLUG)}/'
    en = f'{ORIGIN}/en/{EN_SLUG}/'
    ar = f'{ORIGIN}/arabic/{quote(AR_SLUG)}/'
    return (
        f'<link rel="canonical" href="{canonical}">'
        f'<link rel="alternate" hreflang="fa-IR" href="{fa}">'
        f'<link rel="alternate" hreflang="en" href="{en}">'
        f'<link rel="alternate" hreflang="ar" href="{ar}">'
        f'<link rel="alternate" hreflang="x-default" href="{fa}">'
    )


def _jsonld(lang: str, headline: str, desc: str, url: str, image: str) -> str:
    if lang == 'fa':
        org = 'مخازن طبی آبادیس'
        org_desc = 'شرکت دانش‌بنیان تولیدکننده کیسه ساکشن یکبارمصرف و ملزومات کنترل عفونت'
        home, articles, crumb_home, crumb_articles = f'{ORIGIN}/', f'{ORIGIN}/مقالات/', 'خانه', 'مقالات'
        in_lang = 'fa'
    elif lang == 'en':
        org = 'Abadis Medical Reservoirs'
        org_desc = 'Knowledge-based manufacturer of disposable suction liner bags and infection-control supplies'
        home, articles, crumb_home, crumb_articles = f'{ORIGIN}/en/', f'{ORIGIN}/en/blog/', 'Home', 'Articles'
        in_lang = 'en'
    else:
        org = 'خزانات طبي آباديس'
        org_desc = 'شركة قائمة على المعرفة لتصنيع أكياس الشفط أحادية الاستخدام ومستلزمات مكافحة العدوى'
        home, articles, crumb_home, crumb_articles = f'{ORIGIN}/arabic/', f'{ORIGIN}/arabic/articles/', 'الرئيسية', 'المقالات'
        in_lang = 'ar'
    graph = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Organization',
                '@id': f'{ORIGIN}/#organization',
                'name': org,
                'alternateName': 'Abadis Med',
                'url': home,
                'logo': f'{ORIGIN}/assets/img/abadis-logo-teal.png',
                'description': org_desc,
                'telephone': '+982192001017',
                'sameAs': [
                    'https://www.instagram.com/abadis.med/',
                    'https://www.linkedin.com/company/abadis-medical-co/',
                    'https://www.aparat.com/abadismed',
                    'https://t.me/abadis_med',
                ],
            },
            {
                '@type': 'Article',
                'headline': headline,
                'url': url,
                'mainEntityOfPage': url,
                'inLanguage': in_lang,
                'author': {'@id': f'{ORIGIN}/#organization'},
                'publisher': {'@id': f'{ORIGIN}/#organization'},
                'datePublished': DATE_ISO,
                'description': desc,
                'image': image,
            },
            {
                '@type': 'BreadcrumbList',
                'itemListElement': [
                    {'@type': 'ListItem', 'position': 1, 'name': crumb_home, 'item': home},
                    {'@type': 'ListItem', 'position': 2, 'name': crumb_articles, 'item': articles},
                    {'@type': 'ListItem', 'position': 3, 'name': headline, 'item': url},
                ],
            },
        ],
    }
    return json.dumps(graph, ensure_ascii=False, separators=(', ', ': '))


def _apply_head(page: str, *, title: str, desc: str, keywords: str, canonical: str, image: str, lang: str, read: str, old_title: str, old_desc: str) -> str:
    page = page.replace(old_title, title)
    page = page.replace(old_desc, desc)
    page = re.sub(
        r'<meta content="[^"]*" name="keywords"/>',
        f'<meta content="{html.escape(keywords, quote=True)}" name="keywords"/>',
        page,
        count=1,
    )
    page = re.sub(
        r'<link rel="canonical" href="[^"]*">(?:<link [^>]*hreflang="[^"]*"[^>]*>)*',
        _hreflang_block(canonical),
        page,
        count=1,
    )
    page = re.sub(r'(property="og:image" content=")[^"]*', lambda m: m.group(1) + image, page)
    page = re.sub(r'(name="twitter:image" content=")[^"]*', lambda m: m.group(1) + image, page)
    page = re.sub(r'("image": ")[^"]*', lambda m: m.group(1) + image.split('?')[0], page)
    # Drop the second, shorter JSON-LD block and replace the first with one Article graph.
    blocks = list(re.finditer(r'<script[^>]*application/ld\+json[^>]*>.*?</script>', page, re.S))
    ld = f'<script type="application/ld+json" data-abadis-ld>{_jsonld(lang, title, desc, canonical, image.split("?")[0])}</script>'
    for block in reversed(blocks[1:]):
        page = page[:block.start()] + page[block.end():]
    if blocks:
        page = page[:blocks[0].start()] + ld + page[blocks[0].end():]
    if lang == 'fa':
        page = page.replace('زمان مطالعه: ۱۴ دقیقه', f'زمان مطالعه: {read}')
        page = page.replace('۹ آذر ۱۴۰۵', FA_DATE)
        page = page.replace('2026-11-30', DATE_ISO)
        page = page.replace('../en/suction-pressure-drop-causes-solutions/', f'../en/{EN_SLUG}/')
        page = page.replace('../arabic/articles/" hreflang="ar"', f'../arabic/{AR_SLUG}/" hreflang="ar"')
    elif lang == 'en':
        page = page.replace('12 min read', read)
        page = page.replace('30 Nov 2026', EN_DATE)
        page = page.replace('2026-11-30', DATE_ISO)
        page = page.replace(f'../../{FA_OLD_SLUG}/', f'../../{FA_SLUG}/')
        page = page.replace('../../arabic/articles/" hreflang="ar"', f'../../arabic/{AR_SLUG}/" hreflang="ar"')
        page = page.replace(EN_OLD_SLUG, EN_SLUG)
    return page


def write_fa_en_pages(fa_body: str, en_body: str, fa_seo: dict, en_seo: dict, cover_public: str, fa_read: str, en_read: str):
    fa_url = f'{ORIGIN}/{FA_SLUG}/'
    en_url = f'{ORIGIN}/en/{EN_SLUG}/'
    image = cover_public + '?v=20261214'
    fa_desc = fa_seo.get('توضیحات متا') or FA_TITLE
    en_desc = en_seo.get('Meta description') or EN_TITLE
    fa_kw = '، '.join(x.strip() for x in [
        fa_seo.get('کلمه کلیدی اصلی', ''),
        fa_seo.get('کلمات کلیدی فرعی', ''),
    ] if x.strip())
    en_kw = ', '.join(x.strip() for x in [
        en_seo.get('Primary keyword', ''),
        en_seo.get('Secondary keywords', ''),
    ] if x.strip())
    fa_alt = fa_seo.get('متن جایگزین تصویر اصلی') or FA_TITLE
    en_alt = en_seo.get('Main image alt text') or EN_TITLE

    fa_page = (SITE / FA_OLD_SLUG / 'index.html').read_text(encoding='utf-8')
    fa_page = _apply_head(fa_page, title=FA_TITLE, desc=fa_desc, keywords=fa_kw, canonical=fa_url, image=image, lang='fa', read=fa_read, old_title=FA_OLD_TITLE, old_desc=FA_OLD_DESC)
    fa_page = _swap_article(fa_page, fa_body)
    fa_page = re.sub(r'<div class="article-foot post-v2">.*?</div></div>', _share('fa', fa_url, FA_TITLE, FA_DATE), fa_page, count=1, flags=re.S)
    # lang switcher still pointing at the articles index if the attribute order differed
    fa_page = fa_page.replace('href="../arabic/articles/"', f'href="../arabic/{AR_SLUG}/"')
    out_fa = SITE / FA_SLUG / 'index.html'
    out_fa.parent.mkdir(parents=True, exist_ok=True)
    out_fa.write_text(fa_page, encoding='utf-8')

    en_page = (SITE / 'en' / EN_OLD_SLUG / 'index.html').read_text(encoding='utf-8')
    en_page = _apply_head(en_page, title=EN_TITLE, desc=en_desc, keywords=en_kw, canonical=en_url, image=image, lang='en', read=en_read, old_title=EN_OLD_TITLE, old_desc=EN_OLD_DESC)
    en_page = _swap_article(en_page, en_body)
    en_page = re.sub(r'<div class="article-foot post-v2">.*?</div></div>', _share('en', en_url, EN_TITLE, EN_DATE), en_page, count=1, flags=re.S)
    en_page = en_page.replace('href="../../arabic/articles/"', f'href="../../arabic/{AR_SLUG}/"')
    out_en = SITE / 'en' / EN_SLUG / 'index.html'
    out_en.parent.mkdir(parents=True, exist_ok=True)
    out_en.write_text(en_page, encoding='utf-8')
    return fa_desc, en_desc, fa_kw, en_kw, fa_alt, en_alt


def translate_chunks(chunks: list[dict], table: dict[str, str]) -> list[dict]:
    out = []
    missing = []
    for c in chunks:
        if c['k'] == 'img':
            out.append(c)
            continue
        if c['k'] == 'table':
            rows = []
            for row in c['rows']:
                cells = []
                for cell in row:
                    if cell in table:
                        cells.append(table[cell])
                    elif re.fullmatch(r'[\d.]+(?:\s*Fr)?', cell):
                        cells.append(cell)
                    else:
                        missing.append(cell)
                        cells.append(cell)
                rows.append(cells)
            out.append({'k': 'table', 'rows': rows})
            continue
        text = c['text']
        key = text[1:].strip() if text.startswith('•') else text
        bullet = text.startswith('•')
        if key not in table:
            missing.append(key)
            mapped = key
        else:
            mapped = table[key]
        if bullet:
            mapped = '• ' + mapped
        out.append({'k': 'p', 'style': c.get('style') or '', 'text': mapped})
    if missing:
        raise SystemExit('Missing Arabic strings:\n' + '\n'.join(missing[:40]))
    return out


def _to_int(sample: str) -> int:
    trans = str.maketrans('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩', '01234567890123456789')
    return int(sample.translate(trans))


def _fmt_like(sample: str, n: int) -> str:
    if any(ch in sample for ch in '۰۱۲۳۴۵۶۷۸۹'):
        return str(n).translate(str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹'))
    if any(ch in sample for ch in '٠١٢٣٤٥٦٧٨٩'):
        return str(n).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))
    return str(n)


def _bump_attr(page: str, attr: str, value: str) -> str:
    pat = re.compile(rf'({attr}="{re.escape(value)}".*?<b>)([^<]+)(</b>)', re.S)

    def repl(m):
        return m.group(1) + _fmt_like(m.group(2), _to_int(m.group(2)) + 1) + m.group(3)

    page, n = pat.subn(repl, page, count=1)
    if not n:
        print('warn: count not bumped', attr, value)
    return page


def _bump_year(page: str) -> str:
    pat = re.compile(r'(data-news-year="1405".*?<b>)([^<]+)(</b>)', re.S)

    def repl(m):
        return m.group(1) + _fmt_like(m.group(2), _to_int(m.group(2)) + 1) + m.group(3)

    page, n = pat.subn(repl, page, count=1)
    if not n:
        print('warn: year 1405 not bumped')
    return page


def _bump_dash(page: str, label: str) -> str:
    pat = re.compile(rf'(<li><b>)([^<]+)(</b><span>{re.escape(label)}</span>)')

    def repl(m):
        return m.group(1) + _fmt_like(m.group(2), _to_int(m.group(2)) + 1) + m.group(3)

    page, n = pat.subn(repl, page, count=1)
    if not n:
        print('warn: dash not bumped', label)
    return page


def _patch_feature(page: str, href: str, src: str, alt: str, title: str, desc: str, read: str, date_iso: str, date_label: str) -> str:
    m = re.search(r'<a class="news-feature" data-news-feature .*?</a>', page, re.S)
    if not m:
        print('warn: no feature')
        return page
    block = m.group(0)
    block = re.sub(r'href="[^"]*"', f'href="{href}"', block, count=1)
    block = re.sub(r'(<img\b[^>]*\bsrc=")[^"]*"', lambda m: m.group(1) + src + '"', block, count=1)
    block = re.sub(r'(<img\b[^>]*\balt=")[^"]*"', lambda m: m.group(1) + html.escape(alt, quote=True) + '"', block, count=1)
    block = re.sub(r'<h2>.*?</h2>', f'<h2>{html.escape(title)}</h2>', block, count=1, flags=re.S)
    block = re.sub(r'<p>.*?</p>', f'<p>{html.escape(desc)}</p>', block, count=1, flags=re.S)
    if '<time' in block:
        block = re.sub(r'<time[^>]*>.*?</time>', f'<time datetime="{date_iso}">{date_label}</time>', block, count=1, flags=re.S)
    if 'data-news-feat-rtime' in block:
        block = re.sub(r'(data-news-feat-rtime[^>]*>)[^<]*', lambda m: m.group(1) + read, block, count=1)
    return page[:m.start()] + block + page[m.end():]


def _prepend_card(page: str, card: str) -> str:
    needle = '<div class="post-grid" id="postGrid"'
    i = page.find(needle)
    if i < 0:
        raise SystemExit('post grid missing')
    j = page.find('>', i)
    return page[:j + 1] + card + page[j + 1:]


def _card(lang: str, href: str, img: str, title: str, desc: str, read: str, date_label: str) -> str:
    excerpt = desc if len(desc) <= 180 else desc[:177].rstrip() + '…'
    if lang == 'fa':
        badge, ctype, go, aud = 'کنترل عفونت و ایمنی بیمار', 'آموزشی', 'ادامه مطلب', 'کادر درمان'
        img_prefix = '../'
    elif lang == 'en':
        badge, ctype, go, aud = 'Infection Control &amp; Patient Safety', 'Educational', 'Read the full article', 'Clinical Staff'
        img_prefix = '../../'
    else:
        badge, ctype, go, aud = 'مكافحة العدوى وسلامة المرضى', 'تعليمي', 'قراءة المقال العلمي', 'الكادر الطبي'
        img_prefix = '../../'
    time = f'<time datetime="{DATE_ISO}">{date_label}</time>' if lang != 'ar' else ''
    sub = f'<div class="card-sub">{time}<span class="art-card-time">{read}</span></div>'
    return (
        f'<a class="post-card reveal" href="{href}" data-name="{html.escape(title, quote=True)}" '
        f'data-topic="infection_safety" data-year="1405" data-cats="{CATS}" data-ctype="educational" '
        f'data-rtime="deep" data-aud="clinical_staff" data-audiences="{AUDS}">'
        f'<div class="ph"><img src="{img_prefix}{img}" width="1200" height="628" alt="{html.escape(title, quote=True)}" loading="lazy" decoding="async"></div>'
        f'<div class="body"><div class="card-meta"><span class="art-card-badge">{badge}</span>'
        f'<span class="art-ctype-badge art-ctype-badge--educational">{ctype}</span></div>{sub}'
        f'<span class="art-aud-tag" hidden>{aud}</span><h3>{html.escape(title)}</h3>'
        f'<p>{html.escape(excerpt)}</p><span class="go">{go}</span></div></a>'
    )


def _bump_listing(path: Path, lang: str, href: str, img: str, title: str, desc: str, read: str, date_label: str, feature_read: str):
    page = path.read_text(encoding='utf-8')
    card = _card(lang, href, img, title, desc, read, date_label)
    page = _prepend_card(page, card)
    page = _patch_feature(page, href, ('../' if lang == 'fa' else '../../') + img, title, title, desc, feature_read, DATE_ISO, date_label)
    for attr, value in (
        ('data-news-topic', 'all'),
        ('data-news-topic', 'infection_safety'),
        ('data-news-topic', 'medical_equipment'),
        ('data-news-topic', 'abadis_products'),
        ('data-art-ctype', 'all'),
        ('data-art-ctype', 'educational'),
        ('data-art-aud', 'all'),
        ('data-art-aud', 'clinical_staff'),
        ('data-art-aud', 'infection_specialists'),
        ('data-art-aud', 'biomed_specialists'),
    ):
        page = _bump_attr(page, attr, value)
    page = _bump_year(page)
    label = {'fa': 'مقاله تخصصی', 'en': 'articles', 'ar': 'مقالة علمية'}[lang]
    page = _bump_dash(page, label)
    if 'data-news-count' in page:
        page = re.sub(
            r'(data-news-count>)([^<]+)',
            lambda m: m.group(1) + _fmt_like(m.group(2), _to_int(m.group(2)) + 1),
            page,
            count=1,
        )
    path.write_text(page, encoding='utf-8')


def _home_card(img: str, title: str, desc: str) -> str:
    excerpt = desc if len(desc) <= 160 else desc[:157].rstrip() + '…'
    return (
        f'<a class="post-card reveal" href="{FA_SLUG}/" data-name="{html.escape(title, quote=True)}">'
        f'<div class="ph"><img src="{img}" width="1200" height="628" alt="{html.escape(title, quote=True)}" loading="lazy" decoding="async"></div>'
        f'<div class="body"><span class="tag">مقاله</span><time datetime="{DATE_ISO}">{FA_DATE}</time>'
        f'<h3>{html.escape(title)}</h3><p>{html.escape(excerpt)}</p><span class="go">ادامه مطلب</span></div></a>'
    )


def _insert_json_array(path: Path, obj: dict):
    text = path.read_text(encoding='utf-8')
    blob = json.dumps(obj, ensure_ascii=False, indent=2)
    if not text.lstrip().startswith('['):
        raise SystemExit('not an array: ' + str(path))
    path.write_text('[\n' + blob + ',' + text.lstrip()[1:], encoding='utf-8')


def _insert_manifest(entry: dict):
    path = DATA / 'slug_articles.manifest.json'
    text = path.read_text(encoding='utf-8')
    blob = json.dumps(entry, ensure_ascii=False, indent=2)
    # manifest entries are objects in an array; insert at the front
    path.write_text('[\n' + blob + ',' + text.lstrip()[1:], encoding='utf-8')


def _patch_known_cats(url: str):
    path = DATA / 'known_cats.json'
    text = path.read_text(encoding='utf-8')
    key = url.rstrip('/')
    if key in text:
        return
    insert = f'  {json.dumps(key, ensure_ascii=False)}: "blog",\n'
    # after the opening brace
    i = text.find('{')
    path.write_text(text[:i + 1] + '\n' + insert + text[i + 1:].lstrip('\n'), encoding='utf-8')


def _patch_overrides():
    path = DATA / 'category_overrides.json'
    text = path.read_text(encoding='utf-8')
    needle = '"articles": {'
    i = text.find(needle)
    if i < 0:
        raise SystemExit('articles overrides missing')
    j = i + len(needle)
    block = (
        '\n    "20104": {\n      "cats": [\n        "infection_safety",\n        "medical_equipment",\n        "abadis_products"\n      ],\n      "ctype": "educational"\n    },'
    )
    if '"20104"' not in text:
        text = text[:j] + block + text[j:]
        path.write_text(text, encoding='utf-8')


def _patch_i18n():
    path = DATA / 'i18n-map.json'
    text = path.read_text(encoding='utf-8')
    key = FA_SLUG + '/'
    if key in text:
        return
    entry = (
        ',\n  ' + json.dumps(key, ensure_ascii=False) + ': {\n'
        f'    "fa": {json.dumps(key, ensure_ascii=False)},\n'
        f'    "en": "en/{EN_SLUG}/",\n'
        f'    "ar": {json.dumps("arabic/" + AR_SLUG + "/", ensure_ascii=False)}\n'
        '  }\n}'
    )
    if not text.rstrip().endswith('}'):
        raise SystemExit('i18n-map shape')
    text = text.rstrip()
    text = text[:text.rfind('}')].rstrip()
    if text.endswith(','):
        text = text[:-1]
    path.write_text(text + entry, encoding='utf-8')


def _patch_sitemap(cover_note: str = ''):
    path = SITE / 'sitemap.xml'
    text = path.read_text(encoding='utf-8')
    fa = f'{ORIGIN}/{quote(FA_SLUG)}/'
    en = f'{ORIGIN}/en/{EN_SLUG}/'
    ar = f'{ORIGIN}/arabic/{quote(AR_SLUG)}/'
    alt = (
        f'<xhtml:link rel="alternate" hreflang="fa-IR" href="{fa}"/>'
        f'<xhtml:link rel="alternate" hreflang="en" href="{en}"/>'
        f'<xhtml:link rel="alternate" hreflang="ar" href="{ar}"/>'
        f'<xhtml:link rel="alternate" hreflang="x-default" href="{fa}"/>'
    )
    block = (
        f'  <url><loc>{fa}</loc>{alt}</url>\n'
        f'  <url><loc>{en}</loc>{alt}</url>\n'
        f'  <url><loc>{ar}</loc>{alt}</url>\n'
    )
    if en in text:
        return
    path.write_text(text.replace('</urlset>', block + '</urlset>'), encoding='utf-8')


def write_ar_page(body: str, desc: str, read: str, image: str):
    shell = (SITE / 'arabic' / 'articles' / 'index.html').read_text(encoding='utf-8')
    url = f'{ORIGIN}/arabic/{quote(AR_SLUG)}/'
    # head
    shell = re.sub(r'<title>.*?</title>', f'<title>{html.escape(AR_TITLE)} | خزانات طبي آباديس</title>', shell, count=1, flags=re.S)
    shell = re.sub(
        r'<meta name="description" content="[^"]*">',
        f'<meta name="description" content="{html.escape(desc, quote=True)}">',
        shell,
        count=1,
    )
    shell = re.sub(
        r'<link rel="canonical" href="[^"]*">(?:\s*<link rel="alternate"[^>]*>)*',
        _hreflang_block(url),
        shell,
        count=1,
    )
    shell = re.sub(r'(property="og:title" content=")[^"]*', lambda m: m.group(1) + html.escape(AR_TITLE, quote=True), shell)
    shell = re.sub(r'(property="og:description" content=")[^"]*', lambda m: m.group(1) + html.escape(desc, quote=True), shell)
    shell = re.sub(r'(property="og:image" content=")[^"]*', lambda m: m.group(1) + image, shell)
    shell = re.sub(r'(name="twitter:title" content=")[^"]*', lambda m: m.group(1) + html.escape(AR_TITLE, quote=True), shell)
    shell = re.sub(r'(name="twitter:description" content=")[^"]*', lambda m: m.group(1) + html.escape(desc, quote=True), shell)
    shell = re.sub(r'(name="twitter:image" content=")[^"]*', lambda m: m.group(1) + image, shell)
    ld = f'<script type="application/ld+json" data-abadis-ld>{_jsonld("ar", AR_TITLE, desc, url, image.split("?")[0])}</script>'
    shell = re.sub(r'<script type="application/ld\+json" data-abadis-ld>.*?</script>', ld, shell, count=1, flags=re.S)
    shell = shell.replace('href="../../مقالات/"', f'href="../../{FA_SLUG}/"')
    shell = shell.replace('href="../../en/blog/"', f'href="../../en/{EN_SLUG}/"')
    shell = shell.replace('href="../../arabic/articles/" hreflang="ar"', f'href="../../arabic/{AR_SLUG}/" hreflang="ar"')
    main = (
        '<main id="main">\n'
        '<section class="page-hero"><div class="wrap">'
        f'<p class="crumbs"><a href="../../arabic/">الرئيسية</a> › <a href="../articles/">المقالات</a> › {html.escape(AR_TITLE)}</p>'
        f'<h1>{html.escape(AR_TITLE)}</h1>'
        f'<div class="meta"><span>مقالة</span><span>{AR_DATE}</span><span>مدة القراءة: {read}</span></div>'
        '</div></section>\n'
        '<section class="section"><div class="wrap">\n'
        '<article class="article prose post-v2">\n'
        + body + '\n</article>\n'
        + _share('ar', url, AR_TITLE, AR_DATE) + '\n'
        '</div></section>\n</main>'
    )
    shell = re.sub(r'<main id="main">.*?</main>', lambda m: main, shell, count=1, flags=re.S)
    out = SITE / 'arabic' / AR_SLUG / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(shell, encoding='utf-8')


def collect_links(page: str) -> list[tuple[str, str]]:
    links = []
    for m in re.finditer(r'<a href="([^"]+)"[^>]*>(.*?)</a>', page, re.S):
        href, text = m.group(1), re.sub(r'<[^>]+>', '', m.group(2))
        text = re.sub(r'\s+', ' ', text).strip()
        if href.startswith(('http://www.who', 'https://www.who', 'https://pubmed', 'https://accessgudid', 'https://www.conmed', 'https://qmi-europe', 'https://t.me', 'https://wa.me', 'https://www.linkedin')):
            continue
        if 'محصولات' in href or 'products/' in href or href.rstrip('/').endswith(('suction-tube', 'اتصالات', 'مخزن', 'کیسه-ساکشن', 'ساکشن-تیوب', 'الوصلات', 'خزانات', 'كيس-الشفط', 'أنبوب-الشفط')) or href in ('../', '../../en/', '../../arabic/', '../en/', './') or href.endswith('/') and href.count('/') <= 3:
            if any(bit in href for bit in ('محصولات', 'products', 'suction-tube', 'الوصلات', 'خزانات', 'كيس-الشفط', 'أنبوب-الشفط', 'درباره', 'about', 'من-نحن')) or href in ('../', '../../'):
                links.append((text, href))
    return links


def verify_targets():
    pages = {
        'fa': SITE / FA_SLUG / 'index.html',
        'en': SITE / 'en' / EN_SLUG / 'index.html',
        'ar': SITE / 'arabic' / AR_SLUG / 'index.html',
    }
    report = []
    for lang, path in pages.items():
        text = path.read_text(encoding='utf-8')
        base = path.parent
        for m in re.finditer(r'href="([^"]+)"', text):
            href = m.group(1).split('#', 1)[0].split('?', 1)[0]
            if not href or href.startswith(('http://', 'https://', 'mailto:', 'tel:')):
                continue
            if href.endswith(('.css', '.js', '.svg', '.webp', '.png', '.jpg', '.ico', '.woff2', '.mp4')):
                target = (base / href).resolve()
                if not target.is_file():
                    report.append(f'MISSING {lang} {href} -> {target}')
                continue
            target = (base / href).resolve()
            idx = target / 'index.html' if target.is_dir() or not target.suffix else target
            if target.is_dir():
                idx = target / 'index.html'
            elif not href.endswith('/') and target.suffix:
                idx = target
            else:
                idx = target / 'index.html' if not str(target).endswith('index.html') else target
            # directory links
            if href.endswith('/'):
                idx = (base / href / 'index.html').resolve()
            if not idx.is_file():
                report.append(f'MISSING {lang} {href} -> {idx}')
        for text_l, href in collect_links(text):
            report.append(f'LINK {lang}\t{text_l}\t{href}')
    return report


def main():
    fa_chunks, fa_imgs, fa_seo = parse_docx(FA_DOCX)
    en_chunks, en_imgs, en_seo = parse_docx(EN_DOCX)
    fa_src, en_src, ar_src, cover = build_images(fa_imgs, en_imgs)
    fa_alts = _alts_from_captions(fa_chunks, FA_TITLE)
    en_alts = _alts_from_captions(en_chunks, EN_TITLE)
    fa_body = chunks_to_html(fa_chunks, fa_src, fa_alts, 'fa')
    en_body = chunks_to_html(en_chunks, en_src, en_alts, 'en')
    fa_mins = _read_mins(fa_body, 180)
    en_mins = _read_mins(en_body, 200)
    fa_read = f'{_fa_num(fa_mins)} دقیقه'
    en_read = f'{en_mins} min read'
    fa_desc, en_desc, fa_kw, en_kw, fa_alt, en_alt = write_fa_en_pages(
        fa_body, en_body, fa_seo, en_seo, ORIGIN + '/' + cover['src'], fa_read, en_read,
    )
    cover_rel = cover['src']

    ar_table = json.loads(AR_JSON.read_text(encoding='utf-8'))
    ar_chunks = translate_chunks(en_chunks, ar_table)
    ar_alts = _alts_from_captions(ar_chunks, AR_TITLE)
    ar_body = chunks_to_html(ar_chunks, ar_src, ar_alts, 'ar')
    ar_mins = _read_mins(ar_body, 180)
    ar_read = f'{_ar_num(ar_mins)} دقائق'
    ar_desc = ar_table.get('__desc__') or AR_TITLE
    write_ar_page(ar_body, ar_desc, ar_read, ORIGIN + '/' + cover_rel + '?v=20261214')

    # data records
    fa_post = {
        'url': f'{ORIGIN}/{FA_SLUG}/',
        'path': f'/{FA_SLUG}/',
        'id': FA_ID,
        'snapshot': 'slug-html',
        'title': FA_TITLE,
        'desc': fa_desc,
        'image': ORIGIN + '/' + cover_rel,
        'date': DATE,
        'modified': DATE,
        'author': '',
        'mode': 'slug-html',
        'categories': ['Blog'],
        'tags': [],
        'blocks': [{'t': 'html', 'html': _abs_html(fa_body, 'fa')}],
    }
    posts_path = DATA / 'posts.json'
    posts_txt = posts_path.read_text(encoding='utf-8')
    if FA_ID not in posts_txt:
        _insert_json_array(posts_path, fa_post)
    en_post = {
        'id': EN_ID,
        'date': DATE,
        'date_gmt': DATE,
        'slug': EN_SLUG,
        'status': 'publish',
        'type': 'post',
        'link': f'{ORIGIN}/en/{EN_SLUG}/',
        'title': {'rendered': EN_TITLE},
        'content': {'rendered': _abs_html(en_body, 'en')},
        'excerpt': {'rendered': f'<p>{html.escape(en_desc)}</p>'},
        'categories': [6],
        'tags': [],
        'yoast_head_json': {
            'title': en_seo.get('SEO title', EN_TITLE) + ' | Abadis Med',
            'description': en_desc,
            'keywords': en_kw,
        },
    }
    en_path = DATA / 'en_posts.json'
    if f'"slug": "{EN_SLUG}"' not in en_path.read_text(encoding='utf-8'):
        _insert_json_array(en_path, en_post)
    extra = {
        'slug': EN_SLUG,
        'html': _card('en', f'../{EN_SLUG}/', cover_rel, EN_TITLE, en_desc, en_read, EN_DATE),
        'pair': [[
            'infection_safety', 'medical_equipment', 'abadis_products'
        ], '1405', 'educational', ['clinical_staff', 'infection_specialists', 'biomed_specialists']],
    }
    extras_path = DATA / 'en_article_extras.json'
    if EN_SLUG not in extras_path.read_text(encoding='utf-8'):
        _insert_json_array(extras_path, extra)
    manifest = DATA / 'slug_articles.manifest.json'
    if FA_ID not in manifest.read_text(encoding='utf-8'):
        _insert_manifest({
            'id': FA_ID,
            'site_dir': FA_SLUG,
            'date': DATE,
            'cats': ['infection_safety', 'medical_equipment', 'abadis_products'],
            'ctype': 'educational',
        })
    _patch_known_cats(f'{ORIGIN}/{FA_SLUG}/')
    _patch_overrides()
    _patch_i18n()
    _patch_sitemap()

    _bump_listing(SITE / 'مقالات' / 'index.html', 'fa', f'../{FA_SLUG}/', cover_rel, FA_TITLE, fa_desc, f'{fa_read} مطالعه', FA_DATE, f'{fa_read} مطالعه')
    _bump_listing(SITE / 'en' / 'blog' / 'index.html', 'en', f'../{EN_SLUG}/', cover_rel, EN_TITLE, en_desc, en_read, EN_DATE, en_read)
    _bump_listing(SITE / 'en' / 'articles' / 'index.html', 'en', f'../{EN_SLUG}/', cover_rel, EN_TITLE, en_desc, en_read, EN_DATE, en_read)
    _bump_listing(SITE / 'arabic' / 'articles' / 'index.html', 'ar', f'../{AR_SLUG}/', cover_rel, AR_TITLE, ar_desc, ar_read, AR_DATE, ar_read)

    home = SITE / 'index.html'
    home_txt = home.read_text(encoding='utf-8')
    marker = 'aria-label="مقالات"><div class="h-track">'
    if FA_SLUG not in home_txt:
        if marker not in home_txt:
            raise SystemExit('home articles rail missing')
        home_txt = home_txt.replace(marker, marker + _home_card(cover_rel, FA_TITLE, fa_desc), 1)
        home.write_text(home_txt, encoding='utf-8')

    print('FA', FA_SLUG, 'read', fa_read)
    print('EN', EN_SLUG, 'read', en_read)
    print('AR', AR_SLUG, 'read', ar_read)
    print('cover', cover_rel, cover['w'], cover['h'])
    problems = [line for line in verify_targets() if line.startswith('MISSING')]
    links = [line for line in verify_targets() if line.startswith('LINK')]
    print('internal links', len(links))
    for line in links:
        print(line)
    if problems:
        print('TARGET PROBLEMS')
        for line in problems:
            print(line)
        raise SystemExit(1)


if __name__ == '__main__':
    main()
