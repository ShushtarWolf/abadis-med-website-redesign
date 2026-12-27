#!/usr/bin/env python3
"""Pack a staged static site for Liara, storing identical files once.

The pinned Liara CLI writes a gzip-9 tar and honors .liaraignore, but it stores
every duplicate path as a full copy. Production uploads are large enough that
those copies matter. This packer keeps the same ignore rules and gzip level,
then writes later copies as tar hardlinks. Extracted paths stay byte-identical.
"""
from __future__ import annotations

import argparse
import fnmatch
import hashlib
import os
import sys
import tarfile

# Same default skip list as @liara/cli 9.7.0 create-archive.js.
DEFAULT_IGNORE_NAMES = frozenset({
    '.git',
    '.idea',
    '.vscode',
    '.next',
    '.dockerignore',
    'liara.json',
    'node_modules',
    'bower_components',
    '.DS_Store',
})

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prod_strip import is_ignored as liara_ignored  # noqa: E402
from prod_strip import load_liaraignore  # noqa: E402


def load_rules(root: str):
    return load_liaraignore(root)


def is_default_ignored(rel: str) -> bool:
    parts = rel.split('/')
    if any(part in DEFAULT_IGNORE_NAMES for part in parts):
        return True
    name = parts[-1]
    return fnmatch.fnmatch(name, '*.*~')


def is_ignored(rel: str, is_dir: bool, rules) -> bool:
    if is_default_ignored(rel):
        return True
    return liara_ignored(rel, is_dir, rules)


def list_members(root: str) -> list[str]:
    rules = load_rules(root)
    members: list[str] = []
    for dirpath, dirnames, filenames in os.walk(root, followlinks=False):
        rel_dir = os.path.relpath(dirpath, root).replace(os.sep, '/')
        if rel_dir == '.':
            rel_dir = ''
        kept_dirs = []
        for name in sorted(dirnames):
            rel = f'{rel_dir}/{name}' if rel_dir else name
            if is_ignored(rel, True, rules):
                continue
            kept_dirs.append(name)
        dirnames[:] = kept_dirs
        for name in sorted(filenames):
            rel = f'{rel_dir}/{name}' if rel_dir else name
            path = os.path.join(dirpath, name)
            if is_ignored(rel, False, rules):
                continue
            if os.path.islink(path) or os.path.isfile(path):
                members.append(rel)
    members.sort()
    return members


def file_digest(path: str) -> str:
    digest = hashlib.sha256()
    with open(path, 'rb') as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b''):
            digest.update(chunk)
    return digest.hexdigest()


def pack(root: str, archive_path: str) -> dict:
    root = os.path.abspath(root)
    members = list_members(root)
    if not members:
        raise SystemExit('refusing to pack an empty source tree')

    seen: dict[tuple[int, str], str] = {}
    files = 0
    hardlinks = 0
    symlinks = 0
    raw_bytes = 0
    unique_bytes = 0

    with tarfile.open(archive_path, 'w:gz', compresslevel=9, format=tarfile.PAX_FORMAT) as tar:
        for rel in members:
            path = os.path.join(root, rel)
            if os.path.islink(path):
                tar.add(path, arcname=rel, recursive=False)
                symlinks += 1
                continue
            size = os.path.getsize(path)
            raw_bytes += size
            key = (size, file_digest(path))
            if key in seen:
                info = tar.gettarinfo(path, arcname=rel)
                info.type = tarfile.LNKTYPE
                info.linkname = seen[key]
                info.size = 0
                tar.addfile(info)
                hardlinks += 1
                files += 1
                continue
            seen[key] = rel
            unique_bytes += size
            tar.add(path, arcname=rel, recursive=False)
            files += 1

    archive_bytes = os.path.getsize(archive_path)
    return {
        'members': len(members),
        'files': files,
        'hardlinks': hardlinks,
        'symlinks': symlinks,
        'raw_bytes': raw_bytes,
        'unique_bytes': unique_bytes,
        'archive_bytes': archive_bytes,
    }


def format_mb(n: int) -> str:
    return f'{n / (1024 * 1024):.2f} MB'


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('site_dir')
    parser.add_argument('archive_path')
    args = parser.parse_args(argv)
    if not os.path.isdir(args.site_dir):
        print(f'site directory missing: {args.site_dir}', file=sys.stderr)
        return 1
    stats = pack(args.site_dir, args.archive_path)
    print(
        'packed {members} paths ({files} files, {hardlinks} hardlinks, {symlinks} symlinks); '
        'raw {raw}; unique {unique}; archive {archive} ({archive_bytes} bytes)'.format(
            members=stats['members'],
            files=stats['files'],
            hardlinks=stats['hardlinks'],
            symlinks=stats['symlinks'],
            raw=format_mb(stats['raw_bytes']),
            unique=format_mb(stats['unique_bytes']),
            archive=format_mb(stats['archive_bytes']),
            archive_bytes=stats['archive_bytes'],
        )
    )
    return 0


if __name__ == '__main__':
    sys.exit(main())
