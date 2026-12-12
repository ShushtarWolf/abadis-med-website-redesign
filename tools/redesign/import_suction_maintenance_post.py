#!/usr/bin/env python3
"""Import suction maintenance bilingual article (FA+EN) from Word + store WebPs.

Usage:
  python3 tools/redesign/import_suction_maintenance_post.py \\
    /path/to/source.docx --assets-dir /path/to/webps/

Then:
  python3 tools/redesign/build.py posts
  python3 tools/redesign/build.py en
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import shutil
import sys
import unicodedata
import zipfile
from datetime import datetime, timezone
from html import escape
from pathlib import Path
from xml.etree import ElementTree as ET

DATA = Path(__file__).resolve().parent / 'data'
sys.path.insert(0, str(Path(__file__).resolve().parent))
import lib  # noqa: E402

try:
    from PIL import Image
except ImportError:
    Image = None

W_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
R_NS = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'

FA_TITLE = (
    'راهنمای جامع نگهداری و ضدعفونی دستگاه ساکشن بیمارستانی؛ '
    'نقش کیسه ساکشن در افزایش طول عمر تجهیزات پزشکی'
)
EN_TITLE = (
    'A Comprehensive Guide to Hospital Suction Device Maintenance and Disinfection: '
    'The Role of Disposable Suction Liners in Extending Equipment Service Life'
)
EN_SPLIT = 'ABADIS MED | English edition'
FA_POST_ID = '20095'
EN_POST_ID = '20096'
EN_SLUG = 'suction-machine-maintenance-disinfection'
# Cover / OG: bilingual WHO–CDC infographic in the docx asset bundle (not image1).
COVER_FA_ASSET = 'image4'
COVER_EN_ASSET = 'image5'
FA_SLUG_PATH = (
    '/ضدعفونی-و-نگهداری-دستگاه-ساکشن-بیمارستانی-'
    'راهکارهای-افزایش-طول-عمر-دستگاه/'
)
IMG_PREFIX = 'suction-maintenance-2026'

SEO_LABELS = (
    ('seo title', 'title'),
    ('seo_title', 'title'),
    ('عنوان سئو', 'title'),
    ('keywords', 'keywords'),
    ('کلمات کلیدی', 'keywords'),
    ('meta description', 'description'),
    ('توضیحات متا', 'description'),
    ('شرح متا', 'description'),
    ('متا دیسکریپشن', 'description'),
)

SECTION_HEAD = re.compile(r'^[۰-۹0-9]+\.\s')
CAPTION_HINT = re.compile(
    r'^(تصویر آموزشی|conceptual illustration|conceptual\b|شکل\s*[۰-۹0-9]|figure\s*[0-9])',
    re.I,
)


def _tag(local: str) -> str:
    return f'{{{W_NS}}}{local}'


def _text_in(el) -> str:
    parts = []
    for node in el.iter(_tag('t')):
        if node.text:
            parts.append(node.text)
        if node.tail:
            parts.append(node.tail)
    return ''.join(parts)


def _p_style(p) -> int:
    ppr = p.find(_tag('pPr'))
    if ppr is None:
        return 0
    st = ppr.find(_tag('pStyle'))
    if st is None:
        return 0
    val = st.get(f'{{{W_NS}}}val') or ''
    m = re.match(r'Heading(\d+)', val, re.I)
    if m:
        return int(m.group(1))
    if 'heading' in val.lower():
        return 2
    return 0


def _is_bold(p) -> bool:
    for r in p.findall(_tag('r')):
        rpr = r.find(_tag('rPr'))
        if rpr is not None and rpr.find(_tag('b')) is not None:
            return True
    return False


def _load_rels(zf: zipfile.ZipFile) -> dict[str, str]:
    root = ET.fromstring(zf.read('word/_rels/document.xml.rels'))
    rels = {}
    for rel in root:
        rid = rel.attrib.get('Id')
        target = rel.attrib.get('Target')
        if rid and target:
            rels[rid] = target if target.startswith('word/') else f'word/{target}'
    return rels


def _embeds_in(p) -> list[str]:
    out = []
    for blip in p.iter('{http://schemas.openxmlformats.org/drawingml/2006/main}blip'):
        rid = blip.get(f'{{{R_NS}}}embed')
        if rid:
            out.append(rid)
    return out


def _table_html(tbl) -> str:
    rows = []
    for tr in tbl.findall(_tag('tr')):
        cells = [_text_in(tc).strip() for tc in tr.findall(_tag('tc'))]
        if any(cells):
            rows.append(cells)
    if not rows:
        return ''
    head, *body = rows
    th = ''.join(f'<th>{escape(c)}</th>' for c in head)
    tb = ''.join('<tr>' + ''.join(f'<td>{escape(c)}</td>' for c in r) + '</tr>' for r in body)
    return f'<div class="table-wrap"><table><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>'


def _parse_docx(path: Path) -> tuple[list[dict], list[dict]]:
    fa_chunks: list[dict] = []
    en_chunks: list[dict] = []
    mode = 'fa'
    with zipfile.ZipFile(path) as zf:
        rels = _load_rels(zf)
        root = ET.fromstring(zf.read('word/document.xml'))
        body = root.find(_tag('body'))
        if body is None:
            raise SystemExit('document.xml has no body')

        def flush_para(text: str, level: int, bold: bool, imgs: list[str]):
            text = re.sub(r'\s+', ' ', text).strip()
            if not text and not imgs:
                return
            target = en_chunks if mode == 'en' else fa_chunks
            for rid in imgs:
                rel = rels.get(rid)
                if not rel:
                    continue
                name = Path(rel).name
                target.append({'kind': 'img', 'file': name, 'alt': '', 'cap': ''})
            if not text:
                return
            if mode == 'en' and text == EN_SPLIT:
                return
            if text.lstrip().startswith('•'):
                target.append({'kind': 'p', 'text': text})
                return
            if re.match(r'^h[1-4]\s', text, re.I) or (bold and len(text) < 120 and level == 0):
                lvl = level or (1 if mode == 'fa' and len(target) < 2 else 2)
                target.append({'kind': 'h', 'level': min(max(lvl, 1), 4), 'text': text})
            else:
                target.append({'kind': 'p', 'text': text})

        for child in body:
            tag = child.tag
            if tag == _tag('p'):
                para_text = _text_in(child).strip()
                if mode == 'fa' and para_text.startswith(EN_SPLIT):
                    mode = 'en'
                    flush_para(para_text, 0, False, [])
                    continue
                imgs = _embeds_in(child)
                lvl = _p_style(child)
                if para_text or imgs:
                    flush_para(para_text, lvl, _is_bold(child), imgs)
            elif tag == _tag('tbl'):
                html = _table_html(child)
                if html:
                    (en_chunks if mode == 'en' else fa_chunks).append({'kind': 'html', 'html': html})

    return fa_chunks, en_chunks


SEO_SECTION_HEAD = re.compile(r'^(کلمات کلیدی و مشخصات سئو|seo metadata)\s*$', re.I)


def _strip_seo_tail(chunks: list[dict]) -> dict[str, str]:
    seo: dict[str, str] = {}
    cut = len(chunks)
    for i, c in enumerate(chunks):
        if c['kind'] in ('p', 'h') and SEO_SECTION_HEAD.match(c['text'].strip()):
            cut = i
            break
    for i in range(cut - 1, -1, -1):
        c = chunks[i]
        if c['kind'] not in ('p', 'h'):
            continue
        line = c['text'].strip()
        low = line.lower()
        for label, key in SEO_LABELS:
            if low.startswith(label):
                seo[key] = line.split(':', 1)[-1].strip() if ':' in line else line[len(label):].strip()
                break
        if low.startswith('slug:'):
            cut = min(cut, i)
    del chunks[cut:]
    return seo


def _register_webp(webp_path: Path, role: str) -> tuple[str, str]:
    if not Image:
        raise SystemExit('Pillow required for webp registration')
    key_path = f'/wp-content/uploads/2026/12/{IMG_PREFIX}-{role}.png'
    public = f'https://abadis-med.com{key_path}'
    raw_name = hashlib.sha1(key_path.encode()).hexdigest()[:16] + '.webp'
    lib.RAW.mkdir(parents=True, exist_ok=True)
    shutil.copy2(webp_path, lib.RAW / raw_name)
    stem = hashlib.sha1(lib._key(public).encode()).hexdigest()[:12]
    lib.OUT_IMG.mkdir(parents=True, exist_ok=True)
    with Image.open(webp_path) as im:
        for maxw in (1200, 640):
            w, h = im.size
            nw, nh = ((maxw, round(h * maxw / w)) if w > maxw else (w, h))
            im2 = im.convert('RGB') if im.mode not in ('RGB', 'RGBA') else im
            if im2.mode == 'RGBA':
                bg = Image.new('RGB', im2.size, (255, 255, 255))
                bg.paste(im2, mask=im2.split()[3])
                im2 = bg
            if (nw, nh) != im2.size:
                im2 = im2.resize((nw, nh), Image.LANCZOS)
            im2.save(lib.OUT_IMG / f'{stem}-{maxw}.webp', 'WEBP', quality=78, method=5)
    m = json.loads((DATA / 'imgmap.json').read_text(encoding='utf-8'))
    m[public] = {'ok': True, 'file': raw_name, 'bytes': webp_path.stat().st_size, 'via': 'maintenance-docx-webp'}
    (DATA / 'imgmap.json').write_text(json.dumps(m, ensure_ascii=False, indent=2), encoding='utf-8')
    lib._IMG_BY_PATH.clear()
    for k, v in m.items():
        if v.get('ok') and v.get('file'):
            lib._IMG_BY_PATH[lib._key(k)] = v['file']
    lib._done.clear()
    hit = lib.img(public, 1200)
    local = hit['src'] if hit else f'assets/img/c/{stem}-1200.webp'
    return public, local


def _assign_src_from_registry(chunks: list[dict], registry: dict[str, str], default_alt: str):
    for c in chunks:
        if c['kind'] != 'img':
            continue
        base = c.get('file', '')
        num = re.search(r'image(\d+)', base, re.I)
        key = f'image{num.group(1)}' if num else base
        src = registry.get(key) or registry.get(base)
        if src:
            c['src'] = src if src.startswith('assets/') else src
            if not c.get('alt'):
                c['alt'] = default_alt


SCHEMATIC_HEAD = re.compile(r'^(شکل\s*[۰-۹0-9]|figure\s*[0-9])', re.I)


def _merge_schematic_captions(chunks: list[dict]):
    """Move standalone «شکل N» / «Figure N» headings onto the adjacent schematic image."""
    i = 0
    while i < len(chunks):
        c = chunks[i]
        if c['kind'] == 'h' and SCHEMATIC_HEAD.match(c['text'].strip()):
            cap = c['text'].strip()
            if i + 1 < len(chunks) and chunks[i + 1]['kind'] == 'img' and not chunks[i + 1].get('cap'):
                chunks[i + 1]['cap'] = cap
                del chunks[i]
                continue
            if i > 0 and chunks[i - 1]['kind'] == 'img' and not chunks[i - 1].get('cap'):
                chunks[i - 1]['cap'] = cap
                del chunks[i]
                continue
        if (
            c['kind'] == 'img'
            and not c.get('cap')
            and i + 1 < len(chunks)
            and chunks[i + 1]['kind'] == 'h'
            and SCHEMATIC_HEAD.match(chunks[i + 1]['text'].strip())
        ):
            c['cap'] = chunks[i + 1]['text'].strip()
            del chunks[i + 1]
            continue
        i += 1


def _attach_following_captions(chunks: list[dict]):
    i = 0
    while i < len(chunks):
        c = chunks[i]
        if c['kind'] == 'img' and i + 1 < len(chunks) and chunks[i + 1]['kind'] == 'p':
            nxt = chunks[i + 1]['text'].strip()
            if SECTION_HEAD.match(nxt):
                i += 1
                continue
            if CAPTION_HINT.search(nxt) or (
                len(nxt) < 220 and not SECTION_HEAD.match(nxt) and 'منابع' not in nxt
            ):
                c['cap'] = nxt
                if not c.get('alt'):
                    c['alt'] = re.sub(r'\s+', ' ', nxt)[:180]
                del chunks[i + 1]
                continue
        i += 1


def _chunks_to_html(chunks: list[dict], *, lang: str) -> str:
    bits = []
    for c in chunks:
        if c['kind'] == 'h':
            lvl = c['level']
            if lvl == 1:
                continue
            bits.append(f'<h{lvl}>{escape(c["text"])}</h{lvl}>')
        elif c['kind'] == 'p':
            bits.append(f'<p>{escape(c["text"])}</p>')
        elif c['kind'] == 'html':
            bits.append(c['html'])
        elif c['kind'] == 'img' and c.get('src'):
            # Keep wp-content URLs in posts.json so rewrite_html(best_img) can resolve derivatives.
            src = c['src']
            cap = c.get('cap') or ''
            figcap = f'<figcaption>{_caption_html(cap, lang)}</figcaption>' if cap else ''
            bits.append(
                f'<figure><img src="{escape(src)}" alt="{escape(c.get("alt", ""))}" '
                f'loading="lazy" decoding="async">{figcap}</figure>'
            )
    html = '\n'.join(bits)
    return _linkify(html, lang)


def _caption_html(text: str, lang: str) -> str:
    t = escape(text)
    if lang == 'fa':
        t = re.sub(
            r'\bWHO\b',
            '<a href="https://www.who.int" rel="noopener" target="_blank">WHO</a>',
            t,
        )
        t = re.sub(
            r'\bCDC\b',
            '<a href="https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html" '
            r'rel="noopener" target="_blank">CDC</a>',
            t,
        )
    else:
        t = re.sub(
            r'WHO',
            '<a href="https://www.who.int" rel="noopener" target="_blank">WHO</a>',
            t,
            count=1,
        )
        t = re.sub(
            r'CDC',
            '<a href="https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html" '
            r'rel="noopener" target="_blank">CDC</a>',
            t,
            count=1,
        )
    return t


def _linkify_outside_tags(html: str, transform) -> str:
    out = []
    in_anchor = 0
    for part in re.split(r'(<[^>]+>)', html):
        if part.startswith('<'):
            if re.match(r'<a\b', part, re.I):
                in_anchor += 1
            elif re.match(r'</a\b', part, re.I):
                in_anchor = max(0, in_anchor - 1)
            out.append(part)
        elif in_anchor:
            out.append(part)
        else:
            out.append(transform(part))
    return ''.join(out)


def _linkify(html: str, lang: str) -> str:
    if lang == 'fa':
        pages = {
            'کیسه ساکشن یکبارمصرف': 'https://abadis-med.com/محصولات/کیسه-ساکشن/',
            'کیسه ساکشن یکبار مصرف': 'https://abadis-med.com/محصولات/کیسه-ساکشن/',
            'شرکت دانش‌بنیان مخازن طبی آبادیس': 'https://abadis-med.com/',
            'نگهدارنده ساکشن': 'https://abadis-med.com/محصولات/نگهدارنده/',
            'فیلتر ساکشن': 'https://abadis-med.com/محصولات/فیلترها/',
            'فیلترهای ساکشن': 'https://abadis-med.com/محصولات/فیلترها/',
            'فیلتر': 'https://abadis-med.com/محصولات/فیلترها/',
            'کیسه ساکشن': 'https://abadis-med.com/محصولات/کیسه-ساکشن/',
            'مخزن': 'https://abadis-med.com/محصولات/مخزن/',
        }
        products = [
            (r'فیلتر(?:\s+هیدروفوبیک)?\s+آنتی\s*باکتریال', 'https://abadis-med.com/محصولات/فیلترها/#antibacterial'),
            (r'فیلتر(?:های)?\s+متخلخل\s+قطع[- ]?کننده\s+جریان', 'https://abadis-med.com/محصولات/فیلترها/#flow-stop'),
        ]
    else:
        pages = {
            'disposable suction liner': 'https://www.abadis-med.com/en/products/suction-bag/',
            'disposable suction liners': 'https://www.abadis-med.com/en/products/suction-bag/',
            'suction liner': 'https://www.abadis-med.com/en/products/suction-bag/',
            'suction liners': 'https://www.abadis-med.com/en/products/suction-bag/',
            'suction bag': 'https://www.abadis-med.com/en/products/suction-bag/',
            'Abadis Med': 'https://www.abadis-med.com/en/',
            'hospital suction canister holder': 'https://www.abadis-med.com/en/products/base-and-holder/',
            'canister holder': 'https://www.abadis-med.com/en/products/base-and-holder/',
            'suction filter': 'https://www.abadis-med.com/en/products/filters/',
            'filters': 'https://www.abadis-med.com/en/products/filters/',
            'canister': 'https://www.abadis-med.com/en/products/canisters/',
        }
        products = [
            (r'hydrophobic antibacterial filter', 'https://www.abadis-med.com/en/products/filters/#antibacterial'),
            (r'porous flow[- ]?stop filter', 'https://www.abadis-med.com/en/products/filters/#flow-stop'),
        ]

    def link_phrase(text: str, phrase: str, url: str) -> str:
        pat = re.compile(re.escape(phrase)) if lang == 'fa' else re.compile(
            r'(?<![\w-])' + re.escape(phrase) + r'(?![\w-])', re.I
        )

        def repl(m):
            return f'<a href="{escape(url, quote=True)}">{m.group(0)}</a>'

        return pat.sub(repl, text, count=1)

    sections = re.split(r'(?=<h2)', html)
    out = []
    for sec in sections:
        for pat, url in products:
            sec = _linkify_outside_tags(
                sec,
                lambda t, p=pat, u=url: re.sub(
                    p,
                    lambda m, u=u: f'<a href="{escape(u, quote=True)}">{m.group(0)}</a>',
                    t,
                    count=1,
                    flags=re.I,
                ),
            )
        for phrase, url in pages.items():
            sec = _linkify_outside_tags(sec, lambda t, ph=phrase, u=url: link_phrase(t, ph, u))
        for dom in (r'(https://(?:www\.)?who\.int[^"<]+)', r'(https://(?:www\.)?cdc\.gov[^"<]+)'):
            sec = _linkify_outside_tags(
                sec,
                lambda t, d=dom: re.sub(
                    d,
                    lambda m: f'<a href="{m.group(1)}" target="_blank" rel="noopener">{m.group(1)}</a>',
                    t,
                ),
            )
        out.append(sec)
    return ''.join(out)


def _build_fa_post(html: str, seo: dict[str, str], hero_public: str | None) -> dict:
    now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S+00:00')
    slug = FA_SLUG_PATH
    return {
        'url': f'https://abadis-med.com{slug.rstrip("/")}/',
        'path': slug,
        'id': FA_POST_ID,
        'snapshot': 'docx-import',
        'title': FA_TITLE,
        'desc': seo.get('description') or FA_TITLE,
        'image': hero_public,
        'date': now,
        'modified': now,
        'author': '',
        'mode': 'manual',
        'seo': {
            'title': seo.get('title') or 'نگهداری و ضدعفونی دستگاه ساکشن؛ راهکارهای افزایش طول عمر',
            'description': seo.get('description') or FA_TITLE,
            'keywords': seo.get('keywords', ''),
        },
        'blocks': [{'t': 'html', 'html': html}],
    }


def _build_en_post(html: str, seo: dict[str, str], cover_public: str | None = None) -> dict:
    now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S+00:00')
    brand = '| Abadis Med'
    yo_title = seo.get('title') or 'Suction Device Maintenance and Disinfection: Extending Equipment Service Life'
    if brand.lower() not in yo_title.lower():
        yo_title = f'{yo_title} {brand}'
    desc = (
        seo.get('description')
        or 'Explore WHO and CDC infection prevention principles, suction canister cleaning and '
        'the role of disposable suction liners in equipment protection.'
    )
    return {
        'id': int(EN_POST_ID),
        'date': now,
        'date_gmt': now,
        'slug': EN_SLUG,
        'status': 'publish',
        'type': 'post',
        'link': f'https://www.abadis-med.com/en/{EN_SLUG}/',
        'title': {'rendered': EN_TITLE},
        'content': {'rendered': html},
        'excerpt': {'rendered': f'<p>{escape(desc)}</p>'},
        'categories': [6],
        'tags': [],
        'yoast_head_json': {
            'title': yo_title,
            'description': desc,
            'keywords': seo.get('keywords', ''),
            **(
                {'og_image': [{'url': cover_public}]}
                if cover_public
                else {}
            ),
        },
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('docx', type=Path)
    ap.add_argument('--assets-dir', type=Path, required=True, help='Directory with image1.webp … image9.webp')
    ap.add_argument('--dry-run', action='store_true')
    args = ap.parse_args()
    if not args.docx.is_file():
        raise SystemExit(f'Missing docx: {args.docx}')
    if not args.assets_dir.is_dir():
        raise SystemExit(f'Missing assets dir: {args.assets_dir}')

    fa_chunks, en_chunks = _parse_docx(args.docx)
    while fa_chunks and fa_chunks[0]['kind'] == 'p' and 'نسخه فارسی' in fa_chunks[0]['text']:
        fa_chunks.pop(0)
    if fa_chunks and fa_chunks[0]['kind'] == 'p' and fa_chunks[0]['text'].startswith(FA_TITLE[:40]):
        fa_chunks.pop(0)
    while en_chunks and en_chunks[0]['kind'] == 'p' and en_chunks[0]['text'].startswith(EN_TITLE[:40]):
        en_chunks.pop(0)
    fa_seo = _strip_seo_tail(fa_chunks)
    en_seo = _strip_seo_tail(en_chunks)

    registry: dict[str, str] = {}
    hero_public = None
    cover_en_public = None
    for n in range(1, 10):
        webp = args.assets_dir / f'image{n}.webp'
        if not webp.is_file():
            print('warn: missing', webp.name)
            continue
        public, local = _register_webp(webp, f'image{n}')
        registry[f'image{n}'] = public
        print('registered', webp.name, '→', local)
    hero_public = registry.get(COVER_FA_ASSET)
    cover_en_public = registry.get(COVER_EN_ASSET)
    if not hero_public:
        raise SystemExit(f'Missing cover asset {COVER_FA_ASSET} in {args.assets_dir}')

    _assign_src_from_registry(fa_chunks, registry, FA_TITLE)
    _assign_src_from_registry(en_chunks, registry, EN_TITLE)
    _attach_following_captions(fa_chunks)
    _attach_following_captions(en_chunks)
    _merge_schematic_captions(fa_chunks)
    _merge_schematic_captions(en_chunks)

    fa_html = _chunks_to_html(fa_chunks, lang='fa')
    en_html = _chunks_to_html(en_chunks, lang='en')
    fa_post = _build_fa_post(fa_html, fa_seo, hero_public)
    en_post = _build_en_post(en_html, en_seo, cover_en_public)

    if args.dry_run:
        print('FA seo', fa_seo)
        print('EN seo', en_seo)
        print('FA bytes', len(fa_html), 'EN bytes', len(en_html))
        return

    posts = json.loads((DATA / 'posts.json').read_text(encoding='utf-8'))
    posts = [p for p in posts if str(p.get('id')) != FA_POST_ID]
    posts.insert(0, fa_post)
    (DATA / 'posts.json').write_text(json.dumps(posts, ensure_ascii=False, indent=2), encoding='utf-8')

    en_posts = json.loads((DATA / 'en_posts.json').read_text(encoding='utf-8'))
    en_posts = [p for p in en_posts if str(p.get('id')) != str(EN_POST_ID)]
    en_posts.insert(0, en_post)
    (DATA / 'en_posts.json').write_text(json.dumps(en_posts, ensure_ascii=False, indent=2), encoding='utf-8')

    kc = json.loads((DATA / 'known_cats.json').read_text(encoding='utf-8'))
    kc[fa_post['url'].rstrip('/')] = 'blog'
    (DATA / 'known_cats.json').write_text(json.dumps(kc, ensure_ascii=False, indent=2), encoding='utf-8')

    print('Wrote posts', FA_POST_ID, EN_POST_ID)


if __name__ == '__main__':
    main()