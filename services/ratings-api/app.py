"""Article and product ratings API.

GET  /health
GET  /ratings/<slug>  -> {slug, average, count}
POST /vote            -> {url, stars} -> {slug, average, count, already}
GET  /products        -> {products: [{key, average, count}, ...]}
GET  /products/<key>  -> {key, average, count}
POST /products/vote   -> {key, stars} -> {key, average, count, already}
POST /forms/submit    -> website form delivery (see forms.py)
POST /hit             -> first-party page view or click (see stats.py)
GET  /admin/stats     -> password-protected visit dashboard (see stats.py)
POST /admin/import-summary -> upsert daily server-log summary (see stats.py)

The visitor is an HMAC of the proxy-appended client IP plus a random cookie.
Neither the raw IP nor any other personal data is stored.
"""
import json
import logging
import os
import re
from decimal import ROUND_HALF_UP, Decimal

from flask import Flask, jsonify, request

import db
import forms
import stats
from normalize import (
    COOKIE_NAME,
    article_slug,
    clean_ip,
    hash_ip,
    ip_is_public,
    new_cookie,
    on_private_network,
    select_visitor_ip,
    site_proxy_request,
    valid_cookie,
)

log = logging.getLogger('ratings.ip')

app = Flask(__name__)
# Votes stay capped at 2048 bytes in the handlers. Form posts need a higher
# ceiling; forms.max_bytes() enforces FORM_MAX_BYTES on /forms/submit.
app.config['MAX_CONTENT_LENGTH'] = 262144
app.json.ensure_ascii = False
_VOTE_MAX_BYTES = 2048

_DEFAULT_ORIGIN = 'https://abadis-med.com'


def allowed_origins():
    raw = os.environ.get('ALLOWED_ORIGINS', _DEFAULT_ORIGIN).strip()
    if not raw:
        raw = _DEFAULT_ORIGIN
    return [item.strip().rstrip('/') for item in raw.split(',') if item.strip()]


def rate_limit():
    try:
        return max(1, int(os.environ.get('RATE_PER_MIN', '10')))
    except ValueError:
        return 10


def proxy_hops(via_site_proxy):
    """Hop count for this request.

    ``TRUSTED_PROXY_HOPS`` applies only to the same-origin /rating/ proxy.
    Default 3: Liara's edge for abadis-med, abadis-med nginx, then the
    platform nginx on port 80 in front of gunicorn. Each appends the
    address it accepted. The public liara.run host stays at 1 unless
    ``TRUSTED_PROXY_HOPS_PUBLIC`` is set, so a visitor-supplied
    X-Forwarded-For prefix cannot choose the bucket.
    """
    if via_site_proxy:
        raw = os.environ.get('TRUSTED_PROXY_HOPS', '').strip()
        fallback = 3
    else:
        raw = os.environ.get('TRUSTED_PROXY_HOPS_PUBLIC', '').strip()
        fallback = 1
    if not raw:
        return fallback
    try:
        return int(raw)
    except ValueError:
        return fallback


def secret():
    return os.environ.get('IP_HASH_SECRET', '')


def public_average(total, count):
    quantized = (Decimal(total) / Decimal(count)).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)
    text = format(quantized, 'f')
    if '.' in text:
        text = text.rstrip('0').rstrip('.')
    return json.loads(text)


def payload_for(row, already=None):
    body = {
        'slug': row['slug'],
        'average': public_average(row['vote_sum'], row['vote_count']),
        'count': int(row['vote_count']),
    }
    if already is not None:
        body['already'] = bool(already)
    return body


def origin_allowed():
    origin = request.headers.get('Origin', '')
    if not origin:
        return True
    return origin.rstrip('/') in allowed_origins()


def _debug_bucket(ip, hops, via, xff, real_ip):
    flag = os.environ.get('IP_BUCKET_DEBUG', '').strip().lower()
    if flag not in ('1', 'true', 'yes'):
        return
    key = secret()
    bucket = hash_ip(ip, key)[:8] if ip and len(key) >= 16 else 'none'
    parts = [piece for piece in str(xff or '').split(',') if piece.strip()]
    # Hashed bucket only. The raw address is never written.
    log.info(
        'rating-ip bucket=%s hops=%s via=%s xff_n=%s chosen_private=%s xri_public=%s xri_match=%s',
        bucket,
        hops,
        'proxy' if via else 'direct',
        len(parts),
        1 if on_private_network(ip) else 0,
        1 if ip_is_public(real_ip) else 0,
        1 if ip and clean_ip(real_ip) == ip else 0,
    )


def visitor_ip():
    host = request.host or ''
    remote = request.remote_addr or ''
    xff = request.headers.get('X-Forwarded-For', '')
    real_ip = request.headers.get('X-Real-IP', '')
    via = site_proxy_request(host, remote)
    hops = proxy_hops(via)
    ip = select_visitor_ip(xff, real_ip, remote, host, hops)
    _debug_bucket(ip, hops, via, xff, real_ip)
    return ip


