"""Build English (/en/) and Arabic (/arabic/) pages from REST snapshots."""
from __future__ import annotations
import html as html_module, json, pathlib, re, urllib.parse as u
from lib import esc, best_img, SITE, placed_src, dim_attrs
from layout import page, page_hero, crumbs
import i18n as i18n_mod
from i18n import (
    LANGS, NAV, nav_flat, clean_html, strip_tags, load_map, GAPS, DATA, meta_description,
)

# Skip utility / duplicate EN-AR pages
EN_SKIP_SLUGS = {
    'footer', 'فوتر', 'a1-2', 'دیگر-محصولات-2', 'catalogue', 'user-manuals',
    'canister-installation', 'reservoir-calculator', 'representatives-3',
    'articles',  # use blog
}
AR_SKIP_SLUGS = {'برگه-نمونه', 'الحاسبة'}  # keep الحوسبة as calculator

# Map WP slug → site path under lang root (trailing slash)
EN_PAGE_PATHS = {
    'home': '',
    'about-us': 'about-us/',
    'products': 'products/',
    'suction-bag': 'products/suction-bag/',
    'base-and-holder': 'products/base-and-holder/',
    'filters': 'products/filters/',
    'canisters': 'products/canisters/',
    'connections': 'products/connections/',
    'other-products': 'products/other-products/',
    'suction-tube': 'suction-tube/',
    'calculator': 'calculator/',
    'contact-us': 'contact-us/',
    'faqs': 'faqs/',
    'installation-manual': 'installation-manual/',
    'representatives': 'representatives/',
    'center-download': 'center-download/',
    'latest-news': 'latest-news/',
    'blog': 'blog/',
    'csr': 'csr/',
    'sdgs': 'sdgs/',
    'our-customers': 'our-customers/',
    'collaboration-opportunities': 'collaboration-opportunities/',
}
AR_PAGE_PATHS = {
    'صفحه-اصلی': '',
    'من-نحن': 'من-نحن/',
    'منتجات': 'منتجات/',
    'كيس-الشفط': 'كيس-الشفط/',
    'تثبیت': 'تثبیت/',
    'الفلتر': 'الفلتر/',
    'خزانات': 'خزانات/',
    'الوصلات': 'الوصلات/',
    'منتجات-اخری': 'منتجات-اخری/',
    'أنبوب-الشفط': 'أنبوب-الشفط/',
    'الحوسبة': 'الحوسبة/',
    'اتصل-بنا': 'اتصل-بنا/',
    'پرسش-های-متداول': 'پرسش-های-متداول/',
    'دليل-التركيب': 'دليل-التركيب/',
    'قائمة-الممثلين': 'قائمة-الممثلين/',
    'مركز-التنزيل': 'مركز-التنزيل/',
    'الاخبار': 'الاخبار/',
}

# FA path for hreflang for each EN/AR site path
def _fa_for(lang_path: str, lang: str) -> str:
    """Return i18n-map key for switcher/hreflang (usually the FA path)."""
    m = load_map()
    target = LANGS[lang]['root'] + lang_path
    for key, pair in m.items():
        if pair.get(lang) == target:
            return key
    return ''


def _depth(rel: str) -> int:
    parts = [x for x in pathlib.PurePosixPath(rel).parts if x != 'index.html']
    return len(parts)


def _prefix(depth: int) -> str:
    return '../' * depth


def _slug_decode(slug: str) -> str:
    return u.unquote(slug)


def load_lang_pages(lang: str):
    return json.load(open(DATA / f'{lang}_pages.json', encoding='utf-8'))


def _en_listing_extras():
    """WHO, Complete Guide, and Pressure Drop stay on the EN blog and articles indexes.

    Their pages are hand-published. A posts rebuild must not drop the cards.
    """
    fp = DATA / 'en_article_extras.json'
    if not fp.is_file():
        return [], []
    try:
        rows = json.loads(fp.read_text(encoding='utf-8'))
    except (OSError, json.JSONDecodeError):
        return [], []
    cards, pairs = [], []
    for row in rows:
        html = row.get('html') or ''
        if html:
            cards.append(html)
        pair = row.get('pair')
        if isinstance(pair, list) and pair:
            pairs.append(tuple(pair))
    return cards, pairs


