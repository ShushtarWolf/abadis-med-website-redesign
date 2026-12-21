"""SEO post-process over the built site (idempotent). Run after build.py:
    python3 tools/redesign/seo_postprocess.py
- self-hosted docs: spreadsheet links stay mirrored in site/; site PDFs are rewritten to the media bucket
- canonical: FA article/news detail pages point to themselves (were pointing to the section)
- JSON-LD (schema.org): Organization on all pages, Product on product pages,
  Article/NewsArticle on posts, BreadcrumbList from the visible .crumbs trail
- alt text: content images with missing/empty alt get a meaningful alt; decorative stay alt=""
- liara_nginx.conf: 301 map + 404 page for Liara static hosting (written by url_migrate.write_redirects)
"""
import re, os, json, glob, html, urllib.parse
ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'site')
ROOT = os.path.abspath(ROOT)
FORM_ENDPOINT = ''
BASE = 'https://abadis-med.com/'
SKIP_DIRS = ('hero-options', 'home-hero-options', 'contact-hero-options', 'solutions-hero-options', 'news-hero-options',
             'articles-options', 'careers-options', 'hero-test', 'brand', 'dial-designs', 'dial-practical',
             'dial-steppers', 'logo-scroll', 'seed-slingshot', '3d-sketches', 'chatbot-demo')
DECOR = re.compile(r'class="[^"]*\b(lg-dark|path-ico-[a-z]+|sec-mark-[a-z]+|why-logo-dark|zh-bg-layer|i)\b')
ORG = {
 'fa': ('مخازن طبی آبادیس', 'شرکت دانش‌بنیان تولیدکننده کیسه ساکشن یکبارمصرف و ملزومات کنترل عفونت'),
 'en': ('Abadis Medical Reservoirs', 'Knowledge-based manufacturer of disposable suction liner bags and infection-control supplies'),
 'ar': ('خزانات طبي آباديس', 'شركة قائمة على المعرفة لتصنيع أكياس الشفط أحادية الاستخدام ومستلزمات مكافحة العدوى'),
}
# Organization entity (Dec 2026 brand fix). ORG[lang][0] (registered name) is also the
# Product brand in product_ratings.py, so it stays unchanged.
ORG_SHORT = {'fa': 'آبادیس', 'en': 'Abadis', 'ar': 'آباديس'}
# Google site name on the three homepages (WebSite JSON-LD).
WEBSITE_NAME = {
    'fa': 'مخازن طبی آبادیس',
    'en': 'Abadis Med',
    'ar': 'خزانات طبي آباديس',
}
WEBSITE_ALT = {
    'fa': ['آبادیس', 'Abadis Med'],
    'en': ['Abadis', 'Abadis Medical Reservoirs', 'مخازن طبی آبادیس'],
    'ar': ['آباديس', 'Abadis Med'],
}
# Top-level section pages whose visible crumbs are missing or unused.
# URLs match the SEO spec (percent-encoded FA/AR paths).
SECTION_BREADCRUMBS = {
    'محصولات/index.html': [
        ('خانه', BASE),
        ('محصولات', BASE + '%D9%85%D8%AD%D8%B5%D9%88%D9%84%D8%A7%D8%AA/'),
    ],
    'درباره-ما/index.html': [
        ('خانه', BASE),
        ('آشنایی با ما', BASE + '%D8%AF%D8%B1%D8%A8%D8%A7%D8%B1%D9%87-%D9%85%D8%A7/'),
    ],
    'فرصت-های-همکاری/index.html': [
        ('خانه', BASE),
        ('فرصت‌های همکاری', BASE + '%D9%81%D8%B1%D8%B5%D8%AA-%D9%87%D8%A7%DB%8C-%D9%87%D9%85%DA%A9%D8%A7%D8%B1%DB%8C/'),
    ],
    'en/about-us/index.html': [
        ('Home', BASE + 'en/'),
        ('About us', BASE + 'en/about-us/'),
    ],
    'arabic/من-نحن/index.html': [
        ('الرئيسية', BASE + 'arabic/'),
        ('من نحن', BASE + 'arabic/%D9%85%D9%86-%D9%86%D8%AD%D9%86/'),
    ],
    'arabic/careers/index.html': [
        ('الرئيسية', BASE + 'arabic/'),
        ('فرص التعاون', BASE + 'arabic/careers/'),
    ],
}
ORG_ALT_BASE = ['Abadis', 'Abadis Med', 'آبادیس', 'آباديس']
ORG_LOGO = {'@type': 'ImageObject', 'url': BASE + 'assets/img/abadis-logo-teal.png', 'width': 1070, 'height': 512}
ORG_SAMEAS = ['https://www.instagram.com/abadis.med/', 'https://www.linkedin.com/company/abadis-medical-co/',
              'https://www.aparat.com/abadismed', 'https://t.me/abadis_med',
              'https://twitter.com/abadismed', 'https://www.youtube.com/channel/UC2J9yTFmf6fHLhKQ6y3gdCw']
