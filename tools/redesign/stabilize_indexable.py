"""Phase-1 SEO stabilize: match production indexability in site/.

- Strip launch-preview noindex (TODO(launch) robots meta) from public pages.
- Keep intentional noindex (sandboxes, login stubs, solution hops, etc.).
- Write robots.txt from lib.INDEXABLE (Allow when True).
- Refresh sitemap (sandboxes skipped via discovery.SKIP_PREFIXES + exclude list).

Run: python3 tools/redesign/stabilize_indexable.py
Preview: ABADIS_INDEXABLE=0 python3 tools/redesign/stabilize_indexable.py
"""
from __future__ import annotations

import re
import sys
import pathlib

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from lib import SITE, INDEXABLE
from discovery import write_sitemap, write_robots

LAUNCH_TODO = re.compile(
    r'[ \t]*<!-- TODO\(launch\): remove this robots meta when the site is published on '
    r'https://abadis-med\.com/ -->\n?',
)
LAUNCH_ROBOTS = re.compile(
    r'[ \t]*<meta name="robots" content="noindex,\s*nofollow"\s*/?>\n?',
    re.I,
)


def strip_launch_noindex(text: str) -> str:
    """Remove only the standard launch preview robots block."""
    if 'TODO(launch): remove this robots meta' not in text:
        return text
    text = LAUNCH_TODO.sub('', text)
    text = LAUNCH_ROBOTS.sub('', text)
    return text


def main() -> None:
    if not INDEXABLE:
        write_robots()
        print('INDEXABLE=0 — left HTML noindex in place; robots Disallow written')
        return

    changed = 0
    kept_intentional = 0
    for path in SITE.rglob('*.html'):
        try:
            raw = path.read_text(encoding='utf-8')
        except OSError:
            continue
        if 'TODO(launch): remove this robots meta' in raw:
            new = strip_launch_noindex(raw)
            if new != raw:
                path.write_text(new, encoding='utf-8')
                changed += 1
        elif re.search(r'name=["\']robots["\'][^>]*noindex', raw, re.I):
            kept_intentional += 1

    n_urls = write_sitemap()
    write_robots()
    print(
        f'stabilize: stripped launch noindex from {changed} pages; '
        f'kept intentional noindex on {kept_intentional}; sitemap {n_urls} urls'
    )


if __name__ == '__main__':
    main()
