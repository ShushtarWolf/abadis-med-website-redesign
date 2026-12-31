"""Cookie-free page-view counter.

POST /hit    records one page view sent by the site beacon (sendBeacon).
GET  /stats  daily views, unique visitors and top pages, protected by VISITS_ADMIN_KEY.

Unique visitors are counted with a hash of the visitor IP, the user agent and a
salt that changes every day (Asia/Tehran). The raw IP, the raw user agent and the
daily salt are never stored. No cookie is read or set.
"""
import hashlib
import hmac
import ipaddress
import json
import logging
import os
import re
import secrets
import threading
import time
from datetime import date, datetime, timedelta
from urllib.parse import unquote, urlsplit
from zoneinfo import ZoneInfo

from flask import jsonify, request

import db
from normalize import hash_ip

log = logging.getLogger('ratings.visits')

TEHRAN = ZoneInfo('Asia/Tehran')
PRODUCTION_HOSTS = ('abadis-med.com', 'www.abadis-med.com')
LANGS = ('fa', 'en', 'ar')
DEVICES = ('mobile', 'tablet', 'desktop')
MAX_BODY = 4096
MAX_PATH = 300
MAX_RANGE_DAYS = 366

_BOT_RE = re.compile(
    r'bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link|'
    r'headless|phantom|puppeteer|playwright|selenium|lighthouse|pagespeed|chrome-lighthouse|'
    r'python-requests|python-urllib|aiohttp|httpx|curl/|wget/|go-http-client|okhttp|java/|'
    r'libwww|scrapy|node-fetch|axios/|undici|apache-httpclient|postman|insomnia|'
    r'ahrefs|semrush|mj12|dotbot|petalbot|bytespider|gptbot|ccbot|claudebot|amazonbot|'
    r'applebot|yandex|baiduspider|duckduck|sogou|exabot|ia_archiver|archive\.org_bot|'
    r'uptimerobot|pingdom|statuscake|site24x7|monitor|validator|feedfetcher|preview',
    re.I,
)
_TABLET_RE = re.compile(r'ipad|tablet|kindle|silk|playbook|(android(?!.*mobile))', re.I)
_MOBILE_RE = re.compile(r'mobile|iphone|ipod|android|windows phone|blackberry|opera mini', re.I)
_CTRL_RE = re.compile(r'[\x00-\x1f\x7f]')

_schema_lock = threading.Lock()
_schema_ready = False

_rate_lock = threading.Lock()
_rate_hits: dict[str, list[float]] = {}
_rate_global: list[float] = []

_salt_lock = threading.Lock()
_salts: dict[str, str] = {}


def tehran_today():
    return datetime.now(TEHRAN).date()


def _int_env(name, default):
    try:
        return max(1, int(os.environ.get(name, str(default))))
    except ValueError:
        return default


def ensure_schema():
    """Create the visits tables once per process. Safe to run again."""
    global _schema_ready
    if _schema_ready:
        return
    with _schema_lock:
        if _schema_ready:
            return
        with db.connect() as conn:
            conn.execute(
                '''CREATE TABLE IF NOT EXISTS visit_hits (
                    id BIGSERIAL PRIMARY KEY,
                    day DATE NOT NULL,
                    path TEXT NOT NULL,
                    lang TEXT NOT NULL,
                    ref_domain TEXT NOT NULL DEFAULT '',
                    device TEXT NOT NULL,
                    visitor TEXT NOT NULL,
                    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
                )'''
            )
            conn.execute('CREATE INDEX IF NOT EXISTS visit_hits_day ON visit_hits (day)')
            conn.execute('CREATE INDEX IF NOT EXISTS visit_hits_day_path ON visit_hits (day, path)')
            conn.execute(
                '''CREATE TABLE IF NOT EXISTS visit_salts (
                    day DATE PRIMARY KEY,
                    salt TEXT NOT NULL
                )'''
            )
        _schema_ready = True


def daily_salt(day):
    """Random salt for one Tehran day, kept in the database so restarts keep the same visitors.

    Salts older than yesterday are deleted, so a stored visitor hash cannot be
    recomputed later even with the secret.
    """
    key = day.isoformat()
    with _salt_lock:
        cached = _salts.get(key)
    if cached:
        return cached
    with db.connect() as conn:
        conn.execute(
            'INSERT INTO visit_salts (day, salt) VALUES (%s, %s) ON CONFLICT (day) DO NOTHING',
            (day, secrets.token_hex(32)),
        )
        row = conn.execute('SELECT salt FROM visit_salts WHERE day = %s', (day,)).fetchone()
        conn.execute('DELETE FROM visit_salts WHERE day < %s', (day - timedelta(days=1),))
    salt = row['salt']
    with _salt_lock:
        _salts.clear()
        _salts[key] = salt
    return salt


def visitor_hash(ip, user_agent, day, salt, secret):
    base = hash_ip(ip, secret)
    msg = (day.isoformat() + '\n' + base + '\n' + (user_agent or '')[:400]).encode('utf-8')
    return hmac.new(salt.encode('utf-8'), msg, hashlib.sha256).hexdigest()


