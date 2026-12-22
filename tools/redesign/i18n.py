"""i18n helpers for FA / EN / AR static redesign pages.

Post URL scheme (documented): `/en/<post-slug>/` and `/arabic/<post-slug>/`
(matching live WP slugs; AR may include Unicode path segments).
"""
from __future__ import annotations
import json, pathlib, re, urllib.parse as u
from html import escape, unescape
from lib import SITE_ORIGIN, INDEXABLE, rewrite_html

DATA = pathlib.Path(__file__).resolve().parent / 'data'

LANGS = {
    'fa': {
        'lang': 'fa-IR', 'dir': 'rtl', 'root': '', 'og_locale': 'fa_IR',
        'brand': 'مخازن طبی آبادیس',
        'home_label': 'خانه',
        'skip': 'پرش به محتوا',
        'nav_aria': 'منوی اصلی',
        'menu_aria': 'منو',
        'theme_aria': 'حالت نمایش',
        'theme_title': 'تغییر حالت نمایش',
        'lang_aria': 'زبان',
        'footer_menu': 'منو',
        'footer_more': 'بیشتر',
        'footer_contact': 'تماس',
        'footer_address': 'نشانی',
        'footer_blurb': 'با ما در ارتباط باشید...',
        'footer_copy': '© ۱۴۰۵ مخازن طبی آبادیس. کلیه حقوق محفوظ است.',
        'contact_center': 'مرکز تماس:',
        'email': 'پست الکترونیک:',
        'whatsapp': 'واتس‌اپ:',
        'instagram': 'اینستاگرام:',
        'telegram': 'تلگرام',
        'youtube': 'یوتیوب',
        'facebook': 'فیسبوک',
        'twitter': 'ایکس',
        'aparat': 'آپارات',
        'linkedin': 'لینکدین',
        'threads': 'تردز',
        'medium': 'مدیوم',
        'virgool': 'ویرگول',
        'pinterest': 'پینترست',
        'addr_hq': 'نشانی دفتر مرکزی:',
        'addr_factory': 'نشانی کارخانه:',
        'addr_hq_val': 'ایران، تهران، قیطریه، خیابان اندرزگو، پلاک 104، واحد2',
        'addr_factory_val': 'ایران،تهران،شهرک صنعتی شمس آباد، بلوار گلستان، کوچه گلشن ۱۹،پلاک۱۷',
        'read_more': 'ادامه مطلب',
        'back': 'بازگشت',
        'news_tag': 'خبر',
        'article_tag': 'مقاله',
        'search': 'جست و جو',
        'count_unit': 'مطلب',
        'empty': 'موردی یافت نشد.',
        'lb_aria': 'گالری تصاویر',
        'lb_close': 'بستن',
        'lb_prev': 'تصویر قبلی',
        'lb_next': 'تصویر بعدی',
    },
    'en': {
        'lang': 'en', 'dir': 'ltr', 'root': 'en/', 'og_locale': 'en_US',
        'brand': 'Abadis Medical Reservoirs',
        # Document titles only. Logo alt, footer and Organization JSON-LD stay on brand.
        'title_suffix': 'Abadis Med',
        'og_site_name': 'Abadis Med',
        'home_label': 'Home',
        'skip': 'Skip to content',
        'nav_aria': 'Main menu',
        'menu_aria': 'Menu',
        'theme_aria': 'Display mode',
        'theme_title': 'Change theme',
        'lang_aria': 'Language',
        'footer_menu': 'Menu',
        'footer_more': 'More',
        'footer_contact': 'Contact',
        'footer_address': 'Address',
        'footer_blurb': 'Get in touch with us...',
        'footer_copy': '© 2026 Abadis Medical Reservoirs. All rights reserved.',
        'contact_center': 'Call center:',
        'email': 'Email:',
        'whatsapp': 'WhatsApp:',
        'instagram': 'Instagram:',
        'telegram': 'Telegram',
        'youtube': 'YouTube',
        'facebook': 'Facebook',
        'twitter': 'X',
        'aparat': 'Aparat',
        'linkedin': 'LinkedIn',
        'threads': 'Threads',
        'medium': 'Medium',
        'virgool': 'Virgool',
        'pinterest': 'Pinterest',
        'addr_hq': 'Head office:',
        'addr_factory': 'Factory:',
        'addr_hq_val': 'Iran, Tehran, Qeytarieh, Andarzgoo St., No. 104, Unit 2',
        'addr_factory_val': 'Iran, Tehran, Shamsabad Industrial Town, Golestan Blvd, Golshan 19, No. 17',
        'read_more': 'Read more',
        'back': 'Back',
        'news_tag': 'News',
        'article_tag': 'Article',
        'search': 'Search',
        'count_unit': 'items',
        'empty': 'No results.',
        'lb_aria': 'Image gallery',
        'lb_close': 'Close',
        'lb_prev': 'Previous image',
        'lb_next': 'Next image',
    },
    'ar': {
        'lang': 'ar', 'dir': 'rtl', 'root': 'arabic/', 'og_locale': 'ar_AR',
        'brand': 'خزانات طبي آباديس',
        'home_label': 'الرئيسية',
        'skip': 'تخطي إلى المحتوى',
        'nav_aria': 'القائمة الرئيسية',
        'menu_aria': 'القائمة',
        'theme_aria': 'وضع العرض',
        'theme_title': 'تغيير السمة',
        'lang_aria': 'اللغة',
        'footer_menu': 'القائمة',
        'footer_more': 'المزيد',
        'footer_contact': 'اتصل',
        'footer_address': 'العنوان',
        'footer_blurb': 'تواصل معنا...',
        'footer_copy': '© 2026 خزانات طبي آباديس. جميع الحقوق محفوظة.',
        'contact_center': 'مركز الاتصال:',
        'email': 'البريد الإلكتروني:',
        'whatsapp': 'واتساب:',
        'instagram': 'إنستغرام:',
        'telegram': 'تلغرام',
        'youtube': 'يوتيوب',
        'facebook': 'فيسبوك',
        'twitter': 'إكس',
        'aparat': 'Aparat',
        'linkedin': 'لينكدإن',
        'threads': 'ثريدز',
        'medium': 'ميديوم',
        'virgool': 'Virgool',
        'pinterest': 'بينترست',
        'addr_hq': 'عنوان المكتب الرئيسي:',
        'addr_factory': 'عنوان المصنع:',
        'addr_hq_val': 'إيران، طهران، قيطريه، شارع أندرزغو، رقم 104، وحدة 2',
        'addr_factory_val': 'إيران، طهران، مدينة شمس آباد الصناعية، بوليفارد غولستان، زقاق غولشان ١٩، رقم ١٧',
        'read_more': 'اقرأ المزيد',
        'back': 'عودة',
        'news_tag': 'خبر',
        'article_tag': 'مقال',
        'search': 'بحث',
        'count_unit': 'مواد',
        'empty': 'لا توجد نتائج.',
        'lb_aria': 'معرض الصور',
        'lb_close': 'إغلاق',
        'lb_prev': 'الصورة السابقة',
        'lb_next': 'الصورة التالية',
    },
}

