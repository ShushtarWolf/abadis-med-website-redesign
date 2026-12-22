"""About, dealers, contact extras, CSR/SDG extras, calculator, and footer pages."""
import re, json, urllib.parse
from lib import PAGES, SITE, esc, strip_tags, best_img, rewrite_html, href, fa, load
from layout import page, page_hero, section_mark
from render import picture, gallery_link, table, faq_list, aparat, secs, blocks_to_prose

def B(path): return PAGES[path]['blocks']
def ext_attr(ext): return ' target="_blank" rel="noopener"' if ext else ''

# ------------------------------------------------------------------ about
SLOGAN_ABOUT = ['ما به اندازه یک سرانگشت اثر می‌گذاریم،', 'به شما', 'به طبیعت', 'به جهان']   # Abadis-Sign (live)
SLOGAN_ABOUT_I18N = {
    'fa': SLOGAN_ABOUT,
    'en': ['We affect as much as a fingertip', 'To You', 'To Nature', 'To World'],
    'ar': ['نحن نؤثر بقدر طرف إصبع', 'عليك', 'على الطبيعة', 'على العالم'],
}


def _pva(text):
    """Keep the Latin token PVA in its own direction run."""
    return esc(text).replace('PVA', '<bdi dir="ltr">PVA</bdi>')


def about_copy(lang):
    """Verbatim About narrative from abadis-med.com, 2026-10-20. Not the 17 Oct concept notes."""
    return load('about_copy.json')[lang]


def _paras(items):
    return ''.join(f'<p style="text-align:justify">{_pva(x)}</p>' for x in items)


def _colon_items(items):
    bits = []
    for s in items:
        if ': ' in s:
            h, b = s.split(': ', 1)
            bits.append(f'<li><strong>{esc(h)}</strong> — {_pva(b)}</li>')
        else:
            bits.append(f'<li>{_pva(s)}</li>')
    return ''.join(bits)


def _mission_paths(d):
    """Lead, list and close placed after the mission paragraphs. Same p/ul markup as the vision card."""
    extra = d['mission_after']
    items = ''.join(f'<li>{_pva(x)}</li>' for x in extra['items'])
    return _paras([extra['lead']]) + f'<ul>{items}</ul>' + _paras([extra['close']])


def principle_cards(lang):
    """Mission, vision, goals and values, each in its own card. Values use the live «تعهد ما» heading."""
    d = about_copy(lang)
    eyebrows = {
        'fa': ('ماموریت', 'چشم‌انداز', 'اهداف', 'ارزش‌ها', 'چرا آکادمی'),
        'en': ('Mission', 'Vision', 'Goals', 'Values', 'Why the Academy'),
        'ar': ('الرسالة', 'الرؤية', 'الأهداف', 'القيم', 'لماذا الأكاديمية'),
    }[lang]
    academy = next((g for g in d['goals'] if 'Academy' in g or 'آکادمی' in g or 'أكاديمية' in g), d['goals'][0])
    vision = _paras(d['vision']) + f'<ul>{_colon_items(d["pillars"])}</ul>' + _paras(d['vision_close'])
    goals = _paras(d['goals_lead']) + f'<ul>{_colon_items(d["goals"])}</ul>'
    commit = ''.join(f'<li>{esc(x)}</li>' for x in d['commit_items'])
    values = _paras(d['commit_lead']) + f'<ul>{commit}</ul>' + _paras(d['commit_close'])
    bodies = (_paras(d['mission']) + _mission_paths(d), vision, goals, values)
    titles = (d['mission_h'], d['vision_h'], d['goals_h'], d['commit_h'])
    cards = ''.join(
        f'<article class="mv-card prose"><p class="eyebrow">{esc(eyebrows[i])}</p>'
        f'<h3>{esc(titles[i].rstrip(":"))}</h3>{bodies[i]}</article>'
        for i in range(4))
    why = (f'<article class="mv-card prose why-academy" id="why-academy"><p class="eyebrow">{esc(eyebrows[4])}</p>'
           f'<p>{esc(academy)}</p><p><a class="more-link" href="../academy/">{esc(eyebrows[4])}</a></p></article>')
    return f'<div class="mv-grid">{cards}</div>{why}'


def live_intro_html(lang):
    d = about_copy(lang)
    return (
        _paras(d['intro'])
        + principle_cards(lang)
        + f'<h3 style="margin-top:22px">{esc(d["achieve_h"].rstrip(":"))}</h3>'
        + _paras(d['achieve'])
    )


def live_story_html(lang):
    d = about_copy(lang)
    phases = ''.join(
        f'<h3 style="margin-top:18px">{esc(ph["h"])}</h3>' + _paras(ph['p']) for ph in d['phases'])
    return (
        f'<h3>{esc(d["history_h"])}</h3>'
        + _paras(d['history']) + phases + _paras(d['history_close'])
    )


def _strip_liner_bag(body):
    """Drop the old animated liner-bag image column beside History, and empty videos."""
    body = re.sub(
        r'<div data-element_type="widget">\s*<div>\s*<img\b[^>]*ANIMATED-LINER-BAG[^>]*>\s*</div>\s*</div>',
        '',
        body,
    )
    body = re.sub(
        r'<div data-element_type="column">\s*<div>\s*</div>\s*</div>',
        '',
        body,
    )
    body = re.sub(r'<video\b[^>]*>\s*</video>', '', body, flags=re.I)
    return body


def slogan_block(lang):
    lines = SLOGAN_ABOUT_I18N[lang]
    spans = ''.join(
        f'<span class="slogan-line" style="--i:{n}">{esc(x)}</span>' for n, x in enumerate(lines))
    return f'<p class="slogan reveal" aria-label="{esc(" ".join(lines))}">{spans}</p>'


def about_hero_video(p):
    return (
        f'<video class="about-hero-video" autoplay muted loop playsinline webkit-playsinline '
        f'disablepictureinpicture disableremoteplayback preload="metadata" tabindex="-1" aria-hidden="true" '
        f'poster="{p}assets/media/hero-or-zagros-poster.jpg?v=20261028f">'
        f'<source src="{p}assets/media/hero-or-zagros.mp4?v=20261028f" type="video/mp4"></video>'
    )


def about_motion_tags(p):
    """Homepage slogan + emblem scripts for the About hero."""
    from pages_home import logo_scroll_css, logo_scroll_scripts
    return logo_scroll_css(p), logo_scroll_scripts(p)


def about_hero(p, lang, h1_html, crumbs):
    """About hero: poster/video, slogan in header type with motions."""
    return f'''  <section class="page-hero about-hero">
    {about_hero_video(p)}
    <div class="wrap about-hero-grid">
      <div>{crumbs}
        <h1>{h1_html}</h1>
        {slogan_block(lang)}
      </div>
    </div>
  </section>'''


SLOGAN_CUSTOMERS_I18N = {
    'fa': ['همراهی بیش از ۱٬۲۸۴ مرکز درمانی در سراسر ایران،', '۱٬۲۴۲ بیمارستان', '۴۲ مرکز جراحی', 'در ۳۱ استان کشور'],
    'en': ['Trusted by over 1,284 healthcare centers across Iran,', '1,242 Hospitals', '42 Surgery Centers', 'Across All 31 Provinces'],
    'ar': ['برفقة أكثر من ١٬٢٨٤ مركزاً علاجياً في جميع أنحاء إيران،', '١٬٢٤٢ مستشفى', '٤٢ مركز جراحة', 'في ٣١ محافظة'],
}


def customers_slogan_block(lang):
    lines = SLOGAN_CUSTOMERS_I18N[lang]
    spans = ''.join(
        f'<span class="slogan-line" style="--i:{n}">{esc(x)}</span>' for n, x in enumerate(lines))
    return f'<p class="slogan reveal" aria-label="{esc(" ".join(lines))}">{spans}</p>'


def customers_hero_video(p):
    return (
        f'<video class="about-hero-video customers-hero-video" autoplay muted loop playsinline webkit-playsinline '
        f'disablepictureinpicture disableremoteplayback preload="metadata" tabindex="-1" aria-hidden="true" '
        f'poster="{p}assets/media/hero-customers-poster.jpg?v=20261028f">'
        f'<source src="{p}assets/media/hero-customers.mp4?v=20261028f" type="video/mp4"></video>'
    )


def customers_hero(p, lang, h1_html, crumbs):
    """Customers hero: hospital/canister video, slogan in header type with motions."""
    return f'''  <section class="page-hero about-hero customers-hero">
    {customers_hero_video(p)}
    <div class="wrap about-hero-grid">
      <div>{crumbs}
        <h1>{h1_html}</h1>
        {customers_slogan_block(lang)}
      </div>
    </div>
  </section>'''


SLOGAN_SDGS_I18N = {
    'fa': [
        'هم‌سویی با ۷ هدف توسعه پایدار سازمان ملل (UN SDGs)،',
        'صرفه‌جویی سالانه بیش از ۱۲ میلیون لیتر در مصرف آب',
        'کاهش مصرف انرژی و ردپای کربنی',
        'احیای جنگل‌های بلوط زاگرس سبز',
    ],
    'en': [
        'Aligned with 7 UN Sustainable Development Goals (SDGs),',
        'Annual Water Savings of Over 12 Million Liters',
        'Reduced Energy Use & Carbon Footprint',
        'Green Zagros Oak Reforestation',
    ],
    'ar': [
        'التوافق مع ٧ من أهداف التنمية المستدامة للأمم المتحدة (UN SDGs)،',
        'توفير أكثر من ١٢ مليون لتر في استهلاك المياه سنوياً',
        'خفض استهلاك الطاقة والبصمة الكربونية',
        'إحياء غابات بلوط زاغروس الخضراء',
    ],
}


def sdgs_slogan_block(lang):
    lines = SLOGAN_SDGS_I18N[lang]
    spans = ''.join(
        f'<span class="slogan-line" style="--i:{n}">{esc(x)}</span>' for n, x in enumerate(lines))
    return f'<p class="slogan reveal" aria-label="{esc(" ".join(lines))}">{spans}</p>'


def sdgs_hero_video(p):
    return (
        f'<video class="about-hero-video sdgs-hero-video" autoplay muted loop playsinline webkit-playsinline '
        f'disablepictureinpicture disableremoteplayback preload="metadata" tabindex="-1" aria-hidden="true" '
        f'poster="{p}assets/media/hero-sdgs-poster.jpg?v=20261028f">'
        f'<source src="{p}assets/media/hero-sdgs.mp4?v=20261028f" type="video/mp4"></video>'
    )


def sdgs_hero(p, lang, h1_html, crumbs):
    """SDGs hero: Zagros oak sustainability video, slogan in header type with motions."""
    return f'''  <section class="page-hero about-hero sdgs-hero">
    {sdgs_hero_video(p)}
    <div class="wrap about-hero-grid">
      <div>{crumbs}
        <h1>{h1_html}</h1>
        {sdgs_slogan_block(lang)}
      </div>
    </div>
  </section>'''


SLOGAN_CAREERS_I18N = {
    'fa': [
        'جای اثر شما در خانواده سبز آبادیس خالی است',
        'در محیطی علمی، نوآور و دانش‌بنیان،',
        'با فرصت یادگیری مستمر و رشد حرفه‌ای،',
        'برای ارتقای سلامت و بهبود کیفیت زندگی.',
    ],
    'en': [
        'Your impact is waiting in the Abadis Green Family',
        'In a scientific, innovative, knowledge-based environment,',
        'With continuous learning and professional growth,',
        'To advance healthcare and improve quality of life.',
    ],
    'ar': [
        'مكان أثرك بانتظارك في عائلة آباديس الخضراء',
        'في بيئة علمية مبتكرة وقائمة على المعرفة،',
        'مع فرص التعلم المستمر والنمو المهني،',
        'للارتقاء بالصحة وتحسين جودة الحياة.',
    ],
}


def careers_slogan_block(lang):
    lines = SLOGAN_CAREERS_I18N[lang]
    spans = ''.join(
        f'<span class="slogan-line"{" data-rot" if n > 0 else ""} style="--i:{n}">{esc(x)}</span>' for n, x in enumerate(lines))
    return f'<p class="slogan reveal" aria-label="{esc(" ".join(lines))}">{spans}</p>'


def careers_hero_video(p):
    return (
        f'<video class="about-hero-video careers-hero-video" autoplay muted loop playsinline webkit-playsinline '
        f'disablepictureinpicture disableremoteplayback preload="metadata" tabindex="-1" aria-hidden="true" '
        f'poster="{p}assets/media/hero-careers-poster.jpg?v=20261028f">'
        f'<source src="{p}assets/media/hero-careers.mp4?v=20261028f" type="video/mp4"></video>'
    )


def careers_hero(p, lang, h1_html, crumbs):
    """Careers hero: R&D / cleanroom video, slogan in header type with motions."""
    return f'''  <section class="page-hero about-hero careers-hero">
    {careers_hero_video(p)}
    <div class="wrap about-hero-grid">
      <div>{crumbs}
        <h1>{h1_html}</h1>
        {careers_slogan_block(lang)}
      </div>
    </div>
  </section>'''


def apply_live_about(body, lang):
    """Swap the pre-20-Oct mission block and the history/goals block for the live page text.

    Certificate galleries, partners and the team stay in the existing markup so the
    IMED → ثبت اختراع → بهره‌برداری → جوایز و مقالات order is untouched.
    """
    body = _strip_liner_bag(body)
    if lang not in ('en', 'ar'):
        return body
    intro, story = live_intro_html(lang), live_story_html(lang)
    if lang == 'en':
        hist_key = 'History and Background of Abadis Knowledge-Based Group'
        goals_end = 'Promoting Awareness and Maximizing the Use of Our Solutions in Hospitals and Healthcare Centers</li></ol>'
        intro_start, intro_end = '<p>Abadis Med, a', 'Central America'
    else:
        hist_key = 'التاريخ والخلفية لمجموعة'
        goals_end = 'نشر ثقافة الاستخدام الأمثل لحلولنا ومنتجاتنا في المراكز العلاجية والمستشفيات</li></ol>'
        intro_start, intro_end = '<p>شركة مخازن طبية', 'أمريكا الوسطى'
    h = body.find(hist_key)
    g = body.find(goals_end)
    if h >= 0 and g > h:
        start = body.rfind('<p', 0, h)
        end = g + len(goals_end)
        if start >= 0:
            body = body[:start] + story + body[end:]
    a = body.find(intro_start)
    b = body.find(intro_end)
    if a >= 0 and b > a:
        end = body.find('</p>', b)
        if end > a:
            body = body[:a] + intro + body[end + 4:]
    return body
# Team cards: photos only, in the live abadis-med.com order (see team_order.py). Hamid, 2026-11-17.
import team_order

# About «مجوزها و گواهینامه‌ها»: Hamid's order. ISO, CE, export permits and
# industrial-design filings stay inside the nearest group.
CERT_GROUPS = {
    'fa': (('imed', 'IMED'), ('patent', 'ثبت اختراع'), ('operate', 'بهره‌برداری'), ('awards', 'جوایز و مقالات')),
    'en': (('imed', 'IMED'), ('patent', 'Patents'), ('operate', 'Operating license'), ('awards', 'Awards and Articles')),
    'ar': (('imed', 'IMED'), ('patent', 'براءات الاختراع'), ('operate', 'رخصة التشغيل'), ('awards', 'الجوائز والمقالات')),
}

# ICR Verification of Conformity, IGC ISO 13485, and BRSM ISO 13485, shown apart from the other certificates.
STANDARD_CERT_FILES = ('0f5a37b3bc', '4711667d25', 'f703c9a486')
STANDARD_CERT_LABEL = {'fa': 'استانداردها', 'en': 'Standards', 'ar': 'المعايير'}
STANDARD_CERT_CAPTION = {
    'f703c9a486': {
        'fa': 'گواهینامه ISO 13485:2016 — BRSM / NACI',
        'en': 'ISO 13485:2016 certificate — BRSM / NACI',
        'ar': 'شهادة ISO 13485:2016 — BRSM / NACI',
    },
}


def standard_cert_caption(file_id, lang, fallback=''):
    caps = STANDARD_CERT_CAPTION.get(file_id) or {}
    return caps.get(lang) or fallback


def cert_tile_class(file_id):
    return 'cert-tile n3-card cert-tile--landscape' if file_id == 'f703c9a486' else 'cert-tile n3-card'


_CERT_LEAD = {
    'fa': 'همهٔ {} مجوز، گواهینامه و تقدیرنامهٔ منتشرشده در سایت آبادیس.',
    'en': 'All {} licences, certificates and awards published on the Abadis site.',
    'ar': 'جميع التراخيص والشهادات والتقديرات المنشورة على موقع آباديس ({})',
}


def is_standard_cert(url_or_file):
    """True for the ICR and IGC standard certificates."""
    token = (url_or_file or '').lower()
    return any(fid in token for fid in STANDARD_CERT_FILES)


def _cert_count_text(lang, n):
    if lang == 'fa':
        shown = fa(n)
    else:
        shown = str(n)
    return _CERT_LEAD.get(lang, _CERT_LEAD['en']).format(shown)


def standards_group_html(tiles, lang, reveal=False):
    if not tiles:
        return ''
    label = STANDARD_CERT_LABEL.get(lang, STANDARD_CERT_LABEL['en'])
    cls = 'cert-group reveal' if reveal else 'cert-group'
    return (
        f'<div class="{cls}" id="certs-standards"><h3>{esc(label)}</h3>'
        f'<div class="cert-wall cert-wall--standards">{"".join(tiles)}</div></div>'
    )


def _cert_base(url):
    path = urllib.parse.unquote(urllib.parse.urlsplit(url).path)
    return path.rstrip('/').rsplit('/', 1)[-1].lower()


def cert_group(url):
    """Which of the four About certificate groups a file belongs to."""
    b = _cert_base(url)
    if 'bahre' in b or 'operation-license' in b or 'بهره' in b:
        return 'operate'
    if b.startswith('sabte') or b.startswith('patent') or 'tarh-sanati' in b or b.startswith('industrial'):
        return 'patent'
    if (b.startswith('iso') or b.startswith('igc') or b.startswith('ce.') or b == 'ce.jpg'
            or b.startswith('پروانه') or b.startswith('imed') or b.startswith('صادرات')
            or b.startswith('export') or b.startswith('filter-license')):
        return 'imed'
    return 'awards'


def _cert_rank(url):
    """Inside a group: the named documents first, ISO/CE and طرح صنعتی beside them."""
    b = _cert_base(url)
    g = cert_group(url)
    if g == 'imed':
        if b.startswith('imed') or b.startswith('پروانه') or b.startswith('filter-license'):
            return 0
        if b.startswith('iso') or b.startswith('igc'):
            return 1
        if b.startswith('ce.') or b == 'ce.jpg':
            return 2
        return 3
    if g == 'patent' and ('fixator' in b or 'tarh-sanati' in b or b.startswith('industrial')):
        return 1
    return 0


