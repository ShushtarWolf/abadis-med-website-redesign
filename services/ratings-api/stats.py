"""First-party visit stats for abadis-med.com.

POST /hit              records one page view or click from the site beacon.
GET  /admin/stats      password-protected HTML dashboard.
POST /admin/login      session login, rate limited.
POST /admin/logout     clears the session cookie.

Counts are aggregated per Tehran day, language, path, source and event.
Unique visitors use a daily salted hash of the visitor IP and user agent.
Raw IPs, raw user agents and old salts are not stored. No cookie is set by
the beacon. Do Not Track, bots and prefetch requests are ignored.
"""
from __future__ import annotations

import hashlib
import hmac
import html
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

from flask import jsonify, make_response, redirect, request

import db
from normalize import hash_ip

log = logging.getLogger('ratings.stats')

TEHRAN = ZoneInfo('Asia/Tehran')
PRODUCTION_HOSTS = ('abadis-med.com', 'www.abadis-med.com')
LOCAL_HOSTS = ('localhost', '127.0.0.1')
LANGS = ('fa', 'en', 'ar')
EVENT_KINDS = (
    'outbound',
    'phone',
    'whatsapp',
    'email',
    'cta',
    'download',
    'form_submit',
)
HOME_PATHS = frozenset({
    '/',
    '/index.html',
    '/en',
    '/en/',
    '/en/index.html',
    '/arabic',
    '/arabic/',
    '/arabic/index.html',
})
MAX_BODY = 4096
MAX_PATH = 300
MAX_LABEL = 80
MAX_SOURCE = 80
SESSION_COOKIE = 'abadis_stats'
SESSION_HOURS = 12
LOGIN_LIMIT = 5
LOGIN_WINDOW = 15 * 60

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
_CTRL_RE = re.compile(r'[\x00-\x1f\x7f]')
_SOURCE_RE = re.compile(r'^[A-Za-z0-9._:-]{1,80}$')
_UTM_RE = re.compile(r'^[A-Za-z0-9._-]{1,64}$')

_schema_lock = threading.Lock()
_schema_ready = False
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
    """Create stats tables once per process. Safe to run again."""
    global _schema_ready
    if _schema_ready:
        return
    with _schema_lock:
        if _schema_ready:
            return
        db.migrate()
        _schema_ready = True


def daily_salt(day):
    key = day.isoformat()
    with _salt_lock:
        cached = _salts.get(key)
    if cached:
        return cached
    with db.connect() as conn:
        conn.execute(
            'INSERT INTO stats_salts (day, salt) VALUES (%s, %s) ON CONFLICT (day) DO NOTHING',
            (day, secrets.token_hex(32)),
        )
        row = conn.execute('SELECT salt FROM stats_salts WHERE day = %s', (day,)).fetchone()
        conn.execute('DELETE FROM stats_salts WHERE day < %s', (day - timedelta(days=1),))
        conn.execute('DELETE FROM stats_visitors WHERE day < %s', (day - timedelta(days=100),))
        conn.execute('DELETE FROM stats_visitors_lang WHERE day < %s', (day - timedelta(days=100),))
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


def wants_dnt():
    for name in ('DNT', 'Sec-GPC'):
        value = (request.headers.get(name) or '').strip().lower()
        if value in ('1', 'yes'):
            return True
    return False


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


def allowed_hosts():
    hosts = list(PRODUCTION_HOSTS)
    flag = os.environ.get('STATS_ALLOW_LOCAL', '').strip().lower()
    if flag in ('1', 'true', 'yes'):
        hosts.extend(LOCAL_HOSTS)
    return tuple(hosts)


def from_allowed_site():
    origin = (request.headers.get('Origin') or '').strip()
    if origin:
        return _host_of(origin) in allowed_hosts()
    referer = (request.headers.get('Referer') or '').strip()
    if referer:
        return _host_of(referer) in allowed_hosts()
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
    if '..' in text.split('/'):
        return None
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
    if host in PRODUCTION_HOSTS or host in LOCAL_HOSTS:
        return ''
    return host


def clean_utm(raw):
    if not isinstance(raw, str):
        return ''
    value = raw.strip()[:64]
    if not value or not _UTM_RE.fullmatch(value):
        return ''
    return value


def source_of(utm, referrer):
    if utm:
        return 'utm:' + utm
    if referrer:
        return referrer
    return 'direct'


