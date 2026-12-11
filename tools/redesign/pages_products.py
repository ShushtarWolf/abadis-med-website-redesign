"""Products hub + six product family pages (suction bag page is hand-built and kept)."""
import re
from lib import PAGES, esc, strip_tags, best_img, rewrite_html
from layout import page, page_hero, section_mark
from render import table, gallery_link, secs

FAMILIES = [  # slug, live path, title, hub image, local fallback image
    ('suction-bag', '/محصولات/کیسه-ساکشن/', 'کیسه ساکشن یکبار مصرف', 'https://abadis-med.com/wp-content/uploads/2022/12/کیسه-ساکشن.jpg', 'assets/img/p/p2-main.webp'),
    ('canister', '/محصولات/مخزن/', 'مخزن ساکشن', 'https://abadis-med.com/wp-content/uploads/2022/12/AMR_4901.jpg', 'assets/img/p/p3-g1-t.webp'),
    ('stand', '/محصولات/پایه/', 'پایه و نگهدارنده‌ها', 'https://abadis-med.com/wp-content/uploads/2022/12/پایه-ترولی.jpg', 'assets/img/p/p1-g3-t.webp'),
    ('connectors', '/محصولات/اتصالات/', 'اتصالات', 'https://abadis-med.com/wp-content/uploads/2022/12/اتصالات-845x684-1.jpg', 'assets/img/p/p2-g3-t.webp'),
    ('filters', '/محصولات/فیلترها/', 'فیلترها', 'https://abadis-med.com/wp-content/uploads/2022/12/فیلتر1-2-845x684-1.jpg', 'assets/img/filters/anti-1-t.webp'),
    ('suction-tube', '/محصولات/ساکشن-تیوب/', 'ساکشن تیوب', 'https://abadis-med.com/wp-content/uploads/2023/02/7e83722522e8aeb7512b7075311316b7__m8ULku2SAG__1-1-300x300.jpg', None),
    ('oral', None, 'بهداشت دهان', 'https://abadis-med.com/wp-content/uploads/2022/12/19-1024x880.jpg', None),
    ('other', '/محصولات/سایر-محصولات/', 'سایر محصولات',
     'https://abadis-med.com/wp-content/uploads/2022/12/26.jpg', None),
]
# Fallback photos when the item's own image was never archived by the Wayback Machine.
# Only images that verifiably show that exact product are used (family hub photo / phase-1 asset).
FALLBACK = {
    'msk': ['https://abadis-med.com/wp-content/uploads/2022/12/AMR_4901.jpg'],
    # d981ab7fae6e* / abcd068284d9* are PDF/catalog compositions; use the wall-mounted product shot.
    'sdv': ['local:assets/img/c/78d3e84b2bc2-1400.webp'],
    'paye': ['https://abadis-med.com/wp-content/uploads/2022/12/پایه-ترولی.jpg'],
    'negahdarande': ['https://abadis-med.com/wp-content/uploads/2022/12/نگهدارنده-لوله-تراشه-1030x1030-1.jpg'],
    'anti': ['local:assets/img/filters/anti-1.webp', 'local:assets/img/filters/anti-2.webp'],
    'ght': ['local:assets/img/filters/stop-1.webp', 'local:assets/img/filters/stop-2.webp'],
    'mot': ['local:assets/img/filters/porous-1.webp'],
    # Clean product photo of the fat-collection canister (stainless stand, 2 L ABADIS canister).
    'lipo': ['local:assets/img/canister/fat-injection.webp'],
    # WP upload 19.jpg hashes to placeholder a75210; catalog WebP is 1f7f84a09df2.
    'mesvak': ['local:assets/img/c/1f7f84a09df2-1600.webp'],
}
LOCAL_DIMS = {}
def local_link(p, path, gid, alt, cls='', zoom='نمایش بزرگ‌تر'):
    from PIL import Image
    from lib import SITE
    w, h = Image.open(SITE / path).size
    t = path.replace('.webp', '-t.webp')
    tw, th = Image.open(SITE / t).size if (SITE / t).exists() else (w, h)
    if not (SITE / t).exists(): t = path
    return (f'<a href="{p}{path}" data-gallery="{gid}" data-w="{w}" data-h="{h}" aria-label="{esc(zoom)}: {esc(alt)}">'
            f'<img src="{p}{t}" width="{tw}" height="{th}" loading="lazy" decoding="async" alt="{esc(alt)}"></a>')
SUCTION_BAG_ITEMS = ['کیسه ساکشن ۱ لیتری', 'کیسه ساکشن ۲ لیتری', 'کیسه ساکشن ۳ لیتری']

def pick(b):
    h = b.get('href') or ''
    if h.startswith('http') and re.search(r'\.(jpe?g|png|webp)$', h) and best_img(h): return h
    return b['src']

def norm(s): return re.sub(r'[\s\u200c\u200b():]+', '', strip_tags(s))

def any_img(url):
    if not url: return None
    for w in (640, 900, 480, 1000, 1400, 1600):
        r = best_img(url, w)
        if r: return r
    return None

def _overlaps(a, b):
    na, nb = norm(a), norm(b)
    return bool(na and nb and (na in nb or nb in na))

_LABEL = re.compile(
    r'^(کاربردها|مزایا|موارد مصرف|موارد استفاده|ویژگی‌ها|ویژگی ها|ویژگی های محصول|سایز|بسته‌بندی|بسته بندی|'
    r'جنس|اجزاء|اجزای محصول|مکان استفاده محصول|حجم ساکشن|نوع جنس|کاربرد|ظرفیت|مشخصات محصول|ابعاد محصول)$')

def _demote(html):
    """Product title is the h2. Inner headings, including label lines, sit under it."""
    for src, dst in (('h4', 'h5'), ('h3', 'h4'), ('h2', 'h3'), ('h1', 'h3')):
        html = re.sub(fr'<{src}(\b[^>]*)>', f'<{dst}\\1>', html, flags=re.I)
        html = re.sub(fr'</{src}>', f'</{dst}>', html, flags=re.I)
    def repl(m):
        inner = m.group(1)
        parts = re.split(r'<br\s*/?>', inner, maxsplit=1, flags=re.I)
        text = strip_tags(parts[0]).strip()
        core = re.sub(r'\s+', ' ', text).rstrip(':：').strip()
        if not core or len(text) > 80:
            return m.group(0)
        if not (_LABEL.match(core) or ((text.endswith(':') or text.endswith('：')) and len(core) < 48)):
            return m.group(0)
        rest = f'<p>{parts[1].strip()}</p>' if len(parts) > 1 and strip_tags(parts[1]).strip() else ''
        return f'<h3>{esc(core)}</h3>{rest}'
    return re.sub(r'<p>(.*?)</p>', repl, html, flags=re.S)

def family(path):
    bl = PAGES[path]['blocks']
    h1 = next((b['text'] for b in bl if b['t'] == 'h' and b.get('lvl') == 1), PAGES[path]['title'].split('»')[0].strip())
    anchors = [(b['text'], b['href'][1:]) for b in bl if b['t'] == 'h' and (b.get('href') or '').startswith('#')]
    items = []
    for sid, bs in secs(bl):
        if not any(b['t'] == 'html' for b in bs) or not any(b['t'] in ('img', 'table') for b in bs): continue
        items.append(bs)
    out = []
    for i, bs in enumerate(items):
        title, aid = anchors[i] if i < len(anchors) else (None, f'item{i+1}')
        htmls = [b['html'] for b in bs if b['t'] == 'html' and b.get('html')]
        body = '\n'.join(htmls).lstrip()
        m = re.match(r'(?:<p>\s*)?<strong>(.*?)</strong>\s*(?:</p>)?', body, re.S)
        if m:
            lead = strip_tags(m.group(1)).strip()
            if title is None: title = lead
            if _overlaps(lead, title or ''):
                body = body[m.end():].lstrip()
        m2 = re.match(r'([^<]+)', body)
        if m2 and title and _overlaps(m2.group(1).strip(), title):
            body = body[m2.end():].lstrip()
        out.append({'id': aid, 'title': title or '', 'html': body,
                    'imgs': [(pick(b), b.get('alt', '')) for b in bs if b['t'] == 'img'],
                    'tables': [b['rows'] for b in bs if b['t'] == 'table']})
    return h1, out

ZOOM = {'fa': 'نمایش بزرگ‌تر', 'en': 'Larger view', 'ar': 'عرض أكبر'}
MISSING = {
    'fa': 'تصویر این محصول در نسخهٔ آرشیوشدهٔ سایت موجود نبود',
    'en': 'No separate photo of this product is in the archived site',
    'ar': 'لا توجد صورة مستقلة لهذا المنتج في أرشيف الموقع',
}

