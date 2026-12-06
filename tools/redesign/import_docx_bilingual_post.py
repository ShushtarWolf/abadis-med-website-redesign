#!/usr/bin/env python3
"""Import a bilingual FA+EN blog article from a Word .docx into posts.json + en_posts.json.

The docx is expected to contain the Persian article first, then the English article
starting at a heading that matches EN_SPLIT. SEO title / keywords / meta description
blocks at the end of each language section are lifted into page <head> (not body).

Images (typical layout): image1 + image3 → FA hero + inline; image2 + image4 → EN.
Registered in imgmap.json so build.py can emit WebP under site/assets/img/c/.

Usage:
  python3 tools/redesign/import_docx_bilingual_post.py path/to/article.docx [--dry-run]
  python3 tools/redesign/build.py posts
  python3 tools/redesign/build.py en   # EN post pages + indexes

Requires: Pillow (already used by lib.img).
"""
from __future__ import annotations

import argparse, hashlib, json, re, shutil, sys, unicodedata, zipfile
from datetime import datetime, timezone
from html import escape
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
DATA = Path(__file__).resolve().parent / 'data'
sys.path.insert(0, str(Path(__file__).resolve().parent))
import lib  # noqa: E402

W_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
R_NS = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
NS = {'w': W_NS, 'r': R_NS}

# Owner titles (H1); body still comes from the docx.
FA_TITLE = 'افت فشار دستگاه ساکشن؛ دلایل کاهش قدرت مکش و راهکارهای رفع آن با انتخاب فیلتر مناسب'
EN_TITLE = 'Suction Pressure Drop: Causes, Troubleshooting, and the Role of Proper Filter Selection'
EN_SPLIT = 'Suction Pressure Drop: Causes of Reduced Suction'
FA_POST_ID = '19794'
EN_POST_ID = '19901'
EN_SLUG = 'suction-pressure-drop-causes-troubleshooting-and-the-role-of-proper-filter-selection'
IMG_PREFIX = 'suction-pressure-drop-2026'