def cookie_policy():
    """Same-origin /rating/ cookie, or the public-host cookie until that host expires.

    The browser stores the cookie on the host it called. Through the proxy that
    host is abadis-med.com and the path is /rating/. On abadis-ratings.liara.run
    the API paths are /vote and /ratings/, so Path=/rating would not be sent;
    SameSite=None keeps the cross-site cookie working there. Hashed-IP dedupe
    still applies when the cookie is missing.
    """
    if site_proxy_request(request.host or '', request.remote_addr or ''):
        return {'path': '/rating', 'samesite': 'Lax'}
    return {'path': '/', 'samesite': 'None'}


def attach_cookie(resp, cookie_id):
    if valid_cookie(request.cookies.get(COOKIE_NAME, '')):
        return cookie_id
    policy = cookie_policy()
    resp.set_cookie(
        COOKIE_NAME,
        cookie_id,
        max_age=400 * 24 * 60 * 60,
        secure=True,
        httponly=True,
        samesite=policy['samesite'],
        path=policy['path'],
    )
    return cookie_id


def current_or_new_cookie():
    return valid_cookie(request.cookies.get(COOKIE_NAME, '')) or new_cookie()


@app.after_request
def add_cors(resp):
    # Same-origin /rating/ does not need CORS. Allowed origins still get the
    # headers, which a same-origin browser ignores. Votes are not cacheable.
    resp.headers['Cache-Control'] = 'no-store'
    resp.headers['Vary'] = 'Origin'
    origin = request.headers.get('Origin', '').rstrip('/')
    form_path = request.path.startswith('/forms')
    allowed = forms.allowed_origins() if form_path else allowed_origins()
    if origin and origin in allowed:
        resp.headers['Access-Control-Allow-Origin'] = origin
        if not form_path:
            resp.headers['Access-Control-Allow-Credentials'] = 'true'
        resp.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
        resp.headers['Access-Control-Allow-Headers'] = 'Content-Type, Accept'
        resp.headers['Access-Control-Max-Age'] = '86400'
    return resp


@app.before_request
def preflight():
    if request.method == 'OPTIONS':
        return ('', 204)


@app.get('/health')
def health():
    try:
        with db.connect() as conn:
            conn.execute('SELECT 1')
    except Exception:
        return jsonify(ok=False), 503
    return jsonify(ok=True)


def forbid():
    return jsonify(error='forbidden'), 403


@app.route('/ratings/<path:slug>', methods=['GET', 'OPTIONS'])
def ratings(slug):
    if request.method == 'OPTIONS':
        return ('', 204)
    if not origin_allowed():
        return forbid()
    key = article_slug(slug)
    if not key:
        return jsonify(error='bad_request'), 400
    row = db.get_rating(key)
    if row is None:
        resp = jsonify(error='not_found')
        resp.status_code = 404
    else:
        resp = jsonify(payload_for(row))
        stats.bump_ops('rating_views')
    attach_cookie(resp, current_or_new_cookie())
    return resp


def vote_body_too_large():
    length = request.content_length
    return length is not None and length > _VOTE_MAX_BYTES


def parse_vote(payload):
    if not isinstance(payload, dict):
        raise ValueError('body')
    stars = payload.get('stars')
    if isinstance(stars, bool) or not isinstance(stars, int) or stars < 1 or stars > 5:
        raise ValueError('stars')
    slug = article_slug(payload.get('url'))
    if not slug:
        raise ValueError('url')
    return slug, stars


@app.route('/vote', methods=['POST', 'OPTIONS'])
def vote():
    if request.method == 'OPTIONS':
        return ('', 204)
    if not origin_allowed():
        return forbid()
    key = secret()
    if len(key) < 16:
        return jsonify(error='misconfigured'), 500
    ip = visitor_ip()
    if not ip:
        return jsonify(error='bad_request'), 400
    digest = hash_ip(ip, key)
    if db.rate_limited(digest, rate_limit()):
        resp = jsonify(error='rate_limited')
        resp.status_code = 429
        resp.headers['Retry-After'] = '60'
        attach_cookie(resp, current_or_new_cookie())
        return resp
    if vote_body_too_large():
        resp = jsonify(error='bad_request')
        resp.status_code = 400
        attach_cookie(resp, current_or_new_cookie())
        return resp
    try:
        slug, stars = parse_vote(request.get_json(silent=True))
    except ValueError:
        resp = jsonify(error='bad_request')
        resp.status_code = 400
        attach_cookie(resp, current_or_new_cookie())
        return resp
    cookie_id = current_or_new_cookie()
    try:
        row = db.cast_vote(slug, stars, digest, cookie_id)
    except db.UnknownSlug:
        resp = jsonify(error='not_found')
        resp.status_code = 404
        attach_cookie(resp, cookie_id)
        return resp
    resp = jsonify(payload_for(row, already=row['already']))
    attach_cookie(resp, cookie_id)
    return resp