def product_block(p, it, lang='fa'):
    gid = it['id']
    zoom = ZOOM.get(lang, ZOOM['fa'])
    links = []
    if not it.get('force_missing'):
        links = []
        for u_, a in it['imgs']:
            alt = a or it['title']
            if u_.startswith('local:'):
                links.append(local_link(p, u_[6:], gid, alt, zoom=zoom))
            else:
                l = gallery_link(p, u_, gid, alt, 900, 1600, zoom=zoom)
                if l:
                    links.append(l)
        if not links:
            for src in FALLBACK.get(gid, []):
                if src.startswith('local:'): links.append(local_link(p, src[6:], gid, it['title'], zoom=zoom))
                else:
                    l = gallery_link(p, src, gid, it['title'], 900, 1600, zoom=zoom)
                    if l: links.append(l)
    if links:
        main = links[0].replace('<a ', '<a class="gal-main" ', 1)
        thumbs = ''.join(links[1:])
        media = f'<div class="size-media">{main}{f"<div class=gal-thumbs>{thumbs}</div>" if thumbs else ""}</div>'
    else:
        miss = esc(MISSING.get(lang, MISSING['fa']))
        media = (f'<div class="size-media"><div class="gal-main gal-missing">'
                 f'<img src="{p}assets/img/abadis-logo-teal.png" width="658" height="309" alt="{miss}">'
                 f'<span>{miss}</span></div></div>')
    tables = ''.join(table(t) for t in it['tables'])
    body = rewrite_html(it['html'], p) if lang == 'fa' else it['html']
    if lang == 'fa':
        body = _demote(body)
    import solutions_arch as S
    return f'''    <article class="ptab size-block" id="{esc(it["id"])}">
      <h2>{esc(it["title"])}{S.badge(lang, S.status_for(it["id"]))}</h2>
      <div class="size-grid">
        {media}
        <div class="size-info prose">{body}</div>
      </div>
      {tables}
    </article>'''

def related(p, here):
    cards = []
    for slug, path, title, im, fb in FAMILIES:
        if slug == here or slug == 'other': continue
        r = best_img(im, 480) if im else None
        src = (p + r['src']) if r else (p + fb if fb else None)
        ph = f'<div class="ph"><img src="{src}" alt="" loading="lazy" decoding="async"></div>' if src else '<div class="ph txt">آبادیس</div>'
        folder = 'oral-hygiene' if slug == 'oral' else slug
        cards.append(f'<a class="mini-card" href="../{folder}/">{ph}<strong>{esc(title)}</strong></a>')
    return f'''  <section class="section section--alt" id="more"><div class="wrap">
    <h2 class="reveal" style="margin-bottom:20px">سایر محصولات آبادیس</h2>
    <div class="mini-grid">{''.join(cards)}</div>
  </div></section>'''

INQUIRY = '''  <section class="section" id="inquiry"><div class="wrap">
    <div class="cta-band reveal">
      <h2>آماده سفارش برای مرکز درمانی شما</h2>
      <p>برای لیست قیمت، نمونه و هماهنگی نصب با تیم فروش مخازن طبی آبادیس در تماس باشید.</p>
      <div class="cta-actions"><a class="btn btn-light" href="tel:+982192001017">تماس با فروش</a><a class="btn btn-ghost" href="https://wa.me/989100145809" target="_blank" rel="noopener">درخواست نمونه در واتس‌اپ</a><a class="btn btn-ghost" href="../../export/#quote">درخواست قیمت / همکاری صادراتی</a></div>
    </div>
  </div></section>'''

CAT_ALL = ('https://abadis-media.storage.iran.liara.site/wp-content/uploads/2024/12/%DA%A9%D8%A7%D8%AA%D8%A7%D9%84%D9%88%DA%AF-%D8%AC%D8%A7%D9%85%D8%B9-%D8%A2%D8%A8%D8%A7%D8%AF%DB%8C%D8%B3.pdf', 'کاتالوگ جامع آبادیس (PDF)')
DOCS = {  # real files linked from the live download centre
    'filters': [('https://abadis-media.storage.iran.liara.site/wp-content/uploads/2022/12/Filter-catalog-Fa.pdf', 'کاتالوگ فیلترها (PDF)'), CAT_ALL],
    'suction-tube': [('https://abadis-media.storage.iran.liara.site/wp-content/uploads/2026/01/%DA%A9%D8%A7%D8%AA%D8%A7%D9%84%D9%88%DA%AF-%D8%B3%D8%A7%DA%A9%D8%B4%D9%86-%D8%AA%DB%8C%D9%88%D8%A8-1.pdf', 'کاتالوگ ساکشن تیوب (PDF)'), CAT_ALL],
    'stand': [('https://abadis-media.storage.iran.liara.site/wp-content/uploads/2024/02/%D8%B1%D8%A7%D9%87%D9%86%D9%85%D8%A7%DB%8C-%D9%86%D8%B5%D8%A8-%D9%85%D8%AE%D8%A7%D8%B2%D9%86-%D8%A8%D8%B1-%D8%B1%D9%88%DB%8C-%D9%BE%D8%A7%DB%8C%D9%87-%D8%AA%D8%B1%D9%88%D9%84%DB%8C.pdf', 'راهنمای نصب روی پایه ترولی (PDF)'),
              ('https://abadis-media.storage.iran.liara.site/wp-content/uploads/2024/02/%D8%B1%D8%A7%D9%87%D9%86%D9%85%D8%A7%DB%8C-%D9%86%D8%B5%D8%A8-%D9%85%D8%AE%D8%A7%D8%B2%D9%86-%D8%A8%D8%B1-%D8%B1%D9%88%DB%8C-%D9%BE%D8%A7%DB%8C%D9%87-%D9%BE%D8%B1%D8%AA%D8%A7%D8%A8%D9%84.pdf', 'راهنمای نصب روی پایه پرتابل (PDF)'),
              ('https://abadis-media.storage.iran.liara.site/wp-content/uploads/2024/02/%D8%B1%D8%A7%D9%87%D9%86%D9%85%D8%A7%DB%8C-%D9%86%D8%B5%D8%A8-%D9%85%D8%AE%D8%A7%D8%B2%D9%86-%D8%A8%D8%B1-%D8%B1%D9%88%DB%8C-%DA%A9%D9%86%D8%B3%D9%88%D9%84.pdf', 'راهنمای نصب روی کنسول (PDF)'), CAT_ALL],
    'canister': [CAT_ALL], 'connectors': [CAT_ALL],
    'oral': [('https://abadis-media.storage.iran.liara.site/wp-content/uploads/2022/12/endotracheal-tube-holder-catalog-Fa.pdf', 'کاتالوگ نگهدارنده لوله تراشه (PDF)'), CAT_ALL],
    'other': [CAT_ALL],
}
def doc_bar(slug, lang='fa'):
    docs = DOCS.get(slug) or []
    if not docs: return ''
    from product_copy import DOC_LABELS
    labels = DOC_LABELS.get(lang, {})
    links = ''.join(
        f'<a href="{esc(h)}" target="_blank" rel="noopener" data-track="catalogue_download">{esc(labels.get(t, t))}</a>'
        for h, t in docs)
    return f'''  <section class="section" id="docs" style="padding-top:0"><div class="wrap"><div class="doc-links">{links}</div></div></section>\n'''