def _ordered_certs(certs):
    tagged = []
    for i, c in enumerate(certs):
        url = c.get('url') or c.get('href') or ''
        tagged.append((cert_group(url), _cert_rank(url), i, c))
    order = {k: n for n, (k, _) in enumerate(CERT_GROUPS['fa'])}
    tagged.sort(key=lambda t: (order.get(t[0], 9), t[1], t[2]))
    return tagged


_CERT_ANCHOR = re.compile(
    r'<a\b[^>]*href="[^"]*wp-content/uploads/[^"]+\.(?:jpe?g|png|webp)"[^>]*>[\s\S]*?</a>',
    re.I)


_C_HASH_TO_LIVE = None
_IMG_C_PUBLIC = None


def _c_hash_to_live_map():
    """Map assets/img/c/*.webp to assets/img/live/*.webp for Liara static deploy."""
    global _C_HASH_TO_LIVE
    if _C_HASH_TO_LIVE is not None:
        return _C_HASH_TO_LIVE
    from lib import SITE, load, local_wp_image
    live_by_base = {}
    for c in load('about_live.json').get('certs', []):
        url, file = c.get('url'), c.get('file')
        if url and file:
            live_by_base[_cert_base(url)] = f'assets/img/live/{file}.webp'
    found = {}
    for c in load('about_live.json').get('certs', []):
        url, file = c.get('url'), c.get('file')
        if not url or not file:
            continue
        live = f'assets/img/live/{file}.webp'
        if not (SITE / live).is_file():
            continue
        loc = local_wp_image(url)
        if loc and loc.get('src', '').startswith('assets/img/c/'):
            found[loc['src']] = live
    wp = load('wp_local_images.json')
    for path, rec in wp.items():
        if not isinstance(rec, dict):
            continue
        src = rec.get('src', '')
        if not src.startswith('assets/img/c/') or src in found:
            continue
        base = _cert_base(path)
        live = live_by_base.get(base)
        if not live:
            for kb, lv in live_by_base.items():
                if len(kb) > 4 and (kb in base or base in kb):
                    live = lv
                    break
        if live and (SITE / live).is_file():
            found[src] = live
    _C_HASH_TO_LIVE = found
    return found


def _img_c_public_map():
    """img/c WebP → same-origin live tile, else abadis-media bucket upload URL."""
    global _IMG_C_PUBLIC
    if _IMG_C_PUBLIC is not None:
        return _IMG_C_PUBLIC
    from lib import bucket_url, load
    found = dict(_c_hash_to_live_map())
    from lib import SITE
    for path, rec in load('wp_local_images.json').items():
        if not isinstance(rec, dict):
            continue
        src = rec.get('src', '')
        if not src.startswith('assets/img/c/') or src in found:
            continue
        if (SITE / src).is_file():
            continue
        p = path if str(path).startswith('/') else '/' + str(path)
        if '/wp-content/uploads/' not in p:
            continue
        found[src] = '/media' + p
    _IMG_C_PUBLIC = found
    return found


def _live_cert_src(href, prefix):
    """Prefer img/live tiles (deployed on Liara); img/c often 404 on production static host."""
    from lib import SITE, local_wp_image, recovered_image
    if href and 'assets/img/live/' in href:
        return href if href.startswith(('http://', 'https://', '../', './')) else (prefix or '') + href
    if href and 'wp-content/uploads/' in href:
        loc = local_wp_image(href)
        if loc and loc.get('src'):
            pub = _img_c_public_map().get(loc['src'])
            if pub:
                return pub if pub.startswith('http') else (prefix or '') + pub
    if href:
        rel = href
        for strip in (prefix or '', '../', '../../', '../../../'):
            if strip and rel.startswith(strip):
                rel = rel[len(strip):]
                break
        if rel.startswith('assets/img/c/'):
            pub = _img_c_public_map().get(rel)
            if pub:
                return pub if pub.startswith('http') else (prefix or '') + pub
    rec = recovered_image(href) if href else None
    if rec:
        return rec['src']
    loc = local_wp_image(href) if href else None
    if loc and loc.get('src'):
        src = loc['src']
        pub = _img_c_public_map().get(src)
        if pub:
            return pub if pub.startswith('http') else (prefix or '') + pub
        if src.startswith(('http://', 'https://', '//')):
            return src
        return (prefix or '') + src
    return href


def _local_cert_src(href, prefix):
    return _live_cert_src(href, prefix)


def fix_cert_gallery_paths(html, prefix=''):
    """Rewrite certificate gallery links from img/c to img/live where mapped."""
    if 'cert-tile' not in html or 'assets/img/c/' not in html:
        return html
    pub_map = _img_c_public_map()
    if not pub_map:
        return html

    def swap(rel):
        key = rel
        for pfx in (prefix or '', '../', '../../', '../../../', '../../../../'):
            if pfx and key.startswith(pfx):
                key = key[len(pfx):]
                break
        pub = pub_map.get(key)
        if not pub:
            return None
        return pub if pub.startswith('http') else (prefix or '') + pub

    def attr_repl(m):
        val = m.group(2)
        if 'assets/img/c/' not in val:
            return m.group(0)
        new = swap(val)
        return f'{m.group(1)}{new}{m.group(3)}' if new else m.group(0)

    return re.sub(
        r'(href="|src=")([^"]+assets/img/c/[^"]+)(")',
        attr_repl,
        html,
    )


def regroup_i18n_certs(html, lang, prefix=''):
    """Reorder the EN/AR About license galleries into the same four groups. Idempotent."""
    spec = {
        'en': (['<h2>Certificates</h2>', '<h2>Licenses</h2>'], '<h2>Business Partners</h2>'),
        'ar': (['<h2>التراخيص</h2>', '<h2>الشهادات</h2>'], '<h2>الأعضاء</h2>'),
    }.get(lang)
    if not spec:
        return html
    if 'class="cert-groups"' in html:
        return fix_cert_gallery_paths(html, prefix)
    heads, end = spec
    found = sorted((html.find(h), h) for h in heads if html.find(h) >= 0)
    if not found:
        return html
    start = found[0][0]
    end_i = html.find(end, start)
    if end_i < 0:
        return html
    region = html[start:end_i]
    anchors = _CERT_ANCHOR.findall(region)
    if not anchors:
        return html
    ranked = []
    for n, a in enumerate(anchors):
        href = re.search(r'href="([^"]+)"', a).group(1)
        ranked.append((cert_group(href), _cert_rank(href), n, a, href))
    order = {k: i for i, (k, _) in enumerate(CERT_GROUPS[lang])}
    ranked.sort(key=lambda t: (order.get(t[0], 9), t[1], t[2]))
    buckets = {k: [] for k, _ in CERT_GROUPS[lang]}
    for g, _r, _n, a, href in ranked:
        buckets[g].append((a, href))
    parts = ['<div class="cert-groups">']
    for key, label in CERT_GROUPS[lang]:
        items = buckets[key]
        if not items:
            continue
        h3 = f'<h3 lang="en">{esc(label)}</h3>' if key == 'imed' else f'<h3>{esc(label)}</h3>'
        tiles = []
        for a, href in items:
            cap = ''
            for bit in re.findall(r'>([^<]{1,120})<', a):
                bit = bit.strip()
                if bit:
                    cap = bit
                    break
            src = _local_cert_src(href, prefix)
            tiles.append(
                f'<figure class="cert-item"><a class="cert-tile" href="{esc(src)}" data-gallery="certs">'
                f'<img src="{esc(src)}" alt="{esc(cap or label)}" loading="lazy" decoding="async"></a>'
                + (f'<figcaption>{esc(cap)}</figcaption>' if cap else '')
                + '</figure>'
            )
        parts.append(f'<div class="cert-group" id="certs-{key}">{h3}<div class="cert-wall">{"".join(tiles)}</div></div>')
    parts.append('</div>')
    new_region = region
    for a in anchors:
        new_region = new_region.replace(a, '', 1)
    for h in heads:
        new_region = new_region.replace(h, '', 1)
    return html[:start] + ''.join(parts) + new_region + html[end_i:]


# Live «شرکای تجاری» / Business Partners (abadis-med.com/درباره-ما/ and /en/about-us/, 2026-10-27).
# Arabic has no separate live partner block; its cards use the English page's wording.
_PARTNER_H = {'fa': 'شرکای تجاری', 'en': 'Business Partners', 'ar': 'الشركاء التجاريون'}
_PARTNER_LINK = {'fa': 'وب سایت مجموعه', 'en': 'Visit Website', 'ar': 'زيارة الموقع'}
PARTNERS = [
    {
        'img': {
            'fa': 'assets/img/c/dbab851074d3-600.webp',
            'en': 'assets/img/c/20ca6590590d-600.webp',
            'ar': 'assets/img/c/20ca6590590d-600.webp',
        },
        'href': 'https://gulfinnovationgate.com/',
        'alt': 'Gulf Innovation Gate',
        'text': {
            'fa': 'شرکت Gulf Innovation Gate، مستقر در مسقط عمان، در زمینه تأمین و توزیع تجهیزات پزشکی یک‌بارمصرف در کشورهای حوزه خلیج فارس فعالیت می‌کند. این شرکت با تمرکز بر کیفیت، ایمنی و نوآوری، به نیازهای مراکز درمانی پاسخ می‌دهد و ارتقای خدمات سلامت و توجه به محیط‌زیست را از محورهای اصلی فعالیت خود می‌داند.',
            'en': 'Based in Muscat, Oman, Gulf Innovation Gate specializes in supplying and distributing disposable medical equipment across the Gulf Cooperation Council (GCC) countries. With a focus on quality, safety, and innovation, the company serves the needs of healthcare facilities while supporting better healthcare and environmental responsibility.',
            'ar': 'تتخذ شركة Gulf Innovation Gate من مسقط في سلطنة عُمان مقرًا لها، وتتخصص في توريد وتوزيع المعدات الطبية ذات الاستخدام الواحد في دول مجلس التعاون الخليجي. وتركّز على الجودة والسلامة والابتكار لتلبية احتياجات المنشآت الصحية، ودعم رعاية صحية أفضل والمسؤولية تجاه البيئة.',
        },
    },
    {
        'img': {
            'fa': 'assets/img/c/3075eeaa7c5d-600.webp',
            'en': 'assets/img/c/3075eeaa7c5d-600.webp',
            'ar': 'assets/img/c/3075eeaa7c5d-600.webp',
        },
        'href': {'fa': 'https://goharangostar.com/fa/', 'en': 'https://goharangostar.com/', 'ar': 'https://goharangostar.com/'},
        'alt': {'fa': 'گوهران گستر نادین', 'en': 'Goharan Gostar Nadin', 'ar': 'گوهران گستر نادین'},
        'text': {
            'fa': 'شرکت دانش‌بنیان گوهران گستر نادین در زمینه توسعه و تولید فیلترهای متخلخل و محصولات پلیمری فعالیت می‌کند. این شرکت با تکیه بر دانش فنی و نوآوری، بر ارائه راهکارهای فیلتراسیون متناسب با نیاز صنایع تمرکز دارد و ارتقای کیفیت و عملکرد محصولات را محور فعالیت خود قرار داده است.',
            'en': 'Goharan Gostar Nadin is a knowledge-based company specializing in the development and manufacture of porous filters and polymer products. Drawing on technical expertise and innovation, the company provides filtration solutions tailored to industrial needs, with a focus on improving product quality and performance.',
            'ar': 'شركة گوهران گستر نادین (Goharan Gostar Nadin) شركة قائمة على المعرفة، تعمل في تطوير وإنتاج الفلاتر المسامية والمنتجات البوليمرية. وتعتمد على الخبرة الفنية والابتكار لتقديم حلول ترشيح تناسب احتياجات الصناعات، وتجعل رفع جودة المنتجات وأدائها محور عملها.',
        },
    },
    {
        'img': {
            'fa': 'assets/img/c/d555c5ddc1d5-600.webp',
            'en': 'assets/img/c/d555c5ddc1d5-600.webp',
            'ar': 'assets/img/c/d555c5ddc1d5-600.webp',
        },
        'href': 'https://virakam.com/',
        'alt': {'fa': 'ویراکام', 'en': 'Virakam', 'ar': 'ویراکام'},
        'text': {
            'fa': 'ویراکام در حوزه هوش تجاری و تحلیل داده فعالیت می‌کند و به کسب‌وکارها کمک می‌کند داده‌های خود را به شناخت دقیق و تصمیم‌های مؤثر تبدیل کنند. ما با طراحی داشبوردهای مدیریتی و راهکارهای تحلیلی، مسیر پایش عملکرد، شناسایی فرصت‌ها و بهبود فرایندهای سازمان را هموار می‌کنیم.',
            'en': 'Virakam specializes in business intelligence and data analytics, helping businesses turn their data into clear insights and informed decisions. Through management dashboards and analytical solutions, we help organizations monitor performance, identify opportunities, and improve their processes.',
            'ar': 'تعمل ويراكام (Virakam) في مجال ذكاء الأعمال وتحليل البيانات، وتساعد المؤسسات على تحويل بياناتها إلى معرفة دقيقة وقرارات فعّالة. ومن خلال لوحات المعلومات الإدارية والحلول التحليلية، تيسّر متابعة الأداء واكتشاف الفرص وتحسين عمليات المؤسسة.',
        },
    },
    {
        'img': {
            'fa': 'assets/img/c/c83936b980b6-600.webp',
            'en': 'assets/img/c/0a5e37f8ffc7-600.webp',
            'ar': 'assets/img/c/0a5e37f8ffc7-600.webp',
        },
        'href': {'fa': 'https://abadis-med.com/', 'en': 'https://abadis-med.com/en/', 'ar': 'https://abadis-med.com/'},
        'alt': {'fa': 'شرکت ابزار درمان پرشیا', 'en': 'Abzar Darman Persia', 'ar': 'شركة ابزار درمان پرشيا'},
        'text': {
            'fa': 'شرکت ابزار درمان پرشیا در زمینه بازرگانی و تأمین تجهیزات پزشکی فعالیت می‌کند و هدف خود را پاسخ‌گویی به نیازهای مراکز درمانی و فعالان حوزه سلامت قرار داده است. ما با تمرکز بر کیفیت محصولات، تأمین مطمئن و ارتباط مسئولانه با مشتریان، در مسیر ایجاد همکاری‌های پایدار و ارتقای خدمات سلامت گام برمی‌داریم.',
            'en': 'Abzar Darman Persia specializes in trading and supplying medical equipment to meet the needs of healthcare facilities and professionals. With a focus on product quality, reliable supply, and responsive customer service, we strive to build lasting partnerships and support better healthcare.',
            'ar': 'تتخصص شركة ابزار درمان پرشيا (Abzar Darman Persia) في تجارة وتوريد المعدات الطبية، وتهدف إلى تلبية احتياجات المنشآت الصحية والعاملين في القطاع الصحي. ومع التركيز على جودة المنتجات والتوريد الموثوق والتواصل المسؤول مع العملاء، تمضي في بناء شراكات مستدامة والارتقاء بخدمات الصحة.',
        },
    },
]


def _partner_field(spec, key, lang):
    val = spec[key]
    if isinstance(val, dict):
        return val.get(lang) or val.get('fa') or ''
    return val


def partners_html(lang, prefix):
    """Four n3 partner cards. Logos and «وب سایت مجموعه» both open the live site."""
    cards = []
    for spec in PARTNERS:
        href = _partner_field(spec, 'href', lang)
        alt = _partner_field(spec, 'alt', lang)
        url = _partner_field(spec, 'img', lang)
        from lib import local_wp_image
        loc = local_wp_image(url)
        if not loc:
            loc = local_wp_image(_partner_field(spec, 'img', 'fa'))
        if loc and loc.get('src') and not str(loc['src']).startswith(('http://', 'https://', '//')):
            pic = (f'<img src="{esc(prefix + loc["src"])}" width="{loc["w"]}" height="{loc["h"]}" '
                   f'alt="{esc(alt)}" loading="lazy" decoding="async">')
        elif str(url).startswith('assets/'):
            pic = f'<img src="{esc(prefix + url)}" alt="{esc(alt)}" loading="lazy" decoding="async">'
        else:
            pic = picture(prefix, url, alt, 600) or picture(prefix, _partner_field(spec, 'img', 'fa'), alt, 600)
        logo = f'<a href="{esc(href)}" target="_blank" rel="noopener">{pic}</a>' if pic else ''
        text = _partner_field(spec, 'text', lang)
        label = _PARTNER_LINK.get(lang, _PARTNER_LINK['en'])
        cards.append(
            f'<div class="card partner reveal n3-card"><div class="logo-box">{logo}</div>'
            f'<p>{esc(text)}</p>'
            f'<a class="more-link" href="{esc(href)}" target="_blank" rel="noopener">{esc(label)}</a></div>'
        )
    return ''.join(cards)


def partners_section(lang, prefix):
    h = _PARTNER_H.get(lang, _PARTNER_H['en'])
    return (
        f'<section class="section section--alt" id="partners"><div class="wrap">'
        f'<h2 class="reveal" style="margin-bottom:20px">{esc(h)}</h2>'
        f'<div class="grid g-4">{partners_html(lang, prefix)}</div>'
        f'</div></section>'
    )


# TODO(association): انجمن شرکت‌های دانش‌بنیان
# Paste the approved membership text for each language. Separate paragraphs with a
# blank line. An empty string keeps the section in the page with the hidden
# attribute and leaves it out of the on-page links, so production shows nothing.
# Filling the string is enough: the section already uses the standard .section layout.
ASSOCIATION = {
    'fa': '',
    'en': '',
    'ar': '',
}

_ASSOC_H = {
    'fa': 'انجمن شرکت‌های دانش‌بنیان',
    'en': 'Knowledge-based Companies Association',
    'ar': 'جمعية الشركات القائمة على المعرفة',
}

_INTRO_H = {
    'fa': 'درباره ما بیشتر بدانید...',
    'en': 'About us',
    'ar': 'اعرف المزيد عنا',
}

_PRIN_H = {
    'fa': 'ماموریت و ارزش‌ها',
    'en': 'Mission and values',
    'ar': 'الرسالة والقيم',
}

_CERT_TITLE = {
    'fa': 'مجوزها و گواهینامه‌ها',
    'en': 'Certificates',
    'ar': 'التراخيص والشهادات',
}