_PRODUCT_KEY_RE = re.compile(r'^[a-z0-9-]{1,64}$')


def product_public(row, already=None):
    count = int(row['vote_count'])
    if count < 1:
        average = None
    else:
        average = public_average(row['vote_sum'], count)
    body = {'key': row['key'], 'average': average, 'count': count}
    if already is not None:
        body['already'] = bool(already)
    return body


def product_key(value):
    if not isinstance(value, str) or not _PRODUCT_KEY_RE.fullmatch(value.strip()):
        return None
    return value.strip()


def parse_stars(payload):
    if not isinstance(payload, dict):
        raise ValueError('body')
    stars = payload.get('stars')
    if isinstance(stars, bool) or not isinstance(stars, int) or stars < 1 or stars > 5:
        raise ValueError('stars')
    return stars


@app.route('/products', methods=['GET', 'OPTIONS'])
def product_list():
    if request.method == 'OPTIONS':
        return ('', 204)
    if not origin_allowed():
        return forbid()
    rows = db.list_products()
    resp = jsonify(products=[product_public(row) for row in rows])
    attach_cookie(resp, current_or_new_cookie())
    return resp


@app.route('/products/<key>', methods=['GET', 'OPTIONS'])
def product_one(key):
    if request.method == 'OPTIONS':
        return ('', 204)
    if not origin_allowed():
        return forbid()
    if key == 'vote' or not product_key(key):
        resp = jsonify(error='not_found')
        resp.status_code = 404
        attach_cookie(resp, current_or_new_cookie())
        return resp
    row = db.get_product(key)
    if row is None:
        resp = jsonify(error='not_found')
        resp.status_code = 404
    else:
        resp = jsonify(product_public(row))
    attach_cookie(resp, current_or_new_cookie())
    return resp


@app.route('/products/vote', methods=['POST', 'OPTIONS'])
def product_vote():
    if request.method == 'OPTIONS':
        return ('', 204)
    if not origin_allowed():
        return forbid()
    key_secret = secret()
    if len(key_secret) < 16:
        return jsonify(error='misconfigured'), 500
    ip = visitor_ip()
    if not ip:
        return jsonify(error='bad_request'), 400
    digest = hash_ip(ip, key_secret)
    if db.rate_limited(digest, rate_limit()):
        resp = jsonify(error='rate_limited')
        resp.status_code = 429
        resp.headers['Retry-After'] = '60'
        attach_cookie(resp, current_or_new_cookie())
        return resp
    if vote_body_too_large():
        resp = jsonify(error='bad_request')
        resp.status_code = 400
        attach_cookie(resp, current_or_new_cookie())
        return resp
    payload = request.get_json(silent=True)
    try:
        stars = parse_stars(payload)
        key = product_key(payload.get('key') if isinstance(payload, dict) else None)
    except ValueError:
        resp = jsonify(error='bad_request')
        resp.status_code = 400
        attach_cookie(resp, current_or_new_cookie())
        return resp
    if not key:
        resp = jsonify(error='bad_request')
        resp.status_code = 400
        attach_cookie(resp, current_or_new_cookie())
        return resp
    cookie_id = current_or_new_cookie()
    try:
        row = db.cast_product_vote(key, stars, digest, cookie_id)
    except db.UnknownKey:
        resp = jsonify(error='not_found')
        resp.status_code = 404
        attach_cookie(resp, cookie_id)
        return resp
    resp = jsonify(product_public(row, already=row['already']))
    attach_cookie(resp, cookie_id)
    return resp


@app.route('/forms/submit', methods=['POST', 'OPTIONS'])
def form_submit():
    return forms.submit()


@app.route('/hit', methods=['POST', 'OPTIONS'])
def stats_hit():
    return stats.hit()


@app.route('/admin/stats', methods=['GET'])
@app.route('/admin/stats/', methods=['GET'])
def stats_admin():
    return stats.stats_page()


@app.route('/admin/login', methods=['POST'])
def stats_login():
    return stats.login()


@app.route('/admin/logout', methods=['POST'])
def stats_logout():
    return stats.logout()


@app.route('/admin/import-summary', methods=['POST'])
def stats_import_summary():
    return stats.import_summary()


@app.errorhandler(413)
def too_large(_err):
    if request.path.startswith('/forms'):
        return jsonify(ok=False, error='too_large'), 413
    return jsonify(error='bad_request'), 400


if __name__ == '__main__':
    if len(secret()) < 16:
        raise SystemExit('IP_HASH_SECRET must be at least 16 characters')
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', '8000')))
