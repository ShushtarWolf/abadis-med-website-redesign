"""Keep the approved dial calculator on the EN and AR calculator pages.

The 9 Dec rebuild put the old cost-currency form back on
/en/calculator/, /en/reservoir-calculator/ and /arabic/الحوسبة/.
A rebuild translates the live FA dial (site/محاسبه-گر/) into the
EN/AR wording from f74c11d4e and writes that main in place, so the
page head (canonical, hreflang, JSON-LD) stays put.
"""
import html as htmllib
import re
from pathlib import Path

from parity_apply import _dial_from_fa

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
DIAL_V = '20261211a'

# Dec 6 titles and descriptions (f74c11d4e). The currency-form rebuild
# rewrote them; a later rebuild must put these back and leave every
# other head tag alone.
META = {
    'en/calculator/index.html': (
        'en',
        'Savings calculator — Abadis Medical Reservoirs',
        'Estimate the water, washing and disinfection cost, and staff time a facility saves with Abadis disposable suction bags.',
    ),
    'en/reservoir-calculator/index.html': (
        'en',
        'Reservoir calculator — Abadis Medical Reservoirs',
        'Estimate the water, washing and disinfection cost, and staff time a facility saves with Abadis disposable suction bags.',
    ),
    'arabic/الحوسبة/index.html': (
        'ar',
        'حاسبة التوفير — خزانات طبي آباديس',
        'قدّروا توفير الماء وتكلفة الغسيل والتعقيم ووقت الكادر عند استخدام أكياس الشفط آباديس ذات الاستخدام الواحد.',
    ),
}


def dial_main(lang):
    """FA dial markup with EN or AR text. Drops the FA contact-link target that f74 did not have."""
    main = _dial_from_fa(lang)
    main = main.replace(' target="_blank" rel="noopener"', '')
    return main


def _set_meta(html, title, desc):
    t = htmllib.escape(title, quote=True)
    d = htmllib.escape(desc, quote=True)
    html = re.sub(r'<title>.*?</title>', f'<title>{htmllib.escape(title)}</title>', html, count=1, flags=re.S)
    html = re.sub(r'(<meta name="description" content=")[^"]*"', rf'\1{d}"', html, count=1)
    html = re.sub(r'(<meta property="og:title" content=")[^"]*"', rf'\1{t}"', html, count=1)
    html = re.sub(r'(<meta property="og:description" content=")[^"]*"', rf'\1{d}"', html, count=1)
    html = re.sub(r'(<meta name="twitter:title" content=")[^"]*"', rf'\1{t}"', html, count=1)
    html = re.sub(r'(<meta name="twitter:description" content=")[^"]*"', rf'\1{d}"', html, count=1)
    return html


def _assets(html):
    html = re.sub(r'\s*<script src="[^"]*calc-i18n\.js"[^>]*>\s*</script>', '', html)
    css = f'<link rel="stylesheet" href="../../assets/dial/dial.css?v={DIAL_V}">'
    if 'assets/dial/dial.css' not in html:
        html = html.replace('</head>', css + '\n</head>', 1)
    else:
        html = re.sub(
            r'href="(\.\./)+assets/dial/dial\.css(?:\?[^"]*)?"',
            f'href="../../assets/dial/dial.css?v={DIAL_V}"',
            html,
            count=1,
        )
    html = re.sub(r'\s*<script src="[^"]*assets/dial/abadis-common\.js[^"]*"[^>]*></script>', '', html)
    html = re.sub(r'\s*<script src="[^"]*assets/dial/dial-practical\.js[^"]*"[^>]*></script>', '', html)
    js = (
        f'<script src="../../assets/dial/abadis-common.js?v={DIAL_V}"></script>\n'
        f'<script src="../../assets/dial/dial-practical.js?v={DIAL_V}" defer></script>\n'
    )
    html = html.replace('</body>', js + '</body>', 1)
    return html


def ensure_dial_cache():
    """nginx caches /assets/dial/*.js for a year. Every reference needs ?v=."""
    n = 0
    for path in SITE.rglob('*.html'):
        html = path.read_text(encoding='utf-8')
        new = re.sub(
            r'(src="[^"]*assets/dial/(?:abadis-common|dial-practical)\.js)(?:\?[^"]*)?(")',
            rf'\1?v={DIAL_V}\2',
            html,
        )
        if new != html:
            path.write_text(new, encoding='utf-8')
            n += 1
    print(f'dial_i18n: cache-bust on {n} page(s)')
    return n