ORG_DESC = {
    'fa': 'شرکت دانش‌بنیان آبادیس (مخازن طبی آبادیس)، تولیدکننده تجهیزات پزشکی مصرفی؛ کیسه ساکشن یکبار مصرف، مخزن، فیلتر و لوله ساکشن',
    'en': 'Abadis Med, a knowledge-based manufacturer of disposable medical consumables: suction liner bags, canisters, filters and suction tubing',
    'ar': 'شركة آباديس (خزانات طبي آباديس) المعرفية، المصنعة للمستلزمات الطبية الاستهلاكية: أكياس الشفط ذات الاستعمال الواحد والخزانات والفلاتر وأنابيب الشفط',
}
HOME_RELS = ('index.html', 'en/index.html', 'arabic/index.html')

def org_alternate_names(lang):
    names = ORG_ALT_BASE + [ORG[l][0] for l in ('fa', 'en', 'ar') if l != lang]
    out = []
    for n in names:
        if n != ORG[lang][0] and n not in out:
            out.append(n)
    return out

def organization_node(lang, full=True):
    node = {'@type': 'Organization', '@id': BASE + '#organization', 'name': ORG[lang][0],
            'alternateName': org_alternate_names(lang), 'url': BASE, 'logo': dict(ORG_LOGO)}
    if full:
        node['description'] = ORG_DESC[lang]
    node['telephone'] = '+982192001017'
    if full:
        node['sameAs'] = list(ORG_SAMEAS)
    return node

def website_node(lang):
    return {'@type': 'WebSite', '@id': BASE + '#website', 'name': WEBSITE_NAME[lang],
            'alternateName': list(WEBSITE_ALT[lang]), 'url': BASE, 'inLanguage': ['fa-IR', 'en', 'ar'],
            'publisher': {'@id': BASE + '#organization'}}


def breadcrumb_node(items):
    return {'@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u}
        for i, (n, u) in enumerate(items)]}

NEWS_WORDS = ('اخبار', 'News', 'الأخبار', 'الاخبار', 'أخبار')

def page_url(rel):
    d = os.path.dirname(rel)
    return BASE + (d + '/' if d else '')

