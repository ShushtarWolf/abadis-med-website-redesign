"""Point every existing redirect at its final 200 URL.

Chains such as /articles/738 -> /معرفی-کیسه-ساکشن/ -> /کیسه-ساکشن-چیست/
and /%3Fp%3D<id> -> /news/<id>/ -> /<slug>/ become one hop. No rule is
added or removed. A target that is not a real 200 page is left as it is.

Run: python3 tools/redesign/redirect_chains.py
url_migrate.write_redirects() calls this after it writes the three files.
"""
from __future__ import annotations

import os
import re
import urllib.parse

RE_REWRITE = re.compile(r'^(rewrite ")(\^.*?)(" ")(.*?)(" permanent;)\s*$')
RE_IF = re.compile(
    r'^(?P<indent>\s*)if \(\$arg_(?P<kind>p|page_id) = "(?P<num>\d+)"\) '
    r'\{ return 301 (?P<target>https://\$host[^;]*); \}'
)
RE_LOC = re.compile(r'^location = (/|/[A-Za-z0-9_-]+/) \{')


def _site():
    import url_migrate
    return url_migrate.SITE


def redirect_key(raw):
    """Decoded path with a trailing slash, or path?query left as written."""
    raw = urllib.parse.unquote(raw or '')
    raw = raw.split('#')[0]
    own = ('https://$host', 'https://abadis-med.com', 'http://$host', 'http://abadis-med.com')
    if raw.startswith('https://') or raw.startswith('http://'):
        for prefix in own:
            if raw.startswith(prefix):
                raw = raw[len(prefix):] or '/'
                break
        else:
            return raw.rstrip('/') or raw
    if '?' in raw:
        path, query = raw.split('?', 1)
        if not path.startswith('/'):
            path = '/' + path
        if path != '/' and not path.endswith('/'):
            path += '/'
        return path + '?' + query
    if not raw.startswith('/'):
        raw = '/' + raw
    if raw != '/' and not raw.endswith('/'):
        raw += '/'
    return raw


def _unescape_nginx(pat):
    return re.sub(r'\\(.)', r'\1', pat or '')


def source_from_pattern(pat):
    body = pat[1:] if pat.startswith('^') else pat
    body = _unescape_nginx(body)
    body = re.sub(r'/\?\$?$', '', body)
    return redirect_key(body)


def encode_path(path):
    return urllib.parse.quote(path, safe='/-_.~')


def _is_generated_slash_rule(target):
    return '$1' in (target or '') or '$is_args' in (target or '')


def _live_page(path):
    """True when path is the final response, not another redirect and not a stub."""
    if path.startswith('http://') or path.startswith('https://'):
        return True
    import url_migrate
    site = _site()
    rel = path.split('?')[0]
    if rel == '/':
        fp = os.path.join(site, 'index.html')
    else:
        folder = os.path.join(site, rel.strip('/'))
        fp = os.path.join(folder, 'index.html')
        if not os.path.isfile(fp) and os.path.isfile(folder):
            return True
    if not os.path.isfile(fp):
        return False
    return not url_migrate.is_stub(fp)


def _published(path, nginx_sources):
    """A page nginx would actually serve. A rewrite source is not a stop."""
    if not path or path.startswith('http://') or path.startswith('https://'):
        return False
    if path in nginx_sources:
        return False
    return _live_page(path)


def _terminals(graph, start, seen=None, origin=None, nginx_sources=None):
    if origin is None:
        origin = start
    if nginx_sources is None:
        nginx_sources = set()
    if seen is None:
        seen = set()
    # Stop on a page nginx serves. A _redirects-only rule must not pull
    # other sources past that page.
    if start != origin and _published(start, nginx_sources):
        return {start}
    if start in seen:
        return set()
    opts = graph.get(start)
    if not opts:
        return {start}
    seen = seen | {start}
    out = set()
    for opt in opts:
        if opt == start:
            continue
        out |= _terminals(graph, opt, seen, origin, nginx_sources)
    return out


