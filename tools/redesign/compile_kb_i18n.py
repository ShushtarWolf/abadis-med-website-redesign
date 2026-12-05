"""Build tools/redesign/data/kb-i18n.json from reviewed translations.

The rebuild script merges this file by the SHA-256 of each chunk's Persian
text, so a later rebuild keeps the English and Arabic. Official EN/AR page
text replaces a translation when that page body is long enough to be the
page itself (800 characters or more).
"""
from __future__ import annotations

import hashlib
import json
import re
from html import unescape
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
DATA = Path(__file__).resolve().parent / 'data'
OUT = DATA / 'kb-i18n.json'
BATCH = Path('/tmp/kb-batches')

ARTICLE = re.compile(
    r'^(مقاله علمی و تخصصی آبادیس|خبر رسمی آبادیس): (.+?) \((/[^\)]+)\)(?: \[([^\]]+)\])?\n'
    r'خانه\n›\n(مقالات|آخرین اخبار)\n› .+\n'
    r'.+\n'
    r'(مقاله|خبر)\n'
    r'(.+)\n'
    r'زمان مطالعه: (.+)\n'
    r'([\s\S]*)\Z'
)
HOSP = re.compile(
    r'^لیست بیمارستان‌ها و مراکز جراحی استان (.+?) در نقشه خانواده سبز آبادیس '
    r'\(مجموعاً (\d+) مرکز شامل (\d+) بیمارستان و (\d+) مرکز جراحی — صفحه /customers/\):\n'
    r'([\s\S]*)\Z'
)

PROVINCE_EN = {
    'آذربایجان شرقی': 'East Azerbaijan',
    'آذربایجان غربی': 'West Azerbaijan',
    'اردبیل': 'Ardabil',
    'اصفهان': 'Isfahan',
    'البرز': 'Alborz',
    'ایلام': 'Ilam',
    'بوشهر': 'Bushehr',
    'تهران': 'Tehran',
    'چهارمحال و بختیاری': 'Chaharmahal and Bakhtiari',
    'خراسان جنوبی': 'South Khorasan',
    'خراسان رضوی': 'Razavi Khorasan',
    'خراسان شمالی': 'North Khorasan',
    'خوزستان': 'Khuzestan',
    'زنجان': 'Zanjan',
    'سمنان': 'Semnan',
    'سیستان و بلوچستان': 'Sistan and Baluchestan',
    'فارس': 'Fars',
    'قزوین': 'Qazvin',
    'قم': 'Qom',
    'کردستان': 'Kurdistan',
    'کرمان': 'Kerman',
    'کرمانشاه': 'Kermanshah',
    'کهگیلویه و بویراحمد': 'Kohgiluyeh and Boyer-Ahmad',
    'گلستان': 'Golestan',
    'گیلان': 'Gilan',
    'لرستان': 'Lorestan',
    'مازندران': 'Mazandaran',
    'مرکزی': 'Markazi',
    'هرمزگان': 'Hormozgan',
    'همدان': 'Hamadan',
    'یزد': 'Yazd',
}
PROVINCE_AR = {
    'آذربایجان شرقی': 'أذربيجان الشرقية',
    'آذربایجان غربی': 'أذربيجان الغربية',
    'اردبیل': 'أردبيل',
    'اصفهان': 'أصفهان',
    'البرز': 'البرز',
    'ایلام': 'إيلام',
    'بوشهر': 'بوشهر',
    'تهران': 'طهران',
    'چهارمحال و بختیاری': 'تشهارمحال وبختياري',
    'خراسان جنوبی': 'خراسان الجنوبية',
    'خراسان رضوی': 'خراسان الرضوية',
    'خراسان شمالی': 'خراسان الشمالية',
    'خوزستان': 'خوزستان',
    'زنجان': 'زنجان',
    'سمنان': 'سمنان',
    'سیستان و بلوچستان': 'سيستان وبلوشستان',
    'فارس': 'فارس',
    'قزوین': 'قزوين',
    'قم': 'قم',
    'کردستان': 'كردستان',
    'کرمان': 'كرمان',
    'کرمانشاه': 'كرمانشاه',
    'کهگیلویه و بویراحمد': 'كهكيلويه وبوير أحمد',
    'گلستان': 'غلستان',
    'گیلان': 'غيلان',
    'لرستان': 'لرستان',
    'مازندران': 'مازندران',
    'مرکزی': 'مركزي',
    'هرمزگان': 'هرمزغان',
    'همدان': 'همدان',
    'یزد': 'يزد',
}