def strip_tags(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()

def load_docs():
    m = {}
    for u in open(os.path.join(os.path.dirname(__file__), 'data', 'self_hosted_docs.txt')).read().split():
        sp = urllib.parse.urlsplit(u)
        local = urllib.parse.unquote(sp.path).lstrip('/')
        # Downloads are served from the media bucket, not copied back into site/.
        if local.lower().endswith(('.pdf', '.doc', '.docx', '.xlsx', '.mp4', '.zip')):
            continue
        if os.path.isfile(os.path.join(ROOT, local)):
            m[u] = local
    return m

def rewrite_docs(s, rel, docs):
    from pdf_bucket import rewrite_old_downloads, rewrite_site_pdf_urls
    s = rewrite_site_pdf_urls(s, rel)
    s = rewrite_old_downloads(s, rel)
    d = os.path.dirname(rel)
    for u, local in docs.items():
        if local.lower().endswith('.pdf'):
            continue
        if u in s:
            s = s.replace(u, os.path.relpath(local, d or '.'))
    return s

def lang_of(s):
    m = re.search(r'<html[^>]*lang="([a-z]{2})', s)
    return m.group(1) if m else 'fa'

def crumbs(s, url):
    m = re.search(r'<p class="crumbs">(.*?)</p>', s, re.S)
    if not m: return None
    parts = re.split(r'\s*›\s*', m.group(1))
    items = []
    for i, p in enumerate(parts):
        a = re.search(r'href="([^"]*)"[^>]*>(.*?)</a>', p, re.S)
        if a:
            items.append((strip_tags(a.group(2)), urllib.parse.urljoin(url, a.group(1))))
        elif strip_tags(p):
            items.append((strip_tags(p), url))
    return items

LD_SNIPPET = {
    'محصولات/فیلترها/index.html': 'ld-fa-filters.html',
    'محصولات/مخزن/index.html': 'ld-fa-canister.html',
}

# Product nodes from commit 34d2c04 (6 Dec). jsonld() used to emit Product only
# when the HTML contained class="gal-main". The 11 Dec layout restore
# (build_suction_bag_page.rebuild(..., preserve_seo=True), cinematic pages with
# no gallery) rewrote those heads, and the next pass stored Organization only.
# Six family pages came back from the approved HTML with the script removed
# entirely, so preserve_seo had nothing to keep. These nodes are applied by
# path, with no offers, price, or priceCurrency.
_FROZEN_PRODUCT = None
_PRICE_KEYS = ('offers', 'price', 'priceCurrency')


def frozen_products():
    global _FROZEN_PRODUCT
    if _FROZEN_PRODUCT is None:
        fp = os.path.join(os.path.dirname(__file__), 'data', 'product_jsonld.json')
        _FROZEN_PRODUCT = json.load(open(fp, encoding='utf-8'))
    return _FROZEN_PRODUCT


def _reject_price(node, rel):
    def walk(obj):
        if isinstance(obj, dict):
            for key, val in obj.items():
                if key in _PRICE_KEYS:
                    raise SystemExit('product JSON-LD must not carry a price: ' + rel)
                walk(val)
        elif isinstance(obj, list):
            for item in obj:
                walk(item)
    walk(node)


def frozen_product(rel):
    node = frozen_products().get((rel or '').replace('\\', '/'))
    if not node:
        return None
    node = json.loads(json.dumps(node))
    _reject_price(node, rel)
    return node


def _finish_product_ld(page, rel):
    """Product nodes are restored or removed by product_ratings, which runs last."""
    from product_ratings import finalize_ld, page_kind
    if page_kind(rel):
        return finalize_ld(page, rel)
    return page


def jsonld(s, rel):
    snippet = LD_SNIPPET.get(rel.replace('\\', '/'))
    if snippet:
        fp = os.path.join(os.path.dirname(__file__), 'data', snippet)
        if os.path.isfile(fp):
            block = open(fp, encoding='utf-8').read().strip() + '\n'
            s = re.sub(r'<script type="application/ld\+json"[^>]*>.*?</script>\n?', '', s, flags=re.S)
            if 'price' in block.lower() or 'offer' in block.lower():
                raise SystemExit('product JSON-LD must not carry a price: ' + rel)
            return _finish_product_ld(s.replace('</head>', block + '</head>', 1), rel)
    lang = lang_of(s)
    url = page_url(rel)
    name, desc = ORG[lang]
    org = organization_node(lang)
    graph = [org]
    if rel.replace('\\', '/') in HOME_RELS:
        graph.append(website_node(lang))
    h1 = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S)
    h1 = strip_tags(h1.group(1)) if h1 else ''
    md = re.search(r'<meta name="description" content="([^"]*)"', s)
    md = html.unescape(md.group(1)) if md else ''
    img = re.search(r'<meta property="og:image" content="([^"]+)"', s)
    img = urllib.parse.urljoin(url, html.unescape(img.group(1))) if img else None
    cr = crumbs(s, url)
    # Path wins over the gallery marker so a cinematic rebuild cannot drop Product.
    frozen = frozen_product(rel)
    if frozen:
        graph.append(frozen)
    elif 'class="gal-main' in s and h1:
        p = {'@type': 'Product', 'name': h1, 'url': url, 'brand': {'@type': 'Brand', 'name': name},
             'manufacturer': {'@id': BASE + '#organization'}, 'inLanguage': lang}
        if md: p['description'] = md
        if img: p['image'] = img
        graph.append(p)
    elif re.search(r'<article class="article prose', s) and h1:
        news = bool(cr and len(cr) > 2 and any(w in cr[1][0] for w in NEWS_WORDS))
        a = {'@type': 'NewsArticle' if news else 'Article', 'headline': h1[:110], 'url': url,
             'mainEntityOfPage': url, 'inLanguage': lang, 'author': {'@id': BASE + '#organization'},
             'publisher': {'@id': BASE + '#organization'}}
        t = re.search(r'<time datetime="([^"]+)"', s)
        if t: a['datePublished'] = t.group(1)
        if md: a['description'] = md
        if img: a['image'] = img
        graph.append(a)
        # Review snippets reject AggregateRating on Article. Same values, sibling node.
        from article_ratings import aggregate_for_url, series_node
        rating = aggregate_for_url(url)
        if rating:
            graph.append(series_node(a, {'avg': rating['ratingValue'], 'votes': rating['ratingCount']}))
    forced = SECTION_BREADCRUMBS.get(rel.replace('\\', '/'))
    if forced:
        graph.append(breadcrumb_node(forced))
    elif cr and len(cr) > 1:
        graph.append(breadcrumb_node(cr))
    block = ('<script type="application/ld+json" data-abadis-ld>' +
             json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False).replace('</', '<\\/') +
             '</script>\n')
    s = re.sub(r'<script type="application/ld\+json" data-abadis-ld>.*?</script>\n?', '', s, flags=re.S)
    return _finish_product_ld(s.replace('</head>', block + '</head>', 1), rel)