def _load_graph(texts):
    """src -> set of dest keys, from _redirects, rewrites and query ifs."""
    graph = {}

    def add(src, dst):
        if not src or not dst or src == dst:
            return
        graph.setdefault(src, set()).add(dst)

    for line in texts['_redirects'].splitlines():
        if not line or line.startswith('#'):
            continue
        parts = line.split()
        if len(parts) < 3 or parts[-1] != '301':
            continue
        add(redirect_key(parts[0]), redirect_key(parts[1]))
    for name in ('liara', 'plain'):
        loc = None
        for line in texts[name].splitlines():
            stripped = line.strip()
            found = RE_LOC.match(stripped)
            if found:
                loc = found.group(1)
                continue
            if stripped.startswith('location '):
                loc = None
            matched = RE_REWRITE.match(stripped)
            if matched and not _is_generated_slash_rule(matched.group(4)):
                add(source_from_pattern(matched.group(2)), redirect_key(matched.group(4)))
            query = RE_IF.match(line)
            if query and loc:
                base = loc if loc.endswith('/') else loc + '/'
                kind = query.group('kind')
                src = base + ('?p=' if kind == 'p' else '?page_id=') + query.group('num')
                add(redirect_key(src), redirect_key(query.group('target')))
    return graph


def _nginx_sources(texts):
    """Paths liara actually rewrites. _redirects-only rules are not included."""
    keys = set()
    text = texts.get('liara') or ''
    loc = None
    for line in text.splitlines():
        stripped = line.strip()
        found = RE_LOC.match(stripped)
        if found:
            loc = found.group(1)
            continue
        if stripped.startswith('location '):
            loc = None
        matched = RE_REWRITE.match(stripped)
        if matched and not _is_generated_slash_rule(matched.group(4)):
            keys.add(source_from_pattern(matched.group(2)))
        query = RE_IF.match(line)
        if query and loc:
            base = loc if loc.endswith('/') else loc + '/'
            kind = query.group('kind')
            src = base + ('?p=' if kind == 'p' else '?page_id=') + query.group('num')
            keys.add(redirect_key(src))
    return keys


def _resolve(graph, nginx_sources=None):
    """src -> final key, only when every branch ends on the same live page."""
    if nginx_sources is None:
        nginx_sources = set()
    resolved = {}
    skipped = []
    for src in graph:
        ends = _terminals(graph, src, nginx_sources=nginx_sources)
        if len(ends) != 1:
            skipped.append((src, 'branches', sorted(ends)))
            continue
        term = next(iter(ends))
        if term == src:
            continue
        if not _live_page(term):
            skipped.append((src, 'not-200', term))
            continue
        resolved[src] = term
    return resolved, skipped


def _retarget_redirects(text, resolved):
    changed = 0
    out = []
    for line in text.splitlines(keepends=True):
        body = line.rstrip('\n')
        newline = '\n' if line.endswith('\n') else ''
        parts = body.split()
        if len(parts) >= 3 and parts[-1] == '301' and not body.startswith('#'):
            src = redirect_key(parts[0])
            term = resolved.get(src)
            if term and redirect_key(parts[1]) != term:
                parts[1] = encode_path(term)
                body = ' '.join(parts)
                changed += 1
        out.append(body + newline)
    return ''.join(out), changed


def _retarget_nginx(text, resolved):
    changed = 0
    loc = None
    out = []
    for line in text.splitlines(keepends=True):
        body = line.rstrip('\n')
        newline = '\n' if line.endswith('\n') else ''
        stripped = body.strip()
        found = RE_LOC.match(stripped)
        if found:
            loc = found.group(1)
        elif stripped.startswith('location '):
            loc = None
        matched = RE_REWRITE.match(stripped)
        if matched and not _is_generated_slash_rule(matched.group(4)):
            src = source_from_pattern(matched.group(2))
            term = resolved.get(src)
            current = matched.group(4)
            if term and redirect_key(current) != term:
                prefix = 'https://$host' if current.startswith('https://$host') else 'https://abadis-med.com'
                target = prefix + encode_path(term)
                indent = body[:len(body) - len(body.lstrip())]
                body = indent + matched.group(1) + matched.group(2) + matched.group(3) + target + matched.group(5)
                changed += 1
        query = RE_IF.match(body)
        if query and loc:
            base = loc if loc.endswith('/') else loc + '/'
            kind = query.group('kind')
            src = redirect_key(base + ('?p=' if kind == 'p' else '?page_id=') + query.group('num'))
            term = resolved.get(src)
            if term and redirect_key(query.group('target')) != term:
                target = 'https://$host' + encode_path(term)
                body = (
                    f"{query.group('indent')}if ($arg_{kind} = \"{query.group('num')}\") "
                    f"{{ return 301 {target}; }}"
                )
                changed += 1
        out.append(body + newline)
    return ''.join(out), changed