def sha(text: str) -> str:
    return hashlib.sha256(text.encode('utf-8')).hexdigest()


def clean_html(fragment: str) -> str:
    text = re.sub(r'<script[\s\S]*?</script>', ' ', fragment or '', flags=re.I)
    text = re.sub(r'<style[\s\S]*?</style>', ' ', text, flags=re.I)
    text = re.sub(r'<br\s*/?>', '\n', text, flags=re.I)
    text = re.sub(r'</(p|li|h\d|div|tr|section)>', '\n', text, flags=re.I)
    text = re.sub(r'<[^>]+>', ' ', text)
    text = unescape(text).replace('\xa0', ' ')
    text = re.sub(r'[ \t]+', ' ', text)
    text = re.sub(r'\n[ \t]+', '\n', text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()


def alternates(html: str) -> dict:
    found = {}
    for match in re.finditer(r'<link\b[^>]*>', html):
        tag = match.group(0)
        if 'alternate' not in tag:
            continue
        lang = re.search(r'hreflang="([^"]+)"', tag)
        href = re.search(r'href="([^"]+)"', tag)
        if not lang or not href:
            continue
        found[lang.group(1).split('-')[0].lower()] = unquote(urlparse(href.group(1)).path)
    return found


def page_body(urlpath: str) -> str:
    hubs = {
        '/en/', '/en/products/', '/en/solutions/', '/en/academy/', '/en/blog/',
        '/en/articles/', '/en/latest-news/', '/arabic/', '/arabic/articles/',
        '/arabic/منتجات/', '/arabic/الحلول/', '/arabic/الاخبار/',
    }
    if not urlpath or urlpath in hubs:
        return ''
    rel = urlpath.strip('/')
    path = SITE / (rel + '/index.html' if rel else 'index.html')
    if not path.is_file():
        return ''
    html = path.read_text(encoding='utf-8', errors='replace')
    match = re.search(r'<article\b[^>]*>([\s\S]*?)</article>', html) or re.search(
        r'<main\b[^>]*>([\s\S]*?)</main>', html
    )
    return clean_html(match.group(1) if match else '')


def assemble_article(chunk_fa: str, row: dict) -> tuple[str, str]:
    match = ARTICLE.match(chunk_fa)
    if not match or row.get('body_en') is None and 'en' in row:
        return row.get('body_en') or row.get('en') or '', row.get('body_ar') or row.get('ar') or ''
    if not match:
        return row.get('body_en') or '', row.get('body_ar') or ''
    path = match.group(3)
    title_en = row.get('title_en') or match.group(2)
    title_ar = row.get('title_ar') or match.group(2)
    news = '/news/' in path
    kind_en = 'Official Abadis news' if news else 'Abadis technical article'
    kind_ar = 'خبر رسمي لآباديس' if news else 'مقال تقني لآباديس'
    sec_en = 'Latest news' if news else 'Articles'
    sec_ar = 'آخر الأخبار' if news else 'المقالات'
    label_en = 'News' if news else 'Article'
    label_ar = 'خبر' if news else 'مقال'
    reading = match.group(8)
    read_en = reading.replace('دقیقه', 'minutes')
    read_ar = reading.replace('دقیقه', 'دقيقة')
    date = match.group(7)
    en_lines = [f'{kind_en}: {title_en} ({path})']
    ar_lines = [f'{kind_ar}: {title_ar} ({path})']
    if news:
        en_lines.append('[Historical archive. If figures or job titles in this item differ from the official 1405 figures, the 1405 figures prevail.]')
        ar_lines.append('[أرشيف تاريخي. إذا اختلفت الأرقام أو المسميات الوظيفية في هذا النص عن الأرقام الرسمية لعام ۱۴۰۵، فالمُعتمد هو أرقام عام ۱۴۰۵.]')
    en_lines += ['Home', '›', sec_en, f'› {title_en}', title_en, label_en, date, f'Reading time: {read_en}', row.get('body_en') or '']
    ar_lines += ['الرئيسية', '›', sec_ar, f'› {title_ar}', title_ar, label_ar, date, f'مدة القراءة: {read_ar}', row.get('body_ar') or '']
    return '\n'.join(en_lines), '\n'.join(ar_lines)


def hospital_pair(fa: str) -> tuple[str, str] | None:
    match = HOSP.match(fa)
    if not match:
        return None
    prov, total, hospitals, surgery, rest = match.groups()
    en_rest = rest.replace('• بیمارستان‌ها:', '• Hospitals:').replace('• مراکز جراحی:', '• Surgery centres:')
    ar_rest = rest.replace('• بیمارستان‌ها:', '• المستشفيات:').replace('• مراکز جراحی:', '• مراكز الجراحة:')
    en_prov = PROVINCE_EN.get(prov, prov)
    ar_prov = PROVINCE_AR.get(prov, prov)
    en = (
        f'Hospitals and surgery centres in {en_prov} on the Abadis Green Family map '
        f'({total} centres in total, including {hospitals} hospitals and {surgery} surgery centres — page /customers/):\n'
        + en_rest
    )
    ar = (
        f'المستشفيات ومراكز الجراحة في محافظة {ar_prov} على خريطة العائلة الخضراء لآباديس '
        f'(المجموع {total} مركزًا، منها {hospitals} مستشفى و{surgery} مركز جراحة — الصفحة /customers/):\n'
        + ar_rest
    )
    return en, ar


def put(table: dict, fa: str, en: str, ar: str, source: str, id_: str) -> None:
    if not fa or not en.strip() or not ar.strip():
        return
    table[sha(fa)] = {'id': id_, 'source': source, 'en': en, 'ar': ar}


def main() -> None:
    kb = json.loads((SITE / 'assets/data/abadis-knowledge-base.json').read_text(encoding='utf-8'))
    by_id = {chunk['id']: chunk for chunk in kb['chunks']}
    table: dict = {}

    bodies = {}
    for index in range(1, 9):
        bodies.update(json.loads((BATCH / f'out-{index:02d}.json').read_text(encoding='utf-8')))
    for id_, row in bodies.items():
        chunk = by_id.get(id_)
        if not chunk:
            continue
        fa = chunk['text']['fa']
        if row.get('body_en') and ARTICLE.match(fa):
            en, ar = assemble_article(fa, row)
            put(table, fa, en, ar, 'translation', id_)
        else:
            put(table, fa, row.get('body_en') or row.get('en') or '', row.get('body_ar') or row.get('ar') or '', 'translation', id_)

    for name in ('out-pages-a.json', 'out-pages-b.json'):
        pages = json.loads((BATCH / name).read_text(encoding='utf-8'))
        for id_, row in pages.items():
            chunk = by_id.get(id_)
            if not chunk:
                continue
            fa = chunk['text']['fa']
            en, ar = row.get('en') or '', row.get('ar') or ''
            url = chunk.get('url') or {}
            fa_url = url.get('fa') if isinstance(url, dict) else ''
            rel = (fa_url or '').strip('/')
            path = SITE / (rel + '/index.html' if rel else 'index.html')
            source = 'translation'
            if path.is_file():
                langs = alternates(path.read_text(encoding='utf-8', errors='replace'))
                site_en = page_body(langs.get('en', ''))
                site_ar = page_body(langs.get('ar', ''))
                if len(site_en) >= 800:
                    en = site_en
                    source = 'site-page'
                if len(site_ar) >= 800:
                    ar = site_ar
                    source = 'site-page' if source == 'site-page' else 'site-page+translation'
            put(table, fa, en, ar, source, id_)

    for chunk in kb['chunks']:
        if not chunk['id'].startswith('hospitals-province'):
            continue
        pair = hospital_pair(chunk['text']['fa'])
        if pair:
            put(table, chunk['text']['fa'], pair[0], pair[1], 'template', chunk['id'])

    import sys
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import rebuild_kb_from_site as rebuild
    candidate, _report = rebuild.build_candidate(kb)
    fresh = json.loads((BATCH / 'out-new.json').read_text(encoding='utf-8'))
    known = {}
    for chunk in candidate['chunks']:
        text = chunk.get('text') or {}
        if isinstance(text, dict) and text.get('fa'):
            known[chunk['id']] = text['fa']
    for id_, row in fresh.items():
        fa = known.get(id_)
        if not fa:
            continue
        put(table, fa, row.get('en') or '', row.get('ar') or '', 'translation', id_)

    payload = {
        'note': (
            'English and Arabic for knowledge-base chunks, keyed by the SHA-256 of the '
            'Persian text. rebuild_kb_from_site.py merges a row only when that Persian '
            'text is unchanged. source is translation, template (hospital lists and labels), '
            'or site-page when the live EN/AR page body is used.'
        ),
        'count': len(table),
        'by_hash': table,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(OUT, 'entries', len(table))


if __name__ == '__main__':
    main()