def upsert_frozen_product(html, rel):
    """Put the 6 Dec Product node on one page. Leave every other JSON-LD node."""
    from product_ratings import finalize_ld, page_kind
    if page_kind(rel):
        return finalize_ld(html, rel)
    node = frozen_product(rel)
    if not node:
        return html
    match = re.search(
        r'(<script type="application/ld\+json" data-abadis-ld>)(.*?)(</script>)',
        html, re.S)
    if not match:
        return jsonld(html, rel)
    try:
        data = json.loads(match.group(2))
    except json.JSONDecodeError:
        return jsonld(html, rel)
    graph = data.get('@graph') if isinstance(data, dict) else None
    if not isinstance(graph, list):
        return jsonld(html, rel)
    kept = [n for n in graph if not (isinstance(n, dict) and n.get('@type') == 'Product')]
    placed = False
    out = []
    for item in kept:
        out.append(item)
        if not placed and isinstance(item, dict) and item.get('@type') == 'Organization':
            out.append(node)
            placed = True
    if not placed:
        out.insert(0, node)
    data['@graph'] = out
    blob = json.dumps(data, ensure_ascii=False).replace('</', '<\\/')
    return html[:match.start(2)] + blob + html[match.end(2):]


def apply_frozen_products():
    """Rewrite frozen product pages. A page with no votes does not get a Product node back."""
    n = 0
    for rel in frozen_products():
        path = os.path.join(ROOT, rel)
        if not os.path.isfile(path):
            raise SystemExit('product JSON-LD: missing page ' + rel)
        original = open(path, encoding='utf-8').read()
        updated = upsert_frozen_product(original, rel)
        if updated != original:
            open(path, 'w', encoding='utf-8').write(updated)
            n += 1
    print(f'product JSON-LD: {n} pages updated, {len(frozen_products())} kept')
    return n


