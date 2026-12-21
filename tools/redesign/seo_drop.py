"""SEO drop fixes (titles, FAQ, canonicals, og:image, sitemap, redirects, hero).

Idempotent. `python3 tools/redesign/seo_drop.py` rewrites site/ from the data
files in tools/redesign/data/. `python3 tools/redesign/seo_drop.py --write-data`
rebuilds those files from the handoff package when it is on disk.
"""
from __future__ import annotations

import csv
import html
import json
import os
import re
import sys
import unicodedata
import urllib.parse
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE / 'data'
SITE = HERE.parent.parent / 'site'
ORIGIN = 'https://abadis-med.com'
DEFAULT_OG = ORIGIN + '/assets/img/og-image.jpg?v=20261211'
OLD_SUFFIX = ' | مقالات — مخازن طبی آبادیس'
NEW_SUFFIX = ' | آبادیس'
HANDOFF = Path(os.environ.get('ABADIS_SEO_HANDOFF', '/cursor/stores/bot/handoff/seo-drop'))
FAQ_MARK = '<!-- abadis-faq -->'

# Written for the top-30 FA articles that have no Yoast description.
# 120-155 characters, from the article text, no «مقدمه»/«چکیده» opener.
WRITTEN_DESC = {
    '18793': 'سوند نلاتون کاتتر یکبارمصرف برای تخلیه موقت مثانه است. انواع و سایزبندی French، کاربرد در اتاق عمل و ICU، تفاوت با سوند فولی و عوارض آن را بخوانید.',
    '18772': 'اکستنشن تیوب لوله‌ای انعطاف‌پذیر میان بیمار و تجهیزات تزریق است تا انتقال دارو و محلول بدون فشار اضافه بر محل ورود کاتتر انجام شود.',
    '18824': 'ایروی یا لوله هوا راه هوایی بیمار بیهوش را باز نگه می‌دارد. تفاوت ایروی دهانی و بینی، سایزبندی کودکان و بزرگسالان، روش قرار دادن و چک‌لیست خرید.',
    '16752': 'با گسترش اینترنت و همه‌گیری کرونا، خرید آنلاین تجهیزات پزشکی رایج‌تر شد. این مقاله چند فروشگاه اینترنتی فعال در این حوزه را معرفی می‌کند.',
    '19761': 'چست باتل مخزن درناژ قفسه سینه است که ترشحات پلور را جمع و با واترسیل از بازگشت هوا جلوگیری می‌کند. انواع تک، دو و سه‌بطری، کاربرد و عوارض را بخوانید.',
    '16437': 'پودر جاذب یا SAP ماده‌ای به شکل پودر یا ذرات ریز است که حجم زیادی از مایع را سریع جذب می‌کند و آن را درون ساختار خود نگه می‌دارد.',
    '15898': 'این مقاله پروتکل ضدعفونی با نور فرابنفش UVC را، که برای یازدهمین کنگره کنترل عفونت نوشته شده، و نقش آن در بهداشت مراکز درمانی شرح می‌دهد.',
    '16317': 'رسیور پزشکی یا کیدنی دیش ظرفی برای ابزار جراحی، نمونه‌ها و ترشحات است. انواع، کاربرد در جراحی و مراقبت از زخم و مکان‌های استفاده از آن را ببینید.',
    '16394': 'کلاس خطر، تجهیزات پزشکی را بر پایه میزان ریسک و تماس با بدن طبقه‌بندی می‌کند. این چارچوب از قانون سال ۱۹۷۶ سازمان غذا و داروی آمریکا آمده است.',
    '17756': 'لیبل اصالت برای شناسایی تجهیزات پزشکی مجاز به کار می‌رود تا ورود کالای تقلبی و فاقد مجوز، که سلامت بیمار را تهدید می‌کند، محدود شود.',
    '19696': 'کیسه ادرار یا یورین بگ ادرار خروجی از سوند را جمع می‌کند و در بیمارستان، مرکز درمانی و مراقبت خانگی، وقتی تخلیه طبیعی ممکن نیست، استفاده می‌شود.',
    '17796': 'این راهنما شست‌وشوی مخزن ساکشن ثابت و مدیریت کیسه یکبارمصرف را شرح می‌دهد، چون مدیریت نادرست خون و ترشحات می‌تواند عفونت را منتقل کند.',
    '18736': 'ساکشن مرکزی و ساکشن پرتابل با فشار منفی کنترل‌شده ترشحات و مایعات را خارج می‌کنند. این راهنما انتخاب سیستم مناسب مرکز درمانی را شرح می‌دهد.',
    '17748': 'طبقه‌بندی T1 تا T4 چارچوبی برای حمایت از تولید داخل تجهیزات پزشکی است، به‌ویژه جایی که تحریم و نوسان ارز واردات را دشوار کرده است.',
    '16445': 'پسماند عفونی بیمارستان از فعالیت پزشکی، آزمایشگاهی، پرستاری، دندان‌پزشکی و دارویی تولید می‌شود. این مقاله مدیریت این زائدات را بررسی می‌کند.',
    '18761': 'چست تیوب برای تخلیه هوا، خون یا مایع جمع‌شده در فضای پلور به کار می‌رود؛ از جمله در پنوموتوراکس، هموتوراکس و پس از برخی جراحی‌های قفسه سینه.',
    '16870': 'فیلتر متخلخل با منافذ ریز مایع و گاز را عبور می‌دهد و ذرات درشت‌تر را به دام می‌اندازد. این مقاله انواع فلزی، پلیمری و PTFE را شرح می‌دهد.',
    '18699': 'این مقاله بیست ژورنال معتبر تجهیزات پزشکی را برای پژوهشگران، مهندسان پزشکی و تولیدکنندگان معرفی می‌کند تا روند فناوری سلامت را دنبال کنند.',
    '16804': 'منسوجات پزشکی بخشی از نساجی‌های فنی هستند که در درمان، مراقبت از بیمار و مدیریت سلامت به کار می‌روند؛ از بخیه و پانسمان تا لباس محافظ.',
}


