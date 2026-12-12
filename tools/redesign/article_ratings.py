"""Native star ratings for the 104 live articles.

Reads only the ``ratings`` list in ``data/article_ratings.json``.
``redirected_old_posts`` and ``no_live_page`` are never shown and never
added to schema.

Voting is off unless ``VOTE_ENDPOINT`` is a non-empty URL. Empty means the
widget is display-only: no vote buttons and no request. Set that one value
to the POST URL and regenerate to turn voting on. There is no backend here.

Run: python3 tools/redesign/article_ratings.py
``build.py`` calls ``apply()`` after URL migration so the live paths match.
"""
from __future__ import annotations

import html
import json
import re
import unicodedata
import urllib.parse
from pathlib import Path

# Voting POST endpoint. Empty string turns voting OFF (display-only).
# Set this to the approved POST URL to turn voting on, then regenerate.
VOTE_ENDPOINT = ''

# Cache-bust for site.css and site.js on pages that received the widget.
ASSET_VERSION = '20261212r'

ROOT = Path(__file__).resolve().parent
DATA_PATH = ROOT / 'data' / 'article_ratings.json'
ARTICLE_TYPES = ('Article', 'NewsArticle', 'BlogPosting')
STAR_PATH = 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z'
_FA_DIGITS = str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹')
_BLOCK_RE = re.compile(r'[ \t]*<!-- art-rate -->.*?<!-- /art-rate -->', re.S)
_LD_RE = re.compile(
    r'(<script type="application/ld\+json" data-abadis-ld>)(.*?)(</script>)',
    re.S,
)
_BY_PATH = None


def norm_path(url):
    """Site path with a leading and trailing slash, NFC, query stripped."""
    raw = (url or '').strip()
    path = urllib.parse.urlsplit(raw).path if '://' in raw else raw
    path = unicodedata.normalize('NFC', urllib.parse.unquote(path))
    if not path.startswith('/'):
        path = '/' + path
    if len(path) > 1 and not path.endswith('/'):
        path += '/'
    return path


def _load():
    data = json.loads(DATA_PATH.read_text(encoding='utf-8'))
    rows = data.get('ratings')
    if not isinstance(rows, list) or len(rows) != 104:
        raise SystemExit('article ratings: expected 104 live articles in ratings')
    out = {}
    for row in rows:
        path = norm_path(row.get('url') or '')
        votes = row.get('votes')
        avg = row.get('avg')
        if path in out:
            raise SystemExit('article ratings: duplicate path ' + path)
        if not isinstance(votes, int) or votes < 1:
            raise SystemExit('article ratings: bad vote count for ' + path)
        if isinstance(avg, bool) or not isinstance(avg, (int, float)):
            raise SystemExit('article ratings: bad average for ' + path)
        out[path] = {'votes': votes, 'avg': float(avg), 'sum': row.get('sum')}
    return out


def ratings_by_path():
    global _BY_PATH
    if _BY_PATH is None:
        _BY_PATH = _load()
    return _BY_PATH


def lookup(url):
    if not url:
        return None
    return ratings_by_path().get(norm_path(url))


def aggregate_dict(rec):
    """Schema.org AggregateRating. Only the real average and vote count."""
    return {
        '@type': 'AggregateRating',
        'ratingValue': rec['avg'],
        'ratingCount': rec['votes'],
        'bestRating': 5,
        'worstRating': 1,
    }


def aggregate_for_url(url):
    rec = lookup(url)
    return aggregate_dict(rec) if rec else None


def fa_digits(value):
    return str(value).translate(_FA_DIGITS)


def format_avg(avg):
    """Persian digits and the Persian decimal separator, same precision as the data."""
    return fa_digits(json.dumps(avg)).replace('.', '\u066b')


def format_count(votes):
    grouped = f'{int(votes):,}'.replace(',', '\u066c')
    return fa_digits(grouped)


def _star_svg(cls):
    return (
        f'<svg class="{cls}" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">'
        f'<path fill="currentColor" d="{STAR_PATH}"/></svg>'
    )


def _fills(avg):
    """Five fills from the right. The graphic stops at 5 even if the stored average is higher."""
    capped = min(5.0, max(0.0, float(avg)))
    return [max(0.0, min(1.0, capped - i)) for i in range(5)]


def _stars(avg):
    parts = []
    for fill in _fills(avg):
        fg = ''
        if fill > 0:
            style = ''
            if fill < 0.999:
                left = f'{(1 - fill) * 100:.2f}'.rstrip('0').rstrip('.')
                clip = f'inset(0 0 0 {left}%)'
                style = f' style="-webkit-clip-path:{clip};clip-path:{clip}"'
            fg = f'<span class="art-rate-fg"{style}>{_star_svg("art-rate-on")}</span>'
        parts.append(f'<span class="art-rate-star">{_star_svg("art-rate-bg")}{fg}</span>')
    return ''.join(parts)