def is_bot(user_agent):
    ua = (user_agent or '').strip()
    if len(ua) < 12:
        return True
    return bool(_BOT_RE.search(ua))


def device_type(user_agent):
    ua = user_agent or ''
    if _TABLET_RE.search(ua):
        return 'tablet'
    if _MOBILE_RE.search(ua):
        return 'mobile'
    return 'desktop'


def is_prefetch():
    for name in ('Sec-Purpose', 'Purpose', 'X-Purpose', 'X-Moz'):
        value = (request.headers.get(name) or '').lower()
        if 'prefetch' in value or 'prerender' in value or 'preview' in value:
            return True
    return False


def _host_of(value):
    try:
        return (urlsplit(value).hostname or '').lower()
    except ValueError:
        return ''


def from_production():
    """Only count requests the browser sent from abadis-med.com."""
    origin = (request.headers.get('Origin') or '').strip()
    if origin:
        return _host_of(origin) in PRODUCTION_HOSTS
    referer = (request.headers.get('Referer') or '').strip()
    if referer:
        return _host_of(referer) in PRODUCTION_HOSTS
    return False


def clean_path(raw):
    if not isinstance(raw, str):
        return None
    text = raw.strip()
    if not text.startswith('/') or text.startswith('//'):
        return None
    text = text.split('#', 1)[0].split('?', 1)[0]
    text = _CTRL_RE.sub('', text)
    try:
        text = unquote(text, errors='replace')
    except Exception:
        pass
    text = _CTRL_RE.sub('', text)
    if len(text) > 1 and text.endswith('/index.html'):
        text = text[: -len('index.html')]
    if len(text) > MAX_PATH:
        text = text[:MAX_PATH]
    return text or '/'


def clean_lang(raw, path):
    if isinstance(raw, str):
        code = raw.strip().lower().replace('_', '-').split('-', 1)[0]
        if code in LANGS:
            return code
    p = (path or '').lower()
    if p == '/en' or p.startswith('/en/'):
        return 'en'
    if p == '/arabic' or p.startswith('/arabic/') or p == '/ar' or p.startswith('/ar/'):
        return 'ar'
    return 'fa'


def clean_ref_domain(raw):
    if not isinstance(raw, str) or not raw.strip():
        return ''
    value = raw.strip()
    host = _host_of(value) if '//' in value else _host_of('//' + value.split('/', 1)[0])
    host = host.rstrip('.')
    if not host or len(host) > 253 or _CTRL_RE.search(host):
        return ''
    if host in PRODUCTION_HOSTS:
        return ''
    return host


def _prune(stamps, now, window=60):
    return [s for s in stamps if now - s < window]


def rate_limited(bucket):
    per_ip = _int_env('VISITS_RATE_PER_MIN', 60)
    global_max = _int_env('VISITS_RATE_GLOBAL_PER_MIN', 3000)
    now = time.time()
    with _rate_lock:
        global _rate_global
        _rate_global = _prune(_rate_global, now)
        hits = _prune(_rate_hits.get(bucket, []), now)
        if len(hits) >= per_ip or len(_rate_global) >= global_max:
            _rate_hits[bucket] = hits
            return True
        hits.append(now)
        _rate_global.append(now)
        _rate_hits[bucket] = hits
        if len(_rate_hits) > 20000:
            for key in [k for k, v in _rate_hits.items() if not _prune(v, now)]:
                _rate_hits.pop(key, None)
        return False


def reset_limits():
    with _rate_lock:
        _rate_hits.clear()
        _rate_global.clear()


def _no_content(status=204):
    return ('', status)


def hit():
    """Record a page view. Always answers 204 so the beacon never shows an error."""
    from app import secret, visitor_ip

    if request.method == 'OPTIONS':
        return _no_content()
    if is_prefetch() or not from_production():
        return _no_content()
    ua = request.headers.get('User-Agent', '')
    if is_bot(ua):
        return _no_content()
    length = request.content_length
    if length is not None and length > MAX_BODY:
        return _no_content()
    key = secret()
    if len(key) < 16:
        return _no_content()
    ip = visitor_ip()
    if not ip:
        return _no_content()
    try:
        if rate_limited(hash_ip(ip, key)):
            return _no_content(429)
    except Exception:
        return _no_content()
    raw = request.get_data(cache=False, as_text=True) or ''
    try:
        payload = json.loads(raw) if raw else {}
    except ValueError:
        return _no_content()
    if not isinstance(payload, dict):
        return _no_content()
    path = clean_path(payload.get('p'))
    if not path:
        return _no_content()
    lang = clean_lang(payload.get('l'), path)
    ref = clean_ref_domain(payload.get('r'))
    device = device_type(ua)
    day = tehran_today()
    try:
        ensure_schema()
        digest = visitor_hash(ip, ua, day, daily_salt(day), key)
        with db.connect() as conn:
            conn.execute(
                '''INSERT INTO visit_hits (day, path, lang, ref_domain, device, visitor)
                   VALUES (%s, %s, %s, %s, %s, %s)''',
                (day, path, lang, ref, device, digest),
            )
    except Exception as exc:
        log.warning('visit not recorded: %s', exc.__class__.__name__)
    return _no_content()