def load_lang_posts(lang: str):
    posts = json.load(open(DATA / f'{lang}_posts.json', encoding='utf-8'))
    blocked = set()
    fp = DATA / 'unpublished-posts.json'
    if fp.is_file():
        try:
            data = json.loads(fp.read_text(encoding='utf-8'))
        except (OSError, json.JSONDecodeError):
            data = {}
        for post in data.get('posts') or []:
            if post.get('locale') not in (None, '', lang):
                continue
            slug = str(post.get('slug') or '').strip('/')
            if slug:
                blocked.add(slug)
    if not blocked:
        return posts
    return [p for p in posts if str(p.get('slug') or '').strip('/') not in blocked]


FALLBACK_THUMB = 'assets/img/post-thumb-fallback.webp'


_FEAT_URLS = None


def _featured_media_urls(wp, lang):
    global _FEAT_URLS
    if _FEAT_URLS is None:
        f = DATA / 'i18n_featured_urls.json'
        _FEAT_URLS = json.loads(f.read_text(encoding='utf-8')) if f.exists() else {}
    u = _FEAT_URLS.get(f'{lang}:{wp.get("id")}')
    return [u] if u else []


def wp_post_image(wp, w=640, lang=None):
    """Featured / OG / first in-body image for a WordPress REST post record."""
    urls = []
    yj = wp.get('yoast_head_json') or {}
    for o in yj.get('og_image') or []:
        url = o.get('url')
        if url:
            urls.append(url)
    raw = wp.get('content', {}).get('rendered') or ''
    for m in re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', raw):
        urls.append(html_module.unescape(m))
    if lang:
        urls.extend(_featured_media_urls(wp, lang))
    for url in urls:
        if not url or 'gravatar.com' in url:
            continue
        r = best_img(url, w)
        if r:
            return r
    if lang in ('en', 'ar'):
        ovr = json.load(open(DATA / 'category_overrides.json', encoding='utf-8'))
        fa_id = (ovr.get(f'{lang}_to_fa') or {}).get(str(wp.get('id')))
        if fa_id:
            import pages_posts
            pages_posts.prepare()
            for post in pages_posts.POSTS:
                if str(post['id']) == str(fa_id):
                    r = pages_posts.thumb('', post, w)
                    if r:
                        return r
    return None


def card_ph(p, wp, title, lang=None):
    r = wp_post_image(wp, lang=lang)
    alt = esc(title)
    if r:
        return (
            f'<div class="ph"><img src="{placed_src(p, r)}"{dim_attrs(r)} '
            f'alt="{alt}" loading="lazy" decoding="async">'
        )
    return (
        f'<div class="ph txt"><img src="{p}{FALLBACK_THUMB}" width="1280" height="720" '
        f'alt="{alt}" loading="lazy">'
    )


def page_by_slug(pages, slug):
    slug = _slug_decode(slug)
    for p in pages:
        if _slug_decode(p.get('slug') or '') == slug:
            return p
    return None


CALC_T = {
  'en': dict(by_s='By surgeries per year', by_b='By number of beds', n='Operations per year', a='Operating room beds', b='ICU|CCU beds',
    cur='Cost currency', none='Hide cost', irt='IRT (toman, Iranian calculator unit cost)', custom='Custom unit cost (your currency)',
    unit='Cost per cleaning cycle', code='Currency code (e.g. USD)', water='Water saved (litres/year)', cost='Washing & disinfection cost saved', hours='Staff time saved (hours/year)',
    ),
  'ar': dict(by_s='بحسب عدد العمليات سنوياً', by_b='بحسب عدد الأسِرّة', n='عدد العمليات الجراحية سنوياً', a='أسِرّة غرفة العمليات', b='أسِرّة ICU|CCU',
    cur='عملة التكلفة', none='إخفاء التكلفة', irt='IRT (تومان، تكلفة الوحدة في الحاسبة الإيرانية)', custom='تكلفة وحدة مخصّصة (بعملتك)',
    unit='تكلفة دورة التنظيف الواحدة', code='رمز العملة (مثل USD)', water='توفير الماء (لتر/سنة)', cost='توفير تكلفة الغسيل والتعقيم', hours='توفير وقت الكادر (ساعة/سنة)',
    ),
}

