"""Build assets/css/shell-chrome.css from the shared site.css.

The sheet styles only #header / .header / .site-footer. It does not restyle
the page body. Private stylesheets on the flat-shell pages stay in place;
this file is linked after them.

    python3 tools/redesign/build_shell_chrome.py
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / 'site' / 'assets' / 'css' / 'site.css'
OUT = ROOT / 'site' / 'assets' / 'css' / 'shell-chrome.css'

# A selector is chrome only when it names the header or the footer
# and never names a body component (section marks, dials, heroes, type).
FORBIDDEN = re.compile(
    r'\.(?:sec-mark|intro|dial|knob|chip|hero|page-hero|cta|calc|prose|card|btn|wrap|section|main)\b'
    r'|(?:^|[\s>+~])(?:html|body|main|h1|h2|section|article)\b'
)
CHROME = re.compile(
    r'#header\b|\.header\b|\.site-footer\b|\.foot-|\.nav\b|\.nav-|\.logo\b|\.lg-|\.menu-btn\b|\.mb-bars\b'
    r'|\.theme-toggle\b|\.tt-|\.lang-|\.play-btn\b|\.pb-|\.on-light\b'
)


def _strip_comments(css):
    return re.sub(r'/\*.*?\*/', '', css, flags=re.S)


def _blocks(css):
    """Yield (at_rule_or_None, body) for top-level rules and at-rules."""
    i = 0
    n = len(css)
    while i < n:
        while i < n and css[i].isspace():
            i += 1
        if i >= n:
            break
        if css.startswith('@', i):
            head_end = css.find('{', i)
            if head_end < 0:
                break
            head = css[i:head_end].strip()
            j = head_end + 1
            depth = 1
            while j < n and depth:
                if css[j] == '{':
                    depth += 1
                elif css[j] == '}':
                    depth -= 1
                j += 1
            yield head, css[head_end + 1:j - 1]
            i = j
            continue
        head_end = css.find('{', i)
        if head_end < 0:
            break
        sel = css[i:head_end].strip()
        j = head_end + 1
        depth = 1
        while j < n and depth:
            if css[j] == '{':
                depth += 1
            elif css[j] == '}':
                depth -= 1
            j += 1
        yield None, (sel, css[head_end + 1:j - 1])
        i = j


def _selectors(sel):
    parts = []
    buf = []
    depth = 0
    for ch in sel:
        if ch == '(':
            depth += 1
        elif ch == ')':
            depth -= 1
        if ch == ',' and depth == 0:
            parts.append(''.join(buf).strip())
            buf = []
        else:
            buf.append(ch)
    tail = ''.join(buf).strip()
    if tail:
        parts.append(tail)
    return [p for p in parts if p]


def _chrome_selector(sel):
    if FORBIDDEN.search(sel):
        return False
    return bool(CHROME.search(sel))


def _scope(sel):
    if '.site-footer' in sel or re.search(r'(^|[\s>+~])\.foot-', sel):
        if '.site-footer' not in sel and not sel.startswith('.site-footer'):
            return '.site-footer ' + sel
        return sel
    if re.search(r'(^|[\s>+~])#header\b', sel) or re.search(r'(^|[\s>+~])\.header\b', sel):
        return sel
    return '#header ' + sel


def _rule(sel, body):
    keep = []
    for part in _selectors(sel):
        if _chrome_selector(part):
            keep.append(_scope(part))
    if not keep:
        return ''
    return ', '.join(keep) + ' {' + body.strip() + '}'


def build():
    css = _strip_comments(SRC.read_text(encoding='utf-8'))
    out = [
        '/* Header and footer only. Linked after a private stylesheet so the page body stays put. */',
    ]
    for head, payload in _blocks(css):
        if head is None:
            sel, body = payload
            rule = _rule(sel, body)
            if rule:
                out.append(rule)
            continue
        if head.startswith('@keyframes'):
            name = head.split()[1]
            if name in ('tt-pop', 'navIn'):
                out.append(head + ' {' + payload.strip() + '}')
            continue
        if not head.startswith('@media'):
            continue
        inner = []
        for sub_head, sub in _blocks(payload):
            if sub_head is not None:
                continue
            sel, body = sub
            rule = _rule(sel, body)
            if rule:
                inner.append(rule)
        if inner:
            out.append(head + ' {\n' + '\n'.join(inner) + '\n}')
    text = '\n\n'.join(out) + '\n'
    if re.search(r'\.sec-mark|\.intro\b|\bdial-|\.knob\b', text):
        raise SystemExit('shell-chrome.css would restyle the page body')
    OUT.write_text(text, encoding='utf-8')
    print(f'wrote {OUT} ({len(text)} bytes, {text.count(chr(10))} lines)')


if __name__ == '__main__':
    build()