_ABOUT_NAV = {
    'fa': (
        ('#plant', 'کارخانه'),
        ('#intro', 'درباره ما'),
        ('#history', 'تاریخچه'),
        ('#principles', 'ماموریت و ارزش‌ها'),
        ('#why', 'چرا آبادیس؟'),
        ('#certs', 'مجوزها و گواهینامه‌ها'),
        ('#memberships', 'عضویت‌ها'),
        ('#partners', 'شرکای تجاری'),
        ('#team', 'تیم اجرایی'),
        ('#contact', 'ارتباط با ما'),
    ),
    'en': (
        ('#plant', 'Factory'),
        ('#intro', 'About us'),
        ('#history', 'History'),
        ('#principles', 'Mission and values'),
        ('#why', 'Why Abadis?'),
        ('#certs', 'Certificates'),
        ('#memberships', 'Memberships'),
        ('#partners', 'Partners'),
        ('#team', 'Team'),
        ('#contact', 'Contact'),
    ),
    'ar': (
        ('#plant', 'المصنع'),
        ('#intro', 'من نحن'),
        ('#history', 'التاريخ'),
        ('#principles', 'الرسالة والقيم'),
        ('#why', 'لماذا آباديس؟'),
        ('#certs', 'التراخيص والشهادات'),
        ('#memberships', 'العضويات'),
        ('#partners', 'الشركاء'),
        ('#team', 'الفريق'),
        ('#contact', 'اتصل بنا'),
    ),
}

_NAV_ARIA = {'fa': 'بخش‌های صفحه', 'en': 'On this page', 'ar': 'أقسام الصفحة'}

# Existing footer / menu strings and the live contact URLs. No new marketing line.
_CONTACT = {
    'fa': ('ارتباط با ما', 'با ما در ارتباط باشید...', '../ارتباط-با-ما/'),
    'en': ('Contact Us', 'Get in touch with us...', '../../en/contact-us/'),
    'ar': ('اتصل بنا', 'تواصل معنا...', '../../arabic/اتصل-بنا/'),
}

# EN heading on the live page was this slogan with the spaces dropped. AR keeps the
# longer of the two Arabic headings; the shorter one is the same sentence's opening.
_SLOGAN_EN_LIVE = 'We Affect as much as a Fingertip, To You, To Nature, To World'
_SLOGAN_AR_LIVE = 'نترك انطباعاً بحجم الإصبع لديك، لدى الطبيعة، لدى العالم'


def _slogan_html(lang):
    if lang == 'en':
        return esc(_SLOGAN_EN_LIVE)
    if lang == 'ar':
        return esc(_SLOGAN_AR_LIVE)
    return '<br>'.join(esc(x) for x in SLOGAN_ABOUT)


def intro_section(lang):
    d = about_copy(lang)
    return f'''  <section class="section" id="intro"><div class="wrap prose" style="max-width:1000px">
    <h2 class="reveal" style="margin-bottom:14px">{esc(_INTRO_H[lang])}</h2>
    <p class="reveal" style="font-weight:800;line-height:1.75;margin:0 0 18px;color:var(--ink)">{_slogan_html(lang)}</p>
    {_paras(d['intro'])}
  </div></section>'''


def history_section(lang):
    d = about_copy(lang)
    phases = ''.join(
        f'<h3 class="reveal" style="margin-top:18px">{esc(ph["h"])}</h3>' + _paras(ph['p'])
        for ph in d['phases'])
    body = _paras(d['history']) + phases + _paras(d['history_close'])
    return f'''  <section class="section section--alt" id="history"><div class="wrap prose" style="max-width:1000px">
    <h2 class="reveal">{esc(d["history_h"])}</h2>
    <div class="reveal">{body}</div>
  </div></section>'''


def principles_section(lang):
    """Mission, vision, goals, values, the academy link, then achievements. Same sentences as the old intro."""
    d = about_copy(lang)
    achieve = (
        f'<h3 style="margin-top:22px">{esc(d["achieve_h"].rstrip(":"))}</h3>'
        + _paras(d['achieve'])
    )
    return f'''  <section class="section" id="principles"><div class="wrap prose" style="max-width:1000px">
    <h2 class="reveal" style="margin-bottom:14px">{esc(_PRIN_H[lang])}</h2>
    {principle_cards(lang)}
    {achieve}
  </div></section>'''


def association_section(lang):
    """Hidden until ASSOCIATION[lang] has the approved membership text."""
    raw = (ASSOCIATION.get(lang) or '').strip()
    title = esc(_ASSOC_H.get(lang) or _ASSOC_H['en'])
    note = ('<!-- TODO(association): انجمن شرکت‌های دانش‌بنیان / '
            'Knowledge-based Companies Association. Copy not received. '
            'Fill ASSOCIATION in tools/redesign/pages_company.py. '
            'Empty copy keeps this section hidden and off the anchor list. -->')
    if not raw:
        return (
            f'{note}\n'
            f'  <section class="section" id="association" hidden>'
            f'<div class="wrap prose" style="max-width:1000px">'
            f'<h2>{title}</h2>'
            f'</div></section>'
        )
    paras = [p.strip() for p in re.split(r'\n\s*\n', raw) if p.strip()]
    body = _paras(paras) if paras else _paras([raw])
    return (
        f'  <section class="section" id="association"><div class="wrap prose" style="max-width:1000px">'
        f'<h2 class="reveal" style="margin-bottom:14px">{title}</h2>'
        f'{body}'
        f'</div></section>'
    )


def contact_cta_section(lang, prefix):
    heading, blurb, href = _CONTACT.get(lang) or _CONTACT['en']
    if not href.startswith(('http', '/', '#')) and prefix and not href.startswith('.'):
        href = prefix + href
    return f'''  <section class="section section--alt" id="contact"><div class="wrap prose" style="max-width:1000px">
    <h2 class="reveal" style="margin-bottom:14px">{esc(heading)}</h2>
    <p>{esc(blurb)}</p>
    <p style="margin-top:18px"><a class="btn btn-primary" href="{esc(href)}">{esc(heading)}</a></p>
  </div></section>'''


def about_nav(lang):
    items = list(_ABOUT_NAV.get(lang) or _ABOUT_NAV['en'])
    if (ASSOCIATION.get(lang) or '').strip():
        label = _ASSOC_H.get(lang) or _ASSOC_H['en']
        items.insert(-1, ('#association', label))
    links = ''.join(f'<a href="{href}">{esc(label)}</a>' for href, label in items)
    aria = _NAV_ARIA.get(lang) or _NAV_ARIA['en']
    return f'  <nav class="anchors" aria-label="{esc(aria)}"><div class="wrap">{links}</div></nav>'


def about_main(lang, prefix, plant, why, certs, memberships, partners, team, org=''):
    """Shared About order for FA, EN and AR.

    Factory tour, Why Abadis grid, membership orbit, certificate gallery, partner
    cards and team grids are passed in so their markup stays as published.
    """
    parts = [
        plant.strip(),
        about_nav(lang).strip(),
        intro_section(lang).strip(),
        history_section(lang).strip(),
        principles_section(lang).strip(),
        why.strip(),
        certs.strip(),
        memberships.strip(),
        association_section(lang).strip(),
        partners.strip(),
        team.strip(),
    ]
    if org and org.strip():
        parts.append(org.strip())
    parts.append(contact_cta_section(lang, prefix).strip())
    return '\n'.join(parts)


def _balanced_element(html, start):
    """Element beginning at start, through the matching close tag."""
    m = re.match(r'<([a-zA-Z0-9]+)\b', html[start:])
    if not m:
        return ''
    tag = m.group(1)
    token = re.compile(rf'<{tag}\b|</{tag}>', re.I)
    depth = 0
    for m2 in token.finditer(html, start):
        if m2.group(0).startswith('</'):
            depth -= 1
            if depth == 0:
                return html[start:m2.end()]
        else:
            depth += 1
    return ''


def _by_id(html, eid):
    m = re.search(rf'<[a-zA-Z0-9]+\b[^>]*\bid="{re.escape(eid)}"[^>]*>', html)
    if not m:
        return ''
    return _balanced_element(html, m.start())


def _div_with_class(html, class_name):
    m = re.search(rf'<div\b[^>]*class="[^"]*\b{re.escape(class_name)}\b[^"]*"[^>]*>', html)
    if not m:
        return ''
    return _balanced_element(html, m.start())


def _inner_html(element):
    open_end = element.find('>')
    close = element.rfind('</')
    if open_end < 0 or close < 0 or close <= open_end:
        return ''
    return element[open_end + 1:close]


def _normalize_why(fragment, lang, prefix):
    frag = (fragment or '').strip()
    if frag.startswith('<section') and 'id="why"' in frag[:240]:
        return frag
    inner = ''
    if frag.startswith('<div') and ('why-18' in frag[:240] or 'why-grid-18' in frag):
        inner = _inner_html(frag)
    elif 'why-grid-18' in frag:
        inner = frag
    if inner:
        inner = inner.replace(' id="why"', '', 1)
        return (
            '<section class="section section--alt why-18-sec" id="why"><div class="wrap">'
            f'{inner}</div></section>'
        )
    import about_motion
    from layout import section_mark
    return about_motion.why_18_section(lang, prefix, section_mark(prefix, 'why'))


def split_standards_certs(html, lang):
    """Move the ICR and IGC tiles into a Standards group inside #certs. Idempotent."""
    if not html or 'id="certs-standards"' in html:
        return html
    start = html.find('id="certs"')
    if start < 0:
        start = html.find('class="cert-groups"')
    if start < 0:
        return html
    end = html.find('</section>', start)
    if end < 0:
        end = len(html)
    region = html[start:end]
    tiles = []
    for fid in STANDARD_CERT_FILES:
        m = re.search(
            rf'(?:<figure class="cert-item">)?<a class="cert-tile[^"]*"[^>]*{fid}\.webp[\s\S]*?</a>(?:<figcaption>[\s\S]*?</figcaption></figure>)?',
            region,
        )
        if not m:
            return html
        tiles.append(m.group(0))
        region = region[:m.start()] + region[m.end():]
    group = standards_group_html(tiles, lang, reveal=('cert-group reveal' in html[start:end]))
    marker = '<div class="cert-groups">'
    gi = region.find(marker)
    if gi < 0:
        return html
    region = region[:gi + len(marker)] + group + region[gi + len(marker):]
    # Remaining general certificates: 29 after the two standards move out.
    total_n = len(re.findall(r'class="cert-tile', region))
    lead = _cert_count_text(lang, total_n)
    region = re.sub(
        r'(<p class="reveal" style="margin-bottom:18px">)(.*?)(</p>)',
        rf'\1{esc(lead)}\3',
        region,
        count=1,
    )
    if lang == 'fa':
        def renumber_block(block, start_at=1):
            n = start_at - 1
            def renumber(m):
                nonlocal n
                n += 1
                tag = m.group(0)
                tag = re.sub(r'aria-label="نمایش بزرگ‌تر: مجوز و گواهی [^"]*"',
                             f'aria-label="نمایش بزرگ‌تر: مجوز و گواهی {fa(n)}"', tag)
                tag = re.sub(r'alt="مجوز / گواهی‌نامه آبادیس [^"]*"',
                             f'alt="مجوز / گواهی‌نامه آبادیس {fa(n)}"', tag)
                return tag
            return re.sub(r'<a class="cert-tile[\s\S]*?</a>', renumber, block)
        std_m = re.search(r'<div class="cert-group[^"]*" id="certs-standards">[\s\S]*?</div></div>', region)
        if std_m:
            region = region[:std_m.start()] + renumber_block(std_m.group(0)) + region[std_m.end():]
        # Remaining groups keep their own ۱…۲۹ sequence.
        rest_start = region.find('id="certs-imed"')
        if rest_start < 0:
            rest_start = region.find('id="certs-patent"')
        if rest_start >= 0:
            region = region[:rest_start] + renumber_block(region[rest_start:])
    return html[:start] + region + html[end:]


def _normalize_certs(fragment, lang):
    frag = (fragment or '').strip()
    if frag.startswith('<section') and 'id="certs"' in frag[:200]:
        return split_standards_certs(frag, lang)
    groups = frag if 'cert-groups' in frag[:80] else _div_with_class(frag or '', 'cert-groups')
    if not groups:
        return ''
    title = esc(_CERT_TITLE.get(lang) or _CERT_TITLE['en'])
    return split_standards_certs(
        f'<section class="section" id="certs"><div class="wrap">'
        f'<h2 class="reveal" style="margin-bottom:8px">{title}</h2>'
        f'{groups}'
        f'</div></section>',
        lang,
    )


def _team_block(html, lang, prefix):
    sec = _by_id(html, 'team')
    if sec.strip().startswith('<section'):
        return sec
    import team_order
    if lang == 'fa':
        return ''
    return team_order.i18n_section(lang, prefix)


def extract_org_chart(html):
    """Keep an Org Chart image block when the page has one (EN on main)."""
    m = re.search(r'<h2[^>]*>\s*Org Chart\s*</h2>', html, re.I)
    if not m:
        return ''
    end = html.find('</main>', m.end())
    chunk = html[m.end():end if end > m.end() else m.end() + 12000]
    imgs = re.findall(r'<img\b[^>]*>', chunk)
    if not imgs:
        return ''
    cards = ''.join(f'<figure class="card reveal" style="padding:12px;margin:0">{img}</figure>' for img in imgs)
    return (
        '<section class="section" id="org-chart"><div class="wrap">'
        '<h2 class="reveal" style="margin-bottom:20px">Org Chart</h2>'
        f'<div class="grid g-4">{cards}</div>'
        '</div></section>'
    )


def extract_about_blocks(html, lang, prefix):
    """Pull the published galleries out of an About page. Narrative is rebuilt."""
    why = _normalize_why(_by_id(html, 'why'), lang, prefix)
    certs = _normalize_certs(_by_id(html, 'certs') or _div_with_class(html, 'cert-groups'), lang)
    memberships = _by_id(html, 'memberships')
    if not memberships.strip().startswith('<section'):
        import about_motion
        memberships = about_motion.membership_section(lang, prefix)
    partners = _by_id(html, 'partners')
    if not partners.strip().startswith('<section'):
        partners = partners_section(lang, prefix)
    team = _team_block(html, lang, prefix)
    return {
        'why': why,
        'certs': certs,
        'memberships': memberships,
        'partners': partners,
        'team': team,
        'org': extract_org_chart(html),
    }


def certs_section_from_live(lang, prefix):
    """Certificates gallery from about_live.json (same tiles as FA About)."""
    from PIL import Image
    d = load('about_live.json')
    titles = {
        'fa': ('مجوزها و گواهینامه‌ها', 'همهٔ {} مجوز، گواهینامه و تقدیرنامهٔ منتشرشده در سایت آبادیس.'),
        'en': ('Certificates', 'All {} licences, certificates and awards published on the Abadis site.'),
        'ar': ('التراخيص والشهادات', 'جميع التراخيص والشهادات والتقديرات المنشورة على موقع آباديس ({})'),
    }
    h2, lead_tpl = titles.get(lang, titles['en'])
    grouped = {k: [] for k, _ in CERT_GROUPS.get(lang, CERT_GROUPS['en'])}
    standards = []
    n = 0
    for g, _rank, _i, c in _ordered_certs(d['certs']):
        f = SITE / f'assets/img/live/{c["file"]}.webp'
        if not f.exists():
            continue
        w, h = Image.open(f).size
        src = f'{prefix}assets/img/live/{c["file"]}.webp'
        if is_standard_cert(c['file']):
            alt = standard_cert_caption(c['file'], lang, STANDARD_CERT_LABEL.get(lang, h2))
            aria = alt if c['file'] in STANDARD_CERT_CAPTION else alt
            standards.append(
                f'<figure class="cert-item"><a class="{cert_tile_class(c["file"])}" href="{src}" data-gallery="certs" data-w="{w}" data-h="{h}" aria-label="{esc(aria)}">'
                f'<img src="{src}" width="{w}" height="{h}" alt="{esc(alt)}" loading="lazy" decoding="async"></a>'
                f'<figcaption>{esc(alt)}</figcaption></figure>'
            )
            continue
        n += 1
        alt = c.get('alt') or h2
        grouped[g].append(
            f'<figure class="cert-item"><a class="cert-tile n3-card" href="{src}" data-gallery="certs" data-w="{w}" data-h="{h}">'
            f'<img src="{src}" width="{w}" height="{h}" alt="{esc(alt)}" loading="lazy" decoding="async"></a>'
            f'<figcaption>{esc(alt)}</figcaption></figure>'
        )
    cert_blocks = []
    std_rank = {fid: i for i, fid in enumerate(STANDARD_CERT_FILES)}
    standards.sort(key=lambda tile: next((std_rank[fid] for fid in STANDARD_CERT_FILES if fid in tile), 99))
    std = standards_group_html(standards, lang)
    if std:
        cert_blocks.append(std)
    for key, label in CERT_GROUPS.get(lang, CERT_GROUPS['en']):
        if not grouped[key]:
            continue
        h3 = f'<h3 lang="en">{esc(label)}</h3>' if key == 'imed' else f'<h3>{esc(label)}</h3>'
        cert_blocks.append(f'<div class="cert-group" id="certs-{key}">{h3}<div class="cert-wall">{"".join(grouped[key])}</div></div>')
    if not cert_blocks:
        return ''
    lead = _cert_count_text(lang, n + len(standards))
    return (
        f'  <section class="section" id="certs"><div class="wrap">\n'
        f'    <h2 class="reveal" style="margin-bottom:8px">{esc(h2)}</h2>\n'
        f'    <p class="reveal" style="margin-bottom:18px">{esc(lead)}</p>\n'
        f'    <div class="cert-groups">{"".join(cert_blocks)}</div>\n'
        f'  </div></section>'
    )


def about_main_i18n(lang, prefix, processed_body, plant_html=None):
    """EN/AR About page in the same order as FA. Plant markup can be passed through."""
    import factory_hero
    if plant_html:
        plant = plant_html
    else:
        plant = factory_hero.hero(prefix, lang, skip_to='#intro').replace('id="intro"', 'id="plant"', 1)
    blocks = extract_about_blocks(processed_body, lang, prefix)
    certs = blocks['certs']
    if (not certs.strip()) or ('wp-content/uploads' in certs):
        blocks['certs'] = certs_section_from_live(lang, prefix)
    return about_main(lang, prefix, plant=plant, **blocks)