def calc_widget(lang):
    T = CALC_T[lang]
    return f'''<div class="calc-i18n card" data-calc-i18n style="padding:22px">
  <fieldset class="qf-field" style="border:0;padding:0;margin:0 0 14px"><legend class="sr-only">{esc(T['by_s'])}</legend>
    <label><input type="radio" name="ci-mode" value="surgery" checked> {esc(T['by_s'])}</label>
    <label><input type="radio" name="ci-mode" value="beds"> {esc(T['by_b'])}</label></fieldset>
  <div class="qf-grid">
    <div class="qf-field" data-mode="surgery"><label for="ci-n">{esc(T['n'])}</label><input id="ci-n" type="number" min="0" max="15000" step="100" value="1000" inputmode="numeric"></div>
    <div class="qf-field" data-mode="beds" hidden><label for="ci-a">{esc(T['a'])}</label><input id="ci-a" type="number" min="0" max="700" value="10" inputmode="numeric"></div>
    <div class="qf-field" data-mode="beds" hidden><label for="ci-b">{esc(T['b'])}</label><input id="ci-b" type="number" min="0" max="700" value="10" inputmode="numeric"></div>
    <div class="qf-field"><label for="ci-cur">{esc(T['cur'])}</label><select id="ci-cur"><option value="none">{esc(T['none'])}</option><option value="IRT">{esc(T['irt'])}</option><option value="custom">{esc(T['custom'])}</option></select></div>
    <div class="qf-field" id="ci-unit-row" hidden><label for="ci-unit">{esc(T['unit'])}</label><input id="ci-unit" type="number" min="0" step="any" inputmode="decimal"><label for="ci-code">{esc(T['code'])}</label><input id="ci-code" type="text" maxlength="3" autocomplete="off"></div>
  </div>
  <div class="table-scroll" tabindex="0"><table class="spec-table" style="margin-top:16px" aria-live="polite"><tbody>
    <tr><th scope="row">{esc(T['water'])}</th><td id="ci-water">0</td></tr>
    <tr id="ci-cost-row" hidden><th scope="row">{esc(T['cost'])}</th><td id="ci-cost">0</td></tr>
    <tr><th scope="row">{esc(T['hours'])}</th><td id="ci-hours">0</td></tr>
  </tbody></table></div>
</div>'''


