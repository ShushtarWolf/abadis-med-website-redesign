#!/usr/bin/env python3
"""Pack data/chatbot-rag/corpus.jsonl into small per-language indexes for the browser.

Writes site/assets/chatbot/rag/rag-fa.json, rag-en.json, rag-ar.json. chatbot.js lazy-loads
only the shard it needs (same origin, no CDN, works with international internet cut).

Format: {"v": version, "u": [url...], "t": [title...],
         "d": [[url_idx, title_idx, type, date, heading, text], ...]}
type: a=article n=news p=product f=faq b=about g=page. text is trimmed to a short
passage at a sentence boundary; the browser tokenises it with the same fold as the index.

Usage: python3 tools/chatbot-rag/build_rag_corpus.py && python3 tools/chatbot-rag/build_rag_index.py
"""
from __future__ import annotations

import gzip
import json
import re
from collections import OrderedDict, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CORPUS = ROOT / 'data/chatbot-rag/corpus.jsonl'
OUT = ROOT / 'site/assets/chatbot/rag'
VERSION = '20261217'
TYPES = {'article': 'a', 'news': 'n', 'product': 'p', 'faq': 'f', 'about': 'b', 'page': 'g'}
CAP_CHUNKS = {'a': 5, 'n': 3, 'p': 12, 'f': 40, 'b': 12, 'g': 4}
CAP_TEXT = {'a': 380, 'n': 320, 'p': 520, 'f': 600, 'b': 520, 'g': 360}
SKIP_URL = re.compile(r'(/3d-sketches/|/chatbot-demo/|/seed-slingshot/|/404|/hero-|-options/|/concept|/test)')


def trim(text: str, cap: int) -> str:
    text = re.sub(r'\s+', ' ', text).strip()
    if len(text) <= cap:
        return text
    cut = text[:cap]
    ends = [m.end() for m in re.finditer(r'[.!؟?](\s|$)', cut)]
    if ends and ends[-1] > cap * 0.45:
        return cut[:ends[-1]].strip()
    return re.sub(r'\s+\S*$', '', cut) + '…'


def main():
    rows = [json.loads(line) for line in CORPUS.open(encoding='utf8')]
    OUT.mkdir(parents=True, exist_ok=True)
    by_lang = defaultdict(list)
    for r in rows:
        t = TYPES.get(r['type'])
        if not t or SKIP_URL.search(r['url']):
            continue
        by_lang[r['lang']].append((t, r))
    report = {}
    for lang, items in by_lang.items():
        urls, titles = OrderedDict(), OrderedDict()
        per_page = defaultdict(int)
        docs = []
        for t, r in items:
            key = r['url']
            if per_page[key] >= CAP_CHUNKS[t]:
                continue
            per_page[key] += 1
            ui = urls.setdefault(r['url'], len(urls))
            ti = titles.setdefault(r['title'], len(titles))
            docs.append([ui, ti, t, r.get('date', ''), r.get('heading', '')[:90], trim(r['text'], CAP_TEXT[t])])
        data = {'v': VERSION, 'u': list(urls), 't': list(titles), 'd': docs}
        raw = json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode('utf8')
        (OUT / ('rag-%s.json' % lang)).write_bytes(raw)
        report[lang] = {'docs': len(docs), 'pages': len(urls), 'bytes': len(raw), 'gzip_bytes': len(gzip.compress(raw, 6))}
    print(json.dumps(report, indent=1))


if __name__ == '__main__':
    main()
