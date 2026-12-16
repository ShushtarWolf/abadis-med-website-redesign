"""Generate site/index.html — Zagros hero + about / why / calculator / news / articles / customers."""
from lib import PAGES, esc, fa, SITE
import pages_dial
from layout import page, section_mark
from render import picture
import pages_posts

# Verbatim home copy (from live / prior home — do not invent)
ABOUT_P = ('پس از سال ها برنامه ریزی و ادامه دادن جریان ایجاد شده و با پویایی و تغییرات سیستم مدیریتی '
           'در سال ۲۰۱۷ شرکت دانش بنیان مخازن طبی آبادیس را بنا نهادیم تا هم تولید کیسه ساکشن یکبار مصرف آبادیس را '
           'آغاز کنیم و هم با اهداف خود در حوزه کنترل عفونت بیمارستانی و تجهیزات پزشکی گام های محکم تری برداریم ؛ '
           'و فهمیدیم که ما برای اثر گذاری آمده ایم…')
GOALS = [
    '۱. مدیریت بهینه زباله‌های عفونی و مایع بیمارستانی',
    '۲. کاهش و کنترل عفونت‌های ناشی از زباله‌ها و سیالات بیمارستانی',
    '۳. فرهنگ‌سازی برای استفاده حداکثری از راهکارها و محصولات ما در مراکز درمانی و بیمارستان‌ها',
]
FACTORY_LEAD = ('کارخانه دانش‌بنیان تجهیزات پزشکی آبادیس در سال ۱۳۹۷ با بهره‌گیری از پیشرفته‌ترین تجهیزات و '
                'ماشین‌آلات و با همکاری نیروهای متخصص راه‌اندازی شد. این کارخانه با ظرفیت تولید سالانه ۵ میلیون '
                'کیسه ساکشن یکبارمصرف، به‌عنوان بزرگ‌ترین تولیدکننده این محصولات در منطقه خاورمیانه شناخته می‌شود.')
WHY_CHECKS = [
    'کاهش هزینه ها',
    'ارائه محصولات با کیفیت',
    'ارتباط مستمر آبادیس با مراکز درمانی',
    'ارسال رایگان',
    'تحویل در کوتاه ترین زمان ممکن',
]
ZAGROS_LEAD = 'کاشت نهال بلوط در ارتفاعات زاگرس؛ تا مکانی به نام آبادیس و به یاد صنعت سلامت کشور ثبت شود.'
HOME_DESC = ('آبادیس، تولیدکننده دانش‌بنیان تجهیزات پزشکی مصرفی؛ کیسه ساکشن یکبار مصرف، '
             'مخزن، فیلتر و لوله ساکشن برای بیمارستان‌ها و مراکز درمانی در سراسر ایران.')
# Starts with the brand; rendered with brand_suffix=False so layout.head adds no suffix.
# Approved by Hamid, 15 Dec 2026.
HOME_TITLE = 'آبادیس تولید کننده تجهیزات پزشکی مصرفی'
CALC_TEASER = 'جهت محاسبه آنلاین میزان صرفه‌جویی در مصرف آب و زباله‌های عفونی مرکز خود می‌توانید روی دکمه زیر کلیک نمایید.'
# Live home counters (abadis-med.com, read 2026-10-24) still showed 612
# active customers. The redesign publishes the customers-map total: 1,284
# hospitals and surgery centres (iran-hospitals-centers.json).
_STAT_DIGITS = {
    'fa': str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹'),
    'ar': str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'),
}


def active_centre_count():
    """Published active-centre figure on the homepage impact stat.

    The customers map is 1,284 hospitals and surgery centres
    (``site/assets/data/iran-hospitals-centers.json`` ``counts.total``:
    1,242 hospitals + 42 surgery centres). Unique names in
    ``site/zagros-names/names.json`` are the Zagros wall list (1,228) and
    must not replace this figure: ``counter-options.js`` writes
    ``data-impact-stat`` over the visible digits when the stat scrolls in.
    """
    import re
    from lib import SITE
    head = (SITE / 'assets/data/iran-hospitals-centers.json').read_text(encoding='utf-8')[:240]
    match = re.search(r'"total"\s*:\s*(\d+)', head)
    if not match:
        raise RuntimeError('iran-hospitals-centers.json is missing counts.total')
    return int(match.group(1))


def fmt_stat(n, lang, decimals=0):
    """Grouped digits: fa ۰٬ en 0, ar ٠. Decimal point stays '.' as on the live counters."""
    sign = '-' if n < 0 else ''
    whole, _, frac = f'{abs(n):.{decimals}f}'.partition('.')
    grouped = f'{int(whole):,}'
    table = _STAT_DIGITS.get(lang)
    if table:
        grouped = grouped.replace(',', '\u066c').translate(table)
        frac = frac.translate(table)
    num = grouped + (('.' + frac) if decimals else '')
    return sign + num


def customers_lead(lang):
    """Intro under the customers heading. The figure stays on one line."""
    n = fmt_stat(active_centre_count(), lang)
    num = f'<span class="cust-count">{esc(n)}</span>'
    if lang == 'en':
        return f'A selection of healthcare-centre logos, out of {num} active treatment centres.'
    if lang == 'ar':
        return f'نماذج من شعارات المراكز الطبية مع آباديس، من أصل {num} مركزًا طبيًا نشطًا.'
    return f'نمونه‌ای از لوگوهای مراکز درمانی همراه آبادیس، از میان {num} مرکز درمانی فعال.'


def customer_logo_items(prefix='', mark_lang=False):
    """Every logo on the customers listing, in source order. None are dropped."""
    items = _B('/مشتریان-ما/')[1]['items']
    logos = []
    for it in items:
        im = next((x for x in it['blocks'] if x['t'] == 'img'), None)
        name = next((x['text'] for x in it['blocks'] if x['t'] == 'h'), '')
        if not im:
            continue
        pic = picture(prefix, im['src'], im.get('alt') or name, 300)
        if not pic:
            continue
        lang = ' lang="fa"' if mark_lang else ''
        logos.append(
            f'<div class="cust-logo" role="group" aria-label="{esc(name)}" title="{esc(name)}"{lang}>{pic}</div>'
        )
    return logos


def customers_marquee(logos, label):
    """One row, duplicated so a CSS translate of -50% loops with no gap."""
    row = ''.join(logos)
    return (
        f'<div class="cust-marquee reveal" data-cust-marquee>'
        f'<div class="cust-marquee-viewport" tabindex="0" role="region" aria-label="{esc(label)}">'
        f'<div class="cust-marquee-track">'
        f'<div class="cust-marquee-set">{row}</div>'
        f'<div class="cust-marquee-set" aria-hidden="true">{row}</div>'
        f'</div></div></div>'
    )


def customers_marquee_script(prefix=''):
    return f'<script src="{prefix}assets/js/customers-marquee.js?v=20261121c" defer></script>\n'


