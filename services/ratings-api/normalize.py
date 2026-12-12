"""URL, proxy IP and cookie helpers.

Callers store the HMAC of the client IP, never the address itself.
"""
import hmac
import hashlib
import re
import secrets
import unicodedata
from urllib.parse import unquote, urlsplit

COOKIE_NAME = 'abadis_vid'
_COOKIE_RE = re.compile(r'^[A-Za-z0-9_-]{20,64}$')
_IPV4_RE = re.compile(r'^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$')


def article_slug(url):
    """Single-segment article slug, or None when the value has no path."""
    if not isinstance(url, str):
        return None
    raw = url.strip()
    if not raw or raw.startswith('//'):
        return None
    if '://' in raw:
        try:
            parts = urlsplit(raw)
        except ValueError:
            return None
        if parts.scheme not in ('http', 'https'):
            return None
        path = parts.path
    else:
        path = raw.split('?', 1)[0].split('#', 1)[0]
        if path.startswith('//'):
            return None
    try:
        path = unquote(path)
    except Exception:
        return None
    path = unicodedata.normalize('NFC', path).strip()
    if not path.startswith('/'):
        path = '/' + path
    path = path.strip('/')
    if not path or '/' in path or path in ('.', '..') or '\\' in path:
        return None
    if len(path) > 512 or any(ord(ch) < 32 for ch in path):
        return None
    return path


def _plausible_ip(token):
    match = _IPV4_RE.match(token)
    if match:
        return all(0 <= int(part) <= 255 for part in match.groups())
    if token.count(':') < 2:
        return False
    return re.fullmatch(r'[0-9a-f:.]+', token) is not None


def clean_ip(token):
    token = (token or '').strip().strip('"').strip("'")
    if token.startswith('[') and ']' in token:
        token = token[1:token.index(']')]
    elif token.count(':') == 1 and '.' in token and token.rsplit(':', 1)[-1].isdigit():
        token = token.rsplit(':', 1)[0]
    return token.lower()


def client_ip(xff, real_ip, remote_addr, hops=1):
    """Visitor address behind a proxy that appends to X-Forwarded-For.

    Liara's edge appends the address it actually accepted. Earlier entries can
    be sent by the visitor, so the default of one trusted hop uses the last
    address. Missing or non-IP values fall back to X-Real-IP, then the socket.
    """
    try:
        hops = int(hops)
    except (TypeError, ValueError):
        hops = 1
    remote = clean_ip(remote_addr or '')
    if hops <= 0:
        return remote if _plausible_ip(remote) else ''
    parts = []
    if xff:
        for piece in str(xff).split(','):
            ip = clean_ip(piece)
            if ip:
                parts.append(ip)
    chosen = ''
    if parts:
        index = max(0, len(parts) - hops)
        chosen = parts[index]
    if not _plausible_ip(chosen):
        alt = clean_ip(real_ip or '')
        if _plausible_ip(alt):
            chosen = alt
        else:
            chosen = remote if _plausible_ip(remote) else ''
    return chosen


def hash_ip(ip, secret):
    if not ip or not secret:
        raise ValueError('ip and secret are required')
    return hmac.new(secret.encode('utf-8'), ip.encode('utf-8'), hashlib.sha256).hexdigest()


def valid_cookie(value):
    if not isinstance(value, str) or not _COOKIE_RE.fullmatch(value):
        return None
    return value


def new_cookie():
    return secrets.token_urlsafe(32)
