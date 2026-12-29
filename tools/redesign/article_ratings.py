"""Native star ratings for live articles with a valid stored average.

Reads only the ``ratings`` list in ``data/article_ratings.json``.
``redirected_old_posts`` and ``no_live_page`` are never shown and never
added to schema. A count below 1, or an average outside 1 to 5, is skipped
the same way: no widget and no AggregateRating.

Review snippets do not allow AggregateRating on Article. The rating lives
on a sibling CreativeWorkSeries node in the same @graph. The Article node
itself has no aggregateRating.

Voting is off unless ``VOTE_ENDPOINT`` is a non-empty base URL. Empty
means the widget is display-only: no vote buttons and no request. The value
may include a path and has no trailing slash. The page then calls
``<endpoint>/ratings/<slug>`` and ``<endpoint>/vote``. There is no
build-time request.

``site/liara_nginx.conf`` proxies ``/rating/`` and does not send a
Content-Security-Policy. The widget is same-origin, so a future
``connect-src 'self'`` covers it. This module does not add a CSP.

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

# Base URL for live votes. Empty string keeps the widget display-only.
# No trailing slash. A path prefix is kept: the widget requests
# <endpoint>/ratings/<slug> and <endpoint>/vote. No build-time request.
#
# The nginx configs under site/ do not send Content-Security-Policy.
# Same-origin /rating is covered by connect-src 'self' if a CSP is added later.
VOTE_ENDPOINT = 'https://abadis-med.com/rating'

# Cache-bust for site.css and site.js on pages that received the widget.
ASSET_VERSION = '20261212w'
# Query on pages with no widget. JS is bumped with the form delivery change.
UNRATED_CSS = '20261205e'
UNRATED_JS = '20261229f'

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
_SKIPPED = None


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


def rating_is_shown(votes, avg):
    """True only for a real count of at least 1 and an average from 1 to 5."""
    if isinstance(votes, bool) or not isinstance(votes, int) or votes < 1:
        return False
    if isinstance(avg, bool) or not isinstance(avg, (int, float)):
        return False
    if avg < 1 or avg > 5:
        return False
    return True


def _load():
    data = json.loads(DATA_PATH.read_text(encoding='utf-8'))
    rows = data.get('ratings')
    if not isinstance(rows, list) or len(rows) != 104:
        raise SystemExit('article ratings: expected 104 live articles in ratings')
    out = {}
    skipped = []
    for row in rows:
        path = norm_path(row.get('url') or '')
        votes = row.get('votes')
        avg = row.get('avg')
        if path in out or any(item['path'] == path for item in skipped):
            raise SystemExit('article ratings: duplicate path ' + path)
        if not rating_is_shown(votes, avg):
            skipped.append({'path': path, 'votes': votes, 'avg': avg})
            continue
        out[path] = {'votes': votes, 'avg': float(avg), 'sum': row.get('sum')}
    return out, skipped


def _ensure():
    global _BY_PATH, _SKIPPED
    if _BY_PATH is None:
        _BY_PATH, _SKIPPED = _load()


def ratings_by_path():
    _ensure()
    return _BY_PATH


def skipped_ratings():
    """Source rows with a count below 1 or an average outside 1 to 5. Not shown."""
    _ensure()
    return _SKIPPED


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
    """Five fills from the right for an average already inside 1 to 5."""
    return [max(0.0, min(1.0, float(avg) - i)) for i in range(5)]


def _stars(avg, interactive=False):
    parts = []
    for i, fill in enumerate(_fills(avg)):
        fg = ''
        if fill > 0:
            style = ''
            if fill < 0.999:
                left = f'{(1 - fill) * 100:.2f}'.rstrip('0').rstrip('.')
                clip = f'inset(0 0 0 {left}%)'
                style = f' style="-webkit-clip-path:{clip};clip-path:{clip}"'
            fg = f'<span class="art-rate-fg"{style}>{_star_svg("art-rate-on")}</span>'
        elif interactive:
            fg = f'<span class="art-rate-fg" style="display:none">{_star_svg("art-rate-on")}</span>'
        if interactive:
            label = fa_digits(i + 1)
            parts.append(
                f'<button type="button" class="art-rate-star" data-vote="{i + 1}" '
                f'aria-label="{label} از ۵" aria-disabled="true" tabindex="-1">'
                f'{_star_svg("art-rate-bg")}{fg}</button>'
            )
        else:
            parts.append(f'<span class="art-rate-star">{_star_svg("art-rate-bg")}{fg}</span>')
    return ''.join(parts)


def render_widget(rec, endpoint=None):
    """Unindented widget. Stars stay display-only unless endpoint is a base URL."""
    if endpoint is None:
        endpoint = VOTE_ENDPOINT
    endpoint = (endpoint or '').strip().rstrip('/')
    avg_fa = format_avg(rec['avg'])
    count_fa = format_count(rec['votes'])
    if not endpoint:
        return (
            '<!-- art-rate -->\n'
            '<section class="art-rate" dir="rtl" lang="fa">\n'
            '<p class="art-rate-kicker">میانگین امتیاز</p>\n'
            '<div class="art-rate-row">\n'
            f'<div class="art-rate-stars" aria-hidden="true">{_stars(rec["avg"])}</div>\n'
            f'<p class="art-rate-score"><strong>{avg_fa}</strong> <span>از ۵</span></p>\n'
            '</div>\n'
            f'<p class="art-rate-count">{count_fa} رأی</p>\n'
            '</section>\n'
            '<!-- /art-rate -->'
        )
    safe = html.escape(endpoint, quote=True)
    return (
        '<!-- art-rate -->\n'
        f'<section class="art-rate" dir="rtl" lang="fa" data-vote-endpoint="{safe}">\n'
        '<p class="art-rate-kicker">میانگین امتیاز</p>\n'
        '<div class="art-rate-row">\n'
        f'<div class="art-rate-stars" role="radiogroup" aria-label="امتیاز شما">{_stars(rec["avg"], interactive=True)}</div>\n'
        f'<p class="art-rate-score"><strong>{avg_fa}</strong> <span>از ۵</span></p>\n'
        '</div>\n'
        f'<p class="art-rate-count">{count_fa} رأی</p>\n'
        '<p class="art-rate-status" role="status"></p>\n'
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


def series_node(target, rec):
    """Review-snippet rating. AggregateRating is not valid on Article."""
    return {
        '@type': 'CreativeWorkSeries',
        'name': target.get('headline') or target.get('name') or '',
        'url': target.get('url') or '',
        'aggregateRating': aggregate_dict(rec),
    }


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
    target.pop('aggregateRating', None)
    series = series_node(target, rec)
    rebuilt = []
    placed = False
    for node in nodes:
        if isinstance(node, dict) and node.get('@type') == 'CreativeWorkSeries' and 'aggregateRating' in node:
            if not placed:
                rebuilt.append(series)
                placed = True
            continue
        rebuilt.append(node)
    if not placed:
        rebuilt.append(series)
    if isinstance(graph, list):
        data['@graph'] = rebuilt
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
        r'\g<1>' + UNRATED_JS,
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


def strip_rating(text):
    """Remove a previously written widget and AggregateRating. Leave every other byte."""
    text = re.sub(r'\n[ \t]*<!-- art-rate -->.*?<!-- /art-rate -->', '', text, count=1, flags=re.S)
    match = _LD_RE.search(text)
    if match:
        try:
            data = json.loads(match.group(2))
        except json.JSONDecodeError:
            data = None
        graph = data.get('@graph') if isinstance(data, dict) else None
        nodes = graph if isinstance(graph, list) else ([data] if isinstance(data, dict) else [])
        changed = False
        rebuilt = []
        for node in nodes:
            if not isinstance(node, dict):
                rebuilt.append(node)
                continue
            if node.get('@type') == 'CreativeWorkSeries' and 'aggregateRating' in node:
                changed = True
                continue
            if node.get('@type') in ARTICLE_TYPES and 'aggregateRating' in node:
                node.pop('aggregateRating')
                changed = True
            rebuilt.append(node)
        if changed and isinstance(graph, list):
            data['@graph'] = rebuilt
            blob = json.dumps(data, ensure_ascii=False).replace('</', '<\\/')
            text = text[:match.start(2)] + blob + text[match.end(2):]
    text = text.replace(
        f'assets/css/site.css?v={ASSET_VERSION}',
        f'assets/css/site.css?v={UNRATED_CSS}',
    )
    text = re.sub(
        r'(assets/js/site\.js\?v=)[^"\']+',
        r'\g<1>' + UNRATED_JS,
        text,
        count=1,
    )
    return text


def apply():
    """Write the widget and AggregateRating onto articles with a valid rating."""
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
    for item in skipped_ratings():
        fp = site / item['path'].strip('/') / 'index.html'
        if not fp.is_file():
            continue
        original = fp.read_text(encoding='utf-8')
        updated = strip_rating(original)
        if updated != original:
            fp.write_text(updated, encoding='utf-8')
            written += 1
    print(f'article ratings: {len(rows)} shown, {len(skipped_ratings())} skipped, {written} pages written')
    return len(rows)


if __name__ == '__main__':
    apply()