def _impact_rows():
    return [
        (active_centre_count(), 0, {
            'fa': ('تعداد مشتری فعال', 'مرکز درمانی'),
            'en': ('Active Customers', 'treatment centres'),
            'ar': ('عدد العملاء النشطين', 'مركز طبي'),
        }),
        (11112, 0, {
            'fa': ('تعداد کاربر', 'نفر'),
            'en': ('Number Of Users', 'people'),
            'ar': ('عدد المستخدمين', 'شخص'),
        }),
        (98.99, 2, {
            'fa': ('میزان رضایت مشتریان', 'درصد'),
            'en': ('Customer Satisfaction Rate', 'percent'),
            'ar': ('نسبة رضا العملاء', 'بالمائة'),
        }),
        (0.0018, 4, {
            'fa': ('میزان خرابی محصول', 'درصد'),
            'en': ('Product Failure Rate', 'percent'),
            'ar': ('نسبة عيوب المنتج', 'بالمائة'),
        }),
    ]


def impact_stats(lang='fa'):
    bits = []
    for i, (value, decimals, labels) in enumerate(_impact_rows()):
        label, unit = labels[lang]
        shown = fmt_stat(value, lang, decimals)
        raw = f'{value:.{decimals}f}' if decimals else str(int(value))
        bits.append(
            f'<div class="impact-stat reveal" style="--i:{i}">'
            f'<strong><bdi dir="ltr" data-impact-stat="{raw}" data-decimals="{decimals}" data-lang="{lang}">{shown}</bdi></strong>'
            f'<span class="impact-stat-unit">{esc(unit)}</span>'
            f'<span class="impact-stat-label">{esc(label)}</span></div>'
        )
    return f'<div class="impact-stats">{"".join(bits)}</div>'


# Boss order 2026-10-28: title beside the impact statistics, with the note verbatim.
IMPACT_TITLES = {
    'fa': 'اثرگذاری آبادیس',
    'en': 'Abadis Impact',
    'ar': 'أثر آباديس',
}
IMPACT_INFO = {
    'fa': ('این آمار، نمایی از اثرگذاری آبادیس بر پایه داده‌های سامانه‌های MIS، BI و AI شرکت است. '
           'صرفه‌جویی آب، برآوردی از حذف شست‌وشوی مخازن ساکشن است.'),
    'en': ("These statistics represent Abadis's impact based on data from the company's MIS, BI, and AI systems. "
           'Water savings are estimated from eliminating the washing of suction canisters.'),
    'ar': ('تمثل هذه الإحصائيات أثر آباديس استناداً إلى بيانات أنظمة MIS وBI وAI في الشركة. '
           'ويوفر استهلاك المياه تقديراً ناتجاً عن إلغاء غسيل عبوات الشفط.'),
}
IMPACT_INFO_LABEL = {
    'fa': 'توضیح آمار اثرگذاری',
    'en': 'About these impact statistics',
    'ar': 'شرح إحصائيات الأثر',
}


def impact_title(lang):
    """Eyebrow «اثرگذاری آبادیس» plus the ⓘ note. The popover sits outside the wave clip."""
    return (
        f'<div class="impact-title-wrap">'
        f'<p class="eyebrow impact-title">{esc(IMPACT_TITLES[lang])}'
        f'<button type="button" class="impact-info-btn" aria-expanded="false" '
        f'aria-controls="impact-info-tip" aria-label="{esc(IMPACT_INFO_LABEL[lang])}">'
        f'<span aria-hidden="true">ⓘ</span></button></p>'
        f'<p class="impact-info-tip" id="impact-info-tip" role="tooltip" hidden>{esc(IMPACT_INFO[lang])}</p>'
        f'</div>'
    )


def _B(path):
    return PAGES[path]['blocks']


def zagros_hero(img_base):
    """Full-viewport Zagros scroll scene (shared assets under site/csr/img/hero/)."""
    b = img_base.rstrip('/') + '/'
    return f'''  <div class="zh-track" id="hero" data-img-base="{esc(b)}">
    <div class="zh-stage" id="zhStage">
      <div class="zh-bg" aria-hidden="true">
        <picture>
          <source type="image/webp" srcset="{b}bg-dry-1280.webp 1280w, {b}bg-dry.webp 1920w" sizes="(max-aspect-ratio: 16/9) 177.78vh, 100vw">
          <img class="zh-bg-layer zh-bg-dry" src="{b}bg-dry.jpg" srcset="{b}bg-dry-1280.jpg 1280w, {b}bg-dry.jpg 1920w" sizes="(max-aspect-ratio: 16/9) 177.78vh, 100vw" alt="" width="1920" height="1080" decoding="async" fetchpriority="high">
        </picture>
        <picture>
          <source type="image/webp" srcset="{b}bg-mid-1280.webp 1280w, {b}bg-mid.webp 1920w" sizes="(max-aspect-ratio: 16/9) 177.78vh, 100vw">
          <img class="zh-bg-layer zh-bg-mid" src="{b}bg-mid.jpg" srcset="{b}bg-mid-1280.jpg 1280w, {b}bg-mid.jpg 1920w" sizes="(max-aspect-ratio: 16/9) 177.78vh, 100vw" alt="" width="1920" height="1080" decoding="async">
        </picture>
        <picture>
          <source type="image/webp" srcset="{b}bg-green-1280.webp 1280w, {b}bg-green.webp 1920w" sizes="(max-aspect-ratio: 16/9) 177.78vh, 100vw">
          <img class="zh-bg-layer zh-bg-green" src="{b}bg-green.jpg" srcset="{b}bg-green-1280.jpg 1280w, {b}bg-green.jpg 1920w" sizes="(max-aspect-ratio: 16/9) 177.78vh, 100vw" alt="" width="1920" height="1080" decoding="async">
        </picture>
      </div>
      <div class="zh-spots" id="zhSpots" aria-hidden="true"></div>
      <div class="zh-canister" id="zhCanister" aria-hidden="true">
        <span class="zh-canister-glow"></span>
        <picture>
          <source type="image/webp" srcset="{b}canister.webp">
          <img src="{b}canister.png" alt="" width="399" height="900" decoding="async">
        </picture>
      </div>
      <div class="zh-dusk" aria-hidden="true"></div>
      <div class="zh-veil" aria-hidden="true"></div>
      <div class="zh-exit" id="zhExit" aria-hidden="true"></div>
      <div class="zh-hint" id="zhHint" aria-hidden="true"><i></i></div>
    </div>
  </div>'''


# Verbatim from the live abadis-med.com home hero (Revolution Slider slide 1: title image + 3 cert buttons).
LIVE_HERO_H1 = 'شرکت دانش بنیان مخازن طبی آبادیس'


