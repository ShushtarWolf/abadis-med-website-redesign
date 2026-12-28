"""B8 Visual Card-Deck Matrix brandbook at /brandbook/."""
import json
import zipfile
from pathlib import Path

from lib import SITE, esc
from layout import page

BRAND = SITE / 'assets' / 'brand'
ASSET_V = '20261227v3'
BRAND_IMAGES = (
    'fingerprint-ridges.svg',
    'fingerprint-white.png',
    'vertical.png',
    'hist-1396.png',
    'hist-1399.png',
    'hist-1401.png',
    'hist-1405.png',
)
LOGOS = [
    ('abadis-logo-teal.svg', SITE / 'assets/img/abadis-logo-teal.svg'),
    ('abadis-logo-white.svg', SITE / 'assets/img/abadis-logo-white.svg'),
    ('abadis-logo-lockup.svg', SITE / 'assets/img/abadis-logo-lockup.svg'),
    ('abadis-logo-teal.png', SITE / 'assets/img/abadis-logo-teal.png'),
    ('abadis-logo.png', SITE / 'assets/img/abadis-logo.png'),
    ('abadis-logo-on-teal.png', SITE / 'assets/img/abadis-logo-on-teal.png'),
]
FONTS = sorted((SITE / 'assets/fonts/kalameh').glob('KalamehWeb-FaNum-*.woff2'))

PALETTE = {
    'primary': '#05686b',
    'complement': '#297873',
    'accent': '#5eead4',
    'deep': '#0b2e32',
    'ink': '#0a2e32',
    'muted': '#4e686b',
    'mint': '#e8f3f3',
    'page': '#f3fafa',
}

DL = '''<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16"/></svg>'''
OK = '''<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>'''
NO = '''<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'''


def _zip(dest: Path, members):
    dest.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(dest, 'w', compression=zipfile.ZIP_DEFLATED) as zf:
        for arc, src in members:
            zf.write(src, arcname=arc)