SEO_LABELS = (
    ('seo title', 'title'),
    ('seo_title', 'title'),
    ('عنوان سئو', 'title'),
    ('keywords', 'keywords'),
    ('کلمات کلیدی', 'keywords'),
    ('meta description', 'description'),
    ('توضیحات متا', 'description'),
    ('شرح متا', 'description'),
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
    rel_path = 'word/_rels/document.xml.rels'
    rels = {}
    root = ET.fromstring(zf.read(rel_path))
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


def _slugify_en(title: str) -> str:
    t = unicodedata.normalize('NFKD', title).encode('ascii', 'ignore').decode()
    t = re.sub(r'[^A-Za-z0-9]+', '-', t).strip('-').lower()
    return t[:90].strip('-') or EN_SLUG


def _parse_docx(path: Path) -> tuple[list[dict], list[dict], dict[str, Path]]:
    """Return (fa_blocks, en_blocks, media_paths keyed by image basename)."""
    media: dict[str, Path] = {}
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
                tmp = Path('/tmp') / f'abadis-docx-{name}'
                tmp.write_bytes(zf.read(rel))
                media[name] = tmp
                target.append({'kind': 'img', 'file': name, 'alt': ''})
            if not text:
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
                imgs = _embeds_in(child)
                lvl = _p_style(child)
                if para_text or imgs:
                    flush_para(para_text, lvl, _is_bold(child), imgs)
            elif tag == _tag('tbl'):
                html = _table_html(child)
                if html:
                    (en_chunks if mode == 'en' else fa_chunks).append({'kind': 'html', 'html': html})

    return fa_chunks, en_chunks, media


def _strip_seo_tail(chunks: list[dict]) -> dict[str, str]:
    """Remove SEO boilerplate from chunk tail; return seo dict."""
    seo: dict[str, str] = {}
    cut = len(chunks)
    for i in range(len(chunks) - 1, -1, -1):
        c = chunks[i]
        if c['kind'] not in ('p', 'h'):
            continue
        line = c['text'].strip()
        low = line.lower()
        matched = False
        for label, key in SEO_LABELS:
            if low.startswith(label):
                seo[key] = line.split(':', 1)[-1].strip() if ':' in line else line[len(label):].strip()
                cut = i
                matched = True
                break
        if low.startswith('منابع') or low == 'references' or low.startswith('reference'):
            cut = min(cut, i)
        if not matched and i < cut and 'منابع' not in low and 'reference' not in low:
            break
    del chunks[cut:]
    return seo


def _register_image(local_png: Path, role: str) -> tuple[str, str]:
    """Write raw + imgmap entry; return (public_url, local_web_path for debug)."""
    key_path = f'/wp-content/uploads/2026/12/{IMG_PREFIX}-{role}.png'
    public = f'https://abadis-med.com{key_path}'
    raw_name = hashlib.sha1(key_path.encode()).hexdigest()[:16] + '.png'
    lib.RAW.mkdir(parents=True, exist_ok=True)
    shutil.copy2(local_png, lib.RAW / raw_name)
    m = json.loads((DATA / 'imgmap.json').read_text(encoding='utf-8'))
    m[public] = {'ok': True, 'file': raw_name, 'bytes': local_png.stat().st_size, 'via': 'docx-import'}
    (DATA / 'imgmap.json').write_text(json.dumps(m, ensure_ascii=False, indent=2), encoding='utf-8')
    lib._IMG_BY_PATH.clear()
    for k, v in m.items():
        if v.get('ok'):
            lib._IMG_BY_PATH[lib._key(k)] = v['file']
    lib._done.clear()
    lib.img(public, 1200)
    lib.img(public, 640)
    return public, raw_name


def _assign_image_alts(chunks: list[dict], hero_url: str | None, inline_url: str | None, hero_alt: str, inline_alt: str):
    seen_hero = False
    for c in chunks:
        if c['kind'] != 'img':
            continue
        url = hero_url if not seen_hero else inline_url
        alt = hero_alt if not seen_hero else inline_alt
        seen_hero = True
        c['src'] = url
        c['alt'] = alt


def _chunks_to_html(chunks: list[dict], *, lang: str) -> str:
    bits = []
    for c in chunks:
        if c['kind'] == 'h':
            lvl = c['level']
            if lvl == 1:
                continue  # page hero already shows H1
            bits.append(f'<h{lvl}>{escape(c["text"])}</h{lvl}>')
        elif c['kind'] == 'p':
            bits.append(f'<p>{escape(c["text"])}</p>')
        elif c['kind'] == 'html':
            bits.append(c['html'])
        elif c['kind'] == 'img' and c.get('src'):
            bits.append(f'<figure><img src="{escape(c["src"])}" alt="{escape(c.get("alt",""))}" loading="lazy" decoding="async"></figure>')
    html = '\n'.join(bits)
    return _linkify(html, lang)


def _linkify_outside_tags(html: str, transform) -> str:
    """Run transform on plain text only (skip tag markup and link inner text)."""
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
    """First match per h2-section for generic terms; named products → filter anchors."""
    if lang == 'fa':
        pages = {
            'کیسه ساکشن یکبار مصرف': 'https://abadis-med.com/محصولات/کیسه-ساکشن/',
            'شرکت دانش‌بنیان مخازن طبی آبادیس': 'https://abadis-med.com/',
            'فیلترها': 'https://abadis-med.com/محصولات/فیلترها/',
            'فیلتر': 'https://abadis-med.com/محصولات/فیلترها/',
            'کیسه ساکشن': 'https://abadis-med.com/محصولات/کیسه-ساکشن/',
            'مخزن': 'https://abadis-med.com/محصولات/مخزن/',
            'مخازن طبی آبادیس': 'https://abadis-med.com/',
            'شرکت مخازن طبی آبادیس': 'https://abadis-med.com/',
        }
        products = [
            (r'فیلتر(?:\s+آنتی\s*باکتریال|\s+هیدروفوبیک)[^.<]{0,40}', 'https://abadis-med.com/محصولات/فیلترها/#antibacterial'),
            (r'فیلتر\s+قطع\s*کننده\s*جریان', 'https://abadis-med.com/محصولات/فیلترها/#flow-stop'),
            (r'فیلتر\s+مکانیکی', 'https://abadis-med.com/محصولات/فیلترها/'),
            (r'کیسه(?:\s+ساکشن)?\s+۲\s*لیتری|۲\s*لیتری', 'https://abadis-med.com/محصولات/کیسه-ساکشن/'),
        ]
    else:
        pages = {
            'disposable suction liner': 'https://www.abadis-med.com/en/products/suction-bag/',
            'disposable suction bag': 'https://www.abadis-med.com/en/products/suction-bag/',
            'suction liner bag': 'https://www.abadis-med.com/en/products/suction-bag/',
            'suction liner': 'https://www.abadis-med.com/en/products/suction-bag/',
            'suction bag': 'https://www.abadis-med.com/en/products/suction-bag/',
            'Makhazen Tabi Abadis Co': 'https://www.abadis-med.com/en/',
            'Abadis Med Co': 'https://www.abadis-med.com/en/',
            'Abadis Med': 'https://www.abadis-med.com/en/',
            'Makhazen Tabi Abadis': 'https://www.abadis-med.com/en/',
            'filters': 'https://www.abadis-med.com/en/products/filters/',
            'filter': 'https://www.abadis-med.com/en/products/filters/',
            'canister': 'https://www.abadis-med.com/en/products/canisters/',
            'canisters': 'https://www.abadis-med.com/en/products/canisters/',
        }
        products = [
            (r'hydrophobic(?:\s+and\s+)?antibacterial filter', 'https://www.abadis-med.com/en/products/filters/#antibacterial'),
            (r'flow[- ]?stop(?:per)? filter', 'https://www.abadis-med.com/en/products/filters/#flow-stop'),
            (r'2\s*L(?:itre)?\s+filter', 'https://www.abadis-med.com/en/products/suction-bag/'),
        ]

    def link_phrase(text: str, phrase: str, url: str) -> str:
        if lang == 'en':
            pat = re.compile(r'(?<![\w-])' + re.escape(phrase) + r'(?![\w-])', re.I)
        else:
            pat = re.compile(re.escape(phrase))

        def repl(m):
            inner = m.group(0)
            return f'<a href="{escape(url, quote=True)}">{inner}</a>'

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
        sec = _linkify_outside_tags(
            sec,
            lambda t: re.sub(
                r'(https://(?:www\.)?cdc\.gov[^"<]+)',
                r'<a href="\1" target="_blank" rel="noopener">\1</a>',
                t,
            ),
        )
        sec = _linkify_outside_tags(
            sec,
            lambda t: re.sub(
                r'(https://(?:www\.)?cdc\.niosh\.gov[^"<]+)',
                r'<a href="\1" target="_blank" rel="noopener">\1</a>',
                t,
            ),
        )
        out.append(sec)
    return ''.join(out)


def _build_fa_post(html: str, seo: dict[str, str], hero_url: str | None) -> dict:
    now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S+00:00')
    url = 'https://abadis-med.com/articles/19794/'
    return {
        'url': url,
        'path': '/articles/19794/',
        'id': FA_POST_ID,
        'snapshot': 'docx-import',
        'title': FA_TITLE,
        'desc': seo.get('description') or FA_TITLE,
        'image': hero_url,
        'date': now,
        'modified': now,
        'author': '',
        'mode': 'manual',
        'seo': {
            'title': seo.get('title') or FA_TITLE,
            'description': seo.get('description') or FA_TITLE,
            'keywords': seo.get('keywords', ''),
        },
        'blocks': [{'t': 'html', 'html': html}],
    }


def _build_en_post(html: str, seo: dict[str, str]) -> dict:
    now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S+00:00')
    slug = EN_SLUG or _slugify_en(EN_TITLE)
    brand = '| Abadis Med'
    yo_title = seo.get('title') or EN_TITLE
    if brand.lower() not in yo_title.lower():
        yo_title = f'{yo_title} {brand}'
    return {
        'id': int(EN_POST_ID),
        'date': now,
        'date_gmt': now,
        'slug': slug,
        'status': 'publish',
        'type': 'post',
        'link': f'https://www.abadis-med.com/en/{slug}/',
        'title': {'rendered': EN_TITLE},
        'content': {'rendered': html},
        'excerpt': {'rendered': f'<p>{escape(seo.get("description") or EN_TITLE)}</p>'},
        'categories': [6],
        'tags': [],
        'yoast_head_json': {
            'title': yo_title,
            'description': seo.get('description') or EN_TITLE,
            'keywords': seo.get('keywords', ''),
        },
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('docx', type=Path, help='Bilingual article .docx (FA then EN)')
    ap.add_argument('--dry-run', action='store_true')
    args = ap.parse_args()
    if not args.docx.is_file():
        raise SystemExit(f'File not found: {args.docx}')

    fa_chunks, en_chunks, media = _parse_docx(args.docx)
    fa_seo = _strip_seo_tail(fa_chunks)
    en_seo = _strip_seo_tail(en_chunks)

    # image1/3 → FA, image2/4 → EN (by filename order in docx media folder)
    ordered = sorted(media.keys(), key=lambda n: int(re.search(r'\d+', n).group()) if re.search(r'\d+', n) else n)
    fa_files = [media[n] for n in ordered if n.startswith('image') and int(re.search(r'\d+', n).group()) % 2 == 1]
    en_files = [media[n] for n in ordered if n.startswith('image') and int(re.search(r'\d+', n).group()) % 2 == 0]
    if len(fa_files) < 1 or len(en_files) < 1:
        print('warn: expected image1/3 (FA) and image2/4 (EN); got', ordered)

    fa_hero = _register_image(fa_files[0], 'fa-hero')[0] if fa_files else None
    fa_inline = _register_image(fa_files[1], 'fa-inline')[0] if len(fa_files) > 1 else None
    _assign_image_alts(fa_chunks, fa_hero, fa_inline, FA_TITLE, 'نمودار افت فشار ساکشن و نقش فیلتر')

    en_hero = _register_image(en_files[0], 'en-hero')[0] if en_files else None
    en_inline = _register_image(en_files[1], 'en-inline')[0] if len(en_files) > 1 else None
    _assign_image_alts(en_chunks, en_hero, en_inline, EN_TITLE, 'Suction pressure drop and filter role diagram')

    fa_html = _chunks_to_html(fa_chunks, lang='fa')
    en_html = _chunks_to_html(en_chunks, lang='en')
    fa_post = _build_fa_post(fa_html, fa_seo, fa_hero)
    en_post = _build_en_post(en_html, en_seo)

    if args.dry_run:
        print('FA seo', fa_seo)
        print('EN seo', en_seo)
        print('FA html bytes', len(fa_html))
        print('EN html bytes', len(en_html))
        return

    posts = json.loads((DATA / 'posts.json').read_text(encoding='utf-8'))
    posts = [p for p in posts if str(p['id']) != FA_POST_ID]
    posts.insert(0, fa_post)
    (DATA / 'posts.json').write_text(json.dumps(posts, ensure_ascii=False, indent=2), encoding='utf-8')

    en_posts = json.loads((DATA / 'en_posts.json').read_text(encoding='utf-8'))
    en_posts = [p for p in en_posts if str(p['id']) != str(EN_POST_ID)]
    en_posts.insert(0, en_post)
    (DATA / 'en_posts.json').write_text(json.dumps(en_posts, ensure_ascii=False, indent=2), encoding='utf-8')

    kc = json.loads((DATA / 'known_cats.json').read_text(encoding='utf-8'))
    kc[fa_post['url'].rstrip('/')] = 'blog'
    (DATA / 'known_cats.json').write_text(json.dumps(kc, ensure_ascii=False, indent=2), encoding='utf-8')

    print('Wrote FA post', FA_POST_ID, 'and EN post', EN_POST_ID)
    print('Run: python3 tools/redesign/build.py posts && python3 tools/redesign/build.py en')
    print('FA URL: articles/{}/  |  EN URL: en/{}/'.format(FA_POST_ID, en_post['slug']))


if __name__ == '__main__':
    main()