HERO_H1 = 'پیشرو در کنترل عفونت و مدیریت مایعات بیمارستانی'
HERO_SUB_LIVE = 'نخستین و بزرگ‌ترین تولیدکننده دانش‌بنیان کیسه‌های ساکشن یکبارمصرف مدار بسته و فیلترهای قطع‌کننده جریان در ایران؛ حذف عفونت متقاطع، شست‌وشوی مخازن و سرریز مایعات در ۱٬۲۸۴ مرکز درمانی در سراسر ۳۱ استان کشور.'
# Provable from abadis-med.com: certificates (hero slider) + sizes/filters (product page)
HERO_SUB = 'دارای گواهی‌های IMED، ISO و CE؛ کیسه ساکشن در حجم‌های ۱، ۲ و ۳ لیتری با فیلتر هیدروفوبیک، دوئال و مکانیکی.'
CATALOGUE = 'https://abadis-media.storage.iran.liara.site/wp-content/uploads/2024/12/%DA%A9%D8%A7%D8%AA%D8%A7%D9%84%D9%88%DA%AF-%D8%AC%D8%A7%D9%85%D8%B9-%D8%A2%D8%A8%D8%A7%D8%AF%DB%8C%D8%B3.pdf'


def or_hero(media, zagros='csr/img/hero/'):
    """Above the fold (brief §2): product first. Real Abadis product photo over the graded
    operating-room clip; headline, one provable sub-line, two CTAs, certificate chips."""
    m = media.rstrip('/') + '/'
    return f'''  <section class="home-or home-or--product" id="intro" aria-label="معرفی محصول آبادیس">
    <div class="home-or-media" aria-hidden="true">
      <img class="home-or-fill" src="{m}hero-or-zagros-poster.jpg?v=20261028f" alt="" width="640" height="1214" decoding="async" fetchpriority="high">
      <video class="home-or-video" id="homeOrVideo" autoplay muted loop playsinline webkit-playsinline disablepictureinpicture disableremoteplayback preload="metadata" tabindex="-1" aria-hidden="true" poster="{m}hero-or-zagros-poster.jpg?v=20261028f">
        <source src="{m}hero-or-zagros.mp4?v=20261028f" type="video/mp4">
      </video>
      <div class="home-or-veil"></div>
    </div>
    <div class="wrap home-hero-grid">
      <div class="home-hero-copy">
        <h1>{esc(HERO_H1)}</h1>
        <p class="home-hero-sub">{esc(HERO_SUB)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="{esc(CATALOGUE)}" target="_blank" rel="noopener" data-track="catalogue_download" data-track-label="home_hero_catalogue">دریافت کاتالوگ</a>
          <a class="btn btn-ghost" href="export/#quote" data-track="contact_click" data-track-label="home_hero_quote">درخواست قیمت / همکاری صادراتی</a>
        </div>
      </div>
      <figure class="home-hero-product">
        <img src="assets/img/p/hero-bags.webp" alt="کیسه ساکشن یکبار مصرف ۱ و ۲ لیتری آبادیس" width="555" height="554" decoding="async" fetchpriority="high">
      </figure>
    </div>
  </section>'''


def trust_section():
    """Trust evidence right after the hero: the three certificates (opens the lightbox)."""
    certs = [('گواهی IMED', 'assets/img/certs/cert-imed.webp', 1131, 1600),
             ('گواهی ISO', 'assets/img/c/19ffe783abd3-1600.webp', 1108, 1523),
             ('گواهی CE', 'assets/img/certs/cert-ce.webp', 1163, 1600)]
    cards = ''.join(
        f'<a class="card cert-card reveal" href="{h}" data-gallery="home-certs" data-w="{w}" data-h="{hh}">'
        f'<img src="{h}" alt="{esc(t)} مخازن طبی آبادیس" width="{w}" height="{hh}" loading="lazy" decoding="async"><strong>{esc(t)}</strong></a>'
        for t, h, w, hh in certs)
    return f'''  <section class="section" id="trust">
    <div class="wrap">
      <div class="section-head reveal"><p class="eyebrow">اعتماد</p><h2>گواهی‌ها و استانداردها</h2></div>
      <div class="grid g-3 cert-grid">{cards}</div>
    </div>
  </section>'''


USES = ['اتاق عمل', 'CCU/ICU', 'اورژانس', 'NICU/PICU', 'ریه و آندوسکوپی', 'گوارش', 'عفونی', 'بخش زنان', 'بخش مردان', 'ECT']


def uses_specs_section():
    uses = ''.join(f'<li>{esc(u)}</li>' for u in USES)
    rows = [('ظرفیت', '۱، ۲ و ۳ لیتر'), ('فیلتراسیون', 'هیدروفوبیک، دوئال و مکانیکی'),
            ('ویژگی‌ها', 'پودر ژل‌کننده، جلوگیری از سرریز مایعات، سیستم حفاظت از ساکشن مرکزی'),
            ('سازگاری', 'کلیه دستگاه‌های ساکشن پرتابل و سانترال'),
            ('نصب', 'تکی و سری روی پایه ثابت (دیواری) و پرتابل — نصب و خدمات پس از فروش رایگان')]
    body = ''.join(f'<tr><th scope="row">{esc(k)}</th><td>{esc(v)}</td></tr>' for k, v in rows)
    return f'''  <section class="section section--alt" id="uses">
    <div class="wrap split">
      <div class="reveal">
        <p class="eyebrow">کاربردها</p>
        <h2>کاربرد در بخش‌های بیمارستان</h2>
        <ul class="checks use-list" style="margin-top:16px">{uses}</ul>
        <p style="margin-top:18px"><a class="more-link" href="products/">همهٔ محصولات ←</a></p>
      </div>
      <div class="reveal">
        <p class="eyebrow">مشخصات</p>
        <h2>کیسه ساکشن یکبار مصرف</h2>
        <table class="spec-table" style="margin-top:14px"><tbody>{body}</tbody></table>
        <p style="margin-top:14px"><a class="more-link" href="products/suction-bag/#specs">مشخصات کامل و کد محصولات ←</a></p>
      </div>
    </div>
  </section>'''


def experiences_teaser():
    out = []
    cur = None
    for b in _B('/تجارب-ما/'):
        if b['t'] == 'h':
            cur = [b['text'], '']; out.append(cur)
        elif b['t'] == 'html' and cur:
            cur[1] += b['html']
    from lib import strip_tags
    cards = ''.join(
        f'<a class="card teaser reveal" href="academy/#experiences"><span class="tag">تجربهٔ مشتری</span><h3>{esc(t)}</h3>'
        f'<p>{esc(strip_tags(h)[:150])}…</p></a>' for t, h in out[:3])
    return f'''  <section class="section section--alt" id="experiences">
    <div class="wrap">
      <div class="section-head reveal"><p class="eyebrow">تجربه‌ها</p><h2>تجارب ما</h2>
        <p><a class="more-link" style="margin:0" href="academy/#experiences">همهٔ تجربه‌ها ←</a></p></div>
      <div class="grid g-3">{cards}</div>
    </div>
  </section>'''