def render_content_page(write, lang, site_path, wp, cur_key, chip):
    """Generic prose page from a WP page payload."""
    if site_path in ('products/', 'منتجات/'):
        # Same two-category hub as the FA products page. A later i18n rebuild
        # must not put the scraped Elementor dump back.
        import pages_products
        return pages_products.write_products_hub(write, lang)
    import pages_products
    fam = pages_products.I18N_PATH.get((lang, site_path))
    if fam:
        # Structured tabs and the current catalog. Do not restore the WP dump.
        return pages_products.write_family_page(write, fam, lang)
    L = LANGS[lang]
    root = L['root']
    rel = root + site_path + ('index.html' if site_path == '' or site_path.endswith('/') else '/index.html')
    if site_path == '':
        rel = root + 'index.html' if root else 'index.html'
        if root:
            rel = root + 'index.html'
    depth = _depth(rel)
    p = _prefix(depth)
    title = strip_tags(wp.get('title', {}).get('rendered', ''))
    raw_content = wp.get('content', {}).get('rendered', '')
    desc = meta_description(title, wp.get('excerpt', {}).get('rendered', ''), raw_content, lang)
    body = clean_html(raw_content, lang=lang, prefix=p)
    if site_path in ('faqs/', 'پرسش-های-متداول/'):
        from faq_images import inject_faq_html
        body = inject_faq_html(body, p, lang)
    if site_path in ('contact-us/', 'اتصل-بنا/'):
        from icons import decorate_contact_html
        body = decorate_contact_html(body)
    if site_path == 'collaboration-opportunities/':
        body = ('<section class="section" id="general-resume"><div class="wrap" style="max-width:860px">'
                '<article class="card resume-intro"><h2>General résumé submission</h2>'
                '<p><a class="btn btn-primary" href="#apply">General résumé / outside the current openings</a></p>'
                '</article></div></section>') + body
    lightbox = False
    if site_path in ('about-us/', 'من-نحن/'):
        from pages_company import regroup_i18n_certs, apply_live_about, about_copy, fix_cert_gallery_paths
        from about_motion import inject_about_motion
        body = apply_live_about(body, lang)
        body = regroup_i18n_certs(body, lang, p)
        body = fix_cert_gallery_paths(body, p)
        body = inject_about_motion(body, lang, p)
        desc = about_copy(lang)['intro'][0]
        lightbox = True
    if site_path == 'sdgs/' and lang == 'en':
        from pages_company import finish_sdg_html
        body = finish_sdg_html(body, 'en', p)
        body = f'<div class="sdg-page"><div class="prose">{body}</div></div>'
        desc = ('Abadis Medical Technologies Co., as a pioneering knowledge-based company and the leading manufacturer of disposable suction bags in Iran, '
                'is committed to aligning its operations with the United Nations Sustainable Development Goals (UN SDGs). '
                'We believe that industrial development holds true value only when it promotes public health, contributes to the conservation of natural resources, reduces environmental impacts, and encourages a culture of responsible consumption.')
    extra_js = ''
    if site_path in ('calculator/', 'الحوسبة/'):
        # Approved dial (f74c11d4e), not the cost-currency form. Patch the
        # existing page so a rebuild does not rewrite its head.
        from dial_i18n import ensure_dial_calculators
        ensure_dial_calculators()
        return rel
    if site_path in ('representatives/', 'قائمة-الممثلين/'):
        from pages_company import intl_reps_widget
        # EN/AR list foreign representatives only. Iran provinces stay on the FA page.
        body = intl_reps_widget(lang, p)
        title = {'en': 'Representatives', 'ar': 'قائمة الممثلين'}[lang]
        desc = {'en': 'Abadis Med country representatives outside Iran: contacts and addresses.',
                'ar': 'ممثلو آباديس في الدول خارج إيران: أرقام الاتصال والعناوين.'}[lang]
    after = ''
    if site_path in ('our-customers/', 'customers/'):
        from pages_company import customers_all
        after = customers_all(lang, p)
        if lang == 'ar':
            title = 'عملاؤنا'; desc = 'المراكز الصحية التي تستخدم منتجات آباديس الطبية في أنحاء إيران.'
    fa_path = _fa_for(site_path, lang)
    can = root + site_path
    # home
    if site_path == '':
        main = f'''{page_hero(p, [], esc(title), esc(desc), lang=lang)}
  <section class="section"><div class="wrap prose reveal">{body}</div></section>'''
    else:
        trail = [(chip, None)]
        wrap = '' if ('id="dealerList"' in body or 'id="intlReps"' in body or 'class="sdg-page"' in body) else ' prose reveal'
        sec = f'''
  <section class="section"><div class="wrap{wrap}">{body}</div></section>''' if body.strip() else ''
        _hero_mark = {
            'sdgs/': 'sustainable',
            'calculator/': 'calculator',
            'الحوسبة/': 'calculator',
            'csr/': 'zagros',
        }.get(site_path)
        benefits = ''
        if site_path in ('products/suction-bag/', 'كيس-الشفط/'):
            import pages_products
            benefits = '\n' + pages_products.bag_benefits(lang, p) + '\n'
        if site_path in ('about-us/', 'من-نحن/'):
            from pages_company import about_main_i18n
            # Same section order as the Persian About page. Galleries are lifted
            # out of the WordPress body; the factory tour stays the opening.
            main = about_main_i18n(lang, p, body) + (after or '')
        elif site_path in ('our-customers/', 'customers/'):
            from pages_company import customers_hero
            cust_h1 = 'Abadis Green Family · <em>Our Customers</em>' if lang == 'en' else 'عائلة آباديس الخضراء · <em>عملاؤنا</em>'
            hero = customers_hero(p, lang, cust_h1, crumbs(p, trail, lang=lang))
            main = f'''{hero}{after}'''
        elif site_path in ('contact-us/', 'اتصل-بنا/'):
            from pages_company import contact_i18n_main
            main = contact_i18n_main(lang, p)
        elif site_path == 'sdgs/':
            from pages_company import sdgs_hero
            sdgs_h1 = 'Sustainable <em>Development</em>' if lang == 'en' else 'التنمية <em>المستدامة</em>'
            hero = sdgs_hero(p, lang, sdgs_h1, crumbs(p, trail, lang=lang))
            main = f'''{hero}{sec}{after}'''
        elif site_path == 'collaboration-opportunities/':
            from pages_company import careers_hero
            car_h1 = 'Collaboration <em>Opportunities</em>'
            hero = careers_hero(p, lang, car_h1, crumbs(p, trail, lang=lang))
            main = f'''{hero}{sec}{after}'''
        else:
            main = f'''{page_hero(p, trail, esc(title), esc(desc), lang=lang, mark=_hero_mark)}{benefits}{sec}{after}'''
    extra_head = ''
    html_attrs = ''
    if site_path in ('about-us/', 'من-نحن/', 'our-customers/', 'customers/', 'sdgs/', 'collaboration-opportunities/'):
        from pages_company import about_motion_tags
        extra_head, motion_js = about_motion_tags(p)
        extra_js = motion_js + extra_js
        html_attrs = 'data-slogan="t1"'
    if site_path in ('about-us/', 'من-نحن/'):
        import factory_hero
        extra_head = factory_hero.head(p) + '\n' + extra_head
        extra_js = factory_hero.scripts(p) + extra_js
        import team_order
        extra_head = extra_head + '\n' + team_order.head(p)
        extra_js = extra_js + team_order.scripts(p)
    html = page(p, cur_key, title, desc, main, lang=lang, fa_path=fa_path, canonical_path=can,
                scripts=extra_js, extra_head=extra_head, html_attrs=html_attrs, lightbox=lightbox)
    written = rel if rel.endswith('.html') else rel + 'index.html'
    write(written, html)
    # Boss path for the Arabic foreign-reps page. Same depth, so the same relative URLs work.
    # Canonical stays the /arabic/ page written above.
    if lang == 'ar' and site_path == 'قائمة-الممثلين/':
        write('ar/representatives/index.html', html)
    return rel