# Products hub. The two category labels are Hamid's (Oct 2026).
# "By product" is the live hub families (data/pages.json "/محصولات/"), same titles and order.
# "By solution" lists systems those family pages already name (stand, canister, other).
# Boss notes and PHASE-1 do not define a second taxonomy; they list these families only.
HUB_UI = {
    'fa': dict(
        nav='دسته‌بندی محصولات', by_product='بر مبنای محصولات', by_solution='بر اساس راهکار',
        view='مشاهده ←',         h1='محصولات و راهکارهای آبادیس', title='محصولات و راهکارهای آبادیس',
        desc='از محصولات تخصصی ساکشن تا راهکارهای نوآورانه برای مراقبت ایمن‌تر و کارآمدتر',
        lead='از محصولات تخصصی ساکشن تا راهکارهای نوآورانه برای مراقبت ایمن‌تر و کارآمدتر',
        crumb='محصولات', alt_suffix=' آبادیس',
        docs=[('../downloads/', 'مرکز دانلود کاتالوگ‌ها'), ('../install-guide/', 'راهنمای نصب'), ('../calculator/', 'محاسبه‌گر صرفه‌جویی')],
        rel='products/index.html', prefix='../', fa_path='products/', canonical='products/',
    ),
    'en': dict(
        nav='Product categories', by_product='By product', by_solution='By solution',
        view='Find Out More',         h1='Abadis Products &amp; Solutions', title='Abadis Products & Solutions',
        desc='From specialised suction products to innovative solutions for safer, more efficient care.',
        lead='From specialised suction products to innovative solutions for safer, more efficient care.',
        crumb='Products', alt_suffix=' Abadis',
        docs=[('../center-download/', 'Download Center'), ('../installation-manual/', 'Installation Manual'), ('../calculator/', 'Savings calculator')],
        rel='en/products/index.html', prefix='../../', fa_path='products/', canonical='en/products/',
    ),
    'ar': dict(
        nav='تصنيف المنتجات', by_product='حسب المنتجات', by_solution='حسب الحلول',
        view='مشاهدة منتجاتنا',         h1='منتجات وحلول آباديس', title='منتجات وحلول آباديس',
        desc='من منتجات الشفط المتخصصة إلى حلول مبتكرة لرعاية أكثر أماناً وكفاءة.',
        lead='من منتجات الشفط المتخصصة إلى حلول مبتكرة لرعاية أكثر أماناً وكفاءة.',
        crumb='منتجات', alt_suffix=' آباديس',
        docs=[('../مركز-التنزيل/', 'مركز التنزيل'), ('../دليل-التركيب/', 'دليل التركيب'), ('../الحوسبة/', 'حاسبة التوفير')],
        rel='arabic/منتجات/index.html', prefix='../../', fa_path='products/', canonical='arabic/منتجات/',
    ),
}
# slug, href from the hub page, title, subtitle (FA subtitle is filled from the family pages)
HUB_FAMILIES = {
    'fa': [
        ('suction-bag', 'suction-bag/', 'کیسه ساکشن'),
        ('stand', 'stand/', 'پایه و نگهدارنده ها'),
        ('filters', 'filters/', 'فیلترها'),
        ('suction-tube', 'suction-tube/', 'ساکشن تیوب'),
        ('canister', 'canister/', 'مخازن و ظروف پزشکی'),
        ('connectors', 'connectors/', 'اتصالات و ملزومات ساکشن'),
        ('oral', 'oral-hygiene/', 'سواب های دهانی و نگهدارنده'),
        ('waste', 'کیسه-های-تخصصی-و-مدیریت-پسماند/', 'کیسه های تخصصی و مدیریت پسماند'),
    ],
    'en': [
        ('canister', 'canisters/', 'Medical Canisters', 'Suction canisters, wall suction, collection cup'),
        ('connectors', 'connections/', 'Connections', 'Connector, regulator, valve, hose and fitting set'),
        ('waste', 'specialized-bags-waste-management/', 'Specialized Bags & Waste Management', 'PVA waste bag'),
        ('suction-tube', '../suction-tube/', 'Suction tube', 'Suction Tube, Fingertip'),
        ('suction-bag', 'suction-bag/', 'Suction Bag', '1 Liter, 2 Liter, 3 Liter'),
        ('stand', 'base-and-holder/', 'Base and Holder', 'Trolleys, wall bracket, rail bracket'),
        ('filters', 'filters/', 'Filter', 'Antibacterial, flow stopper, sintered'),
        ('oral', 'oral-swabs-tube-holders/', 'Oral Swabs & Tube Holders', 'Suction toothbrush, oral swab, tube holder'),
    ],
    'ar': [
        ('suction-bag', '../كيس-الشفط/', 'كيس الشفط', ''),
        ('canister', '../خزانات/', 'خزانات', ''),
        ('stand', '../تثبیت/', 'تثبیت', ''),
        ('connectors', '../الوصلات/', 'الوصلات', ''),
        ('filters', '../الفلتر/', 'الفلتر', ''),
        ('suction-tube', '../أنبوب-الشفط/', 'أنبوب الشفط', ''),
        ('oral', '../نظافة-الفم/', 'مسحات الفم وحاملات الأنبوب', ''),
        ('waste', '../أكياس-متخصصة-وإدارة-النفايات/', 'أكياس متخصصة وإدارة النفايات', ''),
    ],
}
# photo id, href from the hub, title, parent family
SOL_PHOTO = {
    'paye': 'https://abadis-med.com/wp-content/uploads/2022/12/11.jpg',
    'wallp': 'https://abadis-med.com/wp-content/uploads/2022/12/13.jpg',
    'sdv': 'https://abadis-med.com/wp-content/uploads/2022/12/ساکشن-دیواری-بزرگسال-1030x1030-1.jpg',
    'wallg': 'https://abadis-med.com/wp-content/uploads/2022/12/12.jpg',
    'mesvak': 'https://abadis-med.com/wp-content/uploads/2022/12/19-1024x880.jpg',
    'negahdarande': 'https://abadis-med.com/wp-content/uploads/2022/12/24-1024x683.jpg',
    'receiver': 'https://abadis-med.com/wp-content/uploads/2022/12/26.jpg',
}
SOLUTIONS = {
    'fa': [
        ('paye', 'stand/#paye', 'پایه ساکشن پرتابل (ترولی)', 'پایه و نگهدارنده'),
        ('wallp', 'stand/#wallp', 'پشت گیره مخزن پرتابل', 'پایه و نگهدارنده'),
        ('sdv', 'canister/#sdv', 'ساکشن دیواری', 'مخزن'),
        ('wallg', 'stand/#wallg', 'گیره و مخزن دیواری', 'پایه و نگهدارنده'),
        ('mesvak', 'oral-hygiene/#mesvak', 'مسواک ساکشن یکبارمصرف', 'بهداشت دهان'),
        ('negahdarande', 'oral-hygiene/#negahdarande', 'نگهدارنده لوله تراشه', 'بهداشت دهان'),
        ('receiver', 'canister/#receiver', 'رسیور پزشکی یکبارمصرف', 'مخزن'),
        ('splashvac', 'connectors/#splashvac', 'مکش سطحی چند منظوره (Splash-Vac)', 'اتصالات'),
    ],
    'en': [
        ('paye', 'base-and-holder/#paye', 'Trolleys', 'Base and Holder'),
        ('wallp', 'base-and-holder/#wallp', 'Rear part of the portable canister clamp', 'Base and Holder'),
        ('sdv', 'canisters/#sdv', 'Wall Suction', 'Canister'),
        ('wallg', 'base-and-holder/#wallg', 'Wall bracket', 'Base and Holder'),
        ('mesvak', 'oral-hygiene/#mesvak', 'Suction Brush', 'Oral Hygiene'),
        ('negahdarande', 'oral-hygiene/#negahdarande', 'Endotracheal Tube Holder', 'Oral Hygiene'),
        ('receiver', 'canisters/#receiver', 'Disposable Kidney Dish', 'Medical Canisters'),
        ('splashvac', 'connections/#splashvac', 'Splash-Vac', 'Connections'),
    ],
    'ar': [
        ('paye', '../تثبیت/#paye', 'قاعدة تثبيت شفط آباديس المحمولة (ترولي)', 'تثبیت'),
        ('wallp', '../تثبیت/#wallp', 'الجزء الخلفي لمشبك الخزان المحمول', 'تثبیت'),
        ('sdv', '../خزانات/#sdv', 'الشفط الجداري', 'خزانات'),
        ('wallg', '../تثبیت/#wallg', 'مشابك خزان الحائط', 'تثبیت'),
        ('mesvak', '../نظافة-الفم/#mesvak', 'فرشاة أسنان الشفط ذات الاستعمال الواحد', 'نظافة الفم'),
        ('negahdarande', '../نظافة-الفم/#negahdarande', 'حامل أنبوب القصبة الهوائية', 'نظافة الفم'),
        ('receiver', '../خزانات/#receiver', 'وعاء كلوي للاستعمال الواحد', 'خزانات'),
        ('splashvac', '../الوصلات/#splashvac', 'Splash-Vac', 'الوصلات'),
    ],
}

def family_src(p):
    srcs = {}
    for slug, path, title, im, fb in FAMILIES:
        r = any_img(im) if im else None
        srcs[slug] = (p + r['src']) if r else ((p + fb) if fb else None)
    return srcs

def solution_src(p, photo_id):
    r = any_img(SOL_PHOTO.get(photo_id))
    return (p + r['src']) if r else None

def _pcard(href, title, sub, src, view, alt):
    ph = (f'<div class="ph"><img src="{src}" alt="{esc(alt)}" loading="lazy" decoding="async"></div>'
          if src else '<div class="ph txt">آبادیس</div>')
    sub_html = f'<span>{esc(sub)}</span>' if sub else ''
    return (f'<a class="pcard reveal" href="{href}">{ph}<strong>{esc(title)}</strong>'
            f'{sub_html}<span class="go">{view}</span></a>')

def hub_main(p, lang, summaries=None):
    import solutions_arch
    return solutions_arch.hub_main(p, lang, opening='product')

def fa_summaries():
    out = {}
    for slug, path, title, im, fb in FAMILIES:
        if slug == 'suction-bag':
            out[slug] = list(SUCTION_BAG_ITEMS)
            continue
        _, items = prepare_family(slug) if not path else family(path)
        out[slug] = [i['title'] for i in items]
    return out

def write_products_hub(write, lang, summaries=None):
    ui = HUB_UI[lang]
    if lang == 'fa' and summaries is None:
        summaries = fa_summaries()
    main = hub_main(ui['prefix'], lang, summaries)
    css = f'<link rel="stylesheet" href="{ui["prefix"]}assets/css/product-3d-pilot.css?v=20261109a">'
    html = page(ui['prefix'], 'products', ui['title'], ui['desc'], main, lang=lang,
                fa_path=ui['fa_path'], canonical_path=ui['canonical'], extra_head=css)
    write(ui['rel'], html)
    return ui['rel']

def bag_benefits(lang, p):
    """Home «مزایای کیسه ساکشن» (#why), same copy, on the suction-bag page."""
    if lang == 'fa':
        import pages_home as H
        eyebrow, heading = 'چرا آبادیس؟', 'ارزش افزوده‌های کیسه ساکشن یکبار مصرف'
        values, factory, checks = H.LIVE_VALUES, H.FACTORY_LEAD, H.WHY_CHECKS
    else:
        import pages_home_i18n as I
        t = I.T[lang]
        eyebrow, heading = t['why_eb'], t['why_h']
        values, factory, checks = t['values'], t['factory'], t['checks']
    vals = ''.join(f'<div class="card value reveal"><h3>{esc(a)}</h3><p>{esc(b)}</p></div>' for a, b in values)
    lis = ''.join(f'<li>{esc(c)}</li>' for c in checks)
    return f'''  <section class="section section--alt" id="benefits">
    <div class="wrap">
      <div class="section-head reveal has-mark">{section_mark(p, 'why')}<div><p class="eyebrow">{esc(eyebrow)}</p><h2>{esc(heading)}</h2></div></div>
      <div class="grid g-4 values">{vals}</div>
      <div class="split" style="margin-top:28px">
        <div class="reveal"><p>{esc(factory)}</p></div>
        <ul class="checks reveal">{lis}</ul>
      </div>
    </div>
  </section>'''


