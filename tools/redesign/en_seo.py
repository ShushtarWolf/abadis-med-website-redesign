"""EN export SEO fixes (hreflang, titles, Persian leftovers, PDFs, sitemap).

Idempotent. `python3 tools/redesign/en_seo.py` rewrites site/ from the CSV
files in tools/redesign/data/. A second run must not change the tree.
Does not edit seo_drop_meta.json and does not run seo_drop --write-data.
"""
from __future__ import annotations

import csv
import html
import json
import re
import unicodedata
from pathlib import Path
from urllib.parse import quote, unquote, urlparse
from xml.sax.saxutils import escape as xml_escape

HERE = Path(__file__).resolve().parent
DATA = HERE / 'data'
SITE = HERE.parent.parent / 'site'
ORIGIN = 'https://abadis-med.com'

ARTICLES_URL = ORIGIN + '/en/articles/'
TITLE_TAILS = (
    ' — Abadis Medical Reservoirs',
    ' | Abadis Medical Reservoirs',
    ' — Abadis Med',
    ' | Abadis Med',
)
PERSIAN = re.compile(r'[\u0600-\u06FF]')
# Matches hreflang alternate links whatever the attribute order (some pages
# carry <link href="..." hreflang="..." rel="alternate"/>).
HREFLANG_LINK = re.compile(
    r'[ \t]*<link\b(?=[^>]*\srel="alternate")(?=[^>]*\shreflang="[^"]*")[^>]*>\n?'
)
HREFLANG_TAG = re.compile(r'<link\b(?=[^>]*\srel="alternate")(?=[^>]*\shreflang="[^"]*")[^>]*>')


def _hreflang_tags(head: str) -> list:
    """(hreflang, href) pairs from a head, any attribute order."""
    out = []
    for tag in HREFLANG_TAG.findall(head):
        hl = re.search(r'\shreflang="([^"]*)"', tag)
        href = re.search(r'\shref="([^"]*)"', tag)
        if hl and href:
            out.append((hl.group(1), href.group(1)))
    return out
INTL_ORDER = ('iraq', 'oman', 'uae', 'kenya', 'tajikistan', 'uganda')
ARCHIVE_KEYS = {
    'en/latest-news/', 'en/blog/', 'en/articles/',
    'آخرین-اخبار/', 'مقالات/', 'news/', 'articles/',
    'arabic/الاخبار/', 'arabic/articles/',
}

_CACHE = None


def esc(s):
    return html.escape(s or '', quote=True)


def norm_key(src: str) -> str:
    """Decoded NFC path with a trailing slash. Home is ''."""
    text = str(src or '').strip()
    if not text or text == '/':
        return ''
    if '://' in text:
        text = urlparse(text).path
    text = unicodedata.normalize('NFC', unquote(text))
    text = text.strip('/')
    return (text + '/') if text else ''


def file_for(key: str) -> Path:
    if not key:
        return SITE / 'index.html'
    return SITE / key.strip('/') / 'index.html'


def unicode_url(key: str) -> str:
    if not key:
        return ORIGIN + '/'
    return ORIGIN + '/' + key


def encoded_url(key: str) -> str:
    """Percent-encode each path segment the way discovery._xml_loc does."""
    if not key:
        return ORIGIN + '/'
    enc = '/'.join(quote(part, safe='') for part in key.split('/'))
    return ORIGIN + '/' + enc


def publish_title(title: str) -> str:
    """CSV titles are used as written, except a trailing long brand suffix is dropped."""
    text = (title or '').strip()
    for tail in (' — Abadis Medical Reservoirs', ' | Abadis Medical Reservoirs'):
        if text.endswith(tail):
            return text[:-len(tail)].rstrip()
    return text


def bare_title(title: str) -> str:
    text = (title or '').strip()
    changed = True
    while changed:
        changed = False
        for tail in TITLE_TAILS:
            if text.endswith(tail):
                text = text[:-len(tail)].rstrip()
                changed = True
    return text


def _read_csv(name: str) -> list:
    with (DATA / name).open(encoding='utf-8-sig', newline='') as fh:
        return list(csv.DictReader(fh))