def build_posts(write, lang):
    L = LANGS[lang]
    root = L['root']
    posts = load_lang_posts(lang)
    # indexes
    if lang == 'en':
        news_path, blog_path = 'latest-news/', 'blog/'
        items = sorted(posts, key=lambda x: x.get('date') or '', reverse=True)
        news_items = [x for x in items if 4 in (x.get('categories') or [])]
        blog_items = [x for x in items if 4 not in (x.get('categories') or []) and 3 not in (x.get('categories') or [])]
        _write_post_index(write, lang, news_path, 'news', 'News', news_items)
        _write_post_index(write, lang, blog_path, 'articles', 'Blog', blog_items)
        _write_post_index(write, lang, 'articles/', 'articles', 'Articles', blog_items)
    else:
        news_path = 'الاخبار/'
        items = sorted(posts, key=lambda x: x.get('date') or '', reverse=True)
        _write_post_index(write, lang, news_path, 'news', 'الاخبار', items)
        _write_post_index(write, lang, 'articles/', 'articles', 'المقالات', items)

    for wp in posts:
        slug = _slug_decode(wp.get('slug') or str(wp['id']))
        site_path = f'{slug}/'
        rel = root + site_path + 'index.html'
        depth = _depth(rel)
        p = _prefix(depth)
        title = strip_tags(wp.get('title', {}).get('rendered', ''))
        yo_title = strip_tags((wp.get('yoast_head_json') or {}).get('title') or '')
        doc_title = yo_title or title
        raw_content = wp.get('content', {}).get('rendered', '')
        desc = meta_description(title, wp.get('excerpt', {}).get('rendered', ''), raw_content, lang)
        yo_desc = strip_tags((wp.get('yoast_head_json') or {}).get('description') or '')
        if yo_desc:
            desc = yo_desc
        if lang == 'en' and not re.search('[A-Za-z]', desc):
            desc = 'Abadis Medical Reservoirs (EN): ' + desc   # Persian-only EN post: keep its meta unique vs the FA article
        body = clean_html(raw_content, lang=lang, prefix=p)
        index_href = '../latest-news/' if lang == 'en' else '../الاخبار/'
        index_label = 'News' if lang == 'en' else 'الاخبار'
        cats = wp.get('categories') or []
        cta_html = ''
        # EN blog posts (not news category 4 / uncategorised 3) get the article CTA.
        # Live crumbs are rewritten later; the apply() pass also keys off those crumbs.
        if lang == 'en' and 4 not in cats and 3 not in cats:
            from article_contact_cta import block as article_cta_block
            cta_html = '\n    ' + article_cta_block('en', p)
        elif lang == 'ar':
            from article_contact_cta import block as article_cta_block
            cta_html = '\n    ' + article_cta_block('ar', p)
        # prefer blog parent label for EN when title looks like article — keep News for simplicity
        main = f'''{page_hero(p, [(index_label, index_href), (title[:60], None)], esc(title), '', lang=lang)}
  <section class="section"><div class="wrap">
    <article class="article prose">{body}</article>
    <div class="article-foot"><a href="{index_href}">{esc(L['back'])} ←</a></div>{cta_html}
  </div></section>'''
        # flip arrow for LTR via CSS; keep char
        if lang == 'en':
            main = main.replace('←', '→')
        # The post's own path, never the news archive, so hreflang does not
        # inherit /en/latest-news/ or /en/blog/.
        own = root + site_path
        html = page(p, 'news', doc_title, desc, main, lang=lang, fa_path=own, canonical_path=own)
        write(rel, html)