# Main nav entry: (key, href under lang root, label) or
# (key, href, label, children) where children is a list of (key, href, label).
# About-group children match live abadis-med.com (آشنایی با ما mega / related pages).
NAV = {
    # Identical structure in fa/en/ar (Alireza review): about-group holds customers + dealers;
    # jobs merged into careers; calculator only on home + footer.
    'fa': [
        ('about', 'about/', 'آشنایی با ما', [
            ('about', 'about/', 'درباره آبادیس'),
            ('customers', 'customers/', 'خانواده سبز آبادیس (مشتریان)'),
            ('dealers', 'dealers/', 'لیست نمایندگان'),
            ('sdgs', 'sdgs/', 'توسعه پایدار'),
            ('careers', 'careers/', 'فرصت‌های همکاری'),
        ]),
        ('products', 'products/#by-product', 'محصولات', [
            ('suction-bag', 'products/suction-bag/', 'کیسه های ساکشن'),
            ('stand', 'products/stand/', 'پایه و نگهدارنده'),
            ('filters', 'products/filters/', 'فیلتر'),
            ('suction-tube', 'products/suction-tube/', 'ساکشن تیوب'),
            ('canister', 'products/canister/', 'مخازن و ظروف پزشکی'),
            ('connectors', 'products/connectors/', 'اتصالات و ملزومات ساکشن'),
            ('oral', 'products/oral-hygiene/', 'سواب های دهانی و نگهدارنده'),
            ('waste', 'products/waste-bags/', 'کیسه های تخصصی و مدیریت پسماند'),
        ]),
        ('solutions', 'solutions/', 'راهکارها', [
            ('fluid-management', 'solutions/fluid-management/', 'مدیریت مایعات و ترشحات بیمارستانی'),
            ('airway-care', 'solutions/airway-care/', 'ایمنی و مراقبت از راه هوایی'),
            ('waste-management-pva', 'solutions/waste-management-pva/', 'کنترل آلودگی و مدیریت پسماند', 'آینده'),
        ]),
        ('news', 'news/', 'آخرین اخبار'),
        ('articles', 'articles/', 'مقالات'),
        ('csr', 'csr/', 'مسئولیت اجتماعی'),
        ('export', 'export/', 'صادرات'),
        ('contact', 'contact/', 'ارتباط با ما'),
    ],
    'en': [
        ('about', 'about-us/', 'About us', [
            ('about', 'about-us/', 'About Abadis'),
            ('customers', 'our-customers/', 'Abadis Green Family (Customers)'),
            ('dealers', 'representatives/', 'Representatives'),
            ('sdgs', 'sdgs/', 'SDGs'),
            ('careers', 'collaboration-opportunities/', 'Collaboration opportunities'),
        ]),
        ('products', 'products/#by-product', 'Products', [
            ('canister', 'products/canisters/', 'Medical Canisters'),
            ('connectors', 'products/connections/', 'Connections'),
            ('waste', 'products/specialized-bags-waste-management/', 'Specialized Bags & Waste Management'),
            ('suction-tube', 'suction-tube/', 'Suction tube'),
            ('suction-bag', 'products/suction-bag/', 'Suction Bag'),
            ('stand', 'products/base-and-holder/', 'Base and Holder'),
            ('filters', 'products/filters/', 'Filter'),
            ('oral', 'products/oral-swabs-tube-holders/', 'Oral Swabs & Tube Holders'),
        ]),
        ('solutions', 'solutions/', 'Solutions', [
            ('fluid-management', 'solutions/fluid-management/', 'Hospital Fluid & Secretion Management'),
            ('airway-care', 'solutions/airway-care/', 'Airway Safety & Care'),
            ('waste-management-pva', 'solutions/waste-management-pva/', 'Contamination Control & Waste Management', 'Future'),
        ]),
        ('news', 'latest-news/', 'News'),
        ('articles', 'blog/', 'Articles'),
        ('csr', 'csr/', 'Social Responsibility'),
        ('export', 'export/', 'Export'),
        ('contact', 'contact-us/', 'Contact Us'),
    ],
    'ar': [
        # '~' = path from the site root (no Arabic URL on the live site; links to the FA page).
        ('about', 'من-نحن/', 'من نحن', [
            ('about', 'من-نحن/', 'عن آباديس'),
            ('customers', 'customers/', 'عائلة آباديس الخضراء (العملاء)'),
            ('dealers', 'قائمة-الممثلين/', 'قائمة الممثلين'),
            ('sdgs', 'sdgs/', 'التنمية المستدامة'),
            ('careers', 'careers/', 'فرص التعاون'),
        ]),
        ('products', 'منتجات/#by-product', 'المنتجات', [
            ('suction-bag', 'كيس-الشفط/', 'كيس الشفط'),
            ('canister', 'خزانات/', 'خزانات'),
            ('stand', 'تثبیت/', 'تثبیت'),
            ('connectors', 'الوصلات/', 'الوصلات'),
            ('filters', 'الفلتر/', 'الفلتر'),
            ('suction-tube', 'أنبوب-الشفط/', 'أنبوب الشفط'),
            ('oral', 'نظافة-الفم/', 'مسحات الفم وحاملات الأنبوب'),
            ('waste', 'أكياس-متخصصة-وإدارة-النفايات/', 'أكياس متخصصة وإدارة النفايات'),
        ]),
        ('solutions', 'الحلول/', 'الحلول', [
            ('fluid-management', 'الحلول/fluid-management/', 'إدارة السوائل والإفرازات في المستشفى'),
            ('airway-care', 'الحلول/airway-care/', 'سلامة الطريق الهوائي والعناية به'),
            ('waste-management-pva', 'الحلول/waste-management-pva/', 'السيطرة على التلوث وإدارة النفايات', 'مستقبل'),
        ]),
        ('news', 'الاخبار/', 'الاخبار'),
        ('articles', 'articles/', 'المقالات'),
        ('csr', 'csr/', 'المسؤولية الاجتماعية'),
        ('export', 'export/', 'التصدير'),
        ('contact', 'اتصل-بنا/', 'اتصل بنا'),
    ],
}


