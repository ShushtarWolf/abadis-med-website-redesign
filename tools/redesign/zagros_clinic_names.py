"""Filter private doctor practices (مطب) from Zagros wall name lists."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA = Path(__file__).resolve().parent / 'data'
EXCLUSIONS_PATH = DATA / 'zagros_clinic_exclusions.json'

ZAGROS_NAMES_PATHS = (
    ROOT / 'site/zagros-names/names.json',
    ROOT / 'site/مسئولیت-اجتماعی/names.json',
)

CHUNK_HEADERS = {
    'fa': 'اسامی بیمارستان‌ها و مراکز درمانی ثبت‌شده در «دیوار افتخار پویش نجات زاگرس» آبادیس (بخش {part} از مراکز اهدای نهال بلوط — صفحه /zagros-names/4-mix/ و /csr/):\n',
    'en': 'Names of the hospitals and healthcare centres recorded on the Abadis “Save Zagros Campaign Wall of Honour” (part {part} of the oak-sapling donation centres — page /zagros-names/4-mix/ and /csr/):\n',
    'ar': 'أسماء المستشفيات والمراكز العلاجية المسجّلة في «جدار فخر حملة إنقاذ زاغروس» لآباديس (القسم {part} من مراكز إهداء شتلات البلوط — الصفحة /zagros-names/4-mix/ و /csr/):\n',
}


def _exact_exclusions() -> set[str]:
    if not EXCLUSIONS_PATH.is_file():
        return set()
    data = json.loads(EXCLUSIONS_PATH.read_text(encoding='utf-8'))
    return set(data.get('removed_exact') or [])


def is_private_clinic(name: str) -> bool:
    """True only when the centre name is a private practice (مطب), not کلینیک/بیمارستان/…"""
    n = (name or '').strip()
    if not n:
        return False
    return bool(re.search(r'مطب', n))


def filter_names(names: list) -> list[str]:
    out = []
    for raw in names:
        if not isinstance(raw, str):
            continue
        n = raw.strip()
        if not n or is_private_clinic(n):
            continue
        out.append(n)
    return out


def split_wall_chunks(names: list[str], parts: int = 6) -> list[list[str]]:
    n = len(names)
    base, rem = divmod(n, parts)
    chunks: list[list[str]] = []
    i = 0
    for p in range(parts):
        size = base + (1 if p < rem else 0)
        chunks.append(names[i : i + size])
        i += size
    return chunks


def chunk_text(names: list[str], lang: str, part: int) -> str:
    hdr = CHUNK_HEADERS[lang].format(part=part)
    return hdr + '، '.join(names)


def write_names_files(names: list[str]) -> None:
    payload = json.dumps(names, ensure_ascii=False, separators=(',', ':'))
    for path in ZAGROS_NAMES_PATHS:
        path.write_text(payload + '\n', encoding='utf-8')


def sync_published_kb_zagros(names: list[str]) -> int:
    """Update live abadis-knowledge-base.json zagros wall chunks (fa/en/ar + keywords)."""
    kb_path = ROOT / 'site/assets/data/abadis-knowledge-base.json'
    kb = json.loads(kb_path.read_text(encoding='utf-8'))
    chunks = split_wall_chunks(names)
    updated = 0
    for part, chunk in enumerate(chunks, start=1):
        chunk_id = f'zagros-wall-of-honor-{part}'
        for item in kb.get('chunks') or []:
            if item.get('id') != chunk_id:
                continue
            text = item.setdefault('text', {})
            text['fa'] = chunk_text(chunk, 'fa', part)
            text['en'] = chunk_text(chunk, 'en', part)
            text['ar'] = chunk_text(chunk, 'ar', part)
            prefix = 'دیوار افتخار زاگرس اسامی بیمارستان های پویش نجات زاگرس درخت بلوط '
            item['keywords'] = prefix + ' '.join(chunk)
            updated += 1
    kb_path.write_text(json.dumps(kb, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return updated


def sync_kb_i18n_zagros(names: list[str]) -> int:
    kb_path = DATA / 'kb-i18n.json'
    kb = json.loads(kb_path.read_text(encoding='utf-8'))
    by_hash = kb.get('by_hash') or {}
    chunks = split_wall_chunks(names)
    updated = 0
    for part, chunk in enumerate(chunks, start=1):
        chunk_id = f'zagros-wall-of-honor-{part}'
        for blob in by_hash.values():
            if not isinstance(blob, dict) or blob.get('id') != chunk_id:
                continue
            blob['en'] = chunk_text(chunk, 'en', part)
            blob['ar'] = chunk_text(chunk, 'ar', part)
            updated += 1
    kb_path.write_text(json.dumps(kb, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return updated


def main() -> None:
    import argparse
    import subprocess

    parser = argparse.ArgumentParser(description='Drop مطب names from Zagros wall JSON and sync KB chunks.')
    parser.add_argument(
        '--from-main',
        action='store_true',
        help='Start from git main:site/zagros-names/names.json (use after tightening the filter).',
    )
    args = parser.parse_args()
    primary = ZAGROS_NAMES_PATHS[0]
    if args.from_main:
        names = json.loads(subprocess.check_output(['git', 'show', 'main:site/zagros-names/names.json']))
    else:
        names = json.loads(primary.read_text(encoding='utf-8'))
    filtered = filter_names(names)
    removed = [n.strip() for n in names if isinstance(n, str) and n.strip() and n.strip() not in filtered]
    write_names_files(filtered)
    n_pub = sync_published_kb_zagros(filtered)
    n_kb = sync_kb_i18n_zagros(filtered)
    print(f'Zagros names: {len(names)} -> {len(filtered)} (removed {len(removed)})')
    for r in removed:
        print(f'  - {r}')
    print(f'Updated {n_pub} published KB chunks, {n_kb} kb-i18n zagros-wall rows')


if __name__ == '__main__':
    main()