def _write_post_index(write, lang, site_path, cur, label, items):
    L = LANGS[lang]
    root = L['root']
    rel = root + site_path + 'index.html'
    depth = _depth(rel)
    p = _prefix(depth)
    cards = []
    pairs = []
    news = cur in ('news', 'articles')
    if news:
        from news_topics import news_meta_for, article_meta_for, year_bucket, jalali_year_of
    for wp in items:
        slug = _slug_decode(wp.get('slug') or str(wp['id']))
        title = strip_tags(wp.get('title', {}).get('rendered', ''))
        raw_body = strip_tags(wp.get('content', {}).get('rendered', ''))
        desc = meta_description(title, wp.get('excerpt', {}).get('rendered', ''), wp.get('content', {}).get('rendered', ''), lang)[:160]
        href = f'{p}{root}{slug}/'
        attrs = ''
        if news and cur == 'articles':
            am = article_meta_for(title, desc, raw_body, lang=lang, pid=wp['id'])
            bucket = year_bucket(jalali_year_of(wp.get('date')))
            pairs.append((am['cats'], bucket, am['ctype'], am['audiences']))
            attrs = (
                f' data-topic="{esc(am["topic"])}" data-cats="{esc(am["cats_csv"])}"'
                f' data-ctype="{esc(am["ctype"])}" data-year="{esc(bucket)}"'
                f' data-rtime="{esc(am["rtime_key"])}" data-aud="{esc(am["aud_key"])}"'
                f' data-audiences="{esc(am["audiences_csv"])}"'
            )
            cat_badges = ''.join(f'<span class="art-card-badge">{esc(lbl)}</span>' for lbl in am['cat_labels'][:1])
            aud_pills = ''.join(f'<span class="art-aud-tag" hidden>{esc(lbl)}</span>' for lbl in am['aud_labels'][:1])
            cards.append(
                f'<a class="post-card reveal" href="{href}" data-name="{esc(title)}"{attrs}>'
                f'{card_ph(p, wp, title, lang)}'
                '</div>'
                f'<div class="body"><div class="card-meta">{cat_badges}<span class="art-ctype-badge art-ctype-badge--{esc(am["ctype"])}">{esc(am["ctype_label"])}</span></div>'
                f'<div class="card-sub"><span class="art-card-time">{esc(am["rtime_badge"])}</span></div>{aud_pills}'
                f'<h3>{esc(title)}</h3><p>{esc(desc)}</p>'
                f'<span class="go">{esc(am["card_cta"])}</span></div></a>'
            )
            continue
        elif news:
            nm = news_meta_for(title, desc, body=raw_body, lang=lang, pid=wp['id'])
            bucket = year_bucket(jalali_year_of(wp.get('date')))
            pairs.append((nm['cats'], bucket, nm['formats']))
            attrs = (
                f' data-topic="{esc(nm["topic"])}" data-cats="{esc(nm["cats_csv"])}"'
                f' data-format="{esc(nm["format"])}" data-formats="{esc(nm["formats_csv"])}"'
                f' data-year="{esc(bucket)}"'
            )
            cat_badges = ''.join(f'<span class="art-card-badge">{esc(lbl)}</span>' for lbl in nm['cat_labels'][:1])
            fmt_pills = ''.join(f'<span class="news-fmt-pill">{esc(lbl)}</span>' for lbl in nm['format_labels'][:2])
            cards.append(
                f'<a class="post-card reveal" href="{href}" data-name="{esc(title)}"{attrs}>'
                f'{card_ph(p, wp, title, lang)}'
                '</div>'
                f'<div class="body"><div class="card-meta">{cat_badges}<span class="news-fmt-badge news-fmt-badge--{esc(nm["format"])}">{esc(nm["format_label"])}</span></div><div class="card-sub"></div>'
                f'<h3>{esc(title)}</h3><p>{esc(desc)}</p>'
                f'<span class="go">{esc(nm["card_cta"])}</span></div></a>'
            )
            continue
        cards.append(
            f'<a class="post-card reveal" href="{href}" data-name="{esc(title)}"{attrs}>'
            f'{card_ph(p, wp, title, lang)}</div>'
            f'<div class="body"><h3>{esc(title)}</h3><p>{esc(desc)}</p>'
            f'<span class="go">{esc(L["read_more"])}</span></div></a>'
        )
    if lang == 'en' and cur == 'articles':
        extra_cards, extra_pairs = _en_listing_extras()
        have = ''.join(cards)
        extra_cards = [c for c in extra_cards if c.split('href="', 1)[-1][:48] not in have]
        cards = extra_cards + cards
        pairs = extra_pairs + pairs
    fa = 'news/' if 'news' in site_path or 'اخبار' in site_path or 'latest' in site_path else 'articles/'
    extra_head = ''
    scripts = ''
    if news:
        from news_topics import news_shell, empty_html, tally, feature_from_card, article_shell, article_empty_html, article_tally, article_feature_from_card
        from layout import crumbs
        if cur == 'news':
            stats = tally(pairs)
            shell = news_shell(lang, p, crumbs(p, [(label, None)], lang=lang), stats, feature_from_card(cards[0] if cards else '', lang))
            emp = empty_html(lang)
        else:
            stats = article_tally(pairs)
            shell = article_shell(lang, p, crumbs(p, [(label, None)], lang=lang), stats, article_feature_from_card(cards[0] if cards else '', lang))
            emp = article_empty_html(lang)
        main = shell + f'\n    <div class="post-grid" id="postGrid" data-paged="12">{"".join(cards)}</div>\n    {emp}\n  </div></section>'
        from pages_company import about_motion_tags
        h_css, m_js = about_motion_tags(p)
        extra_head = h_css + f'\n<link rel="stylesheet" href="{p}assets/css/news-finalist.css?v=20261028p">\n'
        scripts = m_js + f'\n<script src="{p}assets/js/news-finalist.js?v=20261209a" defer></script>\n'
    else:
        main = f'''{page_hero(p, [(label, None)], f'<em>{esc(label)}</em>', '', lang=lang)}
  <section class="section"><div class="wrap">
    <div class="list-tools"><input class="search" type="search" placeholder="{esc(L['search'])}" aria-label="{esc(L['search'])}" data-filter="#postGrid">
    <span class="count" data-count-for="#postGrid">{len(items)} {esc(L['count_unit'])}</span></div>
    <div class="post-grid" id="postGrid" data-paged="12">{''.join(cards)}</div>
    <p class="empty-msg" hidden>{esc(L['empty'])}</p>
  </div></section>'''
    html = page(p, cur, label, label, main, lang=lang, fa_path=fa, canonical_path=root + site_path, extra_head=extra_head, scripts=scripts, html_attrs='data-slogan="t1"' if news else '')
    from lib import ensure_missing_card_webps
    html = ensure_missing_card_webps(html)
    write(rel, html)


