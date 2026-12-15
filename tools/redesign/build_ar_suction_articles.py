#!/usr/bin/env python3
"""Arabic editions of the suction pressure-drop and maintenance articles.

Follows the Arabic article page from the Yankauer catheter edition: the
Arabic articles shell, Article JSON-LD, hreflang for fa/en/ar, the Arabic
articles listing, sitemap alternates and i18n-map. Existing FA and EN
article bodies are left unchanged; only their hreflang links gain Arabic.
"""
from __future__ import annotations

import html
import json
import re
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
DATA = Path(__file__).resolve().parent / 'data'
ORIGIN = 'https://abadis-med.com'
SHELL = SITE / 'arabic' / 'قسطرة-الشفط-اليانكاور' / 'index.html'

CATS = 'infection_safety,medical_equipment,abadis_products'
AUDS = 'clinical_staff,infection_specialists,biomed_specialists'


def ar_num(n: int) -> str:
    return str(n).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))


def read_mins(body: str) -> int:
    words = len(re.sub(r'<[^>]+>', ' ', body).split())
    return max(1, round(words / 180))


def enc(slug: str) -> str:
    return quote(slug, safe='')


def share(url: str, title: str, date_label: str) -> str:
    qurl = quote(url, safe='')
    qtitle = quote(title, safe='')
    wa = quote(title + ' ' + url, safe='')
    return (
        f'<div class="article-foot post-v2"><span>تاريخ النشر: {date_label}</span>'
        f'<div aria-label="مشاركة" class="share"><span>مشاركة:</span>'
        f'<a href="https://t.me/share/url?url={qurl}&amp;text={qtitle}" rel="noopener" target="_blank">تلغرام</a>'
        f'<a href="https://wa.me/?text={wa}" rel="noopener" target="_blank">واتساب</a>'
        f'<a href="https://www.linkedin.com/sharing/share-offsite/?url={qurl}" rel="noopener" target="_blank">لينكدإن</a>'
        f'<button onclick="navigator.clipboard&amp;&amp;navigator.clipboard.writeText(location.href)" type="button">نسخ الرابط</button>'
        f'</div></div>'
    )


def jsonld(title: str, desc: str, url: str, image: str, date_iso: str) -> str:
    graph = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Organization',
                '@id': f'{ORIGIN}/#organization',
                'name': 'خزانات طبي آباديس',
                'alternateName': 'Abadis Med',
                'url': f'{ORIGIN}/arabic/',
                'logo': f'{ORIGIN}/assets/img/abadis-logo-teal.png',
                'description': 'شركة قائمة على المعرفة لتصنيع أكياس الشفط أحادية الاستخدام ومستلزمات مكافحة العدوى',
                'telephone': '+982192001017',
                'sameAs': [
                    'https://www.instagram.com/abadis.med/',
                    'https://www.linkedin.com/company/abadis-medical-co/',
                    'https://www.aparat.com/abadismed',
                    'https://t.me/abadis_med',
                ],
            },
            {
                '@type': 'Article',
                'headline': title,
                'url': url,
                'mainEntityOfPage': url,
                'inLanguage': 'ar',
                'author': {'@id': f'{ORIGIN}/#organization'},
                'publisher': {'@id': f'{ORIGIN}/#organization'},
                'datePublished': date_iso,
                'description': desc,
                'image': image.split('?')[0],
            },
            {
                '@type': 'BreadcrumbList',
                'itemListElement': [
                    {'@type': 'ListItem', 'position': 1, 'name': 'الرئيسية', 'item': f'{ORIGIN}/arabic/'},
                    {'@type': 'ListItem', 'position': 2, 'name': 'المقالات', 'item': f'{ORIGIN}/arabic/articles/'},
                    {'@type': 'ListItem', 'position': 3, 'name': title, 'item': url},
                ],
            },
        ],
    }
    return json.dumps(graph, ensure_ascii=False, separators=(', ', ': '))


def hreflang_block(canonical: str, fa: str, en: str, ar: str) -> str:
    return (
        f'<link rel="canonical" href="{canonical}">'
        f'<link rel="alternate" hreflang="fa-IR" href="{fa}">'
        f'<link rel="alternate" hreflang="en" href="{en}">'
        f'<link rel="alternate" hreflang="ar" href="{ar}">'
        f'<link rel="alternate" hreflang="x-default" href="{fa}">'
    )