def fix_canonical(s, rel):
    parts = rel.split('/')
    # posts live at /<slug>/ (live URL) since url_migrate.py; old /articles/<id>/ form kept for unmigrated builds
    if len(parts) == 3 and parts[0] in ('articles', 'news', 'مقالات', 'آخرین-اخبار') and parts[1].isdigit():
        u = page_url(rel)
        s = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{u}">', s, count=1)
        s = re.sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{u}">', s, count=1)
    return s

def fix_alts(s):
    h1 = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S)
    fallback = strip_tags(h1.group(1)) if h1 else ''
    if not fallback:
        t = re.search(r'<title>(.*?)</title>', s, re.S)
        fallback = strip_tags(t.group(1)).split('|')[0].split('—')[0].strip() if t else ''
    out, last = [], 0
    for m in re.finditer(r'<img\b[^>]*>', s):
        tag = m.group(0)
        has = re.search(r'\salt="([^"]*)"', tag)
        if has and has.group(1).strip():
            continue
        if 'src=' not in tag:
            continue  # lightbox template, filled by JS
        before = s[max(0, m.start() - 400):m.start()]
        decorative = ('aria-hidden' in tag or DECOR.search(tag) or
                      before.rfind('aria-hidden="true"') > before.rfind('</'))
        if decorative:
            alt = ''
        else:
            after = s[m.end():m.end() + 500]
            alt = ''
            for rx in (r'<(figcaption|h[2-4]|strong|b)\b[^>]*>(.*?)</\1>', r'<(span|p|em)\b[^>]*>([^<]*?)</\1>'):
                for c in re.finditer(rx, after, re.S):
                    t = strip_tags(c.group(2))
                    if 2 < len(t) <= 110:
                        alt = t; break
                if alt: break
            alt = alt or fallback
            if not alt: continue
        alt = html.escape(alt, quote=True)
        new = re.sub(r'\salt="[^"]*"', f' alt="{alt}"', tag) if has else tag.replace('<img', f'<img alt="{alt}"', 1)
        if new != tag:
            out.append(s[last:m.start()]); out.append(new); last = m.end()
    out.append(s[last:])
    return ''.join(out)


def lazy_images(s):
    """Below-the-fold images without a loading hint get loading="lazy" decoding="async"."""
    m = s.find('<main')
    if m < 0: return s
    cut = s.find('</section>', m)
    if cut < 0: return s
    head, tail = s[:cut], s[cut:]
    def fix(mt):
        t = mt.group(0)
        if 'loading=' in t or 'fetchpriority' in t: return t
        t = t.replace('<img', '<img loading="lazy"', 1)
        if 'decoding=' not in t: t = t.replace('<img', '<img decoding="async"', 1)
        return t
    return head + re.sub(r'<img\b[^>]*>', fix, tail)

def liara_conf():
    """301 map for Liara/nginx. The map lives in url_migrate.py (old redesign paths and unbuilt live
    abadis-med.com URLs -> live-identical URLs); this keeps a single generator for _redirects,
    liara_nginx.conf and redirects-nginx.conf."""
    import url_migrate
    r = {}
    url_migrate.write_redirects(r)
    return r.get('redirect_rules', 0)


ERROR_PAGE_RELS = ('404.html', '403.html', '50x.html')
ERROR_QUICK_LINKS = """    <div class="cta-actions" style="display:flex;flex-wrap:wrap;gap:12px">
      <a class="btn" href="/">صفحه اصلی</a>
      <a class="btn" href="/محصولات/">محصولات</a>
      <a class="btn" href="/solutions/">راهکارها</a>
      <a class="btn" href="/مقالات/">مقالات</a>
      <a class="btn" href="/آخرین-اخبار/">اخبار</a>
      <a class="btn" href="/کاتالوگ/">دانلود کاتالوگ</a>
      <a class="btn" href="/ارتباط-با-ما/">تماس با ما</a>
    </div>"""