def load():
    global _CACHE
    if _CACHE is not None:
        return _CACHE
    meta_rows = _read_csv('en_seo_meta.csv')
    pair_rows = _read_csv('hreflang_pairs.csv')
    reset_rows = _read_csv('fa_news_hreflang_reset.csv')
    pdf_rows = _read_csv('persian_pdfs_on_en_pages.csv')
    removal_rows = _read_csv('sitemap_removals.csv')

    meta = {}
    for row in meta_rows:
        key = norm_key(row.get('url') or '')
        meta[key] = row

    clusters = []
    by_key = {}
    for row in pair_rows:
        rels = {}
        for code, col in (('fa', 'fa_url'), ('en', 'en_url'), ('ar', 'ar_url')):
            raw = (row.get(col) or '').strip()
            if raw:
                rels[code] = norm_key(raw)
        if len(rels) < 2:
            continue
        cluster = {'rels': rels, 'row': row}
        clusters.append(cluster)
        for rel in rels.values():
            by_key[rel] = cluster

    clear = set()
    for row in reset_rows:
        action = (row.get('action') or '').strip()
        if action.startswith('remove all hreflang'):
            clear.add(norm_key(row.get('fa_url') or ''))

    pdfs = {}
    for row in pdf_rows:
        page = norm_key(row.get('en_page') or '')
        pdfs.setdefault(page, []).append(row)

    removals = {}
    for row in removal_rows:
        removals[norm_key(row.get('url') or '')] = row

    id_alias = {}
    posts_fp = DATA / 'posts.json'
    if posts_fp.is_file():
        for item in json.loads(posts_fp.read_text(encoding='utf-8')):
            live = norm_key(item.get('path') or item.get('url') or '')
            pid = str(item.get('id') or '')
            if pid and live:
                id_alias[pid] = live

    _CACHE = {
        'meta': meta,
        'clusters': clusters,
        'by_key': by_key,
        'clear': clear,
        'pdfs': pdfs,
        'removals': removals,
        'id_alias': id_alias,
    }
    return _CACHE


def removal_keys() -> list:
    """Sitemap paths from sitemap_removals.csv, in file order."""
    keys = []
    seen = set()
    for row in _read_csv('sitemap_removals.csv'):
        key = norm_key(row.get('url') or '')
        if key and key not in seen:
            seen.add(key)
            keys.append(key)
    return keys


def _cluster_links(cluster: dict) -> list:
    rels = cluster['rels']
    tags = []
    for code, hl in (('fa', 'fa-IR'), ('en', 'en'), ('ar', 'ar')):
        if code in rels:
            tags.append((hl, unicode_url(rels[code])))
    xd = rels.get('fa') or rels.get('en')
    if xd:
        tags.append(('x-default', unicode_url(xd)))
    return tags


def _resolve_key(site_path: str) -> str:
    key = norm_key(site_path)
    data = load()
    parts = key.strip('/').split('/')
    if len(parts) == 2 and parts[0] in ('news', 'articles') and parts[1].isdigit():
        live = data['id_alias'].get(parts[1])
        if live:
            return live
    return key


def links_for_path(site_path: str):
    """Hreflang for a page this module owns.

    Returns a list of (hreflang, absolute unicode URL), [] when alternates
    must be removed, or None when the section map should decide.
    """
    data = load()
    key = _resolve_key(site_path)
    cluster = data['by_key'].get(key)
    if cluster:
        return _cluster_links(cluster)
    if key in data['clear']:
        return []
    removal = data['removals'].get(key)
    if removal and 'hreflang to /en/articles/' in (removal.get('action') or ''):
        return [('en', ARTICLES_URL), ('x-default', ARTICLES_URL)]
    return None


def switcher_entry(fa_path: str):
    """Relative fa/en/ar paths for a paired page, or None."""
    data = load()
    key = _resolve_key(fa_path)
    cluster = data['by_key'].get(key)
    if not cluster:
        return None
    return dict(cluster['rels'])


def english_pdf(url: str):
    """English replacement for a Persian PDF href.

    '' means drop the link. None means this href is not in the CSV.
    """
    data = load()
    want = unicodedata.normalize('NFC', unquote(urlparse(url).path))
    for rows in data['pdfs'].values():
        for row in rows:
            cur = unicodedata.normalize(
                'NFC', unquote(urlparse(row.get('current_persian_pdf') or '').path)
            )
            if cur and cur == want:
                repl = (row.get('english_replacement') or '').strip()
                if not repl or repl == '(none)':
                    return ''
                return repl
    return None