def write_page(spec: dict, body: str, read: str) -> None:
    shell = SHELL.read_text(encoding='utf-8')
    title = spec['title']
    desc = spec['desc']
    url = spec['url']
    image = spec['image']
    shell = re.sub(r'<title>.*?</title>', f'<title>{html.escape(title)} | خزانات طبي آباديس</title>', shell, count=1, flags=re.S)
    shell = re.sub(
        r'<meta name="description" content="[^"]*">',
        f'<meta name="description" content="{html.escape(desc, quote=True)}">',
        shell,
        count=1,
    )
    shell = re.sub(
        r'<link rel="canonical" href="[^"]*">(?:\s*<link rel="alternate"[^>]*>)*',
        hreflang_block(url, spec['fa_url'], spec['en_url'], url),
        shell,
        count=1,
    )
    for prop, value in (
        ('property="og:title"', title),
        ('property="og:description"', desc),
        ('property="og:image"', image),
        ('name="twitter:title"', title),
        ('name="twitter:description"', desc),
        ('name="twitter:image"', image),
    ):
        shell = re.sub(
            rf'({prop} content=")[^"]*',
            lambda m, value=value: m.group(1) + html.escape(value, quote=True),
            shell,
            count=1,
        )
    ld = f'<script type="application/ld+json" data-abadis-ld>{jsonld(title, desc, url, image, spec["date_iso"])}</script>'
    shell = re.sub(r'<script type="application/ld\+json" data-abadis-ld>.*?</script>', ld, shell, count=1, flags=re.S)
    shell = shell.replace(
        'href="../../کاتتر-ساکشن-یانکوئر-چیست-آشنایی-با-انواع-سایزها-و-کاربردها/"',
        f'href="../../{spec["fa_slug"]}/"',
    )
    shell = shell.replace(
        'href="../../en/suction-catheter-yankauer/"',
        f'href="../../en/{spec["en_slug"]}/"',
    )
    shell = shell.replace(
        'href="../../arabic/قسطرة-الشفط-اليانكاور/"',
        f'href="../../arabic/{spec["slug"]}/"',
    )
    main = (
        '<main id="main">\n'
        '<section class="page-hero"><div class="wrap">'
        f'<p class="crumbs"><a href="../../arabic/">الرئيسية</a> › <a href="../articles/">المقالات</a> › {html.escape(title)}</p>'
        f'<h1>{html.escape(title)}</h1>'
        f'<div class="meta"><span>مقالة</span><span>{spec["date_label"]}</span><span>مدة القراءة: {read}</span></div>'
        '</div></section>\n'
        '<section class="section"><div class="wrap">\n'
        '<article class="article prose post-v2">\n'
        + body.strip() + '\n</article>\n'
        + share(url, title, spec['date_label']) + '\n'
        '</div></section>\n</main>'
    )
    shell = re.sub(r'<main id="main">.*?</main>', lambda m: main, shell, count=1, flags=re.S)
    if 'noindex' in shell.lower():
        raise SystemExit('refusing to write a noindex article page')
    out = SITE / 'arabic' / spec['slug'] / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(shell, encoding='utf-8')


def card(spec: dict, read: str) -> str:
    title = spec['title']
    desc = spec['desc']
    excerpt = desc if len(desc) <= 180 else desc[:177].rstrip() + '…'
    img = '../../' + spec['card']
    return (
        f'<a class="post-card reveal" href="../{spec["slug"]}/" data-name="{html.escape(title, quote=True)}" '
        f'data-topic="infection_safety" data-year="1405" data-cats="{CATS}" data-ctype="educational" '
        f'data-rtime="deep" data-aud="clinical_staff" data-audiences="{AUDS}">'
        f'<div class="ph"><img src="{img}" width="1200" height="628" alt="{html.escape(title, quote=True)}" loading="lazy" decoding="async"></div>'
        f'<div class="body"><div class="card-meta"><span class="art-card-badge">مكافحة العدوى وسلامة المرضى</span>'
        f'<span class="art-ctype-badge art-ctype-badge--educational">تعليمي</span></div>'
        f'<div class="card-sub"><span class="art-card-time">{read}</span></div>'
        f'<span class="art-aud-tag" hidden>الكادر الطبي</span><h3>{html.escape(title)}</h3>'
        f'<p>{html.escape(excerpt)}</p><span class="go">قراءة المقال العلمي</span></div></a>'
    )


def _to_int(sample: str) -> int:
    trans = str.maketrans('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩', '01234567890123456789')
    return int(sample.translate(trans))


