"""Move redesign pages to the exact URLs of the live https://abadis-med.com (FA root slugs, /en/, /arabic/).

Idempotent and re-runnable after build.py:  python3 tools/redesign/url_migrate.py [--site site] [--report out.json]

What it does
1. Builds a directory map OLD -> NEW (longest-prefix; a page's non-page files and sub-pages move with it).
   - static table below (pages, products, careers, install guide ...)
   - articles: site/articles/<id>/ -> /<wordpress slug>/ (data/posts.json, content/fa/*/<id>.md)
   - news singles stay at site/news/<id>/ (live host serves these; Persian slug copies often 404 on the CDN)
2. Moves files, rewriting every reference on the way (href/src/srcset/poster/action/data-*, meta refresh,
   og:url/og:image, CSS url(), inline-script relative strings, absolute https://abadis-med.com/... URLs in
   canonical/hreflang/JSON-LD/share links, and quoted "/old/path/" strings in .js/.json/.xml).
3. Leaves a redirect stub (meta refresh + JS redirect + canonical to the new URL, noindex) at every old path.
4. Writes stubs for real abadis-med.com URLs that have no redesign page (aliases, archives, tags ...),
   pointing at the nearest redesign page (data/url_aliases.json).
5. Rewrites sitemap.xml, _redirects, liara_nginx.conf and redirects-nginx.conf with 301 rules.
"""
import os, re, sys, json, glob, html, shutil, unicodedata, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
ARGS = sys.argv[1:]
def arg(name, default=None):
    if name in ARGS:
        i = ARGS.index(name); return ARGS[i + 1]
    return default
SITE = os.path.abspath(arg('--site', os.path.join(HERE, '..', '..', 'site')))
REPO = os.path.abspath(os.path.join(SITE, '..'))
DATA = os.path.join(HERE, 'data')
STUB_MARK = 'abadis-moved'
HOSTS = ('abadis-med.com', 'www.abadis-med.com')
BASE = 'https://abadis-med.com'

# ---------------------------------------------------------------- 1. map
STATIC = {
    # Persian (FA) pages -> live Persian slugs
    '/about/': '/درباره-ما/',
    '/contact/': '/ارتباط-با-ما/',
    '/products/': '/محصولات/',
    '/products/canister/': '/محصولات/مخزن/',
    '/products/connectors/': '/محصولات/اتصالات/',
    '/products/filters/': '/محصولات/فیلترها/',
    '/products/oral-hygiene/': '/محصولات/سواب-های-دهانی-و-نگهدارنده/',
    '/products/other/': '/محصولات/سایر-محصولات/',
    '/products/waste-bags/': '/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/',
    '/products/stand/': '/محصولات/پایه/',
    '/products/suction-bag/': '/محصولات/کیسه-ساکشن/',
    '/products/suction-tube/': '/محصولات/ساکشن-تیوب/',
    '/articles/': '/مقالات/',
    '/news/': '/آخرین-اخبار/',
    '/careers/': '/فرصت-های-همکاری/',
    '/careers/jobs/accountant/': '/_joboffers/کارشناس-حسابداری/',
    '/careers/jobs/collections-officer/': '/_joboffers/کارمند-وصول-مطالبات/',
    '/careers/jobs/export-specialist/': '/_joboffers/کارشناس-صادرات/',
    '/careers/jobs/market-research/': '/_joboffers/کارشناس-تحقیقات-بازار/',
    '/careers/jobs/quality-assurance/': '/_joboffers/کارشناس-تضمین-کیفیت/',
    '/careers/jobs/rnd-specialist/': '/_joboffers/کارشناس-تحقیق-و-توسعه/',
    '/careers/jobs/sales-manager/': '/_joboffers/مدیر-فروش/',
    '/careers/jobs/sales-specialist/': '/_joboffers/کارشناس-فروش/',
    '/careers/jobs/secretary/': '/_joboffers/منشی/',
    '/jobs/': '/موقعیت-های-شغلی/',
    '/calculator/': '/محاسبه-گر/',
    '/csr/': '/مسئولیت-اجتماعی/',
    '/customers/': '/مشتریان-ما/',
    '/dealers/': '/لیست-نمایندگان/',
    '/downloads/': '/کاتالوگ/',
    '/experiences/': '/تجارب-ما/',
    '/faq/': '/پرسش-های-متداول/',
    '/install-guide/': '/راهنمای-نصب/',
    '/install-guide/end-user/': '/راهنمای-نصب/راهنمای-استفاده-کاربر-نهایی/',
    '/install-guide/tanks/': '/راهنمای-نصب/راهنمای-نصب-مخازن/',
    '/sdgs/': '/توسعه-پایدار/',
    # English
    '/en/products/oral-hygiene/': '/en/products/oral-swabs-tube-holders/',
}
# OLD paths whose content already exists at the real URL (same page twice): old becomes a stub only.
DUPLICATES = {
    '/en/careers/': '/en/collaboration-opportunities/',
}

def load_post_records():
    pj = os.path.join(DATA, 'posts.json')
    if not os.path.isfile(pj):
        return []
    return json.load(open(pj, encoding='utf-8'))

def load_posts():
    from post_slugs import norm_slug_path, resolve_slug_owners
    m = {}
    records = load_post_records()
    winners, _losers = resolve_slug_owners(records)
    for p in records:
        pid = str(p.get('id'))
        if pid not in winners:
            continue
        path = norm_slug_path(p.get('path') or urllib.parse.urlsplit(p.get('url', '')).path)
        if path and path != '/':
            m[pid] = path
    for md in glob.glob(os.path.join(REPO, 'content', 'fa', '*', '*.md')):
        t = open(md, encoding='utf-8').read(3000)
        i = re.search(r'^id:\s*"?([^"\n]+)"?', t, re.M); s = re.search(r'^slug:\s*"?([^"\n]+)"?', t, re.M)
        if i and s and i.group(1) not in m:
            m[i.group(1)] = '/' + urllib.parse.unquote(s.group(1)).strip('/') + '/'
    return m

def is_stub(fp):
    try:
        return STUB_MARK in open(fp, encoding='utf-8', errors='ignore').read(4000)
    except OSError:
        return False

def page_dirs():
    out = set()
    for dp, dns, fns in os.walk(SITE):
        if 'index.html' in fns:
            rel = os.path.relpath(dp, SITE)
            out.add('/' if rel == '.' else '/' + rel.replace(os.sep, '/') + '/')
    return out

def build_map():
    M = dict(STATIC)
    posts = load_posts()
    unknown = []
    for d in sorted(page_dirs()):
        mm = re.match(r'^/(articles|news)/([^/]+)/$', d)
        if mm and d not in M:
            if mm.group(1) == 'news':
                continue  # keep /news/<id>/ as the shipped URL (see module doc)
            pid = mm.group(2)
            if pid in posts:
                M[d] = posts[pid]
            elif not is_stub(os.path.join(SITE, d.strip('/'), 'index.html')):
                unknown.append(d)
    # Hand-published slug articles (listed from posts.json, no /articles/<id>/ page).
    for pid, slug in posts.items():
        legacy = f'/articles/{pid}/'
        if legacy not in M and slug and slug != '/':
            M[legacy] = slug
    return M, unknown

M, UNKNOWN = build_map()
KEYS = sorted(M, key=len, reverse=True)

MANIFEST_FILE = os.path.join(DATA, 'url_moves.json')
MANIFEST = json.load(open(MANIFEST_FILE, encoding='utf-8')) if os.path.isfile(MANIFEST_FILE) else {}

def _norm_dir(p):
    p = urllib.parse.unquote(p or '')
    if not p.startswith('/'):
        p = '/' + p
    if p != '/' and not p.endswith('/'):
        p += '/'
    return p

