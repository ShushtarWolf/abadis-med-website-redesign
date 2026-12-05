"""301s for the two FA franchise pages removed under AB-70.

Both old URLs, percent-encoded and raw, with and without a trailing slash,
must 301 to /لیست-نمایندگان/. That list page must stay 200, with one hop
and no loop.

Run: python3 tools/redesign/test_removed_franchise_redirects.py
Requires nginx on PATH (the Liara config is included in a local server).
"""
import os
import shutil
import socket
import subprocess
import tempfile
import time
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
DEALERS = '/لیست-نمایندگان/'
DEALERS_ENC = urllib.parse.quote(DEALERS, safe='/-_.~')
OLD = (
    '/_franchise/تجهیز-گستر-آبیدر/',
    '/_franchise/دانش-نو-اندیشان-بهپود/',
)
LIVE = '/_franchise/دانش-نواندیشان-بهپود/'
HOST = 'abadis-med.com'


def fail(msg):
    raise SystemExit('FAIL ' + msg)


def nginx_bin():
    return shutil.which('nginx')


def free_port():
    sock = socket.socket()
    sock.bind(('127.0.0.1', 0))
    port = sock.getsockname()[1]
    sock.close()
    return port


def assert_files():
    nginx_line = (
        'rewrite "^%s/?$" "https://$host%s" permanent;'
    )
    for name in ('liara_nginx.conf', 'redirects-nginx.conf'):
        text = (SITE / name).read_text(encoding='utf-8')
        for src in OLD:
            line = nginx_line % (src.rstrip('/'), DEALERS_ENC)
            if line not in text:
                fail(f'{name} missing raw rewrite for {src}')
        if f'rewrite "^/{DEALERS.strip("/")}/?$"' in text:
            fail(f'{name} redirects the dealers list itself')
    redirects = (SITE / '_redirects').read_text(encoding='utf-8')
    for src in OLD:
        enc = urllib.parse.quote(src, safe='/-_.~')
        bare = enc[:-1]
        for path in (enc, bare):
            line = f'{path} {DEALERS_ENC} 301'
            if line not in redirects.splitlines():
                fail(f'_redirects missing {path}')
    dealers_key = urllib.parse.unquote(DEALERS).rstrip('/') or '/'
    for line in redirects.splitlines():
        parts = line.split()
        if len(parts) < 3 or parts[-1] != '301' or line.startswith('#'):
            continue
        src = urllib.parse.unquote(parts[0]).rstrip('/') or '/'
        if src == dealers_key:
            fail('_redirects redirects the dealers list itself')
    print('ok file rules')


def start_nginx(port, work):
    binary = nginx_bin()
    if not binary:
        fail('nginx is not installed')
    for name in ('client_body', 'proxy', 'fastcgi', 'uwsgi', 'scgi'):
        (work / name).mkdir()
    conf = work / 'nginx.conf'
    conf.write_text(
        'worker_processes 1;\n'
        f'error_log {work / "error.log"} warn;\n'
        f'pid {work / "nginx.pid"};\n'
        'events { worker_connections 32; }\n'
        'http {\n'
        f'  client_body_temp_path {work / "client_body"};\n'
        f'  proxy_temp_path {work / "proxy"};\n'
        f'  fastcgi_temp_path {work / "fastcgi"};\n'
        f'  uwsgi_temp_path {work / "uwsgi"};\n'
        f'  scgi_temp_path {work / "scgi"};\n'
        f'  access_log {work / "access.log"};\n'
        '  server {\n'
        f'    listen 127.0.0.1:{port};\n'
        '    server_name abadis-med.com;\n'
        f'    root {SITE};\n'
        f'    include {SITE / "liara_nginx.conf"};\n'
        '  }\n'
        '}\n',
        encoding='utf-8',
    )
    env = os.environ.copy()
    env['LANG'] = 'C.UTF-8'
    proc = subprocess.Popen(
        [binary, '-c', str(conf), '-p', str(work), '-g', 'daemon off;'],
        env=env,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )
    deadline = time.time() + 5
    while time.time() < deadline:
        if proc.poll() is not None:
            err = ''
            if (work / 'error.log').is_file():
                err = (work / 'error.log').read_text(encoding='utf-8', errors='replace')
            err += proc.stderr.read().decode('utf-8', errors='replace')
            fail('nginx exited\n' + err)
        try:
            with socket.create_connection(('127.0.0.1', port), timeout=0.2):
                return proc
        except OSError:
            time.sleep(0.05)
    err = (work / 'error.log').read_text(encoding='utf-8', errors='replace') if (work / 'error.log').is_file() else ''
    fail('nginx did not listen\n' + err)