def _split_head(text: str):
    idx = text.find('</head>')
    if idx < 0:
        return text, ''
    return text[:idx], text[idx:]


def _set_title(head: str, title: str) -> str:
    return re.sub(r'<title>.*?</title>', '<title>' + esc(title) + '</title>', head, count=1, flags=re.S)


def _meta_attrs(tag: str) -> dict:
    return dict(re.findall(r'([^\s=]+)="([^"]*)"', tag))


def _meta_value(head: str, name=None, prop=None) -> str:
    attr = 'name' if name else 'property'
    key = name or prop
    for m in re.finditer(r'<meta\b[^>]*>', head):
        attrs = _meta_attrs(m.group(0))
        if attrs.get(attr) == key:
            return html.unescape(attrs.get('content', ''))
    return ''


def _set_meta(head: str, value: str, name=None, prop=None) -> str:
    attr = 'name' if name else 'property'
    key = name or prop
    tag = f'<meta {attr}="{key}" content="{esc(value)}">'
    matches = []
    for m in re.finditer(r'<meta\b[^>]*>', head):
        if _meta_attrs(m.group(0)).get(attr) == key:
            matches.append(m)
    if not matches:
        return head.replace('</title>', '</title>\n' + tag, 1)
    seen = {'n': False}

    def repl(m):
        if _meta_attrs(m.group(0)).get(attr) != key:
            return m.group(0)
        if seen['n']:
            return ''
        seen['n'] = True
        return tag

    return re.sub(r'<meta\b[^>]*>', repl, head)


def _drop_meta(head: str, name=None, prop=None) -> str:
    attr = 'name' if name else 'property'
    key = name or prop
    pat = r'[ \t]*<meta ' + attr + '="' + re.escape(key) + r'" content="[^"]*"\s*/?>\n?'
    return re.sub(pat, '', head, count=1)


def _set_robots(head: str, content: str) -> str:
    head = re.sub(r'[ \t]*<meta name="robots" content="[^"]*"\s*/?>\n?', '', head)
    if not content:
        return head
    tag = f'<meta name="robots" content="{content}">\n'
    if re.search(r'<meta name="description" content="[^"]*"\s*/?>', head):
        return re.sub(
            r'(<meta name="description" content="[^"]*"\s*/?>\n?)',
            r'\1' + tag,
            head,
            count=1,
        )
    return re.sub(r'(</title>\n?)', r'\1' + tag, head, count=1)


def _set_canonical(head: str, href: str) -> str:
    tag = f'<link rel="canonical" href="{esc(href)}">'
    if re.search(r'<link rel="canonical" href="[^"]*">', head):
        return re.sub(r'<link rel="canonical" href="[^"]*">', tag, head, count=1)
    return head.replace('</title>', '</title>\n' + tag, 1)


def _drop_canonical(head: str) -> str:
    return re.sub(r'[ \t]*<link rel="canonical" href="[^"]*">\n?', '', head, count=1)


def _set_hreflang(head: str, links) -> str:
    """links is a list of (hreflang, absolute unicode URL) or None to leave them."""
    if links is None:
        return head
    existing = HREFLANG_LINK.search(head)
    anchor = head[:existing.start()] if existing else None
    head = HREFLANG_LINK.sub('', head)
    if not links:
        return head
    lines = [
        f'<link rel="alternate" hreflang="{hl}" href="{esc(encoded_url(norm_key(href)))}">'
        for hl, href in links
    ]
    block = '\n'.join(lines) + '\n'
    canonical = re.search(r'<link rel="canonical" href="[^"]*">\n?', head)
    if canonical:
        return head[:canonical.end()] + block + head[canonical.end():]
    if anchor is not None:
        # No canonical (e.g. noindex pages): keep the block where it already was.
        return anchor + block + head[len(anchor):]
    return head.rstrip() + '\n' + block


def _json_swap(head: str, key: str, olds, new: str) -> str:
    if not new:
        return head
    new_lit = json.dumps(new, ensure_ascii=False)
    for old in olds:
        if not old or old == new:
            continue
        old_lit = json.dumps(old, ensure_ascii=False)
        for spacer in (': ', ':'):
            head = head.replace(f'"{key}"{spacer}{old_lit}', f'"{key}"{spacer}{new_lit}')
    return head


