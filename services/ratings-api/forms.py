"""Website form delivery for the ratings Flask app.

POST /forms/submit emails the fixed inbox. Ratings routes, the database and
the existing environment variables are not used here. Mail settings that are
missing or an SMTP server that is down fail this endpoint only.
"""
from __future__ import annotations

import logging
import os
import re
import smtplib
import ssl
import threading
import time
from email.message import EmailMessage
from email.utils import parseaddr

from flask import jsonify, request

log = logging.getLogger('ratings.forms')

FORM_MAILBOX = 'forms@abadis-med.com'
_DEFAULT_ORIGINS = 'https://abadis-med.com,https://www.abadis-med.com'
_EMAIL_RE = re.compile(r'^[^@\s]+@[^@\s]+\.[^@\s]+$')
_CTRL_RE = re.compile(r'[\r\n\x00]')
_FORM_NAMES = {
    'contact': 'contact',
    'leadform': 'contact',
    'careers': 'careers',
    'export': 'export',
    'quote': 'export',
    'solution': 'solution',
}
_LANGS = {'fa': 'FA', 'en': 'EN', 'ar': 'AR', 'fa-ir': 'FA'}
_SKIP_FIELDS = {'_gotcha', 'form_name', 'lang', 'language', 'page', 'to', 'recipient', 'mail_to'}
_REPLY_KEYS = ('email', 'Email', 'ایمیل', 'البريد الإلكتروني', 'پست الکترونیک')

_lock = threading.Lock()
_ip_hits: dict[str, list[float]] = {}
_global_hits: list[float] = []


def allowed_origins():
    raw = os.environ.get('FORM_ALLOWED_ORIGINS', _DEFAULT_ORIGINS).strip() or _DEFAULT_ORIGINS
    return [item.strip().rstrip('/') for item in raw.split(',') if item.strip()]


def origin_allowed():
    origin = request.headers.get('Origin', '')
    if not origin:
        return True
    return origin.rstrip('/') in allowed_origins()


def _int_env(name, default, minimum=1):
    try:
        return max(minimum, int(os.environ.get(name, str(default))))
    except ValueError:
        return default


def max_bytes():
    return _int_env('FORM_MAX_BYTES', 262144, 1024)


def max_attach_bytes():
    return _int_env('FORM_MAX_ATTACH_BYTES', 524288, 0)


def field_chars():
    return _int_env('FORM_MAX_FIELD_CHARS', 4000, 32)


def smtp_timeout():
    return _int_env('FORM_SMTP_TIMEOUT', 12, 1)


def mail_to():
    value = (os.environ.get('FORM_MAIL_TO') or FORM_MAILBOX).strip()
    return value or FORM_MAILBOX


def mail_from():
    value = (os.environ.get('FORM_MAIL_FROM') or FORM_MAILBOX).strip()
    return value or FORM_MAILBOX


def smtp_ready():
    return bool(os.environ.get('FORM_SMTP_HOST', '').strip())


def _clean(value, limit=None):
    text = '' if value is None else str(value)
    text = text.replace('\x00', '')
    if limit is not None and len(text) > limit:
        text = text[:limit]
    return text


def _header_safe(value):
    return _CTRL_RE.sub(' ', _clean(value)).strip()


def valid_email(value):
    text = _header_safe(value)
    if not text or len(text) > 254 or not _EMAIL_RE.match(text):
        return ''
    _, addr = parseaddr(text)
    if addr != text or _CTRL_RE.search(addr):
        return ''
    return addr


def visitor_ip():
    # Reuse the ratings visitor selection so a forged X-Forwarded-For prefix
    # cannot pick the rate-limit bucket. Import late to avoid a cycle.
    from app import visitor_ip as ratings_visitor_ip
    return ratings_visitor_ip() or (request.remote_addr or '')


def _prune(hits, now, window=60):
    return [stamp for stamp in hits if now - stamp < window]


def rate_limited(ip):
    now = time.time()
    per_ip = _int_env('FORM_RATE_PER_MIN', 5)
    global_max = _int_env('FORM_RATE_GLOBAL_PER_MIN', 30)
    with _lock:
        global _global_hits
        _global_hits = _prune(_global_hits, now)
        bucket = _prune(_ip_hits.get(ip, []), now)
        if len(bucket) >= per_ip or len(_global_hits) >= global_max:
            _ip_hits[ip] = bucket
            return True
        bucket.append(now)
        _global_hits.append(now)
        _ip_hits[ip] = bucket
        if len(_ip_hits) > 4000:
            stale = [key for key, stamps in _ip_hits.items() if not _prune(stamps, now)]
            for key in stale:
                _ip_hits.pop(key, None)
        return False


def reset_limits():
    with _lock:
        _ip_hits.clear()
        _global_hits.clear()


def form_kind(raw):
    key = _clean(raw).strip().lower()
    return _FORM_NAMES.get(key, '')


def form_lang(raw):
    key = _clean(raw).strip().lower()
    if key in _LANGS:
        return _LANGS[key]
    if key.startswith('fa'):
        return 'FA'
    if key.startswith('en'):
        return 'EN'
    if key.startswith('ar'):
        return 'AR'
    return 'FA'