def _fmt_like(sample: str, n: int) -> str:
    if any(ch in sample for ch in '۰۱۲۳۴۵۶۷۸۹'):
        return str(n).translate(str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹'))
    if any(ch in sample for ch in '٠١٢٣٤٥٦٧٨٩'):
        return str(n).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))
    return str(n)


def _bump(page: str, pattern: str, step: int) -> str:
    pat = re.compile(pattern, re.S)

    def repl(m):
        return m.group(1) + _fmt_like(m.group(2), _to_int(m.group(2)) + step) + m.group(3)

    page, n = pat.subn(repl, page, count=1)
    if not n:
        raise SystemExit(f'count not bumped: {pattern}')
    return page


def patch_listing(cards_html: str, added: int) -> None:
    path = SITE / 'arabic' / 'articles' / 'index.html'
    page = path.read_text(encoding='utf-8')
    if 'انخفاض-ضغط-الشفط' in page and 'صيانة-وتطهير-جهاز-الشفط' in page:
        return
    needle = '<div class="post-grid" id="postGrid"'
    i = page.find(needle)
    if i < 0:
        raise SystemExit('post grid missing')
    # Keep the newer catheter card first; insert these older articles after it.
    start = page.find('<a class="post-card', i)
    end = page.find('</a>', start)
    if start < 0 or end < 0:
        raise SystemExit('catheter card missing')
    end += len('</a>')
    page = page[:end] + cards_html + page[end:]
    for attr, value in (
        ('data-news-topic', 'all'),
        ('data-news-topic', 'infection_safety'),
        ('data-news-topic', 'medical_equipment'),
        ('data-news-topic', 'abadis_products'),
        ('data-art-ctype', 'all'),
        ('data-art-ctype', 'educational'),
        ('data-art-aud', 'all'),
        ('data-art-aud', 'clinical_staff'),
        ('data-art-aud', 'infection_specialists'),
        ('data-art-aud', 'biomed_specialists'),
    ):
        page = _bump(page, rf'({attr}="{re.escape(value)}".*?<b>)([^<]+)(</b>)', added)
    page = _bump(page, r'(data-news-year="1405".*?<b>)([^<]+)(</b>)', added)
    page = _bump(page, r'(<li><b>)([^<]+)(</b><span>مقالة علمية</span>)', added)
    page = _bump(page, r'(data-news-count>)([^<]+)(</span>)', added)
    path.write_text(page, encoding='utf-8')


def patch_page_hreflang(path: Path, ar_url: str, ar_href: str, old_ar_href: str) -> None:
    text = path.read_text(encoding='utf-8')
    if f'hreflang="ar" href="{ar_url}"' in text or f'href="{ar_url}" hreflang="ar"' in text:
        link_done = True
    else:
        link_done = False
    if not link_done:
        # Self-closing alternate used by the pressure-drop pages.
        m = re.search(r'<link href="[^"]*" hreflang="x-default" rel="alternate"/>', text)
        if m:
            insert = f'<link href="{ar_url}" hreflang="ar" rel="alternate"/>'
            text = text[:m.start()] + insert + text[m.start():]
        else:
            m = re.search(r'<link rel="alternate" hreflang="x-default" href="[^"]*">', text)
            if not m:
                raise SystemExit(f'no x-default hreflang in {path}')
            insert = f'<link rel="alternate" hreflang="ar" href="{ar_url}">\n'
            text = text[:m.start()] + insert + text[m.start():]
    if old_ar_href not in text:
        if ar_href in text:
            path.write_text(text, encoding='utf-8')
            return
        raise SystemExit(f'lang-switch AR href missing in {path}: {old_ar_href}')
    count = text.count(old_ar_href)
    if count != 1:
        raise SystemExit(f'expected one lang-switch placeholder in {path}, found {count}')
    text = text.replace(old_ar_href, ar_href, 1)
    path.write_text(text, encoding='utf-8')


def alts(fa: str, en: str, ar: str) -> str:
    return (
        f'<xhtml:link rel="alternate" hreflang="fa-IR" href="{fa}"/>'
        f'<xhtml:link rel="alternate" hreflang="en" href="{en}"/>'
        f'<xhtml:link rel="alternate" hreflang="ar" href="{ar}"/>'
        f'<xhtml:link rel="alternate" hreflang="x-default" href="{fa}"/>'
    )


def url_block(loc: str, fa: str, en: str, ar: str) -> str:
    return f'  <url><loc>{loc}</loc>{alts(fa, en, ar)}</url>\n'