def nav_flat(nav, footer=False):
    """Flatten NAV entries to (key, href, label) for footer / cur matching.

    Product and solution children stay in the header dropdown only. The footer
    keeps one link for each parent so the column does not grow by twelve items.
    """
    out = []
    for item in nav:
        k, h, l = item[0], item[1], item[2]
        kids = item[3] if len(item) > 3 else None
        out.append((k, h, l))
        if not kids or (footer and k in ('products', 'solutions')):
            continue
        parent = h.split('#', 1)[0]
        for row in kids:
            ck, ch, cl = row[0], row[1], row[2]
            if ch.split('#', 1)[0] == parent:
                continue
            out.append((ck, ch, cl))
    return out


def nav_keys(nav):
    return {k for k, _, _ in nav_flat(nav)}

SECONDARY = {
    'fa': [
        # Footer column only. Same label as the header submenu (NAV above).
        ('experiences', 'academy/', 'آکادمی آبادیس'),
        ('downloads', 'downloads/', 'مرکز دانلود'),
        ('install', 'install-guide/', 'راهنمای نصب'),
        ('faq', 'faq/', 'پرسش های متداول'),
        # توسعه پایدار stays under آشنایی با ما (header + footer منو). Not repeated here.
        ('calculator', 'calculator/', 'محاسبه‌گر صرفه‌جویی'),
        ('zagros', 'csr/', 'نجات زاگرس'),
        ('brandbook', 'brandbook/', 'کتابچه برند'),
    ],
    'en': [
        ('downloads', 'center-download/', 'Download Center'),
        ('install', 'installation-manual/', 'Installation Manual'),
        ('faq', 'faqs/', 'FAQs'),
        ('calculator', 'calculator/', 'Savings calculator'),
        ('experiences', 'academy/', 'Abadis Academy'),
        ('zagros', 'csr/', 'Save Zagros'),
    ],
    'ar': [
        ('downloads', 'مركز-التنزيل/', 'مركز التنزيل'),
        ('faq', 'پرسش-های-متداول/', 'الأسئلة الشائعة'),
        ('install', 'دليل-التركيب/', 'دليل التركيب'),
        ('calculator', 'الحوسبة/', 'حاسبة التوفير'),
        ('suction', 'كيس-الشفط/', 'كيس الشفط'),
        ('experiences', 'academy/', 'أكاديمية آباديس'),
        ('zagros', 'csr/', 'إنقاذ زاغروس'),
    ],
}