def collect_fields(form):
    limit = field_chars()
    fields = []
    seen = {}
    for key in form.keys():
        name = _clean(key, 120).strip()
        if not name or name in _SKIP_FIELDS:
            continue
        values = [_clean(item, limit).strip() for item in form.getlist(key)]
        values = [item for item in values if item]
        if not values:
            continue
        count = seen.get(name, 0)
        seen[name] = count + 1
        label = name if count == 0 else f'{name} ({count + 1})'
        fields.append((label, ', '.join(values) if len(values) > 1 else values[0]))
        if len(fields) >= 80:
            break
    return fields


def reply_to_from(form, fields):
    for key in _REPLY_KEYS:
        found = valid_email(form.get(key, ''))
        if found:
            return found
    for name, value in fields:
        if 'mail' in name.lower() or name.lower() in ('email', 'e-mail'):
            found = valid_email(value)
            if found:
                return found
    return ''


def collect_files(files):
    cap = max_attach_bytes()
    attached = []
    total = 0
    for item in files:
        if not item or not item.filename:
            continue
        data = item.read()
        if not data:
            continue
        total += len(data)
        if cap <= 0 or total > cap:
            raise ValueError('attach')
        filename = os.path.basename(_header_safe(item.filename)) or 'attachment'
        attached.append((filename, item.mimetype or 'application/octet-stream', data))
    return attached


def build_message(kind, lang, fields, reply_to, page, files):
    subject = _header_safe(f'Abadis {kind} form ({lang})')
    lines = [
        f'Form: {kind}',
        f'Language: {lang}',
    ]
    if page:
        lines.append(f'Page: {page}')
    lines.append('')
    for name, value in fields:
        lines.append(f'{name}: {value}')
    msg = EmailMessage()
    msg['Subject'] = subject
    msg['From'] = mail_from()
    msg['To'] = mail_to()
    if reply_to:
        msg['Reply-To'] = reply_to
    msg.set_content('\n'.join(lines) + '\n', charset='utf-8')
    for filename, mimetype, data in files:
        maintype, _, subtype = mimetype.partition('/')
        msg.add_attachment(
            data,
            maintype=maintype or 'application',
            subtype=subtype or 'octet-stream',
            filename=filename,
        )
    return msg


def smtp_mode():
    raw = os.environ.get('FORM_SMTP_TLS', '').strip().lower()
    if raw in ('ssl', 'smtps'):
        return 'ssl'
    if raw in ('starttls', 'tls'):
        return 'starttls'
    if raw in ('none', 'plain', 'off'):
        return 'none'
    port = _int_env('FORM_SMTP_PORT', 587, 1)
    return 'ssl' if port == 465 else 'starttls'


def send_mail(msg):
    host = os.environ.get('FORM_SMTP_HOST', '').strip()
    if not host:
        raise RuntimeError('mail_unconfigured')
    port = _int_env('FORM_SMTP_PORT', 465 if smtp_mode() == 'ssl' else 587, 1)
    user = os.environ.get('FORM_SMTP_USER', '').strip()
    password = os.environ.get('FORM_SMTP_PASS', '')
    timeout = smtp_timeout()
    mode = smtp_mode()
    context = ssl.create_default_context()
    if mode == 'ssl':
        client = smtplib.SMTP_SSL(host, port, context=context, timeout=timeout)
    else:
        client = smtplib.SMTP(host, port, timeout=timeout)
    with client:
        if mode == 'starttls':
            client.starttls(context=context)
        if user:
            client.login(user, password)
        client.send_message(msg)


def submit():
    if request.method == 'OPTIONS':
        return ('', 204)
    if not origin_allowed():
        return jsonify(ok=False, error='origin'), 403
    length = request.content_length
    if length is not None and length > max_bytes():
        return jsonify(ok=False, error='too_large'), 413
    ip = visitor_ip()
    if rate_limited(ip):
        resp = jsonify(ok=False, error='rate')
        resp.status_code = 429
        resp.headers['Retry-After'] = '60'
        return resp
    form = request.form
    if _clean(form.get('_gotcha', '')).strip():
        return jsonify(ok=True)
    kind = form_kind(form.get('form_name', ''))
    if not kind:
        return jsonify(ok=False, error='form'), 400
    fields = collect_fields(form)
    if not fields:
        return jsonify(ok=False, error='empty'), 400
    lang = form_lang(form.get('lang') or form.get('language') or '')
    page = _header_safe(form.get('page', ''))[:300]
    reply_to = reply_to_from(form, fields)
    try:
        files = collect_files(request.files.values())
    except ValueError:
        return jsonify(ok=False, error='attach'), 413
    if not smtp_ready():
        log.warning('form mail skipped: FORM_SMTP_HOST is not set')
        return jsonify(ok=False, error='mail'), 503
    try:
        send_mail(build_message(kind, lang, fields, reply_to, page, files))
    except Exception as exc:
        log.warning('form mail failed: %s', exc.__class__.__name__)
        return jsonify(ok=False, error='mail'), 502
    try:
        import stats
        stats.bump_ops('form_ok')
    except Exception:
        pass
    return jsonify(ok=True)