def build_lang(write, lang: str):
    pages = load_lang_pages(lang)
    paths = EN_PAGE_PATHS if lang == 'en' else AR_PAGE_PATHS
    skip = EN_SKIP_SLUGS if lang == 'en' else AR_SKIP_SLUGS
    built = []
    gaps = []

    # Build mapped pages
    for slug, site_path in paths.items():
        wp = page_by_slug(pages, slug)
        if not wp:
            # try alternate slug encodings
            for cand in pages:
                if _slug_decode(cand.get('slug') or '') == slug:
                    wp = cand; break
        if not wp:
            gaps.append(f'{lang}:{slug}')
            continue
        # cur key for nav highlight
        cur = 'about'
        for k, h, _ in nav_flat(NAV[lang]):
            if h == site_path or (site_path and site_path.startswith(h.rstrip('/') + '/')):
                cur = k; break
        if site_path.startswith('products/') or site_path in ('suction-tube/', 'كيس-الشفط/', 'أنبوب-الشفط/'):
            cur = 'products'
        if 'news' in site_path or 'blog' in site_path or 'اخبار' in site_path:
            cur = 'news' if 'blog' not in site_path else 'articles'
        chip = LANGS[lang]['brand']
        if site_path == '':  # home: same Alireza layout as FA (pages_home_i18n)
            import pages_home_i18n
            built.append(pages_home_i18n.build_home(write, lang)); continue
        rel = render_content_page(write, lang, site_path, wp, cur, chip)
        built.append(rel)

    # Also build any remaining non-skipped pages not in map (rare)
    for wp in pages:
        slug = _slug_decode(wp.get('slug') or '')
        if slug in skip or slug in paths:
            continue
        # skip if already covered
        gaps.append(f'{lang}:unmapped:{slug}')

    if lang == 'ar':  # no live AR customers page: same full list as fa/en
        built.append(render_content_page(write, 'ar', 'customers/', {'title': {'rendered': 'عملاؤنا'}, 'content': {'rendered': ''}, 'excerpt': {'rendered': ''}}, 'customers', LANGS['ar']['brand']))
    build_posts(write, lang)
    return built, gaps