# Pages that exist only in some languages (gaps vs FA redesign)
GAPS = {
    'en_missing': ['careers/jobs (موقعیت‌های شغلی)', 'experiences (تجارب ما)'],
    'ar_missing': [
        'csr', 'sdgs', 'customers (our-customers)', 'careers / collaboration-opportunities',
        'experiences', 'articles/blog',
    ],
}


def load_map():
    return json.load(open(DATA / 'i18n-map.json', encoding='utf-8'))


def strip_tags(h):
    return re.sub(r'\s+', ' ', unescape(re.sub(r'<[^>]+>', ' ', h or ''))).strip()


# Live WP paths that ship under a different local folder (products hub, skipped slugs, FA/EN).
_I18N_HREF_ALIASES = {
    '/en/suction-bag/': 'en/products/suction-bag/',
    '/en/base-and-holder/': 'en/products/base-and-holder/',
    '/en/filters/': 'en/products/filters/',
    '/en/canisters/': 'en/products/canisters/',
    '/en/canister-2/': 'en/products/canisters/',
    '/en/connections/': 'en/products/connections/',
    '/en/products/oral-hygiene/': 'en/products/oral-hygiene/',
    '/en/canister-installation/': 'en/installation-manual/',
    '/en/user-manuals/': 'en/installation-manual/',
    # /en/catalogue/ is its own page (the English catalogue). Do not fold it into the download centre.
    '/arabic/كيسه-ساكشن/': 'arabic/كيس-الشفط/',
    '/arabic/کیسه-ساکشن/': 'arabic/كيس-الشفط/',
    '/arabic/فيلترها/': 'arabic/الفلتر/',
    '/arabic/فیلترها/': 'arabic/الفلتر/',
    '/arabic/الوصلة/': 'arabic/الوصلات/',
    '/arabic/تماس-با-ما/': 'arabic/اتصل-بنا/',
    '/about/': 'about/',
    '/articles/': 'articles/',
    '/calculator/': 'calculator/',
    '/careers/': 'careers/',
    '/contact/': 'contact/',
    '/csr/': 'csr/',
    '/sdgs/': 'sdgs/',
    '/jobs/': 'jobs/',
    '/customers/': 'customers/',
    '/dealers/': 'dealers/',
    '/downloads/': 'downloads/',
    '/faq/': 'faq/',
    '/install-guide/': 'install-guide/',
    '/news/': 'news/',
    '/products/': 'products/',
}

_local_paths_cache = None


def _local_site_paths():
    """Set of site-relative dirs that have index.html (e.g. 'en/about-us/', 'news/1124/')."""
    global _local_paths_cache
    if _local_paths_cache is not None:
        return _local_paths_cache
    from lib import SITE
    found = {''}
    if SITE.is_dir():
        for idx in SITE.rglob('index.html'):
            rel = idx.relative_to(SITE).parent.as_posix()
            found.add('' if rel == '.' else rel.rstrip('/') + '/')
    _local_paths_cache = found
    return found


def _norm_abadis_path(url: str):
    """Return (path_with_slash, fragment) for abadis-med.com URLs, else None."""
    if not url:
        return None
    url = url.strip()
    if url.startswith('//'):
        url = 'https:' + url
    m = re.match(r'^(?:https?:)?//(?:www\.)?abadis-med\.com(/[^?#]*)?(?:\?[^#]*)?(#.*)?$', url, re.I)
    if not m:
        return None
    path = u.unquote(m.group(1) or '/')
    if not path.endswith('/') and '.' not in path.rsplit('/', 1)[-1]:
        path += '/'
    return path, (m.group(2) or '')