def patch_sitemap(spec: dict) -> None:
    path = SITE / 'sitemap.xml'
    text = path.read_text(encoding='utf-8')
    fa, en, ar = spec['fa_url'], spec['en_url'], spec['url']
    block = alts(fa, en, ar)
    # Add the Arabic alternate to an existing url element, preserving its other links.
    for loc in (fa, en):
        m = re.search(rf'<url><loc>{re.escape(loc)}</loc>(.*?)</url>', text)
        if not m:
            raise SystemExit(f'sitemap loc missing: {loc}')
        inner = m.group(1)
        if ar in inner:
            continue
        if 'hreflang="x-default"' in inner:
            inner = inner.replace(
                '<xhtml:link rel="alternate" hreflang="x-default"',
                f'<xhtml:link rel="alternate" hreflang="ar" href="{ar}"/><xhtml:link rel="alternate" hreflang="x-default"',
                1,
            )
        elif inner == '':
            inner = block
        else:
            inner = inner + f'<xhtml:link rel="alternate" hreflang="ar" href="{ar}"/>'
        text = text[:m.start()] + f'<url><loc>{loc}</loc>{inner}</url>' + text[m.end():]
    if f'<loc>{ar}</loc>' not in text:
        addition = url_block(ar, fa, en, ar)
        # Also give the FA and EN locs a full set when they were bare. The AR
        # entry always carries all four alternates, matching the catheter pages.
        text = text.replace('</urlset>', addition + '</urlset>')
    path.write_text(text, encoding='utf-8')


def patch_i18n(spec: dict) -> None:
    path = DATA / 'i18n-map.json'
    text = path.read_text(encoding='utf-8')
    ar_path = f'arabic/{spec["slug"]}/'
    key = spec['fa_slug'] + '/'
    if key in text:
        old = f'{json.dumps(key, ensure_ascii=False)}: {{\n    "fa": {json.dumps(key, ensure_ascii=False)},\n    "en": "en/{spec["en_slug"]}/",\n    "ar": null\n  }}'
        new = old.replace('"ar": null', '"ar": ' + json.dumps(ar_path, ensure_ascii=False))
        if old not in text:
            if ar_path in text:
                return
            raise SystemExit(f'i18n entry shape changed for {key}')
        path.write_text(text.replace(old, new, 1), encoding='utf-8')
        return
    entry = (
        ',\n  ' + json.dumps(key, ensure_ascii=False) + ': {\n'
        f'    "fa": {json.dumps(key, ensure_ascii=False)},\n'
        f'    "en": "en/{spec["en_slug"]}/",\n'
        f'    "ar": {json.dumps(ar_path, ensure_ascii=False)}\n'
        '  }\n}'
    )
    text = text.rstrip()
    if not text.endswith('}'):
        raise SystemExit('i18n-map shape')
    text = text[:text.rfind('}')].rstrip()
    path.write_text(text + entry, encoding='utf-8')


def verify(spec: dict) -> list[str]:
    page = SITE / 'arabic' / spec['slug'] / 'index.html'
    text = page.read_text(encoding='utf-8')
    problems = []
    base = page.parent
    for m in re.finditer(r'(?:href|src)="([^"]+)"', text):
        href = m.group(1).split('#', 1)[0].split('?', 1)[0]
        if not href or href.startswith(('http://', 'https://', 'mailto:', 'tel:')):
            continue
        target = (base / href).resolve()
        if href.endswith('/'):
            ok = (target / 'index.html').is_file()
        else:
            ok = target.is_file()
        if not ok:
            problems.append(f'{spec["slug"]} missing {href}')
    for needle in ('rel="canonical"', 'hreflang="ar"', 'hreflang="fa-IR"', 'hreflang="en"', '"@type": "Article"', 'property="og:title"'):
        if needle not in text:
            problems.append(f'{spec["slug"]} missing {needle}')
    if 'noindex' in text.lower():
        problems.append(f'{spec["slug"]} noindex')
    return problems