def reflow_published_about(html, lang, prefix):
    """Reorder a published About file. Head, the factory tour, and the orbit stay."""
    plant = _by_id(html, 'plant')
    if not plant.strip().startswith('<section'):
        raise RuntimeError(f'About page is missing the factory section ({lang})')
    blocks = extract_about_blocks(html, lang, prefix)
    if not blocks['team']:
        raise RuntimeError(f'About page is missing the team ({lang})')
    if not blocks['certs']:
        raise RuntimeError(f'About page is missing certificates ({lang})')
    main = about_main(lang, prefix, plant=plant, **blocks)
    m = re.search(r'<main\b[^>]*>', html)
    if not m:
        raise RuntimeError('main not found')
    end = html.find('</main>', m.end())
    if end < 0:
        raise RuntimeError('main not found')
    return html[:m.end()] + '\n' + main + '\n' + html[end:]


def about(write):
    """About page from the LIVE abadis-med.com/درباره-ما/ (data/about_live.json, fetched 2026-10-14).
    Team order is exactly live (team_order.py): desktop list on desktop, mobile list on mobile (the live site has two)."""
    p = '../'; d = load('about_live.json')
    copy = about_copy('fa')
    lead = copy['intro'][0]
    from PIL import Image
    grouped = {k: [] for k, _ in CERT_GROUPS['fa']}
    standards = []
    n = 0
    std_n = 0
    pending = []
    for g, _rank, _i, c in _ordered_certs(d['certs']):
        f = SITE / f'assets/img/live/{c["file"]}.webp'
        if not f.exists():
            continue
        pending.append((g, c, f))
    std_rank = {fid: i for i, fid in enumerate(STANDARD_CERT_FILES)}
    ordered_pending = sorted(
        [t for t in pending if is_standard_cert(t[1]['file'])],
        key=lambda t: std_rank.get(t[1]['file'], 99),
    ) + [t for t in pending if not is_standard_cert(t[1]['file'])]
    for g, c, f in ordered_pending:
        w, h = Image.open(f).size
        src = f'{p}assets/img/live/{c["file"]}.webp'
        if is_standard_cert(c['file']):
            std_n += 1
            label_n = fa(std_n)
            cap = standard_cert_caption(c['file'], 'fa', f'مجوز / گواهی‌نامه آبادیس {label_n}')
            aria = standard_cert_caption(c['file'], 'fa', f'نمایش بزرگ‌تر: مجوز و گواهی {label_n}')
            if c['file'] not in STANDARD_CERT_CAPTION:
                aria = f'نمایش بزرگ‌تر: مجوز و گواهی {label_n}'
        else:
            n += 1
            label_n = fa(n)
            cap = f'مجوز / گواهی‌نامه آبادیس {label_n}'
            aria = f'نمایش بزرگ‌تر: مجوز و گواهی {label_n}'
        tile = (
            f'<a class="{cert_tile_class(c["file"])}" href="{src}" data-gallery="certs" data-w="{w}" data-h="{h}" aria-label="{esc(aria)}">'
            f'<img src="{src}" width="{w}" height="{h}" alt="{esc(cap)}" loading="lazy" decoding="async"></a>'
        )
        if is_standard_cert(c['file']):
            standards.append(tile)
        else:
            grouped[g].append(tile)
    cert_blocks = []
    std = standards_group_html(standards, 'fa', reveal=True)
    if std:
        cert_blocks.append(std)
    general_n = n + len(standards)
    for key, label in CERT_GROUPS['fa']:
        if not grouped[key]:
            continue
        h3 = f'<h3 lang="en">{esc(label)}</h3>' if key == 'imed' else f'<h3>{esc(label)}</h3>'
        cert_blocks.append(f'<div class="cert-group reveal" id="certs-{key}">{h3}<div class="cert-wall">{"".join(grouped[key])}</div></div>')
    certs_html = f'<div class="cert-groups">{"".join(cert_blocks)}</div>'
    import factory_hero
    # Factory 3D tour stays the opening (it carries the only H1). Narrative sections
    # below it follow one order in FA, EN and AR.
    hero = factory_hero.hero(p, 'fa', skip_to='#intro').replace('id="intro"', 'id="plant"', 1)
    certs = f'''  <section class="section" id="certs"><div class="wrap">
    <h2 class="reveal" style="margin-bottom:8px">مجوزها و گواهینامه‌ها</h2>
    <p class="reveal" style="margin-bottom:18px">همهٔ {fa(general_n)} مجوز، گواهینامه و تقدیرنامهٔ منتشرشده در سایت آبادیس.</p>
    {certs_html}
  </div></section>'''
    team = f'''  <section class="section" id="team"><div class="wrap">
    <h2 class="reveal" style="margin-bottom:20px">آشنایی با تیم اجرایی</h2>
    {team_order.fa_grids(p, d['team'])}
  </div></section>'''
    main = about_main(
        'fa', p,
        plant=hero,
        why=__import__('about_motion').why_18_section('fa', p, section_mark(p, 'why')),
        certs=certs,
        memberships=__import__('about_motion').membership_section('fa', p),
        partners=partners_section('fa', p),
        team=team,
    )
    head_css, motion_js = about_motion_tags(p)
    write('about/index.html', page(p, 'about', 'آشنایی با ما', lead[:160], main, lightbox=True,
          extra_head=factory_hero.head(p) + '\n' + head_css, html_attrs='data-slogan="t1"',
          scripts=factory_hero.scripts(p) + motion_js + f'<script src="{p}assets/js/motion.js" defer></script>\n'))


def crumbs_html(p):
    from layout import crumbs
    return crumbs(p, [('آشنایی با ما', None)])

# ------------------------------------------------------------------ dealers
PROVINCES = ['آذربایجان شرقی', 'آذربایجان غربی', 'اردبیل', 'اصفهان', 'البرز', 'ایلام', 'بوشهر', 'تهران', 'چهارمحال و بختیاری',
             'خراسان جنوبی', 'خراسان رضوی', 'خراسان شمالی', 'خوزستان', 'زنجان', 'سمنان', 'سیستان و بلوچستان', 'فارس', 'قزوین', 'قم',
             'کردستان', 'کرمان', 'کرمانشاه', 'کهگیلویه و بویراحمد', 'گلستان', 'گیلان', 'لرستان', 'مازندران', 'مرکزی', 'هرمزگان', 'همدان', 'یزد']