def _frozen_rels():
    try:
        from dial_i18n import FROZEN_LD
    except Exception:
        return set()
    out = set()
    for rel in FROZEN_LD:
        rel = rel[5:] if rel.startswith('site/') else rel
        out.add(rel.replace('\\', '/'))
    return out


def _apply_meta(head: str, row: dict, stats: dict, frozen: bool = False) -> str:
    old_title = ''
    m = re.search(r'<title>(.*?)</title>', head, re.S)
    if m:
        old_title = html.unescape(re.sub(r'\s+', ' ', m.group(1))).strip()
    new_title = publish_title(row.get('new_title') or '')
    if new_title and new_title != old_title:
        head = _set_title(head, new_title)
        stats['titles'] += 1
    elif new_title:
        head = _set_title(head, new_title)
    old_desc = _meta_value(head, name='description')
    new_desc = row.get('new_desc')
    if new_desc is None:
        new_desc = ''
    new_desc = new_desc.strip()
    desc_for_ld = None
    if new_desc == '(unchanged)':
        pass
    elif new_desc == '':
        if 'name="description"' in head:
            head = _drop_meta(head, name='description')
            head = _drop_meta(head, prop='og:description')
            head = _drop_meta(head, name='twitter:description')
            stats['desc_omitted'] += 1
    else:
        if new_desc != old_desc:
            stats['descs'] += 1
        head = _set_meta(head, new_desc, name='description')
        head = _set_meta(head, new_desc, prop='og:description')
        head = _set_meta(head, new_desc, name='twitter:description')
        desc_for_ld = new_desc
    if new_title:
        head = _set_meta(head, new_title, prop='og:title')
        head = _set_meta(head, new_title, name='twitter:title')
        if not frozen:
            forms = []
            for candidate in (old_title, bare_title(old_title)):
                if candidate and candidate not in forms:
                    forms.append(candidate)
            head = _json_swap(head, 'headline', forms, new_title)
            if desc_for_ld and old_desc and old_desc != desc_for_ld:
                head = _json_swap(head, 'description', [old_desc], desc_for_ld)
    return head


def _apply_robots(head: str, key: str) -> str:
    data = load()
    row = data['removals'].get(key)
    if not row:
        return head
    action = row.get('action') or ''
    if 'noindex' in action:
        head = _set_robots(head, 'noindex,follow')
        if 'hreflang to /en/articles/' in action:
            head = _set_canonical(head, ARTICLES_URL)
        else:
            head = _drop_canonical(head)
    return head


def _has_real_alternate(head: str) -> bool:
    """True when a hreflang points at a real translation, not this page or an archive."""
    for hl, href in _hreflang_tags(head):
        if hl in ('x-default', 'en'):
            continue
        if norm_key(html.unescape(href)) in ARCHIVE_KEYS:
            continue
        return True
    return False


def read_page_hreflang(text: str) -> list:
    head = text.split('</head>', 1)[0]
    out = []
    for hl, href in _hreflang_tags(head):
        out.append((hl, html.unescape(href)))
    return out


def _fix_pdfs(body: str, key: str, stats: dict) -> str:
    data = load()
    rows = data['pdfs'].get(key)
    if not rows:
        return body

    def repl_anchor(m):
        href = html.unescape(m.group(1))
        mapped = english_pdf(href)
        if mapped is None:
            return m.group(0)
        if mapped == '':
            stats['pdf_removed'] += 1
            return ''
        stats['pdf_swapped'] += 1
        return m.group(0).replace(m.group(1), esc(mapped), 1)

    return re.sub(r'<a\b[^>]*href="([^"]+)"[^>]*>.*?</a>', repl_anchor, body, flags=re.S)


def _card_span(html_text: str, start: int):
    i = start
    depth = 0
    while i < len(html_text):
        if html_text.startswith('<div', i):
            depth += 1
            i = html_text.find('>', i) + 1
            continue
        if html_text.startswith('</div>', i):
            depth -= 1
            i += len('</div>')
            if depth == 0:
                return html_text[start:i], i
            continue
        i += 1
    return html_text[start:], len(html_text)