def _post_id_from_old(old):
    m = re.match(r'^/(?:articles|news)/([^/]+)/$', old or '')
    return m.group(1) if m else ''

def same_post_target(old, new, fp):
    """True when `fp` is already this post, so a rebuild may replace it.

    A match is the manifest id pointing at `new`, the page canonical equalling
    `new`, or an id marker for that post. A canonical for a different URL, or
    another post's id marker, is a real conflict.
    """
    pid = _post_id_from_old(old)
    if not pid:
        return False
    if _norm_dir(load_posts().get(pid, '')) != _norm_dir(new):
        return False
    try:
        text = open(fp, encoding='utf-8', errors='ignore').read(200000)
    except OSError:
        return False
    for other in re.findall(r'data-abadis-post="([^"]*)"', text):
        if other != pid:
            return False
    if f'data-abadis-post="{pid}"' in text:
        return True
    if f'/articles/{pid}/' in text or f'/news/{pid}/' in text:
        return True
    can = re.search(r'rel="canonical" href="([^"]*)"', text)
    if can:
        cpath = _norm_dir(urllib.parse.urlsplit(html.unescape(can.group(1))).path)
        return cpath == _norm_dir(new)
    return True

def check_collisions():
    seen = {}
    for old, new in M.items():
        ofp = os.path.join(SITE, old.strip('/'), 'index.html')
        if not os.path.isfile(ofp) or is_stub(ofp): continue
        if new in seen:
            prev = seen[new]
            if _post_id_from_old(prev) and _post_id_from_old(prev) == _post_id_from_old(old):
                continue
            sys.exit(f'collision: {old} and {prev} both map to {new}')
        seen[new] = old
        fp = os.path.join(SITE, new.strip('/'), 'index.html')
        if os.path.isfile(fp) and not is_stub(fp) and new not in M and MANIFEST.get(old) != new:
            if same_post_target(old, new, fp):
                continue
            sys.exit(f'target exists: {old} -> {new} (a different page already lives there)')

def collapse_nested_assets(p):
    """Image refs that resolved under /مقالات/assets/ or /آخرین-اخبار/assets/ are site/assets/."""
    if not p:
        return p
    for seg in ('/مقالات/assets/', '/آخرین-اخبار/assets/'):
        if seg in p:
            tail = 'assets/' + p.split(seg, 1)[1]
            if os.path.isfile(os.path.join(SITE, tail)):
                return '/' + tail
    return p


def map_path(p):
    """site path (decoded, leading /) -> new site path"""
    # /news/<id>/ stays on the live host; only the archive index uses /آخرین-اخبار/.
    if re.match(r'^/news/\d+/', p or ''):
        return p
    for k in KEYS:
        if p == k[:-1]:          # '/about' -> '/درباره-ما'
            return M[k][:-1]
        if p.startswith(k):
            return M[k] + p[len(k):]
    for k, v in DUPLICATES.items():
        if p == k or p == k[:-1] or p == k + 'index.html':
            return v
    return p

# ---------------------------------------------------------------- 2. rewrite helpers
SKIP_PREFIX = ('#', 'mailto:', 'tel:', 'javascript:', 'data:', 'blob:', 'sms:', 'whatsapp:', 'about:')

def rel_from(target, from_dir):
    """target: site path ('/a/b/' or '/a/f.js'); from_dir: '/x/y/' -> relative ref"""
    is_dir = target.endswith('/')
    r = os.path.relpath(target if target == '/' else target.rstrip('/'), from_dir.rstrip('/') or '/')
    if r == '.': r = './' if is_dir else '.'
    elif is_dir: r += '/'
    return r

def split_ref(ref):
    q = ''
    for ch in ('#', '?'):
        pass
    m = re.match(r'^([^?#]*)(.*)$', ref, re.S)
    return m.group(1), m.group(2)

def fix_ref(ref, old_dir, new_dir, force_abs_host=False):
    """Return rewritten ref (string) or the original if nothing changes."""
    out = _fix_ref(ref, old_dir, new_dir)
    if out is not ref and '&amp;' in ref and '&' in out and '&amp;' not in out:
        out = out.replace('&', '&amp;')
    return out

def _fix_ref(ref, old_dir, new_dir):
    raw = ref
    r = html.unescape(ref.strip()) if '&' in ref else ref.strip()
    if not r or r.startswith(SKIP_PREFIX) or '{' in r or '${' in r or r.startswith('+'):
        return raw
    sp = urllib.parse.urlsplit(r)
    if sp.scheme in ('http', 'https') or r.startswith('//'):
        host = sp.netloc.lower()
        if host not in HOSTS: return raw
        path = urllib.parse.unquote(sp.path) or '/'
        np = collapse_nested_assets(map_path(path))
        if np == path: return raw
        tail = r[len(r.split('?')[0].split('#')[0]):]
        pre = r[:r.index(sp.netloc) + len(sp.netloc)]
        return pre + np + tail
    if sp.scheme: return raw
    pathpart, tail = split_ref(r)
    if not pathpart:
        return raw
    dec = urllib.parse.unquote(pathpart)
    if dec.startswith('/'):
        np = collapse_nested_assets(map_path(dec))
        return raw if np == dec else np + tail
    full = urllib.parse.urljoin(old_dir, dec)
    if full.startswith('/..') or '/../' in full:
        return raw
    np = collapse_nested_assets(map_path(full))
    if np == full and old_dir == new_dir:
        return raw
    if not full.startswith('/'): return raw
    out = rel_from(np, new_dir)
    # keep the original "explicit file" style when not a dir
    return out + tail

ATTR = re.compile(r'''(\s(?:href|src|poster|action|data-[\w-]+|content|imagesrcset|srcset)\s*=\s*)(["'])(.*?)\2''', re.I | re.S)
CSSURL = re.compile(r'''url\(\s*(['"]?)([^'")]+?)\1\s*\)''')
ABSURL = re.compile(r'''https?://(?:www\.)?abadis-med\.com(/[^\s"'<>()\\,&?#]*)?''')
QUOTED_REL = re.compile(r'''(["'`])(\.{1,2}/[^"'`\s]*?)\1''')
QUOTED_ROOT = re.compile(r'''(["'])(/[^"'\s<>]*?)\1''')

ASSET_EXT = re.compile(r'\.(png|jpe?g|webp|avif|gif|svg|ico|glb|gltf|bin|hdr|mp4|webm|json|js|mjs|css|pdf|woff2?|ttf|xlsx)([?#].*)?$', re.I)
def looks_url(v):
    v = v.strip()
    if not v or ' ' in v or v.startswith(('{', '[')): return False
    return v.startswith(('/', './', '../', 'http://', 'https://')) or bool(ASSET_EXT.search(v))

def rewrite_abs(s):
    def f(m):
        path = urllib.parse.unquote(m.group(1) or '/')
        np = map_path(path)
        if np == path: return m.group(0)
        if '%' in (m.group(1) or ''):
            np = urllib.parse.quote(np, safe='/-_.~')
        return m.group(0)[:m.group(0).index('.com') + 4] + np
    return ABSURL.sub(f, s)