def _error_main(crumb, heading, lead, en_heading, en_body, ar_heading, ar_body):
    return f"""<main id="main">
  <section class="page-hero">
    <div class="wrap">
      <p class="crumbs"><a href="/">خانه</a> › {crumb}</p>
      <h1>{heading}</h1>
      <p class="lead">{lead}</p>
    </div>
  </section>
  <section class="section"><div class="wrap" style="max-width:900px">
{ERROR_QUICK_LINKS}
    <div lang="en" dir="ltr" style="margin-top:40px">
      <h2>{en_heading}</h2>
      <p>{en_body}</p>
    </div>
    <div lang="ar" dir="rtl" style="margin-top:24px">
      <h2>{ar_heading}</h2>
      <p>{ar_body}</p>
    </div>
  </div></section>
</main>"""

NOT_FOUND_MAIN = _error_main(
    'خطای ۴۰۴',
    'صفحه مورد نظر پیدا نشد',
    'ممکن است نشانی صفحه تغییر کرده باشد یا دیگر وجود نداشته باشد. از پیوندهای زیر استفاده کنید.',
    'Page not found',
    'The page you are looking for may have moved. <a href="/en/">Go to the English home page</a> or <a href="/en/products/">browse products</a>.',
    'الصفحة غير موجودة',
    'ربما تم نقل الصفحة التي تبحث عنها. <a href="/arabic/">الذهاب إلى الصفحة الرئيسية بالعربية</a> أو <a href="/arabic/منتجات/">تصفح المنتجات</a>.',
)
FORBIDDEN_MAIN = _error_main(
    'خطای ۴۰۳',
    'دسترسی به این نشانی مجاز نیست',
    'این نشانی برای بازدید عمومی در دسترس نیست. از پیوندهای زیر برای ادامه استفاده کنید.',
    'Access denied',
    'You do not have permission to view this address. <a href="/en/">Go to the English home page</a> or <a href="/en/products/">browse products</a>.',
    'غير مصرح بالوصول',
    'ليست لديك صلاحية لعرض هذا العنوان. <a href="/arabic/">الذهاب إلى الصفحة الرئيسية بالعربية</a> أو <a href="/arabic/منتجات/">تصفح المنتجات</a>.',
)
SERVER_ERROR_MAIN = _error_main(
    'خطای سرور',
    'خطای موقت سرور',
    'سرور موقتاً نتوانست این صفحه را نشان دهد. کمی بعد دوباره تلاش کنید یا از پیوندهای زیر استفاده کنید.',
    'Temporary server error',
    'The server could not complete this request. Please try again shortly, or <a href="/en/">go to the English home page</a> or <a href="/en/products/">browse products</a>.',
    'خطأ مؤقت في الخادم',
    'تعذر على الخادم إكمال هذا الطلب مؤقتاً. يرجى المحاولة بعد قليل، أو <a href="/arabic/">الذهاب إلى الصفحة الرئيسية بالعربية</a> أو <a href="/arabic/منتجات/">تصفح المنتجات</a>.',
)
ERROR_PAGES = (
    ('404.html', 'صفحه پیدا نشد (۴۰۴) | مخازن طبی آبادیس',
     'صفحه مورد نظر در مخازن طبی آبادیس پیدا نشد. از پیوندهای صفحه اصلی، محصولات و تماس استفاده کنید.',
     NOT_FOUND_MAIN),
    ('403.html', 'دسترسی مجاز نیست (۴۰۳) | مخازن طبی آبادیس',
     'دسترسی به این نشانی در مخازن طبی آبادیس مجاز نیست. از پیوندهای صفحه اصلی، محصولات و تماس استفاده کنید.',
     FORBIDDEN_MAIN),
    ('50x.html', 'خطای موقت سرور | مخازن طبی آبادیس',
     'خطای موقت سرور در مخازن طبی آبادیس. کمی بعد دوباره تلاش کنید یا از پیوندهای صفحه استفاده کنید.',
     SERVER_ERROR_MAIN),
)