def _reorder_intl(block: str) -> str:
    chip_m = re.search(
        r'(<div class="prov-chips reveal" id="intlReps">)(.*?)(</div>)',
        block,
        re.S,
    )
    if not chip_m:
        return block
    chips = re.findall(r'<a class="btn" href="#c-([a-z]+)"[^>]*>.*?</a>', chip_m.group(2))
    by_chip = {m.group(1): m.group(0) for m in re.finditer(
        r'<a class="btn" href="#c-([a-z]+)"[^>]*>.*?</a>', chip_m.group(2)
    )}
    ordered = [by_chip[k] for k in INTL_ORDER if k in by_chip]
    for k, tag in by_chip.items():
        if k not in INTL_ORDER:
            ordered.append(tag)
    chips_html = ''.join(ordered)
    block = block[:chip_m.start(2)] + chips_html + block[chip_m.end(2):]

    grid_m = re.search(r'<div class="prov-grid">', block)
    if not grid_m:
        return block
    pos = grid_m.end()
    cards = {}
    spans = []
    while True:
        m = re.search(r'<div class="card prov-group reveal" id="(c-[a-z]+)">', block[pos:])
        if not m:
            break
        abs_start = pos + m.start()
        chunk, abs_end = _card_span(block, abs_start)
        cards[m.group(1)[2:]] = chunk
        spans.append((abs_start, abs_end))
        pos = abs_end
        if abs_end <= abs_start:
            break
    if not spans:
        return block
    rebuilt = ''.join(cards[k] for k in INTL_ORDER if k in cards)
    for k, chunk in cards.items():
        if k not in INTL_ORDER:
            rebuilt += chunk
    return block[:spans[0][0]] + rebuilt + block[spans[-1][1]:]


EN_IRAN_LINK_CARD = (
    '\n<div class="card prov-group reveal" id="iran-reps-link" lang="en" dir="ltr" style="margin-top:28px">'
    '<h2>Representatives in Iran</h2>'
    '<p class="prov-note">Looking for domestic distributors inside Iran? '
    '<a href="../../لیست-نمایندگان/">View our Persian representatives directory</a></p></div>'
)


def _strip_en_iran_block(text: str) -> str:
    """AS-16: /en/representatives/ lists foreign reps only.

    Drops the Farsi Iran province block (Iran/Provinces headings, Iran map and
    its inline script, province chips, legend, dealer cards) below the Uganda
    card and puts the compact English link card in its place. Idempotent.
    """
    uganda = '<div class="card prov-group reveal" id="c-uganda">'
    u = text.find(uganda)
    if u < 0:
        return text
    grid_close = '</div></div>'
    g = text.find(grid_close, u)
    if g < 0:
        return text
    start = g + len(grid_close)
    end = text.find('\n</div></section>', start)
    if end < 0:
        return text
    middle = text[start:end]
    if middle == EN_IRAN_LINK_CARD:
        return text
    iran_markers = ('Representatives in Iran</h2>', '>Provinces</h2>', 'class="iran-map',
                    'id="provChips"', 'id="dealerList"', 'id="iran-reps-link"')
    if not any(m in middle for m in iran_markers):
        return text
    return text[:start] + EN_IRAN_LINK_CARD + text[end:]


def _fix_representatives(text: str) -> str:
    text = _strip_en_iran_block(text)
    prov = '<h2 class="reveal" style="margin-bottom:16px">Provinces</h2>'
    countries = '<h2 class="reveal" style="margin-bottom:16px">List of Countries</h2>'
    iran = '<h2 class="reveal" style="margin-bottom:16px">Representatives in Iran</h2>'
    if prov not in text or countries not in text:
        return text
    ip = text.find(prov)
    ic = text.find(countries)
    end = text.find('</div></section>', ic)
    if end < 0:
        return text
    if ic < ip and iran in text[:ip]:
        head, block, tail = text[:ic], text[ic:end], text[end:]
        return head + _reorder_intl(block) + tail
    iran_html = text[ip:ic]
    country_html = _reorder_intl(text[ic:end])
    if not iran_html.startswith(iran):
        iran_html = iran + '\n' + iran_html
    return text[:ip] + country_html + '\n' + iran_html + text[end:]