def rewrite_html(s, old_dir, new_dir):
    # 1) absolute URLs anywhere (canonical, hreflang, og, JSON-LD, share links)
    s = rewrite_abs(s)
    # 2) attributes
    def attr(m):
        name = m.group(1).strip().lower()
        val = m.group(3)
        if name.startswith('content'):
            if re.match(r'^\s*\d+\s*;\s*url=', val, re.I):
                pre, u = re.match(r'^(\s*\d+\s*;\s*url=)(.*)$', val, re.I | re.S).groups()
                return m.group(1) + m.group(2) + pre + fix_ref(u, old_dir, new_dir) + m.group(2)
            if not looks_url(val) or ' ' in val.strip(): return m.group(0)
            return m.group(1) + m.group(2) + fix_ref(val, old_dir, new_dir) + m.group(2)
        if 'srcset' in name:
            parts = []
            for c in val.split(','):
                cs = c.strip()
                if not cs: parts.append(c); continue
                bits = cs.split(None, 1)
                bits[0] = fix_ref(bits[0], old_dir, new_dir)
                parts.append((' ' if c.startswith(' ') else '') + ' '.join(bits))
            return m.group(1) + m.group(2) + ','.join(parts) + m.group(2)
        if name.startswith('data-') and not looks_url(val):
            return m.group(0)
        return m.group(1) + m.group(2) + fix_ref(val, old_dir, new_dir) + m.group(2)
    s = ATTR.sub(attr, s)
    # 3) CSS url()
    s = CSSURL.sub(lambda m: 'url(' + m.group(1) + fix_ref(m.group(2), old_dir, new_dir) + m.group(1) + ')', s)
    # 4) inline scripts: relative + root strings (document-relative)
    def script(m):
        body = m.group(2)
        if 'application/ld+json' in m.group(1): return m.group(0)
        body = QUOTED_REL.sub(lambda q: q.group(1) + fix_ref(q.group(2), old_dir, new_dir) + q.group(1), body)
        body = QUOTED_ROOT.sub(lambda q: q.group(1) + fix_ref(q.group(2), old_dir, new_dir) + q.group(1) if len(q.group(2)) > 1 else q.group(0), body)
        return m.group(1) + body + m.group(3)
    s = re.sub(r'(<script\b[^>]*>)(.*?)(</script>)', script, s, flags=re.S | re.I)
    return s

def rewrite_css(s, old_dir, new_dir):
    s = rewrite_abs(s)
    return CSSURL.sub(lambda m: 'url(' + m.group(1) + fix_ref(m.group(2), old_dir, new_dir) + m.group(1) + ')', s)

def rewrite_text(s):
    """.js/.json/.xml/.txt: absolute site URLs and quoted root paths only (no document context)."""
    s = rewrite_abs(s)
    def f(q):
        v = q.group(2)
        if len(v) < 2 or v.startswith('//'): return q.group(0)
        pp, tail = split_ref(v)
        dec = urllib.parse.unquote(pp)
        np = map_path(dec)
        return q.group(0) if np == dec else q.group(1) + np + tail + q.group(1)
    return QUOTED_ROOT.sub(f, s)

TEXT_EXT = ('.js', '.mjs', '.json', '.xml', '.txt', '.webmanifest')
VENDOR = re.compile(r'(^|/)(vendor|three\.module\.js|OrbitControls\.js|node_modules)(/|$)')

# ---------------------------------------------------------------- 3. stubs
def stub_html(old_dir, new_target, title='', lang='fa'):
    """new_target: site path with optional #hash"""
    np, tail = split_ref(new_target)
    rel = rel_from(np, old_dir) + tail
    canon = BASE + np
    d = 'ltr' if lang == 'en' else 'rtl'
    t = html.escape(title or np)
    relq = html.escape(rel, quote=True)
    return (f'<!DOCTYPE html><html lang="{lang}" dir="{d}"><head><meta charset="utf-8">\n'
            f'<title>{t}</title><meta name="robots" content="noindex, follow">\n'
            f'<meta name="{STUB_MARK}" content="{html.escape(np + tail, quote=True)}">\n'
            f'<link rel="canonical" href="{canon}">\n'
            f'<meta http-equiv="refresh" content="0; url={relq}">\n'
            f'</head><body><p><a href="{relq}">{t}</a></p>\n'
            f'<script>location.replace({json.dumps(rel)}+(location.hash&&{json.dumps(tail)}===""?location.hash:""))</script>\n'
            f'</body></html>\n')

def title_of(fp):
    try:
        s = open(fp, encoding='utf-8', errors='ignore').read(20000)
    except OSError:
        return ''
    t = re.search(r'<title>(.*?)</title>', s, re.S)
    return html.unescape(re.sub(r'\s+', ' ', t.group(1))).strip() if t else ''

def lang_of_path(p):
    return 'en' if p.startswith('/en/') else 'ar' if p.startswith('/arabic/') else 'fa'

