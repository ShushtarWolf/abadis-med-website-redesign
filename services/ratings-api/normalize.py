"""URL, proxy IP and cookie helpers.

Callers store the HMAC of the client IP, never the address itself.
"""
import hmac
import hashlib
import ipaddress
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


def _addr(token):
    ip = clean_ip(token)
    if not ip or not _plausible_ip(ip):
        return None
    try:
        return ipaddress.ip_address(ip)
    except ValueError:
        return None


def on_private_network(token):
    """True for loopback, link-local and RFC1918. Shared CGNAT is not private."""
    addr = _addr(token)
    if addr is None:
        return False
    return bool(addr.is_private or addr.is_loopback or addr.is_link_local)


def ip_is_public(token):
    addr = _addr(token)
    if addr is None:
        return False
    return not (addr.is_private or addr.is_loopback or addr.is_link_local
                or addr.is_multicast or addr.is_unspecified or addr.is_reserved)


def site_proxy_request(host, remote_addr):
    """True when abadis-med nginx called us on the private network.

    That location sets ``Host`` to the bare app name. The public
    ``abadis-ratings.liara.run`` host keeps its own hostname. The socket
    address has to be private so a request that merely claims this Host
    from the public internet is not treated as the site proxy.
    """
    name = (host or '').split(':')[0].strip().lower()
    return name == 'abadis-ratings' and on_private_network(remote_addr)


def client_ip(xff, real_ip, remote_addr, hops=1):
    """Visitor address behind a proxy that appends to X-Forwarded-For.

    Each trusted hop appends the address it accepted, on the right. Earlier
    entries can be sent by the visitor. ``hops`` is how many of those right-hand
    entries to step back over: 1 uses the last address (one Liara edge), 2 uses
    the one before it (Liara edge, then abadis-med nginx). Missing or non-IP
    values fall back to X-Real-IP, then the socket.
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


def select_visitor_ip(xff, real_ip, remote_addr, host, hops):
    """Client IP for either the public host or the /rating/ proxy.

    On the site proxy, ``X-Real-IP`` is whatever abadis-med nginx put in
    ``$remote_addr``. That is the platform edge (a private address), so it
    must not become the rate-limit bucket. Use it only when the hop count
    landed on a private address and ``X-Real-IP`` is a public client, which
    is the case if that nginx's real-ip module already replaced ``$remote_addr``.
    """
    via = site_proxy_request(host, remote_addr)
    parsed = client_ip(xff, '' if via else real_ip, remote_addr, hops)
    if via and on_private_network(parsed) and ip_is_public(real_ip):
        return clean_ip(real_ip)
    return parsed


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