def map_i18n_href(url: str, lang: str, prefix: str) -> str | None:
    """Map an abadis-med.com href to a site-relative path, or None to keep as-is.

    Upload images map to the local WebP (every WordPress size variant included).
    PDFs and other wp-content files stay as written. Pages and posts that exist
    under /en/, /arabic/, or FA site paths are rewritten.
    """
    try:
        from lib import local_wp_image
        loc = local_wp_image(url)
    except Exception:
        loc = None
    if loc and loc.get('src') and not str(loc['src']).startswith(('http://', 'https://', '//')):
        return (prefix or '') + loc['src']
    parsed = _norm_abadis_path(url)
    if not parsed:
        return None
    path, frag = parsed
    if path.startswith('/wp-content/') or '/wp-content/' in path or path.startswith('/en/wp-content/') or path.startswith('/arabic/wp-content/'):
        return None
    # Drop Elementor junk hashes; keep real in-page anchors
    if frag.startswith('#elementor') or frag in ('#reply-title',):
        frag = ''

    local = None
    locals_ = _local_site_paths()
    root = LANGS.get(lang, LANGS['fa'])['root']
    # Site home on live → language home
    if path == '/':
        local = root
    elif path in _I18N_HREF_ALIASES:
        local = _I18N_HREF_ALIASES[path]
    else:
        cand = path.lstrip('/')  # e.g. en/about-us/
        if cand in locals_:
            local = cand
        elif not path.startswith('/en/') and not path.startswith('/arabic/'):
            # FA or bare path → lib.internal (PAGE_MAP / POST_MAP)
            try:
                from lib import internal
                hit = internal('https://abadis-med.com' + path)
            except Exception:
                hit = None
            if hit is not None:
                local = hit
            elif cand in locals_:
                local = cand
            elif root and (root + cand) in locals_:
                # bare EN/AR slug without lang prefix
                local = root + cand

    if local is None and root:
        trial = root + path.lstrip('/')
        if trial in locals_:
            local = trial
    if local is None:
        return None
    if local == '':
        href = prefix if prefix else './'
    else:
        href = prefix + local
    if frag and '#' not in href:
        href += frag
    return href


def _ensure_img_alt(tag: str, lang: str) -> str:
    """Add a descriptive alt when the attribute is missing entirely."""
    if re.search(r'\balt\s*=', tag, re.I):
        return tag
    title = re.search(r'\btitle=(["\'])(.*?)\1', tag, re.I)
    aria = re.search(r'\baria-label=(["\'])(.*?)\1', tag, re.I)
    alt = ''
    if title and title.group(2).strip():
        alt = title.group(2).strip()
    elif aria and aria.group(2).strip():
        alt = aria.group(2).strip()
    else:
        # Derive from filename when possible
        src = re.search(r'\bsrc=(["\'])(.*?)\1', tag, re.I)
        if src:
            base = u.unquote(src.group(2).rstrip('/').rsplit('/', 1)[-1])
            base = re.sub(r'\.[a-z0-9]+$', '', base, flags=re.I)
            base = re.sub(r'[-_]+', ' ', base).strip()
            if base and base.lower() not in ('dummy', 'placeholder', 'image', 'img'):
                alt = base
        if not alt:
            alt = {
                'en': 'Abadis Med',
                'ar': 'آبادیس مد',
                'fa': 'مخازن طبی آبادیس',
            }.get(lang, 'Abadis Med')
    alt_esc = alt.replace('&', '&amp;').replace('"', '&quot;')
    if tag.endswith('/>'):
        return tag[:-2] + f' alt="{alt_esc}" />'
    if tag.endswith('>'):
        return tag[:-1] + f' alt="{alt_esc}">'
    return tag + f' alt="{alt_esc}"'


def meta_description(title: str, excerpt_html: str, content_html: str = '', lang: str = 'fa') -> str:
    """Non-empty meta description: excerpt → content lead → title."""
    def scrub(s: str) -> str:
        s = re.sub(r'\[[^\]]+\]', ' ', s or '')  # strip WP/Avia shortcodes
        s = strip_tags(s)
        s = re.sub(r'[\xa0\s]+', ' ', s).strip(' \t\n\r\u200c·-|')
        return s
    d = scrub(excerpt_html or '')
    if len(d) < 12:
        d = scrub(content_html or '')
    if len(d) < 12:
        brand = LANGS.get(lang, LANGS['fa'])['brand']
        d = f'{strip_tags(title)} — {brand}'.strip(' —')
    return d[:180]