def render_widget(rec, endpoint=None):
    """Unindented widget. No vote controls unless endpoint is a non-empty URL."""
    if endpoint is None:
        endpoint = VOTE_ENDPOINT
    endpoint = (endpoint or '').strip()
    avg_fa = format_avg(rec['avg'])
    count_fa = format_count(rec['votes'])
    vote = ''
    attrs = ''
    if endpoint:
        safe = html.escape(endpoint, quote=True)
        attrs = f' data-vote-endpoint="{safe}"'
        buttons = []
        for n in range(1, 6):
            label = fa_digits(n)
            buttons.append(
                f'<button type="button" data-vote="{n}" aria-label="{label} از ۵">{label}</button>'
            )
        vote = (
            '\n<div class="art-rate-vote">'
            '\n<p class="art-rate-vote-label" id="art-rate-vote-label">امتیاز شما</p>'
            '\n<div class="art-rate-vote-row" role="group" aria-labelledby="art-rate-vote-label">'
            + ''.join(buttons) +
            '</div>'
            '\n<p class="art-rate-status" role="status"></p>'
            '\n</div>'
        )
    return (
        '<!-- art-rate -->\n'
        f'<section class="art-rate" dir="rtl" lang="fa"{attrs}>\n'
        '<p class="art-rate-kicker">میانگین امتیاز</p>\n'
        '<div class="art-rate-row">\n'
        f'<div class="art-rate-stars" aria-hidden="true">{_stars(rec["avg"])}</div>\n'
        f'<p class="art-rate-score"><strong>{avg_fa}</strong> <span>از ۵</span></p>\n'
        '</div>\n'
        f'<p class="art-rate-count">{count_fa} رأی</p>'
        f'{vote}\n'
        '</section>\n'
        '<!-- /art-rate -->'
    )


def widget_block(url, endpoint=None):
    """Indented widget for a page URL, or '' when that URL has no live rating."""
    rec = lookup(url)
    if not rec:
        return ''
    raw = render_widget(rec, endpoint)
    return '\n'.join('    ' + line for line in raw.split('\n'))


def _patch_jsonld(text, rec):
    match = _LD_RE.search(text)
    if not match:
        raise SystemExit('article ratings: missing JSON-LD')
    try:
        data = json.loads(match.group(2))
    except json.JSONDecodeError as exc:
        raise SystemExit('article ratings: JSON-LD did not parse') from exc
    graph = data.get('@graph') if isinstance(data, dict) else None
    nodes = graph if isinstance(graph, list) else [data]
    target = None
    for node in nodes:
        if isinstance(node, dict) and node.get('@type') in ARTICLE_TYPES:
            target = node
            break
    if target is None:
        raise SystemExit('article ratings: no Article node in JSON-LD')
    target['aggregateRating'] = aggregate_dict(rec)
    blob = json.dumps(data, ensure_ascii=False).replace('</', '<\\/')
    return text[:match.start(2)] + blob + text[match.end(2):]


def _patch_widget(text, rec, endpoint=None):
    raw = render_widget(rec, endpoint)
    indented = '\n'.join('    ' + line for line in raw.split('\n'))
    if '<!-- art-rate -->' in text:
        new, n = _BLOCK_RE.subn(indented, text, count=1)
        if n != 1:
            raise SystemExit('article ratings: widget marker was not replaced')
        return new
    article = re.search(r'<article class="article prose[^"]*">.*?</article>', text, re.S)
    if not article:
        raise SystemExit('article ratings: article element missing')
    return text[:article.end()] + '\n' + indented + text[article.end():]


def _bump_assets(text):
    text, n_css = re.subn(
        r'(assets/css/site\.css\?v=)[^"\']+',
        r'\g<1>' + ASSET_VERSION,
        text,
        count=1,
    )
    text, n_js = re.subn(
        r'(assets/js/site\.js\?v=)[^"\']+',
        r'\g<1>' + ASSET_VERSION,
        text,
        count=1,
    )
    if n_css != 1 or n_js != 1:
        raise SystemExit(f'article ratings: cache-bust css={n_css} js={n_js}')
    return text


def apply_html(text, rec, endpoint=None):
    text = _patch_jsonld(text, rec)
    text = _patch_widget(text, rec, endpoint)
    text = _bump_assets(text)
    return text


def apply():
    """Write the widget and AggregateRating onto the 104 live article pages."""
    site = ROOT.parent.parent / 'site'
    rows = ratings_by_path()
    written = 0
    for path, rec in rows.items():
        fp = site / path.strip('/') / 'index.html'
        if not fp.is_file():
            raise SystemExit('article ratings: missing page ' + path)
        original = fp.read_text(encoding='utf-8')
        updated = apply_html(original, rec)
        if updated != original:
            fp.write_text(updated, encoding='utf-8')
            written += 1
    print(f'article ratings: {len(rows)} live articles, {written} pages written')
    return len(rows)


if __name__ == '__main__':
    apply()
