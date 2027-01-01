#!/usr/bin/env python3
"""Copy a static site aside and strip preview noindex before a production deploy.

The source directory is not modified. Redirect stubs, option galleries, full-page
previews, and the 403/404/50x error pages stay as they are. Every other HTML file loses exactly one
robots meta. robots.txt allows crawling. sitemap.xml is left alone. The gzipped
tarball of the staged site, honoring .liaraignore, must stay within 256 MiB.
"""
import os
import re
import shutil
import sys
import tempfile
import urllib.parse

LIMIT = 256 * 1024 * 1024
STAGE_NAME = 'abadis-prod-site'
ROBOTS_TXT = 'User-agent: *\nAllow: /\n\nSitemap: https://abadis-med.com/sitemap.xml\n'
ROBOTS_RE = re.compile(
    r'[ \t]*(?:<!--\s*TODO\(launch\):[^>]*-->\s*\n)?[ \t]*<meta name="robots" content="noindex, nofollow">\s*\n?',
    re.I,
)
REFRESH_RE = re.compile(r'http-equiv="refresh"', re.I)
STILL_ROBOTS_RE = re.compile(r'name="robots"', re.I)
# Intentional SEO noindex added by the site build (#327). Kept as-is in production.
NOINDEX_FOLLOW_TAG_RE = re.compile(r'<meta name="robots" content="noindex,follow">', re.I)
ANY_ROBOTS_META_RE = re.compile(r'<meta\b[^>]*name="robots"[^>]*>', re.I)
NOINDEX_RE = re.compile(r'noindex', re.I)
SITE_ORIGIN_RE = re.compile(r'^https?://(?:www\.)?abadis-med\.com', re.I)
NON_REAL_DIRS = frozenset({
    'why-abadis-options',
    'careers-options',
    'articles-options',
    'news-hero-options',
    '3d-sketches',
    'cad-line-sketches',
    'chatbot-demo',
    'hero-test',
    'hero-options',
    'dial-designs',
    'dial-practical',
    'dial-steppers',
    'template-dials',
    'zagros-names',
    'home-hero-options',
    'contact-hero-options',
    'solutions-hero-options',
    'brand',
    'factory-history',
})


def keep(rel: str, text: str) -> bool:
    if REFRESH_RE.search(text):
        return True
    if rel.split('/', 1)[0] in NON_REAL_DIRS:
        return True
    if '/_full/' in f'/{rel}' or 'products-options/' in rel:
        return True
    return rel in ('404.html', '403.html', '50x.html') or rel.endswith(('/404.html', '/403.html', '/50x.html'))


def _translate(pat: str) -> str:
    res = []
    i = 0
    n = len(pat)
    while i < n:
        c = pat[i]
        if c == '*':
            if i + 1 < n and pat[i + 1] == '*':
                if i + 2 < n and pat[i + 2] == '/':
                    res.append('(?:.*/)?')
                    i += 3
                    continue
                res.append('.*')
                i += 2
                continue
            res.append('[^/]*')
        elif c == '?':
            res.append('[^/]')
        else:
            res.append(re.escape(c))
        i += 1
    return ''.join(res)


def load_liaraignore(root: str):
    path = os.path.join(root, '.liaraignore')
    rules = []
    if not os.path.isfile(path):
        return rules
    with open(path, encoding='utf-8') as fh:
        for raw in fh:
            line = raw.strip()
            if not line or line.startswith('#'):
                continue
            neg = line.startswith('!')
            if neg:
                line = line[1:]
            dir_only = line.endswith('/')
            if dir_only:
                line = line[:-1]
            if line.startswith('/'):
                line = line[1:]
            if not line:
                continue
            body = _translate(line)
            if '/' not in line:
                expr = r'(?:^|.*/)' + body + r'$'
            else:
                expr = r'^' + body + r'$'
            rules.append((neg, dir_only, re.compile(expr)))
    return rules


def _parents(path: str):
    parts = path.split('/')
    for i in range(1, len(parts)):
        yield '/'.join(parts[:i])


def is_ignored(path: str, is_dir: bool, rules) -> bool:
    state = False
    for neg, dir_only, rx in rules:
        matched = bool(rx.match(path)) and (not dir_only or is_dir)
        if dir_only and not matched:
            matched = any(rx.match(parent) for parent in _parents(path))
        if matched:
            state = not neg
    return state


def gzip_size(root: str) -> int:
    from pack_source import pack
    handle = tempfile.NamedTemporaryFile(suffix='.tar.gz', delete=False)
    archive_path = handle.name
    handle.close()
    try:
        stats = pack(root, archive_path)
    finally:
        if os.path.exists(archive_path):
            os.unlink(archive_path)
    print(
        'pack hardlinks {hardlinks}; unique payload {unique:.1f} MB'.format(
            hardlinks=stats['hardlinks'],
            unique=stats['unique_bytes'] / (1024 * 1024),
        )
    )
    return int(stats['archive_bytes'])


def check_gzip(root: str) -> int:
    size = gzip_size(root)
    mb = size / (1024 * 1024)
    cap = LIMIT / (1024 * 1024)
    print(f'compressed site size {mb:.1f} MB ({size} bytes; limit {cap:.0f} MB)')
    if size > LIMIT:
        print(f'site tarball would exceed {LIMIT} bytes compressed; not deploying', file=sys.stderr)
        return 1
    return 0