def clean_html(html: str, lang: str = 'en', prefix: str = '../') -> str:
    if not html:
        return ''
    h = html
    from lib import localize_abadis_upload_urls
    h = localize_abadis_upload_urls(h, prefix)
    # R-010 / R-011 / R-013: Aparat's embed is a script tag. Turn it into an iframe
    # before scripts are stripped, so an AR posts rebuild keeps the video.
    def _aparat_iframe(m):
        code = m.group(1)
        return (f'<div class="video-frame"><iframe src="https://www.aparat.com/video/video/embed/videohash/{code}/vt/frame" '
                f'title="Aparat" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe></div>')
    h = re.sub(
        r'<script\b[^>]*\bsrc=["\']https://www\.aparat\.com/embed/([^?"\']+)[^"\']*["\'][^>]*>\s*</script>',
        _aparat_iframe,
        h,
        flags=re.I,
    )
    h = re.sub(r'<script\b[^>]*>.*?</script>', '', h, flags=re.S | re.I)
    h = re.sub(r'<style\b[^>]*>.*?</style>', '', h, flags=re.S | re.I)
    h = re.sub(r'<noscript\b[^>]*>.*?</noscript>', '', h, flags=re.S | re.I)
    h = re.sub(r'<!--.*?-->', '', h, flags=re.S)
    h = re.sub(r'\sstyle=(["\'])(.*?)\1', '', h, flags=re.I | re.S)
    h = re.sub(r'\sdata-(?:elementor|settings|widget_type|id|model-cid)[^=]*=(["\'])(.*?)\1', '', h, flags=re.I)
    h = re.sub(r'\sclass=(["\'])([^"\']*elementor[^"\']*)\1', '', h, flags=re.I)
    h = re.sub(r'\sclass=(["\'])\s*\1', '', h)
    # WP sometimes wraps address fragments as http://no.105/ — unwrap to plain text
    h = re.sub(
        r'<a\b[^>]*\bhref=(["\'])https?://no\.\d+/?\1[^>]*>(.*?)</a>',
        r'\2',
        h,
        flags=re.I | re.S,
    )
    # Phone numbers mis-linked as http://02192001017 → tel:02192001017
    h = re.sub(
        r'\bhref=(["\'])https?://(0\d{6,14})\1',
        r'href=\1tel:\2\1',
        h,
        flags=re.I,
    )
    h = re.sub(r'\sdata-wplink-url-error=(["\'])[^"\']*\1', '', h, flags=re.I)

    def href_sub(m):
        q, url = m.group(1), m.group(2)
        new = map_i18n_href(unescape(url), lang, prefix)
        if new is None:
            return m.group(0)
        return f'href={q}{new}{q}'

    h = re.sub(
        r'''\bhref=(["'])((?:https?:)?//(?:www\.)?abadis-med\.com[^"']*)\1''',
        href_sub,
        h,
        flags=re.I,
    )

    def img_sub(m):
        return _ensure_img_alt(m.group(0), lang)

    h = re.sub(r'<img\b[^>]*>', img_sub, h, flags=re.I)
    h = re.sub(r'<video\b[^>]*>\s*</video>', '', h, flags=re.I)
    from lib import restore_recovered_media
    return restore_recovered_media(h).strip()


def asset_prefix(lang: str, depth: int) -> str:
    """Relative prefix from a page at `depth` folders under site/ to site root assets."""
    # depth 0 = site/index.html → ''
    # depth 1 = site/about/ → '../'
    # For en/about-us/ depth=2 → '../../'
    root = LANGS[lang]['root']
    # pages live under root; depth includes root segments
    return '../' * depth


def depth_for(rel: str) -> int:
    rel = rel.strip('/')
    if not rel or rel.endswith('.html') and '/' not in rel:
        return 0
    # en/about-us/index.html → 2
    parts = pathlib.PurePosixPath(rel).parts
    # drop index.html
    parts = [p for p in parts if p != 'index.html']
    return len(parts)


# Switcher-only targets. hreflang_links() reads i18n-map.json and must not
# gain fa/en/ar tags from these. Live FA folders use the Persian slugs.
_SWITCHER_FA = {
    'sdgs/': 'توسعه-پایدار/',
    'csr/': 'مسئولیت-اجتماعی/',
    'articles/': 'مقالات/',
    'customers/': 'مشتریان-ما/',
    'careers/': 'فرصت-های-همکاری/',
    'export/': 'export/',
    'green-family-map/': 'green-family-map/',
    'academy/': 'academy/',
}


def switcher_html(lang: str, fa_path: str, p: str) -> str:
    """Language switcher: FA · EN · AR with full-name title/aria-label. No target=_blank."""
    m = load_map()
    key = fa_path if fa_path.endswith('/') or fa_path == '' else fa_path + '/'
    if key == '/':
        key = ''
    entry = dict(m.get(key) or {})
    # legacy: older map pointed sdgs/ FA at csr/; keep fallback if map entry missing
    if not entry and key == 'sdgs/':
        entry = dict(m.get('sdgs/') or m.get('csr/') or {})
    if key in _SWITCHER_FA and 'fa' not in entry:
        entry['fa'] = _SWITCHER_FA[key]
    if not entry and key in _SWITCHER_FA:
        entry = {
            'fa': _SWITCHER_FA[key],
            'en': 'en/' + key,
            'ar': 'arabic/' + key,
        }
    defaults = {'fa': '', 'en': 'en/', 'ar': 'arabic/'}
    strict = False
    if not entry and key not in _SWITCHER_FA:
        try:
            from en_seo import switcher_entry
            got = switcher_entry(key)
        except Exception:
            got = None
        if got:
            entry = got
            strict = True
        elif key and key not in m:
            # A post with no translation must not send the switcher to the archive.
            entry = {lang: key}
            strict = True
    labels = {'fa': 'FA', 'en': 'EN', 'ar': 'AR'}
    names = {'fa': 'فارسی', 'en': 'English', 'ar': 'العربية'}
    parts = []
    shown = [code for code in ('fa', 'en', 'ar') if not strict or code in entry]
    for i, code in enumerate(shown):
        if i:
            parts.append('<span class="lang-sep" aria-hidden="true">·</span>')
        rel = entry.get(code) if code in entry else None
        if rel is None:
            rel = defaults[code]
        href = p + rel
        if not href:
            href = './'
        cur = ' aria-current="true"' if code == lang else ''
        hl = LANGS[code]['lang']
        name = escape(names[code])
        parts.append(
            f'<a class="lang-link" href="{href}" hreflang="{hl}" lang="{hl}" '
            f'title="{name}" aria-label="{name}"{cur}>{labels[code]}</a>'
        )
    return f'<nav class="lang-switch" aria-label="{escape(LANGS[lang]["lang_aria"])}">{"".join(parts)}</nav>'


