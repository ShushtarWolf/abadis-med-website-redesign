#!/usr/bin/env python3
"""CTR titles/metas and invisible heading ids for six top FA articles.

Idempotent. Changes only <title>, description/og/twitter tags, and id=""
on listed article-body h2/h3 headings. JSON-LD headline stays the H1.
"""
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE / 'data'
SITE = HERE.parent.parent / 'site'
SPEC = DATA / 'top_fa_article_ctr.json'
POSTS = DATA / 'posts.json'
HEAD_RE = re.compile(r'<(h[1-3])(\s[^>]*)?>(.*?)</\1>', re.S | re.I)


def load_spec():
    return json.loads(SPEC.read_text(encoding='utf-8'))['articles']


def esc(s):
    return html.escape(s or '', quote=True)


def strip_tags(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s or ''))).strip()


def norm_heading(s):
    text = strip_tags(s)
    text = re.sub(r'\(\s+', '(', text)
    text = re.sub(r'\s+\)', ')', text)
    return text


def _set_title(text, title):
    safe = '<title>' + esc(title) + '</title>'
    text2, n = re.subn(r'<title>.*?</title>', lambda m: safe, text, count=1, flags=re.S)
    return text2 if n else text


def _set_meta(text, attr, key, content):
    safe = esc(content)
    tag = f'<meta {attr}="{key}" content="{safe}">'
    pat = rf'<meta {attr}="{re.escape(key)}" content="[^"]*"\s*/?>'
    if re.search(pat, text):
        return re.sub(pat, lambda m: tag, text, count=1)
    return text.replace('</head>', tag + '\n</head>', 1)


def apply_head(text, title, description):
    text = _set_title(text, title)
    text = _set_meta(text, 'name', 'description', description)
    text = _set_meta(text, 'property', 'og:title', title)
    text = _set_meta(text, 'property', 'og:description', description)
    text = _set_meta(text, 'name', 'twitter:title', title)
    text = _set_meta(text, 'name', 'twitter:description', description)
    return text


def _article_span(text):
    a = text.find('<article')
    if a < 0:
        return None
    b = text.find('</article>', a)
    if b < 0:
        return None
    return a, b


def _has_id(attrs):
    return bool(re.search(r'\sid\s*=', attrs or ''))


def apply_heading_ids(fragment, headings, allow_h1=False, require_all=True):
    wanted = list(headings)
    used = 0
    missing = []

    def repl(m):
        nonlocal used
        if used >= len(wanted):
            return m.group(0)
        tag = m.group(1).lower()
        attrs = m.group(2) or ''
        inner = m.group(3)
        item = wanted[used]
        tags = {item['tag']}
        if allow_h1 and item['tag'] == 'h2':
            tags.add('h1')
        if tag not in tags or norm_heading(inner) != norm_heading(item['text']):
            return m.group(0)
        used += 1
        if _has_id(attrs):
            existing = re.search(r'\sid\s*=\s*"([^"]*)"', attrs)
            if existing and existing.group(1) == item['id']:
                return m.group(0)
            raise SystemExit(f'heading already has a different id: {item["text"]}')
        return f'<{m.group(1)} id="{item["id"]}"{attrs}>{inner}</{m.group(1)}>'

    updated = HEAD_RE.sub(repl, fragment)
    if used < len(wanted):
        missing = [item['id'] for item in wanted[used:]]
        if require_all:
            raise SystemExit('unmatched heading ids: ' + ', '.join(missing))
    return updated, used, missing


def apply_page(text, art):
    text = apply_head(text, art['title'], art['description'])
    span = _article_span(text)
    if not span:
        raise SystemExit('no article on ' + art['file'])
    a, b = span
    body, _, _ = apply_heading_ids(text[a:b], art['headings'], allow_h1=False, require_all=True)
    return text[:a] + body + text[b:]