# ---------------------------------------------------------------- main
def main():
    check_collisions()
    report = {'moved': {}, 'stubs': [], 'alias_stubs': [], 'unknown_posts': UNKNOWN, 'duplicates': DUPLICATES}
    pages_before = page_dirs()
    # files to process
    files = []
    for dp, dns, fns in os.walk(SITE):
        if '.git' in dns: dns.remove('.git')
        for fn in fns:
            files.append('/' + os.path.relpath(os.path.join(dp, fn), SITE).replace(os.sep, '/'))
    stub_dirs = {d for d in pages_before if is_stub(os.path.join(SITE, d.strip('/'), 'index.html')) and d in M}
    moves = []   # (src, dst)
    for f in files:
        d = f.rsplit('/', 1)[0] + '/'
        nd = map_path(d)
        # an old directory that already holds our stub: nothing to move
        own = next((k for k in KEYS if d.startswith(k)), None)
        if own and own in stub_dirs and f.endswith('/index.html') and d == own:
            continue
        if any(d.startswith(k) for k in DUPLICATES):
            continue
        moves.append((f, nd + f.rsplit('/', 1)[1]))
    written = 0
    for src, dst in moves:
        sfp = os.path.join(SITE, src.lstrip('/'))
        dfp = os.path.join(SITE, dst.lstrip('/'))
        old_dir = src.rsplit('/', 1)[0] + '/'
        new_dir = dst.rsplit('/', 1)[0] + '/'
        if src.endswith('/index.html') and is_stub(sfp) and src != dst:
            continue
        ext = os.path.splitext(src)[1].lower()
        data = None
        if ext in ('.html', '.htm'):
            s = open(sfp, encoding='utf-8', errors='surrogateescape').read()
            data = rewrite_html(s, old_dir, new_dir)
        elif ext == '.css':
            s = open(sfp, encoding='utf-8', errors='surrogateescape').read()
            data = rewrite_css(s, old_dir, new_dir)
        elif ext in TEXT_EXT and not VENDOR.search(src):
            s = open(sfp, encoding='utf-8', errors='surrogateescape').read()
            data = rewrite_text(s)
        if src != dst:
            os.makedirs(os.path.dirname(dfp), exist_ok=True)
            if data is not None:
                open(dfp, 'w', encoding='utf-8', errors='surrogateescape').write(data)
                os.remove(sfp)
            else:
                shutil.move(sfp, dfp)
            written += 1
            if src.endswith('/index.html'):
                report['moved'][old_dir] = new_dir
        elif data is not None and data != s:
            open(dfp, 'w', encoding='utf-8', errors='surrogateescape').write(data)
            written += 1
    # duplicates: old copy -> stub; the real URL keeps the content
    for old, new in DUPLICATES.items():
        fp = os.path.join(SITE, old.strip('/'), 'index.html')
        if os.path.isfile(fp) and not is_stub(fp):
            t = title_of(fp)
            for f in os.listdir(os.path.dirname(fp)):
                p = os.path.join(os.path.dirname(fp), f)
                if os.path.isfile(p): os.remove(p)
            open(fp, 'w', encoding='utf-8').write(stub_html(old, new, t, lang_of_path(old)))
            report['stubs'].append((old, new))
    # stubs at every moved page dir
    for old, new in sorted(report['moved'].items()):
        fp = os.path.join(SITE, old.strip('/'), 'index.html')
        if os.path.exists(fp) and not is_stub(fp):
            continue  # something real was regenerated there (should not happen)
        os.makedirs(os.path.dirname(fp), exist_ok=True)
        t = title_of(os.path.join(SITE, new.strip('/'), 'index.html'))
        open(fp, 'w', encoding='utf-8').write(stub_html(old, new, t, lang_of_path(new)))
        report['stubs'].append((old, new))
    # remove now-empty dirs left behind (other than stub dirs)
    for dp, dns, fns in os.walk(SITE, topdown=False):
        if dp != SITE and not os.listdir(dp):
            os.rmdir(dp)
    # alias stubs for live URLs with no redesign page
    aliases = json.load(open(os.path.join(DATA, 'url_aliases.json'), encoding='utf-8'))
    unpub_src = {k.rstrip('/') for k in unpublished_tables(load_unpublished())}
    for src, info in aliases.items():
        if _norm_dir(src).rstrip('/') in unpub_src:
            continue
        tgt = info['to'] if isinstance(info, dict) else info
        tgt_path, tail = split_ref(tgt)
        tgt = map_path(tgt_path) + tail
        fp = os.path.join(SITE, src.strip('/'), 'index.html')
        if os.path.exists(fp) and not is_stub(fp):
            continue  # a real page exists there
        os.makedirs(os.path.dirname(fp), exist_ok=True)
        t = (info.get('title') if isinstance(info, dict) else '') or title_of(os.path.join(SITE, split_ref(tgt)[0].strip('/'), 'index.html'))
        open(fp, 'w', encoding='utf-8').write(stub_html(src, tgt, t, lang_of_path(src)))
        report['alias_stubs'].append((src, tgt))
    # posts that the live site merged into another post (old slug 301s there on abadis-med.com):
    # content stays at its own old URL, canonical points at the post that replaced it
    mf = os.path.join(DATA, 'url_merged.json')
    report['merged_canonical'] = []
    if os.path.isfile(mf):
        for old, tgt in json.load(open(mf, encoding='utf-8')).items():
            fp = os.path.join(SITE, old.strip('/'), 'index.html')
            if not os.path.isfile(fp) or is_stub(fp): continue
            s = open(fp, encoding='utf-8').read()
            canon = BASE + tgt
            s2 = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{canon}">', s, count=1)
            if s2 != s:
                open(fp, 'w', encoding='utf-8').write(s2)
            report['merged_canonical'].append((old, tgt))
    # A CMS post that shares a slug with a legacy import keeps the page.
    # Legacy article ids become 301 stubs to the CMS slug; news id paths stay as full pages.
    from post_slugs import resolve_slug_owners
    _, _slug_losers = resolve_slug_owners(load_post_records())
    for item in _slug_losers:
        dst = _norm_dir(item['slug'])
        for src in item['sources']:
            if _norm_dir(src).rstrip('/') in unpub_src:
                continue
            if _post_id_from_old(src) and '/news/' in src:
                continue
            src = _norm_dir(src)
            if (src.rstrip('/') or '/') == (dst.rstrip('/') or '/'):
                continue
            fp = os.path.join(SITE, src.strip('/'), 'index.html')
            os.makedirs(os.path.dirname(fp), exist_ok=True)
            title = title_of(os.path.join(SITE, dst.strip('/'), 'index.html'))
            html_out = stub_html(src, dst, title, lang_of_path(src))
            prev = open(fp, encoding='utf-8').read() if os.path.isfile(fp) else ''
            if prev != html_out:
                open(fp, 'w', encoding='utf-8').write(html_out)
            report['stubs'].append((src, dst))
    # manifest of every page move (lets a later build.py + url_migrate.py run overwrite its own earlier output)
    man = dict(MANIFEST)
    man.update(report['moved'])
    man = {k: v for k, v in man.items() if not re.match(r'^/news/\d+/', k)}
    json.dump(dict(sorted(man.items())), open(MANIFEST_FILE, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    # Drop mistaken /آخرین-اخبار/<id>/ copies from an older migrate that rewrote /news/<id>/.
    for dp, dns, fns in os.walk(SITE, topdown=False):
        rel = os.path.relpath(dp, SITE)
        if rel == '.':
            continue
        parts = rel.replace(os.sep, '/').split('/')
        if len(parts) == 2 and parts[0] == 'آخرین-اخبار' and parts[1].isdigit():
            news_fp = os.path.join(SITE, 'news', parts[1], 'index.html')
            if os.path.isfile(news_fp) and not is_stub(news_fp):
                for fn in fns:
                    try:
                        os.remove(os.path.join(dp, fn))
                    except OSError:
                        pass
                try:
                    os.rmdir(dp)
                except OSError:
                    pass
    # redirect configs
    write_redirects(report)
    report['files_written'] = written
    rp = arg('--report')
    if rp:
        json.dump(report, open(rp, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(json.dumps({k: (len(v) if isinstance(v, (list, dict)) else v) for k, v in report.items()}, ensure_ascii=False))

UNPUB_BEGIN = '# BEGIN abadis-unpublished-posts'
UNPUB_END = '# END abadis-unpublished-posts'

def load_unpublished():
    """Posts this pipeline redirected after unpublish. Missing file means none."""
    fp = os.path.join(DATA, 'unpublished-posts.json')
    if not os.path.isfile(fp):
        return []
    try:
        data = json.load(open(fp, encoding='utf-8'))
    except (OSError, json.JSONDecodeError):
        return []
    posts = data.get('posts') if isinstance(data, dict) else None
    return posts if isinstance(posts, list) else []

def unpublished_tables(posts):
    src_to_dst = {}
    for post in posts:
        dst = post.get('target') or '/'
        if not str(dst).endswith('/'):
            dst += '/'
        for src in post.get('sources') or []:
            key = str(src).rstrip('/') or '/'
            if key != (dst.rstrip('/') or '/'):
                src_to_dst[key] = dst if dst.endswith('/') else dst + '/'
    return src_to_dst

def _force_https_redirects(text):
    """301 targets must be https://$host/... 

    A relative Location is absolutized with the request scheme. The edge returns
    500 for plain http://abadis-med.com/, so http must never be a redirect target.
    port_in_redirect would also append :80 to that absolute URL.
    """
    if not text:
        return text
    text = re.sub(
        r'return 301 (?!https://)(/[^;\s]*);',
        r'return 301 https://$host\1;',
        text)
    text = re.sub(
        r'(rewrite "[^"]+" ")(/(?:[^"]*))(" permanent;)',
        r'\1https://$host\2\3',
        text)
    text = text.replace('http://$host', 'https://$host')
    return text

def _marked_block(text, begin, end):
    b = text.find(begin)
    e = text.find(end)
    if b < 0 or e < b:
        return ''
    return text[b:e + len(end)].rstrip() + '\n'

def _strip_unpub(text):
    begin = text.find(UNPUB_BEGIN)
    end = text.find(UNPUB_END)
    if begin >= 0 and end > begin:
        return text[:begin] + text[end + len(UNPUB_END):]
    return text

def _fill_unpub_block(text, rule_lines):
    """Write rule_lines into the managed block, including when the block is already empty.

    Liara applies liara_nginx.conf. An empty BEGIN/END pair must be replaced, not left in place.
    An empty rule list leaves whatever is already in the file.
    """
    if not rule_lines:
        return text
    block = UNPUB_BEGIN + '\n' + '\n'.join(rule_lines) + '\n' + UNPUB_END + '\n'
    begin = text.find(UNPUB_BEGIN)
    end = text.find(UNPUB_END, begin + 1) if begin >= 0 else -1
    if begin >= 0 and end > begin:
        tail = text[end + len(UNPUB_END):]
        if tail.startswith('\n'):
            tail = tail[1:]
        head = text[:begin]
        if head and not head.endswith('\n'):
            head += '\n'
        return head + block + tail
    loc = text.find('\nlocation / {')
    if loc >= 0:
        return text[:loc + 1] + block + '\n' + text[loc + 1:]
    if text and not text.endswith('\n'):
        text += '\n'
    return text + block

def _unescape_nginx(pat):
    return re.sub(r'\\(.)', r'\1', pat or '')

def _read(path):
    if not os.path.isfile(path):
        return ''
    return open(path, encoding='utf-8').read()

def _rule_source_nginx(line):
    # Shipped files use both `/?$` and `/?` (no dollar). Both are the same source.
    m = re.match(r'^rewrite "\^(.+?)/\?(?:\$)?"', (line or '').strip())
    if not m:
        return ''
    return _norm_dir(_unescape_nginx(m.group(1))).rstrip('/') or '/'

def _rule_source_redirect(line):
    parts = (line or '').split()
    if len(parts) < 3 or parts[-1] != '301' or line.startswith('#'):
        return ''
    return _norm_dir(urllib.parse.unquote(parts[0])).rstrip('/') or '/'

def capture_shipped_rules():
    """Exact 301 lines already on disk, outside the unpublished-posts block."""
    nginx = _strip_unpub(_read(os.path.join(SITE, 'liara_nginx.conf')))
    redirects = _strip_unpub(_read(os.path.join(SITE, '_redirects')))
    nginx_lines = [ln for ln in nginx.splitlines() if ln.startswith('rewrite ')]
    redir_lines = [ln for ln in redirects.splitlines() if _rule_source_redirect(ln)]
    sources = set()
    for ln in nginx_lines:
        sources.add(_rule_source_nginx(ln))
    for ln in redir_lines:
        sources.add(_rule_source_redirect(ln))
    sources.discard('')
    return nginx_lines, redir_lines, sources

def existing_redirects():
    """Rules already shipped. Regeneration must not drop or retarget these.

    The unpublished-posts block is excluded; that block is owned by the
    unpublish logic and is written back separately.
    """
    frozen = {}
    nginx = _strip_unpub(_read(os.path.join(SITE, 'liara_nginx.conf')))
    for m in re.finditer(r'^rewrite "\^(.+?)/\?\$" "https://\$host([^"]*)" permanent;', nginx, re.M):
        src = _norm_dir(_unescape_nginx(m.group(1)))
        dst = _norm_dir(urllib.parse.unquote(m.group(2)))
        frozen[src.rstrip('/') or '/'] = dst
    redirects = _strip_unpub(_read(os.path.join(SITE, '_redirects')))
    for line in redirects.splitlines():
        parts = line.split()
        if len(parts) < 3 or parts[-1] != '301' or line.startswith('#'):
            continue
        src = _norm_dir(urllib.parse.unquote(parts[0]))
        dst = _norm_dir(urllib.parse.unquote(parts[1]))
        key = src.rstrip('/') or '/'
        frozen.setdefault(key, dst)
    return frozen

def existing_unpub_rules():
    """Keep a managed block that is already in the file even if the json is empty."""
    text = _read(os.path.join(SITE, 'liara_nginx.conf'))
    begin = text.find(UNPUB_BEGIN)
    end = text.find(UNPUB_END)
    rules = {}
    if begin >= 0 and end > begin:
        block = text[begin + len(UNPUB_BEGIN):end]
        for m in re.finditer(r'^rewrite "\^(.+?)/\?\$" "https://\$host([^"]*)" permanent;', block, re.M):
            src = _norm_dir(_unescape_nginx(m.group(1)))
            dst = _norm_dir(urllib.parse.unquote(m.group(2)))
            rules[src.rstrip('/') or '/'] = dst
    return rules

def load_seo_redirect_rows():
    """Extra 301s for canonical aliases, dead EN URLs and old AR attachment pages."""
    import csv
    fp = os.path.join(DATA, 'seo_drop_redirects.tsv')
    rows = []
    if not os.path.isfile(fp):
        return rows
    with open(fp, encoding='utf-8') as fh:
        for row in csv.DictReader(fh, delimiter='\t'):
            src, dst = (row.get('src') or '').strip(), (row.get('dst') or '').strip()
            if src and dst:
                rows.append((src, dst))
    return rows

def legacy_loser_rules():
    from post_slugs import resolve_slug_owners
    _, losers = resolve_slug_owners(load_post_records())
    out = []
    for item in losers:
        dst = _norm_dir(item['slug'])
        for src in item['sources']:
            src = _norm_dir(src)
            if (src.rstrip('/') or '/') != (dst.rstrip('/') or '/'):
                out.append((src, dst))
    return out

def _news_id_detail_path(src):
    """'/news/<id>/' — these 301 to the Persian slug, matching liara_nginx.conf."""
    key = _norm_dir(urllib.parse.unquote(src or '')).rstrip('/') or '/'
    return bool(re.match(r'^/news/\d+$', key))

def _append_missing_news_redirects(nginx_lines, redir_lines):
    """Copy /news/<id>/ 301s that exist only in liara into the _redirects lines."""
    have = {_rule_source_redirect(ln) for ln in redir_lines}
    added = []
    for ln in nginx_lines:
        src = _rule_source_nginx(ln)
        if not _news_id_detail_path(src) or src in have:
            continue
        m = re.search(r'"https://\$host([^"]*)"', ln)
        if not m:
            continue
        dest = m.group(1)
        if not dest.endswith('/'):
            dest += '/'
        added.append(f'{src}/ {dest} 301')
        added.append(f'{src} {dest} 301')
        have.add(src)
    return redir_lines + added

def _collapse_one_hop(text):
    """/products/other/ and ?p=4405 must land on the final URL, not a deleted stub."""
    if not text:
        return text
    text = text.replace(' /en/new-products-makhazen-tebi-abadis/', ' /en/latest-news/')
    text = text.replace('https://$host/en/new-products-makhazen-tebi-abadis/', 'https://$host/en/latest-news/')
    text = text.replace(
        'rewrite "^/products/other/?$" "https://$host/%D9%85%D8%AD%D8%B5%D9%88%D9%84%D8%A7%D8%AA/%D8%B3%D8%A7%DB%8C%D8%B1-%D9%85%D8%AD%D8%B5%D9%88%D9%84%D8%A7%D8%AA/" permanent;',
        'rewrite "^/products/other/?$" "https://$host/%D9%85%D8%AD%D8%B5%D9%88%D9%84%D8%A7%D8%AA/" permanent;',
    )
    return text

def _wp_query_news_id(src):
    """WordPress /?p=<id> for a shipped /news/<id>/ page."""
    u = urllib.parse.unquote(src or '')
    m = re.match(r'^/\?p=(\d+)/?$', u)
    if not m:
        return ''
    pid = m.group(1)
    fp = os.path.join(SITE, 'news', pid, 'index.html')
    if os.path.isfile(fp) and not is_stub(fp):
        return pid
    return ''

# Same-origin proxy for the ratings API. On the private network the app
# name answers on port 80, which is Liara's platform nginx. Gunicorn listens
# on 8000 (liara.json) and that port is not reachable from another app.
# 127.0.0.11 is Docker's DNS. ipv6=off avoids an AAAA answer with nothing listening.
RATING_LOCATION = """\
location ^~ /rating/ {
  resolver 127.0.0.11 valid=30s ipv6=off;
  set $ratings_upstream abadis-ratings;
  rewrite ^/rating/(.*)$ /$1 break;
  proxy_pass http://$ratings_upstream:80;
  proxy_http_version 1.1;
  proxy_set_header Host abadis-ratings;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Real-IP $remote_addr;
  add_header X-Robots-Tag "noindex, nofollow" always;
  add_header Cache-Control "no-store" always;
}
"""


SLASH_BEGIN = '# BEGIN abadis-https-slash'
SLASH_END = '# END abadis-https-slash'
SLASH_BLOCK = """# BEGIN abadis-https-slash
# Directory requests that omit the trailing slash 301 to the https URL.
# This block stays last so an earlier 301 map still wins in one hop.
# Liara's TLS edge forwards plain http. absolute_redirect on would emit
# Location: http://$host/... which is the wrong scheme.
if (-d $request_filename) {
  rewrite ^(/.*[^/])$ https://$host$1/$is_args$args permanent;
}
# END abadis-https-slash
"""
RATING_BARE = """location = /rating {
  return 301 https://$host/rating/;
}
"""


FEED_LOCATION = """location ~ ^(?<feed_parent>/.*)/feed/?$ {
  if (-f $document_root$feed_parent/index.html) {
    return 301 https://$host$feed_parent/;
  }
  return 404;
}
"""


def _ensure_feed_location(text):
    """One rule: /any/path/feed/ 301s to /any/path/ when that page is on disk."""
    if 'feed_parent' in text:
        return text
    needle = '\nlocation / {'
    loc = text.find(needle)
    block = '\n# WordPress feeds. A published parent is one hop; anything else stays 404.\n' + FEED_LOCATION
    if loc < 0:
        return text + block
    return text[:loc] + block + text[loc:]


def _ensure_https_slash(text):
    """Slashless directories 301 to https, and /rating without a slash reaches the proxy."""
    if not text:
        return text
    text = text.replace(
        '# 301 targets in this file are absolute https://$host/... A relative Location is\n'
        '# absolutized with the request scheme, and plain http://abadis-med.com/ returns\n'
        '# 500 at the edge. port_in_redirect off stops an accidental relative redirect\n'
        '# from growing a :80.\n'
        'absolute_redirect on;',
        '# 301 map targets are absolute https://$host/... port_in_redirect off stops\n'
        '# a relative redirect from growing a :80. absolute_redirect is off so a\n'
        '# slash redirect this map does not catch stays relative. The TLS edge\n'
        '# speaks http; absolute_redirect on would emit Location: http://$host/...\n'
        'absolute_redirect off;',
    )
    text = text.replace('absolute_redirect on;', 'absolute_redirect off;')
    text = re.sub(
        r'\n?# BEGIN abadis-https-slash\n.*?# END abadis-https-slash\n?',
        '\n',
        text,
        count=1,
        flags=re.S,
    )
    if 'location = /rating {' not in text and 'location ^~ /rating/' in text:
        text = text.replace('location ^~ /rating/ {', RATING_BARE + 'location ^~ /rating/ {', 1)
    if text and not text.endswith('\n'):
        text += '\n'
    return text + SLASH_BLOCK


MEDIA_LOCATION = """\
location ^~ /media/ {
  limit_except GET HEAD { deny all; }
  if ($uri ~* "(مشتری|customer).*\\.xlsx$") { return 410; }
  proxy_pass https://abadis-media.storage.iran.liara.site/;
  proxy_http_version 1.1;
  proxy_ssl_server_name on;
  proxy_ssl_name abadis-media.storage.iran.liara.site;
  proxy_set_header Host abadis-media.storage.iran.liara.site;
  proxy_set_header User-Agent "abadis-media-proxy/1.0";
  proxy_set_header Connection "";
  proxy_buffering on;
  add_header Cache-Control "public, max-age=2592000" always;
}
"""

_UPLOAD_RETURN = 'return 301 https://abadis-media.storage.iran.liara.site$request_uri;'
_UPLOAD_RETURN_MEDIA = 'return 301 https://$host/media$request_uri;'


def _ensure_media_proxy(text):
    """Proxy /media/ to the Liara bucket and keep browser redirects on this host.

    Liara's object host returns 404 to browser User-Agents. Direct bucket
    redirects would send visitors there, so every shipped rewrite targets
    https://$host/media/... and /media/ is proxied with a fixed User-Agent.
    """
    if not text:
        return text
    text = text.replace(_UPLOAD_RETURN, _UPLOAD_RETURN_MEDIA)
    text = text.replace(
        'https://abadis-media.storage.iran.liara.site',
        'https://$host/media',
    )
    # The proxy_pass / Host / ssl name lines must keep the bucket host.
    text = text.replace(
        'proxy_pass https://$host/media/;',
        'proxy_pass https://abadis-media.storage.iran.liara.site/;',
    )
    text = text.replace(
        'proxy_ssl_name $host/media;',
        'proxy_ssl_name abadis-media.storage.iran.liara.site;',
    )
    text = text.replace(
        'proxy_set_header Host $host/media;',
        'proxy_set_header Host abadis-media.storage.iran.liara.site;',
    )
    text = text.replace('https://abadis-med.com/media', 'https://$host/media')
    text = text.replace('https://www.abadis-med.com/media', 'https://$host/media')
    if 'location ^~ /media/' not in text:
        needle = '\nlocation ^~ /wp-content/uploads/'
        loc = text.find(needle)
        block = '\n' + MEDIA_LOCATION
        if loc < 0:
            needle = '\nlocation / {'
            loc = text.find(needle)
        if loc < 0:
            if text and not text.endswith('\n'):
                text += '\n'
            return text + block
        text = text[:loc] + block + text[loc:]
    return text


def _ensure_error_pages(text):
    """Keep branded 403/404/50x error_page rules when the Liara config is rewritten."""
    if not text:
        return text
    if 'error_page 404 /404.html;' not in text:
        needle = 'port_in_redirect off;\n'
        insert = needle + 'error_page 404 /404.html;\n'
        if needle in text:
            text = text.replace(needle, insert, 1)
        else:
            text = 'error_page 404 /404.html;\n' + text
    if 'error_page 403 /403.html;' not in text:
        text = text.replace('error_page 404 /404.html;',
                            'error_page 404 /404.html;\nerror_page 403 /403.html;', 1)
    if 'error_page 500 502 503 504 /50x.html;' not in text:
        after = 'error_page 403 /403.html;' if 'error_page 403 /403.html;' in text else 'error_page 404 /404.html;'
        text = text.replace(after, after + '\nerror_page 500 502 503 504 /50x.html;', 1)
    if 'location = /404.html { internal; }' not in text:
        needle = '\nlocation / {'
        loc = text.find(needle)
        block = '\nlocation = /404.html { internal; }\n'
        text = text[:loc] + block + text[loc:] if loc >= 0 else text + block
    if 'location = /403.html { internal; }' not in text:
        text = text.replace('location = /404.html { internal; }',
                            'location = /404.html { internal; }\nlocation = /403.html { internal; }', 1)
    if 'location = /50x.html { internal; }' not in text:
        after = ('location = /403.html { internal; }'
                 if 'location = /403.html { internal; }' in text
                 else 'location = /404.html { internal; }')
        text = text.replace(after, after + '\nlocation = /50x.html { internal; }', 1)
    return text


def _ensure_rating_location(text):
    """Keep the /rating/ proxy immediately before the prefix `location /`."""
    if 'location ^~ /rating/' in text:
        return text
    needle = '\nlocation / {'
    loc = text.find(needle)
    block = '\n' + RATING_LOCATION
    if not block.endswith('\n'):
        block += '\n'
    if loc < 0:
        if text and not text.endswith('\n'):
            text += '\n'
        return text + block
    return text[:loc] + block + text[loc:]


def write_redirects(report):
    """_redirects (Netlify/Cloudflare format) + liara_nginx.conf + redirects-nginx.conf

    Rules already in liara_nginx.conf or _redirects are kept with their current
    target. New rules are added. The unpublished-posts block is the exception:
    unpublish owns it, and a build must not drop it.
    """
    src_to_dst = unpublished_tables(load_unpublished())
    src_to_dst.update(existing_unpub_rules())
    # json wins when both name the same source; load_unpublished was applied first,
    # so re-apply it over the preserved block.
    src_to_dst.update(unpublished_tables(load_unpublished()))
    kept_nginx, kept_redir, kept_sources = capture_shipped_rules()
    kept_redir = _append_missing_news_redirects(kept_nginx, kept_redir)
    for ln in kept_redir:
        src = _rule_source_redirect(ln)
        if src:
            kept_sources.add(src)
    kept_redir = [ln for ln in kept_redir if not _wp_query_news_id(_rule_source_redirect(ln))]
    kept_sources -= {k for k in kept_sources if _wp_query_news_id(k)}
    rules = []   # (src, dst)
    seen = set()
    def add(src, dst, force=False):
        key = src.rstrip('/') or '/'
        if key in src_to_dst:
            dst = src_to_dst[key]
        elif not force and key in kept_sources:
            return
        else:
            landed = (dst or '').split('#')[0].rstrip('/') or '/'
            if landed in src_to_dst:
                dst = src_to_dst[landed]
        absolute = dst.startswith('https://') or dst.startswith('http://')
        if absolute:
            dst_out = 'https://' + dst.split('://', 1)[1]
        else:
            dst_out = dst if dst.endswith('/') else dst + '/'
        if key in seen or (not absolute and key == (dst_out.rstrip('/') or '/')):
            return
        seen.add(key)
        rules.append((src if src.endswith('/') else src + '/', dst_out))
    # every OLD page dir -> NEW (all stubs we manage)
    for dp, dns, fns in os.walk(SITE):
        if 'index.html' in fns:
            fp = os.path.join(dp, 'index.html')
            if is_stub(fp):
                m = re.search(r'<meta name="%s" content="([^"]*)"' % STUB_MARK, open(fp, encoding='utf-8').read(3000))
                rel = os.path.relpath(dp, SITE)
                add('/' + rel.replace(os.sep, '/') + '/', html.unescape(m.group(1)))
    # legacy WordPress-style rules kept from the previous map, retargeted through the new map
    leg = os.path.join(DATA, 'legacy_redirects.txt')
    if os.path.isfile(leg):
        for line in open(leg, encoding='utf-8'):
            f = line.split()
            if len(f) < 2 or line.startswith('#'): continue
            src, dst = urllib.parse.unquote(f[0]), urllib.parse.unquote(f[1])
            p, tail = split_ref(dst)
            dst = map_path(p) + tail
            if os.path.isfile(os.path.join(SITE, src.strip('/'), 'index.html')) and not is_stub(os.path.join(SITE, src.strip('/'), 'index.html')):
                continue
            tp = split_ref(dst)[0]
            if not (tp == '/' or os.path.isfile(os.path.join(SITE, tp.strip('/'), 'index.html'))):
                continue
            add(src if src.endswith('/') else src + '/', dst)
    for src, dst in legacy_loser_rules():
        add(src, dst)
    for src, dst in load_seo_redirect_rows():
        add(src, dst)
    news_dir = os.path.join(SITE, 'news')
    if os.path.isdir(news_dir):
        for pid in sorted(os.listdir(news_dir)):
            fp = os.path.join(news_dir, pid, 'index.html')
            if pid.isdigit() and os.path.isfile(fp) and not is_stub(fp):
                add('/?p=%s' % pid, '/news/%s/' % pid, force=True)
    rules.sort(key=lambda r: r[0])
    # Unpublished slugs are written once, inside the managed block, not again above it.
    main_rules = [r for r in rules if (r[0].rstrip('/') or '/') not in src_to_dst]
    held_rules = [r for r in rules if (r[0].rstrip('/') or '/') in src_to_dst]
    for key, dst in sorted(src_to_dst.items()):
        if (key in seen) or key == (dst.rstrip('/') or '/'):
            continue
        src = key if key.endswith('/') else key + '/'
        if not src.startswith('/'):
            src = '/' + src
        held_rules.append((src if src.endswith('/') else src + '/', dst))
    held_rules.sort(key=lambda r: r[0])
    enc = lambda u: urllib.parse.quote(u, safe='/-_.~#')
    def _dest(d):
        if d.startswith('https://') or d.startswith('http://'):
            dest = 'https://' + d.split('://', 1)[1]
            return dest.replace(
                'https://abadis-media.storage.iran.liara.site',
                'https://abadis-med.com/media',
            )
        return enc(d)
    def emit_redirects(fh, rows):
        for s, d in rows:
            dest = _dest(d)
            fh.write(f'{enc(s)} {dest} 301\n')
            if s != '/' and s.endswith('/'):
                fh.write(f'{enc(s[:-1])} {dest} 301\n')
    def emit_nginx(rows):
        lines = []
        for s, d in rows:
            key = s.rstrip('/')
            pat = re.escape(key).replace('\\/', '/').replace('\\-', '-')
            target = _dest(d)
            if not target.startswith('https://'):
                target = 'https://$host' + target
            lines.append(f'rewrite "^{pat}/?$" "{target}" permanent;')
        return lines
    def _unpub_block(text):
        begin = text.find(UNPUB_BEGIN)
        end = text.find(UNPUB_END)
        if begin < 0 or end < begin:
            return ''
        return text[begin:end + len(UNPUB_END)].strip('\n') + '\n'

    redir_path = os.path.join(SITE, '_redirects')
    plain_path = os.path.join(SITE, 'redirects-nginx.conf')
    # The managed block is owned by unpublish. When the json is empty, keep the
    # block already on disk instead of deleting those 301s.
    saved_redir_block = '' if held_rules else _unpub_block(_read(redir_path))
    saved_plain_block = '' if held_rules else _unpub_block(_read(plain_path))
    with open(redir_path, 'w', encoding='utf-8') as fh:
        fh.write('# 301 map, generated by tools/redesign/url_migrate.py (old redesign paths and unbuilt live URLs -> live-identical URLs)\n')
        for ln in kept_redir:
            fh.write(ln + '\n')
        emit_redirects(fh, main_rules)
        if held_rules:
            fh.write(UNPUB_BEGIN + '\n')
            emit_redirects(fh, held_rules)
            fh.write(UNPUB_END + '\n')
        elif saved_redir_block:
            fh.write(saved_redir_block)
    redir_out = _collapse_one_hop(_read(redir_path))
    open(redir_path, 'w', encoding='utf-8').write(redir_out)
    kept_nginx = [ln for ln in kept_nginx if _rule_source_nginx(ln) not in src_to_dst]
    kept_redir = [ln for ln in kept_redir if _rule_source_redirect(ln) not in src_to_dst]
    fresh_nginx = [ln for ln in emit_nginx(main_rules) if _rule_source_nginx(ln) not in kept_sources]
    held_nginx = emit_nginx(held_rules)
    # Keep every shipped rewrite line where it already sits. Appending new rules
    # is what leaves `git diff -U0` with no removed rewrite lines.
    nginx_path = os.path.join(SITE, 'liara_nginx.conf')
    original = _read(nginx_path)
    if original.strip():
        text = original
        if src_to_dst:
            body = []
            for ln in text.splitlines():
                src = _rule_source_nginx(ln)
                if src and src in src_to_dst:
                    continue
                body.append(ln)
            text = '\n'.join(body) + ('\n' if original.endswith('\n') else '')
        if fresh_nginx:
            if not text.endswith('\n'):
                text += '\n'
            text += '\n'.join(fresh_nginx) + '\n'
        text = _fill_unpub_block(text, held_nginx)
        text = _force_https_redirects(text)
        text = _collapse_one_hop(text)
        text = _ensure_rating_location(text)
        text = _ensure_media_proxy(text)
        text = _ensure_https_slash(text)
        text = _ensure_error_pages(text)
        open(nginx_path, 'w', encoding='utf-8').write(text)
        nginx = kept_nginx + fresh_nginx
    else:
        nginx = kept_nginx + fresh_nginx
        conf = ['# Liara static (nginx) config, generated by tools/redesign/url_migrate.py',
                '# Included inside the server block by Liara. See docs.liara.ir/paas/static/how-tos/customize-nginx/',
                '# nginx matches the decoded URI, so Persian/Arabic paths are written in UTF-8; targets are percent-encoded.',
                'charset utf-8;',
                'absolute_redirect off;',
                'port_in_redirect off;',
                'error_page 404 /404.html;',
                'error_page 403 /403.html;',
                'error_page 500 502 503 504 /50x.html;',
                'gzip on;', 'gzip_vary on;', 'gzip_proxied any;', 'gzip_comp_level 6;',
                'gzip_types text/plain text/css application/json application/javascript text/xml application/xml image/svg+xml;',
                '', f'# 301 map ({len(nginx) + len(held_nginx)} rules)'] + nginx + (
                    ['', UNPUB_BEGIN] + held_nginx + [UNPUB_END] if held_nginx else []) + ['',
                'location / {', '  index index.html;', '  try_files $uri $uri/ =404;', '}',
                'location = /404.html { internal; }',
                'location = /403.html { internal; }',
                'location = /50x.html { internal; }',
                'location ~ /\\.well-known { allow all; }',
                'location ~* \\.(?:css|js|woff2?|ttf|otf)$ { expires 1y; add_header Cache-Control "public"; try_files $uri =404; }',
                'location ~* \\.(?:jpg|jpeg|png|webp|avif|gif|svg|ico|mp4|webm|glb|pdf|xlsx)$ { expires 1M; add_header Cache-Control "public"; try_files $uri =404; }',
                '']
        open(nginx_path, 'w', encoding='utf-8').write(
            _ensure_error_pages(_ensure_https_slash(_ensure_media_proxy(_ensure_rating_location('\n'.join(conf))))))
    plain = ('# 301 map for a plain nginx server block (same rules as liara_nginx.conf), generated by tools/redesign/url_migrate.py\n'
             + '\n'.join(nginx) + '\n')
    if held_nginx:
        plain += '\n' + UNPUB_BEGIN + '\n' + '\n'.join(held_nginx) + '\n' + UNPUB_END + '\n'
    elif saved_plain_block:
        plain += '\n' + saved_plain_block
    plain = _force_https_redirects(plain)
    plain = _collapse_one_hop(plain)
    open(plain_path, 'w', encoding='utf-8').write(plain)
    # Upload locations and ?p= / ?page_id= tables are not rewrite lines.
    # Keep them on the plain-nginx copy whenever liara_nginx.conf has the block.
    gap = _marked_block(open(nginx_path, encoding='utf-8').read(),
                        '# BEGIN abadis-migration-gaps', '# END abadis-migration-gaps')
    if gap and '# BEGIN abadis-migration-gaps' not in plain:
        with open(plain_path, 'a', encoding='utf-8') as fh:
            if plain and not plain.endswith('\n'):
                fh.write('\n')
            fh.write('\n' + gap)
    from redirect_chains import collapse_redirect_chains
    report['redirect_chains'] = collapse_redirect_chains()
    # Collapse rewrites the files. Put the https slash block back at the end.
    nginx_path = os.path.join(SITE, 'liara_nginx.conf')
    fixed = _ensure_error_pages(_ensure_media_proxy(_ensure_feed_location(_ensure_https_slash(_read(nginx_path)))))
    open(nginx_path, 'w', encoding='utf-8').write(fixed)
    plain_path = os.path.join(SITE, 'redirects-nginx.conf')
    if os.path.isfile(plain_path):
        plain_text = _read(plain_path)
        # The plain copy is a rewrite map. The ratings test requires it to stay
        # free of proxy_pass, so only retarget bucket redirects here.
        plain_fixed = plain_text.replace(_UPLOAD_RETURN, _UPLOAD_RETURN_MEDIA).replace(
            'https://abadis-media.storage.iran.liara.site', 'https://$host/media').replace(
            'https://abadis-med.com/media', 'https://$host/media')
        if plain_fixed != plain_text:
            open(plain_path, 'w', encoding='utf-8').write(plain_fixed)
    from gsc_404 import apply_gsc_redirects
    report['gsc_404'] = apply_gsc_redirects()
    open(nginx_path, 'w', encoding='utf-8').write(_ensure_error_pages(_ensure_media_proxy(_read(nginx_path))))
    report['redirect_rules'] = len(main_rules) + len(held_rules)
    # sitemap: map locs, drop stubs
    sm = os.path.join(SITE, 'sitemap.xml')
    if os.path.isfile(sm):
        s = open(sm, encoding='utf-8').read()
        def mapu(m):
            u = m.group(2)
            sp = urllib.parse.urlsplit(html.unescape(u))
            p = urllib.parse.unquote(sp.path)
            np = map_path(p)
            if np == p: return m.group(0)
            return m.group(1) + 'https://abadis-med.com' + urllib.parse.quote(np, safe='/-_.~') + m.group(3)
        s = re.sub(r'(<loc>|href=")(https?://(?:www\.)?abadis-med\.com[^<"]*)(</loc>|")', mapu, s)
        excluded = set()
        ex = os.path.join(DATA, 'seo_sitemap_exclude.txt')
        if os.path.isfile(ex):
            for line in open(ex, encoding='utf-8'):
                key = unicodedata.normalize('NFC', urllib.parse.unquote(line.strip())).strip('/')
                if key:
                    excluded.add(key + '/')
        def keep(m):
            loc = re.search(r'<loc>([^<]+)</loc>', m.group(0)).group(1)
            p = urllib.parse.unquote(urllib.parse.urlsplit(loc).path)
            key = unicodedata.normalize('NFC', p).strip('/')
            key = (key + '/') if key else ''
            fp = os.path.join(SITE, p.strip('/'), 'index.html')
            if key in excluded or (os.path.isfile(fp) and is_stub(fp)) or not os.path.isfile(fp):
                return ''
            from discovery import sitemap_omit
            if sitemap_omit(key):
                return ''
            return m.group(0)
        s = re.sub(r'[ \t]*<url>.*?</url>\n?', keep, s, flags=re.S)
        from discovery import dedupe_sitemap_text
        s = dedupe_sitemap_text(s)
        # sitemap URLs must be ASCII (RFC 3986): percent-encode every path
        def encu(m):
            sp = urllib.parse.urlsplit(html.unescape(m.group(2)))
            path = urllib.parse.quote(urllib.parse.unquote(sp.path), safe='/-_.~')
            return m.group(1) + f'{sp.scheme}://{sp.netloc}{path}' + m.group(3)
        s = re.sub(r'(<loc>|href=")(https?://[^<"]*)(</loc>|")', encu, s)
        open(sm, 'w', encoding='utf-8').write(s)

if __name__ == '__main__':
    main()