def _page_key_from_file(path: Path) -> str:
    rel = path.relative_to(SITE).as_posix()
    if rel == 'index.html':
        return ''
    if rel.endswith('/index.html'):
        rel = rel[:-len('index.html')]
    return norm_key(rel)


def _alias_files(live_key: str) -> list:
    data = load()
    found = []
    for pid, live in data['id_alias'].items():
        if live != live_key:
            continue
        for folder in ('news', 'articles'):
            fp = SITE / folder / pid / 'index.html'
            if fp.is_file():
                found.append(fp)
    return found


def sweep_other_en_titles(stats):
    """EN pages outside the 229-row CSV still cannot keep the long brand in <title>."""
    data = load()
    known = set(data['meta'])
    n = 0
    for path in (SITE / 'en').rglob('index.html'):
        key = _page_key_from_file(path)
        if key in known:
            continue
        original = path.read_text(encoding='utf-8')
        if '</head>' not in original or 'Abadis Medical Reservoirs' not in original.split('</head>', 1)[0]:
            # Still scan the title only. The brand may remain in logo alt, which is outside this check.
            head = original.split('</head>', 1)[0]
            m = re.search(r'<title>(.*?)</title>', head, re.S)
            if not m or 'Abadis Medical Reservoirs' not in html.unescape(m.group(1)):
                continue
        head, rest = _split_head(original)
        m = re.search(r'<title>(.*?)</title>', head, re.S)
        if not m:
            continue
        current = html.unescape(re.sub(r'\s+', ' ', m.group(1))).strip()
        stripped = publish_title(current)
        if stripped == current and 'Abadis Medical Reservoirs' not in current:
            continue
        if stripped != current:
            suffix = 'Abadis Med'
            candidate = f'{stripped} | {suffix}'
            new_title = candidate if len(candidate) <= 48 and stripped else stripped
        else:
            continue
        if new_title == current:
            continue
        head = _set_title(head, new_title)
        if 'property="og:title"' in head:
            head = _set_meta(head, new_title, prop='og:title')
        if 'name="twitter:title"' in head:
            head = _set_meta(head, new_title, name='twitter:title')
        updated = head + rest
        if updated != original:
            path.write_text(updated, encoding='utf-8')
            n += 1
    stats['other_en_titles'] = n
    return stats


def apply_pages():
    data = load()
    stats = {
        'pages': 0,
        'titles': 0,
        'descs': 0,
        'desc_omitted': 0,
        'hreflang': 0,
        'cleared': 0,
        'robots': 0,
        'pdf_swapped': 0,
        'pdf_removed': 0,
        'representatives': 0,
        'missing_meta': 0,
        'skipped_pairs': [],
    }
    touched_hreflang = set()
    seen_files = set()

    def write_head_body(path: Path, head: str, rest: str, original: str):
        updated = head + rest
        if updated != original:
            path.write_text(updated, encoding='utf-8')
        return updated

    keys = set(data['meta']) | set(data['by_key']) | set(data['clear']) | set(data['removals']) | set(data['pdfs'])
    for key in sorted(keys):
        path = file_for(key)
        if not path.is_file():
            if key in data['meta']:
                stats['missing_meta'] += 1
            if key in data['by_key']:
                stats['skipped_pairs'].append(key)
            continue
        seen_files.add(path.resolve())
        original = path.read_text(encoding='utf-8')
        if '</head>' not in original:
            continue
        head, rest = _split_head(original)
        # /en/ keeps its own title: the approved homepage brand title comes from #325.
        if key in data['meta'] and key != 'en/':
            rel = path.relative_to(SITE).as_posix()
            head = _apply_meta(head, data['meta'][key], stats, frozen=rel in _frozen_rels())
        links = links_for_path(key)
        row = data['meta'].get(key)
        if (
            links is None
            and row
            and (row.get('kind') or '') == 'article'
            and key not in data['by_key']
            and not _has_real_alternate(head)
        ):
            links = [('en', unicode_url(key)), ('x-default', unicode_url(key))]
        if links is not None:
            head = _set_hreflang(head, links)
            touched_hreflang.add(key)
            if links:
                stats['hreflang'] += 1
            else:
                stats['cleared'] += 1
        if key in data['removals']:
            head = _apply_robots(head, key)
            stats['robots'] += 1
        if key in data['pdfs']:
            rest = _fix_pdfs(rest, key, stats)
        if key == 'en/representatives/':
            merged = head + rest
            fixed = _fix_representatives(merged)
            if fixed != merged:
                stats['representatives'] += 1
            head, rest = _split_head(fixed)
        write_head_body(path, head, rest, original)
        stats['pages'] += 1

        if key in data['by_key'] or key in data['clear']:
            for alias in _alias_files(key):
                if alias.resolve() in seen_files:
                    continue
                seen_files.add(alias.resolve())
                atext = alias.read_text(encoding='utf-8')
                if '</head>' not in atext:
                    continue
                ahead, arest = _split_head(atext)
                ahead = _set_hreflang(ahead, links_for_path(key))
                touched_hreflang.add(_page_key_from_file(alias))
                if ahead + arest != atext:
                    alias.write_text(ahead + arest, encoding='utf-8')

    stats['hreflang_keys'] = touched_hreflang
    return stats