def canonical_href(site_path: str) -> str:
    """Final production URL. FA lives at the domain root; EN is /en/; AR is /arabic/."""
    path = (site_path or '').split('#', 1)[0].split('?', 1)[0].strip()
    path = path.lstrip('/')
    if path.endswith('index.html'):
        path = path[:-len('index.html')]
    if path and not path.endswith('/'):
        path += '/'
    return SITE_ORIGIN + '/' + path


# When INDEXABLE is False (preview), keep pages out of Google. Production
# omits robots meta so pages are indexable by default.
ROBOTS_META = (
    ''
    if INDEXABLE
    else (
        '<!-- TODO(launch): remove this robots meta when the site is published on '
        'https://abadis-med.com/ -->\n'
        '<meta name="robots" content="noindex, nofollow">'
    )
)


def _norm_site_path(site_path: str) -> str:
    path = (site_path or '').split('#', 1)[0].split('?', 1)[0].strip().lstrip('/')
    if path.endswith('index.html'):
        path = path[:-len('index.html')]
    if path and not path.endswith('/'):
        path += '/'
    return path


def translation_entry(site_path: str):
    """i18n-map entry whose fa/en/ar path is this page, or None."""
    path = _norm_site_path(site_path)
    for entry in load_map().values():
        for code in ('fa', 'en', 'ar'):
            rel = entry.get(code)
            if rel is not None and _norm_site_path(rel) == path:
                return entry
    return None


def hreflang_links(site_path: str) -> list:
    """Reciprocal absolute alternates for a page that has another language.

    Returns [] when the page is not in the translation map, or only one language
    exists (nothing to reciprocate). Every language version of the same entry
    gets the same list, including x-default = the FA URL.

    Pair rows in hreflang_pairs.csv win over the section map, so a news post
    does not inherit /en/latest-news/ or /en/blog/.
    """
    try:
        from en_seo import links_for_path
        decided = links_for_path(site_path)
    except Exception:
        decided = None
    if decided is not None:
        return decided
    entry = translation_entry(site_path)
    if not entry:
        return []
    tags = []
    for code, hreflang in (('fa', 'fa-IR'), ('en', 'en'), ('ar', 'ar')):
        rel = entry.get(code)
        if rel is None:
            continue
        tags.append((hreflang, canonical_href(rel)))
    if len(tags) < 2:
        return []
    fa_rel = entry.get('fa')
    if fa_rel is not None:
        tags.append(('x-default', canonical_href(fa_rel)))
    return tags


def hreflang_tags(fa_path: str, p: str = '', canonical_path=None) -> str:
    """Absolute hreflang on https://abadis-med.com/, matching canonicals.

    Uses the page's own canonical path so a news post does not inherit the
    news-index alternates. `p` is unused (kept for callers).
    """
    path = canonical_path if canonical_path is not None else fa_path
    if path is None:
        return ''
    return '\n'.join(
        f'<link rel="alternate" hreflang="{hl}" href="{href}">'
        for hl, href in hreflang_links(path)
    )


