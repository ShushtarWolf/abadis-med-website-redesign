#!/usr/bin/env python3
"""Write site/version.json for production deploy provenance."""
from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path


def git_rev_parse(ref: str) -> str:
    out = subprocess.check_output(['git', 'rev-parse', ref], text=True).strip()
    return out


def current_branch() -> str:
    try:
        return subprocess.check_output(
            ['git', 'rev-parse', '--abbrev-ref', 'HEAD'], text=True
        ).strip()
    except subprocess.CalledProcessError:
        return 'unknown'


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        'site_dir',
        type=Path,
        help='Staged site root (receives version.json)',
    )
    parser.add_argument(
        '--ref',
        default='HEAD',
        help='Git ref to record (default: HEAD)',
    )
    parser.add_argument(
        '--branch',
        default='',
        help='Branch name override (default: current branch)',
    )
    args = parser.parse_args()
    site_dir: Path = args.site_dir
    if not site_dir.is_dir():
        print(f'site_dir is not a directory: {site_dir}', file=sys.stderr)
        return 1
    sha = git_rev_parse(args.ref)
    branch = args.branch or current_branch()
    payload = {
        'commit': sha,
        'branch': branch,
        'built_at': datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
        'repo': os.environ.get('GITHUB_REPOSITORY', 'ShushtarWolf/abadis-med-website-redesign'),
    }
    dest = site_dir / 'version.json'
    dest.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f'Wrote {dest} ({sha[:12]} on {branch})')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())