def patch_suction_bag_benefits():
    """Hand-built FA page: keep the home benefits block across shell rebuilds."""
    from lib import SITE
    path = SITE / 'products/suction-bag/index.html'
    if 'data-bag-rebuild="v12"' in path.read_text(encoding='utf-8'):
        return 'products/suction-bag/index.html'
    html = path.read_text(encoding='utf-8')
    block = '<!-- phase2:bag-benefits -->\n' + bag_benefits('fa', '../../') + '\n<!-- /phase2:bag-benefits -->\n'
    if '<!-- phase2:bag-benefits -->' in html:
        html = re.sub(r'<!-- phase2:bag-benefits -->.*?<!-- /phase2:bag-benefits -->\n',
                      lambda m: block, html, count=1, flags=re.S)
    else:
        needle = '  <section class="section spec-summary" id="specs"'
        if needle not in html:
            return 'products/suction-bag/index.html'
        html = html.replace(needle, block + needle, 1)
        html = html.replace('<a href="#intro">معرفی</a>',
                            '<a href="#intro">معرفی</a><a href="#benefits">مزایا</a>', 1)
    import suction_bag_3d
    html = re.sub(r'\n?  <section class="f3d f3d--bag" id="bag-3d".*?  </section>\n?', '\n', html, flags=re.S)
    html = re.sub(r'\n?<link rel="stylesheet" href="\.\./\.\./assets/css/factory-3d\.css\?v=[^"]+">', '', html)
    html = re.sub(r'\n?<script type="module" src="\.\./\.\./assets/js/suction-bag-1l-3d\.js\?v=[^"]+"></script>', '', html)
    html = html.replace('<a href="#bag-3d">کالبدشکافی سه‌بعدی ۱ لیتری</a>', '')
    html = html.replace('<a href="#s1">۱ لیتری</a>', '<a href="#bag-3d">کالبدشکافی سه‌بعدی ۱ لیتری</a><a href="#s1">۱ لیتری</a>', 1)
    html = html.replace('</head>', suction_bag_3d.head('../../') + '\n</head>', 1)
    html = html.replace('</body>', suction_bag_3d.scripts('../../') + '</body>', 1)
    sec_fa = suction_bag_3d.section('../../', 'fa', skip_to='#s1', sec_id='bag-3d', tag_h='h2')
    html = html.replace('  <section class="section"><div class="wrap">\n    <div class="size-block" id="s1">',
                        sec_fa + '\n  <section class="section"><div class="wrap">\n    <div class="size-block" id="s1">', 1)
    path.write_text(html, encoding='utf-8')
    return 'products/suction-bag/index.html'


# Live rear-part copy. The crawled table repeated the wall clamp 060503; only 060504 belongs here.
WALLP_HTML = (
    '<p>پشت‌گیره مخزن پرتابل آبادیس در کنار گیره مخزن دیواری قرار می‌گیرد و با اتصال به آن، '
    'امکان نصب و نگهداری مخزن ساکشن روی دستگاه‌های ساکشن پرتابل بیمارستانی را فراهم می‌کند. '
    'این قطعه از جنس پلاستیک مقاوم تولید شده و به تثبیت مناسب مخزن روی دستگاه و جلوگیری از '
    'جابه‌جایی آن هنگام استفاده یا حمل دستگاه کمک می‌کند.</p>'
    '<p>پشت‌گیره مخزن پرتابل آبادیس قابلیت شست‌وشو در دمای حداکثر ۹۵ درجه سانتی‌گراد را دارد '
    'و برای استفاده در بیمارستان‌ها و سایر مراکز درمانی مناسب است.</p>'
    '<h2>ابعاد محصول</h2><p>عرض: ۲٫۵ سانتی‌متر</p><p>طول: ۵٫۳ سانتی‌متر</p>'
)
LIPO_HTML = (
    '<p>دستگاه تزریق چربی آبادیس، سامانه‌ای متصل‌شونده به دستگاه لیپوساکشن است که چربی برداشت‌شده را '
    'در یک مخزن مدرج و بسته جمع‌آوری می‌کند. پس از پایان مرحله لیپوساکشن و آماده‌سازی چربی، خروجی مخزن '
    'به بخش پمپ تزریق دستگاه متصل شده و چربی از طریق شیلنگ و کانولای مخصوص به ناحیه گیرنده انتقال می‌یابد. '
    'به این ترتیب، مراحل برداشت و تزریق مجدد چربی در یک گردش‌کار یکپارچه و در همان جلسه جراحی انجام می‌شوند.</p>'
    '<h2>ویژگی‌های محصول</h2><ul>'
    '<li>قابل اتصال به بخش پمپ تزریق دستگاه لیپوساکشن</li>'
    '<li>انتقال چربی در یک مدار بسته و کنترل‌شده</li>'
    '<li>مناسب برای انتقال و تزریق چربی پس از لیپوساکشن</li>'
    '<li>کاهش انتقال‌های دستی و جابه‌جایی چربی میان ظروف مختلف</li>'
    '<li>محدودکردن تماس چربی برداشت‌شده با محیط</li>'
    '<li>امکان کنترل جریان تزریق از طریق پمپ دستگاه</li>'
    '<li>کمک به پیوستگی فرایند برداشت، آماده‌سازی و تزریق چربی</li></ul>'
)
NO_PHOTO = {'collectioncup', 'splashvac'}
IMG_REPLACE = {
    'sdv': 'https://abadis-med.com/wp-content/uploads/2022/12/ساکشن-دیواری-بزرگسال-1030x1030-1.jpg',
}
# rel, prefix, canonical, products-crumb href, h1 override (None = Persian page title)
OUT = {
    'stand': {
        'fa': ('products/stand/index.html', '../../', 'products/stand/', '../', 'پایه و نگهدارنده ها'),
        'en': ('en/products/base-and-holder/index.html', '../../../', 'en/products/base-and-holder/', '../', 'Base and Holder'),
        'ar': ('arabic/تثبیت/index.html', '../../', 'arabic/تثبیت/', '../منتجات/', 'تثبیت'),
    },
    'filters': {
        'fa': ('products/filters/index.html', '../../', 'products/filters/', '../', 'فیلترها'),
        'en': ('en/products/filters/index.html', '../../../', 'en/products/filters/', '../', 'Filter'),
        'ar': ('arabic/الفلتر/index.html', '../../', 'arabic/الفلتر/', '../منتجات/', 'الفلتر'),
    },
    'suction-tube': {
        'fa': ('products/suction-tube/index.html', '../../', 'products/suction-tube/', '../', None),
        'en': ('en/suction-tube/index.html', '../../', 'en/suction-tube/', '../products/', 'Suction tube'),
        'ar': ('arabic/أنبوب-الشفط/index.html', '../../', 'arabic/أنبوب-الشفط/', '../منتجات/', 'أنبوب الشفط'),
    },
    'canister': {
        'fa': ('products/canister/index.html', '../../', 'products/canister/', '../', 'مخازن و ظروف پزشکی'),
        'en': ('en/products/canisters/index.html', '../../../', 'en/products/canisters/', '../', 'Medical Canisters'),
        'ar': ('arabic/خزانات/index.html', '../../', 'arabic/خزانات/', '../منتجات/', 'خزانات'),
    },
    'connectors': {
        'fa': ('products/connectors/index.html', '../../', 'products/connectors/', '../', 'اتصالات و ملزومات ساکشن'),
        'en': ('en/products/connections/index.html', '../../../', 'en/products/connections/', '../', 'Connections'),
        'ar': ('arabic/الوصلات/index.html', '../../', 'arabic/الوصلات/', '../منتجات/', 'الوصلات'),
    },
    'other': {
        'fa': ('products/other/index.html', '../../', 'products/other/', '../', 'سایر محصولات'),
        'en': ('en/products/other-products/index.html', '../../../', 'en/products/other-products/', '../', 'Other Products'),
        'ar': ('arabic/منتجات-اخری/index.html', '../../', 'arabic/منتجات-اخری/', '../منتجات/', 'منتجات اخری'),
    },
    'oral': {
        'fa': ('products/oral-hygiene/index.html', '../../', 'products/oral-hygiene/', '../', 'سواب های دهانی و نگهدارنده'),
        'en': ('en/products/oral-swabs-tube-holders/index.html', '../../../', 'en/products/oral-swabs-tube-holders/', '../', 'Oral Swabs & Tube Holders'),
        'ar': ('arabic/نظافة-الفم/index.html', '../../', 'arabic/نظافة-الفم/', '../منتجات/', 'مسحات الفم وحاملات الأنبوب'),
    },
    'suction-bag': {
        'en': ('en/products/suction-bag/index.html', '../../../', 'en/products/suction-bag/', '../', 'Suction Bag'),
        'ar': ('arabic/كيس-الشفط/index.html', '../../', 'arabic/كيس-الشفط/', '../منتجات/', 'كيس الشفط'),
    },
}
I18N_PATH = {
    ('en', 'products/base-and-holder/'): 'stand',
    ('en', 'products/filters/'): 'filters',
    ('en', 'products/canisters/'): 'canister',
    ('en', 'products/connections/'): 'connectors',
    ('en', 'products/other-products/'): 'other',
    ('en', 'products/oral-hygiene/'): 'oral',
    ('en', 'products/oral-swabs-tube-holders/'): 'oral',
    ('en', 'suction-tube/'): 'suction-tube',
    ('en', 'products/suction-bag/'): 'suction-bag',
    ('ar', 'تثبیت/'): 'stand',
    ('ar', 'الفلتر/'): 'filters',
    ('ar', 'خزانات/'): 'canister',
    ('ar', 'الوصلات/'): 'connectors',
    ('ar', 'منتجات-اخری/'): 'other',
    ('ar', 'نظافة-الفم/'): 'oral',
    ('ar', 'أنبوب-الشفط/'): 'suction-tube',
    ('ar', 'كيس-الشفط/'): 'suction-bag',
}
_FA_UI = dict(products='محصولات', specs='کاتالوگ', more_a='سایر محصولات', inquiry_a='استعلام',
              sep='، ', missing_note='')