def build_posts_only(write):
    """EN/AR news and articles only. Product and company pages stay as they are."""
    build_posts(write, 'en')
    build_posts(write, 'ar')


def build(write):
    i18n_mod._local_paths_cache = None  # rescan site/ after FA posts/pages exist
    report = {
        'post_url_scheme': {
            'en': '/en/<post-slug>/',
            'ar': '/arabic/<post-slug>/',
            'note': 'Matches live WP post slugs (Unicode allowed on AR).',
        },
        'en_digits': 'system local() fonts via @font-face KalamehLatinDigits unicode-range U+0030-0039',
        'en_built': [], 'ar_built': [],
        'source_gaps': {
            'en_missing_vs_fa': GAPS['en_missing'],
            'ar_missing_vs_fa': GAPS['ar_missing'],
        },
        'build_gaps': [],
    }
    b, g = build_lang(write, 'en')
    report['en_built'] = b; report['build_gaps'] += g
    b, g = build_lang(write, 'ar')
    report['ar_built'] = b; report['build_gaps'] += g
    out = DATA / 'i18n-build-report.json'
    report['en_posts'] = len(load_lang_posts('en'))
    report['ar_posts'] = len(load_lang_posts('ar'))
    json.dump(report, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print('i18n report', out)
    print('EN pages', len(report['en_built']), 'posts', report['en_posts'])
    print('AR pages', len(report['ar_built']), 'posts', report['ar_posts'])
