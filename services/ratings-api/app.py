"""Article ratings API for Liara.

GET  /health
GET  /ratings/<slug>  -> {slug, average, count}
POST /vote            -> {url, stars} -> {slug, average, count, already}

The visitor is an HMAC of the proxy-appended client IP plus a random cookie.
Neither the raw IP nor any other personal data is stored.
"""
import json
import os
from decimal import ROUND_HALF_UP, Decimal

from flask import Flask, jsonify, request

import db
from normalize import (
    COOKIE_NAME,
    article_slug,
    client_ip,
    hash_ip,
    new_cookie,
    valid_cookie,
)

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 2048
app.json.ensure_ascii = False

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


def proxy_hops():
    try:
        return int(os.environ.get('TRUSTED_PROXY_HOPS', '1'))
    except ValueError:
        return 1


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


def visitor_ip():
    return client_ip(
        request.headers.get('X-Forwarded-For', ''),
        request.headers.get('X-Real-IP', ''),
        request.remote_addr or '',
        proxy_hops(),
    )


def attach_cookie(resp, cookie_id):
    if valid_cookie(request.cookies.get(COOKIE_NAME, '')):
        return cookie_id
    resp.set_cookie(
        COOKIE_NAME,
        cookie_id,
        max_age=400 * 24 * 60 * 60,
        secure=True,
        httponly=True,
        samesite='None',
        path='/',
    )
    return cookie_id


def current_or_new_cookie():
    return valid_cookie(request.cookies.get(COOKIE_NAME, '')) or new_cookie()


@app.after_request
def add_cors(resp):
    resp.headers['Vary'] = 'Origin'
    origin = request.headers.get('Origin', '').rstrip('/')
    if origin and origin in allowed_origins():
        resp.headers['Access-Control-Allow-Origin'] = origin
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
    attach_cookie(resp, current_or_new_cookie())
    return resp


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


if __name__ == '__main__':
    if len(secret()) < 16:
        raise SystemExit('IP_HASH_SECRET must be at least 16 characters')
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', '8000')))