# Alternates as shipped at f74c11d4e. These pages lost them after that commit.
# Suction-bag's English alternate is the same URL that commit published.
# The maintenance article had no alternates there; these match its English pair.
RESTORE_HREFLANG = {
    'academy/': (
        '<link rel="alternate" hreflang="fa-IR" href="https://abadis-med.com/academy/">\n'
        '<link rel="alternate" hreflang="en" href="https://abadis-med.com/en/academy/">\n'
        '<link rel="alternate" hreflang="ar" href="https://abadis-med.com/arabic/academy/">\n'
        '<link rel="alternate" hreflang="x-default" href="https://abadis-med.com/academy/">'
    ),
    'en/academy/': (
        '<link rel="alternate" hreflang="fa-IR" href="https://abadis-med.com/academy/">\n'
        '<link rel="alternate" hreflang="en" href="https://abadis-med.com/en/academy/">\n'
        '<link rel="alternate" hreflang="ar" href="https://abadis-med.com/arabic/academy/">\n'
        '<link rel="alternate" hreflang="x-default" href="https://abadis-med.com/academy/">'
    ),
    'arabic/academy/': (
        '<link rel="alternate" hreflang="fa-IR" href="https://abadis-med.com/academy/">\n'
        '<link rel="alternate" hreflang="en" href="https://abadis-med.com/en/academy/">\n'
        '<link rel="alternate" hreflang="ar" href="https://abadis-med.com/arabic/academy/">\n'
        '<link rel="alternate" hreflang="x-default" href="https://abadis-med.com/academy/">'
    ),
    'contact/': (
        '<link rel="alternate" hreflang="fa-IR" href="https://abadis-med.com/contact/">\n'
        '<link rel="alternate" hreflang="en" href="https://abadis-med.com/en/contact-us/">\n'
        '<link rel="alternate" hreflang="ar" href="https://abadis-med.com/arabic/اتصل-بنا/">\n'
        '<link rel="alternate" hreflang="x-default" href="https://abadis-med.com/contact/">'
    ),
    'products/suction-bag/': (
        '<link rel="alternate" hreflang="fa-IR" href="https://abadis-med.com/products/suction-bag/">\n'
        '<link rel="alternate" hreflang="en" href="https://abadis-med.com/products/suction-bag/">\n'
        '<link rel="alternate" hreflang="ar" href="https://abadis-med.com/arabic/كيس-الشفط/">\n'
        '<link rel="alternate" hreflang="x-default" href="https://abadis-med.com/products/suction-bag/">'
    ),
    'ضدعفونی-و-نگهداری-دستگاه-ساکشن-بیمارستانی-راهکارهای-افزایش-طول-عمر-دستگاه/': (
        '<link rel="alternate" hreflang="fa-IR" href="https://abadis-med.com/ضدعفونی-و-نگهداری-دستگاه-ساکشن-بیمارستانی-راهکارهای-افزایش-طول-عمر-دستگاه/">\n'
        '<link rel="alternate" hreflang="en" href="https://abadis-med.com/en/suction-machine-maintenance-disinfection/">\n'
        '<link rel="alternate" hreflang="x-default" href="https://abadis-med.com/ضدعفونی-و-نگهداری-دستگاه-ساکشن-بیمارستانی-راهکارهای-افزایش-طول-عمر-دستگاه/">'
    ),
    'محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/': (
        '<link rel="alternate" hreflang="fa-IR" href="https://abadis-med.com/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/">\n'
        '<link rel="alternate" hreflang="en" href="https://abadis-med.com/en/products/specialized-bags-waste-management/">\n'
        '<link rel="alternate" hreflang="ar" href="https://abadis-med.com/arabic/أكياس-متخصصة-وإدارة-النفايات/">\n'
        '<link rel="alternate" hreflang="x-default" href="https://abadis-med.com/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/">'
    ),
    'en/products/specialized-bags-waste-management/': (
        '<link rel="alternate" hreflang="fa-IR" href="https://abadis-med.com/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/">\n'
        '<link rel="alternate" hreflang="en" href="https://abadis-med.com/en/products/specialized-bags-waste-management/">\n'
        '<link rel="alternate" hreflang="ar" href="https://abadis-med.com/arabic/أكياس-متخصصة-وإدارة-النفايات/">\n'
        '<link rel="alternate" hreflang="x-default" href="https://abadis-med.com/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/">'
    ),
    'arabic/أكياس-متخصصة-وإدارة-النفايات/': (
        '<link rel="alternate" hreflang="fa-IR" href="https://abadis-med.com/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/">\n'
        '<link rel="alternate" hreflang="en" href="https://abadis-med.com/en/products/specialized-bags-waste-management/">\n'
        '<link rel="alternate" hreflang="ar" href="https://abadis-med.com/arabic/أكياس-متخصصة-وإدارة-النفايات/">\n'
        '<link rel="alternate" hreflang="x-default" href="https://abadis-med.com/محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/">'
    ),
}


def _restore_key(rel: str) -> str:
    rel = (rel or '').replace('\\', '/').strip()
    if rel.startswith('/'):
        rel = rel[1:]
    if rel.endswith('index.html'):
        rel = rel[:-len('index.html')]
    rel = rel.strip('/')
    return (rel + '/') if rel else ''


def restore_hreflang_html(html: str, rel: str) -> str:
    """Put the f74c11d4e alternates back. Does not change the canonical."""
    block = RESTORE_HREFLANG.get(_restore_key(rel))
    if not block or block in html:
        return html
    html = re.sub(
        r'[ \t]*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*/?>\n?',
        '',
        html,
    )
    if re.search(r'<link rel="canonical" href="[^"]*">', html):
        return re.sub(
            r'(<link rel="canonical" href="[^"]*">)',
            r'\1\n' + block,
            html,
            count=1,
        )
    return html.replace('</head>', block + '\n</head>', 1)


def fa_path_from_site_rel(rel: str) -> str:
    """Best-effort FA path key for a generated page relative path."""
    rel = rel.replace('\\', '/').lstrip('./')
    if rel.endswith('index.html'):
        rel = rel[:-10]
    if not rel or rel == '/':
        return ''
    if not rel.endswith('/'):
        rel += '/'
    # strip en/ arabic/
    if rel.startswith('en/'):
        # reverse lookup
        m = load_map()
        for k, v in m.items():
            if v.get('en') == rel:
                return k
        return ''
    if rel.startswith('arabic/'):
        m = load_map()
        for k, v in m.items():
            if v.get('ar') == rel:
                return k
        return ''
    return rel