DOCS = [('https://abadis-media.storage.iran.liara.site/wp-content/uploads/2024/12/%DA%A9%D8%A7%D8%AA%D8%A7%D9%84%D9%88%DA%AF-%D8%AC%D8%A7%D9%85%D8%B9-%D8%A2%D8%A8%D8%A7%D8%AF%DB%8C%D8%B3.pdf', 'کاتالوگ جامع آبادیس'),
        ('https://abadis-media.storage.iran.liara.site/wp-content/uploads/2022/12/suction-bag-catalog-Fa.pdf', 'کاتالوگ کیسه ساکشن'),
        ('https://abadis-media.storage.iran.liara.site/wp-content/uploads/2022/12/Filter-catalog-Fa.pdf', 'کاتالوگ فیلترها'),
        ('https://abadis-media.storage.iran.liara.site/wp-content/uploads/2026/01/%DA%A9%D8%A7%D8%AA%D8%A7%D9%84%D9%88%DA%AF-%D8%B3%D8%A7%DA%A9%D8%B4%D9%86-%D8%AA%DB%8C%D9%88%D8%A8-1.pdf', 'کاتالوگ ساکشن تیوب')]


def docs_section():
    links = ''.join(f'<a href="{esc(h)}" target="_blank" rel="noopener" data-track="catalogue_download">{esc(t)} (PDF)</a>' for h, t in DOCS)
    return f'''  <section class="section" id="docs">
    <div class="wrap">
      <div class="section-head reveal"><p class="eyebrow">اسناد فنی</p><h2>کاتالوگ‌ها و راهنماها</h2></div>
      <div class="doc-links reveal">{links}<a href="install-guide/">راهنمای نصب</a><a href="faq/">پرسش‌های متداول</a><a href="downloads/">مرکز دانلود</a></div>
    </div>
  </section>'''


def about_section():
    goals = ''.join(f'<li>{esc(g)}</li>' for g in GOALS)
    return f'''  <section class="section section--alt" id="about">
    <div class="wrap split">
      <div class="reveal">
        <p class="eyebrow">آشنایی با ما</p>
        <h2>درباره ما</h2>
        <div class="prose" style="margin-top:14px">
          <p>{esc(ABOUT_P)}</p>
        </div>
        <p style="margin-top:18px"><a class="more-link" href="about/">بیشتر درباره آبادیس ←</a></p>
      </div>
      <div class="reveal">
        <h3 style="font-weight:900;font-size:1.2rem">اهداف ما</h3>
        <ul class="goals">{goals}</ul>
      </div>
    </div>
  </section>'''


def why_section():
    checks = ''.join(f'<li>{esc(c)}</li>' for c in WHY_CHECKS)
    return f'''  <section class="section deep" id="why">
    <div class="wrap split">
      <div class="reveal">
        <p class="eyebrow">کارخانه · اثرگذاری</p>
        <h2>چرا آبادیس</h2>
        <p style="margin-top:12px">{esc(FACTORY_LEAD)}</p>
        <ul class="checks" style="margin-top:22px">{checks}</ul>
      </div>
      <div class="media-frame reveal"><video class="media-video" aria-hidden="true" autoplay muted loop playsinline webkit-playsinline disablepictureinpicture disableremoteplayback preload="metadata" tabindex="-1" poster="assets/media/or-poster.jpg">
        <source src="assets/media/or-mosaic.mp4" type="video/mp4">
      </video></div>
    </div>
    <div class="wrap" style="margin-top:28px">
      <div class="grid g-3">
        <div class="card stat reveal"><strong>+۱٬۰۰۰</strong><span>همراه با بیش از ۱٬۰۰۰ مرکز درمانی در سطح کشور</span></div>
        <div class="card stat reveal"><strong>۵ میلیون</strong><span>ظرفیت تولید سالانه کیسه ساکشن یکبارمصرف</span></div>
        <div class="card stat reveal"><strong>۱۳۹۷</strong><span>راه‌اندازی کارخانه دانش‌بنیان آبادیس</span></div>
      </div>
    </div>
  </section>'''


def calculator_section():
    return f'''  <section class="section section--alt" id="calculator">
    <div class="wrap">
      <div class="home-calc reveal">
        <div>
          <p class="eyebrow">محاسبه‌گر</p>
          <h2>محاسبه‌گر صرفه‌جویی</h2>
          <p>{esc(CALC_TEASER)}</p>
        </div>
        <a class="btn btn-primary" href="calculator/">محاسبه‌گر</a>
      </div>
    </div>
  </section>'''


def _teasers(cat, n=3):
    pages_posts.prepare()
    tag = pages_posts.TAG[cat]
    combined = (
        [('miss', m) for m in pages_posts.MISSING if m['cat'] == cat]
        + [('post', x) for x in pages_posts.POSTS if x['cat'] == cat]
    )
    combined.sort(key=lambda t: t[1]['date'], reverse=True)
    out = []
    for kind, x in combined[:n]:
        if kind == 'miss':
            out.append(
                f'<a class="card teaser reveal" href="{esc(x["url"])}" target="_blank" rel="noopener">'
                f'<span class="tag">{esc(tag)}</span><h3>{esc(x["t"])}</h3></a>'
            )
        else:
            r = pages_posts.thumb('', x)
            ph = (f'<span class="teaser-ph"><img src="{r["src"]}" width="{r["w"]}" height="{r["h"]}" alt="{esc(x["t"])}" loading="lazy" decoding="async"></span>' if r else '')
            out.append(
                f'<a class="card teaser reveal{" has-ph" if r else ""}" href="{esc(x["rel"])}">{ph}'
                f'<span class="tag">{esc(tag)}</span><h3>{esc(x["t"])}</h3></a>'
            )
    return ''.join(out)


def news_section():
    return f'''  <section class="section" id="news">
    <div class="wrap">
      <div class="section-head reveal"><p class="eyebrow">اخبار</p><h2>آخرین اخبار</h2>
        <p><a class="more-link" style="margin:0" href="news/">همهٔ اخبار ←</a></p></div>
      <div class="grid g-3">{_teasers('news')}</div>
    </div>
  </section>'''


def articles_section():
    return f'''  <section class="section section--alt" id="articles">
    <div class="wrap">
      <div class="section-head reveal"><p class="eyebrow">مقالات</p><h2>مقالات</h2>
        <p><a class="more-link" style="margin:0" href="articles/">همهٔ مقالات ←</a></p></div>
      <div class="grid g-3">{_teasers('articles')}</div>
    </div>
  </section>'''


