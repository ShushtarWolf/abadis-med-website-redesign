#!/usr/bin/env python3
"""Build one daily_log_summary row from abadis-med Liara logs and import it.

Environment:
  LIARA_API_TOKEN          Liara API token (required to pull logs)
  LIARA_APP                App name. Default abadis-med
  LIARA_TEAM_ID            Optional 24-character team id
  STATS_IMPORT_URL         Default https://abadis-med.com/rating/admin/import-summary
  STATS_ADMIN_USER         Admin username for HTTP Basic
  STATS_ADMIN_PASSWORD     Admin password for HTTP Basic
  GSC_CLICKS               Optional Search Console clicks for the date
  GSC_IMPRESSIONS          Optional Search Console impressions for the date

Usage:
  python3 scripts/liara_log_summary.py 2026-12-31
  python3 scripts/liara_log_summary.py 2026-12-31 --dry-run
"""
from __future__ import annotations

import argparse
import base64
import hashlib
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

TEHRAN = ZoneInfo('Asia/Tehran')
API = 'https://api.liara.ir/v2/projects/{app}/logs'
BOT_RE = re.compile(
    r'bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|'
    r'headless|phantom|puppeteer|playwright|selenium|lighthouse|pagespeed|'
    r'python-requests|curl/|wget/|go-http-client|okhttp|java/|scrapy|'
    r'ahrefs|semrush|mj12|dotbot|petalbot|bytespider|gptbot|claudebot|'
    r'applebot|yandex|baiduspider|uptimerobot|pingdom|statuscake|monitor',
    re.I,
)
LINE_RE = re.compile(
    r'(?P<ip>\S+) \S+ \S+ \[(?P<time>[^\]]+)\] '
    r'"(?P<method>[A-Z]+) (?P<path>\S+) [^"]*" '
    r'(?P<status>\d{3}) \S+ "(?P<ref>[^"]*)" "(?P<ua>[^"]*)"'
)
HTML_SKIP = re.compile(
    r'\.(?:css|js|mjs|map|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|eot|pdf|zip|mp4|webm|json|xml|txt)(?:\?|$)',
    re.I,
)
HOME = {
    '/': 'fa',
    '/index.html': 'fa',
    '/en': 'en',
    '/en/': 'en',
    '/en/index.html': 'en',
    '/arabic': 'ar',
    '/arabic/': 'ar',
    '/arabic/index.html': 'ar',
}


def tehran_day_bounds(day):
    start = datetime(day.year, day.month, day.day, tzinfo=TEHRAN)
    end = start + timedelta(days=1)
    return int(start.timestamp()), int(end.timestamp())


def is_bot(ua):
    text = (ua or '').strip()
    if len(text) < 12:
        return True
    return bool(BOT_RE.search(text))


def clean_path(path):
    raw = urllib.parse.unquote((path or '').split('?', 1)[0])
    if not raw.startswith('/'):
        return ''
    if raw.endswith('/index.html'):
        raw = raw[: -len('index.html')]
    return raw or '/'


def is_html_page(path):
    if not path or path.startswith('/rating/') or path.startswith('/assets/'):
        return False
    if HTML_SKIP.search(path):
        return False
    return True


def ref_domain(value):
    if not value or value == '-':
        return 'direct'
    try:
        host = urllib.parse.urlsplit(value).hostname or ''
    except ValueError:
        host = ''
    host = host.lower()
    if not host:
        return 'direct'
    if host in ('abadis-med.com', 'www.abadis-med.com'):
        return 'internal'
    return host


def parse_line(line):
    match = LINE_RE.search(line or '')
    if not match:
        return None
    if match.group('method') != 'GET':
        return None
    if match.group('status') not in ('200', '304'):
        return None
    if is_bot(match.group('ua')):
        return None
    path = clean_path(match.group('path'))
    if not is_html_page(path):
        return None
    try:
        stamp = datetime.strptime(match.group('time'), '%d/%b/%Y:%H:%M:%S %z')
    except ValueError:
        stamp = None
    hour = stamp.astimezone(TEHRAN).hour if stamp else 0
    visitor = hashlib.sha256(
        ((match.group('ip') or '') + '\n' + (match.group('ua') or '')).encode('utf-8')
    ).hexdigest()
    return {
        'path': path,
        'hour': hour,
        'ref': ref_domain(match.group('ref')),
        'visitor': visitor,
    }