_SWAB_HTML = (
    '<p>سواب دهانی اسفنجی یکبار مصرف، ابزاری برای پاک‌سازی ملایم فضای دهان و کمک به مراقبت از لثه‌ها، زبان و مخاط دهان است. '
    'این محصول با سر اسفنجی و دسته باریک، انجام مراقبت دهانی را برای بیماران و افرادی که به کمک مراقب نیاز دارند، تسهیل می‌کند.</p>'
    '<h3>ویژگی‌ها و کاربردها</h3><ul>'
    '<li>سر اسفنجی برای پاک‌سازی ملایم فضای دهان.</li>'
    '<li>دسته باریک برای سهولت هدایت توسط مراقب.</li>'
    '<li>کمک به جمع‌آوری بقایای سطحی و تجمعات مخاطی.</li>'
    '<li>کاربرد در مراقبت دهانی بیماران بستری و افراد نیازمند کمک.</li>'
    '<li>کمک به توزیع محلول‌های مجاز مراقبت دهانی، مطابق دستورالعمل.</li>'
    '</ul>'
)
_SUCTION_SWAB_HTML = (
    '<p>سواب ساکشن دهانی اسفنجی یکبار مصرف، ابزاری برای پاک‌سازی ملایم دهان و کمک به تخلیه هم‌زمان بزاق، ترشحات و مایعات اضافی است. '
    'این محصول با ترکیب سر اسفنجی و مسیر مکش، مراقبت دهانی بیمارانی را که به کمک پرستار یا مراقب نیاز دارند، تسهیل می‌کند.</p>'
    '<h3>ویژگی‌ها و کاربردها</h3><ul>'
    '<li>ترکیب پاک‌سازی اسفنجی با قابلیت مکش مایعات دهان.</li>'
    '<li>کمک به جمع‌آوری بزاق و ترشحات هنگام مراقبت.</li>'
    '<li>قابل استفاده در برنامه مراقبت دهانی بیماران بستری، طبق ارزیابی کادر درمان.</li>'
    '<li>مناسب برای مراقبت از افرادی که در انجام مستقل بهداشت دهان محدودیت دارند.</li>'
    '<li>یکبار مصرف و بدون نیاز به شست‌وشو برای استفاده مجدد.</li>'
    '</ul>'
)
_MESVAK_USES_HTML = (
    '<h3>موارد مصرف:</h3><ul>'
    '<li>مراقبت بهداشت دهان بیماران بستری در بیمارستان.</li>'
    '<li>مراقبت از بیمارانی که برای مسواک‌زدن به کمک نیاز دارند.</li>'
    '<li>مراقبت دهانی بیماران بخش مراقبت‌های ویژه، با تشخیص کادر درمان.</li>'
    '<li>مراقبت از بیماران دارای محدودیت حرکتی یا ناتوانی در خارج‌کردن مایعات دهان.</li>'
    '</ul>'
)
_TUBE_SPEC_HTML = (
    '<h3>مشخصات محصول و لوله های تراشه ای که می توان از آنها استفاده کرد.</h3>'
    '<p>طراحی شده برای مطابقت با لوله‌های تراشه، که قطر داخلی (I.D) آنها در محدوده‌ی 0/6 تا 0/9میلی متر '
    'و قطر خارجی (O.D) در محدوده‌ی ۸/۷ میلی متر تا ۱۲/۷ میلی متر می‌باشد. لطفا توجه نمایید که لوله‌های تراشه '
    'مطابق با محدوده‌های فیکسر (نگهدارنده لوله تراشه) هستند.</p>'
)

# Legacy bookmarks: …/other/#rgl and …/سایر-محصولات/#rgl → fittings (اتصالات / connections).
_OTHER_RGL_FALLBACK = (
    '<script>(function(){var h=location.hash;if(!h||h.toLowerCase()!=="#rgl")return;'
    'var p=location.pathname,t=p.indexOf("/arabic/")>=0?"../الوصلات/#rgl":'
    'p.indexOf("/en/")>=0?"../connections/#rgl":'
    'p.indexOf("/محصولات/")>=0?"../اتصالات/#rgl":"../connectors/#rgl";'
    'location.replace(t);})();</script>'
)


def _swab_item():
    return {
        'id': 'swab', 'title': 'سواب دهانی اسفنجی یکبار مصرف', 'html': _SWAB_HTML,
        'imgs': [('local:assets/img/c/4f30157f05fc-1600.webp', 'سواب دهانی اسفنجی یکبار مصرف')],
        'tables': [[['نام کالا', 'کد کالا'], ['سواب دهانی اسفنجی یکبار مصرف', '040703']]],
    }


def _suction_swab_item():
    return {
        'id': 'suction-swab', 'title': 'سواب ساکشن دهانی اسفنجی یکبار مصرف', 'html': _SUCTION_SWAB_HTML,
        'imgs': [('local:assets/img/c/ae8596db02db-1600.webp', 'سواب ساکشن دهانی اسفنجی یکبار مصرف')],
        'tables': [[['نام کالا', 'کد کالا'], ['سواب ساکشن دهانی اسفنجی یکبار مصرف', '040704']]],
    }

MESVAK_PHOTO = {
    'fa': 'local:assets/img/c/1f7f84a09df2-1600.webp',
    'en': 'local:assets/img/c/0e401dbe12a7-1600.webp',
    'ar': 'local:assets/img/c/0e401dbe12a7-1600.webp',
}


def _apply_oral_photos(items, lang):
    src = MESVAK_PHOTO.get(lang) or MESVAK_PHOTO['fa']
    for it in items:
        if it['id'] == 'mesvak':
            it['imgs'] = [(src, it['title'])]


def prepare_family(slug):
    if slug == 'oral':
        _h, items = family('/محصولات/سایر-محصولات/')
        by = {it['id']: it for it in items}
        mesvak = by['mesvak']
        if 'موارد مصرف' not in (mesvak.get('html') or ''):
            mesvak['html'] = (mesvak.get('html') or '') + _MESVAK_USES_HTML
        tables = mesvak.setdefault('tables', [])
        if not any('040702' in str(row) for t in tables for row in t):
            tables.append([['نام کالا', 'کد کالا'], ['مسواک ساکشن یکبار مصرف', '040702']])
        holder = by['negahdarande']
        if 'I.D' not in (holder.get('html') or '') and '۰/۶' not in (holder.get('html') or '') and '0/6' not in (holder.get('html') or ''):
            holder['html'] = (holder.get('html') or '') + _TUBE_SPEC_HTML
        ht = holder.setdefault('tables', [])
        if not any('040701' in str(row) for t in ht for row in t):
            ht.append([['نام کالا', 'کد کالا'], ['نگهدارنده لوله تراشه', '040701']])
        return 'بهداشت دهان', [mesvak, _swab_item(), _suction_swab_item(), holder]
    path = next(p for s, p, *_rest in FAMILIES if s == slug)
    h1, items = family(path)
    if slug == 'connectors':
        # Live اتصالات / Connections lists the regulator and Splash-Vac on this page.
        _oh, oth = family('/محصولات/سایر-محصولات/')
        have = {it['id'] for it in items}
        items = items + [it for it in oth if it['id'] == 'splashvac' and it['id'] not in have]
    if slug == 'other':
        # Regulator (رگولاتور) belongs on اتصالات / Connections like the live FA hub, not here.
        items = [it for it in items if it['id'] not in ('mesvak', 'negahdarande', 'rgl')]
        h1 = 'سایر محصولات'
    if slug == 'stand':
        for it in items:
            if it['id'] == 'wallp':
                it['title'] = 'پشت گیره مخزن پرتابل'
                it['html'] = WALLP_HTML
                it['tables'] = [[['کد کالا', 'نام کالا'], ['060504', 'پشت گیره مخزن پرتابل (پلاستیکی)']]]
    if slug == 'canister':
        items.append({
            'id': 'lipo', 'title': 'دستگاه تزریق چربی (جمع‌آوری چربی)', 'html': LIPO_HTML,
            'imgs': [], 'tables': [[['نام کالا', 'کد کالا'], ['دستگاه تزریق چربی', '']]],
        })
        # Live مخزن / Medical Canisters / خزانات lists the disposable kidney dish here.
        _oh, oth = family('/محصولات/سایر-محصولات/')
        have = {it['id'] for it in items}
        items = items + [it for it in oth if it['id'] == 'receiver' and it['id'] not in have]
    for it in items:
        if it['id'] in NO_PHOTO:
            it['imgs'] = []
            it['force_missing'] = True
        elif it['id'] in IMG_REPLACE:
            it['imgs'] = [(IMG_REPLACE[it['id']], it['title'])]
    return h1, items