def _rule_counts(text, kind):
    if kind == 'redirects':
        return sum(1 for line in text.splitlines() if line.split()[-1:] == ['301'] and not line.startswith('#'))
    return sum(1 for line in text.splitlines() if line.strip().startswith('rewrite "'))


def collapse_redirect_chains():
    """Rewrite targets in the three redirect files. Returns a small report."""
    site = _site()
    paths = {
        '_redirects': os.path.join(site, '_redirects'),
        'liara': os.path.join(site, 'liara_nginx.conf'),
        'plain': os.path.join(site, 'redirects-nginx.conf'),
    }
    texts = {name: open(path, encoding='utf-8').read() for name, path in paths.items()}
    before = {
        '_redirects': _rule_counts(texts['_redirects'], 'redirects'),
        'liara': _rule_counts(texts['liara'], 'nginx'),
        'plain': _rule_counts(texts['plain'], 'nginx'),
    }
    graph = _load_graph(texts)
    resolved, skipped = _resolve(graph, _nginx_sources(texts))
    redir, n_redir = _retarget_redirects(texts['_redirects'], resolved)
    liara, n_liara = _retarget_nginx(texts['liara'], resolved)
    plain, n_plain = _retarget_nginx(texts['plain'], resolved)
    written = {'_redirects': redir, 'liara': liara, 'plain': plain}
    for name, text in written.items():
        after = _rule_counts(text, 'redirects' if name == '_redirects' else 'nginx')
        if after != before[name]:
            raise SystemExit(f'redirect chains: rule count changed in {name} ({before[name]} -> {after})')
        if text != texts[name]:
            open(paths[name], 'w', encoding='utf-8').write(text)
    multi = sum(1 for src, term in resolved.items() if term not in graph.get(src, ()))
    report = {
        'sources': len(graph),
        'retargeted_sources': multi,
        'lines': {'_redirects': n_redir, 'liara': n_liara, 'plain': n_plain},
        'skipped': len(skipped),
    }
    if skipped:
        report['skipped_sample'] = skipped[:8]
    print(
        'redirect chains: '
        f"{n_redir} _redirects lines, {n_liara} liara lines, {n_plain} plain lines retargeted; "
        f"{len(skipped)} sources left unchanged"
    )
    return report


def repair_published_stops():
    """Walk the pre-collapse map and stop on a published page.

    A later _redirects hop must not pull news/8 off the live article it
    already opened, just because that article is also listed as a source.
    """
    import subprocess
    names = {
        '_redirects': 'site/_redirects',
        'liara': 'site/liara_nginx.conf',
        'plain': 'site/redirects-nginx.conf',
    }
    original = {}
    for key, rel in names.items():
        original[key] = subprocess.check_output(
            ['git', 'show', f'origin/main:{rel}'], text=True, errors='replace')
    graph = _load_graph(original)
    resolved, skipped = _resolve(graph, _nginx_sources(original))
    current = {}
    paths = {key: os.path.join(_site(), os.path.basename(rel)) for key, rel in names.items()}
    # plain file is redirects-nginx.conf, basename works. _redirects basename works. liara basename works.
    for key, rel in names.items():
        paths[key] = os.path.join(_site(), rel.split('/', 1)[1])
        current[key] = open(paths[key], encoding='utf-8').read()
    redir, n_redir = _retarget_redirects(current['_redirects'], resolved)
    liara, n_liara = _retarget_nginx(current['liara'], resolved)
    plain, n_plain = _retarget_nginx(current['plain'], resolved)
    for key, text in (('_redirects', redir), ('liara', liara), ('plain', plain)):
        if text != current[key]:
            open(paths[key], 'w', encoding='utf-8').write(text)
    print(f'published stops: {n_redir} _redirects, {n_liara} liara, {n_plain} plain')
    return {'redirects': n_redir, 'liara': n_liara, 'plain': n_plain, 'skipped': len(skipped)}


if __name__ == '__main__':
    import url_migrate
    collapse_redirect_chains()
    path = os.path.join(url_migrate.SITE, 'liara_nginx.conf')
    updated = url_migrate._ensure_https_slash(open(path, encoding='utf-8').read())
    open(path, 'w', encoding='utf-8').write(updated)
    print('https slash block ensured')