def customers_section():
    logos = customer_logo_items('')
    return f'''  <section class="section" id="customers">
    <div class="wrap">
      <div class="section-head reveal"><h2>مشتریان</h2>
        <p>{customers_lead('fa')}</p></div>
      {customers_marquee(logos, 'نمونهٔ مشتریان')}
      <p class="home-logo-cta reveal"><a class="btn btn-ghost" href="customers/">مشاهدهٔ فهرست مشتریان</a></p>
    </div>
  </section>'''



# ---------------------------------------------------------------- Alireza review (Oct 2026) home
# Live abadis-med.com home, re-read 2026-10-14 (verbatim)
LIVE_ABOUT = ('شرکت دانش‌بنیان مخازن طبی آبادیس با تکیه بر دانش روز و ارائه محصولات و راهکارهای نوآورانه در مدیریت '
              'سیالات و زباله‌های عفونی بیمارستانی، گام‌های موثری در راستای کنترل عفونت‌های بیمارستانی و دستیابی به توسعه پایدار '
              'برداشته است. هدف ما اثرگذاری واقعی در بهبود سلامت مراکز درمانی و حفاظت از محیط زیست است.')
LIVE_VALUES = [('کاهش هزینه‌ها', 'کاهش هزینه‌های مربوط به مواد شست‌و‌شو، مصرف آب، برق و منابع انسانی'),
               ('مدیریت زباله‌های بیمارستانی و عفونی', 'باعث جمع‌آوری بهتر زباله‌های مایع و عفونی می‌گردد.'),
               ('بازیافت پذیر', 'باعث کاهش حجم زباله‌های بیمارستانی و حفظ محیط‌زیست می‌گردد.'),
               ('استفاده آسان', 'حذف فعالیت‌های مربوط به شست‌و‌شوی مخازن و استفاده راحت برای جمع‌آوری ضایعات حین عمل')]
SLOGAN = ['ما به اندازه یک سرانگشت اثر می‌گذاریم،', 'به شما', 'به طبیعت', 'به جهان']
import hashlib as _hl
# Files in assets/img/live/ are md5(the original abadis-med.com URL)[:10].
# Hashing the Liara bucket host (1b9af9e6ea) named files that were never saved,
# so the 9 Dec rebuild (b5971052e) wrote an empty membership row.
_UP = 'https://abadis-med.com/wp-content/uploads/'
MEMBERSHIP_URLS = [_UP + '2023/03/' + x for x in ('Template_0000_1-2-copy.webp', 'Template_0000_logo2-copy.webp', 'Template_0000_main-logo-copy.webp',
                   'Template_0000s_0000_logo_1-1-1-copy.webp', 'Template_0001_ISCC1-copy.webp', 'Template_0004_2-copy.webp', 'Template_0006_download-copy.webp')] + \
                  [_UP + '2023/12/-صنعت-و-معدن-جوانان-ایران-e1702381162586.png', _UP + '2023/12/مجمع-خیرین-صنف-تجهیزات-پزشکی.png']
MEMBERSHIPS = [_hl.md5(x.encode()).hexdigest()[:10] for x in MEMBERSHIP_URLS]   # downloaded by /tmp/dl.py naming (md5[:10])


def _live(name):
    return f'assets/img/live/{name}.webp'


def hero_v2(prefix=''):
    """Full-bleed clinical nurse video hero (Option M-H1 — NO boxed frame around video)."""
    p = prefix
    ico_hosp = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/><path d="M9 18v.01"/></svg>'
    ico_shld = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>'
    ico_drop = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>'
    return f'''  <section class="hx hx--fullbleed" data-tone="dark" id="intro" aria-label="پیشرو در کنترل عفونت و مدیریت مایعات بیمارستانی">
    <div class="mh-bg-media" aria-hidden="true" style="background-image:url('{p}assets/media/hero-nurse-main-1-poster.jpg?v=20261029a')">
      <video class="mh-bg-video is-playing" autoplay muted loop playsinline webkit-playsinline disablepictureinpicture disableremoteplayback preload="auto" tabindex="-1" aria-hidden="true" poster="{p}assets/media/hero-nurse-main-1-poster.jpg?v=20261029a">
        <source src="{p}assets/media/hero-nurse-main-1.mp4?v=20261029a" type="video/mp4">
      </video>
      <div class="mh-bg-veil"></div>
    </div>
    <div class="wrap mh-hero-inner">
      <div class="mh-copy">
        <p class="mh-eyebrow">شرکت دانش‌بنیان مخازن طبی آبادیس</p>
        <h1>{esc(HERO_H1)}</h1>
        <p class="slogan" aria-label="حفاظت مطمئن از پرستاران و کادر درمان، ایمنی پایدار اتاق عمل و بخش‌های ویژه در ۱٬۲۸۴ مرکز درمانی در ۳۱ استان کشور">
          <span class="slogan-line" style="--i:0">حفاظت مطمئن از پرستاران و کادر درمان</span>
          <span class="slogan-line" style="--i:1">ایمنی پایدار اتاق عمل و بخش‌های ویژه</span>
          <span class="slogan-line" style="--i:2">حذف عفونت متقاطع و شست‌وشوی مخازن</span>
          <span class="slogan-line" style="--i:3">در ۱٬۲۸۴ مرکز درمانی در ۳۱ استان کشور</span>
        </p>
        <p class="hx-sub">{esc(HERO_SUB_LIVE)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="{esc(CATALOGUE)}" target="_blank" rel="noopener" data-track="catalogue_download" data-track-label="home_hero_catalogue">دریافت کاتالوگ</a>
          <a class="btn btn-ghost" href="{p}export/#quote" data-track="contact_click" data-track-label="home_hero_quote">درخواست قیمت / همکاری صادراتی</a>
        </div>
      </div>
      <div class="mh-kpi-row">
        <div class="mh-kpi-card"><span class="mh-kpi-ico">{ico_hosp}</span><div><strong>۱٬۲۸۴ مرکز درمانی فعال</strong><span>پوشش سراسری در تمام ۳۱ استان کشور</span></div></div>
        <div class="mh-kpi-card"><span class="mh-kpi-ico">{ico_shld}</span><div><strong>۹۹.۹۹۹٪ راندمان فیلتراسیون</strong><span>حفاظت کامل از کادر درمان و وکیوم مرکزی</span></div></div>
        <div class="mh-kpi-card"><span class="mh-kpi-ico">{ico_drop}</span><div><strong>بیش از ۱۲ میلیون لیتر</strong><span>صرفه‌جویی سالانه در مصرف آب بیمارستانی</span></div></div>
      </div>
    </div>
  </section>'''