def _admin_key():
    return os.environ.get('VISITS_ADMIN_KEY', '').strip()


def _authorized():
    key = _admin_key()
    if len(key) < 24:
        return False
    given = ''
    auth = request.headers.get('Authorization', '')
    if auth.lower().startswith('bearer '):
        given = auth[7:].strip()
    if not given:
        given = request.headers.get('X-Admin-Key', '').strip()
    return bool(given) and hmac.compare_digest(given.encode('utf-8'), key.encode('utf-8'))


def _parse_day(raw, fallback):
    if not raw:
        return fallback
    return date.fromisoformat(raw.strip())


def stats():
    if len(_admin_key()) < 24:
        return jsonify(ok=False, error='not_configured'), 503
    if not _authorized():
        resp = jsonify(ok=False, error='unauthorized')
        resp.status_code = 401
        resp.headers['WWW-Authenticate'] = 'Bearer'
        return resp
    today = tehran_today()
    try:
        start = _parse_day(request.args.get('from'), today)
        end = _parse_day(request.args.get('to'), today)
        limit = int(request.args.get('limit', '20'))
    except ValueError:
        return jsonify(ok=False, error='bad_request'), 400
    if end < start or (end - start).days + 1 > MAX_RANGE_DAYS:
        return jsonify(ok=False, error='bad_range'), 400
    limit = max(1, min(limit, 100))
    lang = (request.args.get('lang') or '').strip().lower()
    if lang and lang not in LANGS:
        return jsonify(ok=False, error='bad_lang'), 400
    try:
        ensure_schema()
        where = 'day BETWEEN %s AND %s'
        params = [start, end]
        if lang:
            where += ' AND lang = %s'
            params.append(lang)
        with db.connect() as conn:
            rows = conn.execute(
                f'''SELECT day, COUNT(*) AS views, COUNT(DISTINCT visitor) AS visitors
                    FROM visit_hits WHERE {where} GROUP BY day ORDER BY day''',
                params,
            ).fetchall()
            total = conn.execute(
                f'''SELECT COUNT(*) AS views, COUNT(DISTINCT (day, visitor)) AS visitors
                    FROM visit_hits WHERE {where}''',
                params,
            ).fetchone()
            pages = conn.execute(
                f'''SELECT path, COUNT(*) AS views, COUNT(DISTINCT (day, visitor)) AS visitors
                    FROM visit_hits WHERE {where}
                    GROUP BY path ORDER BY views DESC, path LIMIT %s''',
                params + [limit],
            ).fetchall()
            langs = conn.execute(
                f'''SELECT lang, COUNT(*) AS views, COUNT(DISTINCT (day, visitor)) AS visitors
                    FROM visit_hits WHERE {where} GROUP BY lang ORDER BY lang''',
                params,
            ).fetchall()
            devices = conn.execute(
                f'''SELECT device, COUNT(*) AS views, COUNT(DISTINCT (day, visitor)) AS visitors
                    FROM visit_hits WHERE {where} GROUP BY device ORDER BY device''',
                params,
            ).fetchall()
            refs = conn.execute(
                f'''SELECT ref_domain, COUNT(*) AS views
                    FROM visit_hits WHERE {where} AND ref_domain <> ''
                    GROUP BY ref_domain ORDER BY views DESC, ref_domain LIMIT %s''',
                params + [limit],
            ).fetchall()
    except Exception as exc:
        log.warning('visit stats failed: %s', exc.__class__.__name__)
        return jsonify(ok=False, error='unavailable'), 503
    by_day = {row['day']: row for row in rows}
    days = []
    cursor = start
    while cursor <= end:
        row = by_day.get(cursor)
        days.append({
            'date': cursor.isoformat(),
            'views': int(row['views']) if row else 0,
            'visitors': int(row['visitors']) if row else 0,
        })
        cursor += timedelta(days=1)
    return jsonify(
        ok=True,
        timezone='Asia/Tehran',
        **{'from': start.isoformat(), 'to': end.isoformat()},
        lang=lang or 'all',
        totals={'views': int(total['views']), 'visitors': int(total['visitors'])},
        days=days,
        top_pages=[{'path': r['path'], 'views': int(r['views']), 'visitors': int(r['visitors'])} for r in pages],
        languages=[{'lang': r['lang'], 'views': int(r['views']), 'visitors': int(r['visitors'])} for r in langs],
        devices=[{'device': r['device'], 'views': int(r['views']), 'visitors': int(r['visitors'])} for r in devices],
        top_referrers=[{'domain': r['ref_domain'], 'views': int(r['views'])} for r in refs],
        note='visitors = distinct daily visitors; range totals add up the daily counts.',
    )