def write_assets():
    """Pack official logos, Kalameh files, palette, and a combined kit."""
    BRAND.mkdir(parents=True, exist_ok=True)
    palette_path = BRAND / 'abadis-palette.json'
    palette_path.write_text(json.dumps(PALETTE, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    logo_members = [(f'logos/{name}', src) for name, src in LOGOS if src.is_file()]
    font_members = [(f'kalameh/{src.name}', src) for src in FONTS]
    _zip(BRAND / 'abadis-logo-pack.zip', logo_members)
    _zip(BRAND / 'kalameh-fanum.zip', font_members)
    kit = logo_members + font_members + [
        ('palette/abadis-palette.json', palette_path),
    ]
    pdf = BRAND / 'abadis-brandbook.pdf'
    if pdf.is_file():
        kit.append(('brandbook/abadis-brandbook.pdf', pdf))
    _zip(BRAND / 'abadis-brand-kit.zip', kit)
    missing = [name for name, src in LOGOS if not src.is_file()]
    if missing:
        raise SystemExit('brandbook logo missing: ' + ', '.join(missing))
    if len(FONTS) < 6:
        raise SystemExit('brandbook Kalameh files missing')
    if not pdf.is_file():
        raise SystemExit('brandbook PDF missing')
    missing_img = [name for name in BRAND_IMAGES if not (BRAND / name).is_file()]
    if missing_img:
        raise SystemExit('brandbook image missing: ' + ', '.join(missing_img))


def _logo(p, kind, alt, cls='logo'):
    src = {
        'teal': 'abadis-logo-teal.svg',
        'white': 'abadis-logo-white.svg',
    }[kind]
    return f'<img class="{cls}" src="{p}assets/img/{src}?v=20261128c" width="646" height="309" alt="{esc(alt)}">'


def _brand_img(p, name, alt, cls='', width=None, height=None):
    cls_attr = f' class="{cls}"' if cls else ''
    size = ''
    if width:
        size += f' width="{width}"'
    if height:
        size += f' height="{height}"'
    return (
        f'<img{cls_attr} src="{p}assets/brand/{name}?v={ASSET_V}"'
        f'{size} alt="{esc(alt)}">'
    )


def _copy_btn(hex_code, light=False):
    tone = ' bb-copy-light' if light else ''
    return (
        f'<button type="button" class="bb-copy{tone}" data-copy="{hex_code}" '
        f'aria-label="کپی {hex_code}">کپی HEX</button>'
    )


def main_html(p):
    a = p + 'assets/'
    logos = a + 'brand/abadis-logo-pack.zip'
    fonts = a + 'brand/kalameh-fanum.zip'
    pdf = a + 'brand/abadis-brandbook.pdf?v=' + ASSET_V
    kit = a + 'brand/abadis-brand-kit.zip?v=' + ASSET_V
    teal = _logo(p, 'teal', 'مخازن طبی آبادیس')
    white = _logo(p, 'white', 'نسخه سفید نشان آبادیس')
    vertical = _brand_img(p, 'vertical.png', 'لوگوی عمودی آبادیس', 'vert', 700, 937)
    fp = _brand_img(p, 'fingerprint-white.png', 'نشان شعار اثر انگشت و جوانه', '', 558, 565)
    fp_plain = _brand_img(p, 'fingerprint-white.png', '', '', 558, 565)
    return f'''  <div class="bb wrap">
    <section class="bb-hero">
      <div class="bb-hc" data-tone="dark">
        <div class="bb-ring" aria-hidden="true"></div>
        <span class="bb-k">راهنمای هویت بصری مخازن طبی آبادیس</span>
        <h1>کتابچه برند آبادیس مد</h1>
        <p>مرجع رسمی هویت بصری مخازن طبی آبادیس: راهنمای کاربرد نشان تجاری، پالت رنگی، تایپوگرافی کلمه و زبان بصری برای وب، چاپ و فضای سازمانی.</p>
        <a class="bb-bp" href="{kit}" download>{DL}دانلود بسته کامل برند</a>
      </div>
      <div class="bb-hl">
        <div class="bb-st">{teal}</div>
        <div class="bb-cap"><span>نشان رسمی آبادیس</span><span class="ltr" dir="ltr">#05686b</span></div>
      </div>
    </section>
    <div class="bb-qbar" data-tone="dark">
      <div class="bb-qt"><b>دانلود سریع دارایی‌های برند</b><span>همه فایل‌های رسمی در یک نگاه</span></div>
      <a class="bb-qi" href="{logos}" download><div><b>بسته لوگوهای رسمی آبادیس مد</b><span>ZIP</span></div><em>{DL}</em></a>
      <a class="bb-qi" href="{fonts}" download><div><b>خانواده فونت کلمه (ارقام فارسی)</b><span>ZIP</span></div><em>{DL}</em></a>
      <a class="bb-qi" href="{pdf}" download><div><b>کتابچه هویت بصری</b><span>PDF</span></div><em>{DL}</em></a>
      <a class="bb-qi" href="{kit}" download><div><b>بسته دارایی‌های برند</b><span>KIT</span></div><em>{DL}</em></a>
    </div>

    <section class="bb-sec" id="name">
      <div class="bb-sh"><h2>نام آبادیس</h2><span>معنا و روایت پزشک هخامنشی</span></div>
      <div class="name-hero" data-tone="dark">
        <div class="fa">آبادیس</div>
        <div class="en ltr" dir="ltr">ABADIS</div>
      </div>
      <div class="bb-grid" style="margin-top:16px">
        <article class="bb-c bb-s6 name-card">
          <h3>آبادیس در زبان برند</h3>
          <p>«آبادیس» برای ما یادآور آبادانی و رونق است. در زبان برند، با کنار هم گذاشتن «آباد» و «دیس» تصویری از زندگی سالم و طبیعت آباد می‌سازیم.</p>
        </article>
        <article class="bb-c bb-s6 name-card">
          <h3>روایت پزشک هخامنشی</h3>
          <p>در واژه‌نامهٔ آزاد واژه‌یاب، از «آبادیس» به‌عنوان نام یکی از پزشکان دورهٔ هخامنشی یاد شده است. این روایت، نام ما را به پیشینهٔ پزشکی ایران پیوند می‌دهد. برای تأیید تاریخی آن سند مستقلی در دست نیست.</p>
        </article>
        <article class="bb-c bb-s12 name-card">
          <h3>نوشتن نام شرکت</h3>
          <p>در متن رسمی، ابتدا «مخازن طبی آبادیس» و در ادامه «آبادیس» را بنویسید. نام انگلیسی برند را به صورت <span class="ltr" dir="ltr">Abadis Med</span> بنویسید.</p>
        </article>
      </div>
    </section>

    <section class="bb-sec" id="logo">
      <div class="bb-sh"><h2>نشان تجاری</h2><span>نسخه‌ها، حریم امن و قواعد کاربرد</span></div>
      <div class="bb-grid">
        <article class="bb-c bb-s4"><div class="bb-stage bb-st-l">{_logo(p, 'teal', 'لوگوی کامل افقی')}</div><div class="bb-cb"><b>لوگوی کامل افقی</b><p>نسخه اصلی پترول، برای پس‌زمینه سفید و روشن</p></div></article>
        <article class="bb-c bb-s4"><div class="bb-stage bb-st-d" data-tone="dark">{white}</div><div class="bb-cb"><b>نسخه سفید</b><p>برای پس‌زمینه پترول و تیره</p></div></article>
        <article class="bb-c bb-s4"><div class="bb-stage bb-st-l">{vertical}</div><div class="bb-cb"><b>لوگوی عمودی</b><p>نشان در بالا و نام فارسی و انگلیسی زیر آن</p></div></article>
        <article class="bb-c bb-s4"><div class="bb-stage bb-st-g"><div class="bb-cs"><b class="t ltr" dir="ltr">1x</b><b class="r ltr" dir="ltr">1x</b>{_logo(p, 'teal', 'حریم امن نشان', 'logo')}</div></div><div class="bb-cb"><b>حریم امن و حداقل ابعاد</b><p>حداقل ۱۱۰ پیکسل در وب و ۲۵ میلی‌متر در چاپ</p></div></article>
        <article class="bb-c bb-s4 bb-dd bb-ok" data-tone="dark"><span class="bb-tag">{OK}مجاز</span><b>حفظ تناسبات و حریم امن</b><p>استفاده از فایل وکتور اصلی با حفظ تناسبات و حریم امن حداقل <span class="ltr" dir="ltr">1x</span> در چهار طرف.</p><div class="bb-mini">{_logo(p, 'white', 'نمونه کاربرد مجاز نشان')}</div></article>
        <article class="bb-c bb-s4 bb-dd bb-no"><span class="bb-tag">{NO}ممنوع</span><b>کشیدگی یا چرخش</b><p>کشیدگی، فشردگی، چرخش یا افزودن سایه و افکت به نشان.</p><div class="bb-mini">{_logo(p, 'teal', 'نمونه کشیدگی نشان', 'logo bb-stretch')}</div></article>
        <article class="bb-c bb-s4 bb-dd bb-no"><span class="bb-tag">{NO}ممنوع</span><b>رنگ غیرسازمانی</b><p>رنگ‌آمیزی نشان با رنگ‌های خارج از پالت سازمانی.</p><div class="bb-mini">{_logo(p, 'teal', 'نمونه رنگ غیرسازمانی نشان', 'logo bb-gray')}</div></article>
        <article class="bb-c bb-s4 bb-dd bb-no"><span class="bb-tag">{NO}ممنوع</span><b>پس‌زمینه شلوغ</b><p>قرار دادن نشان روی تصاویر شلوغ یا پس‌زمینه با کنتراست پایین.</p><div class="bb-mini bb-busy">{_logo(p, 'teal', 'نمونه نشان روی پس‌زمینه شلوغ', 'logo bb-fade')}</div></article>
        <article class="bb-c bb-s4 name-card"><h3>کاربرد لوگوی عمودی</h3><p>در مکاتبات اداری، روی جلد گزارش و روی وجه عمودی بسته‌بندی از ترکیب عمودی استفاده کنید. نشان و نام شرکت را برای جا شدن در قاب حذف نکنید.</p></article>
      </div>
    </section>

    <section class="bb-sec" id="history">
      <div class="bb-sh"><h2>سیر تغییر لوگو</h2><span>از ۱۳۹۶ تا ۱۴۰۵</span></div>
      <div class="bb-grid">
        <article class="bb-c bb-s6 hist"><div class="pic">{_brand_img(p, 'hist-1396.png', 'لوگوی آبادیس در سال ۱۳۹۶', '', 1360, 1600)}</div><b>۱۳۹۶ / آبی و نارنجی</b><p>کیسه ساکشن یکبارمصرف. نسخه تاریخی، فقط برای نمایش سیر تغییر.</p></article>
        <article class="bb-c bb-s6 hist"><div class="pic">{_brand_img(p, 'hist-1399.png', 'لوگوی آبادیس در سال ۱۳۹۹', '', 668, 668)}</div><b>۱۳۹۹ / آبی و سبز</b><p>همان محصول با رنگ تازه. نسخه تاریخی، فقط برای نمایش سیر تغییر.</p></article>
        <article class="bb-c bb-s6 hist"><div class="pic">{_brand_img(p, 'hist-1401.png', 'لوگوی آبادیس در سال ۱۴۰۱', '', 710, 944)}</div><b>۱۴۰۱ / کنترل عفونت</b><p>معرفی یک خانواده از محصولات. نسخه تاریخی، فقط برای نمایش سیر تغییر.</p></article>
        <article class="bb-c bb-s6 hist"><div class="pic">{_brand_img(p, 'hist-1405.png', 'لوگوی آبادیس در سال ۱۴۰۵', '', 711, 963)}</div><b>۱۴۰۵ / مراقبت ایمن‌تر</b><p>معرفی راهکارهای تخصصی. نشان کنونی برند.</p></article>
      </div>
      <p class="bb-note">هندسه مرکز نشان در چهار نسخه ثابت مانده است. ابتدا رنگ و سپس عبارت انگلیسی دور دایره تغییر کرد. لوگوهای قدیمی فقط به‌عنوان تاریخچه آمده‌اند و جایگزین نشان فعلی نیستند.</p>
    </section>

    <section class="bb-sec" id="color">
      <div class="bb-sh"><h2>پالت رنگی سازمانی</h2><span>خانواده پترول و نعنایی</span></div>
      <div class="bb-grid">
        <article class="bb-c bb-s3 bb-color fp-teal" style="color:#fff" data-tone="dark"><div class="bb-role">اصلی</div><div><div class="bb-hx ltr" dir="ltr">#05686b</div><div class="bb-nm">پترول اصلی برند</div><div class="bb-us">لوگو، دکمه‌های اصلی، تیترهای تاکیدی</div>{_copy_btn('#05686b')}</div></article>
        <article class="bb-c bb-s3 bb-color fp-mid" style="color:#fff" data-tone="dark"><div class="bb-role">مکمل</div><div><div class="bb-hx ltr" dir="ltr">#297873</div><div class="bb-nm">سبز-آبی میانه</div><div class="bb-us">زیرعنوان‌ها، آیکون‌ها، سطوح مکمل</div>{_copy_btn('#297873')}</div></article>
        <article class="bb-c bb-s3 bb-color" style="background:#5eead4;color:#071c1e"><div class="bb-role">تاکیدی</div><div><div class="bb-hx ltr" dir="ltr">#5eead4</div><div class="bb-nm">نعنایی تاکیدی</div><div class="bb-us">برجسته‌سازی روی پس‌زمینه‌های تیره</div>{_copy_btn('#5eead4', light=True)}</div></article>
        <article class="bb-c bb-s3 bb-color fp-dark" style="color:#fff" data-tone="dark"><div class="bb-role">تیره</div><div><div class="bb-hx ltr" dir="ltr">#0b2e32</div><div class="bb-nm">پترول عمیق</div><div class="bb-us">تیترها، نوارهای تیره، فوتر</div>{_copy_btn('#0b2e32')}</div></article>
        <article class="bb-c bb-s3 bb-neu"><div class="bb-nd" style="background:#0a2e32"></div><div><b class="ltr" dir="ltr">#0a2e32</b><span>جوهر متن اصلی — متن اصلی صفحه</span>{_copy_btn('#0a2e32', light=True)}</div></article>
        <article class="bb-c bb-s3 bb-neu"><div class="bb-nd" style="background:#4e686b"></div><div><b class="ltr" dir="ltr">#4e686b</b><span>خاکستری-پترول توضیحی — زیرنویس‌ها و راهنماهای فرعی</span>{_copy_btn('#4e686b', light=True)}</div></article>
        <article class="bb-c bb-s3 bb-neu"><div class="bb-nd" style="background:#e8f3f3"></div><div><b class="ltr" dir="ltr">#e8f3f3</b><span>نعنایی ملایم سطح — تگ‌ها، برچسب‌ها و کارت‌های ثانویه</span>{_copy_btn('#e8f3f3', light=True)}</div></article>
        <article class="bb-c bb-s3 bb-neu"><div class="bb-nd" style="background:#f3fafa"></div><div><b class="ltr" dir="ltr">#f3fafa</b><span>پس‌زمینه روشن صفحه — بستر اصلی صفحات وب</span>{_copy_btn('#f3fafa', light=True)}</div></article>
      </div>
      <p class="bb-status" id="bb-copy-status" role="status" aria-live="polite"></p>
    </section>

    <section class="bb-sec" id="type">
      <div class="bb-sh"><h2>تایپوگرافی کلمه</h2><span>KalamehWeb-FaNum · ارقام فارسی</span></div>
      <div class="bb-grid">
        <article class="bb-c bb-s4 bb-type" data-tone="dark">
          <div>
            <div class="bb-g">کلمه</div>
            <p>تنها فونت رسمی برند؛ فاصله حروف صفر و ارتفاع خط حداقل ۱٫۷.</p>
            <div class="bb-nums"><span class="ltr" dir="ltr">۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹</span></div>
          </div>
          <div class="bb-wl">
            <div style="font-weight:400">Regular</div>
            <div style="font-weight:500">Medium</div>
            <div style="font-weight:600">SemiBold</div>
            <div style="font-weight:700">Bold</div>
            <div style="font-weight:800">ExtraBold</div>
            <div style="font-weight:900">Black</div>
          </div>
        </article>
        <article class="bb-c bb-s8 bb-scale">
          <div class="bb-tr"><div style="font-weight:900;font-size:28px;line-height:1.5">پیشرو در کنترل عفونت بیمارستانی</div><div class="bb-m">تیتر اصلی · <span class="ltr" dir="ltr">Black 900 · ۳۸px</span></div></div>
          <div class="bb-tr"><div style="font-weight:800;font-size:22px;line-height:1.5">مدیریت ایمن مایعات بیمارستانی</div><div class="bb-m">عنوان بخش · <span class="ltr" dir="ltr">ExtraBold 800 · ۲۴px</span></div></div>
          <div class="bb-tr"><div style="font-weight:700;font-size:18px;line-height:1.5">کیسه ساکشن یکبار مصرف آبادیس</div><div class="bb-m">زیرتیتر · <span class="ltr" dir="ltr">Bold 700 · ۱۸px</span></div></div>
          <div class="bb-tr"><div style="font-weight:600;font-size:15px;line-height:1.5">دانلود کاتالوگ محصولات</div><div class="bb-m">دکمه‌ها و منو · <span class="ltr" dir="ltr">SemiBold 600 · ۱۴px</span></div></div>
          <div class="bb-tr"><div style="font-weight:400;font-size:15px;line-height:1.7">شرکت دانش‌بنیان مخازن طبی آبادیس، تولیدکننده ملزومات کنترل عفونت</div><div class="bb-m">متن بدنه · <span class="ltr" dir="ltr">Regular 400 · ۱۵px</span></div></div>
        </article>
      </div>
    </section>

    <section class="bb-sec" id="tone">
      <div class="bb-sh"><h2>زبان بصری و لحن برند</h2><span>اصول تصویربرداری و نوشتار</span></div>
      <div class="bb-grid">
        <article class="bb-c bb-s4 bb-lang"><div class="bb-ic">۰۱</div><b>تصویربرداری روشن و دقیق</b><p>نورپردازی تمیز بالینی، نمایش شفاف محصولات و محیط تولید دانش‌بنیان، بدون فیلترهای اغراق‌شده.</p></article>
        <article class="bb-c bb-s4 bb-lang"><div class="bb-ic">۰۲</div><b>لحن فارسی حرفه‌ای</b><p>نوشتار روان، تخصصی و صمیمی-حرفه‌ای، بدون ایموجی و بدون ادعاهای غیرمستند.</p></article>
        <article class="bb-c bb-s4 bb-lang"><div class="bb-ic">۰۳</div><b>نظم هندسی و سادگی</b><p>خطوط یکنواخت، گوشه‌های ملایم و ساختار شبکه‌ای خوانا بدون جلوه‌های حرکتی اضافی.</p></article>
      </div>
    </section>

    <section class="bb-sec" id="slogan">
      <div class="bb-sh"><h2>نشان شعار</h2><span>اثر انگشت، جوانه و متن دوزبانه</span></div>
      <div class="fp-card" data-tone="dark">
        <p class="slogan">ما به اندازه یک سرانگشت اثر می‌گذاریم</p>
        {fp}
        <p class="sub"><span>به شما</span><span>به طبیعت</span><span>به جهان</span></p>
      </div>
      <div class="bb-grid" style="margin-top:16px">
        <article class="bb-c bb-s6 use"><b>اثر انگشت</b><p>واژهٔ «اثر» دو معنا را به هم وصل می‌کند. خطوط سرانگشت از هر انسان نشانی یگانه به جا می‌گذارند. همان دست با یک انتخاب کوچک می‌تواند بر مراقبت از بیمار اثر بگذارد.</p></article>
        <article class="bb-c bb-s6 use"><b>جوانه</b><p>جوانه‌ای میان خطوط اثر انگشت می‌روید. ساقه و برگ‌ها از طبیعت الهام گرفته‌اند و نشان می‌دهند اثر تصمیم‌های ما، از مصرف آب تا مدیریت پسماند، از اتاق درمان فراتر می‌رود.</p></article>
      </div>
      <div class="banner" data-tone="dark">
        {fp_plain}
        <div><div class="t1">ما به اندازه یک سرانگشت اثر می‌گذاریم</div><div class="t2">به شما، به طبیعت، به جهان</div></div>
      </div>
      <div class="banner en" data-tone="dark">
        <div><div class="t1">Our impact is as gentle as a fingertip</div><div class="t2">on you, on nature, on the world</div></div>
        {fp_plain}
      </div>
      <div class="bb-grid" style="margin-top:16px">
        <article class="bb-c bb-s4 use"><b>به شما</b><p>سلامت و اطمینان، در مرکز تمام انتخاب‌های ما قرار دارند.</p><p>ما برای ایمنی بیمار، آسودگی کادر درمان و ارتقای کیفیت مراقبت تلاش می‌کنیم.</p></article>
        <article class="bb-c bb-s4 use"><b>به طبیعت</b><p>مسئولیت ما به محصولی که تولید می‌کنیم محدود نمی‌شود.</p><p>مصرف بهینه منابع، کاهش اثرات زیست‌محیطی و مدیریت مسئولانه پسماند، بخشی از تصمیم‌های ماست.</p></article>
        <article class="bb-c bb-s4 use"><b>به جهان</b><p>دانش را توسعه می‌دهیم تا مرزهای مراقبت سلامت گسترده‌تر شوند.</p><p>با نوآوری، توسعه فناوری و به‌اشتراک‌گذاری دانش، برای آینده‌ای بهتر در سلامت تلاش می‌کنیم.</p></article>
      </div>
      <p class="bb-band" data-tone="dark">آبادیس در پی آن است که با تکیه بر نوآوری و مسئولیت‌پذیری، به ارتقای سلامت انسان، حفظ طبیعت و ساختن آینده‌ای پایدار کمک کند.</p>
      <p class="bb-note">در نسخه فارسی، نشان شعار سمت چپ نوشته است. در نسخه انگلیسی آن را سمت راست بگذارید. لوگوی شرکت جداگانه و در جایگاه اصلی خود می‌آید.</p>
    </section>
  </div>
'''


SKIP_FOOTER_PREFIXES = (
    'brand/', 'dial-designs/', 'dial-practical/', 'dial-steppers/', 'template-dials/',
    'hero-options/', 'hero-test/', 'home-hero-options/', 'contact-hero-options/',
    'news-hero-options/', 'solutions-hero-options/', 'articles-options/',
    'careers-options/', 'why-abadis-options/', 'zagros-names/', '3d-sketches/',
    'chatbot-demo/', 'preview/', 'products-options/', 'en/', 'arabic/',
)


def refresh_fa_footer_links():
    """Insert the brandbook footer link on existing FA pages without a full rebuild."""
    import re
    n = 0
    for path in SITE.rglob('*.html'):
        rel = path.relative_to(SITE).as_posix()
        if any(rel.startswith(p) for p in SKIP_FOOTER_PREFIXES):
            continue
        html = path.read_text(encoding='utf-8')
        if not re.search(r'<html[^>]*\blang="fa(?:-IR)?"', html):
            continue
        if 'abadis-moved' in html[:800]:
            continue
        if re.search(r'href="[^"]*brandbook/"[^>]*>کتابچه برند', html):
            continue
        m = re.search(
            r'<details class="foot-acc foot-more"[^>]*>.*?<div class="foot-links">\s*(.*?)\s*</div>',
            html, re.S,
        )
        if not m:
            continue
        block = m.group(1)
        if 'نجات زاگرس' not in block:
            continue
        prefix = ''
        am = re.search(r'(?:\.\./)+assets/img/abadis-logo', html)
        if am:
            prefix = re.match(r'(?:\.\./)+', am.group(0)).group(0)
        elif path.parent != SITE:
            depth = len(path.parent.relative_to(SITE).parts)
            prefix = '../' * depth
        current = ' aria-current="page"' if rel == 'brandbook/index.html' else ''
        link = f'<a href="{prefix}brandbook/"{current}>کتابچه برند</a>'
        new_block = block.rstrip() + '\n        ' + link
        html = html[:m.start(1)] + new_block + html[m.end(1):]
        path.write_text(html, encoding='utf-8')
        n += 1
    return n


def build(write):
    write_assets()
    p = '../'
    extra = (
        f'<link rel="stylesheet" href="{p}assets/css/brandbook.css?v=20261228s3">\n'
    )
    scripts = f'<script src="{p}assets/js/brandbook.js?v=20261220b8c" defer></script>\n'
    html = page(
        p, 'brandbook', 'کتابچه برند آبادیس مد',
        'کتابچه برند آبادیس مد: نام آبادیس، نشان تجاری، سیر تغییر لوگو، پالت رنگی، تایپوگرافی کلمه، نشان شعار و دارایی‌های رسمی هویت بصری.',
        main_html(p), fa_path='brandbook/', canonical_path='brandbook/',
        extra_head=extra, scripts=scripts, main_class='bb-page', body_class='bb-body',
    )
    write('brandbook/index.html', html)
    _rewrite_live_links()
    _preserve_main_chrome_and_seo()
    refresh_fa_footer_links()


LIVE_LINKS = {
    '../about/': '../درباره-ما/',
    '../contact/': '../ارتباط-با-ما/',
    '../products/oral-hygiene/': '../محصولات/سواب-های-دهانی-و-نگهدارنده/',
    '../products/waste-bags/': '../محصولات/کیسه-های-تخصصی-و-مدیریت-پسماند/',
    '../products/suction-bag/': '../محصولات/کیسه-ساکشن/',
    '../products/suction-tube/': '../محصولات/ساکشن-تیوب/',
    '../products/connectors/': '../محصولات/اتصالات/',
    '../products/canister/': '../محصولات/مخزن/',
    '../products/filters/': '../محصولات/فیلترها/',
    '../products/stand/': '../محصولات/پایه/',
    '../products/other/': '../محصولات/سایر-محصولات/',
    '../products/': '../محصولات/',
    '../articles/': '../مقالات/',
    '../news/': '../آخرین-اخبار/',
    '../careers/': '../فرصت-های-همکاری/',
    '../calculator/': '../محاسبه-گر/',
    '../csr/': '../مسئولیت-اجتماعی/',
    '../customers/': '../مشتریان-ما/',
    '../dealers/': '../لیست-نمایندگان/',
    '../downloads/': '../کاتالوگ/',
    '../faq/': '../پرسش-های-متداول/',
    '../install-guide/': '../راهنمای-نصب/',
    '../sdgs/': '../توسعه-پایدار/',
}


def _rewrite_live_links():
    path = SITE / 'brandbook' / 'index.html'
    html = path.read_text(encoding='utf-8')
    for old, new in LIVE_LINKS.items():
        html = html.replace(f'href="{old}"', f'href="{new}"')
    path.write_text(html, encoding='utf-8')


def _preserve_main_chrome_and_seo():
    """Keep the live brandbook chrome and Organization JSON-LD after regeneration.

    Current layout.py writes a products parent of ../products/ and a footer with
    data-nosnippet. The brandbook page on main still uses ../products/#by-product
    and a footer without data-nosnippet, so regeneration restores that chrome.
    JSON-LD is normally added by seo_postprocess; scoped brandbook rebuilds must
    write the same Organization block.
    """
    import re
    from seo_postprocess import jsonld, lazy_images

    path = SITE / 'brandbook' / 'index.html'
    html = path.read_text(encoding='utf-8')
    html = re.sub(
        r'(<div class="nav-item has-sub" data-ps-nav="products"><a class="nav-parent" href=")[^"]+(")',
        r'\1../products/#by-product\2',
        html,
        count=1,
    )
    html = html.replace('<footer class="site-footer" data-nosnippet>', '<footer class="site-footer">', 1)
    html = jsonld(html, 'brandbook/index.html')
    html = lazy_images(html)
    path.write_text(html, encoding='utf-8')