def about_v2():
    goals = ''.join(f'<li>{esc(g)}</li>' for g in GOALS)
    return f'''  <section class="section" id="about">
    <div class="wrap split">
      <div class="reveal">
        <p class="eyebrow">آشنایی با ما</p>
        <h2>درباره مجموعه دانش بنیان آبادیس بیشتر بدانید ...</h2>
        <p style="margin-top:12px;text-align:justify">{esc(LIVE_ABOUT)}</p>
        <h3 style="font-weight:900;font-size:1.1rem;margin-top:18px">اهداف ما:</h3>
        <ul class="goals">{goals}</ul>
        <p style="margin-top:18px"><a class="more-link" href="about/">بیشتر بخوانید ←</a></p>
      </div>
      <figure class="video-slot reveal" data-video-slot="home-about">
        <img src="{_live('86201b7b17')}" alt="کارخانه دانش‌بنیان تجهیزات پزشکی آبادیس" width="1024" height="576" loading="lazy" decoding="async">
        <figcaption>جای ویدیوی معرفی آبادیس (فایل ویدیو در انتظار)</figcaption>
      </figure>
    </div>
  </section>'''


# Approved scroll-growth emblem (animator/logo-scroll, animation B) plus the living loop
# and T1 slogan wipe. The SVG is the complete static mark: logo-scroll.js hides and draws
# it only when GSAP loaded and motion is allowed.
IMPACT_MARK = (
    '<svg class="impact-mark logo-grow" aria-hidden="true" focusable="false" viewBox="60 -10 760 820" xmlns="http://www.w3.org/2000/svg">'
    '<g fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round">'
    '<path class="leaf l0" pathLength="1" d="M400 625 C380 520 300 440 185 470"/>'
    '<path class="leaf l1" pathLength="1" d="M405 625 C420 480 500 390 612 378"/>'
    '<path class="leaf l2" pathLength="1" d="M395 615 Q350 560 262 522"/>'
    '<path class="leaf l3" pathLength="1" d="M410 612 Q450 530 528 500"/>'
    '<path class="stem" pathLength="1" d="M405 625 L405 75"/>'
    '<path class="br b0" style="--i:0" pathLength="1" d="M405 140 L447 93"/>'
    '<path class="br b1" style="--i:1" pathLength="1" d="M405 205 L350 150"/>'
    '<path class="br b2" style="--i:2" pathLength="1" d="M405 285 L465 230"/>'
    '<path class="br b3" style="--i:3" pathLength="1" d="M405 330 L322 248"/>'
    '<path class="br b4" style="--i:4" pathLength="1" d="M405 395 L485 325"/>'
    '<path class="br b5" style="--i:5" pathLength="1" d="M405 455 L318 378"/>'
    '<path class="arc a0 inner" style="--i:0" pathLength="1" d="M225 248 A228 228 0 1 0 555 245"/>'
    '<path class="arc a1 mid" style="--i:1" pathLength="1" d="M210 160 A307 307 0 0 0 112 525"/>'
    '<path class="arc a2 mid" style="--i:2" pathLength="1" d="M603 183 A304 304 0 0 1 390 708"/>'
    '<path class="arc a3 outer" style="--i:3" pathLength="1" d="M392 18 A386 386 0 0 0 185 728"/>'
    '<path class="arc a4 outer" style="--i:4" pathLength="1" d="M535 45 A386 386 0 0 1 725 212"/>'
    '<path class="arc a5 outer" style="--i:5" pathLength="1" d="M775 402 A383 383 0 0 1 390 782"/>'
    '</g><g fill="currentColor">'
    '<circle class="dot bd" style="--i:0;transform-origin:447px 93px" cx="447" cy="93" r="20"/>'
    '<circle class="dot bd" style="--i:1;transform-origin:350px 150px" cx="350" cy="150" r="20"/>'
    '<circle class="dot bd" style="--i:2;transform-origin:465px 230px" cx="465" cy="230" r="20"/>'
    '<circle class="dot bd" style="--i:3;transform-origin:322px 248px" cx="322" cy="248" r="20"/>'
    '<circle class="dot bd" style="--i:4;transform-origin:485px 325px" cx="485" cy="325" r="20"/>'
    '<circle class="dot bd" style="--i:5;transform-origin:318px 378px" cx="318" cy="378" r="20"/>'
    '<circle class="dot ad inner" style="--i:0;transform-origin:225px 248px" cx="225" cy="248" r="20"/>'
    '<circle class="dot ad inner" style="--i:1;transform-origin:555px 245px" cx="555" cy="245" r="20"/>'
    '<circle class="dot ad mid" style="--i:2;transform-origin:210px 160px" cx="210" cy="160" r="20"/>'
    '<circle class="dot ad mid" style="--i:3;transform-origin:112px 525px" cx="112" cy="525" r="20"/>'
    '<circle class="dot ad mid" style="--i:4;transform-origin:603px 183px" cx="603" cy="183" r="20"/>'
    '<circle class="dot ad mid" style="--i:5;transform-origin:390px 708px" cx="390" cy="708" r="20"/>'
    '<circle class="dot ad outer" style="--i:6;transform-origin:392px 18px" cx="392" cy="18" r="20"/>'
    '<circle class="dot ad outer" style="--i:7;transform-origin:185px 728px" cx="185" cy="728" r="20"/>'
    '<circle class="dot ad outer" style="--i:8;transform-origin:535px 45px" cx="535" cy="45" r="20"/>'
    '<circle class="dot ad outer" style="--i:9;transform-origin:725px 212px" cx="725" cy="212" r="20"/>'
    '<circle class="dot ad outer" style="--i:10;transform-origin:775px 402px" cx="775" cy="402" r="20"/>'
    '<circle class="dot ad outer" style="--i:11;transform-origin:390px 782px" cx="390" cy="782" r="20"/>'
    '</g></svg>'
)
GSAP_SRC = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js'
SCROLL_SRC = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js'


def logo_scroll_css(prefix=''):
    """Slogan T1 overrides. Load after home.css."""
    return f'<link rel="stylesheet" href="{prefix}assets/css/slogan-options.css?v=20261028f">'


def counter_options_css(prefix=''):
    """M2 water counter. Load after home.css."""
    return f'<link rel="stylesheet" href="{prefix}logo-scroll/counter-options.css?v=20261121a">'


def counter_options_script(prefix=''):
    """Replaces home-impact.js. The formula lives in the script; the card only sets data-counter."""
    return f'<script src="{prefix}logo-scroll/counter-options.js?v=20261121a" defer></script>\n'


def logo_scroll_scripts(prefix='', existing=''):
    """GSAP 3.12.5 + ScrollTrigger + logo-scroll.js + slogan-options.js.
    Skip GSAP when the page already loads it. Never emit a second GSAP tag."""
    tags = []
    low = existing.lower()
    if 'gsap.min.js' not in low and 'gsap@' not in low:
        tags.append(f'<script src="{GSAP_SRC}" defer></script>')
    if 'scrolltrigger' not in low:
        tags.append(f'<script src="{SCROLL_SRC}" defer></script>')
    if 'logo-scroll.js' not in existing:
        tags.append(f'<script src="{prefix}assets/js/logo-scroll.js?v=20261028f" defer></script>')
    if 'slogan-options.js' not in existing:
        tags.append(f'<script src="{prefix}assets/js/slogan-options.js?v=20261028f" defer></script>')
    return ('\n'.join(tags) + '\n') if tags else ''