PROV_T = {
 'en': dict(zip(PROVINCES, ['East Azerbaijan','West Azerbaijan','Ardabil','Isfahan','Alborz','Ilam','Bushehr','Tehran','Chaharmahal and Bakhtiari','South Khorasan','Razavi Khorasan','North Khorasan','Khuzestan','Zanjan','Semnan','Sistan and Baluchestan','Fars','Qazvin','Qom','Kurdistan','Kerman','Kermanshah','Kohgiluyeh and Boyer-Ahmad','Golestan','Gilan','Lorestan','Mazandaran','Markazi','Hormozgan','Hamadan','Yazd'])),
 'ar': dict(zip(PROVINCES, ['أذربيجان الشرقية','أذربيجان الغربية','أردبيل','أصفهان','البرز','إيلام','بوشهر','طهران','جهارمحال وبختياري','خراسان الجنوبية','خراسان رضوي','خراسان الشمالية','خوزستان','زنجان','سمنان','سيستان وبلوشستان','فارس','قزوين','قم','كردستان','كرمان','كرمانشاه','كهكيلويه وبوير أحمد','كلستان','كيلان','لرستان','مازندران','المركزية','هرمزكان','همدان','يزد'])),
}
DEALER_T = {
 'fa': dict(n='نماینده', none='بدون نماینده', aria='نقشه نمایندگان آبادیس در استان‌های ایران', cap='برای دیدن نماینده، روی استان کلیک کنید.', src='مرز استان‌ها: geoBoundaries (CC BY 4.0)', list='لیست استان ها', has='دارای نماینده', prov='استان', title='نمایندگان استان {}', note=''),
 'en': dict(n='representative(s)', none='no representative', aria='Map of Abadis representatives across the provinces of Iran', cap='Tap a province to see its representative.', src='Province borders: geoBoundaries (CC BY 4.0)', list='Provinces', has='Has a representative', prov='provinces', title='Representatives in {}', note=''),
 'ar': dict(n='ممثل', none='لا يوجد ممثل', aria='خريطة ممثلي آباديس في محافظات إيران', cap='اضغط على المحافظة لعرض ممثلها.', src='حدود المحافظات: geoBoundaries (CC BY 4.0)', list='المحافظات', has='يوجد ممثل', prov='محافظة', title='ممثلو محافظة {}', note=''),
}
def _num(lang, n): return fa(n) if lang == 'fa' else (str(n) if lang == 'en' else str(n).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')))
def _num_text(lang, s):
    s = s.translate(str.maketrans('۰۱۲۳۴۵۶۷۸۹', '0123456789'))
    return s.translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')) if lang == 'ar' else s
def _pname(lang, n): return n if lang == 'fa' else PROV_T[lang].get(n, n)

# dealers_i18n.json keys match after spaces/punctuation drop and digit unification.
_DEALER_KEY_DROP = re.compile(r'[\s\u200c.,،؛:!?؟\-–—/\\()«»"\'`]+')
_AR_LETTERS = str.maketrans({'پ': 'ب', 'چ': 'تش', 'ژ': 'ج', 'گ': 'ك', 'ک': 'ك', 'ی': 'ي'})

def _dealer_key(text):
    text = (text or '').translate(str.maketrans('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩', '01234567890123456789'))
    return _DEALER_KEY_DROP.sub('', text)

def _dealer_i18n():
    raw = load('dealers_i18n.json')
    out = {}
    for section in ('names', 'people', 'addresses'):
        bucket = {}
        for key, rec in (raw.get(section) or {}).items():
            bucket.setdefault(_dealer_key(key), rec)
        out[section] = bucket
    return out

def _dealer_text(maps, section, text, lang):
    """EN/AR rendering of one Persian dealer field. Missing keys stay verbatim."""
    rec = maps.get(section, {}).get(_dealer_key(text)) if maps else None
    if not rec or lang not in rec:
        return text
    value = rec[lang]
    if lang == 'ar':
        value = _num_text('ar', value).translate(_AR_LETTERS)
    return value

def _iran_map(have, counts, lang='fa'):
    m = load('iran_provinces.json'); T = DEALER_T[lang]
    paths = []; dots = []
    for n, v in m['p'].items():
        on = n in have; lab = esc(_pname(lang, n)) + (f' – {_num(lang, counts[n])} {T["n"]}' if on else f' – {T["none"]}')
        paths.append(f'<path d="{v["d"]}" class="{"has" if on else "none"}" data-prov="{esc(n)}"' + (' tabindex="0" role="button"' if on else '') + f' aria-label="{lab}"><title>{lab}</title></path>')
        if on: dots.append(f'<circle cx="{v["c"][0]}" cy="{v["c"][1]}" r="5.5"/>')
    return (f'<figure class="iran-map reveal"><svg viewBox="0 0 {m["w"]} {m["h"]}" role="img" aria-label="{esc(T["aria"])}">'
            f'<g class="provs">{"".join(paths)}</g><g class="dots" aria-hidden="true">{"".join(dots)}</g></svg>'
            f'<figcaption>{esc(T["cap"])} <small dir="ltr" lang="en" class="latin-digits">{esc(T["src"])}</small></figcaption></figure>'
            """<script>document.querySelectorAll('.iran-map path.has').forEach(function(p){function go(){var b=document.querySelector('#provChips button[data-prov="'+p.dataset.prov+'"]');if(b&&b.getAttribute('aria-pressed')!=='true'){b.click();}document.querySelectorAll('.iran-map path.on').forEach(function(x){x.classList.remove('on')});p.classList.add('on');var g=document.querySelector('.prov-group[data-prov="'+p.dataset.prov+'"]');if(g)g.scrollIntoView({behavior:'smooth',block:'start'});}p.addEventListener('click',go);p.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});</script>""")

def dealers_widget(lang):
    """Map + province chips + dealer cards. FA stays verbatim; EN/AR use dealers_i18n.json."""
    T = DEALER_T[lang]; data = load('dealers.json'); groups = data['groups']
    i18n = _dealer_i18n() if lang != 'fa' else None
    have = {g['province'] for g in groups if g.get('dealers')}
    counts = {g['province']: len(g.get('dealers') or []) for g in groups}
    total = sum(counts.values())
    chips = ''.join(
        f'<button type="button" data-prov="{esc(pv)}" aria-pressed="false">{esc(_pname(lang, pv))}</button>' if pv in have
        else f'<button type="button" class="none" disabled title="{esc(T["none"])}">{esc(_pname(lang, pv))}</button>'
        for pv in PROVINCES)
    LABELS = {
        'fa': {},
        'en': {'مدیر عامل': 'Managing director', 'شماره تلفن': 'Phone', 'آدرس': 'Address', 'شرکت': 'Company'},
        'ar': {'مدیر عامل': 'المدير العام', 'شماره تلفن': 'رقم الهاتف', 'آدرس': 'العنوان', 'شرکت': 'الشركة'},
    }
    def row(k, v):
        label = LABELS.get(lang, {}).get(k, k)
        if 'تلفن' in k or label in ('Phone', 'رقم الهاتف'):
            # Phone text stays as published (Persian digits included). Only the tel: href is ASCII.
            num = re.sub(r'[^\d۰-۹]', '', v).translate(str.maketrans('۰۱۲۳۴۵۶۷۸۹', '0123456789'))
            v = f'<a href="tel:{num}" dir="ltr">{esc(v)}</a>'
        else:
            if lang != 'fa':
                section = 'addresses' if k == 'آدرس' else 'people'
                v = _dealer_text(i18n, section, v, lang)
            v = esc(v)
        return f'<dt>{esc(label)}:</dt><dd>{v}</dd>'
    out = []
    for g in groups:
        pv, ds = g['province'], g.get('dealers') or []
        title = (g.get('title') or T['title'].format(pv)) if lang == 'fa' else T['title'].format(_pname(lang, pv))
        # Cards follow the page: LTR on EN, RTL on AR. Do not pin them to Persian.
        ents = ''.join(
            f'<div class="dealer"><h3>{esc(_dealer_text(i18n, "names", d["name"], lang) if lang != "fa" else d["name"])}</h3>'
            + (f'<dl>{"".join(row(k, v) for k, v in d.get("rows") or [])}</dl>' if d.get('rows') else '')
            + '</div>' for d in ds)
        out.append(f'<div class="card prov-group reveal" data-prov="{esc(pv)}" id="p-{esc(pv.replace(" ", "-"))}"><h2>{esc(title)}</h2>{ents}</div>')
    note = f'<p class="prov-note">{esc(T["note"])}</p>' if T['note'] else ''
    return f'''<h2 class="reveal" style="margin-bottom:16px">{esc(T["list"])}</h2>
    {_iran_map(have, counts, lang)}
    <div class="prov-chips reveal" id="provChips">{chips}</div>
    <p class="prov-legend"><span><i></i>{esc(T["has"])} ({_num(lang, len(have))} {esc(T["prov"])})</span><span><i class="none"></i>{esc(T["none"])}</span><span>{_num(lang, total)} {esc(T["n"])}</span></p>{note}
    <div class="prov-grid" id="dealerList">{"".join(out)}</div>'''

# Iraq card is the business card from the company (MADAR ALSAHA / MDR Suction Liner).
# Latin legal name stays visible on FA and AR. Phone, email and website stay Latin.
_IRAQ = {
    'tel': '+9647748777783',
    'mail': 'info@Madarhealth.com',
    'web': 'www.madarhealth.com',
    'brand': 'MDR Suction Liner',
    'name_en': 'MADAR ALSAHA MEDICAL SUPPLIES TRADING L.L.C.',
}
INTL_REPS = {
    # Foreign representatives only. Iran provinces stay on the FA dealers page.
    'en': {'list': 'List of Countries', 'title': 'Country Representative for {}', 'empty': 'For this country, please contact the Abadis Med international sales team.',
           'contact': 'Contact us', 'contact_href': 'en/contact-us/',
           'labels': {'name': 'Company', 'brand': 'Brand', 'tel': 'Tel', 'mail': 'Email', 'addr': 'Address', 'ceo': 'CEO', 'web': 'Website'},
           'countries': [('uae', 'UAE', None),
                         ('iraq', 'Iraq', {**_IRAQ, 'name': 'MADAR ALSAHA MEDICAL SUPPLIES TRADING L.L.C.', 'addr': 'Baghdad, Al Arasat, Next to Bloom Hotel'}),
                         ('kenya', 'Kenya', None),
                         ('oman', 'Oman', {'name': 'Gulf Innovation Gate', 'tel': '+968 7708 6660', 'mail': 'info@gulfinnovationgate.com', 'addr': 'Omani House restaurant, No. 105, First Floor, Al Maha St, Busher, Muscat, Sultanate of Oman', 'ceo': 'Dr. Abadi', 'web': 'www.gulfinnovationgate.com'}),
                         ('tajikistan', 'Tajikistan', None),
                         ('uganda', 'Uganda', None)]},
    'ar': {'list': 'قائمة الدول', 'title': 'ممثل دولة {}', 'empty': 'لهذه الدولة، يرجى التواصل مع فريق المبيعات الدولية في آباديس.',
           'contact': 'اتصل بنا', 'contact_href': 'arabic/اتصل-بنا/',
           'labels': {'name': 'الشركة', 'brand': 'العلامة', 'tel': 'الهاتف', 'mail': 'البريد الإلكتروني', 'addr': 'العنوان', 'ceo': 'المدير العام', 'web': 'الموقع الإلكتروني'},
           'countries': [('uae', 'الإمارات العربية المتحدة', None),
                         ('iraq', 'العراق', {**_IRAQ, 'name': 'مدار الصحة لتجارة المستلزمات الطبية ذ.م.م', 'addr': 'بغداد، العرصات، بجانب فندق بلوم'}),
                         ('kenya', 'كينيا', None),
                         ('oman', 'عُمان', {'tel': '+968 7708 6660', 'mail': 'info@gulfinnovationgate.com', 'addr': 'مطعم البيت العُماني، رقم 105، الطابق الأول، شارع المها، بوشر، مسقط – سلطنة عُمان', 'ceo': 'الدكتور عبدي', 'web': 'www.gulfinnovationgate.com'}),
                         ('tajikistan', 'طاجيكستان', None),
                         ('uganda', 'أوغندا', None)]},
}

def _intl_value(field, value, data):
    if field == 'tel':
        return f'<a href="tel:{re.sub(r"[^+0-9]", "", value)}" dir="ltr">{esc(value)}</a>'
    if field == 'mail':
        return f'<a href="mailto:{esc(value.lower())}" dir="ltr">{esc(value)}</a>'
    if field == 'web':
        host = value[8:] if value.startswith('https://') else value[7:] if value.startswith('http://') else value
        return f'<a href="https://{esc(host)}" target="_blank" rel="noopener" dir="ltr">{esc(host)}</a>'
    if field == 'name':
        html = esc(value)
        latin = data.get('name_en')
        if latin and latin != value:
            html += f'<br><bdi dir="ltr">{esc(latin)}</bdi>'
        return html
    if field == 'brand':
        return f'<bdi dir="ltr">{esc(value)}</bdi>'
    return esc(value)

def intl_reps_widget(lang, p='../../'):
    """Foreign country representatives. Iran provinces are not included."""
    T = INTL_REPS[lang]; L = T['labels']
    chips = ''.join(f'<a class="btn" href="#c-{k}" style="border-radius:999px;padding:6px 14px">{esc(n)}</a>' for k, n, _ in T['countries'])
    out = []
    for k, n, d in T['countries']:
        if d:
            rows = []
            for f in ('name', 'brand', 'tel', 'mail', 'addr', 'ceo', 'web'):
                v = d.get(f)
                if not v or f not in L: continue
                rows.append(f'<dt>{esc(L[f])}:</dt><dd>{_intl_value(f, v, d)}</dd>')
            body = f'<div class="dealer"><dl>{"".join(rows)}</dl></div>'
        else:
            body = f'<p class="prov-note">{esc(T["empty"])} <a href="{p}{T["contact_href"]}">{esc(T["contact"])}</a></p>'
        out.append(f'<div class="card prov-group reveal" id="c-{k}"><h2>{esc(T["title"].format(n))}</h2>{body}</div>')
    chip_row = f'\n    <div class="prov-chips reveal" id="intlReps">{chips}</div>' if len(T['countries']) > 1 else ''
    return f'''<h2 class="reveal" style="margin-bottom:16px">{esc(T["list"])}</h2>{chip_row}
    <div class="prov-grid">{"".join(out)}</div>'''

def dealers(write):
    p = '../'
    intro = load('dealers.json').get('intro') or 'لیست نمایندگان فروش محصولات مخازن طبی آبادیس در سراسر کشور'
    main = f'''{page_hero(p, [('لیست نمایندگان', None)], 'لیست <em>نمایندگان</em>', esc(intro))}
  <section class="section"><div class="wrap">
    {dealers_widget('fa')}
    {__import__('pages_home').membership_orbit(p, 'عضویت آبادیس', 'اهداف در حال حرکت')}
  </div></section>'''
    write('dealers/index.html', page(p, 'dealers', 'لیست نمایندگان', intro, main))

# ------------------------------------------------------------------ calculator
def calculator(write):
    p = '../'
    labels = ['صرفه جویی در مصرف آب (لیتر)', 'هزینه مربوط به شست و شو و ضد عفونی (تومان)', 'صرفه جویی در زمان کادر درمان (ساعت)']
    def outs(prefix): return ''.join(f'<div><span>{l}</span><output id="{prefix}{i}">۰</output></div>' for i, l in enumerate(labels))
    main = f'''{page_hero(p, [('محاسبه‌گر', None)], 'محاسبه <em>گر</em>', 'صرفه جویی در مصرف آب، هزینه شست و شو و ضد عفونی و زمان کادر درمان')}
  <section class="section"><div class="wrap">
    <div class="calc-grid">
      <form class="calc reveal" id="calcSurg" onsubmit="return false">
        <h2>بر مبنای تعداد عمل جراحی در سال</h2>
        <div class="form"><label>تعداد عمل در سال *<input type="number" inputmode="numeric" min="0" step="1" name="s" placeholder="مثلاً ۵۰۰۰"></label></div>
        <div class="calc-out">{outs('cs')}</div>
      </form>
      <form class="calc reveal" id="calcBeds" onsubmit="return false">
        <h2>بر مبنای تعداد تخت در مراکز درمانی</h2>
        <div class="form grid g-2" style="gap:12px"><label>تعداد تخت اتاق عمل *<input type="number" inputmode="numeric" min="0" step="1" name="o"></label><label>تعداد تخت ICU|CCU *<input type="number" inputmode="numeric" min="0" step="1" name="i"></label></div>
        <div class="calc-out">{outs('cb')}</div>
      </form>
    </div>
  </div></section>
  <section class="section" style="padding-top:0"><div class="wrap"><div class="doc-links"><a href="../products/suction-bag/">کیسه ساکشن یکبار مصرف</a><a href="../sdgs/">توسعه پایدار</a><a href="../contact/">ارتباط با ما</a></div></div></section>'''
    js = '''<script>
(function(){
  var nf = new Intl.NumberFormat('fa-IR', {maximumFractionDigits: 1});
  function r(x, d){ var m = Math.pow(10, d); return Math.round(x * m) / m; }
  function v(f, n){ var x = parseFloat(String(f.elements[n].value).replace(/[۰-۹]/g, function(c){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(c)})); return isFinite(x) && x > 0 ? x : 0; }
  function set(id, x){ document.getElementById(id).textContent = nf.format(x); }
  var s = document.getElementById('calcSurg'), b = document.getElementById('calcBeds');
  var LAST_KNOWN_USD_TOMAN = 269500, USD_RATE_KEY = 'abadis-usd-toman';
  var USD_RATE_URL = 'https://api.tgju.org/v1/market/indicator/today-table-data/price_dollar_rl?lang=fa&start=0&length=1';
  var usdToman = LAST_KNOWN_USD_TOMAN;
  try { var saved = JSON.parse(localStorage.getItem(USD_RATE_KEY) || ''); if (saved && isFinite(+saved.toman) && +saved.toman > 0) usdToman = +saved.toman; } catch (e) {}
  function surg(){ var S = v(s, 's'); set('cs0', r(S*1.6*9.971, 0)); set('cs1', r(S*2.5*usdToman, 1)); set('cs2', r(S*1.6*2.2*7.1/60, 1)); }
  function beds(){ var O = v(b, 'o'), I = v(b, 'i'), u = O*254 + I*67; set('cb0', r(u*1.6*9.971, 0)); set('cb1', r((O*254 + I*65)*2.5*usdToman, 1)); set('cb2', r(u*1.7*2.2*7.1/60, 1)); }
  function loadUsd(){ if (typeof fetch !== 'function') return; var ctrl = typeof AbortController === 'function' ? new AbortController() : null; var timer = setTimeout(function(){ if (ctrl) ctrl.abort(); }, 8000); fetch(USD_RATE_URL, ctrl ? {cache:'no-store', signal:ctrl.signal} : {cache:'no-store'}).then(function(res){ if (!res.ok) throw new Error('usd'); return res.json(); }).then(function(data){ var cell = data && data.data && data.data[0] && data.data[0][0]; var n = Number(String(cell == null ? '' : cell).replace(/<[^>]*>/g, '').replace(/[,،٬\\s]/g, '')); if (!isFinite(n) || n < 10000) throw new Error('usd'); usdToman = n / 10; try { localStorage.setItem(USD_RATE_KEY, JSON.stringify({toman:usdToman, rial:n, updatedAt:new Date().toISOString(), source:USD_RATE_URL})); } catch (e) {} surg(); beds(); }).catch(function(){}).then(function(){ clearTimeout(timer); }); }
  s.addEventListener('input', surg); b.addEventListener('input', beds); surg(); beds(); loadUsd();
})();
</script>
'''
    write('calculator/index.html', page(p, 'calculator', 'محاسبه گر', 'محاسبه‌گر صرفه جویی کیسه ساکشن یکبار مصرف آبادیس: مصرف آب، هزینه شست و شو و ضد عفونی و زمان کادر درمان.', main, scripts=js))

# ------------------------------------------------------------------ SDGs / توسعه پایدار (full generated page)
# Seven key goals, in live-page order. The squares are the original UN tiles
# from 9243ca72 (FA webps and the EN page's E-WEB / SDG pngs), recolored so the
# field is #066163 → #0d9488 and the white pictogram, number, and title stay #fff.
# Do not replace these with drawn SVG tiles.
_SDG_FA = [
    ('assets/img/c/a74f1583bbe3-240.webp', 'سلامت و تندرستی', 240),
    ('assets/img/c/92ab4af0990c-240.webp', 'آب پاک و بهداشت', 240),
    ('assets/img/c/15eb17f5c3ff-240.webp', 'انرژی پاک و مقرون‌به‌صرفه', 240),
    ('assets/img/c/7b91c29f0cec-240.webp', 'کار شایسته و رشد اقتصادی', 240),
    ('assets/img/c/c40a4113acaa-240.webp', 'صنعت، نوآوری و زیرساخت', 240),
    ('assets/img/c/efac003f8971-240.webp', 'مصرف و تولید مسئولانه', 240),
    ('assets/img/c/19c49c17129e-240.webp', 'اقدام برای اقلیم', 240),
]
_SDG_EN = [
    ('assets/img/c/796ec2dc3c0f-480.webp', 'Good Health and Well-Being', 480),
    ('assets/img/c/206b6ee4b941-480.webp', 'Clean Water and Sanitation', 480),
    ('assets/img/c/6c9f35a323a6-480.webp', 'Affordable and Clean Energy', 480),
    ('assets/img/c/9aa88d5db7e4-480.webp', 'Decent Work and Economic Growth', 480),
    ('assets/img/c/7abbc7340733-480.webp', 'Industry, Innovation and Infrastructure', 480),
    ('assets/img/c/989df7de169c-480.webp', 'Responsible Consumption and Production', 480),
    ('assets/img/c/231b02bafa3f-480.webp', 'Climate Action', 480),
]

_RAINBOW_GOAL_IMG = re.compile(
    r'<img\b[^>]*(?:E-WEB-Goal|Sustainable_Development_Goal|E_SDG-goals_icons|'
    r'a74f1583bbe3|92ab4af0990c|15eb17f5c3ff|7b91c29f0cec|c40a4113acaa|efac003f8971|19c49c17129e)[^>]*>',
    re.I,
)
_GOAL_OL = re.compile(
    r'<ol(?:\s[^>]*)?>\s*<li>(.*?)</li>\s*</ol>(\s*<ul>.*?</ul>)?',
    re.S | re.I,
)
_GOAL_HEAD = re.compile(
    r'(<h[23][^>]*>[^<]*(?:اهداف کلیدی|Key Objectives)[^<]*</h[23]>)',
    re.I,
)


def sdg_icons(lang, prefix):
    """Seven original UN tiles, teal-recolored. The 1–7 list stays in the prose below."""
    rows = _SDG_EN if lang == 'en' else _SDG_FA
    bits = []
    for i, (src, alt, wh) in enumerate(rows):
        bits.append(
            f'<span class="sdg-logo" style="--sdg-i:{i}">'
            f'<img src="{prefix}{src}" width="{wh}" height="{wh}" loading="lazy" decoding="async" alt="{esc(alt)}">'
            f'</span>'
        )
    return f'<div class="sdg-icons" dir="ltr">{"".join(bits)}</div>'


def _strip_rainbow_goals(html):
    """Drop the seven UN rainbow tiles. Leave every other image alone."""
    def repl_section(m):
        block = m.group(0)
        if not _RAINBOW_GOAL_IMG.search(block):
            return block
        cleaned = _RAINBOW_GOAL_IMG.sub('', block)
        text = re.sub(r'<[^>]+>', '', cleaned)
        text = re.sub(r'&nbsp;|\s+', '', text)
        return '' if not text else cleaned
    html = re.sub(r'<section\b[^>]*>.*?</section>', repl_section, html, flags=re.S | re.I)
    return _RAINBOW_GOAL_IMG.sub('', html)


def _merge_goal_lists(html):
    """One ordered list so the seven goals number 1–7, not 1, 1, 1…"""
    matches = list(_GOAL_OL.finditer(html))
    if len(matches) < 2:
        return html
    runs, run = [], [matches[0]]
    for prev, cur in zip(matches, matches[1:]):
        if html[prev.end():cur.start()].strip() == '':
            run.append(cur)
        else:
            runs.append(run)
            run = [cur]
    runs.append(run)
    run = max(runs, key=len)
    if len(run) < 2:
        return html
    items = ''.join(f'<li>{m.group(1)}{m.group(2) or ""}</li>' for m in run)
    start, end = run[0].start(), run[-1].end()
    return html[:start] + f'<ol class="sdg-goals">{items}</ol>' + html[end:]


def _drop_sdg_icons(html):
    """Remove a previous .sdg-icons block, including its nested tiles."""
    key = '<div class="sdg-icons">'
    i = html.find(key)
    if i < 0:
        return html
    j, depth = i + len(key), 1
    while j < len(html) and depth:
        nxt_o = html.find('<div', j)
        nxt_c = html.find('</div>', j)
        if nxt_c < 0:
            return html
        if nxt_o != -1 and nxt_o < nxt_c:
            depth += 1
            j = nxt_o + 4
        else:
            depth -= 1
            j = nxt_c + len('</div>')
    return html[:i] + html[j:]


def finish_sdg_html(html, lang, prefix='../'):
    """Original UN tiles (teal field) + a single 1–7 list. Unifies annual water savings to 12M liters."""
    html = _drop_sdg_icons(_merge_goal_lists(_strip_rainbow_goals(html)))
    html = html.replace('میانگین صرفه‌جویی سالانه حدود </strong><strong>۱۰</strong><strong> میلیون لیتر', 'میانگین صرفه‌جویی سالانه بیش از </strong><strong>۱۲</strong><strong> میلیون لیتر')
    html = html.replace('نرخ سالانه ۱۰ میلیون لیتر', 'نرخ سالانه بیش از ۱۲ میلیون لیتر')
    html = html.replace('10 million liters annually', 'over 12 million liters annually')
    html = html.replace('10 million liters per year', 'over 12 million liters per year')
    html = html.replace('average annual saving of about 10 million liters', 'average annual saving of over 12 million liters')
    icons = sdg_icons(lang, prefix)
    m = _GOAL_HEAD.search(html)
    if m:
        return html[:m.end()] + icons + html[m.end():]
    m = re.search(r'<ol class="sdg-goals">', html)
    if m:
        return html[:m.start()] + icons + html[m.start():]
    return icons + html


def _sdg_sections(p, bl):
    """Build section HTML fragments from /توسعه-پایدار/ blocks (verbatim)."""
    parts = []
    first = True
    i = 0
    for sid, bs in secs(bl):
        h = next((b['text'] for b in bs if b['t'] == 'h'), '')
        body = ''.join(rewrite_html(b['html'], p) for b in bs if b['t'] == 'html')
        tag = 'h2' if first else 'h3'
        size = '1.5rem' if first else '1.25rem'
        parts.append(
            f'<div class="reveal" style="margin-top:34px;--i:{i}">'
            f'<{tag} style="font-size:{size};line-height:1.35;margin-bottom:12px">{esc(h)}</{tag}>'
            f'<div class="prose">{body}</div></div>'
        )
        first = False
        i += 1
    return finish_sdg_html(''.join(parts), 'fa', p)


def sdgs(write):
    """FA توسعه پایدار — commitment page (old /توسعه-پایدار/)."""
    from layout import crumbs
    p = '../'
    bl = B('/توسعه-پایدار/')
    body = _sdg_sections(p, bl)
    head_css, motion_js = about_motion_tags(p)
    hero = sdgs_hero(p, 'fa', 'توسعه <em>پایدار</em>', crumbs(p, [('توسعه پایدار', None)]))
    main = f'''{hero}
  <section class="section sdg-page" id="sdg"><div class="wrap" style="max-width:980px">
    {body}
  </div></section>'''
    write('sdgs/index.html', page(p, 'sdgs', 'توسعه پایدار',
          'سند تعهد شرکت دانش‌بنیان مخازن طبی آبادیس به اهداف توسعه پایدار سازمان ملل (UN SDGs)',
          main, fa_path='sdgs/', extra_head=head_css, html_attrs='data-slogan="t1"', scripts=motion_js))
    redir = (
        '<!DOCTYPE html><html lang="{lang}" dir="{direction}"><head><meta charset="utf-8">'
        '<meta name="robots" content="noindex,nofollow">'
        '<link rel="canonical" href="{canon}">'
        '<meta http-equiv="refresh" content="0; url={url}">'
        '<title>{title}</title></head><body><p><a href="{url}">{title}</a></p>'
        '<script>location.replace("{url}")</script></body></html>'
    )
    write('sustainability/index.html', redir.format(
        lang='fa', direction='rtl', canon='https://abadis-med.com/sdgs/', url='../sdgs/', title='توسعه پایدار'))
    write('en/sustainability/index.html', redir.format(
        lang='en', direction='ltr', canon='https://abadis-med.com/en/sdgs/', url='../sdgs/', title='SDGs'))



# ------------------------------------------------------------------ CSR (Zagros hand-built + مسئولیت اجتماعی / SDG summary blocks)
def csr(write):
    p = '../'
    soc = B('/مسئولیت-اجتماعی/')
    acts = []
    videos = {'1290544': ('P1YTe', 'فعالیت های مخازن طبی آبادیس در بحران کرونا'), '875d853': ('sSfGv', 'جشن روز پرستار')}
    for sid, bs in secs(soc):
        if sid == '736e771': continue      # Zagros: already the main story of this page
        h = next((b for b in bs if b['t'] == 'h'), None)
        if not h: continue
        tag = 'h2'
        body = ''.join(rewrite_html(b['html'], p) for b in bs if b['t'] == 'html' and b.get('html'))
        vid = aparat(*videos[sid]) if sid in videos else ''
        imgs = [b for b in bs if b['t'] == 'img']
        gal = [i for b in bs if b['t'] == 'gallery' for i in b['imgs']]
        g = ''.join(gallery_link(p, i['src'], 'g' + sid, i.get('alt', '')) for i in gal) + ''.join(gallery_link(p, (i.get('href') or i['src']) if (i.get('href') or '').endswith(('.jpg', '.png')) else i['src'], 'g' + sid, i.get('alt', '')) for i in imgs)
        cls = 'photo-grid tall contain' if sid == '55cd337' else 'photo-grid'
        # Photo grids stay outside `.reveal` so lazy images can load (opacity:0 on reveal blocks them in WebKit).
        gal = f'<div class="{cls}">{g}</div>' if g else ''
        acts.append(
            f'<div class="reveal-block" style="margin-top:40px">'
            f'<div class="reveal"><{tag} style="font-size:1.4rem;margin-bottom:12px">{esc(h["text"])}</{tag}>'
            f'<div class="prose">{body}</div>{vid}</div>{gal}</div>'
        )
    act_html = f'''  <section class="section" id="activities"><div class="wrap" style="max-width:980px">
    <span class="eyebrow">مسئولیت اجتماعی</span>
    {''.join(acts)}
  </div></section>'''
    f = SITE / 'مسئولیت-اجتماعی/index.html'
    if not f.is_file():
        f = SITE / 'csr/index.html'
    s = f.read_text(encoding='utf-8')
    block = '<!-- phase2:csr -->\n' + act_html + '\n<!-- /phase2:csr -->\n'
    if '<!-- phase2:csr -->' in s: s = re.sub(r'<!-- phase2:csr -->.*?<!-- /phase2:csr -->\n', lambda m: block, s, flags=re.S)
    else: s = s.replace('</main>', block + '</main>', 1)
    if 'id="lightbox"' not in s:
        from layout import LIGHTBOX
        s = s.replace('</main>\n', '</main>\n' + LIGHTBOX + '\n', 1)
    live = 'مسئولیت-اجتماعی/index.html' if (SITE / 'مسئولیت-اجتماعی/index.html').is_file() else 'csr/index.html'
    write(live, s)


_SVG_PHONE_HERO = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
_SVG_WA_HERO = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>'
_SVG_PIN_HERO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>'


def contact_video_hero(p, lang='fa'):
    """Approved Option C-H3 ([t307u]): Tehran–Shamsabad Connection Radar & Video Hero."""
    from layout import crumbs
    copy = {
        'fa': dict(
            crumb='ارتباط با ما',
            h1='با ما در ارتباط <em>باشید…</em>',
            lead='برای استعلام قیمت، دریافت نمونه، خدمات نصب و پشتیبانی یا همکاری تجاری، با ما در تماس باشید.',
            call='تماس با آبادیس',
            wa='پیام در واتس‌اپ',
            hq_node='دفتر مرکزی (قیطریه)',
            fac_node='کارخانه (شمس‌آباد)',
            cov_badge='پوشش ۳۱ استان، ۱٬۲۸۴ مرکز',
            s1=('مرکز تماس و فروش', '021-92001017'),
            s2=('پشتیبانی مستقیم واتس‌اپ', '+98 910 014 5809'),
            s3=('پست الکترونیک رسمی', 'info@abadis-med.com'),
        ),
        'en': dict(
            crumb='Contact Us',
            h1='Get in Touch <em>With Us…</em>',
            lead='Contact us for price quotes, product samples, installation & support services, or commercial partnership.',
            call='Call Abadis',
            wa='Message on WhatsApp',
            hq_node='Head Office (Qeytarieh)',
            fac_node='Factory (Shamsabad)',
            cov_badge='31 Provinces, 1,284 Centers',
            s1=('Call Center & Sales', '+98 21 9200 1017'),
            s2=('Direct WhatsApp Support', '+98 910 014 5809'),
            s3=('Official Email', 'info@abadis-med.com'),
        ),
        'ar': dict(
            crumb='اتصل بنا',
            h1='تواصلوا <em>معنا…</em>',
            lead='للاستفسار عن الأسعار، طلب العينات، خدمات التركيب والدعم الفني، أو التعاون التجاري، تواصلوا معنا.',
            call='اتصل بآباديس',
            wa='راسلنا عبر واتساب',
            hq_node='المكتب المركزي (قيطريه)',
            fac_node='المصنع (شمس آباد)',
            cov_badge='تغطية ٣١ محافظة، ١٬٢٨٤ مركزاً',
            s1=('مركز الاتصال والمبيعات', '+98 21 9200 1017'),
            s2=('دعم واتساب المباشر', '+98 910 014 5809'),
            s3=('البريد الإلكتروني الرسمي', 'info@abadis-med.com'),
        ),
    }[lang]
    cr = crumbs(p, [(copy['crumb'], None)], lang=lang)
    tel_href = 'tel:02192001017' if lang == 'fa' else 'tel:+982192001017'
    radar_svg = (
        '<svg viewBox="0 0 360 150" width="100%" height="135" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
        '<rect width="360" height="150" rx="16" fill="#06282c"/>'
        '<circle cx="95" cy="78" r="46" stroke="#14b8a6" stroke-opacity="0.28" stroke-dasharray="4 4"/>'
        '<circle cx="95" cy="78" r="26" stroke="#5eead4" stroke-opacity="0.45"/>'
        '<path d="M95 78 Q180 30 265 78" stroke="#5eead4" stroke-width="2.2" stroke-dasharray="5 4"/>'
        '<circle cx="95" cy="78" r="6" fill="#5eead4"/>'
        '<circle cx="265" cy="78" r="6" fill="#2dd4bf"/>'
        '<rect x="92" y="16" width="176" height="24" rx="12" fill="#0b3b40" stroke="#5eead4" stroke-opacity="0.55"/>'
        f'<text x="180" y="32" fill="#5eead4" font-size="11" font-weight="900" text-anchor="middle" font-family="Kalameh,Tahoma">{esc(copy["cov_badge"])}</text>'
        f'<text x="95" y="114" fill="#ecfeff" font-size="11" font-weight="800" text-anchor="middle" font-family="Kalameh,Tahoma">{esc(copy["hq_node"])}</text>'
        f'<text x="265" y="114" fill="#ecfeff" font-size="11" font-weight="800" text-anchor="middle" font-family="Kalameh,Tahoma">{esc(copy["fac_node"])}</text>'
        '</svg>'
    )
    return (
        f'  <section class="page-hero about-hero contact-hero has-playing-video">\n'
        f'    <video class="about-hero-video contact-hero-video is-playing" autoplay muted loop playsinline webkit-playsinline disablepictureinpicture disableremoteplayback preload="metadata" tabindex="-1" aria-hidden="true" poster="{p}assets/media/hero-or-zagros-poster.jpg?v=20261028p">\n'
        f'      <source src="{p}assets/media/hero-or-zagros.mp4?v=20261028p" type="video/mp4">\n'
        f'    </video>\n'
        f'    <div class="wrap cho-h3-center">\n'
        f'      {cr}\n'
        f'      <h1>{copy["h1"]}</h1>\n'
        f'      <p class="lead">{esc(copy["lead"])}</p>\n'
        f'      <div class="contact-hero-ctas">\n'
        f'        <a class="ch-btn-call" href="{tel_href}">{_SVG_PHONE_HERO}<span>{esc(copy["call"])}</span></a>\n'
        f'        <a class="ch-btn-wa" href="https://wa.me/989100145809" target="_blank" rel="noopener">{_SVG_WA_HERO}<span>{esc(copy["wa"])}</span></a>\n'
        f'      </div>\n'
        f'      <div class="cho-radar-wrap">\n'
        f'        <div>{radar_svg}</div>\n'
        f'        <div class="cho-sla-pills">\n'
        f'          <div class="cho-sla-pill"><span>{esc(copy["s1"][0])}</span><b dir="ltr">{esc(copy["s1"][1])}</b></div>\n'
        f'          <div class="cho-sla-pill"><span>{esc(copy["s2"][0])}</span><b dir="ltr">{esc(copy["s2"][1])}</b></div>\n'
        f'          <div class="cho-sla-pill"><span>{esc(copy["s3"][0])}</span><b dir="ltr">{esc(copy["s3"][1])}</b></div>\n'
        f'        </div>\n'
        f'      </div>\n'
        f'    </div>\n'
        f'  </section>'
    )

# ------------------------------------------------------------------ contact extras ([t284u], [t285u])
def contact(write):
    bl = B('/ارتباط-با-ما/')
    def boxes(after):
        out = []; on = False
        for b in bl:
            if b['t'] == 'h': on = (b['text'] == after); continue
            if on and b['t'] == 'box': out.append(f'<div><b>{esc(b["title"])}</b><span>{esc(b["desc"])}</span></div>')
        return ''.join(out)
    from icons import (
        svg_clock, svg_instagram, ch, brand_buttons, social_items, decorate_fa_contact_main,
    )
    brands = brand_buttons([(url, fn(), label) for url, fn, label, _short in social_items('fa')])
    block = f'''<!-- phase2:contact -->
  <section class="section section--alt" id="hours"><div class="wrap grid g-2" style="gap:24px;align-items:start">
    <div class="reveal"><h2 class="with-ico" style="font-size:1.4rem;margin-bottom:14px">{ch(svg_clock())}ساعات کاری</h2><div class="hours">{boxes('ساعات کاری')}</div>
      <h2 class="with-ico" style="font-size:1.4rem;margin:26px 0 14px">{ch(svg_clock())}روزهای تعطیل</h2><div class="hours">{boxes('روزهای تعطیل')}</div></div>
    <div class="card reveal"><h2 class="with-ico" style="font-size:1.4rem;margin-bottom:10px">{ch(svg_instagram())}شبکه‌های اجتماعی</h2><p style="margin:0 0 14px;text-align:start"><a href="https://yek.link/abadis.med" target="_blank" rel="noopener" dir="ltr">https://yek.link/abadis.med</a></p>{brands}</div>
  </div></section>
  <section class="section" id="map"><div class="wrap"><h2 style="font-size:1.4rem;margin-bottom:14px">موقعیت دفتر مرکزی روی نقشه</h2>
    <div class="map-embed reveal"><iframe title="نقشه دفتر مرکزی آبادیس (نشان)" src="https://neshan.org/maps/iframe/places/9399a4513b6974a287127c06bd9269b9#c35.799-51.448-20z-0p/35.79866645611763/51.44826324948928" loading="lazy" allowfullscreen></iframe></div>
    <p class="map-links"><a href="https://neshan.org/maps/places/9399a4513b6974a287127c06bd9269b9" target="_blank" rel="noopener">مسیریابی با نشان</a> · <a href="https://www.google.com/maps/search/?api=1&amp;query=35.79866,51.44826" target="_blank" rel="noopener">Google Maps</a> · <a href="https://waze.com/ul?ll=35.79866,51.44826&amp;navigate=yes" target="_blank" rel="noopener">Waze</a></p>
  </div></section>
<!-- /phase2:contact -->
'''
    f = SITE / 'contact/index.html'; s = f.read_text(encoding='utf-8')
    if '<!-- phase2:contact -->' in s: s = re.sub(r'<!-- phase2:contact -->.*?<!-- /phase2:contact -->\n', lambda m: block, s, flags=re.S)
    else: s = s.replace('</main>', block + '</main>', 1)
    s = re.sub(r'(<main id="main">)(.*?)(</main>)', lambda m: m.group(1) + decorate_fa_contact_main(m.group(2)) + m.group(3), s, count=1, flags=re.S)
    s = re.sub(r'<section class="page-hero(?:[^"]*)">.*?</section>', lambda m: contact_video_hero('../', 'fa'), s, count=1, flags=re.S)
    if 'boss-order.css' not in s:
        s = s.replace('site.css?v=20261205dn">', 'site.css?v=20261205dn">\n<link rel="stylesheet" href="../assets/css/boss-order.css?v=20261205dn">', 1)
    write('contact/index.html', s)


def contact_i18n_main(lang, p):
    from icons import (
        svg_phone, svg_fax, svg_mail, svg_whatsapp, svg_pin, svg_clock, svg_instagram,
        ch, brand_buttons, social_items, WA_URL,
    )
    from layout import page_hero
    is_en = (lang == 'en')
    hero = contact_video_hero(p, lang)
    ways_h = 'Contact Channels' if is_en else 'طرق التواصل'
    cc_lbl = 'Call Center:' if is_en else 'مركز الاتصال:'
    tel_lbl = 'Phone Lines:' if is_en else 'أرقام الهاتف:'
    fax_lbl = 'Fax:' if is_en else 'الفاكس:'
    fax_ext = 'Ext. 28544' if is_en else 'داخلي ٢٨٥٤٤'
    mail_lbl = 'Email:' if is_en else 'البريد الإلكتروني:'
    wa_lbl = 'WhatsApp:' if is_en else 'واتساب:'
    hq_lbl = 'Head Office:' if is_en else 'المكتب المركزي:'
    hq_val = 'Iran, Tehran, Qeytarieh, Andarzgoo Blvd., No. 104, Unit 2' if is_en else 'إيران، طهران، قيطريه، شارع أندرزغو، رقم 104، وحدة 2'
    fac_lbl = 'Factory:' if is_en else 'المصنع:'
    fac_val = 'Iran, Tehran, Shamsabad Industrial Town, Golestan Blvd., Golshan 19, No. 17' if is_en else 'إيران، طهران، مدينة شمس آباد الصناعية، بوليفارد كلستان، كلشن ١٩، رقم ١٧'
    dealers_href = f'{p}en/representatives/' if is_en else f'{p}arabic/قائمة-الممثلين/'
    dealers_lbl = 'Sales Representatives' if is_en else 'قائمة الممثلين'
    form_h = 'Request Form' if is_en else 'نموذج الطلب'
    f_name = 'Full Name' if is_en else 'الاسم الكامل'
    f_org = 'Medical Center / Company' if is_en else 'المركز العلاجي / الشركة'
    f_phone = 'Phone Number' if is_en else 'رقم الهاتف'
    f_topic = 'Subject' if is_en else 'الموضوع'
    f_opts = (['Price Inquiry', 'Sample Request', 'Dealership & Cooperation', 'Export', 'Support & Installation']
              if is_en else ['استعلام السعر', 'طلب عينة', 'الوكالة والتعاون', 'التصدير', 'الدعم والتركيب'])
    f_msg = 'Message' if is_en else 'الرسالة'
    f_btn = 'Send Request' if is_en else 'إرسال الطلب'
    hours_h = 'Working Hours' if is_en else 'ساعات العمل'
    hol_h = 'Official Holidays' if is_en else 'العطلات الرسمية'
    soc_h = 'Social Networks' if is_en else 'الشبكات الاجتماعية'
    map_h = 'Head Office Location on Map' if is_en else 'موقع المكتب المركزي على الخريطة'
    opts_html = ''.join(f'<option>{esc(o)}</option>' for o in f_opts)
    brands = brand_buttons([(url, fn(), label) for url, fn, label, _short in social_items(lang)])
    hours_html = (
        '<div><b>Saturday to Tuesday</b><span>7:30 AM – 4:30 PM</span></div><div><b>Wednesdays</b><span>7:30 AM – 3:30 PM</span></div>'
        if is_en else
        '<div><b>السبت إلى الثلاثاء</b><span>٧:٣٠ صباحاً حتى ٤:٣٠ مساءً</span></div><div><b>الأربعاء</b><span>٧:٣٠ صباحاً حتى ٣:٣٠ مساءً</span></div>'
    )
    hol_html = (
        '<div><b>Nowruz Holiday</b><span>March 21 – April 2</span></div><div><b>Year-End</b><span>March 18 – March 20</span></div>'
        if is_en else
        '<div><b>عطلة النوروز</b><span>١ إلى ١٣ فروردين</span></div><div><b>نهاية العام</b><span>٢٧ إلى ٢٩ اسفند</span></div>'
    )
    return f'''{hero}
  <section class="section"><div class="wrap grid g-2" style="gap:24px;align-items:start">
    <div class="card reveal">
      <h2 style="font-size:1.4rem;margin-bottom:16px">{esc(ways_h)}</h2>
      <dl class="contact-dl">
        <dt>{ch(svg_phone())}{esc(cc_lbl)}</dt><dd><a href="tel:+982192001017" dir="ltr">02192001017</a></dd>
        <dt>{ch(svg_phone())}{esc(tel_lbl)}</dt><dd><a href="tel:+982122671845" dir="ltr">02122671845</a> | <a href="tel:+982122205502" dir="ltr">02122205502</a><br><a href="tel:+982122215503" dir="ltr">02122215503</a> | <a href="tel:+982122218910" dir="ltr">02122218910</a></dd>
        <dt>{ch(svg_fax())}{esc(fax_lbl)}</dt><dd><span dir="ltr">02141425555</span> | {esc(fax_ext)}</dd>
        <dt>{ch(svg_mail())}{esc(mail_lbl)}</dt><dd><a href="mailto:info@abadis-med.com">info@abadis-med.com</a></dd>
        <dt>{ch(svg_whatsapp())}{esc(wa_lbl)}</dt><dd><a href="{WA_URL}" target="_blank" rel="noopener" dir="ltr">+989100145809</a></dd>
        <dt>{ch(svg_pin())}{esc(hq_lbl)}</dt><dd>{esc(hq_val)}</dd>
        <dt>{ch(svg_pin())}{esc(fac_lbl)}</dt><dd>{esc(fac_val)}</dd>
      </dl>
      <div class="doc-links"><a href="{dealers_href}">{esc(dealers_lbl)}</a></div>
    </div>
    <form class="card form reveal" id="leadForm" data-abadis-form="contact" data-mailto-form="info@abadis-med.com" data-subject="Website Inquiry">
      <h2 style="font-size:1.4rem">{esc(form_h)}</h2>
      <input type="hidden" name="form_name" value="contact">
      <label class="hp-field" aria-hidden="true">Leave blank<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label>
      <label>{esc(f_name)}<input name="name" required autocomplete="name"></label>
      <label>{esc(f_org)}<input name="org" autocomplete="organization"></label>
      <label>{esc(f_phone)}<input name="phone" type="tel" dir="ltr" required autocomplete="tel" inputmode="tel"></label>
      <label>{esc(f_topic)}<select name="topic">{opts_html}</select></label>
      <label>{esc(f_msg)}<textarea name="msg"></textarea></label>
      <button class="btn btn-primary" type="submit">{esc(f_btn)}</button>
      <p class="form-status" id="formStatus" role="status" aria-live="polite"></p>
    </form>
  </div></section>
  <section class="section section--alt" id="hours"><div class="wrap grid g-2" style="gap:24px;align-items:start">
    <div class="reveal"><h2 class="with-ico" style="font-size:1.4rem;margin-bottom:14px">{ch(svg_clock())}{esc(hours_h)}</h2><div class="hours">{hours_html}</div>
      <h2 class="with-ico" style="font-size:1.4rem;margin:26px 0 14px">{ch(svg_clock())}{esc(hol_h)}</h2><div class="hours">{hol_html}</div></div>
    <div class="card reveal"><h2 class="with-ico" style="font-size:1.4rem;margin-bottom:10px">{ch(svg_instagram())}{esc(soc_h)}</h2><p style="margin:0 0 14px;text-align:start"><a href="https://yek.link/abadis.med" target="_blank" rel="noopener" dir="ltr">https://yek.link/abadis.med</a></p>{brands}</div>
  </div></section>
  <section class="section" id="map"><div class="wrap"><h2 style="font-size:1.4rem;margin-bottom:14px">{esc(map_h)}</h2>
    <div class="map-embed reveal"><iframe title="Abadis Head Office Map" src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12944.211131436843!2d51.4482284!3d35.7986375!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xcb1043d42c92e72e!2zQWJhZGlzIE1lZGljYWwgfCDZhdiu2KfYstmGINi32KjbjCDYotio2KfYr9uM2LM!5e0!3m2!1sen!2s!4v1614425899752!5m2!1sen!2s" loading="lazy" allowfullscreen></iframe></div>
    <p class="map-links"><a href="https://www.google.com/maps/search/?api=1&amp;query=35.79866,51.44826" target="_blank" rel="noopener">Google Maps</a> · <a href="https://waze.com/ul?ll=35.79866,51.44826&amp;navigate=yes" target="_blank" rel="noopener">Waze</a></p>
  </div></section>'''


CUST_T = {
 'fa': dict(
     h='خانواده سبز آبادیس',
     lead='۱٬۲۴۲ بیمارستان و ۴۲ مرکز جراحی روی نقشه و در جدول.',
     feat_h='مراکز درمانی منتخب با نشان و پیوند مستقیم',
     feat_lead='لیست مراکز درمانی که به خانواده سبز آبادیس پیوستند',
     web_btn='وب سایت مجموعه',
     intl_badge='مرزهای بین‌المللی خانواده سبز آبادیس',
     intl_title='حضور صادراتی و تجهیز مراکز درمانی در منطقه: عراق · عمان · ازبکستان',
     intl_sub='علاوه بر ۱٬۲۸۴ مرکز درمانی در ۳۱ استان ایران، محصولات و سیستم‌های ساکشن آبادیس در مراکز درمانی کشورهای عراق، عمان و ازبکستان نیز در حال خدمت‌رسانی هستند.',
 ),
 'en': dict(
     h='Abadis Green Family',
     lead='1,242 hospitals and 42 surgery centers across all 31 provinces on the interactive map and directory.',
     feat_h='Featured Healthcare Centers with Logo & Direct Link',
     feat_lead='Leading hospitals and surgical centers that have joined the Abadis Green Family',
     web_btn='Visit Facility Website',
     intl_badge='International Export Presence',
     intl_title='Regional Healthcare Footprint: Iraq · Oman · Uzbekistan',
     intl_sub='Alongside 1,284 healthcare centers across all 31 provinces of Iran, Abadis suction systems and medical consumables actively serve hospitals and clinics in Iraq, Oman, and Uzbekistan.',
 ),
 'ar': dict(
     h='عائلة آباديس الخضراء',
     lead='١٬٢٤٢ مستشفى و٤٢ مركز جراحة في ٣١ محافظة على الخريطة التفاعلية وفي الجدول.',
     feat_h='مراكز علاجية مختارة مع الشعار والرابط المباشر',
     feat_lead='قائمة المراكز العلاجية والمستشفيات التي انضمت إلى عائلة آباديس الخضراء',
     web_btn='الموقع الإلكتروني للمركز',
     intl_badge='الحضور الدولي والتصديري',
     intl_title='تجهيز المراكز العلاجية إقليمياً: العراق · عُمان · أوزبكستان',
     intl_sub='إلى جانب ١٬٢٨٤ مركزاً علاجياً في ٣١ محافظة إيرانية، تخدم أنظمة ومستلزمات الشفط من آباديس المستشفيات والمراكز الصحية في العراق وعُمان وأوزبكستان.',
 ),
}
def iran_centers_section(p, lang):
    """Live default: the cleaned workbook (1,242 hospitals + 42 surgery centers) + regional export strip."""
    T = CUST_T[lang]
    globe_svg = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
    return f'''<section class="section" id="green-family">
  <div class="wrap">
    <div class="section-head reveal"><h2>{esc(T["h"])}</h2><p>{esc(T["lead"])}</p></div>
    <div class="cust-intl-banner reveal" style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:16px 20px;margin-bottom:18px;border-radius:18px;background:linear-gradient(135deg,rgba(5,104,107,0.10),rgba(13,148,136,0.04));border:1px solid rgba(5,104,107,0.22)">
      <div style="display:flex;align-items:center;gap:14px;min-width:240px;flex:1">
        <span style="width:44px;height:44px;border-radius:12px;background:#05686b;color:#fff;display:grid;place-items:center;flex-shrink:0">{globe_svg}</span>
        <div>
          <span style="display:inline-block;font-size:.76rem;font-weight:800;color:#05686b;margin-bottom:2px">{esc(T["intl_badge"])}</span>
          <strong style="display:block;font-size:1.02rem;font-weight:900;color:var(--ink,#07282b)">{esc(T["intl_title"])}</strong>
          <p style="margin:4px 0 0;font-size:.86rem;color:var(--muted,#4d6c70);line-height:1.6">{esc(T["intl_sub"])}</p>
        </div>
      </div>
    </div>
    <div data-iran-centers data-src="{p}assets/data/iran-hospitals-centers.json" data-map="{p}assets/data/iran-provinces.json" data-lang="{lang}"></div>
  </div>
</section>
<script src="{p}assets/js/iran-centers.js?v=20261028p" defer></script>'''


def featured_logos_section(lang='fa', p='../'):
    from customers_i18n import translate_hospital
    T = CUST_T[lang]
    bl = B('/مشتریان-ما/')
    items = bl[1]['items']
    cards = []
    for it in items:
        im = next((x for x in it['blocks'] if x['t'] == 'img'), None)
        name_fa = next((x['text'] for x in it['blocks'] if x['t'] == 'h'), '')
        name_loc = name_fa if lang == 'fa' else translate_hospital(name_fa, lang)
        bt = next((x for x in it['blocks'] if x['t'] == 'btn'), None)
        pic = picture(p, im['src'], name_loc, 300) if im else ''
        lg = f'<div class="lg">{pic}</div>' if pic else f'<div class="lg txt" aria-hidden="true">{esc(name_loc[:1])}</div>'
        link = f'<a href="{esc(bt["href"])}" target="_blank" rel="noopener">{esc(T["web_btn"])}</a>' if bt and bt.get('href') else ''
        cards.append(f'<div class="logo-card" data-name="{esc(name_loc)}">{lg}<strong>{esc(name_loc)}</strong>{link}</div>')
    return f'''  <section class="section section--alt" id="featured-logos"><div class="wrap">
    <div class="section-head reveal"><h2>{esc(T["feat_h"])}</h2><p>{esc(T["feat_lead"])}</p></div>
    <div class="logo-grid" id="custGrid" data-paged="12">{''.join(cards)}</div>
  </div></section>'''


def customers_all(lang='fa', p='../'):
    return iran_centers_section(p, lang) + '\n' + featured_logos_section(lang, p)

# ------------------------------------------------------------------ customers
def customers(write):
    p = '../'; bl = B('/مشتریان-ما/')
    head = bl[0]['text']; items = bl[1]['items']
    nimg = sum(1 for it in items if any(x['t'] == 'img' for x in it['blocks']))
    from layout import crumbs
    head_css, motion_js = about_motion_tags(p)
    hero = customers_hero(p, 'fa', 'خانواده سبز <em>آبادیس</em>', crumbs(p, [('خانواده سبز آبادیس (مشتریان ما)', None)]))
    main = f'''{hero}
  {customers_all('fa', p)}'''
    write('customers/index.html', page(p, 'customers', 'خانواده سبز آبادیس', head, main,
          extra_head=head_css, html_attrs='data-slogan="t1"', scripts=motion_js))
    for rel, prefix, lang, title, h1_h, desc in (
        ('green-family-map/index.html', '../', 'fa', 'خانواده سبز آبادیس', 'خانواده سبز <em>آبادیس</em>', 'نقشه و فهرست بیمارستان‌ها و مراکز جراحی.'),
        ('en/green-family-map/index.html', '../../', 'en', 'Abadis green family', 'Abadis Green Family · <em>Our Customers</em>', 'Map and list of hospitals and surgery centers.'),
        ('arabic/green-family-map/index.html', '../../', 'ar', 'عائلة آباديس الخضراء', 'عائلة آباديس الخضراء · <em>عملاؤنا</em>', 'خريطة وقائمة المستشفيات ومراكز الجراحة.'),
    ):
        h_css, m_js = about_motion_tags(prefix)
        body = f'''{customers_hero(prefix, lang, h1_h, crumbs(prefix, [(title, None)], lang=lang))}
  {iran_centers_section(prefix, lang)}'''
        write(rel, page(prefix, 'customers', title, desc, body, lang=lang, fa_path='customers/',
              extra_head=h_css, html_attrs='data-slogan="t1"', scripts=m_js))
    return len(items), nimg

# ------------------------------------------------------------------ academy (was «تجارب ما»)
ACADEMY_MARK = '<svg viewBox="0 0 40 40" aria-hidden="true" width="34" height="34"><rect x="2" y="2" width="36" height="36" rx="11" fill="#066163"/><path d="M8 17l12-6 12 6-12 6z" fill="#fff"/><path d="M13 20v6c0 2 3.5 4 7 4s7-2 7-4v-6" fill="none" stroke="#fff" stroke-width="2.2"/><path d="M32 17v7" stroke="#bfe3e2" stroke-width="2.2" stroke-linecap="round"/></svg>'
AC_COPY = {
    'fa': dict(brand='آکادمی آبادیس', back='سایت آبادیس', lock='محتوای تأییدشده — فقط خواندنی',
               h1='آکادمی آبادیس', lead='درگاه سه‌مرحله‌ای آموزش، استخدام و گروه‌های شغلی. بازدید فقط‌خواندنی است.',
               all='همه', p1='فاز ۱ — استقرار', p2='فاز ۲ — استخدام و آزمون‌ها', p3='فاز ۳ — تگ‌ها و گروه‌های شغلی هوشمند',
               ind='صنعتی — مبتنی بر تجربه', hr='داخلی — آموزش HR ویژن',
               mods=[
                   ('field', 'ماژول‌های بالینی و میدانی'),
                   ('field', 'مطالعات موردی بیمارستانی'),
                   ('field', 'عیب‌یابی دستگاه'),
                   ('field', 'راهنمای میدانی کنترل عفونت'),
                   ('hr', 'شرح شغل'),
                   ('hr', 'ویدیوی آشنایی و آموزش بدو ورود'),
                   ('hr', 'پایگاه دانش فنی داخلی'),
                   ('hire', 'آزمون فنی و شغلی'),
                   ('hire', 'پیش‌نمایش MBTI'),
                   ('hire', 'پیش‌نمایش گردش‌کار مصاحبه هوش مصنوعی'),
                   ('tag', 'تگ محتوا'),
                   ('tag', 'تگ شغلی هوش مصنوعی'),
                   ('tag', 'فیلتر گروه‌های شغلی روی دوره، ویدیو و ارزیابی'),
               ]),
    'en': dict(brand='Abadis Academy', back='Abadis site', lock='Verified content — read only',
               h1='Abadis Academy', lead='A three-phase portal for training, hiring and job groups. Visitors can only read.',
               all='All', p1='Phase 1 — Rollout', p2='Phase 2 — Hiring and exams', p3='Phase 3 — Smart tags and job groups',
               ind='Industrial — from field experience', hr='Internal — Vision HR training',
               mods=[
                   ('field', 'Clinical and field modules'),
                   ('field', 'Hospital case studies'),
                   ('field', 'Device troubleshooting'),
                   ('field', 'Infection-control field guides'),
                   ('hr', 'Job descriptions'),
                   ('hr', 'Onboarding and training videos'),
                   ('hr', 'Internal technical knowledge base'),
                   ('hire', 'Technical and role exams'),
                   ('hire', 'MBTI preview'),
                   ('hire', 'AI interview workflow preview'),
                   ('tag', 'Content tags'),
                   ('tag', 'AI job tags'),
                   ('tag', 'Job groups filtering courses, videos and assessments'),
               ]),
    'ar': dict(brand='أكاديمية آباديس', back='موقع آباديس', lock='محتوى موثّق — للقراءة فقط',
               h1='أكاديمية آباديس', lead='بوابة من ثلاث مراحل للتدريب والتوظيف ومجموعات العمل. الزيارة للقراءة فقط.',
               all='الكل', p1='المرحلة ١ — الاستقرار', p2='المرحلة ٢ — التوظيف والاختبارات', p3='المرحلة ٣ — الوسوم ومجموعات العمل الذكية',
               ind='صناعي — مبني على الخبرة', hr='داخلي — تدريب الموارد البشرية',
               mods=[
                   ('field', 'وحدات سريرية وميدانية'),
                   ('field', 'دراسات حالة للمستشفيات'),
                   ('field', 'استكشاف أعطال الأجهزة'),
                   ('field', 'أدلة ميدانية لمكافحة العدوى'),
                   ('hr', 'الوصف الوظيفي'),
                   ('hr', 'فيديو التهيئة والتدريب'),
                   ('hr', 'قاعدة المعرفة الفنية الداخلية'),
                   ('hire', 'اختبارات فنية ووظيفية'),
                   ('hire', 'معاينة MBTI'),
                   ('hire', 'معاينة مسار مقابلة الذكاء الاصطناعي'),
                   ('tag', 'وسوم المحتوى'),
                   ('tag', 'وسوم وظيفية بالذكاء الاصطناعي'),
                   ('tag', 'تصفية مجموعات العمل للدورات والفيديو والتقييم'),
               ]),
}

def _academy_shell(html, p, lang):
    t = AC_COPY[lang]
    head = f'''<header class="ac-header" data-tone="light"><div class="wrap ac-bar">
    <a class="ac-brand" href="{p}academy/">{ACADEMY_MARK}<span><b>{esc(t["brand"])}</b><small>Abadis Academy</small></span></a>
    <div class="ac-cta"><span class="ac-lock">{esc(t["lock"])}</span><a class="ac-back" href="{p}">{esc(t["back"])}</a></div>
  </div></header>'''
    foot = f'''<footer class="ac-footer"><div class="wrap"><span>{ACADEMY_MARK} {esc(t["brand"])}</span><span class="ac-lock">{esc(t["lock"])}</span></div></footer>'''
    html = re.sub(r'<header class="header" id="header">.*?</header>', lambda m: head, html, count=1, flags=re.S)
    html = re.sub(r'<footer.*?</footer>', lambda m: foot, html, count=1, flags=re.S)
    return html.replace('<body>', '<body class="academy">', 1)

def _academy_main(p, lang, stories):
    t = AC_COPY[lang]
    mods = ''.join(
        f'<article class="ac-card ac-mod" data-ac-mod="{k}"><h3>{esc(label)}</h3></article>'
        for k, label in t['mods'])
    phases = (
        f'<section class="ac-phase" id="phase-1"><h2>{esc(t["p1"])}</h2>'
        f'<p class="eyebrow">{esc(t["ind"])}</p><p class="eyebrow">{esc(t["hr"])}</p>'
        f'<div class="ac-grid ac-grid--2" id="experiences">{stories}</div></section>'
        f'<section class="ac-phase" id="phase-2"><h2>{esc(t["p2"])}</h2></section>'
        f'<section class="ac-phase" id="phase-3"><h2>{esc(t["p3"])}</h2></section>'
    )
    filters = ''.join(
        f'<button type="button" data-ac-filter="{k}" aria-pressed="{"true" if k == "all" else "false"}">{esc(lab)}</button>'
        for k, lab in (('all', t['all']), ('field', t['ind']), ('hr', t['hr']), ('hire', t['p2']), ('tag', t['p3'])))
    script = '''<script>(function(){document.querySelectorAll("[data-ac-filter]").forEach(function(btn){btn.addEventListener("click",function(){var key=btn.getAttribute("data-ac-filter");btn.parentElement.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",b===btn?"true":"false");});document.querySelectorAll("[data-ac-mod]").forEach(function(el){el.hidden=key!=="all"&&el.getAttribute("data-ac-mod")!==key;});});});})();</script>'''
    return f'''<main id="main">
  <section class="ac-hero"><div class="wrap">
    <p class="ac-lock">{esc(t["lock"])}</p>
    <h1>{esc(t["h1"])}</h1>
    <p class="ac-lead">{esc(t["lead"])}</p>
  </div></section>
  <section class="section" id="phases"><div class="wrap">
    <div class="ac-filters" role="group">{filters}</div>
    <div class="ac-grid">{mods}</div>
    <div class="ac-phases">{phases}</div>
  </div></section>
</main>
{script}'''

def experiences(write):
    bl = B('/تجارب-ما/')
    cards = []; cur = None
    for b in bl:
        if b['t'] == 'h':
            cur = [b['text'], '']; cards.append(cur)
        elif b['t'] == 'html' and cur:
            cur[1] += rewrite_html(b['html'], '../')
    stories = ''.join(
        f'<article class="ac-card ac-exp" lang="fa" dir="rtl"><h3>{esc(t)}</h3><div class="prose">{h}</div></article>'
        for t, h in cards)
    specs = (
        ('academy/index.html', '../', 'fa', ''),
        ('en/academy/index.html', '../../', 'en', 'en/'),
        ('arabic/academy/index.html', '../../', 'ar', 'arabic/'),
    )
    for rel, p, lang, fa_path in specs:
        t = AC_COPY[lang]
        main = _academy_main(p, lang, stories)
        can = {'fa': 'academy/', 'en': 'en/academy/', 'ar': 'arabic/academy/'}[lang]
        html = page(p, 'experiences', t['h1'], t['lead'], main, lang=lang, fa_path='academy/', canonical_path=can)
        html = re.sub(r'<main id="main">\s*<main id="main">', '<main id="main">', html).replace('</main>\n</main>', '</main>')
        write(rel, _academy_shell(html, p, lang))
        login = (f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8">'
                 f'<meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0; url=../">'
                 f'<title>{esc(t["h1"])}</title></head><body><p><a href="../">{esc(t["h1"])}</a></p>'
                 f'<script>location.replace("../")</script></body></html>')
        write(rel.replace('index.html', 'login/index.html'), login)
    stub = '<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><link rel="canonical" href="../academy/"><meta http-equiv="refresh" content="0; url=../academy/#experiences"><title>آکادمی آبادیس</title></head><body><p><a href="../academy/#experiences">آکادمی آبادیس</a></p><script>location.replace("../academy/#experiences")</script></body></html>'
    write('experiences/index.html', stub)

# ------------------------------------------------------------------ downloads
def downloads(write):
    p = '../'; bl = B('/کاتالوگ/')
    items = next(b for b in bl if b['t'] == 'listing')['items']
    cards = []
    for it in items:
        im = next((x for x in it['blocks'] if x['t'] == 'img'), None)
        title = next((x['text'] for x in it['blocks'] if x['t'] == 'h'), '')
        bt = next((x for x in it['blocks'] if x['t'] == 'btn'), None)
        pic = picture(p, im['src'], title, 600) if im else ''
        ph = f'<div class="ph">{pic}</div>' if pic else f'<div class="ph txt"><img src="{p}assets/img/abadis-logo-teal.png" width="658" height="309" alt=""></div>'
        ph_style = ph.replace('class="ph"', 'class="ph" style="aspect-ratio:1;background:#fff"')
        cards.append(f'<a class="post-card dl-card reveal" href="{esc(bt["href"])}" target="_blank" rel="noopener">{ph_style}<div class="body"><h3>{esc(title)}</h3><span class="go">{esc(bt["text"])} (PDF) ↓</span></div></a>')
    main = f'''{page_hero(p, [('مرکز دانلود', None)], 'مرکز دانلود', 'کاتالوگ‌ها و راهنماهای محصولات مخازن طبی آبادیس')}
  <section class="section"><div class="wrap"><div class="post-grid">{''.join(cards)}</div></div></section>'''
    write('downloads/index.html', page(p, 'downloads', 'مرکز دانلود', 'دانلود کاتالوگ محصولات مخازن طبی آبادیس', main))
    return len(items)

# ------------------------------------------------------------------ install guide (hub + 2)
def install(write):
    p = '../'; bl = B('/راهنمای-نصب/')
    imgs = [b for b in bl if b['t'] == 'img']
    hs = [b for b in bl if b['t'] == 'h']
    targets = ['tanks/', 'end-user/']
    cards = ''.join(f'<a class="pcard reveal" href="{targets[i]}"><div class="ph">{picture(p, imgs[i]["src"], hs[i]["text"], 700)}</div><strong>{esc(hs[i]["text"])}</strong><span class="go">مشاهده راهنما ←</span></a>' for i in range(2))
    side = picture(p, imgs[2]['src'], 'نصب مخازن آبادیس', 700) if len(imgs) > 2 else ''
    main = f'''{page_hero(p, [('راهنمای نصب', None)], 'راهنمای نصب')}
  <section class="section"><div class="wrap install-hub" style="display:grid;grid-template-columns:2fr 1fr;gap:18px;align-items:start">
    <div class="grid g-2">{cards}</div>
    {f'<div class="media-frame reveal" style="border-radius:20px;overflow:hidden">{side}</div>' if side else ''}
  </div></section>
  <section class="section" style="padding-top:0"><div class="wrap"><div class="doc-links"><a href="../faq/">پرسش های متداول</a><a href="../downloads/">مرکز دانلود</a><a href="../products/">محصولات</a></div></div></section>'''
    write('install-guide/index.html', page(p, 'install', 'راهنمای نصب', 'راهنمای نصب مخازن و راهنمای استفاده کاربر نهایی کیسه‌های ساکشن آبادیس', main))
    # tanks
    p = '../../'; bl = B('/راهنمای-نصب/راهنمای-نصب-مخازن/')
    blocks = []; anchors = []
    for sid, bs in secs(bl):
        tabs = next((b for b in bs if b['t'] == 'tabs'), None)
        if not tabs: continue
        h = next(b['text'] for b in bs if b['t'] == 'h')
        aid = f'g{len(blocks)+1}'; anchors.append(f'<a href="#{aid}">{esc(h)}</a>')
        steps = []
        for t in tabs['tabs']:
            pics = ''.join(gallery_link(p, x, aid, t['title'], 700, 1200) for x in t.get('imgs', []))
            steps.append(f'<div class="step reveal">{f"<div class=ph>{pics}</div>" if pics else ""}<div class="tx"><b>{esc(t["title"])}</b>{rewrite_html(t["html"], p)}</div></div>')
        blocks.append(f'<div class="guide-block" id="{aid}"><h2 class="reveal" style="margin-bottom:16px">{esc(h)}</h2><div class="steps">{"".join(steps)}</div></div>')
    main = f'''{page_hero(p, [('راهنمای نصب', '../'), ('راهنمای نصب مخازن', None)], 'راهنمای نصب مخازن')}
  <nav class="anchors" aria-label="بخش‌های صفحه"><div class="wrap">{''.join(anchors)}</div></nav>
  <section class="section"><div class="wrap">{''.join(blocks)}</div></section>'''
    write('install-guide/tanks/index.html', page(p, 'install', 'راهنمای نصب مخازن', 'نحوه نصب مخازن ساکشن آبادیس بر روی پایه پرتابل، کنسول و پایه ترولی', main, lightbox=True))
    # end user
    vids = [('پرتابل', 'LiEf2'), ('تکی', 'Nc7hg'), ('سری', 'Yp2bl')]
    cards = ''.join(f'<div class="reveal"><h2 style="font-size:1.3rem;margin-bottom:12px">{t}</h2>{aparat(c, "راهنمای استفاده کاربر نهایی — " + t)}</div>' for t, c in vids)
    main = f'''{page_hero(p, [('راهنمای نصب', '../'), ('راهنمای استفاده کاربر نهایی', None)], 'راهنمای استفاده کاربر نهایی')}
  <section class="section"><div class="wrap grid g-3" style="gap:20px">{cards}</div></section>'''
    write('install-guide/end-user/index.html', page(p, 'install', 'راهنمای استفاده کاربر نهایی', 'ویدیوهای راهنمای استفاده کاربر نهایی کیسه ساکشن آبادیس: پرتابل، تکی و سری', main))

# ------------------------------------------------------------------ FAQ
def faq(write):
    p = '../'; bl = B('/پرسش-های-متداول/')
    groups = []; cur = None
    for b in bl:
        if b['t'] == 'h' and b['lvl'] == 2: cur = b['text']
        elif b['t'] == 'faq': groups.append((cur, b['items']))
    body = ''.join(f'<div class="faq-group reveal"><h2>{esc(t)}</h2>{faq_list(items, p)}</div>' for t, items in groups)
    nav = ''.join(f'<a href="#f{i}">{esc(t)}</a>' for i, (t, _) in enumerate(groups))
    body = ''.join(f'<div class="faq-group reveal" id="f{i}"><h2>{esc(t)}</h2>{faq_list(items, p)}</div>' for i, (t, items) in enumerate(groups))
    from faq_images import inject_faq_html
    body = inject_faq_html(body, p, 'fa')
    main = f'''{page_hero(p, [('پرسش های متداول', None)], 'پرسش های متداول')}
  <nav class="anchors" aria-label="بخش‌های صفحه"><div class="wrap">{nav}</div></nav>
  <section class="section"><div class="wrap" style="max-width:900px">{body}</div></section>'''
    write('faq/index.html', page(p, 'faq', 'پرسش های متداول', 'پرسش های متداول درباره محصولات، باربری، سفارش و نصب مخازن طبی آبادیس', main))

# ------------------------------------------------------------------ careers + jobs
JOB_SLUGS = {'منشی': 'secretary', 'کارشناس تحقیق و توسعه': 'rnd-specialist', 'کارشناس فروش': 'sales-specialist',
             'کارشناس صادرات': 'export-specialist', 'کارشناس تحقیقات بازار': 'market-research', 'کارشناس تضمین کیفیت': 'quality-assurance',
             'مدیر فروش': 'sales-manager', 'کارشناس حسابداری': 'accountant', 'کارمند وصول مطالبات': 'collections-officer'}
FORM_TITLES = 'مدیرعامل مدیر فروش مدیر بازرگانی مدیر حسابداری مدیر مالی مدیر منابع انسانی مدیر محصول مدیر کارخانه سرپرست فنی کارخانه حسابداری ارشد حسابداری فروش کارشناس فروش انباردار اپراتور دستگاه تزریق کارشناس دستگاه تزریق تحصیلدار کارشناس نصب و راه اندازی کارشناس پشتیبان فروش مسئول دفتر منشی کارمند وصول'
FORM_OPTS = ['مدیرعامل', 'مدیر فروش', 'مدیر بازرگانی', 'مدیر حسابداری', 'مدیر مالی', 'مدیر منابع انسانی', 'مدیر محصول', 'مدیر کارخانه', 'سرپرست فنی کارخانه',
             'حسابداری ارشد', 'حسابداری فروش', 'کارشناس فروش', 'انباردار', 'اپراتور دستگاه تزریق', 'کارشناس دستگاه تزریق', 'تحصیلدار',
             'کارشناس نصب و راه اندازی', 'کارشناس پشتیبان فروش', 'مسئول دفتر', 'منشی', 'کارمند وصول']
# List columns from live Gravity Form #2 (فرصت های همکاری), WP REST 2026-10-06 — no file upload field.
EDU_COLS = ['مقطع تحصیلی', 'نام موسسه آموزشی', 'نوع مدرک آموزشی', 'نام گرایش یا رشته', 'زمان آموزش (شروع - خاتمه)', 'معدل']
WORK_COLS = ['نام سازمان', 'عنوان شغل', 'مدت همکاری(شروع-خاتمه)', 'آخرین دریافتی', 'نام مدیر', 'تلفن تماس', 'علت قطع همکاری']
EXPECT_COLS = ['امنیت شغلی', 'محیط آرام', 'همکاران', 'نزدیکی محل', 'پیشرفت شغلی', 'مرتبط با تحصیلات', 'درآمد', 'پرستیژ']
COMPUTER_COLS = ['نوع نرم افزار', 'میزان آشنایی (متوسط-خوب-عالی)', 'توضیحات']
LANG_OPTS = ['انگلیسی', 'آلمانی', 'اسپانیایی', 'سایر زبان ها']

def _list_field(title, prefix, cols, required=True, note=''):
    req = ' required' if required else ''
    cells = ''.join(
        f'<label>{esc(c)}<input name="{esc(prefix)} — {esc(c)}" autocomplete="off"{req}></label>'
        for c in cols
    )
    note_h = f'<p class="note">{esc(note)}</p>' if note else ''
    return f'''<div class="list-field" data-list-field>
        <h3 class="form-block-title">{esc(title)}{" *" if required else ""}</h3>
        {note_h}
        <div class="list-rows"><div class="list-row grid g-2" style="gap:12px">{cells}</div></div>
        <button type="button" class="btn btn-ghost list-add" data-list-add>افزودن ردیف</button>
      </div>'''

TODAY_J = '1405/07/22'   # build date (Jalali) for active/expired badges

def _active(j):
    return j['exp'] >= TODAY_J

CAREERS_ART = '''<svg class="careers-art" viewBox="0 0 320 220" role="img" aria-label="تیم آبادیس">
  <defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0e7475"/><stop offset="1" stop-color="#015F61"/></linearGradient></defs>
  <rect x="18" y="26" width="284" height="170" rx="26" fill="url(#cg)" opacity=".12"/>
  <g fill="none" stroke="#066163" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <rect x="112" y="92" width="96" height="70" rx="12" fill="#e8f3f3"/>
    <path d="M140 92v-12a8 8 0 0 1 8-8h24a8 8 0 0 1 8 8v12"/><path d="M112 120h96"/><circle cx="160" cy="122" r="6" fill="#066163"/>
  </g>
  <g fill="#087673"><circle cx="66" cy="96" r="18"/><path d="M36 160c4-24 18-36 30-36s26 12 30 36z"/>
    <circle cx="254" cy="96" r="18"/><path d="M224 160c4-24 18-36 30-36s26 12 30 36z"/></g>
  <g stroke="#0e7475" stroke-width="3" stroke-dasharray="4 7" fill="none"><path d="M90 104q35-34 70-28"/><path d="M230 104q-35-34-70-28"/></g>
</svg>'''

def _job_cards(p_jobs_prefix, jobs):
    """Fixed job-post card template: title, status badge, dates, link."""
    out = []
    for j in jobs:
        act = _active(j)
        badge = '<span class="badge-act">فعال</span>' if act else '<span class="badge-exp">منقضی شده</span>'
        out.append(
            f'''<article class="card job{' job--active' if act else ''} reveal"><div class="job-top"><h3>{esc(j["title"])}</h3>{badge}</div>'''
            f'''<span class="dates">تاریخ انتشار: {fa(j["pub"])} · تاریخ انقضاء: {fa(j["exp"])}</span>'''
            f'''<a class="more-link" href="{p_jobs_prefix}{JOB_SLUGS[j["title"]]}/">مشاهده جزئیات همکاری</a></article>''')
    return ''.join(out)


def _job_sections(h):
    """Split a post into the fixed template sections (heading lines that end in ':')."""
    parts = re.split(r'<p>\s*([^<]{2,40}?)\s*[:：]\s*</p>', h)
    if len(parts) < 3:
        return f'<div class="job-sec prose">{h}</div>'
    out = [f'<div class="job-sec prose">{parts[0]}</div>'] if strip_tags(parts[0]).strip() else []
    for i in range(1, len(parts), 2):
        body = parts[i + 1]
        if '<li' not in body:   # one requirement per <p> → list
            items = re.findall(r'<p>(.*?)</p>', body, re.S)
            body = '<ul>' + ''.join(f'<li>{x}</li>' for x in items) + '</ul>' if items else body
        out.append(f'<section class="job-sec"><h2>{esc(parts[i])}</h2><div class="prose">{body}</div></section>')
    return ''.join(out)


def jobs_page(write):
    """Legacy jobs URL -> merged into فرصت‌های همکاری (static redirect stub)."""
    html = ('''<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
<title>فرصت‌های همکاری — مخازن طبی آبادیس</title><meta name="robots" content="noindex">
<link rel="canonical" href="https://abadis-med.com/careers/"><meta http-equiv="refresh" content="0; url=../careers/#jobs">
</head><body><p><a href="../careers/#jobs">فرصت‌های همکاری</a></p><script>location.replace('../careers/#jobs')</script></body></html>''')
    write('jobs/index.html', html)


def careers(write):
    jobs = load('jobs.json')
    p = '../'
    cards = _job_cards('jobs/', jobs)
    opts = ''.join(f'<option>{o}</option>' for o in FORM_OPTS)
    assert ' '.join(FORM_OPTS) == FORM_TITLES
    langs = ''.join(
        f'<label class="check"><input type="checkbox" name="زبان‌های خارجی" value="{esc(x)}"> {esc(x)}</label>'
        for x in LANG_OPTS
    )
    expect = ''.join(
        f'<label>{esc(c)}<input type="number" inputmode="numeric" min="1" max="8" name="انتظار از محیط کار — {esc(c)}" required></label>'
        for c in EXPECT_COLS
    )
    edu = _list_field('سوابق تحصیلی', 'سوابق تحصیلی', EDU_COLS, True)
    work = _list_field('سوابق کاری', 'سوابق کاری', WORK_COLS, True,
                       'برای اضافه کردن ردیف روی «افزودن ردیف» کلیک کنید.')
    current = _list_field('شغل فعلی', 'شغل فعلی', WORK_COLS, True,
                          'چنانچه در حال حاضر مشاغل دیگری دارید نسبت به تکمیل این بخش اقدام نمایید.')
    computer = _list_field('آشنایی با کامپیوتر', 'آشنایی با کامپیوتر', COMPUTER_COLS, True,
                           'برای اضافه کردن ردیف روی «افزودن ردیف» کلیک کنید.')
    from layout import crumbs
    head_css, motion_js = about_motion_tags(p)
    hero = careers_hero(p, 'fa', 'فرصت‌های <em>همکاری</em>', crumbs(p, [('فرصت‌های همکاری', None)]))
    opts = '<option>ارسال رزومه عمومی / خارج از ردیف‌های شغلی فعلی</option>' + opts
    from build_careers_options import build_c1_body, SHARED_JS
    c1_main = build_c1_body().replace(
        '<p class="co-crumbs"><a href="../">خانه</a> / <a href="../careers/">فرصت‌های همکاری</a> / پیشنهاد C1 — داشبورد تعاملی دپارتمان‌ها و مسیر شغلی</p>',
        '<p class="co-crumbs"><a href="../">خانه</a> › فرصت‌های همکاری</p>'
    ).replace('href="../careers/jobs/', 'href="jobs/')
    html = page(p, 'careers', 'فرصت‌های همکاری', 'فرصت‌های همکاری شرکت دانش‌بنیان مخازن طبی آبادیس', c1_main, fa_path='careers/', extra_head=head_css, html_attrs='data-slogan="t1"', scripts=motion_js + '\n<script>' + SHARED_JS + '</script>')
    write('careers/index.html', html)
    en_path = SITE / 'en/collaboration-opportunities/index.html'
    if en_path.exists() and 'id="general-resume"' not in en_path.read_text(encoding='utf-8'):
        en_raw = en_path.read_text(encoding='utf-8')
        block = ('<section class="section" id="general-resume"><div class="wrap" style="max-width:860px">'
                 '<article class="card resume-intro"><h2>General résumé submission</h2>'
                 '<p><a class="btn btn-primary" href="#apply">General résumé / outside the current openings</a></p>'
                 '</article></div></section>\n')
        en_raw = en_raw.replace('<section class="section"><div class="wrap prose reveal">', block + '<section class="section"><div class="wrap prose reveal">', 1)
        en_path.write_text(en_raw, encoding='utf-8')
    p = '../../../'
    for j in jobs:
        slug = JOB_SLUGS[j['title']]
        act = _active(j)
        st = 'فعال' if act else 'منقضی شده'
        meta = f'<div class="meta"><span>تاریخ انتشار: {fa(j["pub"])}</span><span>تاریخ انقضاء آگهی: {fa(j["exp"])}</span><span class="{"badge-act" if act else "badge-exp"}">{st}</span></div>'
        facts = (f'<aside class="job-facts card"><dl><dt>عنوان شغلی</dt><dd>{esc(j["title"])}</dd><dt>محل کار</dt><dd>مخازن طبی آبادیس</dd>'
                 f'<dt>وضعیت</dt><dd>{st}</dd><dt>مهلت</dt><dd>{fa(j["exp"])}</dd></dl>'
                 f'<a class="btn btn-primary" href="../../#apply">ثبت درخواست</a></aside>')
        main = f'''{page_hero(p, [('فرصت‌های همکاری', '../../'), (j['title'], None)], esc(j['title']), '', meta)}
  <section class="section"><div class="wrap job-layout">
    <div class="job-body card reveal">{_job_sections(rewrite_html(j['html'], p))}</div>
    {facts}
  </div>
  <div class="wrap"><div class="cta-actions" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px"><a class="btn btn-primary" href="../../#apply">ثبت درخواست</a><a class="btn btn-ghost" href="../../#jobs">مشاهده کلیه فرصت‌های همکاری</a></div></div></section>'''
        write(f'careers/jobs/{slug}/index.html', page(p, 'careers', j['title'], strip_tags(j['html'])[:150], main))

from lib import JOB_MAP
import urllib.parse as _u
for _j in load('jobs.json'):
    JOB_MAP[_u.unquote(_u.urlsplit(_j['url']).path)] = f"careers/jobs/{JOB_SLUGS[_j['title']]}/"
build_careers = careers
GROUPS = {'about': about, 'dealers': dealers, 'calculator': calculator, 'csr': csr, 'sdgs': sdgs,
          'contact': contact, 'customers': customers, 'experiences': experiences, 'downloads': downloads,
          'install': install, 'faq': faq, 'careers': careers, 'jobs': jobs_page}