def items_for(slug, lang):
    h1, items = prepare_family(slug)
    if slug == 'oral':
        _apply_oral_photos(items, lang)
    if lang == 'fa':
        return h1, items
    from product_copy import HTML, TITLES, localize_cell
    out = []
    for it in items:
        html, title = HTML[lang].get(it['id']), TITLES[lang].get(it['id'])
        if not html or not title:
            raise SystemExit(f'missing {lang} copy for {it["id"]}')
        tables = [[[localize_cell(lang, c) for c in row] for row in t] for t in it['tables']]
        out.append({**it, 'title': title, 'html': html, 'tables': tables})
    return h1, out


def _tabs(items, blocks, lang='fa', slug='', p=''):
    import solutions_arch as S
    nav = ''.join(S.tab_anchor(it['id'], it['title'], lang) for it in items)
    rules = ''.join(
        '.ptabs:not(.js-tabs):has(#%s:target) .ptab-nav a[href="#%s"]{background:var(--brand-3);color:#fff;border-color:transparent}'
        % (it['id'], it['id']) for it in items)
    return f'''  <section class="section" id="range"><div class="wrap">
    <style>{rules}</style>
    <div class="ptabs" data-ptabs>
      <div class="ptab-nav" role="tablist">{nav}</div>
{blocks}
    </div>
  </div></section>\n'''


def _related_i18n(p, here, lang):
    from product_copy import UI
    import suction_bag_3d
    ui = UI[lang]
    titles = {row[0]: row[2] for row in HUB_FAMILIES[lang]}
    srcs = family_src(p)
    cards = []
    for slug, _path, _title, _im, _fb in FAMILIES:
        if slug == here or slug == 'other': continue
        href = p + OUT[slug][lang][2]
        src = srcs.get(slug)
        ph = f'<div class="ph"><img src="{src}" alt="" loading="lazy" decoding="async"></div>' if src else '<div class="ph txt">Abadis</div>'
        cards.append(f'<a class="mini-card" href="{href}">{ph}<strong>{esc(titles[slug])}</strong></a>')
    return f'''  <section class="section section--alt" id="more"><div class="wrap">
    <h2 class="reveal" style="margin-bottom:20px">{esc(ui["more"])}</h2>
    <div class="mini-grid">{''.join(cards)}</div>
  </div></section>'''


def _inquiry(p, lang):
    if lang == 'fa':
        return INQUIRY
    from product_copy import UI
    import suction_bag_3d
    ui = UI[lang]
    quote = p + 'export/#quote'
    return f'''  <section class="section" id="inquiry"><div class="wrap">
    <div class="cta-band reveal">
      <h2>{esc(ui["inquiry_h"])}</h2>
      <p>{esc(ui["inquiry_p"])}</p>
      <div class="cta-actions"><a class="btn btn-light" href="tel:+982192001017">{esc(ui["call"])}</a><a class="btn btn-ghost" href="https://wa.me/989100145809" target="_blank" rel="noopener">{esc(ui["wa"])}</a><a class="btn btn-ghost" href="{quote}">{esc(ui["quote"])}</a></div>
    </div>
  </div></section>'''


def write_family_page(write, slug, lang):
    # AB-90: the Other Products group page stays removed. Receiver and Splash-Vac
    # live on the canister and connections pages. A rebuild must not recreate the stub.
    if slug == 'other':
        return None
    if slug == 'suction-bag':
        return write_bag(write, lang)
    rel, p, can, crumb_href, h1_over = OUT[slug][lang]
    h1, items = items_for(slug, lang)
    if h1_over:
        h1 = h1_over
    from product_copy import UI
    import suction_bag_3d
    ui = UI[lang] if lang != 'fa' else _FA_UI
    sep = '، ' if lang != 'en' else ', '
    lead = sep.join(i['title'] for i in items)
    products = ui['products']
    import solutions_arch as S
    anchors = ''.join(
        f'<a href="#{esc(i["id"])}">{esc(i["title"])}{S.badge(lang, S.status_for(i["id"]))}</a>' for i in items)
    if DOCS.get(slug):
        anchors += f'<a href="#docs">{esc(ui["specs"])}</a>'
    anchors += f'<a href="#more">{esc(ui["more_a"])}</a><a href="#inquiry">{esc(ui["inquiry_a"])}</a>'
    blocks = '\n'.join(product_block(p, it, lang) for it in items)
    more = related(p, slug) if lang == 'fa' else _related_i18n(p, slug, lang)
    hero = S.inject_h1_badge(
        page_hero(p, [(products, crumb_href), (h1, None)], esc(h1), esc(lead), lang=lang), lang, 'order')
    main = (hero
            # AB-92: no separate anchors row; the in-page tabs (_tabs) are the one product nav
            + '\n'
            + doc_bar(slug, lang)
            + _tabs(items, blocks, lang, slug, p)
            + S.related_section(p, lang, slug)
            + more + '\n' + _inquiry(p, lang))
    desc = f'{h1} — {lead}'
    fa_path = OUT[slug]['fa'][2] if 'fa' in OUT.get(slug, {}) else f'products/{slug}/'
    extra_head = _OTHER_RGL_FALLBACK if slug == 'other' else ''
    write(rel, page(p, 'products', h1, desc, main, lightbox=True, lang=lang,
                    fa_path=fa_path, canonical_path=can, extra_head=extra_head))
    return rel


def _bag_table(lang, size, p):
    from product_copy import BAG_ROWS, UI
    ui = UI[lang]
    rows = BAG_ROWS[size]
    sterile = any(r[5] is not None for r in rows)
    heads = [ui['code'], ui['irc'], ui['size'], ui['ftype'], ui['powder']]
    if sterile:
        heads.append(ui['sterile'])
    heads.append(ui['lid'])
    body = []
    for code, irc, sz, kind, powder, ster, lid in rows:
        yes = '<span class="yn-yes"></span>'
        cells = [code, irc or '—', ui[sz], ui[kind], yes if powder else '×']
        if sterile:
            cells.append('—' if ster is None else (yes if ster else '×'))
        alt = ui['lid_' + lid]
        cells.append(f'<img class="lid" src="{p}assets/img/p/lid-{lid}.webp" width="50" height="20" alt="{esc(alt)}">')
        tds = ''.join(f'<td>{c if c.startswith("<") else esc(c)}</td>' for c in cells)
        body.append(f'<tr>{tds}</tr>')
    th = ''.join(f'<th>{esc(h)}</th>' for h in heads)
    return f'<div class="table-wrap"><table><thead><tr>{th}</tr></thead><tbody>{"".join(body)}</tbody></table></div>'


def _bag_uses(lang, size, p):
    from product_copy import BAG_USES, UI
    ui = UI[lang]
    idx = 2 if lang == 'en' else 3
    bits = []
    for icon, _fa, en, ar in BAG_USES[size]:
        label = en if lang == 'en' else ar
        bits.append(
            f'<div class="use"><span class="use-ic" style="--ic:url(\'{p}assets/img/use/{icon}.webp\')">'
            f'<img src="{p}assets/img/use/{icon}.webp" width="100" height="100" loading="lazy" alt=""></span>{esc(label)}</div>')
    return f'<h3 class="uses-h">{esc(ui["use"])}</h3><div class="uses">{"".join(bits)}</div>'