def summarize(lines, day, gsc_clicks=None, gsc_impressions=None):
    pages = Counter()
    refs = Counter()
    hourly = [0] * 24
    visitors = set()
    home = {'fa': 0, 'en': 0, 'ar': 0}
    views = 0
    for line in lines:
        row = parse_line(line)
        if not row:
            continue
        views += 1
        pages[row['path']] += 1
        refs[row['ref']] += 1
        hourly[row['hour']] += 1
        visitors.add(row['visitor'])
        lang = HOME.get(row['path'])
        if lang:
            home[lang] += 1
    top = [{'path': path, 'views': n} for path, n in pages.most_common(15)]
    payload = {
        'date': day.isoformat(),
        'page_views': views,
        'unique_visitors': len(visitors),
        'homepage_fa': home['fa'],
        'homepage_en': home['en'],
        'homepage_ar': home['ar'],
        'referrers': dict(refs),
        'top_pages': top,
        'hourly': hourly,
        'source': 'liara-logs',
    }
    if gsc_clicks is not None:
        payload['gsc_clicks'] = int(gsc_clicks)
    if gsc_impressions is not None:
        payload['gsc_impressions'] = int(gsc_impressions)
    return payload


def fetch_logs(app, token, start, end, team_id=''):
    lines = []
    cursor = start
    seen = set()
    while cursor < end:
        query = {'start': cursor, 'end': end, 'direction': 'forward'}
        if team_id:
            query['teamID'] = team_id
        url = API.format(app=urllib.parse.quote(app)) + '?' + urllib.parse.urlencode(query)
        req = urllib.request.Request(url, headers={'Authorization': 'Bearer ' + token})
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = json.loads(resp.read().decode('utf-8'))
        batch = []
        for stream in data.get('data') or []:
            for item in stream.get('values') or []:
                if not item or len(item) < 2:
                    continue
                batch.append((item[0], item[1]))
        if not batch:
            break
        last_ns = None
        added = 0
        for stamp, line in batch:
            key = (stamp, line)
            if key in seen:
                continue
            seen.add(key)
            lines.append(line)
            last_ns = stamp
            added += 1
        if not added or last_ns is None:
            break
        next_start = int(str(last_ns)[:10]) + 1
        if next_start <= cursor:
            break
        cursor = next_start
        if len(batch) < 100:
            break
    return lines


def post_summary(url, user, password, payload):
    body = json.dumps(payload, ensure_ascii=False).encode('utf-8')
    token = base64.b64encode(f'{user}:{password}'.encode('utf-8')).decode('ascii')
    req = urllib.request.Request(
        url,
        data=body,
        method='POST',
        headers={
            'Authorization': 'Basic ' + token,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.status, resp.read().decode('utf-8')


def main(argv=None):
    parser = argparse.ArgumentParser(description='Import one day of abadis-med Liara logs.')
    parser.add_argument('date', help='Tehran date YYYY-MM-DD')
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args(argv)
    day = datetime.strptime(args.date, '%Y-%m-%d').date()
    token = os.environ.get('LIARA_API_TOKEN', '').strip()
    if not token:
        raise SystemExit('LIARA_API_TOKEN is not set')
    app = os.environ.get('LIARA_APP', 'abadis-med').strip() or 'abadis-med'
    team = os.environ.get('LIARA_TEAM_ID', '').strip()
    start, end = tehran_day_bounds(day)
    lines = fetch_logs(app, token, start, end, team)
    gsc_clicks = os.environ.get('GSC_CLICKS', '').strip()
    gsc_impr = os.environ.get('GSC_IMPRESSIONS', '').strip()
    payload = summarize(
        lines,
        day,
        gsc_clicks=int(gsc_clicks) if gsc_clicks else None,
        gsc_impressions=int(gsc_impr) if gsc_impr else None,
    )
    print(json.dumps(payload, ensure_ascii=False, indent=2))
    if args.dry_run:
        return 0
    user = os.environ.get('STATS_ADMIN_USER', '').strip()
    password = os.environ.get('STATS_ADMIN_PASSWORD', '')
    if not user or not password:
        raise SystemExit('STATS_ADMIN_USER and STATS_ADMIN_PASSWORD are required to import')
    url = os.environ.get(
        'STATS_IMPORT_URL',
        'https://abadis-med.com/rating/admin/import-summary',
    ).strip()
    status, body = post_summary(url, user, password, payload)
    print(status, body)
    return 0 if status == 200 else 1


if __name__ == '__main__':
    sys.exit(main())