def impact_section():
    lines = ''.join(f'<span class="slogan-line" style="--i:{i}">{esc(t)}</span>' for i, t in enumerate(SLOGAN))
    return f'''  <section class="section deep impact" id="impact">
    <div class="wrap">
      <div class="impact-inner">
      <div class="impact-slogan reveal">
        {IMPACT_MARK}
        <p class="slogan" aria-label="{esc(' '.join(SLOGAN))}">{lines}</p>
      </div>
      <div class="impact-counter reveal" data-impact-counter data-counter="m2">
        {section_mark('', 'impact', 'sec-mark--lg')}
        {impact_title('fa')}
        <p class="eyebrow impact-now">اثر آبادیس، همین حالا</p>
        <strong class="impact-num" aria-live="off">—</strong>
        <span class="impact-unit">لیتر آب صرفه‌جویی‌شده</span>
      </div>
      </div>
      {impact_stats('fa')}
    </div>
  </section>'''


# Strategic collaboration — Goharan Gostar Nadin × Abadis. FA copy is the 1 Dec wording.
# The logo is the local derivative of the archived Group-2.jpg (picture() / best_img). Never a hotlink.
_COLLAB_GOHARAN_IMG = 'https://abadis-med.com/wp-content/uploads/2022/12/Group-2.jpg'
COLLAB = {
    'fa': {
        'aria': 'همکاری راهبردی گوهران گستر نادین و مخازن طبی آبادیس',
        'eb': 'همکاری راهبردی',
        'h2': 'همکاری راهبردی گوهران گستر نادین و مخازن طبی آبادیس',
        'sub': 'از مهندسی مواد تا کاربرد پزشکی',
        'body': (
            'گوهران گستر نادین (GXPORE) و مخازن طبی آبادیس از اردیبهشت ۱۴۰۰ در توسعه محصولات پزشکی، '
            'تحقیق‌وتوسعه و تبادل دانش فنی همکاری می‌کنند. در چارچوب این همکاری، عرضه فیلتر کیسه ساکشن، '
            'فیلتر دیالیز و کیسه لاندری زیست‌تخریب‌پذیر در حوزه پزشکی به‌صورت انحصاری از طریق آبادیس انجام می‌شود.'
        ),
        'img_alt': 'گوهران گستر نادین',
        'href': 'https://goharangostar.com/fa/',
        'link': 'وب‌سایت گوهران گستر نادین',
    },
    'en': {
        'aria': 'Strategic collaboration between Goharan Gostar Nadin and Abadis Medical Reservoirs',
        'eb': 'Strategic collaboration',
        'h2': 'Strategic Collaboration between Goharan Gostar Nadin and Abadis Medical Reservoirs',
        'sub': 'From materials engineering to medical application',
        'body': (
            'Goharan Gostar Nadin (GXPORE) and Abadis Medical Reservoirs have collaborated since Ordibehesht 1400 '
            'on medical product development, research and development, and technical knowledge exchange. '
            'Under this collaboration, supply of suction bag filters, dialysis filters, and biodegradable laundry '
            'bags in the medical field is carried out exclusively through Abadis.'
        ),
        'img_alt': 'Goharan Gostar Nadin',
        'href': 'https://goharangostar.com/',
        'link': 'Goharan Gostar Nadin website',
    },
    'ar': {
        'aria': 'التعاون الاستراتيجي بين گوهران گستر نادين ومخازن طبية آباديس',
        'eb': 'التعاون الاستراتيجي',
        'h2': 'التعاون الاستراتيجي بين گوهران گستر نادين ومخازن طبية آباديس',
        'sub': 'من هندسة المواد إلى التطبيق الطبي',
        'body': (
            'تتعاون شركة گوهران گستر نادين (GXPORE) ومخازن طبية آباديس منذ أرديبهشت ١٤٠٠ في تطوير المنتجات الطبية '
            'والبحث والتطوير وتبادل المعرفة الفنية. وفي إطار هذا التعاون، يتم توفير فلاتر أكياس الشفط وفلاتر '
            'غسيل الكلى وأكياس الغسيل القابلة للتحلل الحيوي في المجال الطبي حصرياً عبر آباديس.'
        ),
        'img_alt': 'گوهران گستر نادين',
        'href': 'https://goharangostar.com/',
        'link': 'موقع گوهران گستر نادين',
    },
}


def strategic_collaboration_section(lang='fa', prefix=''):
    """Goharan × Abadis, after About. FA/EN/AR, as on PR #236, with the approved FA copy."""
    c = COLLAB[lang]
    arrow = ' ←' if lang in ('fa', 'ar') else ' →'
    pic = picture(prefix, _COLLAB_GOHARAN_IMG, c['img_alt'], 600)
    link = (
        f'<a class="more-link" href="{esc(c["href"])}" target="_blank" rel="noopener">'
        f'{esc(c["link"])}{arrow}</a>'
    )
    if pic and 'abadis-med.com/wp-content' not in pic and 'www.abadis-med.com' not in pic:
        side = (
            f'<figure class="reveal">'
            f'<div class="card partner reveal n3-card" style="max-width:22rem;margin-inline:auto">'
            f'<div class="logo-box">{pic}</div></div>'
            f'<p style="margin-top:14px;text-align:center">{link}</p></figure>'
        )
        return f'''  <section class="section section--alt" id="strategic-collaboration" aria-label="{esc(c["aria"])}">
    <div class="wrap split">
      <div class="reveal">
        <p class="eyebrow">{esc(c['eb'])}</p>
        <h2>{esc(c['h2'])}</h2>
        <p class="why-lead">{esc(c['sub'])}</p>
        <div class="prose" style="margin-top:14px"><p style="text-align:justify">{esc(c['body'])}</p></div>
      </div>
      {side}
    </div>
  </section>'''
    return f'''  <section class="section section--alt" id="strategic-collaboration" aria-label="{esc(c["aria"])}">
    <div class="wrap">
      <div class="section-head reveal">
        <p class="eyebrow">{esc(c['eb'])}</p>
        <h2>{esc(c['h2'])}</h2>
        <p class="why-lead">{esc(c['sub'])}</p>
      </div>
      <div class="prose reveal" style="max-width:46rem"><p style="text-align:justify">{esc(c['body'])}</p>
        <p style="margin-top:14px">{link}</p></div>
    </div>
  </section>'''