def main() -> None:
    articles = [
        {
            'slug': 'صيانة-وتطهير-جهاز-الشفط',
            'title': 'دليل شامل لصيانة جهاز الشفط في المستشفى وتطهيره: دور أكياس الشفط في إطالة عمر المعدات',
            'desc': 'تعرّف على مبادئ منظمة الصحة العالمية ومراكز مكافحة الأمراض للوقاية من العدوى، وتنظيف خزانات الشفط، ودور أكياس الشفط في حماية المعدات.',
            'body': DATA / 'suction_maintenance_ar.html',
            'date_label': '٩ ديسمبر ٢٠٢٦',
            'date_iso': '2026-12-09',
            'fa_slug': 'ضدعفونی-و-نگهداری-دستگاه-ساکشن-بیمارستانی-راهکارهای-افزایش-طول-عمر-دستگاه',
            'en_slug': 'suction-machine-maintenance-disinfection',
            'image': f'{ORIGIN}/assets/img/c/8404c673f07e-1200.webp?v=20261211',
            'card': 'assets/img/c/8404c673f07e-1200.webp',
            'fa_page': SITE / 'ضدعفونی-و-نگهداری-دستگاه-ساکشن-بیمارستانی-راهکارهای-افزایش-طول-عمر-دستگاه' / 'index.html',
            'en_page': SITE / 'en' / 'suction-machine-maintenance-disinfection' / 'index.html',
            'fa_old_ar': 'href="../arabic/articles/"',
            'en_old_ar': 'href="../../arabic/الاخبار/"',
        },
        {
            'slug': 'انخفاض-ضغط-الشفط',
            'title': 'انخفاض ضغط الشفط: أسباب ضعف الشفط، ودور الفلاتر، وسبل الوقاية',
            'desc': 'تعرّف على أسباب انخفاض ضغط الشفط، وأثر دخان الكي الكهربائي وانسداد فلتر الشفط، وخطوات عملية لاستكشاف الخلل والوقاية.',
            'body': DATA / 'suction_pressure_drop_ar.html',
            'date_label': '٣٠ نوفمبر ٢٠٢٦',
            'date_iso': '2026-11-30',
            'fa_slug': 'suction-pressure-drop-causes-solutions',
            'en_slug': 'suction-pressure-drop-causes-solutions',
            'image': f'{ORIGIN}/assets/img/articles/suction-pressure-drop-causes-solutions/abadis-hydrophobic-and-porous-suction-filters-electrocautery-smoke-control-en-1600.webp?v=20261211',
            'card': 'assets/img/articles/suction-pressure-drop-causes-solutions/abadis-hydrophobic-and-porous-suction-filters-electrocautery-smoke-control-en-1600.webp',
            'fa_page': SITE / 'suction-pressure-drop-causes-solutions' / 'index.html',
            'en_page': SITE / 'en' / 'suction-pressure-drop-causes-solutions' / 'index.html',
            'fa_old_ar': 'href="../arabic/articles/"',
            'en_old_ar': 'href="../../arabic/articles/"',
        },
    ]
    cards = []
    # Listing order after the catheter card: newer maintenance article, then pressure-drop.
    for spec in articles:
        body = spec['body'].read_text(encoding='utf-8')
        mins = read_mins(body)
        read = f'{ar_num(mins)} دقائق'
        spec['url'] = f'{ORIGIN}/arabic/{enc(spec["slug"])}/'
        spec['fa_url'] = f'{ORIGIN}/{enc(spec["fa_slug"])}/'
        spec['en_url'] = f'{ORIGIN}/en/{spec["en_slug"]}/'
        spec['read'] = read
        write_page(spec, body, read)
        cards.append(card(spec, read))
        patch_page_hreflang(
            spec['fa_page'],
            spec['url'],
            f'href="../arabic/{spec["slug"]}/"',
            spec['fa_old_ar'],
        )
        patch_page_hreflang(
            spec['en_page'],
            spec['url'],
            f'href="../../arabic/{spec["slug"]}/"',
            spec['en_old_ar'],
        )
        patch_sitemap(spec)
        patch_i18n(spec)
        print(spec['slug'], read, spec['url'])
    patch_listing(''.join(cards), len(articles))
    problems = []
    for spec in articles:
        problems.extend(verify(spec))
    # Catheter listing still linked, and both new cards present.
    listing = (SITE / 'arabic' / 'articles' / 'index.html').read_text(encoding='utf-8')
    for slug in ('قسطرة-الشفط-اليانكاور', 'صيانة-وتطهير-جهاز-الشفط', 'انخفاض-ضغط-الشفط'):
        if f'href="../{slug}/"' not in listing:
            problems.append(f'listing missing {slug}')
    if problems:
        print('PROBLEMS')
        for line in problems:
            print(line)
        raise SystemExit(1)
    print('ok')


if __name__ == '__main__':
    main()