def stop_nginx(proc, work):
    if proc.poll() is None:
        proc.terminate()
        try:
            proc.wait(timeout=3)
        except subprocess.TimeoutExpired:
            proc.kill()
    pid = work / 'nginx.pid'
    if pid.is_file():
        subprocess.run(['kill', pid.read_text().strip()], check=False)


def request(port, path, host=HOST):
    """One HTTP request. path is sent as given (raw UTF-8 or already encoded)."""
    raw = (
        f'GET {path} HTTP/1.1\r\n'
        f'Host: {host}\r\n'
        'Connection: close\r\n'
        '\r\n'
    ).encode('utf-8')
    with socket.create_connection(('127.0.0.1', port), timeout=5) as sock:
        sock.sendall(raw)
        chunks = []
        while True:
            data = sock.recv(65536)
            if not data:
                break
            chunks.append(data)
    blob = b''.join(chunks)
    head, _, body = blob.partition(b'\r\n\r\n')
    lines = head.decode('iso-8859-1').split('\r\n')
    status = int(lines[0].split()[1])
    headers = {}
    for line in lines[1:]:
        if ':' in line:
            key, value = line.split(':', 1)
            headers[key.lower()] = value.strip()
    return status, headers, body


def variants(path):
    enc = urllib.parse.quote(path, safe='/-_.~')
    bare_raw = path[:-1] if path.endswith('/') else path
    bare_enc = enc[:-1] if enc.endswith('/') else enc
    return (path, bare_raw, enc, bare_enc)


def location_path(headers):
    loc = headers.get('location', '')
    if not loc.startswith('https://'):
        fail('Location is not https: ' + loc)
    parsed = urllib.parse.urlsplit(loc)
    if parsed.netloc != HOST:
        fail('Location host is ' + parsed.netloc)
    if parsed.query or parsed.fragment:
        fail('Location has a query or fragment: ' + loc)
    return urllib.parse.unquote(parsed.path), loc


def main():
    assert_files()
    port = free_port()
    work = Path(tempfile.mkdtemp(prefix='abadis-nginx-'))
    proc = None
    try:
        proc = start_nginx(port, work)
        for src in OLD:
            for path in variants(src):
                status, headers, _body = request(port, path)
                if status != 301:
                    fail(f'{path} returned {status}, expected 301')
                landed, loc = location_path(headers)
                if landed != DEALERS:
                    fail(f'{path} -> {loc}')
                # One hop. The target must be the list page, not another 301.
                status2, headers2, body2 = request(port, DEALERS_ENC)
                if status2 != 200:
                    fail(f'dealers list returned {status2} after {path}')
                if 'location' in headers2:
                    fail('dealers list still has a Location header')
                if 'لیست نمایندگان'.encode('utf-8') not in body2:
                    fail('dealers list body is not the dealers page')
                print('ok', status, loc, 'from', path)
        status, headers, body = request(port, DEALERS)
        if status != 200:
            fail(f'raw dealers list returned {status}')
        if 'لیست نمایندگان'.encode('utf-8') not in body:
            fail('raw dealers list body is not the dealers page')
        if 'location' in headers:
            fail('raw dealers list redirects')
        print('ok 200', DEALERS)
        status, headers, _body = request(port, urllib.parse.quote(LIVE, safe='/-_.~'))
        if status != 200:
            fail(f'live Fars Behpood page returned {status}')
        print('ok 200', LIVE)
    finally:
        if proc is not None:
            stop_nginx(proc, work)
        shutil.rmtree(work, ignore_errors=True)
    print('removed franchise redirects ok')


if __name__ == '__main__':
    main()