def patch_posts(articles):
    if not POSTS.is_file():
        return 0
    raw = POSTS.read_text(encoding='utf-8')
    posts = json.loads(raw)
    by_id = {str(p.get('id')): p for p in posts}
    changed = 0
    for art in articles:
        post = by_id.get(str(art['id']))
        if not post:
            raise SystemExit('post missing from posts.json: ' + art['id'])
        blocks = post.get('blocks') or []
        html_blocks = [b for b in blocks if b.get('t') == 'html' and b.get('html')]
        if not html_blocks:
            raise SystemExit('no html block for post ' + art['id'])
        body_heads = [h for h in art['headings'] if h['id'] != 'faq' and not str(h['id']).startswith('faq-')]
        old = html_blocks[0]['html']
        new, used, missing = apply_heading_ids(old, body_heads, allow_h1=True, require_all=True)
        if new == old:
            continue
        old_enc = json.dumps(old, ensure_ascii=False)
        new_enc = json.dumps(new, ensure_ascii=False)
        if raw.count(old_enc) != 1:
            raise SystemExit('posts.json html block is not unique for ' + art['id'])
        raw = raw.replace(old_enc, new_enc, 1)
        changed += 1
    if changed:
        POSTS.write_text(raw, encoding='utf-8')
    return changed


def apply():
    articles = load_spec()
    stats = {'pages': 0, 'changed': 0, 'ids': 0}
    for art in articles:
        path = SITE / art['file']
        if not path.is_file():
            raise SystemExit('missing page ' + art['file'])
        original = path.read_text(encoding='utf-8')
        updated = apply_page(original, art)
        stats['ids'] += len(art['headings'])
        stats['pages'] += 1
        if updated != original:
            path.write_text(updated, encoding='utf-8')
            stats['changed'] += 1
    stats['posts'] = patch_posts(articles)
    print(stats)
    return stats


def verify():
    articles = load_spec()
    errors = []
    total_ids = 0
    for art in articles:
        path = SITE / art['file']
        text = path.read_text(encoding='utf-8')
        title = re.search(r'<title>(.*?)</title>', text, re.S)
        got_title = html.unescape(title.group(1)) if title else ''
        if got_title != art['title']:
            errors.append(f'{art["file"]} title {got_title!r}')
        for attr, key, expect in (
            ('name', 'description', art['description']),
            ('property', 'og:title', art['title']),
            ('property', 'og:description', art['description']),
            ('name', 'twitter:title', art['title']),
            ('name', 'twitter:description', art['description']),
        ):
            m = re.search(rf'<meta {attr}="{re.escape(key)}" content="([^"]*)"', text)
            got = html.unescape(m.group(1)) if m else ''
            if got != expect:
                errors.append(f'{art["file"]} {key} {got!r}')
        span = _article_span(text)
        body = text[span[0]:span[1]] if span else ''
        found = []
        for m in HEAD_RE.finditer(body):
            attrs = m.group(2) or ''
            idm = re.search(r'\sid\s*=\s*"([^"]*)"', attrs)
            if idm:
                found.append((m.group(1).lower(), norm_heading(m.group(3)), idm.group(1)))
        expect_ids = [h['id'] for h in art['headings']]
        got_ids = [hid for _, _, hid in found if hid in set(expect_ids)]
        if got_ids != expect_ids:
            errors.append(f'{art["file"]} heading ids {got_ids}')
        page_ids = re.findall(r'\sid="([^"]+)"', text)
        if len(page_ids) != len(set(page_ids)):
            errors.append(f'{art["file"]} duplicate ids')
        total_ids += len(expect_ids)
        ld = re.search(r'"@type": "Article", "headline": "([^"]*)"', text)
        if not ld:
            errors.append(f'{art["file"]} missing Article headline')
    if total_ids != 165:
        errors.append(f'expected 165 heading ids, spec has {total_ids}')
    if errors:
        for err in errors:
            print('FAIL', err)
        raise SystemExit(1)
    print('ok', len(articles), 'pages', total_ids, 'heading ids')


if __name__ == '__main__':
    if '--verify' in sys.argv:
        verify()
    else:
        apply()
        verify()
