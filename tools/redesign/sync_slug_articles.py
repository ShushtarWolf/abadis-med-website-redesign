#!/usr/bin/env python3
"""Merge hand-published slug articles into posts.json so posts rebuilds keep them.

Bilingual FA articles published as static HTML (not WP REST) must have records here
or `build.py posts` drops them from مقالات/. Run automatically from build.py before
pages_posts.prepare(). Manual: python3 tools/redesign/sync_slug_articles.py
"""
from __future__ import annotations

import html
import json
import re
import unicodedata
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = ROOT / 'data'
SITE = ROOT.parent.parent / 'site'
MANIFEST = DATA / 'slug_articles.manifest.json'
ORIGIN = 'https://abadis-med.com'


def _meta(content: str, name: str) -> str:
    m = re.search(
        rf'<meta[^>]+name="{re.escape(name)}"[^>]+content="([^"]*)"',
        content,
        re.I,
    )
    if m:
        return m.group(1).strip()
    m = re.search(
        rf'<meta[^>]+content="([^"]*)"[^>]+name="{re.escape(name)}"',
        content,
        re.I,
    )
    return m.group(1).strip() if m else ''


def _canonical_path(content: str) -> str:
    m = re.search(r'<link rel="canonical" href="([^"]+)"', content, re.I)
    if not m:
        return ''
    path = urllib.parse.urlsplit(m.group(1)).path
    path = unicodedata.normalize('NFC', urllib.parse.unquote(path))
    if not path.endswith('/'):
        path += '/'
    return path


def _title(content: str) -> str:
    m = re.search(r'<section class="page-hero">.*?<h1>(.*?)</h1>', content, re.S)
    if m:
        return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', m.group(1))).strip()
    m = re.search(r'<title>(.*?)</title>', content, re.I | re.S)
    if not m:
        return ''
    t = re.sub(r'\s+', ' ', m.group(1)).strip()
    return re.sub(r'\s*\|\s*آبادیس\s*$', '', t).strip()


def _article_html(content: str) -> str:
    m = re.search(
        r'<article class="article prose post-v2">(.*?)</article>',
        content,
        re.S,
    )
    if not m:
        return ''
    body = m.group(1)
    body = re.sub(
        r'<div class="lead-img">.*?</div>\s*',
        '',
        body,
        count=1,
        flags=re.S,
    )
    return body.strip()


def _absolutize_html(html: str, slug_dir: str) -> str:
    depth_prefix = '../' * (slug_dir.count('/') + 1)

    def repl_href(m):
        href = m.group(1)
        if href.startswith(('http://', 'https://', 'mailto:', 'tel:', '#')):
            return m.group(0)
        if href.startswith('../'):
            rest = href[3:]
            while rest.startswith('../'):
                rest = rest[3:]
            return f'href="{ORIGIN}/{rest}"'
        if href.startswith('/'):
            return f'href="{ORIGIN}{href}"'
        return f'href="{ORIGIN}/{slug_dir}/{href}"'

    html = re.sub(r'href="([^"]*)"', repl_href, html)

    def repl_src(m):
        src = m.group(1)
        if src.startswith(('http://', 'https://', 'data:')):
            return m.group(0)
        if src.startswith('../'):
            rest = src[3:]
            while rest.startswith('../'):
                rest = rest[3:]
            return f'src="{ORIGIN}/{rest}"'
        if src.startswith('/'):
            return f'src="{ORIGIN}{src}"'
        return f'src="{ORIGIN}/{slug_dir}/{src}"'

    return re.sub(r'src="([^"]*)"', repl_src, html)


def _og_image(content: str) -> str:
    og = _meta(content, 'twitter:image') or _meta(content, 'og:image')
    if og.startswith('http'):
        return og
    if og.startswith('/'):
        return ORIGIN + og
    return og


def _record(entry: dict) -> dict | None:
    site_dir = entry['site_dir']
    html_path = SITE / site_dir / 'index.html'
    if not html_path.is_file():
        print('sync_slug_articles: missing', html_path)
        return None
    raw = html_path.read_text(encoding='utf-8')
    title = _title(raw)
    if not title:
        print('sync_slug_articles: no title', site_dir)
        return None
    m = re.search(r'<link rel="canonical" href="([^"]+)"', raw, re.I)
    if m:
        url = html.unescape(m.group(1).strip())
        path = unicodedata.normalize('NFC', urllib.parse.unquote(urllib.parse.urlsplit(url).path))
    else:
        path = '/' + site_dir.strip('/') + '/'
        path = unicodedata.normalize('NFC', path)
        url = ORIGIN + path
    if not path.endswith('/'):
        path += '/'
    if not url.endswith('/'):
        url += '/'
    desc = _meta(raw, 'description')
    image = _og_image(raw)
    body = _absolutize_html(_article_html(raw), site_dir)
    if not body:
        print('sync_slug_articles: empty body', site_dir)
        return None
    date = entry.get('date') or '2026-01-01T00:00:00+00:00'
    return {
        'url': url,
        'path': path,
        'id': str(entry['id']),
        'snapshot': 'slug-html',
        'title': title,
        'desc': desc,
        'image': image,
        'date': date,
        'modified': date,
        'author': '',
        'mode': 'slug-html',
        'categories': ['Blog'],
        'tags': [],
        'blocks': [{'t': 'html', 'html': body}],
    }


def _patch_known_cats(posts_path: Path, records: list[dict]) -> None:
    kc_path = DATA / 'known_cats.json'
    kc = json.loads(kc_path.read_text(encoding='utf-8'))
    changed = False
    for rec in records:
        for key in (rec['url'].rstrip('/'), rec['path'].rstrip('/')):
            if kc.get(key) != 'blog':
                kc[key] = 'blog'
                changed = True
    if changed:
        kc_path.write_text(
            json.dumps(kc, ensure_ascii=False, indent=2) + '\n',
            encoding='utf-8',
        )


def _patch_category_overrides(manifest: list[dict]) -> None:
    co_path = DATA / 'category_overrides.json'
    data = json.loads(co_path.read_text(encoding='utf-8'))
    arts = data.setdefault('articles', {})
    changed = False
    for entry in manifest:
        pid = str(entry['id'])
        want = {'cats': entry['cats'], 'ctype': entry['ctype']}
        if arts.get(pid) != want:
            arts[pid] = want
            changed = True
    if changed:
        co_path.write_text(
            json.dumps(data, ensure_ascii=False, indent=2) + '\n',
            encoding='utf-8',
        )


def apply() -> int:
    if not MANIFEST.is_file():
        return 0
    manifest = json.loads(MANIFEST.read_text(encoding='utf-8'))
    posts_path = DATA / 'posts.json'
    posts = json.loads(posts_path.read_text(encoding='utf-8'))
    by_id = {str(p['id']): p for p in posts}
    added = 0
    built: list[dict] = []
    for entry in manifest:
        rec = _record(entry)
        if not rec:
            continue
        built.append(rec)
        if str(rec['id']) not in by_id:
            added += 1
        by_id[str(rec['id'])] = rec
    if not built:
        return 0
    merged = list(by_id.values())
    merged.sort(key=lambda x: x.get('date', ''), reverse=True)
    posts_path.write_text(
        json.dumps(merged, ensure_ascii=False, indent=2) + '\n',
        encoding='utf-8',
    )
    _patch_known_cats(posts_path, built)
    _patch_category_overrides(manifest)
    print(f'sync_slug_articles: {len(built)} slug article(s), {added} new in posts.json')
    return len(built)


def main():
    n = apply()
    if not n:
        raise SystemExit('nothing synced')


if __name__ == '__main__':
    main()