def write_bag(write, lang):
    """EN/AR suction bag: 1 L then 2 L then 3 L, current codes, benefits kept by the caller shell."""
    if lang == 'fa':
        return None
    from lib import SITE
    rel = OUT['suction-bag'][lang][0]
    if 'data-bag-rebuild="v12"' in (SITE / rel).read_text(encoding='utf-8'):
        return rel
    from product_copy import UI
    import suction_bag_3d
    import solutions_arch as S
    ui = UI[lang]
    rel, p, can, crumb_href, h1 = OUT['suction-bag'][lang]
    filters = '../filters/' if lang == 'en' else '../الفلتر/'
    guide = '../../installation-manual/' if lang == 'en' else '../دليل-التركيب/'
    downloads = '../../center-download/' if lang == 'en' else '../مركز-التنزيل/'
    cat = 'https://abadis-media.storage.iran.liara.site/wp-content/uploads/2022/12/suction-bag-catalog-Fa.pdf'
    if lang == 'en':
        cat = 'https://abadis-media.storage.iran.liara.site/en/wp-content/uploads/2021/12/suction-bag-catalog-En.pdf'
    media = {
        '1': ('p1-main.webp', 900, 900, 'p1-g5.webp', 'p1-g5-t.webp', '11 cm', '15.5 cm', '57.5 × 42.5 × 44'),
        '2': ('p2-main.webp', 900, 900, 'p2-g4.webp', 'p2-g4-t.webp', '11 cm', '24.5 cm', '57.5 × 42.5 × 44'),
        '3': ('p3-main.webp', 561, 900, 'p3-g5.webp', 'p3-g5-t.webp', '11 cm', '39 cm', '49 × 49 × 49'),
    }
    blocks = []
    for size, (main_img, w, h, dim, dim_t, dia, height, carton) in media.items():
        title = ui['s' + size]
        meta = ui['s' + size + 'm']
        spec = ui['spec3'] if size == '3' else (ui['intro'] if size == '1' else ui['spec2'])
        extra = f'<p class="note">{esc(ui["note3"])}</p>' if size == '3' else ''
        vol = f'<p class="note"><strong>{esc(ui["vol"])}:</strong> {esc(ui["one_l"])}</p>' if size == '1' else ''
        sterile = ''
        if size == '3':
            sterile = (f'<div class="sterile"><h3>{esc(ui["sterile_h"])}</h3><p>{esc(ui["sterile_p"])}</p></div>')
        if size == '1':
            # Original photo stays as main (parity); sketch is an added thumb.
            main_html = suction_bag_3d.s1_photo_main(p, lang, gallery='s1')
            thumbs = (
                f'<div class="gal-thumbs">'
                f'{suction_bag_3d.s1_sketch_thumb(p, lang, gallery="s1")}'
                f'<a href="{p}assets/img/p/{dim}" data-gallery="s{size}" data-w="1254" data-h="1254">'
                f'<img src="{p}assets/img/p/{dim_t}" width="480" height="480" alt="{esc(height)}" loading="lazy" decoding="async"></a>'
                f'</div>'
            )
        else:
            main_html = (
                f'<a class="gal-main" href="{p}assets/img/p/{main_img}" data-gallery="s{size}" data-w="{w}" data-h="{h}">'
                f'<img src="{p}assets/img/p/{main_img}" width="{w}" height="{h}" alt="{esc(title)}" loading="lazy" decoding="async"></a>'
            )
            thumbs = (
                f'<div class="gal-thumbs"><a href="{p}assets/img/p/{dim}" data-gallery="s{size}" data-w="1254" data-h="1254">'
                f'<img src="{p}assets/img/p/{dim_t}" width="480" height="480" alt="{esc(height)}" loading="lazy" decoding="async"></a></div>'
            )
        blocks.append(f'''    <article class="size-block" id="s{size}">
      <h2>{esc(title)}{S.badge(lang, "order")}</h2>
      <p class="meta">{esc(meta)}</p>
      <div class="size-grid">
        <div class="size-media">
          {main_html}
          {thumbs}
        </div>
        <div class="size-info">
          {vol}{extra}
          <div class="dims"><span>{esc(ui["d_d"])}: {esc(dia)}</span><span>{esc(ui["d_h"])}: {esc(height)}</span><span>{esc(ui["d_c"])}: {esc(ui["pcs"])}</span><span>{esc(ui["d_cd"])}: {esc(carton)}</span></div>
          <p class="meta-line">{esc(spec)}</p>
          <p class="note"><a href="{filters}">{esc(ui["filters_a"])}</a></p>
        </div>
      </div>
      {_bag_table(lang, size, p)}
      {sterile}
      {_bag_uses(lang, size, p)}
    </article>''')
    benefit = 'Benefits' if lang == 'en' else 'المزايا'
    b3d_lbl = '3D 1L Cutaway' if lang == 'en' else 'التشريح ثلاثي الأبعاد ١ لتر'
    tech_anchor = 'Technical specs' if lang == 'en' else 'المواصفات الفنية'
    skg_anchor = '3D sketch gallery' if lang == 'en' else 'معرض الرسمات ثلاثية الأبعاد'
    cin_anchor = 'Cinematic view' if lang == 'en' else 'عرض سينمائي'
    anchors = (f'<a href="#benefits">{esc(benefit)}</a>'
               f'<a href="#tech-drawings">{esc(tech_anchor)}</a>'
               f'<a href="#sketch-gallery">{esc(skg_anchor)}</a>'
               f'<a href="#cinematic">{esc(cin_anchor)}</a>'
               f'<a href="#bag-3d">{esc(b3d_lbl)}</a>'
               f'<a href="#s1">{esc(ui["sz1"])}{S.badge(lang, "order")}</a>'
               f'<a href="#s2">{esc(ui["sz2"])}{S.badge(lang, "order")}</a>'
               f'<a href="#s3">{esc(ui["sz3"])}{S.badge(lang, "order")}</a>'
               f'<a href="{filters}">{esc(ui["filters_h"])}</a><a href="#pack">{esc(ui["pack_h"])}</a>')
    intro = f'''  <section class="section" id="intro"><div class="wrap">
    <div class="section-head"><h2>{esc(ui["intro_h"])}</h2></div>
    <div class="card prose"><p>{esc(ui["intro"])}</p><p>{esc(ui["intro2"])}</p><p>{esc(ui["intro3"])}</p></div>
    <div class="grid g-3">
      <article class="card"><h3>{esc(ui["v1"])}</h3><p>{esc(ui["v1p"])}</p></article>
      <article class="card"><h3>{esc(ui["v2"])}</h3><p>{esc(ui["v2p"])}</p></article>
      <article class="card"><h3>{esc(ui["v3"])}</h3><p>{esc(ui["v3p"])}</p></article>
    </div>
  </div></section>'''
    main = (S.inject_h1_badge(page_hero(p, [(ui['products'], crumb_href), (h1, None)], esc(h1), esc(ui['bag_lead']), lang=lang), lang, 'order')
            + '\n' + bag_benefits(lang, p) + '\n'
            + f'  <nav class="anchors"><div class="wrap">{anchors}</div></nav>\n'
            + intro
            + suction_bag_3d.cad_tech_section(p, lang)
            + suction_bag_3d.sketch_gallery_section(p, lang)
            + suction_bag_3d.cinematic_section(p, lang)
            + suction_bag_3d.section(p, lang, skip_to='#s1', sec_id='bag-3d', tag_h='h2') + '\n'
            + '  <section class="section"><div class="wrap">\n' + '\n'.join(blocks) + '\n  </div></section>\n'
            + f'''  <section class="section section--alt" id="filters"><div class="wrap">
    <h2>{esc(ui["filters_h"])}</h2>
    <p>{esc(ui["filters_p"])}</p>
    <div class="doc-links"><a href="{filters}">{esc(ui["filters_a"])}</a></div>
  </div></section>
  <section class="section" id="pack"><div class="wrap">
    <h2>{esc(ui["pack_h"])}</h2>
    <p>{esc(ui["pack_p"])}</p>
    <div class="doc-links"><a href="{esc(cat)}" target="_blank" rel="noopener" data-track="catalogue_download">{esc(ui["cat"])}</a><a href="{guide}">{esc(ui["guide"])}</a><a href="{downloads}">{esc(ui["downloads"])}</a></div>
  </div></section>\n'''
            + S.related_section(p, lang, 'suction-bag')
            + _inquiry(p, lang))
    write(rel, page(p, 'products', h1, ui['bag_desc'], main, lightbox=True, lang=lang,
                    fa_path='products/suction-bag/', canonical_path=can,
                    extra_head=suction_bag_3d.head(p), scripts=suction_bag_3d.scripts(p)))
    return rel