def make_stage(src: str) -> str:
    src = os.path.abspath(src)
    if not os.path.isdir(src):
        print(f'site directory missing: {src}', file=sys.stderr)
        return ''
    stage = os.path.join(tempfile.gettempdir(), STAGE_NAME)
    src_real = os.path.realpath(src)
    stage_real = os.path.realpath(stage)
    if src_real == stage_real or src_real.startswith(stage_real + os.sep):
        print('refusing to use a site directory inside the staging path', file=sys.stderr)
        return ''
    if os.path.isdir(stage):
        shutil.rmtree(stage)
    shutil.copytree(src, stage, symlinks=False)
    return stage


def strip_tree(stage: str) -> int:
    removed = 0
    kept = 0
    noindex_follow = 0
    for dirpath, dirnames, filenames in os.walk(stage):
        dirnames.sort()
        for name in sorted(filenames):
            if not name.endswith('.html'):
                continue
            path = os.path.join(dirpath, name)
            rel = os.path.relpath(path, stage).replace(os.sep, '/')
            with open(path, encoding='utf-8', newline='') as fh:
                text = fh.read()
            if keep(rel, text):
                kept += 1
                continue
            found = len(ROBOTS_RE.findall(text))
            if found == 0:
                if STILL_ROBOTS_RE.search(text):
                    tags = ANY_ROBOTS_META_RE.findall(text)
                    if (len(tags) == 1 and NOINDEX_FOLLOW_TAG_RE.fullmatch(tags[0])
                            and len(STILL_ROBOTS_RE.findall(text)) == 1):
                        noindex_follow += 1
                        continue
                    print(f'{rel}: unexpected robots meta (not preview noindex strip)', file=sys.stderr)
                    return 1
                continue
            if found != 1:
                print(f'{rel}: expected exactly one preview robots meta, found {found}', file=sys.stderr)
                return 1
            new, count = ROBOTS_RE.subn('', text, count=1)
            if count != 1 or STILL_ROBOTS_RE.search(new):
                print(f'{rel}: robots meta still present after removal', file=sys.stderr)
                return 1
            with open(path, 'w', encoding='utf-8', newline='') as fh:
                fh.write(new)
            removed += 1
    robots_path = os.path.join(stage, 'robots.txt')
    with open(robots_path, 'w', encoding='utf-8', newline='') as fh:
        fh.write(ROBOTS_TXT)
    rc = check_sitemap(stage)
    print(f'removed {removed}')
    print(f'kept {kept}')
    print(f'noindex_follow {noindex_follow}')
    return rc


def sitemap_file_for(stage: str, loc: str) -> str:
    path = urllib.parse.unquote(urllib.parse.urlparse(loc.strip()).path)
    rel = path.lstrip('/')
    base = os.path.join(stage, rel)
    if rel == '' or rel.endswith('/'):
        return os.path.join(base, 'index.html')
    if os.path.isdir(base):
        return os.path.join(base, 'index.html')
    if os.path.isfile(base):
        return base
    if os.path.isfile(base + '/index.html'):
        return base + '/index.html'
    return base


def check_sitemap(stage: str) -> int:
    """Hard-fail if any sitemap URL's HTML carries a robots meta or 'noindex'."""
    sm = os.path.join(stage, 'sitemap.xml')
    if not os.path.isfile(sm):
        print('sitemap.xml not present in stage; sitemap noindex check skipped')
        return 0
    with open(sm, encoding='utf-8') as fh:
        locs = re.findall(r'<loc>([^<]*)</loc>', fh.read())
    bad = 0
    missing = 0
    checked = 0
    for loc in locs:
        if not SITE_ORIGIN_RE.match(loc.strip()):
            continue
        f = sitemap_file_for(stage, loc)
        if not os.path.isfile(f):
            missing += 1
            continue
        checked += 1
        with open(f, encoding='utf-8', newline='') as fh:
            text = fh.read()
        if STILL_ROBOTS_RE.search(text) or NOINDEX_RE.search(text):
            rel = os.path.relpath(f, stage).replace(os.sep, '/')
            print(f'{rel}: sitemap URL has robots/noindex ({loc.strip()})', file=sys.stderr)
            bad += 1
    print(f'sitemap urls {len(locs)}; checked {checked}; sitemap noindex {bad}; sitemap missing files {missing}')
    if bad:
        print('sitemap URLs must not be noindexed; not deploying', file=sys.stderr)
        return 1
    return 0


def write_output(stage: str) -> None:
    print(f'staged {stage}')
    output = os.environ.get('GITHUB_OUTPUT')
    if not output:
        return
    with open(output, 'a', encoding='utf-8') as fh:
        fh.write(f'staged={stage}\n')


def main(argv=None) -> int:
    args = list(sys.argv[1:] if argv is None else argv)
    if len(args) != 1:
        print('usage: prod_strip.py SITE_DIR', file=sys.stderr)
        return 2
    stage = make_stage(args[0])
    if not stage:
        return 1
    if strip_tree(stage) != 0:
        return 1
    if check_gzip(stage) != 0:
        return 1
    write_output(stage)
    return 0


if __name__ == '__main__':
    sys.exit(main())