def sync_exclude_file():
    """Append removal keys so discovery and a later --write-data keep them."""
    fp = DATA / 'seo_sitemap_exclude.txt'
    existing = []
    seen = set()
    if fp.is_file():
        for line in fp.read_text(encoding='utf-8').splitlines():
            existing.append(line)
            key = norm_key(line.strip())
            if key:
                seen.add(key)
    extra = []
    for key in removal_keys():
        if key not in seen:
            seen.add(key)
            extra.append(key)
    if not extra:
        return 0
    text = '\n'.join(existing + extra)
    if text and not text.endswith('\n'):
        text += '\n'
    fp.write_text(text, encoding='utf-8')
    return len(extra)


def apply_sitemap(touched: set):
    data = load()
    drop = set(data['removals'])
    removed = 0
    retagged = 0
    files = sorted(SITE.glob('sitemap*.xml'))
    for sm in files:
        text = sm.read_text(encoding='utf-8')

        def repl(m):
            nonlocal removed, retagged
            block = m.group(0)
            loc_m = re.search(r'<loc>([^<]+)</loc>', block)
            if not loc_m:
                return block
            key = norm_key(loc_m.group(1))
            if key in drop:
                removed += 1
                return ''
            if key not in touched:
                return block
            page = file_for(key)
            links = read_page_hreflang(page.read_text(encoding='utf-8')) if page.is_file() else []
            loc = loc_m.group(0)
            alt = ''.join(
                f'<xhtml:link rel="alternate" hreflang="{xml_escape(hl)}" href="{xml_escape(href)}"/>'
                for hl, href in links
            )
            retagged += 1
            return f'  <url>{loc}{alt}</url>\n'

        updated = re.sub(r'[ \t]*<url>\s*.*?</url>\n?', repl, text, flags=re.S)
        if updated != text:
            sm.write_text(updated, encoding='utf-8')
    return removed, retagged


def _retarget_canonicals():
    """An indexable page must not canonicalize to a noindex URL."""
    data = load()
    noindex = set()
    for key, row in data['removals'].items():
        if 'noindex' in (row.get('action') or ''):
            noindex.add(key)
    changed = 0
    for path in SITE.rglob('index.html'):
        key = _page_key_from_file(path)
        if key in noindex:
            continue
        text = path.read_text(encoding='utf-8')
        head, rest = _split_head(text)
        m = re.search(r'<link rel="canonical" href="([^"]*)"', head)
        if not m:
            continue
        target = norm_key(html.unescape(m.group(1)))
        if target in noindex:
            head = _set_canonical(head, unicode_url(key))
            path.write_text(head + rest, encoding='utf-8')
            changed += 1
    return changed


def apply():
    stats = apply_pages()
    sweep_other_en_titles(stats)
    stats['exclude_added'] = sync_exclude_file()
    removed, retagged = apply_sitemap(stats.pop('hreflang_keys'))
    stats['sitemap_removed'] = removed
    stats['sitemap_retagged'] = retagged
    stats['canonical_retarget'] = _retarget_canonicals()
    printable = {k: v for k, v in stats.items() if k != 'skipped_pairs'}
    printable['skipped_pairs'] = len(stats['skipped_pairs'])
    print(printable)
    for key in stats['skipped_pairs']:
        print('skipped pair file', key)
    return stats


if __name__ == '__main__':
    apply()