def patch_suction_bag_cleanup():
    """Hand-built FA page. Idempotent: 1 L → viewer → 2 L → 3 L, one height, no duplicate SKUs."""
    from lib import SITE
    path = SITE / 'products/suction-bag/index.html'
    html = path.read_text(encoding='utf-8')
    if 'data-bag-rebuild="v12"' in html:
        return 'products/suction-bag/index.html'
    i1, iv, i2 = html.find('id="s1"'), html.find('id="viewer"'), html.find('id="s2"')
    if not (i1 != -1 and iv != -1 and i2 != -1 and i1 < iv < i2):
        m = re.search(r'  <section class="section deep" id="viewer">.*?\n  </section>\n', html, re.S)
        if not m:
            return 'products/suction-bag/index.html'
        viewer = m.group(0)
        html = html[:m.start()] + '\n' + html[m.end():]
        needle = '    <div class="size-block" id="s2">'
        if needle not in html:
            raise SystemExit('suction-bag: 2 L block missing')
        html = html.replace(needle, '  </div></section>\n' + viewer + '  <section class="section"><div class="wrap">\n' + needle, 1)
    html = html.replace('فیلترهایاستفاده‌شده', 'فیلترهای استفاده‌شده')
    html = html.replace('۲ لیتری ۲۳٫۵', '۲ لیتری ۲۴٫۵')
    html = html.replace('۲ لیتری</a> (۵ مدل)', '۲ لیتری</a> (۴ مدل)')
    html = html.replace('۳ لیتری</a> (۸ مدل)', '۳ لیتری</a> (۷ مدل)')
    html = html.replace('مناسب عمل لیپوساکشن و جراحی‌های حساس دیگر است.', 'مناسب عمل لیپوساکشن، جراحی‌های حساس و محیط‌های کاملاً استریل اتاق عمل است (استریل‌شده با گاز اتیلن اکساید EO در بسته‌بندی بلیستر مدیکال — کد ۰۴۰۱۱۱۳-۲).')
    html = html.replace('<tr><th scope="row">جنس / مواد</th><td><span class="ph-data">[در انتظار اطلاعات از شرکت]</span></td></tr>', '')
    html = html.replace(' · IFU انگلیسی/عربی: <span class="ph-data">[در انتظار اطلاعات از شرکت]</span>', '')
    html = html.replace('فیلتر هیدروفوبیک / مکانیکی / CIF', 'فیلتر هیدروفوبیک / مکانیکی')
    html = re.sub(r'\n<tr><td>۰۴۰۱۱۱۲</td><td dir="ltr" class="irc">9647935197253589</td><td>دو لیتری</td><td>CIF</td>.*?</tr>', '', html, count=1)
    html = re.sub(r'\n<tr><td>۰۴۰۱۱۱۳</td><td dir="ltr" class="irc">6579214989949869</td><td>سه لیتری</td><td>CIF</td>.*?</tr>', '', html, count=1)
    html = html.replace('>۰۴۰۱۱۲۳</td><td dir="ltr" class="irc">7600653363719319<', '>۰۴۰۱۱۲۳</td><td dir="ltr" class="irc">3011241869977602<')
    html = html.replace('href="#filters"', 'href="../filters/"')
    if 'class="filter-card"' in html:
        short = '''  <section class="section section--alt" id="filters"><div class="wrap">
    <h2 class="reveal">فیلترها</h2>
    <p class="sub"><a href="../filters/">فیلتر آنتی‌باکتریال، فیلتر قطع‌کننده جریان و فیلتر متخلخل</a></p>
  </div></section>\n'''
        html2, n = re.subn(r'  <section class="section section--alt" id="filters"><div class="wrap">.*?\n  </div></section>\n',
                           short, html, count=1, flags=re.S)
        if n != 1:
            raise SystemExit('suction-bag: filters chapter not replaced')
        html = html2
    import suction_bag_3d
    html = re.sub(r'\n?  <section class="f3d f3d--bag" id="bag-3d".*?  </section>\n?', '\n', html, flags=re.S)
    html = re.sub(r'\n?<link rel="stylesheet" href="\.\./\.\./assets/css/factory-3d\.css\?v=[^"]+">', '', html)
    html = re.sub(r'\n?<script type="module" src="\.\./\.\./assets/js/suction-bag-1l-3d\.js\?v=[^"]+"></script>', '', html)
    html = html.replace('<a href="#bag-3d">کالبدشکافی سه‌بعدی ۱ لیتری</a>', '')
    html = html.replace('<a href="#s1">۱ لیتری</a>', '<a href="#bag-3d">کالبدشکافی سه‌بعدی ۱ لیتری</a><a href="#s1">۱ لیتری</a>', 1)
    html = html.replace('</head>', suction_bag_3d.head('../../') + '\n</head>', 1)
    html = html.replace('</body>', suction_bag_3d.scripts('../../') + '</body>', 1)
    sec_fa = suction_bag_3d.section('../../', 'fa', skip_to='#s1', sec_id='bag-3d', tag_h='h2')
    html = html.replace('  <section class="section"><div class="wrap">\n    <div class="size-block" id="s1">',
                        sec_fa + '\n  <section class="section"><div class="wrap">\n    <div class="size-block" id="s1">', 1)
    path.write_text(html, encoding='utf-8')
    return 'products/suction-bag/index.html'



def patch_product_3d_pilot_fa():
    """Hand-built FA suction-bag page: parity photo + additive sketches/CAD/3D/cinematic."""
    from lib import SITE
    if 'data-bag-rebuild="v12"' in (SITE / 'products/suction-bag/index.html').read_text(encoding='utf-8'):
        return 'products/suction-bag/index.html'
    import suction_bag_3d
    path = SITE / 'products/suction-bag/index.html'
    html = path.read_text(encoding='utf-8')
    pfx = '../../'
    V = suction_bag_3d.V

    html = re.sub(r'<link rel="stylesheet" href="\.\./\.\./assets/css/product-3d-pilot\.css\?v=[^"]+">\n?', '', html)
    html = re.sub(r'<link rel="stylesheet" href="\.\./\.\./assets/css/factory-3d\.css\?v=[^"]+">\n?', '', html)
    html = html.replace(
        '</head>',
        f'<link rel="stylesheet" href="{pfx}assets/css/factory-3d.css?v={V}">\n'
        f'<link rel="stylesheet" href="{pfx}assets/css/product-3d-pilot.css?v={V}">\n</head>',
        1,
    )

    html = re.sub(r'\n?\s*<section class="f3d f3d--bag[^"]*"[^>]*>.*?</section>\s*', '\n', html, flags=re.S)
    bag_sec = suction_bag_3d.section(pfx, 'fa', skip_to='#s1', sec_id='bag-3d', tag_h='h2')

    def upsert_section(html, pattern, block):
        if re.search(pattern, html, flags=re.S):
            return re.sub(pattern, '\n' + block + '\n', html, count=1, flags=re.S)
        return html

    tech = suction_bag_3d.cad_tech_section(pfx, 'fa')
    skg = suction_bag_3d.sketch_gallery_section(pfx, 'fa')
    cin = suction_bag_3d.cinematic_section(pfx, 'fa')
    html = upsert_section(html, r'\n?\s*<section class="section cad-tech" id="tech-drawings">.*?</section>\s*', tech)
    html = upsert_section(html, r'\n?\s*<section class="section skg" id="sketch-gallery">.*?</section>\s*', skg)
    html = upsert_section(html, r'\n?\s*<section class="section cin-sec" id="cinematic"[^>]*>.*?</section>\s*', cin)

    if 'id="tech-drawings"' not in html or 'id="sketch-gallery"' not in html or 'id="cinematic"' not in html:
        block = ''
        if 'id="tech-drawings"' not in html:
            block += tech
        if 'id="sketch-gallery"' not in html:
            block += skg
        if 'id="cinematic"' not in html:
            block += cin
        html = html.replace(
            '<div class="size-block" id="s1"',
            block + bag_sec + '\n    <div class="size-block" id="s1"',
            1,
        )
    else:
        m = re.search(r'<section class="section cin-sec" id="cinematic"[^>]*>.*?</section>', html, flags=re.S)
        if m and 'id="bag-3d"' not in html:
            html = html[:m.end()] + '\n' + bag_sec + html[m.end():]
        elif 'id="bag-3d"' not in html:
            html = html.replace(
                '<div class="size-block" id="s1"',
                bag_sec + '\n    <div class="size-block" id="s1"',
                1,
            )

    html = re.sub(
        r'\n?<script type="module" src="\.\./\.\./assets/js/suction-bag-1l[^"]+"[^>]*>\s*</script>\n?',
        '\n',
        html,
    )
    html = html.replace('</body>', suction_bag_3d.scripts(pfx) + '</body>', 1)

    for href, label in [
        ('#tech-drawings', 'مشخصات فنی'),
        ('#sketch-gallery', 'گالری طرح سه‌بعدی'),
        ('#cinematic', 'نمای سینمایی'),
    ]:
        if f'href="{href}"' not in html:
            html = html.replace(
                '<a href="#specs">مشخصات</a>',
                f'<a href="#specs">مشخصات</a><a href="{href}">{label}</a>',
                1,
            )

    if 'gal-main--sketch' in html:
        html = re.sub(
            r'<a class="gal-main gal-main--sketch"[\s\S]*?</a>\s*'
            r'(?:<a href="\.\./\.\./assets/img/p/p1-main\.webp"[^>]*style="display:none"></a>)?',
            suction_bag_3d.s1_photo_main(pfx, 'fa', gallery='s1'),
            html,
            count=1,
        )
    parts = html.split('id="s1"', 1)
    if len(parts) > 1:
        if 'id="s2"' in parts[1]:
            body, after = parts[1].split('id="s2"', 1)
            if 'gal-thumb--sketch' not in body:
                body = body.replace(
                    '<div class="gal-thumbs">',
                    '<div class="gal-thumbs">' + suction_bag_3d.s1_sketch_thumb(pfx, 'fa', gallery='s1'),
                    1,
                )
            html = parts[0] + 'id="s1"' + body + 'id="s2"' + after
        elif 'gal-thumb--sketch' not in parts[1]:
            html = parts[0] + 'id="s1"' + parts[1].replace(
                '<div class="gal-thumbs">',
                '<div class="gal-thumbs">' + suction_bag_3d.s1_sketch_thumb(pfx, 'fa', gallery='s1'),
                1,
            )

    html = re.sub(
        r'\s*<a href="\.\./\.\./assets/img/p/p1-main\.webp"[^>]*style="display:none"></a>',
        '',
        html,
        count=1,
    )

    path.write_text(html, encoding='utf-8')
    return str(path.relative_to(SITE))



def build(write):
    summaries = {}
    for slug, path, title, im, fb in FAMILIES:
        if slug == 'suction-bag':
            summaries[slug] = list(SUCTION_BAG_ITEMS)
            continue
        write_family_page(write, slug, 'fa')
        _h1, items = prepare_family(slug)
        summaries[slug] = [i['title'] for i in items]
    patch_suction_bag_cleanup()
    patch_suction_bag_benefits()
    patch_product_3d_pilot_fa()
    import solutions_arch
    solutions_arch.stamp_product_pages()
    write_products_hub(write, 'fa', summaries)
    for lang in ('en', 'ar'):
        for slug, _path, _title, _im, _fb in FAMILIES:
            write_family_page(write, slug, lang)
        write_products_hub(write, lang)