WHY_SUMMARY_TITLE = 'اثر آبادیس، از محصول تا خدمات'
WHY_SUMMARY_BODY = (
    'آبادیس با طراحی و تولید تجهیزات مصرفی پزشکی و ارائه آموزش و پشتیبانی، همراه مراکز درمانی است. '
    'از کیسه‌های ساکشن یک‌بارمصرف، فیلترها و تیوب‌ها تا تجهیزات مکمل، این مجموعه بر ایمنی، کیفیت، '
    'سهولت استفاده و مصرف بهینه منابع تمرکز دارد؛ همراهی که از شناخت نیاز و انتخاب محصول آغاز می‌شود '
    'و با آموزش و خدمات پس از فروش ادامه می‌یابد.'
)


def why_block(p, eyebrow, title, values, factory, checks, metrics, lang='fa', subtitle='', summary_title=''):
    """Why section: approved W2-2 orbit, then the closing summary block (no checklist)."""
    import w2_orbit
    del values, checks, metrics  # live value cards are the eight orbit nodes; checklist & metrics removed per boss order
    orbit = w2_orbit.widget(lang, 'home', p)
    eb_html = f'<p class="eyebrow">{esc(eyebrow)}</p>' if eyebrow else ''
    sub_html = f'<p class="why-lead">{esc(subtitle)}</p>' if subtitle else ''
    sum_h3 = f'<h3 class="why-summary-title">{esc(summary_title)}</h3>' if summary_title else ''
    return f'''  <section class="section section--alt why-abadis" id="why" data-why-anim>
    <div class="wrap">
      <div class="why-head reveal">
        <img class="why-logo why-logo-light" src="{p}assets/img/icons/Q2-teal.svg" alt="" width="88" height="88">
        <img class="why-logo why-logo-dark" src="{p}assets/img/icons/Q2-dark.svg" alt="" width="88" height="88">
        <div class="section-head has-mark"><div>{eb_html}<h2>{esc(title)}</h2>{sub_html}</div></div>
      </div>
      {orbit}
      <div class="why-summary reveal">
        {sum_h3}
        <p class="why-summary-body">{esc(factory)}</p>
      </div>
    </div>
  </section>'''


def why_v2():
    metrics = []
    return why_block(
        '',
        '',
        'چرا آبادیس اثرگذار است؟',
        LIVE_VALUES,
        WHY_SUMMARY_BODY,
        [],
        metrics,
        lang='fa',
        subtitle='از طراحی و تولید محصولات تا آموزش و پشتیبانی، برای ارتقای ایمنی، بهبود کارایی و پاسخ‌گویی به نیازهای واقعی مراکز درمانی تلاش می‌کنیم.',
        summary_title=WHY_SUMMARY_TITLE,
    )


def products_v2():
    import solutions_arch
    return solutions_arch.home_section('', 'fa')


def quick_links():
    return f'''  <section class="section quick" id="quick" style="padding-block:28px">
    <div class="wrap quick-row">
      <a class="quick-btn" href="calculator/">{section_mark('', 'calculator', 'sec-mark--sm')}محاسبه‌گر صرفه‌جویی</a>
      <a class="quick-btn" href="csr/">{section_mark('', 'zagros', 'sec-mark--sm')}نجات زاگرس</a>
    </div>
  </section>'''


def posts_unified():
    """One «مقاله و اخبار» box: news and articles as horizontal snap rails."""
    import solutions_arch as S
    pages_posts.prepare()

    def pack(cat, n=6):
        items = [x for x in pages_posts.POSTS if x['cat'] == cat][:n]
        html = ''.join(pages_posts.card('', x, from_list=False, tag=pages_posts.TAG[cat]) for x in items)
        label = 'اخبار' if cat == 'news' else 'مقالات'
        return S.carousel(html, len(items), 'قبلی', 'بعدی', label), len(items)

    news_rail, _nn = pack('news')
    art_rail, _na = pack('articles')
    return f'''  <section class="section" id="stories">
    <div class="wrap">
      <div class="section-head reveal"><h2>مقاله و اخبار</h2></div>
      <div class="h-box ps-root" data-ps data-ps-home data-ps-default="news">
        <div class="ps-tabs" role="tablist" aria-orientation="horizontal" aria-label="مقاله و اخبار">
          <a role="tab" id="tab-home-news" href="#news" data-ps-tab="news" aria-selected="true" aria-controls="news">آخرین اخبار</a>
          <a role="tab" id="tab-home-articles" href="#articles" data-ps-tab="articles" aria-selected="false" aria-controls="articles">مقالات</a>
        </div>
        <div class="ps-panel is-default" id="news" role="tabpanel" aria-labelledby="tab-home-news" data-ps-panel="news">{news_rail}</div>
        <div class="ps-panel" id="articles" role="tabpanel" aria-labelledby="tab-home-articles" data-ps-panel="articles" hidden>{art_rail}</div>
        <p class="h-all">
          <a class="btn btn-ghost" data-ps-cta="news" href="news/">مشاهده همه اخبار</a>
          <a class="btn btn-ghost" data-ps-cta="articles" href="articles/" hidden style="display:none">مشاهده همه مقالات</a>
        </p>
      </div>
    </div>
  </section>'''


def membership_orbit(p='', alt='', core=''):
    return '' 


def memberships_section():
    from lib import SITE
    logos = ''.join(f'<li><img src="{_live(n)}" alt="عضویت آبادیس" loading="lazy" decoding="async"></li>'
                    for n in MEMBERSHIPS if (SITE / _live(n)).exists())
    return f'''  <section class="section" id="memberships">
    <div class="wrap">
      <div class="section-head reveal"><p class="eyebrow">نمایندگی‌ها و عضویت‌ها</p><h2>عضویت ها</h2></div>
      <ul class="member-logos reveal">{logos}</ul>
    </div>
  </section>'''


def build(write):
    pages_posts.prepare()
    # Boss order 2026-10-28: products before impact so visitors see what Abadis
    # makes first. hero → about → products → impact → why →
    # calculator / Zagros → news + articles → memberships → customers.
    import fingerprint_hero
    main = '\n'.join([
        fingerprint_hero.hero('', 'fa'),
        about_v2(),
        strategic_collaboration_section('fa', ''),
        products_v2(),
        impact_section(),
        why_v2(),
        quick_links(),
        posts_unified(),
        memberships_section(),
        customers_section(),
    ])
    import w2_orbit
    extra_head = '''<link rel="stylesheet" href="assets/css/home.css?v=20261205dn">
''' + logo_scroll_css('') + '\n' + counter_options_css('') + '\n' + w2_orbit.assets('')
    extra_head += '\n' + fingerprint_hero.head('')
    scripts = fingerprint_hero.scripts('') + logo_scroll_scripts('') + counter_options_script('') + customers_marquee_script('')
    html = page(
        '', None, HOME_TITLE, HOME_DESC, main,
        fa_path='', canonical_path='',
        extra_head=extra_head, scripts=scripts,
        main_class='home-page', body_class='home', lightbox=True,
        html_attrs='data-slogan="t1"', brand_suffix=False,
    )
    write('index.html', html)