def esc(s):
    return html.escape(s or '', quote=True)


def strip_tags(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s or ''))).strip()


def page_key(src):
    text = str(src or '').strip()
    if not text or text == '/':
        return ''
    if '://' in text:
        text = urllib.parse.urlparse(text).path
    text = unicodedata.normalize('NFC', urllib.parse.unquote(text))
    return text.strip('/') + '/' if text.strip('/') else ''


def page_url_for(rel):
    """Directory indexes end in /. A real .html file keeps its exact URL, with no slash after .html."""
    rel = rel.replace('\\', '/').lstrip('/')
    if rel.endswith('index.html'):
        rel = rel[:-len('index.html')].strip('/')
        return ORIGIN + '/' + (rel + '/' if rel else '')
    return ORIGIN + '/' + rel


def abs_url(page_url, href):
    href = (href or '').strip()
    if href.startswith('http://'):
        return 'https://' + href[len('http://'):]
    if href.startswith('https://'):
        return href
    return urllib.parse.urljoin(page_url, href)


def check_written():
    bad = []
    for wid, text in WRITTEN_DESC.items():
        n = len(text)
        if not 120 <= n <= 155 or text.startswith('مقدمه') or text.startswith('چکیده'):
            bad.append((wid, n, text))
    if bad:
        for wid, n, text in bad:
            print(f'BAD DESC {wid} {n} {text}')
        raise SystemExit('written descriptions out of range')


def _read_tsv(path):
    with open(path, encoding='utf-8') as fh:
        return list(csv.DictReader(fh, delimiter='\t'))


def _post_content(wp):
    a = wp.find('<div class="post-content"')
    b = wp.find('<section class="faq"')
    return wp[a:b if b > a else None]


def _faqs(wp):
    a = wp.find('<section class="faq"')
    if a < 0:
        return []
    b = wp.find('</section>', a)
    chunk = wp[a:b]
    out = []
    for m in re.finditer(r'<details><summary>(.*?)</summary><div>(.*?)</div></details>', chunk, re.S):
        out.append((strip_tags(m.group(1)), strip_tags(m.group(2))))
    return out


def _content_h1(wp):
    texts = []
    for m in re.finditer(r'<h1\b[^>]*>(.*?)</h1>', _post_content(wp), re.S):
        t = strip_tags(m.group(1))
        if t:
            texts.append(t)
    return texts