def ensure_dial_calculators():
    """Put the dial back on the three language pages. Idempotent."""
    n = 0
    for rel, (lang, title, desc) in META.items():
        path = SITE / rel
        if not path.is_file():
            print('dial_i18n: missing', rel)
            continue
        html = path.read_text(encoding='utf-8')
        main = dial_main(lang)
        html, c = re.subn(r'<main\b[^>]*>.*?</main>', lambda m: main, html, count=1, flags=re.S)
        if c != 1:
            raise SystemExit(f'dial_i18n: main replace failed for {rel}')
        html = _set_meta(html, title, desc)
        html = _assets(html)
        path.write_text(html, encoding='utf-8')
        n += 1
    print(f'dial_i18n: {n} calculator page(s)')
    return n


FROZEN_LD = {
    "site/en/calculator/index.html": "<script type=\"application/ld+json\" data-abadis-ld>{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Organization\", \"@id\": \"https://abadis-med.com/#organization\", \"name\": \"Abadis Medical Reservoirs\", \"alternateName\": \"Abadis Med\", \"url\": \"https://abadis-med.com/en/\", \"logo\": \"https://abadis-med.com/assets/img/abadis-logo-teal.png\", \"description\": \"Knowledge-based manufacturer of disposable suction liner bags and infection-control supplies\", \"telephone\": \"+982192001017\", \"sameAs\": [\"https://www.instagram.com/abadis.med/\", \"https://www.linkedin.com/company/abadis-medical-co/\", \"https://www.aparat.com/abadismed\", \"https://t.me/abadis_med\"]}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://abadis-med.com/en/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Abadis Medical Reservoirs\", \"item\": \"https://abadis-med.com/en/calculator/\"}]}]}</script>\n",
    "site/en/reservoir-calculator/index.html": "<script type=\"application/ld+json\" data-abadis-ld>{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Organization\", \"@id\": \"https://abadis-med.com/#organization\", \"name\": \"Abadis Medical Reservoirs\", \"alternateName\": \"Abadis Med\", \"url\": \"https://abadis-med.com/en/\", \"logo\": \"https://abadis-med.com/assets/img/abadis-logo-teal.png\", \"description\": \"Knowledge-based manufacturer of disposable suction liner bags and infection-control supplies\", \"telephone\": \"+982192001017\", \"sameAs\": [\"https://www.instagram.com/abadis.med/\", \"https://www.linkedin.com/company/abadis-medical-co/\", \"https://www.aparat.com/abadismed\", \"https://t.me/abadis_med\"]}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://abadis-med.com/en/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Abadis Medical Reservoirs\", \"item\": \"https://abadis-med.com/en/reservoir-calculator/\"}]}]}</script>\n",
    "site/arabic/الحوسبة/index.html": "<script type=\"application/ld+json\" data-abadis-ld>{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Organization\", \"@id\": \"https://abadis-med.com/#organization\", \"name\": \"خزانات طبي آباديس\", \"alternateName\": \"Abadis Med\", \"url\": \"https://abadis-med.com/arabic/\", \"logo\": \"https://abadis-med.com/assets/img/abadis-logo-teal.png\", \"description\": \"شركة قائمة على المعرفة لتصنيع أكياس الشفط أحادية الاستخدام ومستلزمات مكافحة العدوى\", \"telephone\": \"+982192001017\", \"sameAs\": [\"https://www.instagram.com/abadis.med/\", \"https://www.linkedin.com/company/abadis-medical-co/\", \"https://www.aparat.com/abadismed\", \"https://t.me/abadis_med\"]}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"الرئيسية\", \"item\": \"https://abadis-med.com/arabic/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"خزانات طبي آباديس\", \"item\": \"https://abadis-med.com/arabic/الحوسبة/\"}]}]}</script>\n",
    "site/افت-فشار-دستگاه-ساکشن-دلایل-کاهش-قدرت-مکش-و-راهکارهای-رفع-آن-با-انتخاب-فیلتر-مناسب/index.html": "<script type=\"application/ld+json\" data-abadis-ld>{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Organization\", \"@id\": \"https://abadis-med.com/#organization\", \"name\": \"مخازن طبی آبادیس\", \"alternateName\": \"Abadis Med\", \"url\": \"https://abadis-med.com/\", \"logo\": \"https://abadis-med.com/assets/img/abadis-logo-teal.png\", \"description\": \"شرکت دانش‌بنیان تولیدکننده کیسه ساکشن یکبارمصرف و ملزومات کنترل عفونت\", \"telephone\": \"+982192001017\", \"sameAs\": [\"https://www.instagram.com/abadis.med/\", \"https://www.linkedin.com/company/abadis-medical-co/\", \"https://www.aparat.com/abadismed\", \"https://t.me/abadis_med\"]}, {\"@type\": \"Article\", \"headline\": \"افت فشار دستگاه ساکشن؛ دلایل کاهش قدرت مکش و راهکارهای رفع آن با انتخاب فیلتر مناسب\", \"url\": \"https://abadis-med.com/افت-فشار-دستگاه-ساکشن-دلایل-کاهش-قدرت-مکش-و-راهکارهای-رفع-آن-با-انتخاب-فیلتر-مناسب/\", \"mainEntityOfPage\": \"https://abadis-med.com/افت-فشار-دستگاه-ساکشن-دلایل-کاهش-قدرت-مکش-و-راهکارهای-رفع-آن-با-انتخاب-فیلتر-مناسب/\", \"inLanguage\": \"fa\", \"author\": {\"@id\": \"https://abadis-med.com/#organization\"}, \"publisher\": {\"@id\": \"https://abadis-med.com/#organization\"}, \"image\": \"https://abadis-med.com/assets/img/articles/suction-pressure-drop-causes-solutions/abadis-hydrophobic-and-porous-suction-filters-electrocautery-smoke-control-fa-1600.webp\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"خانه\", \"item\": \"https://abadis-med.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"مقالات\", \"item\": \"https://abadis-med.com/مقالات/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"افت فشار دستگاه ساکشن؛ دلایل کاهش قدرت مکش و راهکارهای رفع آن با انتخاب فیلتر مناسب\", \"item\": \"https://abadis-med.com/افت-فشار-دستگاه-ساکشن-دلایل-کاهش-قدرت-مکش-و-راهکارهای-رفع-آن-با-انتخاب-فیلتر-مناسب/\"}]}]}</script>\n",
    "site/en/who-guidelines-for-surgical-suction-infection-control-safety-and-best-practices/index.html": "<script type=\"application/ld+json\" data-abadis-ld>{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Organization\", \"@id\": \"https://abadis-med.com/#organization\", \"name\": \"Abadis Medical Reservoirs\", \"alternateName\": \"Abadis Med\", \"url\": \"https://abadis-med.com/en/\", \"logo\": \"https://abadis-med.com/assets/img/abadis-logo-teal.png\", \"description\": \"Knowledge-based manufacturer of disposable suction liner bags and infection-control supplies\", \"telephone\": \"+982192001017\", \"sameAs\": [\"https://www.instagram.com/abadis.med/\", \"https://www.linkedin.com/company/abadis-medical-co/\", \"https://www.aparat.com/abadismed\", \"https://t.me/abadis_med\"]}, {\"@type\": \"Article\", \"headline\": \"WHO Guidelines for Surgical Suction: Infection Control, Safety, and Best Practices\", \"url\": \"https://abadis-med.com/en/who-guidelines-for-surgical-suction-infection-control-safety-and-best-practices/\", \"mainEntityOfPage\": \"https://abadis-med.com/en/who-guidelines-for-surgical-suction-infection-control-safety-and-best-practices/\", \"inLanguage\": \"en\", \"author\": {\"@id\": \"https://abadis-med.com/#organization\"}, \"publisher\": {\"@id\": \"https://abadis-med.com/#organization\"}, \"description\": \"Surgical suction is an essential component of modern operating rooms, intensive care units, emergency departments, and other healthcare environments. It helps healthcare…\", \"image\": \"https://abadis-med.com/assets/img/articles/who-guidelines-for-surgical-suction-infection-control-safety-and-best-practices/nurse-preparing-disposable-suction-liner-beside-graduated-canister-operating-room-1600.webp\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://abadis-med.com/en/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Articles\", \"item\": \"https://abadis-med.com/en/blog/\"}]}]}</script>\n",
    "site/en/the-complete-guide-to-disposable-medical-suction-systems/index.html": "<script type=\"application/ld+json\" data-abadis-ld>{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Organization\", \"@id\": \"https://abadis-med.com/#organization\", \"name\": \"Abadis Medical Reservoirs\", \"alternateName\": \"Abadis Med\", \"url\": \"https://abadis-med.com/en/\", \"logo\": \"https://abadis-med.com/assets/img/abadis-logo-teal.png\", \"description\": \"Knowledge-based manufacturer of disposable suction liner bags and infection-control supplies\", \"telephone\": \"+982192001017\", \"sameAs\": [\"https://www.instagram.com/abadis.med/\", \"https://www.linkedin.com/company/abadis-medical-co/\", \"https://www.aparat.com/abadismed\", \"https://t.me/abadis_med\"]}, {\"@type\": \"Article\", \"headline\": \"The Complete Guide to Disposable Medical Suction Systems\", \"url\": \"https://abadis-med.com/en/the-complete-guide-to-disposable-medical-suction-systems/\", \"mainEntityOfPage\": \"https://abadis-med.com/en/the-complete-guide-to-disposable-medical-suction-systems/\", \"inLanguage\": \"en\", \"author\": {\"@id\": \"https://abadis-med.com/#organization\"}, \"publisher\": {\"@id\": \"https://abadis-med.com/#organization\"}, \"description\": \"The management of blood, secretions, and other fluids in healthcare environments plays an important role in patient safety, medical equipment performance, and reducing healthcare…\", \"image\": \"https://abadis-med.com/assets/img/articles/the-complete-guide-to-disposable-medical-suction-systems/wall-mounted-surgical-suction-canister-system-operating-room-1600.webp\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://abadis-med.com/en/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Articles\", \"item\": \"https://abadis-med.com/en/blog/\"}]}]}</script>\n",
    "site/en/suction-pressure-drop-causes-solutions/index.html": "<script type=\"application/ld+json\" data-abadis-ld>{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Organization\", \"@id\": \"https://abadis-med.com/#organization\", \"name\": \"Abadis Medical Reservoirs\", \"alternateName\": \"Abadis Med\", \"url\": \"https://abadis-med.com/en/\", \"logo\": \"https://abadis-med.com/assets/img/abadis-logo-teal.png\", \"description\": \"Knowledge-based manufacturer of disposable suction liner bags and infection-control supplies\", \"telephone\": \"+982192001017\", \"sameAs\": [\"https://www.instagram.com/abadis.med/\", \"https://www.linkedin.com/company/abadis-medical-co/\", \"https://www.aparat.com/abadismed\", \"https://t.me/abadis_med\"]}, {\"@type\": \"Article\", \"headline\": \"Suction Pressure Drop: Causes, Troubleshooting, and the Role of Proper Filter Selection\", \"url\": \"https://abadis-med.com/en/suction-pressure-drop-causes-solutions/\", \"mainEntityOfPage\": \"https://abadis-med.com/en/suction-pressure-drop-causes-solutions/\", \"inLanguage\": \"en\", \"author\": {\"@id\": \"https://abadis-med.com/#organization\"}, \"publisher\": {\"@id\": \"https://abadis-med.com/#organization\"}, \"image\": \"https://abadis-med.com/assets/img/articles/suction-pressure-drop-causes-solutions/abadis-hydrophobic-and-porous-suction-filters-electrocautery-smoke-control-en-1600.webp\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://abadis-med.com/en/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Articles\", \"item\": \"https://abadis-med.com/en/blog/\"}]}]}</script>\n",

}

def restore_frozen_jsonld():
    """A full rebuild regenerates JSON-LD and drops breadcrumbs the dial pages do not mark up.
    Put the committed blocks back so canonical SEO on these pages does not drift.
    """
    n = 0
    for rel, block in FROZEN_LD.items():
        rel_site = rel[5:] if rel.startswith('site/') else rel
        path = SITE / rel_site
        if not path.is_file():
            continue
        html = path.read_text(encoding='utf-8')
        html2 = re.sub(
            r'<script type="application/ld\+json" data-abadis-ld>.*?</script>\n?',
            '',
            html,
            count=1,
            flags=re.S,
        )
        needle = '<link rel="stylesheet" href="../../assets/dial/dial.css'
        if needle in html2:
            html2 = html2.replace(needle, block + needle, 1)
        else:
            html2 = html2.replace('</head>', block + '</head>', 1)
        if html2 != html:
            path.write_text(html2, encoding='utf-8')
            n += 1
    print(f'dial_i18n: restored JSON-LD on {n} page(s)')
    return n
