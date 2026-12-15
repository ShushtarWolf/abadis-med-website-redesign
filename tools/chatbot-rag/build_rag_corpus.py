#!/usr/bin/env python3
"""Build a cleaned, chunked, language-tagged RAG corpus from the static site.

Read-only on site/. Writes data/chatbot-rag/ (NOT under site/, so it is never deployed):
  corpus.jsonl   one chunk per line (display text + folded index text + source URL)
  report.json    counts per type/lang, skipped stubs, redaction hits

Sources: every URL in site/sitemap.xml whose page is a real page (not a meta-refresh
stub, not noindex), plus the structured FAQ / contact / company blocks of
site/assets/data/abadis-knowledge-base.json. Nothing is translated or invented.

Usage:  python3 tools/chatbot-rag/build_rag_corpus.py [--out data/chatbot-rag]
Stdlib only. No network. No cost.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fa_text import clean_display, detect_lang, fold  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
KB = SITE / 'assets/data/abadis-knowledge-base.json'

SKIP_TAGS = {'script', 'style', 'nav', 'header', 'footer', 'form', 'svg', 'noscript', 'button',
             'select', 'option', 'iframe', 'template', 'aside'}
BLOCK_TAGS = {'p', 'li', 'td', 'th', 'blockquote', 'figcaption', 'dt', 'dd', 'div', 'tr', 'br'}
HEAD_TAGS = {'h1', 'h2', 'h3', 'h4'}

# Company rules decided by the bosses (see chat history): never publish these through the bot.
REDACT = [
    ('extension', re.compile(r'(داخلی|داخلى|extension|ext\.?|تحويلة|تحویلة)\s*[:：]?\s*[\d۰-۹٠-٩]{2,5}', re.I)),
    ('market_split_78_63', re.compile(r'(78|۷۸|٧٨)\s*(%|٪|درصد)?[^.\n]{0,60}(63|۶۳|٦٣)\s*(%|٪|درصد)')),
    ('dev_note', re.compile(r'about_copy\.json|Live About page|knowledge base does not treat|source_of_truth|canonical-1405', re.I)),
]

MAX_CHUNK = 1100   # characters of display text per chunk (Persian words are short)
MIN_CHUNK = 120


class Extract(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_main = 0
        self.skip = 0
        self.title = ''
        self._in_title = False
        self._in_head = None
        self.blocks = []   # (kind, text)
        self._buf = []
        self.ldjson = []
        self._in_ld = False
        self.meta = {}
        self._main_seen = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'title':
            self._in_title = True
        elif tag == 'meta':
            k = a.get('property') or a.get('name') or a.get('http-equiv')
            if k:
                self.meta[k.lower()] = a.get('content', '')
        elif tag == 'link' and a.get('rel') == 'canonical':
            self.meta['canonical'] = a.get('href', '')
        elif tag == 'script' and 'ld+json' in (a.get('type') or ''):
            self._in_ld = True
            return
        if tag == 'main':
            self.in_main += 1
            self._main_seen = True
        if tag in SKIP_TAGS:
            self.skip += 1
            return
        if self.skip or not (self.in_main):
            return
        if tag in HEAD_TAGS:
            self._flush()
            self._in_head = tag
        elif tag in BLOCK_TAGS:
            self._flush()

    def handle_endtag(self, tag):
        if tag == 'title':
            self._in_title = False
        if tag == 'script' and self._in_ld:
            self._in_ld = False
            return
        if tag in SKIP_TAGS:
            self.skip = max(0, self.skip - 1)
            return
        if tag == 'main':
            self._flush()
            self.in_main = max(0, self.in_main - 1)
        if self.skip or not self.in_main:
            return
        if tag in HEAD_TAGS:
            self._flush(head=tag)
            self._in_head = None
        elif tag in BLOCK_TAGS:
            self._flush()

    def handle_data(self, data):
        if self._in_title:
            self.title += data
        elif self._in_ld:
            self.ldjson.append(data)
        elif self.in_main and not self.skip:
            self._buf.append(data)

    def _flush(self, head=None):
        t = re.sub(r'\s+', ' ', ''.join(self._buf)).strip()
        self._buf = []
        if t:
            self.blocks.append((head or ('h' if self._in_head else 'p'), t))


def ld_types(ld_chunks):
    out = set()
    for raw in ld_chunks:
        try:
            d = json.loads(raw)
        except Exception:
            continue
        stack = [d]
        while stack:
            x = stack.pop()
            if isinstance(x, dict):
                t = x.get('@type')
                if isinstance(t, str):
                    out.add(t)
                elif isinstance(t, list):
                    out.update(t)
                stack.extend(x.values())
            elif isinstance(x, list):
                stack.extend(x)
    return out


LISTING = re.compile(r'(آخرین-اخبار|latest-news|/news/?$|/articles/?$|/academy/?$|/blog/?$|/category/|/tag/|/author/|/page/\d+|مقالات/?$|/archive)')
DEALERS = re.compile(r'(_citynmg|لیست-نمایندگان|representatives|قائمة-الممثلين|/dealers)')


def ld_date(ld_chunks):
    for raw in ld_chunks:
        m = re.search(r'"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})', raw)
        if m:
            return m.group(1)
    return ''


def classify(path: str, types: set, kb_url_type: dict) -> str:
    p = unquote(path)
    if DEALERS.search(p):
        return 'dealers'
    if LISTING.search(p):
        return 'listing'
    if re.search(r'/(faq|faqs)/?$|پرسش-های-متداول|سوالات-متداول', p):
        return 'faq'
    if re.search(r'/(about|about-us)/?$|درباره-ما|/عنوان/?$', p):
        return 'about'
    if '/products/' in p or p.rstrip('/').endswith('/products'):
        return 'product'
    if '/news/' in p:
        return 'news'
    if types & {'NewsArticle'}:
        return 'news'
    if types & {'Article', 'BlogPosting'}:
        return 'article'
    return kb_url_type.get(p.rstrip('/'), 'page')


def chunk_blocks(title, blocks):
    """Group blocks by heading, then pack paragraphs up to MAX_CHUNK."""
    sections, cur_head, cur = [], title, []
    for kind, text in blocks:
        if kind.startswith('h') and kind != 'p':
            if cur:
                sections.append((cur_head, cur))
            cur_head, cur = text, []
        else:
            cur.append(text)
    if cur:
        sections.append((cur_head, cur))
    out = []
    for head, paras in sections:
        buf = ''
        for para in paras:
            if len(para) > MAX_CHUNK:
                # split long paragraph on sentence ends
                parts = re.split(r'(?<=[.!؟?۔])\s+', para)
            else:
                parts = [para]
            for part in parts:
                if buf and len(buf) + len(part) + 1 > MAX_CHUNK:
                    out.append((head, buf))
                    buf = ''
                buf = (buf + ' ' + part).strip()
        if buf:
            out.append((head, buf))
    # merge tiny tails into previous chunk with same heading
    merged = []
    for head, text in out:
        if merged and len(text) < MIN_CHUNK and merged[-1][0] == head and len(merged[-1][1]) + len(text) < MAX_CHUNK * 1.3:
            merged[-1] = (head, merged[-1][1] + ' ' + text)
        else:
            merged.append((head, text))
    return merged


_WPML = re.compile(r'\[:(?:fa|en|ar)?\]')


def strip_wpml(t: str) -> str:
    return _WPML.sub(' ', t)


def script_lang(text: str, fallback: str) -> str:
    ar = len(re.findall(r'[\u0600-\u06ff]', text))
    la = len(re.findall(r'[A-Za-z]', text))
    if ar + la < 30:
        return fallback
    return 'en' if la > ar * 2 else ('fa' if fallback == 'en' and ar > la * 2 else fallback)


_META = re.compile(r'(خبر|مقاله)?\s*[۰-۹\d]{1,2}\s+(فروردین|اردیبهشت|خرداد|تیر|مرداد|شهریور|مهر|آبان|آذر|دی|بهمن|اسفند)\s+[۰-۹\d]{4}\s*زمان مطالعه\s*:?\s*[۰-۹\d]+\s*دقیقه|Reading time\s*:?\s*[۰-۹\d]+\s*minutes?|زمان مطالعه\s*:?\s*[۰-۹\d]+\s*دقیقه|مدة القراءة\s*:?\s*[۰-۹٠-٩\d]+\s*دقائق?')


def strip_meta(t: str) -> str:
    return _META.sub(' ', t)


def redact(text: str, hits: Counter):
    """Drop whole sentences that hit a company rule. Returns cleaned text or '' if nothing is left."""
    keep = []
    for s in re.split(r'(?<=[.!؟?])\s+', text):
        bad = [name for name, rx in REDACT if rx.search(s)]
        if bad:
            for b in bad:
                hits[b] += 1
            continue
        keep.append(s)
    return ' '.join(keep).strip()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=str(ROOT / 'data/chatbot-rag'))
    args = ap.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)

    sm = (SITE / 'sitemap.xml').read_text(encoding='utf8')
    locs = re.findall(r'<loc>([^<]+)</loc>', sm)

    kb = json.loads(KB.read_text(encoding='utf8'))
    kb_url_type = {}
    for c in kb['chunks']:
        sec = {'academy': 'article', 'news': 'news', 'faq': 'faq', 'company': 'about', 'catalog': 'product'}.get(c['section'])
        if sec:
            for u in c['url'].values():
                kb_url_type.setdefault(unquote(u.split('#')[0]).rstrip('/'), sec)

    report = Counter()
    skipped = []
    seen_hash = set()
    redact_hits = Counter()
    rows = []
    for loc in locs:
        path = unquote(urlparse(loc).path)
        f = SITE / path.lstrip('/') / 'index.html'
        if not f.exists():
            report['skip_missing_file'] += 1
            skipped.append((path, 'missing file'))
            continue
        html = f.read_text(encoding='utf8', errors='replace')
        p = Extract()
        p.feed(html)
        robots = p.meta.get('robots', '')
        if 'refresh' in p.meta or 'noindex' in robots:
            report['skip_stub_or_noindex'] += 1
            skipped.append((path, 'refresh/noindex'))
            continue
        # drop breadcrumb trails ("خانه › آخرین اخبار › ...") that would pollute snippets
        p.blocks = [(k, t) for k, t in p.blocks if not ('›' in t and len(t) < 260)]
        if not p.blocks:
            report['skip_empty'] += 1
            skipped.append((path, 'no main text'))
            continue
        h1 = next((t for k, t in p.blocks if k == 'h1'), '') or re.sub(r'\s*\|.*$', '', p.title).strip()
        types = ld_types(p.ldjson)
        typ = classify(path, types, kb_url_type)
        lang = detect_lang(path)
        date = p.meta.get('article:published_time', '')[:10] or ld_date(p.ldjson)
        chunks = chunk_blocks(h1, p.blocks)
        n = 0
        for head, text in chunks:
            text = redact(clean_display(strip_meta(strip_wpml(text))), redact_hits)
            if len(text) < 40:
                continue
            h = hashlib.sha1(fold(text).encode()).hexdigest()[:12]
            if h in seen_hash:
                report['dup_chunk_dropped'] += 1
                continue
            seen_hash.add(h)
            n += 1
            rows.append({
                'id': '%s#%d' % (hashlib.sha1(path.encode()).hexdigest()[:8], n),
                'type': typ, 'lang': script_lang(text, lang), 'url': path, 'title': clean_display(h1),
                'heading': clean_display(head) if head != h1 else '',
                'date': date,
                'text': text,
                'text_norm': fold(h1 + ' ' + (head if head != h1 else '') + ' ' + text),
            })
        report['pages_indexed'] += 1
        report['pages_%s_%s' % (typ, lang)] += 1

    # Structured blocks from the existing KB (FAQ, contact). FA text is the source of truth.
    for fq in kb.get('faq', []):
        for lang in ('fa',):
            q, a = fq.get('question'), fq.get('answer')
            if isinstance(q, dict):
                q, a = q.get(lang), a.get(lang) if isinstance(a, dict) else a
            if not q or not a:
                continue
            a = redact(clean_display(str(a)), redact_hits)
            if not a:
                continue
            u = fq.get('url')
            u = u.get(lang) if isinstance(u, dict) else u
            rows.append({'id': 'faq-' + str(fq.get('id')), 'type': 'faq', 'lang': lang, 'url': u or '/پرسش-های-متداول/',
                         'title': clean_display(str(q)), 'heading': '', 'date': '', 'text': a,
                         'text_norm': fold(str(q) + ' ' + a)})
            report['faq_structured'] += 1

    with (out / 'corpus.jsonl').open('w', encoding='utf8') as fh:
        for r in rows:
            fh.write(json.dumps(r, ensure_ascii=False) + '\n')
    summary = {
        'chunks': len(rows),
        'chars': sum(len(r['text']) for r in rows),
        'by_type_lang': dict(Counter('%s/%s' % (r['type'], r['lang']) for r in rows)),
        'counters': dict(report),
        'redaction_hits': dict(redact_hits),
        'skipped_examples': skipped[:25],
        'skipped_total': len(skipped),
    }
    (out / 'report.json').write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding='utf8')
    print(json.dumps({k: summary[k] for k in ('chunks', 'chars', 'by_type_lang', 'redaction_hits', 'skipped_total')}, ensure_ascii=False, indent=1))
    print(json.dumps(summary['counters'], ensure_ascii=False))


if __name__ == '__main__':
    main()