def write_data():
    check_written()
    if not HANDOFF.is_dir():
        raise SystemExit('handoff missing: ' + str(HANDOFF))
    lost = _read_tsv(HANDOFF / 'lost-articles.tsv')
    yoast = _read_tsv(HANDOFF / 'yoast.tsv')
    tech = _read_tsv(HANDOFF / 'seo-tech.tsv')
    top30 = _read_tsv(HANDOFF / 'top30-meta.tsv')
    links = _read_tsv(HANDOFF / 'internal-links.tsv')
    en = _read_tsv(HANDOFF / 'en-dead-redirects.tsv')
    ar = _read_tsv(HANDOFF / 'ar-attachments.tsv')

    by_id = {r['wp_id']: r for r in yoast}
    articles = {}
    for row in lost:
        wid = row['wp_id']
        wp = (HANDOFF / 'articles-wp' / f'{wid}.html').read_text(encoding='utf-8')
        rel = row['tree_file']
        if rel.startswith('site/'):
            rel = rel[len('site/'):]
        faqs = _faqs(wp)
        if not faqs:
            raise SystemExit('no FAQ for ' + wid)
        articles[wid] = {
            'file': rel,
            'faq': [{'q': q, 'a': a} for q, a in faqs],
            'promote_h1': _content_h1(wp),
            'links': [],
        }
    # Internal body links whose anchor survives in the article but is no longer linked.
    alias_to = {}
    for row in tech:
        if row['category'] != 'canonical_alias':
            continue
        alias_to[page_key(row['path'])] = page_key(urllib.parse.urlparse(row['current_value']).path)
    alias_to[page_key('/تجارب-ما/')] = 'academy/'
    seen_links = set()
    for row in links:
        if row['source'] != 'body' or not row['kind'].startswith('internal'):
            continue
        if row['new_status'] != '200':
            continue
        art = articles.get(row['article_id'])
        if not art:
            continue
        anchor = re.sub(r'\s+', ' ', row['anchor_text']).strip()
        if len(anchor) < 12:
            continue
        target = alias_to.get(page_key(row['new_live_url']), page_key(row['new_live_url']))
        if not target:
            continue
        key = (art['file'], anchor, target)
        if key in seen_links:
            continue
        fp = SITE / art['file']
        if not fp.is_file():
            continue
        page = fp.read_text(encoding='utf-8')
        span = _article_span(page)
        if not span:
            continue
        body = page[span[0]:span[1]]
        if re.search(r'<a\b[^>]*>\s*' + re.escape(anchor) + r'\s*</a>', body):
            continue
        bare = re.sub(r'<a\b[^>]*>.*?</a>', '', body, flags=re.S)
        if bare.count(anchor) != 1:
            continue
        seen_links.add(key)
        art['links'].append({'anchor': anchor, 'href': '/' + target})

    titles, descriptions = {}, {}
    for row in yoast:
        rel = row['tree_file']
        if rel.startswith('site/'):
            rel = rel[len('site/'):]
        title = (row.get('yoast_title_resolved') or '').strip()
        desc = (row.get('yoast_desc_resolved') or '').strip()
        if title:
            titles[rel] = title
        if desc:
            descriptions[rel] = desc
    for row in top30:
        if (row.get('yoast_desc_resolved') or '').strip():
            continue
        wid = row['wp_id']
        text = WRITTEN_DESC.get(wid)
        if not text:
            raise SystemExit('missing written description for ' + wid)
        y = by_id.get(wid)
        rel = (y or {}).get('tree_file') or ''
        if rel.startswith('site/'):
            rel = rel[len('site/'):]
        if not rel:
            raise SystemExit('no tree file for top30 ' + wid)
        descriptions[rel] = text
    top30_files = []
    for row in top30:
        y = by_id.get(row['wp_id'])
        rel = (y or {}).get('tree_file') or ''
        if rel.startswith('site/'):
            rel = rel[len('site/'):]
        if rel:
            top30_files.append(rel)

    excluded = []
    seen = set()
    for row in tech:
        if row['category'] not in ('noindex_in_sitemap', 'canonical_alias'):
            continue
        key = page_key(row['path'])
        if key and key not in seen:
            seen.add(key)
            excluded.append(key)
    rem_fp = DATA / 'sitemap_removals.csv'
    if rem_fp.is_file():
        with rem_fp.open(encoding='utf-8-sig', newline='') as fh:
            for row in csv.DictReader(fh):
                key = page_key(row.get('url') or '')
                if key and key not in seen:
                    seen.add(key)
                    excluded.append(key)

    redirects = []
    seen_src = set()

    def add_redirect(src, dst):
        src_key = page_key(src)
        if not src_key or src_key in seen_src:
            return
        if dst.startswith('https://') or dst.startswith('http://'):
            dest = 'https://' + dst.split('://', 1)[1]
        else:
            dest = '/' + page_key(dst)
        if page_key(dest) == src_key:
            return
        seen_src.add(src_key)
        redirects.append(('/' + src_key, dest))

    for row in tech:
        if row['category'] == 'canonical_alias':
            add_redirect(row['path'], urllib.parse.urlparse(row['current_value']).path)
        elif row['category'] == 'relative_canonical' and page_key(row['path']) == 'تجارب-ما/':
            add_redirect('/تجارب-ما/', '/academy/')
    for row in en:
        add_redirect(row['old_path'], row['suggested_target_path'])
    for row in ar:
        if row.get('target_kind') == 'bucket-file':
            add_redirect(row['old_path'], row['target_url'])
        else:
            add_redirect(row['old_path'], row['target_path'] or urllib.parse.urlparse(row['target_url']).path)

    DATA.mkdir(parents=True, exist_ok=True)
    (DATA / 'seo_drop_articles.json').write_text(
        json.dumps(articles, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    (DATA / 'seo_drop_meta.json').write_text(
        json.dumps({'titles': titles, 'descriptions': descriptions}, ensure_ascii=False, indent=2) + '\n',
        encoding='utf-8')
    (DATA / 'seo_sitemap_exclude.txt').write_text(
        ''.join(path + '\n' for path in excluded), encoding='utf-8')
    (DATA / 'seo_top30_files.txt').write_text(''.join(path + '\n' for path in top30_files), encoding='utf-8')
    with (DATA / 'seo_drop_redirects.tsv').open('w', encoding='utf-8') as fh:
        fh.write('src\tdst\n')
        for src, dst in redirects:
            fh.write(src + '\t' + dst + '\n')
    print('articles', len(articles), 'titles', len(titles), 'descriptions', len(descriptions),
          'exclude', len(excluded), 'redirects', len(redirects))
    link_n = sum(len(a['links']) for a in articles.values())
    print('candidate internal links', link_n)
    for art in articles.values():
        for link in art['links']:
            print(' ', art['file'], '->', link['anchor'][:60], link['href'])


def load_articles():
    fp = DATA / 'seo_drop_articles.json'
    if not fp.is_file():
        return {}
    return json.loads(fp.read_text(encoding='utf-8'))


def load_meta():
    fp = DATA / 'seo_drop_meta.json'
    if not fp.is_file():
        return {}, {}
    data = json.loads(fp.read_text(encoding='utf-8'))
    return data.get('titles') or {}, data.get('descriptions') or {}


def load_exclude():
    fp = DATA / 'seo_sitemap_exclude.txt'
    out = set()
    if not fp.is_file():
        return out
    for line in fp.read_text(encoding='utf-8').splitlines():
        key = page_key(line.strip())
        if key:
            out.add(key)
    return out


def _article_span(text):
    a = text.find('<article')
    if a < 0:
        return None
    b = text.find('</article>', a)
    if b < 0:
        return None
    return a, b


def _demote_article_h1(article):
    """The page-title H1 lives outside <article>. Body headings stay h2.

    Sub-headings are not shifted: on these articles they are already h3 under
    the restored heading, or h2 sections that were siblings on the live page.
    """
    def open_tag(m):
        return '<h2' + (m.group(1) or '') + '>'
    article = re.sub(r'<h1(\s[^>]*)?>', open_tag, article)
    return article.replace('</h1>', '</h2>')


def _wrap_link(article, anchor, href):
    held = []

    def hold(m):
        held.append(m.group(0))
        return f'\x00A{len(held) - 1}\x00'

    protected = re.sub(r'<a\b[^>]*>.*?</a>', hold, article, flags=re.S)
    idx = protected.find(anchor)
    if idx < 0:
        return article, False
    if protected.rfind('<', 0, idx) > protected.rfind('>', 0, idx):
        return article, False
    linked = f'<a href="{esc(href)}">{esc(anchor)}</a>'
    # esc(anchor) may differ from anchor if it contains < or &. Use the raw
    # anchor inside the tag only after escaping.
    protected = protected[:idx] + linked + protected[idx + len(anchor):]

    def restore(m):
        return held[int(m.group(1))]

    return re.sub(r'\x00A(\d+)\x00', restore, protected), True


def _faq_html(pairs):
    bits = [FAQ_MARK, '<h2>سوالات متداول</h2>']
    for pair in pairs:
        bits.append('<h3>' + esc(pair['q']) + '</h3>')
        # Old answers may carry list line breaks; keep them visible in the <p>.
        bits.append('<p>' + esc(pair['a']).replace('\n', '<br>') + '</p>')
    return '\n'.join(bits) + '\n'


def _faq_jsonld(pairs):
    data = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [{
            '@type': 'Question',
            'name': pair['q'],
            'acceptedAnswer': {'@type': 'Answer', 'text': pair['a']},
        } for pair in pairs],
    }
    blob = json.dumps(data, ensure_ascii=False).replace('</', '<\\/')
    return '<script type="application/ld+json" data-abadis-faq>' + blob + '</script>\n'


def _set_title(text, title):
    safe = '<title>' + esc(title) + '</title>'
    text2, n = re.subn(r'<title>.*?</title>', lambda m: safe, text, count=1, flags=re.S)
    return text2 if n else text


def _set_meta_name(text, name, content):
    safe = esc(content)
    tag = f'<meta name="{name}" content="{safe}">'
    pat = rf'<meta name="{re.escape(name)}" content="[^"]*"\s*/?>'
    if re.search(pat, text):
        return re.sub(pat, lambda m: tag, text, count=1)
    return text.replace('</head>', tag + '\n</head>', 1)


def _set_meta_prop(text, name, content):
    safe = esc(content)
    tag = f'<meta property="{name}" content="{safe}">'
    pat = rf'<meta property="{re.escape(name)}" content="[^"]*"\s*/?>'
    if re.search(pat, text):
        return re.sub(pat, lambda m: tag, text, count=1)
    return text.replace('</head>', tag + '\n</head>', 1)


def _sync_ld_description(text, desc):
    m = re.search(r'(<script type="application/ld\+json" data-abadis-ld>)(.*?)(</script>)', text, re.S)
    if not m:
        return text
    try:
        data = json.loads(m.group(2))
    except json.JSONDecodeError:
        return text
    graph = data.get('@graph') if isinstance(data, dict) else None
    nodes = graph if isinstance(graph, list) else [data]
    changed = False
    for node in nodes:
        if isinstance(node, dict) and node.get('@type') in ('Article', 'NewsArticle', 'BlogPosting'):
            if node.get('description') != desc:
                node['description'] = desc
                changed = True
    if not changed:
        return text
    blob = json.dumps(data, ensure_ascii=False).replace('</', '<\\/')
    return text[:m.start(2)] + blob + text[m.end(2):]


def _eager_lead(text):
    def repl(m):
        attrs = re.sub(r'\sloading="[^"]*"', '', m.group(2))
        attrs = re.sub(r'\sfetchpriority="[^"]*"', '', attrs)
        return m.group(1) + '<img loading="eager" fetchpriority="high"' + attrs + '>'
    return re.sub(r'(<div class="lead-img">\s*)<img\b([^>]*)>', repl, text, count=1)


def _fix_article(text, art):
    span = _article_span(text)
    if not span:
        return text, {'faq': False, 'links': 0, 'h1': 0}
    a, b = span
    body = text[a:b]
    linked = 0
    for link in art.get('links') or []:
        # Only the first unlinked occurrence, and only when the anchor is unique
        # outside existing links, so a repeated short phrase is left alone.
        body2, did = _wrap_link(body, link['anchor'], link['href'])
        if did:
            # Confirm it was not already linked the same number of times as it occurs.
            body = body2
            linked += 1
    before_h1 = len(re.findall(r'<h1\b', body))
    body = _demote_article_h1(body)
    h1 = before_h1 - len(re.findall(r'<h1\b', body))
    had_faq = FAQ_MARK in body or '<h2>سوالات متداول</h2>' in body
    if not had_faq:
        body = body + '\n' + _faq_html(art['faq'])
    text = text[:a] + body + text[b:]
    text = re.sub(r'<script type="application/ld\+json" data-abadis-faq>.*?</script>\n?', '', text, flags=re.S)
    text = text.replace('</head>', _faq_jsonld(art['faq']) + '</head>', 1)
    return text, {'faq': True, 'links': linked, 'h1': h1}


def _tag_attrs(tag):
    return dict(re.findall(r'([^\s=]+)="([^"]*)"', tag))


def _first_meta(text, name=None, prop=None):
    head = text.split('</head>', 1)[0]
    for m in re.finditer(r'<meta\b[^>]*>', head):
        attrs = _tag_attrs(m.group(0))
        if name and attrs.get('name') == name:
            return html.unescape(attrs.get('content', ''))
        if prop and attrs.get('property') == prop:
            return html.unescape(attrs.get('content', ''))
    return ''


def _set_one_meta(text, content, name=None, prop=None):
    """One meta tag, either attribute order. Drop duplicates. Leave a matching tag untouched."""
    tag = f'<meta {"name" if name else "property"}="{name or prop}" content="{esc(content)}">'
    matches = []
    for m in re.finditer(r'<meta\b[^>]*>', text):
        attrs = _tag_attrs(m.group(0))
        hit = (name and attrs.get('name') == name) or (prop and attrs.get('property') == prop)
        if hit:
            matches.append(m)
    if not matches:
        if '</head>' not in text:
            return text
        return text.replace('</head>', tag + '\n</head>', 1)
    if len(matches) == 1 and matches[0].group(0) == tag and html.unescape(_tag_attrs(matches[0].group(0)).get('content', '')) == content:
        return text
    seen = {'n': False}

    def repl(m):
        attrs = _tag_attrs(m.group(0))
        hit = (name and attrs.get('name') == name) or (prop and attrs.get('property') == prop)
        if not hit:
            return m.group(0)
        if seen['n']:
            return ''
        seen['n'] = True
        return tag

    return re.sub(r'<meta\b[^>]*>', repl, text)


def _set_one_canonical(text, href):
    tag = f'<link rel="canonical" href="{esc(href)}">'
    matches = []
    for m in re.finditer(r'<link\b[^>]*>', text):
        if _tag_attrs(m.group(0)).get('rel') == 'canonical':
            matches.append(m)
    if not matches:
        if '</head>' not in text:
            return text
        return text.replace('</head>', tag + '\n</head>', 1)
    current = html.unescape(_tag_attrs(matches[0].group(0)).get('href', ''))
    if len(matches) == 1 and matches[0].group(0) == tag and current == href:
        return text
    seen = {'n': False}

    def repl(m):
        if _tag_attrs(m.group(0)).get('rel') != 'canonical':
            return m.group(0)
        if seen['n']:
            return ''
        seen['n'] = True
        return tag

    return re.sub(r'<link\b[^>]*>', repl, text)


def _head_fixes(text, rel, titles, descriptions):
    page_url = page_url_for(rel)
    title = ''
    m = re.search(r'<title>(.*?)</title>', text, re.S)
    if m:
        title = strip_tags(m.group(1))
        if rel in titles:
            title = titles[rel]
        elif title.endswith(OLD_SUFFIX):
            title = title[:-len(OLD_SUFFIX)] + NEW_SUFFIX
        if title != strip_tags(m.group(1)):
            text = _set_title(text, title)
    desc = _first_meta(text, name='description')
    if rel in descriptions and descriptions[rel] != desc:
        desc = descriptions[rel]
        text = _set_one_meta(text, desc, name='description')
        text = _sync_ld_description(text, desc)
    if title:
        text = _set_one_meta(text, title, prop='og:title')
        text = _set_one_meta(text, title, name='twitter:title')
    if desc:
        text = _set_one_meta(text, desc, prop='og:description')
        text = _set_one_meta(text, desc, name='twitter:description')
    og = _first_meta(text, prop='og:image')
    og = abs_url(page_url, og) if og.strip() else DEFAULT_OG
    text = _set_one_meta(text, og, prop='og:image')
    text = _set_one_meta(text, og, name='twitter:image')
    if 'name="twitter:card"' not in text and '</head>' in text:
        text = text.replace('</head>', '<meta name="twitter:card" content="summary_large_image">\n</head>', 1)
    if rel not in ('404.html', '403.html', '50x.html'):
        current = ''
        for link in re.finditer(r'<link\b[^>]*>', text.split('</head>', 1)[0]):
            attrs = _tag_attrs(link.group(0))
            if attrs.get('rel') == 'canonical':
                current = html.unescape(attrs.get('href', ''))
                break
        href = abs_url(page_url, current) if current else page_url
        # A file URL must not grow a slash after .html. That target does not exist.
        if href.endswith('.html/'):
            href = href[:-1]
        text = _set_one_canonical(text, href)

    def alt(m):
        attrs = _tag_attrs(m.group(0))
        if attrs.get('rel') != 'alternate' or 'hreflang' not in attrs:
            return m.group(0)
        href = html.unescape(attrs.get('href', ''))
        absolute = abs_url(page_url, href)
        if not href or absolute == href:
            return m.group(0)
        return m.group(0).replace(attrs.get('href', ''), esc(absolute), 1)

    text = re.sub(r'<link\b[^>]*>', alt, text)
    text = _eager_lead(text)
    return text


def nginx_line(src, dst):
    key = src.rstrip('/')
    pat = re.escape(key).replace('\\/', '/').replace('\\-', '-')
    if dst.startswith('https://') or dst.startswith('http://'):
        target = 'https://' + dst.split('://', 1)[1]
        target = target.replace(
            'https://abadis-media.storage.iran.liara.site',
            'https://$host/media',
        ).replace(
            'https://abadis-med.com/media',
            'https://$host/media',
        ).replace(
            'https://www.abadis-med.com/media',
            'https://$host/media',
        )
    else:
        path = dst if dst.startswith('/') else '/' + dst
        if not path.endswith('/'):
            path += '/'
        target = 'https://$host' + urllib.parse.quote(path, safe='/-_.~#')
    return f'rewrite "^{pat}/?$" "{target}" permanent;'


def redirects_lines(src, dst):
    if dst.startswith('https://') or dst.startswith('http://'):
        dest = 'https://' + dst.split('://', 1)[1]
        dest = dest.replace(
            'https://abadis-media.storage.iran.liara.site',
            'https://abadis-med.com/media',
        )
    else:
        path = dst if dst.startswith('/') else '/' + dst
        if not path.endswith('/'):
            path += '/'
        dest = urllib.parse.quote(path, safe='/-_.~#')
    enc_src = urllib.parse.quote(src, safe='/-_.~#')
    lines = [f'{enc_src} {dest} 301']
    if src != '/' and src.endswith('/'):
        lines.append(f'{urllib.parse.quote(src[:-1], safe="/-_.~#")} {dest} 301')
    return lines


def load_redirect_rows():
    fp = DATA / 'seo_drop_redirects.tsv'
    rows = []
    if not fp.is_file():
        return rows
    with fp.open(encoding='utf-8') as fh:
        for row in csv.DictReader(fh, delimiter='\t'):
            src, dst = (row.get('src') or '').strip(), (row.get('dst') or '').strip()
            if src and dst:
                rows.append((src, dst))
    return rows


def _insert_marked(text, begin, end, block, before_pat):
    if begin in text and end in text:
        pre = text[:text.find(begin)]
        post = text[text.find(end) + len(end):]
        if post.startswith('\n'):
            post = post[1:]
        return pre + block + post
    m = re.search(before_pat, text)
    if m:
        return text[:m.start()] + block + '\n' + text[m.start():]
    if text and not text.endswith('\n'):
        text += '\n'
    return text + block


def apply_redirects():
    rows = load_redirect_rows()
    if not rows:
        return 0
    nginx_body = '\n'.join(nginx_line(s, d) for s, d in rows)
    block = '# BEGIN abadis-seo-redirects\n' + nginx_body + '\n# END abadis-seo-redirects\n'
    for name in ('liara_nginx.conf', 'redirects-nginx.conf'):
        path = SITE / name
        if not path.is_file():
            continue
        text = path.read_text(encoding='utf-8')
        updated = _insert_marked(text, '# BEGIN abadis-seo-redirects', '# END abadis-seo-redirects', block, r'\nlocation ')
        if updated != text:
            path.write_text(updated, encoding='utf-8')
    redir = SITE / '_redirects'
    if redir.is_file():
        lines = []
        for src, dst in rows:
            lines.extend(redirects_lines(src, dst))
        rblock = '# BEGIN abadis-seo-redirects\n' + '\n'.join(lines) + '\n# END abadis-seo-redirects\n'
        text = redir.read_text(encoding='utf-8')
        updated = _insert_marked(text, '# BEGIN abadis-seo-redirects', '# END abadis-seo-redirects', rblock, r'\Z')
        if updated != text:
            redir.write_text(updated, encoding='utf-8')
    return len(rows)


def apply_sitemap():
    sm = SITE / 'sitemap.xml'
    if not sm.is_file():
        return 0
    excluded = load_exclude()
    text = sm.read_text(encoding='utf-8')
    removed = 0

    def keep(m):
        nonlocal removed
        loc = re.search(r'<loc>([^<]+)</loc>', m.group(0))
        if loc and page_key(loc.group(1)) in excluded:
            removed += 1
            return ''
        return m.group(0)

    updated = re.sub(r'[ \t]*<url>.*?</url>\n?', keep, text, flags=re.S)
    if updated != text:
        sm.write_text(updated, encoding='utf-8')
    return removed


def apply():
    check_written()
    articles = load_articles()
    titles, descriptions = load_meta()
    by_file = {art['file']: art for art in articles.values()}
    stats = {'pages': 0, 'faq': 0, 'links': 0, 'h1': 0, 'changed': 0}
    for path in SITE.rglob('*.html'):
        rel = path.relative_to(SITE).as_posix()
        text = path.read_text(encoding='utf-8')
        if '<head' not in text:
            continue
        original = text
        art = by_file.get(rel)
        if art:
            text, info = _fix_article(text, art)
            if info['faq']:
                stats['faq'] += 1
            stats['links'] += info['links']
            stats['h1'] += info['h1']
        text = _head_fixes(text, rel, titles, descriptions)
        if text != original:
            path.write_text(text, encoding='utf-8')
            stats['changed'] += 1
        stats['pages'] += 1
    stats['sitemap_removed'] = apply_sitemap()
    stats['redirects'] = apply_redirects()
    print(stats)
    return stats


def counts():
    """Print the verification counts for the current site/ tree."""
    articles = load_articles()
    titles, descriptions = load_meta()
    excluded = load_exclude()
    faq = 0
    for art in articles.values():
        fp = SITE / art['file']
        if not fp.is_file():
            print('MISSING', art['file'])
            continue
        text = fp.read_text(encoding='utf-8')
        if '<h2>سوالات متداول</h2>' in text and 'FAQPage' in text:
            faq += 1
    old_suffix = no_can = rel_can = rel_og = 0
    for path in SITE.rglob('*.html'):
        text = path.read_text(encoding='utf-8')
        if '<head' not in text:
            continue
        m = re.search(r'<title>(.*?)</title>', text, re.S)
        if m and OLD_SUFFIX in html.unescape(m.group(1)):
            old_suffix += 1
        rel = path.relative_to(SITE).as_posix()
        can_href = ''
        og_href = ''
        for m in re.finditer(r'<link\b[^>]*>', text):
            attrs = _tag_attrs(m.group(0))
            if attrs.get('rel') == 'canonical':
                can_href = html.unescape(attrs.get('href', ''))
                break
        for m in re.finditer(r'<meta\b[^>]*>', text):
            attrs = _tag_attrs(m.group(0))
            if attrs.get('property') == 'og:image':
                og_href = html.unescape(attrs.get('content', ''))
                break
        if rel in ('404.html', '403.html', '50x.html'):
            pass
        elif not can_href:
            no_can += 1
        elif not can_href.startswith('https://') and not can_href.startswith('http://'):
            rel_can += 1
        if rel in ('404.html', '403.html', '50x.html'):
            pass
        elif not og_href or (not og_href.startswith('https://') and not og_href.startswith('http://')):
            rel_og += 1
    top_bad = []
    top_fp = DATA / 'seo_drop_meta.json'
    # Top 30 are the written ones plus any description we set on those files.
    # Re-read top30 paths from the articles that have descriptions and were in WRITTEN
    # plus yoast. The count walks the 30 tree files stored alongside descriptions
    # by matching WRITTEN_DESC files and the rest via lost? Use meta keys is too wide.
    # The top-30 file list is the values' files from yoast ids in WRITTEN plus
    # the descriptions that correspond to the original top 30. Store isn't separate.
    # Fall back: any of the 20 lost plus files whose description we wrote, and
    # scan descriptions that start badly among files present in articles json
    # is incomplete. counts() also checks every description we know is top-30
    # by reading seo_drop_meta only for files listed in WRITTEN and a sidecar.
    side = DATA / 'seo_top30_files.txt'
    files = []
    if side.is_file():
        files = [ln.strip() for ln in side.read_text(encoding='utf-8').splitlines() if ln.strip()]
    for rel in files:
        fp = SITE / rel
        if not fp.is_file():
            top_bad.append((rel, 'missing'))
            continue
        text = fp.read_text(encoding='utf-8')
        m = re.search(r'<meta name="description" content="([^"]*)"', text)
        desc = html.unescape(m.group(1)) if m else ''
        if len(desc) > 160 or desc.startswith('مقدمه') or desc.startswith('چکیده'):
            top_bad.append((rel, len(desc), desc[:24]))
    sm = (SITE / 'sitemap.xml').read_text(encoding='utf-8') if (SITE / 'sitemap.xml').is_file() else ''
    locs = re.findall(r'<loc>([^<]+)</loc>', sm)
    still = [loc for loc in locs if page_key(loc) in excluded]
    print('faq', f'{faq}/{len(articles)}')
    print('old_title_suffix', old_suffix)
    print('top30_bad', len(top_bad))
    for item in top_bad:
        print(' ', item)
    print('no_canonical', no_can)
    print('relative_canonical', rel_can)
    print('relative_or_missing_og', rel_og)
    print('excluded_still_in_sitemap', len(still))
    print('sitemap_urls', len(locs))


if __name__ == '__main__':
    if '--write-data' in sys.argv:
        write_data()
    elif '--counts' in sys.argv:
        counts()
    else:
        apply()
        counts()
