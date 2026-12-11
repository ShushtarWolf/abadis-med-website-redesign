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
