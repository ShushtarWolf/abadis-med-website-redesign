#!/usr/bin/env python3
"""Remove internal/editor notes from the chatbot knowledge base so they can never be shown.

Edits site/assets/data/abadis-knowledge-base.json in place and rewrites the identical
embedded copy site/assets/chatbot/kb-fallback.js. Only display strings are touched:
parentheticals and sentences that mention file names, HTML attributes or editor notes
(e.g. "data-impact-stat", "about_copy.json", "This knowledge base does not treat...").
Facts are not changed. Idempotent. Prints what it removed.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
KB = ROOT / 'site/assets/data/abadis-knowledge-base.json'
FB = ROOT / 'site/assets/chatbot/kb-fallback.js'
SKIP_KEYS = {'id', 'url', 'urls', 'links', 'keywords', 'family_ids', 'slug', 'status', 'source', 'source_of_truth',
             'not_used', 'note', 'notes', 'constants_note', 'usd_source', 'co2_decision', 'active_centres_note',
             'outputs', 'formulas', 'architecture'}
PAREN = re.compile(r'\s*[(（][^()（）]*(data-impact-stat|\.json|kb-fallback|معیار فعلی نیستند|are not the current|not current figures|ليست المعيار|مرجع نهایی|Canonical Source of Truth)[^()（）]*[)）]', re.I)
SENT = re.compile(r'[^.\n•]*(about_copy\.json|Live About page|knowledge base does not treat|This knowledge base|not the founding year on the current|data-impact-stat|عدد ۶۱۲ شمارنده|not 612|وليس 612)[^.\n•]*\.?', re.I)


def clean(s, log):
    t = PAREN.sub('', s)
    t = SENT.sub('', t)
    t = re.sub(r'[ \t]{2,}', ' ', t).replace(' .', '.').strip() if t != s else s
    if t != s:
        log.append((s[:80], t[:80]))
    return t


def walk(o, log, key=''):
    if isinstance(o, dict):
        return {k: (v if k in SKIP_KEYS else walk(v, log, k)) for k, v in o.items()}
    if isinstance(o, list):
        return [walk(v, log, key) for v in o]
    if isinstance(o, str):
        return clean(o, log)
    return o


# Hand-written replacements for the founding chunk, whose text mixed facts and editor notes.
FOUNDING = {
    'fa': 'شرکت مخازن طبی آبادیس در سال ۱۳۹۶ (۲۰۱۷ میلادی) تأسیس شد و کارخانه از سال ۱۳۹۷ آغاز به کار کرد.',
    'en': 'Abadis Medical was established in 1396 SH (2017); the factory started in 1397 SH (2018).',
    'ar': 'تأسست خزانات آباديس الطبية عام ١٣٩٦ هـ.ش (٢٠١٧)، وبدأ المصنع العمل عام ١٣٩٧ (٢٠١٨).',
}


def main():
    raw = KB.read_text(encoding='utf8')
    data = json.loads(raw)
    log = []
    for c in data.get('chunks', []):
        if c.get('id') == 'founding' and isinstance(c.get('text'), dict):
            for k, v in FOUNDING.items():
                if c['text'].get(k) != v:
                    log.append((str(c['text'].get(k))[:80], v[:80]))
                    c['text'][k] = v
    out = walk(data, log)
    indent = 2 if raw.startswith('{\n  ') else None
    text = json.dumps(out, ensure_ascii=False, indent=indent)
    KB.write_text(text + ('\n' if raw.endswith('\n') else ''), encoding='utf8')
    fb = FB.read_text(encoding='utf8')
    head = fb[:fb.index('{')]
    tail = fb[fb.rindex('}') + 1:]
    FB.write_text(head + text + tail, encoding='utf8')
    print('changed strings:', len(log))
    for a, b in log:
        print(' -', a, '=>', b)


if __name__ == '__main__':
    main()