def clean_label(raw):
    if not isinstance(raw, str):
        return ''
    text = _CTRL_RE.sub('', raw).strip()
    text = re.sub(r'\s+', ' ', text)
    return text[:MAX_LABEL]


def clean_kind(raw):
    if isinstance(raw, str) and raw.strip() in EVENT_KINDS:
        return raw.strip()
    return None


def is_home(path):
    return path in HOME_PATHS


def _no_content(status=204):
    resp = make_response('', status)
    resp.headers['Cache-Control'] = 'no-store'
    resp.headers['X-Robots-Tag'] = 'noindex, nofollow'
    return resp


def _rate_ok(ip_hash):
    limit = _int_env('STATS_RATE_PER_MIN', 80)
    return not db.rate_limited(ip_hash, limit)


def hit():
    """Record a page view or click. Always answers 204/429 so the beacon stays silent."""
    from app import secret, visitor_ip

    if request.method == 'OPTIONS':
        return _no_content()
    if is_prefetch() or wants_dnt() or not from_allowed_site():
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
    digest_ip = hash_ip(ip, key)
    try:
        if not _rate_ok(digest_ip):
            resp = _no_content(429)
            resp.headers['Retry-After'] = '60'
            return resp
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
    kind_raw = payload.get('t') or 'page_view'
    day = tehran_today()
    try:
        ensure_schema()
        digest = visitor_hash(ip, ua, day, daily_salt(day), key)
        if kind_raw == 'page_view':
            source = source_of(clean_utm(payload.get('u')), clean_ref_domain(payload.get('r')))
            record_view(day, lang, path, source, digest)
        else:
            kind = clean_kind(kind_raw)
            if not kind:
                return _no_content()
            record_event(day, lang, kind, clean_label(payload.get('n') or payload.get('k') or kind))
    except Exception as exc:
        log.warning('stats hit not recorded: %s', exc.__class__.__name__)
    return _no_content()


def record_view(day, lang, path, source, visitor):
    with db.connect() as conn:
        new_day = conn.execute(
            '''INSERT INTO stats_visitors (day, visitor) VALUES (%s, %s)
               ON CONFLICT DO NOTHING RETURNING visitor''',
            (day, visitor),
        ).fetchone()
        new_lang = conn.execute(
            '''INSERT INTO stats_visitors_lang (day, lang, visitor) VALUES (%s, %s, %s)
               ON CONFLICT DO NOTHING RETURNING visitor''',
            (day, lang, visitor),
        ).fetchone()
        home = 1 if is_home(path) else 0
        conn.execute(
            '''INSERT INTO stats_daily (day, lang, views, home_views, visitors)
               VALUES (%s, %s, 1, %s, %s)
               ON CONFLICT (day, lang) DO UPDATE SET
                 views = stats_daily.views + 1,
                 home_views = stats_daily.home_views + EXCLUDED.home_views,
                 visitors = stats_daily.visitors + EXCLUDED.visitors''',
            (day, lang, home, 1 if new_lang else 0),
        )
        conn.execute(
            '''INSERT INTO stats_pages (day, lang, path, views)
               VALUES (%s, %s, %s, 1)
               ON CONFLICT (day, lang, path) DO UPDATE SET
                 views = stats_pages.views + 1''',
            (day, lang, path),
        )
        conn.execute(
            '''INSERT INTO stats_sources (day, lang, source, views)
               VALUES (%s, %s, %s, 1)
               ON CONFLICT (day, lang, source) DO UPDATE SET
                 views = stats_sources.views + 1''',
            (day, lang, source),
        )
        # new_day is unused except as the overall unique marker for later totals.
        _ = new_day


def record_event(day, lang, kind, label):
    with db.connect() as conn:
        conn.execute(
            '''INSERT INTO stats_events (day, lang, kind, label, n)
               VALUES (%s, %s, %s, %s, 1)
               ON CONFLICT (day, lang, kind, label) DO UPDATE SET
                 n = stats_events.n + 1''',
            (day, lang, kind, label or kind),
        )


def admin_user():
    return os.environ.get('STATS_ADMIN_USER', '').strip()


def admin_password():
    return os.environ.get('STATS_ADMIN_PASSWORD', '')


def configured():
    return bool(admin_user()) and len(admin_password()) >= 8