def _set_error_meta(s, title, desc):
    title_esc = html.escape(title, quote=True)
    desc_esc = html.escape(desc, quote=True)
    s = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', s, count=1, flags=re.S)
    s = re.sub(r'<meta name="description" content="[^"]*">',
               f'<meta name="description" content="{desc_esc}">', s, count=1)
    s = re.sub(r'<meta property="og:title" content="[^"]*">',
               f'<meta property="og:title" content="{title_esc}">', s, count=1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">',
               f'<meta property="og:description" content="{desc_esc}">', s, count=1)
    s = re.sub(r'<meta name="twitter:title" content="[^"]*">',
               f'<meta name="twitter:title" content="{title_esc}">', s, count=1)
    s = re.sub(r'<meta name="twitter:description" content="[^"]*">',
               f'<meta name="twitter:description" content="{desc_esc}">', s, count=1)
    return s

def _error_shell():
    faq = os.path.join(ROOT, 'پرسش-های-متداول' if os.path.isfile(os.path.join(ROOT, 'پرسش-های-متداول', 'index.html')) else 'faq', 'index.html')
    s = open(faq, encoding='utf-8').read()
    s = re.sub(r'(href|src|srcset)="\.\./', r'\1="/', s)
    s = re.sub(r'<meta name="robots" content="[^"]*">', '<meta name="robots" content="noindex, follow">', s)
    if 'name="robots"' not in s:
        s = s.replace('</title>', '</title>\n<meta name="robots" content="noindex, follow">', 1)
    s = re.sub(r'<link rel="(canonical|alternate)"[^>]*>\n?', '', s)
    s = re.sub(r'<meta property="og:url"[^>]*>\n?', '', s)
    s = re.sub(r'<script type="application/ld\+json" data-abadis-ld>.*?</script>\n?', '', s, flags=re.S)
    return s

def make_error_pages():
    shell = _error_shell()
    for rel, title, desc, main in ERROR_PAGES:
        s = re.sub(r'<main id="main">.*?</main>', lambda m, body=main: body, shell, flags=re.S)
        s = _set_error_meta(s, title, desc)
        open(os.path.join(ROOT, rel), 'w', encoding='utf-8').write(s)

def make_404():
    make_error_pages()


def main(only_rels=None):
    global FORM_ENDPOINT
    import sys; sys.path.insert(0, os.path.dirname(__file__))
    from lib import FORM_ENDPOINT
    docs = load_docs()
    stats = dict(pages=0, ld=0, docs=0)
    if only_rels is None:
        make_error_pages()
        paths = glob.glob(os.path.join(ROOT, '**', '*.html'), recursive=True)
    else:
        # Posts pipeline: do not restamp product, company, or other pages.
        paths = []
        for rel in only_rels:
            path = os.path.join(ROOT, rel)
            if os.path.isfile(path):
                paths.append(path)
    for path in paths:
        rel = os.path.relpath(path, ROOT)
        s0 = s = open(path, encoding='utf-8').read()
        s = rewrite_docs(s, rel, docs)
        s = re.sub(r'<meta name="abadis-form-endpoint" content="[^"]*">', lambda m: f'<meta name="abadis-form-endpoint" content="{html.escape(FORM_ENDPOINT, quote=True)}">', s)
        top = rel.split('/')[0]
        if top not in SKIP_DIRS and '<head' in s:
            s = fix_canonical(s, rel)
            if rel not in ERROR_PAGE_RELS:
                s = jsonld(s, rel); stats['ld'] += 1
                from i18n import restore_hreflang_html
                s = restore_hreflang_html(s, rel)
            s = fix_alts(s)
            s = lazy_images(s)
            from seo_drop import _eager_lead
            s = _eager_lead(s)
        if s != s0:
            open(path, 'w', encoding='utf-8').write(s); stats['pages'] += 1
    if only_rels is None:
        stats['product_jsonld'] = apply_frozen_products()
        stats['liara_rules'] = liara_conf()
    print(stats)

if __name__ == '__main__':
    main()
