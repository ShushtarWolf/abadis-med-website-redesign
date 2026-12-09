#!/usr/bin/env python3
"""Abort production deploy unless live version is an ancestor of the deploy commit."""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
import urllib.error
import urllib.request

LIVE_VERSION_URL = 'https://abadis-med.com/version.json'


def fetch_live_version(url: str) -> dict | None:
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'abadis-deploy-guard/1'})
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode('utf-8'))
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
        raise
    except urllib.error.URLError:
        return None


def is_ancestor(ancestor: str, descendant: str) -> bool:
    r = subprocess.run(
        ['git', 'merge-base', '--is-ancestor', ancestor, descendant],
        capture_output=True,
    )
    return r.returncode == 0


def rev_parse(ref: str) -> str:
    return subprocess.check_output(['git', 'rev-parse', ref], text=True).strip()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--deploy-sha', default='HEAD', help='Commit about to be deployed')
    parser.add_argument(
        '--live-url',
        default=LIVE_VERSION_URL,
        help='Live version.json URL',
    )
    parser.add_argument(
        '--force-rollback',
        action='store_true',
        help='Skip ancestor check (must pair with confirmation env)',
    )
    parser.add_argument(
        '--force-confirmation',
        default='',
        help='Must equal ROLLBACK to allow --force-rollback',
    )
    args = parser.parse_args()
    deploy_sha = rev_parse(args.deploy_sha)

    live = fetch_live_version(args.live_url)
    if live is None:
        print(
            'NOTE: No live version.json yet (404 or unreachable). '
            'First forward deploy is allowed.',
        )
        print(f'Deploy commit: {deploy_sha}')
        return 0

    live_sha = (live.get('commit') or '').strip()
    if not live_sha:
        print('Live version.json missing commit field; refusing deploy.', file=sys.stderr)
        return 1

    if live_sha == deploy_sha:
        print(f'Live already at deploy commit {deploy_sha[:12]}; deploy may be a no-op rebuild.')
        return 0

    if is_ancestor(live_sha, deploy_sha):
        print(f'OK: live {live_sha[:12]} is ancestor of deploy {deploy_sha[:12]} (forward deploy).')
        return 0

    print(
        f'REFUSE: live {live_sha[:12]} is NOT an ancestor of deploy {deploy_sha[:12]} '
        '(backward or diverged history).',
        file=sys.stderr,
    )
    if args.force_rollback and args.force_confirmation == 'ROLLBACK':
        print('WARNING: force_rollback with ROLLBACK confirmation — deliberate rollback allowed.')
        return 0

    print(
        'To roll back deliberately, re-run with force_rollback and type ROLLBACK in '
        'force_confirmation.',
        file=sys.stderr,
    )
    return 1


if __name__ == '__main__':
    raise SystemExit(main())