def _sign_secret():
    key = os.environ.get('IP_HASH_SECRET', '')
    extra = admin_password()
    return (key + '\n' + extra).encode('utf-8')


def make_session(user):
    exp = int(time.time()) + SESSION_HOURS * 3600
    msg = f'{user}|{exp}'
    sig = hmac.new(_sign_secret(), msg.encode('utf-8'), hashlib.sha256).hexdigest()
    return f'{msg}|{sig}'


def read_session(token):
    if not token or token.count('|') != 2:
        return None
    user, exp_s, sig = token.split('|', 2)
    try:
        exp = int(exp_s)
    except ValueError:
        return None
    if exp < int(time.time()):
        return None
    msg = f'{user}|{exp}'
    expect = hmac.new(_sign_secret(), msg.encode('utf-8'), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(sig, expect):
        return None
    if not hmac.compare_digest(user, admin_user()):
        return None
    return user


def cookie_policy():
    from app import cookie_policy as ratings_cookie
    return ratings_cookie()


def current_user():
    return read_session(request.cookies.get(SESSION_COOKIE, ''))


def login_limited(ip_hash):
    """True when this hashed IP already failed LOGIN_LIMIT times in 15 minutes."""
    with db.connect() as conn:
        conn.execute("DELETE FROM stats_login_hits WHERE hit_at < now() - interval '20 minutes'")
        row = conn.execute(
            '''SELECT COUNT(*) AS n FROM stats_login_hits
               WHERE ip_hash = %s AND hit_at > now() - interval '15 minutes' ''',
            (ip_hash,),
        ).fetchone()
        return int(row['n']) >= LOGIN_LIMIT


def record_login_failure(ip_hash):
    with db.connect() as conn:
        conn.execute('INSERT INTO stats_login_hits (ip_hash) VALUES (%s)', (ip_hash,))


def reset_login_limits():
    with db.connect() as conn:
        conn.execute('DELETE FROM stats_login_hits')


def check_password(user, password):
    if not configured():
        return False
    user_ok = hmac.compare_digest(user.encode('utf-8'), admin_user().encode('utf-8'))
    given = password.encode('utf-8')
    expect = admin_password().encode('utf-8')
    if len(given) != len(expect):
        hmac.compare_digest(expect, expect)
        pass_ok = False
    else:
        pass_ok = hmac.compare_digest(given, expect)
    return user_ok and pass_ok


def _admin_headers(resp):
    resp.headers['Cache-Control'] = 'no-store'
    resp.headers['X-Robots-Tag'] = 'noindex, nofollow'
    resp.headers['Referrer-Policy'] = 'no-referrer'
    resp.headers['X-Frame-Options'] = 'DENY'
    return resp


def _html(body, status=200):
    resp = make_response(body, status)
    resp.headers['Content-Type'] = 'text/html; charset=utf-8'
    return _admin_headers(resp)


def _set_session(resp, token):
    policy = cookie_policy()
    host = (request.host or '').split(':', 1)[0]
    resp.set_cookie(
        SESSION_COOKIE,
        token,
        max_age=SESSION_HOURS * 3600,
        secure=host not in LOCAL_HOSTS,
        httponly=True,
        samesite='Lax',
        path=policy['path'] if policy['path'] == '/rating' else '/',
    )
    return resp


def _clear_session(resp):
    policy = cookie_policy()
    host = (request.host or '').split(':', 1)[0]
    resp.set_cookie(
        SESSION_COOKIE,
        '',
        max_age=0,
        secure=host not in LOCAL_HOSTS,
        httponly=True,
        samesite='Lax',
        path=policy['path'] if policy['path'] == '/rating' else '/',
    )
    return resp


def login():
    from app import secret, visitor_ip

    if not configured() or len(secret()) < 16:
        return _html(login_page('سامانه آمار هنوز پیکربندی نشده است.'), 503)
    ip = visitor_ip() or '0.0.0.0'
    digest = hash_ip(ip, secret())
    try:
        ensure_schema()
        limited = login_limited(digest)
    except Exception:
        limited = False
    if limited:
        resp = _html(login_page('تعداد تلاش‌ها زیاد است. کمی بعد دوباره وارد شوید.'), 429)
        resp.headers['Retry-After'] = str(LOGIN_WINDOW)
        return resp
    user = (request.form.get('username') or '').strip()
    password = request.form.get('password') or ''
    if not check_password(user, password):
        try:
            record_login_failure(digest)
        except Exception:
            pass
        return _html(login_page('نام کاربری یا رمز عبور نادرست است.'), 401)
    nxt = request.form.get('next') or request.args.get('next') or ''
    if not nxt.startswith('/admin/stats') and not nxt.startswith('/rating/admin/stats'):
        nxt = _stats_path()
    resp = redirect(nxt, code=303)
    _admin_headers(resp)
    return _set_session(resp, make_session(admin_user()))


def logout():
    resp = redirect(_login_path(), code=303)
    _admin_headers(resp)
    return _clear_session(resp)


def _stats_path():
    if request.path.startswith('/rating/'):
        return '/rating/admin/stats'
    # Through the site proxy the browser path is /rating/admin/stats, but
    # Flask sees /admin/stats after nginx rewrite. Prefer the public path
    # when the request came through abadis-med.
    host = (request.host or '').split(':', 1)[0]
    if host in ('abadis-ratings',) or (request.headers.get('X-Forwarded-Host') or '').endswith('abadis-med.com'):
        return '/rating/admin/stats'
    return '/admin/stats'


def _login_path():
    return _stats_path()


def parse_range():
    raw = (request.args.get('days') or '7').strip()
    days = 7
    if raw in ('7', '30', '90'):
        days = int(raw)
    lang = (request.args.get('lang') or '').strip().lower()
    if lang not in LANGS:
        lang = ''
    end = tehran_today()
    start = end - timedelta(days=days - 1)
    return days, lang, start, end


def load_dashboard(days, lang, start, end):
    ensure_schema()
    where = 'day BETWEEN %s AND %s'
    params: list = [start, end]
    if lang:
        where += ' AND lang = %s'
        params.append(lang)
    with db.connect() as conn:
        daily = conn.execute(
            f'''SELECT day, SUM(views) AS views, SUM(home_views) AS home_views, SUM(visitors) AS visitors
                FROM stats_daily WHERE {where}
                GROUP BY day ORDER BY day''',
            params,
        ).fetchall()
        totals = conn.execute(
            f'''SELECT COALESCE(SUM(views), 0) AS views,
                       COALESCE(SUM(home_views), 0) AS home_views,
                       COALESCE(SUM(visitors), 0) AS visitors
                FROM stats_daily WHERE {where}''',
            params,
        ).fetchone()
        if not lang:
            unique_days = conn.execute(
                '''SELECT day, COUNT(*) AS visitors FROM stats_visitors
                   WHERE day BETWEEN %s AND %s GROUP BY day''',
                (start, end),
            ).fetchall()
            unique_total = conn.execute(
                '''SELECT COUNT(*) AS visitors FROM stats_visitors
                   WHERE day BETWEEN %s AND %s''',
                (start, end),
            ).fetchone()
        else:
            unique_days = []
            unique_total = None
        pages = conn.execute(
            f'''SELECT path, SUM(views) AS views FROM stats_pages WHERE {where}
                GROUP BY path ORDER BY views DESC, path LIMIT 20''',
            params,
        ).fetchall()
        sources = conn.execute(
            f'''SELECT source, SUM(views) AS views FROM stats_sources WHERE {where}
                GROUP BY source ORDER BY views DESC, source LIMIT 20''',
            params,
        ).fetchall()
        events = conn.execute(
            f'''SELECT kind, SUM(n) AS n FROM stats_events WHERE {where}
                GROUP BY kind ORDER BY n DESC, kind''',
            params,
        ).fetchall()
        event_rows = conn.execute(
            f'''SELECT kind, label, SUM(n) AS n FROM stats_events WHERE {where}
                GROUP BY kind, label ORDER BY n DESC, kind, label LIMIT 30''',
            params,
        ).fetchall()
        langs = conn.execute(
            '''SELECT lang, SUM(views) AS views, SUM(home_views) AS home_views, SUM(visitors) AS visitors
               FROM stats_daily WHERE day BETWEEN %s AND %s
               GROUP BY lang ORDER BY lang''',
            (start, end),
        ).fetchall()
    by_day = {row['day']: row for row in daily}
    unique_by_day = {row['day']: int(row['visitors']) for row in unique_days}
    series = []
    cursor = start
    while cursor <= end:
        row = by_day.get(cursor)
        visitors = unique_by_day.get(cursor, 0) if not lang else (int(row['visitors']) if row else 0)
        series.append({
            'date': cursor,
            'views': int(row['views']) if row else 0,
            'home_views': int(row['home_views']) if row else 0,
            'visitors': visitors,
        })
        cursor += timedelta(days=1)
    visitors_total = int(unique_total['visitors']) if unique_total is not None else int(totals['visitors'])
    return {
        'totals': {
            'views': int(totals['views']),
            'home_views': int(totals['home_views']),
            'visitors': visitors_total,
        },
        'days': series,
        'pages': pages,
        'sources': sources,
        'events': events,
        'event_rows': event_rows,
        'langs': langs,
    }


def stats_page():
    if not configured():
        return _html(login_page('سامانه آمار هنوز پیکربندی نشده است.'), 503)
    if not current_user():
        return _html(login_page(), 401)
    days, lang, start, end = parse_range()
    try:
        data = load_dashboard(days, lang, start, end)
    except Exception as exc:
        log.warning('stats dashboard failed: %s', exc.__class__.__name__)
        return _html(login_page('خواندن آمار ممکن نشد.'), 503)
    return _html(dashboard_page(days, lang, start, end, data))


def fa_digits(value):
    text = str(value)
    return text.translate(str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹'))


def fa_num(value):
    n = int(value)
    grouped = f'{n:,}'.replace(',', '٬')
    return fa_digits(grouped)


def jalali_label(day):
    # Compact Gregorian ISO is stable in tables; show Persian digits.
    return '<bdi dir="ltr">' + fa_digits(day.isoformat()) + '</bdi>'


KIND_FA = {
    'outbound': 'پیوند خروجی',
    'phone': 'تماس تلفنی',
    'whatsapp': 'واتساپ',
    'email': 'ایمیل',
    'cta': 'دکمه اقدام',
    'download': 'دانلود',
    'form_submit': 'ارسال فرم',
}
LANG_FA = {'fa': 'فارسی', 'en': 'English', 'ar': 'العربية'}
SOURCE_FA = {'direct': 'مستقیم'}


def source_label(source):
    if source in SOURCE_FA:
        return SOURCE_FA[source]
    if source.startswith('utm:'):
        return 'utm: ' + source[4:]
    return source


def bar_chart(series, key, color):
    peak = max((row[key] for row in series), default=0) or 1
    width = 640
    height = 140
    n = max(len(series), 1)
    gap = 2
    bar_w = max(2, (width - gap * n) / n)
    parts = [
        f'<svg class="chart" viewBox="0 0 {width} {height}" role="img" aria-hidden="true">'
    ]
    for i, row in enumerate(series):
        h = int((row[key] / peak) * (height - 8))
        x = i * (bar_w + gap)
        y = height - h
        parts.append(
            f'<rect x="{x:.1f}" y="{y:.1f}" width="{bar_w:.1f}" height="{h:.1f}" fill="{color}" rx="1"></rect>'
        )
    parts.append('</svg>')
    return ''.join(parts)


PAGE_CSS = '''
@font-face { font-family: "Kalameh"; src: url("/assets/fonts/kalameh/KalamehWeb-FaNum-Regular.woff2") format("woff2"); font-weight: 400; font-display: swap; }
@font-face { font-family: "Kalameh"; src: url("/assets/fonts/kalameh/KalamehWeb-FaNum-Medium.woff2") format("woff2"); font-weight: 500; font-display: swap; }
@font-face { font-family: "Kalameh"; src: url("/assets/fonts/kalameh/KalamehWeb-FaNum-Bold.woff2") format("woff2"); font-weight: 700; font-display: swap; }
:root { color-scheme: light dark; --bg:#f3fafa; --card:#fff; --ink:#123; --muted:#3d5c5d; --line:#cfe3e3; --teal:#066163; --teal2:#0e7475; --bar:#087673; }
@media (prefers-color-scheme: dark) {
  :root { --bg:#061719; --card:#0b2426; --ink:#e8f3f3; --muted:#b7d0d0; --line:#1d3d3f; --teal:#7dcdce; --teal2:#9ad8d8; --bar:#3aa3a4; }
}
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: var(--bg); color: var(--ink); font-family: Kalameh, sans-serif; font-size: 16px; line-height: 1.8; letter-spacing: 0; }
body { min-height: 100vh; }
a { color: var(--teal); }
.wrap { max-width: 980px; margin: 0 auto; padding: 20px 16px 48px; }
h1 { font-size: 1.45rem; line-height: 1.3; margin: 0 0 8px; font-weight: 700; }
h2 { font-size: 1.1rem; line-height: 1.35; margin: 0 0 10px; font-weight: 700; }
p, label { margin: 0 0 10px; }
.muted { color: var(--muted); font-size: 0.92rem; }
.card { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 16px; margin: 14px 0; }
.row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.kpi { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 12px; }
.kpi b { display: block; font-size: 1.35rem; font-variant-numeric: tabular-nums; }
.btn, button, .chip { font-family: inherit; font-size: 16px; min-height: 44px; border-radius: 10px; border: 1px solid var(--line); background: var(--card); color: var(--ink); padding: 8px 12px; text-decoration: none; display: inline-flex; align-items: center; }
.chip.is-on, button.primary { background: #066163; color: #fff; border-color: #066163; }
input { font-family: inherit; font-size: 16px; width: 100%; min-height: 44px; border-radius: 10px; border: 1px solid var(--line); padding: 8px 10px; background: var(--bg); color: var(--ink); }
table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
th, td { text-align: start; padding: 8px 6px; border-bottom: 1px solid var(--line); vertical-align: top; }
th { font-weight: 500; color: var(--muted); font-size: 0.9rem; }
.scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
.chart { width: 100%; height: 140px; display: block; }
.err { color: #9b2c2c; }
.actions { margin-top: 14px; display: flex; justify-content: flex-start; }
@media (max-width: 640px) { .kpis { grid-template-columns: 1fr; } }
'''


def login_page(error=''):
    err = f'<p class="err">{html.escape(error)}</p>' if error else ''
    action = html.escape(_stats_path().replace('/admin/stats', '/admin/login'))
    nxt = html.escape(_stats_path())
    return f'''<!DOCTYPE html>
<html lang="fa-IR" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>ورود آمار بازدید آبادیس</title>
<style>{PAGE_CSS}</style>
</head>
<body>
<main class="wrap">
  <h1>آمار بازدید آبادیس</h1>
  <p class="muted">ورود با نام کاربری و رمز عبور.</p>
  <form class="card" method="post" action="{action}">
    {err}
    <input type="hidden" name="next" value="{nxt}">
    <label for="username">نام کاربری</label>
    <input id="username" name="username" autocomplete="username" required>
    <label for="password">رمز عبور</label>
    <input id="password" name="password" type="password" autocomplete="current-password" required>
    <p class="actions"><button class="primary" type="submit">ورود</button></p>
  </form>
</main>
</body>
</html>
'''


def _qs(days, lang):
    parts = [f'days={days}']
    if lang:
        parts.append('lang=' + lang)
    return '?' + '&amp;'.join(parts)


def dashboard_page(days, lang, start, end, data):
    base = html.escape(_stats_path())
    chips = []
    for n, label in ((7, '۷ روز'), (30, '۳۰ روز'), (90, '۹۰ روز')):
        on = ' is-on' if n == days else ''
        chips.append(f'<a class="chip{on}" href="{base}{_qs(n, lang)}">{label}</a>')
    lang_chips = [f'<a class="chip{" is-on" if not lang else ""}" href="{base}{_qs(days, "")}">همه زبان‌ها</a>']
    for code in LANGS:
        on = ' is-on' if lang == code else ''
        lang_chips.append(f'<a class="chip{on}" href="{base}{_qs(days, code)}">{LANG_FA[code]}</a>')
    totals = data['totals']
    page_rows = ''.join(
        f'<tr><td><bdi dir="ltr">{html.escape(row["path"])}</bdi></td><td>{fa_num(row["views"])}</td></tr>'
        for row in data['pages']
    ) or '<tr><td colspan="2">داده‌ای نیست.</td></tr>'
    source_rows = ''.join(
        f'<tr><td><bdi dir="auto">{html.escape(source_label(row["source"]))}</bdi></td><td>{fa_num(row["views"])}</td></tr>'
        for row in data['sources']
    ) or '<tr><td colspan="2">داده‌ای نیست.</td></tr>'
    event_sum = ''.join(
        f'<tr><td>{html.escape(KIND_FA.get(row["kind"], row["kind"]))}</td><td>{fa_num(row["n"])}</td></tr>'
        for row in data['events']
    ) or '<tr><td colspan="2">داده‌ای نیست.</td></tr>'
    event_detail = ''.join(
        f'<tr><td>{html.escape(KIND_FA.get(row["kind"], row["kind"]))}</td><td><bdi dir="auto">{html.escape(row["label"])}</bdi></td><td>{fa_num(row["n"])}</td></tr>'
        for row in data['event_rows']
    ) or '<tr><td colspan="3">داده‌ای نیست.</td></tr>'
    lang_rows = ''.join(
        f'<tr><td>{html.escape(LANG_FA.get(row["lang"], row["lang"]))}</td><td>{fa_num(row["views"])}</td><td>{fa_num(row["home_views"])}</td><td>{fa_num(row["visitors"])}</td></tr>'
        for row in data['langs']
    ) or '<tr><td colspan="4">داده‌ای نیست.</td></tr>'
    day_rows = ''.join(
        f'<tr><td>{jalali_label(row["date"])}</td><td>{fa_num(row["views"])}</td><td>{fa_num(row["home_views"])}</td><td>{fa_num(row["visitors"])}</td></tr>'
        for row in data['days']
    )
    logout_action = html.escape(_stats_path().replace('/admin/stats', '/admin/logout'))
    return f'''<!DOCTYPE html>
<html lang="fa-IR" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>آمار بازدید آبادیس</title>
<style>{PAGE_CSS}</style>
</head>
<body>
<main class="wrap">
  <div class="row" style="justify-content:space-between">
    <div>
      <h1>آمار بازدید آبادیس</h1>
      <p class="muted">از {jalali_label(start)} تا {jalali_label(end)} — زمان تهران. شمارش بدون کوکی.</p>
    </div>
    <form method="post" action="{logout_action}"><button type="submit">خروج</button></form>
  </div>
  <div class="row">{''.join(chips)}</div>
  <div class="row" style="margin-top:8px">{''.join(lang_chips)}</div>
  <section class="kpis" style="margin-top:14px">
    <div class="kpi"><span class="muted">بازدید صفحات</span><b>{fa_num(totals["views"])}</b></div>
    <div class="kpi"><span class="muted">بازدید صفحه اصلی</span><b>{fa_num(totals["home_views"])}</b></div>
    <div class="kpi"><span class="muted">بازدیدکننده یکتا</span><b>{fa_num(totals["visitors"])}</b></div>
  </section>
  <section class="card">
    <h2>بازدید صفحات در روز</h2>
    {bar_chart(data["days"], "views", "#087673")}
  </section>
  <section class="card">
    <h2>بازدید صفحه اصلی در روز</h2>
    {bar_chart(data["days"], "home_views", "#0e7475")}
  </section>
  <section class="card">
    <h2>جدول روزانه</h2>
    <div class="scroll"><table><thead><tr><th>روز</th><th>بازدید</th><th>صفحه اصلی</th><th>یکتا</th></tr></thead><tbody>{day_rows}</tbody></table></div>
  </section>
  <section class="card">
    <h2>زبان‌ها</h2>
    <div class="scroll"><table><thead><tr><th>زبان</th><th>بازدید</th><th>صفحه اصلی</th><th>یکتا</th></tr></thead><tbody>{lang_rows}</tbody></table></div>
  </section>
  <section class="card">
    <h2>صفحات پربازدید</h2>
    <div class="scroll"><table><thead><tr><th>صفحه</th><th>بازدید</th></tr></thead><tbody>{page_rows}</tbody></table></div>
  </section>
  <section class="card">
    <h2>منبع ورود</h2>
    <p class="muted">دامنه ارجاع، utm_source، یا مستقیم.</p>
    <div class="scroll"><table><thead><tr><th>منبع</th><th>بازدید</th></tr></thead><tbody>{source_rows}</tbody></table></div>
  </section>
  <section class="card">
    <h2>کلیک‌ها</h2>
    <div class="scroll"><table><thead><tr><th>نوع</th><th>تعداد</th></tr></thead><tbody>{event_sum}</tbody></table></div>
    <h2 style="margin-top:16px">جزئیات کلیک</h2>
    <div class="scroll"><table><thead><tr><th>نوع</th><th>برچسب</th><th>تعداد</th></tr></thead><tbody>{event_detail}</tbody></table></div>
  </section>
</main>
</body>
</html>
'''
