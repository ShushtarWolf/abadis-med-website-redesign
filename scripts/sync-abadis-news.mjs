#!/usr/bin/env node
/**
 * Delta-sync news and academy articles from abadis-med.com into this repo.
 *
 * Alireza's team keeps publishing on the live WordPress site. This command
 * compares that site with the redesign archive and, at cutover, pulls only
 * what is new or modified. It does not freeze publishing.
 *
 *   node scripts/sync-abadis-news.mjs --help
 *   node scripts/sync-abadis-news.mjs --check
 *   node scripts/sync-abadis-news.mjs --dry-run
 *   node scripts/sync-abadis-news.mjs --sync
 *   node scripts/sync-abadis-news.mjs --self-test
 *
 * --check and --dry-run never write. --sync is idempotent: a second run with
 * no newer live edits leaves the tree unchanged.
 */
import { appendFileSync } from 'node:fs';
import { mkdir, open, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractImageUrls, publishUrls, rewriteText } from './publish-post-media.mjs';
import { republishPost, scrubNewsDelta, unpublishPost } from './unpublish-posts.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
let ROOT = process.env.ABADIS_SYNC_ROOT
  ? path.resolve(process.env.ABADIS_SYNC_ROOT)
  : path.resolve(HERE, '..');
/** Farsi archive posts whose generator HTML is approved and must not be replaced by WordPress. */
const PROTECTED_FA_ARCHIVE_IDS = new Set(['18793', '19696']);
const UA = 'AbadisNewsSync/1.0 (+redesign cutover; info@abadis-med.com)';
const FIELDS = 'id,date,date_gmt,modified,modified_gmt,slug,link,title,excerpt,content,featured_media,categories,status';

function envUrl(name, fallback) {
  const v = (process.env[name] || '').trim();
  return (v || fallback).replace(/\/$/, '');
}

/**
 * Locales a --sync run may change. --check and --dry-run still see every language.
 * EN and AR are opt-in: set their REST override, or list them in ABADIS_SYNC_LANGS.
 * The default list is fa, so a FA-only CMS cannot unpublish English or Arabic.
 */
export function selectedLocales(catalog, mode) {
  if (mode !== 'sync') return catalog;
  const raw = process.env.ABADIS_SYNC_LANGS === undefined ? 'fa' : process.env.ABADIS_SYNC_LANGS;
  const listed = new Set(raw.split(',').map((s) => s.trim()).filter(Boolean));
  const overridden = new Set();
  if ((process.env.ABADIS_WP_REST || '').trim()) overridden.add('fa');
  if ((process.env.ABADIS_WP_REST_EN || '').trim()) overridden.add('en');
  if ((process.env.ABADIS_WP_REST_AR || '').trim()) overridden.add('ar');
  return catalog.filter((l) => listed.has(l.id) || overridden.has(l.id));
}

/** REST, sitemap and feed bases. Defaults stay on the live site so --check still works. */
export function localeCatalog() {
  return [
    {
      id: 'fa',
      rest: envUrl('ABADIS_WP_REST', 'http://abadis-med.com/wp-json/wp/v2'),
      sitemap: envUrl('ABADIS_WP_SITEMAP', 'http://abadis-med.com/post-sitemap.xml'),
      feed: envUrl('ABADIS_WP_FEED', 'http://abadis-med.com/feed/'),
      manifest: 'tools/redesign/data/posts.json',
      shape: 'archive',
      html: [['site/news', 'news'], ['site/articles', 'articles']],
      disk: 'site',
    },
    {
      id: 'en',
      rest: envUrl('ABADIS_WP_REST_EN', 'http://abadis-med.com/en/wp-json/wp/v2'),
      sitemap: envUrl('ABADIS_WP_SITEMAP_EN', 'http://abadis-med.com/en/post-sitemap.xml'),
      feed: envUrl('ABADIS_WP_FEED_EN', 'http://abadis-med.com/en/feed/'),
      manifest: 'tools/redesign/data/en_posts.json',
      shape: 'wp',
      disk: 'site/en',
    },
    {
      id: 'ar',
      rest: envUrl('ABADIS_WP_REST_AR', 'http://abadis-med.com/arabic/wp-json/wp/v2'),
      sitemap: envUrl('ABADIS_WP_SITEMAP_AR', 'http://abadis-med.com/arabic/post-sitemap.xml'),
      feed: envUrl('ABADIS_WP_FEED_AR', 'http://abadis-med.com/arabic/feed/'),
      manifest: 'tools/redesign/data/ar_posts.json',
      shape: 'wp',
      disk: 'site/arabic',
    },
  ];
}

const FA_CAT = {
  22: 'news', 6: 'articles', 74: 'skip', 20: 'articles', 21: 'articles',
  69: 'articles', 76: 'articles', 1: 'uncategorized',
};
const SLUG_KIND = {
  newss: 'news', news: 'news', 'اخبار': 'news',
  blog: 'articles', articles: 'articles', 'مقالات': 'articles',
  accessories: 'articles', products: 'articles', install: 'articles', device: 'articles',
  ads: 'skip', uncategorized: 'uncategorized',
};
const NEWS_RE = /نمایشگاه|کنگره|مصاحبه|گفت\s*و\s*گو|گفت‌وگو|حضور|رونمایی|برندگان|قرعه|روز پرستار|روز جهانی|روز ملی|گرامی|تبریک|تسلیت|دعوت|مجمع|انتخابات|نشست|جلسه|جلسات|دیدار|بازدید|بیانیه|نظرسنجی|اخذ|دانش\s*بنیان شد|دانش‌بنیان شد|انتشار|منتشر|بازتاب|برگزار|وبینار|پروانه|حمایت|اهدا|ارسال|مذاکرات|نکوداشت|سال تحصیلی|هزار درخت|نجات زاگرس|پویش|کمپین|جشنواره|همایش|افتتاح|عضویت|تقدیر|لوح|صادر|رتبه|نوروز|یلدا|محرم|رمضان|آبادیس در|آبادیس به|آبادیس،|مدیرعامل|اطلاعیه|بازسازی|جنگ|استخدام|مسابقه|سفر|قرارداد|تفاهم|بازاریابی نسل|هوش تجار/;
const ART_RE = /چیست|بررسی|میزان|تبعیت|دستورالعمل|سیستم|پروتکل|الگوی|ارزیابی|ارزيابي|طراحی و اجرای/;

function help() {
  console.log(`sync-abadis-news — compare live abadis-med.com posts with this repo

Usage
  node scripts/sync-abadis-news.mjs --check [--locale fa|en|ar] [--json]
  node scripts/sync-abadis-news.mjs --dry-run
  node scripts/sync-abadis-news.mjs --sync
  node scripts/sync-abadis-news.mjs --help
  node scripts/sync-abadis-news.mjs --self-test

Keep publishing on abadis-med.com. At cutover, --sync writes only new and
modified news/academy posts into:
  content/<lang>/<news|articles>/<id>.md     Nuxt Content
  tools/redesign/data/posts.json              FA generator archive
  tools/redesign/data/en_posts.json
  tools/redesign/data/ar_posts.json
  tools/redesign/data/news-delta.json         last report
Then regenerate HTML with:  python3 tools/redesign/build.py posts home i18n archives

Env (all optional; defaults are the live abadis-med.com URLs)
  ABADIS_WP_REST / ABADIS_WP_SITEMAP / ABADIS_WP_FEED
  ABADIS_WP_REST_EN / ABADIS_WP_SITEMAP_EN / ABADIS_WP_FEED_EN
  ABADIS_WP_REST_AR / ABADIS_WP_SITEMAP_AR / ABADIS_WP_FEED_AR
  ABADIS_WP_USER + ABADIS_WP_APP_PASSWORD   Basic auth for REST only
  ABADIS_MEDIA_*                           bucket upload; see docs/news-cutover-delta-sync.md
  ABADIS_SYNC_LANGS                        comma list for --sync (default fa)
  ABADIS_SYNC_ACTION / ABADIS_SYNC_POST_ID / ABADIS_SYNC_LANG
                                           webhook unpublish of one post
--sync skips EN and AR unless ABADIS_WP_REST_EN / ABADIS_WP_REST_AR is set
or ABADIS_SYNC_LANGS lists them. --check still compares all three with the live site.

Exit 0 when the command finishes. Exit 1 on usage errors or a total fetch failure.
Exit 2 when new images need the media bucket and its secrets are missing (nothing written).
`);
}

function parseArgs(argv) {
  const o = { check: false, dry: false, sync: false, help: false, self: false, json: false, locale: '' };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') o.help = true;
    else if (a === '--check') o.check = true;
    else if (a === '--dry-run') o.dry = true;
    else if (a === '--sync') o.sync = true;
    else if (a === '--self-test') o.self = true;
    else if (a === '--json') o.json = true;
    else if (a === '--locale') o.locale = argv[++i] || '';
    else throw new Error('Unknown argument: ' + a);
  }
  if (!o.help && !o.self && !o.check && !o.dry && !o.sync) o.check = true;
  return o;
}

function stripTags(h) {
  return String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#8217;|&#8216;/g, "'")
    .replace(/&amp;/g, '&').replace(/&#8220;|&#8221;|&quot;/g, '"').replace(/&#8230;/g, '…')
    .replace(/\s+/g, ' ').trim();
}

function cleanHtml(html) {
  let h = String(html || '');
  h = h.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  h = h.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  h = h.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, '');
  h = h.replace(/<!--[\s\S]*?-->/g, '');
  h = h.replace(/\sstyle=(["'])[\s\S]*?\1/gi, '');
  return h.trim();
}

function stamp(p) {
  const raw = p.modified_gmt || p.modified || p.date_gmt || p.date || '';
  if (!raw) return 0;
  const iso = /[zZ]|[+-]\d\d:?\d\d$/.test(raw) ? raw : raw + 'Z';
  const t = Date.parse(iso);
  return Number.isFinite(t) ? t : 0;
}

function isoOf(p, keyGmt, key) {
  const raw = p[keyGmt] || p[key] || '';
  if (!raw) return '';
  if (/[zZ]|[+-]\d\d:?\d\d$/.test(raw)) return raw.replace(/Z$/, '+00:00');
  return raw + '+00:00';
}

function titleOf(p) {
  const t = p.title;
  return stripTags(typeof t === 'string' ? t : (t && t.rendered) || '');
}

function rendered(field) {
  if (!field) return '';
  return typeof field === 'string' ? field : (field.rendered || '');
}

function kindFrom(p, catMap, lang) {
  const ids = p.categories || [];
  const kinds = ids.map((id) => catMap[id] || (lang === 'fa' ? FA_CAT[id] : '')).filter(Boolean);
  if (kinds.includes('skip')) return 'skip';
  if (kinds.includes('news')) return 'news';
  if (kinds.includes('articles')) return 'articles';
  if (kinds.includes('uncategorized') || !kinds.length) {
    const t = titleOf(p);
    if (ART_RE.test(t)) return 'articles';
    if (NEWS_RE.test(t)) return 'news';
    return lang === 'en' ? 'articles' : 'news';
  }
  return kinds[0] === 'skip' ? 'skip' : 'news';
}

function authHeaders(url) {
  const user = (process.env.ABADIS_WP_USER || '').trim();
  const pass = process.env.ABADIS_WP_APP_PASSWORD || '';
  if (!user || !pass || !String(url).includes('/wp-json/')) return {};
  return { Authorization: 'Basic ' + Buffer.from(`${user}:${pass}`).toString('base64') };
}

async function getText(url, timeoutMs = 40000) {
  const res = await fetch(url, {
    headers: { 'User-Agent': UA, Accept: '*/*', ...authHeaders(url) },
    signal: AbortSignal.timeout(timeoutMs),
    redirect: 'follow',
  });
  if (!res.ok) {
    const err = new Error(res.status + ' ' + url);
    err.status = res.status;
    throw err;
  }
  const pages = res.headers.get('x-wp-totalpages') || res.headers.get('X-WP-TotalPages');
  return { text: await res.text(), pages: Number(pages || 0), headers: res.headers };
}

async function getJson(url, timeoutMs) {
  const { text, pages } = await getText(url, timeoutMs);
  return { json: JSON.parse(text), pages };
}

// One try, then 2s, 5s and 15s. A dead REST host must not jump straight to the sitemap.
const REST_TIMEOUT_MS = 20000;
const REST_RETRY_DELAYS_MS = [2000, 5000, 15000];

export function isRetryableRestError(err) {
  const status = Number(err && err.status);
  if (status >= 500 && status <= 599) return true;
  const msg = String((err && err.message) || '');
  if (/^5\d\d\b/.test(msg)) return true;
  if (/^4\d\d\b/.test(msg)) return false;
  const name = String((err && err.name) || '');
  if (name === 'AbortError' || name === 'TimeoutError') return true;
  return /fetch failed|network|ECONNRESET|ECONNREFUSED|ETIMEDOUT|ENOTFOUND|EAI_AGAIN|socket|und_err|timed out|aborted/i.test(msg);
}

export function publicRestError(err) {
  return String((err && err.message) || err)
    .replace(/Basic\s+[A-Za-z0-9+/=]+/gi, 'Basic [redacted]')
    .replace(/(https?:\/\/)[^/\s:@]+:[^/\s@]+@/gi, '$1[redacted]@')
    .replace(/Authorization:\s*\S+/gi, 'Authorization: [redacted]');
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function withRestRetry(fn, opts = {}) {
  const delays = opts.delays || REST_RETRY_DELAYS_MS;
  const wait = opts.sleep || sleep;
  const log = opts.log || ((line) => console.log(line));
  let last;
  const attempts = delays.length + 1;
  for (let i = 0; i < attempts; i += 1) {
    try {
      return await fn();
    } catch (err) {
      last = err;
      if (i >= delays.length || !isRetryableRestError(err)) throw err;
      const ms = delays[i];
      log(`REST retry ${i + 1}/${delays.length} in ${ms / 1000}s: ${publicRestError(err)}`);
      await wait(ms);
    }
  }
  throw last;
}

function restGetJson(url) {
  return withRestRetry(() => getJson(url, REST_TIMEOUT_MS));
}

async function fetchCategories(rest) {
  const map = {};
  try {
    const { json } = await restGetJson(rest + '/categories?per_page=100&_fields=id,slug,name');
    for (const c of json) {
      const slug = decodeURIComponent(c.slug || '');
      map[c.id] = SLUG_KIND[slug] || SLUG_KIND[c.slug] || '';
    }
  } catch { /* hardcoded FA ids still apply */ }
  return map;
}

async function fetchRest(locale) {
  const catMap = await fetchCategories(locale.rest);
  const posts = [];
  let page = 1;
  let pages = 1;
  while (page <= pages) {
    const url = `${locale.rest}/posts?per_page=100&page=${page}&status=publish&_fields=${FIELDS}`;
    const { json, pages: total } = await restGetJson(url);
    if (total) pages = total;
    if (!json.length) break;
    posts.push(...json);
    page += 1;
    if (!total && json.length === 100) {
      return { posts, source: 'rest', catMap, complete: false, warnings: ['REST did not report X-WP-TotalPages; refusing to prune'] };
    }
  }
  return { posts, source: 'rest', catMap, complete: true };
}

function parseSitemap(xml) {
  const posts = [];
  const re = /<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g;
  let m;
  while ((m = re.exec(xml))) {
    posts.push({ id: '', link: m[1].trim(), modified: m[2] || '', title: { rendered: '' }, categories: [], status: 'publish', _partial: true });
  }
  return posts;
}

function parseFeed(xml) {
  const posts = [];
  const re = /<item>([\s\S]*?)<\/item>/g;
  let m;
  while ((m = re.exec(xml))) {
    const block = m[1];
    const link = (block.match(/<link>([^<]+)<\/link>/) || [])[1] || '';
    const title = (block.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/) || [])[1] || '';
    const guid = (block.match(/<guid[^>]*>([^<]+)<\/guid>/) || [])[1] || '';
    const idm = guid.match(/[?&]p=(\d+)/) || link.match(/[?&]p=(\d+)/);
    const pub = (block.match(/<pubDate>([^<]+)<\/pubDate>/) || [])[1] || '';
    posts.push({
      id: idm ? Number(idm[1]) : '',
      link, modified: pub ? new Date(pub).toISOString() : '',
      title: { rendered: title }, categories: [], status: 'publish', _partial: true,
    });
  }
  return posts;
}

async function fetchLocale(locale) {
  try {
    return await fetchRest(locale);
  } catch (err) {
    const warnings = ['REST failed: ' + err.message];
    try {
      const { text } = await getText(locale.sitemap);
      return { posts: parseSitemap(text), source: 'sitemap', catMap: {}, warnings };
    } catch (e2) {
      warnings.push('sitemap failed: ' + e2.message);
    }
    try {
      const { text } = await getText(locale.feed);
      return { posts: parseFeed(text), source: 'feed', catMap: {}, warnings };
    } catch (e3) {
      warnings.push('feed failed: ' + e3.message);
      return { posts: [], source: 'none', catMap: {}, warnings, error: true };
    }
  }
}

async function readJson(rel, fallback) {
  try {
    return JSON.parse(await readFile(path.join(ROOT, rel), 'utf8'));
  } catch {
    return fallback;
  }
}

const RESERVED_SLUG = new Set(['assets', 'news', 'articles', 'products', 'en', 'arabic', 'about', 'contact', 'careers', 'faq', 'downloads', 'dealers', 'calculator', 'csr', 'sdgs', 'customers', 'experiences', 'install-guide', 'jobs', 'wp-content', 'search', 'author', 'category', 'tag', 'feed', 'page', 'fonts', 'css', 'js', 'img']);
const SKIP_DISK_DIR = new Set(['assets', 'en', 'arabic', 'products', 'wp-content', 'node_modules', 'css', 'js', 'img', 'fonts']);

export function normSlug(s) {
  let v = String(s || '').trim();
  try { v = decodeURIComponent(v); } catch { /* keep */ }
  return v.replace(/\u200c/g, '').replace(/^\/+|\/+$/g, '').toLowerCase();
}

export function slugFromItem(item) {
  if (!item) return '';
  if (item.slug) return normSlug(item.slug);
  const pathName = item.path || '';
  if (pathName) {
    const parts = String(pathName).split('/').filter(Boolean);
    if (parts[0] === 'en' || parts[0] === 'arabic') parts.shift();
    return normSlug(parts.join('/'));
  }
  return slugFromLink(item.link || item.url || '');
}

function slugFromLink(link) {
  try {
    const parts = decodeURIComponent(new URL(link).pathname).split('/').filter(Boolean);
    if (parts[0] === 'en' || parts[0] === 'arabic') parts.shift();
    return normSlug(parts.join('/'));
  } catch {
    return '';
  }
}

function slugOfRemote(p) {
  return slugFromItem(p) || slugFromLink(p.link || '');
}

async function htmlIds(locale) {
  const ids = new Map();
  for (const [dir, kind] of locale.html || []) {
    let names = [];
    try { names = await readdir(path.join(ROOT, dir)); } catch { continue; }
    for (const name of names) {
      if (/^\d+$/.test(name)) ids.set(name, kind);
    }
  }
  return ids;
}

async function readHead(abs, n = 1200) {
  let fh;
  try { fh = await open(abs, 'r'); } catch { return ''; }
  try {
    const buf = Buffer.alloc(n);
    const { bytesRead } = await fh.read(buf, 0, n, 0);
    return buf.toString('utf8', 0, bytesRead);
  } finally {
    await fh.close();
  }
}

/** Live slug directories after url_migrate (FA /<slug>/, EN /en/<slug>/, AR /arabic/<slug>/). */
export async function diskSlugs(locale, root = ROOT) {
  const set = new Set();
  const base = path.join(root, locale.disk || 'site');
  let names = [];
  try { names = await readdir(base, { withFileTypes: true }); } catch { return set; }
  for (const ent of names) {
    if (!ent.isDirectory() || SKIP_DISK_DIR.has(ent.name) || RESERVED_SLUG.has(ent.name)) continue;
    const index = path.join(base, ent.name, 'index.html');
    const head = await readHead(index);
    if (!head || head.includes('name="abadis-moved"')) continue;
    set.add(normSlug(ent.name));
  }
  return set;
}

function localIndex(items, shape) {
  const byId = new Map();
  const bySlug = new Map();
  for (const item of items || []) {
    const id = String(item.id ?? '');
    if (!id) continue;
    const modified = shape === 'archive' ? item.modified || item.date || '' : (item.modified_gmt || item.modified || item.date_gmt || item.date || '');
    const row = {
      id,
      modified,
      ms: stamp({ modified_gmt: modified, modified }),
      title: shape === 'archive' ? (item.title || '') : titleOf(item),
      link: item.link || item.url || '',
      slug: slugFromItem(item),
    };
    byId.set(id, row);
    if (row.slug) bySlug.set(row.slug, row);
  }
  return { byId, bySlug };
}

function diffLocale(locale, remote, local, html, disk = new Set()) {
  const fresh = [];
  const changed = [];
  const unchanged = [];
  const skipped = [];
  const partial = [];
  const byId = local.byId || local;
  const bySlug = local.bySlug || new Map();
  for (const p of remote.posts) {
    if ((p.status || 'publish') !== 'publish') continue;
    const kind = kindFrom(p, remote.catMap, locale.id);
    if (kind === 'skip') { skipped.push(String(p.id || '')); continue; }
    const id = String(p.id || '');
    const link = p.link || '';
    const slug = slugOfRemote(p);
    const row = {
      id, kind, link, slug, title: titleOf(p), modified: isoOf(p, 'modified_gmt', 'modified') || p.modified || '',
      partial: !!p._partial,
    };
    const slugHit = slug && (bySlug.get(slug) || disk.has(slug));
    if (!id) {
      const knownLink = [...byId.values()].some((x) => x.link && link && x.link.replace(/\/$/, '') === link.replace(/\/$/, ''));
      if (!knownLink && !slugHit) partial.push(row);
      continue;
    }
    const have = byId.get(id) || (slug && bySlug.get(slug));
    const onDisk = html.get(id) || (slug && disk.has(slug));
    if (!have && !onDisk) fresh.push(row);
    else if (have && stamp(p) - have.ms > 2000) changed.push(row);
    else unchanged.push(id);
  }
  return {
    locale: locale.id, source: remote.source, warnings: remote.warnings || [],
    complete: !!remote.complete,
    remote: remote.posts.length, local: byId.size, html: html.size, slugs: disk.size,
    liveIds: (remote.posts || []).filter((p) => (p.status || 'publish') === 'publish' && p.id).map((p) => String(p.id)),
    new: fresh, modified: changed, unchanged: unchanged.length, skippedAds: skipped.length,
    partial,
  };
}

function yaml(s) { return JSON.stringify(String(s ?? '')); }

function markdown(locale, post, kind, image) {
  const body = cleanHtml(rendered(post.content));
  return `---
id: ${yaml(post.id)}
lang: ${locale}
kind: ${kind}
title: ${yaml(titleOf(post))}
slug: ${yaml(decodeURIComponent(post.slug || ''))}
date: ${yaml(isoOf(post, 'date_gmt', 'date'))}
modified: ${yaml(isoOf(post, 'modified_gmt', 'modified'))}
link: ${yaml(post.link || '')}
excerpt: ${yaml(stripTags(rendered(post.excerpt)))}
image: ${yaml(image || '')}
source: abadis-med.com
---

${body}
`;
}

function archiveRecord(post, image) {
  let link = post.link || '';
  try { link = decodeURIComponent(link); } catch { /* keep */ }
  const pathName = (() => { try { return new URL(link).pathname; } catch { return ''; } })();
  return {
    url: link.replace(/^http:\/\//, 'https://'),
    path: pathName.endsWith('/') ? pathName : pathName + '/',
    id: String(post.id),
    snapshot: 'delta-' + new Date().toISOString().slice(0, 10).replace(/-/g, ''),
    title: titleOf(post),
    desc: stripTags(rendered(post.excerpt)),
    image: image || '',
    date: isoOf(post, 'date_gmt', 'date'),
    modified: isoOf(post, 'modified_gmt', 'modified'),
    author: '',
    mode: 'rest',
    blocks: [{ t: 'html', html: cleanHtml(rendered(post.content)) }],
  };
}

async function fetchOne(locale, id) {
  const { json } = await restGetJson(`${locale.rest}/posts/${id}?_fields=${FIELDS}`);
  return json;
}

async function mediaUrl(locale, id) {
  if (!id) return '';
  try {
    const { json } = await restGetJson(`${locale.rest}/media/${id}?_fields=source_url`);
    return json.source_url || '';
  } catch { return ''; }
}

function removalRequests(report, state) {
  const out = [];
  const action = (process.env.ABADIS_SYNC_ACTION || '').trim().toLowerCase();
  const rid = String(process.env.ABADIS_SYNC_POST_ID || '').trim();
  const rlang = (process.env.ABADIS_SYNC_LANG || '').trim();
  if (['unpublish', 'trash', 'delete'].includes(action) && rid && (!rlang || rlang === report.locale)) {
    out.push({ id: rid, reason: action });
  }
  if (report.source === 'rest' && report.complete && (report.liveIds || []).length) {
    const live = new Set(report.liveIds.map(String));
    const tracked = state.locales?.[report.locale] || {};
    for (const id of Object.keys(tracked)) {
      if (!live.has(String(id))) out.push({ id: String(id), reason: 'missing-from-rest' });
    }
  }
  const seen = new Set();
  return out.filter((r) => (seen.has(r.id) ? false : (seen.add(r.id), true)));
}

async function deleteIfPostPage(rel, title, slug) {
  const abs = path.join(ROOT, rel);
  const head = await readHead(abs, 12000);
  if (!head) return false;
  const posix = rel.replace(/\\/g, '/');
  const legacy = /\/(?:news|articles)\/\d+\/index\.html$/.test(posix);
  const stub = head.includes('name="abadis-moved"');
  if (legacy) {
    await rm(abs, { force: true });
    return true;
  }
  if (stub) return false;
  const needle = title && title.length >= 8 ? title.slice(0, 24) : '';
  if ((needle && head.includes(needle)) || (slug && head.includes(slug))) {
    await rm(abs, { force: true });
    return true;
  }
  return false;
}

async function removePublished(locale, manifest, id, state) {
  const idx = manifest.findIndex((item) => String(item.id) === String(id));
  const item = idx >= 0 ? manifest[idx] : null;
  const tracked = state.locales?.[locale.id]?.[String(id)] || {};
  const slug = (item && slugFromItem(item)) || normSlug(tracked.slug || '');
  const title = item ? (locale.shape === 'archive' ? (item.title || '') : titleOf(item)) : (tracked.title || '');
  if (idx >= 0) manifest.splice(idx, 1);
  for (const kind of ['news', 'articles']) {
    await rm(path.join(ROOT, 'content', locale.id, kind, `${id}.md`), { force: true });
  }
  const paths = [];
  if (slug && !RESERVED_SLUG.has(slug)) paths.push(slugPageRel(locale, slug));
  paths.push(`site/news/${id}/index.html`, `site/articles/${id}/index.html`);
  let removedFile = false;
  for (const rel of paths) {
    if (rel && await deleteIfPostPage(rel, title, slug)) removedFile = true;
  }
  if (state.locales?.[locale.id]) delete state.locales[locale.id][String(id)];
  if ((idx >= 0 || removedFile) && slug && !RESERVED_SLUG.has(slug)) {
    await unpublishPost(ROOT, {
      locale: locale.id,
      id,
      kind: tracked.kind === 'articles' ? 'articles' : 'news',
      slug,
      item,
    });
  }
  return idx >= 0 || removedFile;
}

function slugPageRel(locale, slug) {
  const s = String(slug || '').replace(/^\/+|\/+$/g, '');
  if (!s || s.includes('..') || s.includes('/') || RESERVED_SLUG.has(s)) return '';
  if (locale.id === 'en') return path.posix.join('site/en', s, 'index.html');
  if (locale.id === 'ar') return path.posix.join('site/arabic', s, 'index.html');
  return path.posix.join('site', s, 'index.html');
}

async function applySync(reports, locales) {
  const statePath = path.join(ROOT, 'tools/redesign/data/news-sync-state.json');
  const state = await readJson('tools/redesign/data/news-sync-state.json', { version: 1, locales: {} });
  const pending = [];
  const urls = [];
  for (const report of reports) {
    const locale = locales.find((l) => l.id === report.locale);
    const delta = [...report.new, ...report.modified].filter((r) => r.id && !r.partial);
    report.removed = [];
    if (!delta.length) continue;
    if (report.source !== 'rest') {
      report.syncSkipped = 'REST content is required to write posts; sitemap/feed only listed them.';
      continue;
    }
    for (const row of delta) {
      const post = await fetchOne(locale, row.id);
      const image = await mediaUrl(locale, post.featured_media);
      const kind = row.kind === 'articles' ? 'articles' : 'news';
      if (image) urls.push(image);
      urls.push(...extractImageUrls(rendered(post.content)));
      pending.push({ locale, report, row, post, image, kind });
    }
  }
  let mediaItems = {};
  if (urls.length) {
    const media = await publishUrls(urls);
    if (media.missing.length) {
      console.error('media upload needs these secrets (no values are printed): ' + media.missing.join(', '));
      console.error('No manifests were written.');
      return { wrote: 0, blocked: true };
    }
    mediaItems = media.map.items || {};
    for (const job of pending) {
      job.image = job.image ? rewriteText(job.image, mediaItems) : '';
      if (job.post.content && job.post.content.rendered) {
        job.post.content = { ...job.post.content, rendered: rewriteText(job.post.content.rendered, mediaItems) };
      }
    }
  }
  let wrote = 0;
  const featPath = path.join(ROOT, 'tools/redesign/data/i18n_featured_urls.json');
  let feat = null;
  let featDirty = false;
  try { feat = JSON.parse(await readFile(featPath, 'utf8')); } catch { feat = null; }
  const manifests = new Map();
  async function manifestOf(locale) {
    if (!manifests.has(locale.id)) {
      const items = await readJson(locale.manifest, []);
      manifests.set(locale.id, { items, dirty: false });
    }
    return manifests.get(locale.id);
  }
  for (const job of pending) {
    const { locale, row, post, kind } = job;
    const image = job.image || '';
    const held = await manifestOf(locale);
    const manifest = held.items;
    const byId = new Map(manifest.map((item, i) => [String(item.id), i]));
    if (locale.id === 'fa' && locale.shape === 'archive' && PROTECTED_FA_ARCHIVE_IDS.has(String(post.id)) && byId.has(String(post.id))) {
      console.log(`protected FA post #${post.id} needs a manual review; approved record left unchanged`);
      continue;
    }
    const rel = path.join('content', locale.id, kind, `${post.id}.md`);
    const abs = path.join(ROOT, rel);
    const md = markdown(locale.id, post, kind, image);
    let prev = '';
    try { prev = await readFile(abs, 'utf8'); } catch { /* new */ }
    if (prev !== md) {
      await mkdir(path.dirname(abs), { recursive: true });
      await writeFile(abs, md);
      wrote += 1;
      row.file = rel;
    }
    if (locale.shape === 'archive') {
      const rec = archiveRecord(post, image);
      if (byId.has(String(post.id))) manifest[byId.get(String(post.id))] = { ...manifest[byId.get(String(post.id))], ...rec };
      else manifest.push(rec);
    } else {
      const prevItem = byId.has(String(post.id)) ? manifest[byId.get(String(post.id))] : {};
      const next = { ...prevItem, ...post };
      if (prevItem.content || post.content) {
        next.content = { ...(prevItem.content || {}), ...(post.content || {}) };
      }
      if (byId.has(String(post.id))) manifest[byId.get(String(post.id))] = next;
      else manifest.push(next);
      const mediaBase = (process.env.ABADIS_MEDIA_PUBLIC_BASE || '').trim().replace(/\/$/, '');
      if (image && mediaBase && image.startsWith(mediaBase + '/')) {
        if (!feat) feat = {};
        const key = `${locale.id}:${post.id}`;
        if (feat[key] !== image) {
          feat[key] = image;
          featDirty = true;
        }
      }
    }
    held.dirty = true;
    await republishPost(ROOT, locale.id, String(post.id));
    state.locales[locale.id] = state.locales[locale.id] || {};
    state.locales[locale.id][String(post.id)] = { modified: row.modified, kind, slug: row.slug || post.slug || '' };
  }
  for (const report of reports) {
    const locale = locales.find((l) => l.id === report.locale);
    const held = await manifestOf(locale);
    for (const rem of removalRequests(report, state)) {
      if (feat && `${locale.id}:${rem.id}` in feat) {
        delete feat[`${locale.id}:${rem.id}`];
        featDirty = true;
      }
      if (await removePublished(locale, held.items, rem.id, state)) {
        report.removed.push(rem);
        held.dirty = true;
        wrote += 1;
      }
    }
  }
  for (const [id, held] of manifests) {
    if (!held.dirty) continue;
    const locale = locales.find((l) => l.id === id);
    const manAbs = path.join(ROOT, locale.manifest);
    const next = JSON.stringify(held.items, null, 2) + '\n';
    let old = '';
    try { old = await readFile(manAbs, 'utf8'); } catch { /* new */ }
    if (old !== next) {
      await mkdir(path.dirname(manAbs), { recursive: true });
      await writeFile(manAbs, next);
      wrote += 1;
    }
  }
  if (featDirty && feat) {
    await mkdir(path.dirname(featPath), { recursive: true });
    await writeFile(featPath, JSON.stringify(feat, null, 2) + '\n');
    wrote += 1;
  }
  if (wrote) {
    await mkdir(path.dirname(statePath), { recursive: true });
    await writeFile(statePath, JSON.stringify(state, null, 2) + '\n');
    const summary = reports.map((r) => ({
      locale: r.locale, source: r.source, new: r.new, modified: r.modified, removed: r.removed, partial: r.partial,
    }));
    await writeFile(path.join(ROOT, 'tools/redesign/data/news-delta.json'), JSON.stringify({ at: new Date().toISOString(), summary }, null, 2) + '\n');
  }
  if (await scrubNewsDelta(ROOT)) wrote += 1;
  return { wrote, blocked: false };
}

function printReport(reports, asJson) {
  if (asJson) {
    console.log(JSON.stringify(reports, null, 2));
    return;
  }
  for (const r of reports) {
    console.log(`${r.locale}: source=${r.source} remote=${r.remote} manifest=${r.local} html=${r.html} unchanged=${r.unchanged} ads_skipped=${r.skippedAds}`);
    if (r.warnings && r.warnings.length) console.log('  warnings: ' + r.warnings.join(' | '));
    for (const row of r.new) console.log(`  NEW ${row.kind} #${row.id || row.link} ${row.title}`);
    for (const row of r.modified) console.log(`  MODIFIED ${row.kind} #${row.id} ${row.title}`);
    for (const row of r.partial) console.log(`  UNMATCHED (no id, from ${r.source}) ${row.link}`);
    if (!r.new.length && !r.modified.length) console.log('  no new or modified posts');
  }
}

export async function run(argv = process.argv.slice(2)) {
  const args = parseArgs(argv);
  if (args.help) { help(); return 0; }
  if (args.self) return selfTest();
  const locales = selectedLocales(localeCatalog(), args.sync ? 'sync' : 'check').filter((l) => !args.locale || l.id === args.locale);
  if (!locales.length) {
    if (args.sync && args.locale) {
      console.log(`sync: skipped ${args.locale}. Set its REST override or include it in ABADIS_SYNC_LANGS.`);
      return 0;
    }
    throw new Error('Unknown --locale');
  }
  const reports = [];
  let failed = 0;
  for (const locale of locales) {
    const remote = await fetchLocale(locale);
    if (remote.error) failed += 1;
    const manifest = await readJson(locale.manifest, []);
    const local = localIndex(manifest, locale.shape);
    const html = await htmlIds(locale);
    const disk = await diskSlugs(locale);
    reports.push(diffLocale(locale, remote, local, html, disk));
  }
  if (failed === locales.length) {
    printReport(reports, args.json);
    return 1;
  }
  printReport(reports, args.json);
  if (args.sync) {
    const result = await applySync(reports, locales);
    if (result.blocked) return 2;
    const n = result.wrote;
    console.log(n ? `sync wrote ${n} file(s). Regenerate with: python3 tools/redesign/build.py posts home i18n archives` : 'sync: already up to date');
    console.log(`SYNC_RESULT writes=${n}`);
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `changed=${n ? '1' : '0'}\n`);
  } else if (args.dry) {
    const n = reports.reduce((s, r) => s + r.new.length + r.modified.length, 0);
    console.log(`dry-run: ${n} post(s) would be written under content/ and the manifests. No files changed.`);
  }
  return 0;
}

async function selfTest() {
  const { mkdtemp, rm } = await import('node:fs/promises');
  const os = await import('node:os');
  const dir = await mkdtemp(path.join(os.tmpdir(), 'abadis-sync-'));
  const fixture = {
    posts: [
      { id: 1, modified_gmt: '2026-01-01T00:00:00', date_gmt: '2026-01-01T00:00:00', slug: 'old', link: 'http://abadis-med.com/old/', status: 'publish', categories: [22], title: { rendered: 'Old' }, excerpt: { rendered: 'e' }, content: { rendered: '<p>old</p>' }, featured_media: 0 },
      { id: 2, modified_gmt: '2026-10-01T00:00:00', date_gmt: '2026-10-01T00:00:00', slug: 'new', link: 'http://abadis-med.com/new/', status: 'publish', categories: [6], title: { rendered: 'New article' }, excerpt: { rendered: 'e' }, content: { rendered: '<p>new</p>' }, featured_media: 0 },
    ],
  };
  const local = [{ id: '1', modified: '2020-01-01T00:00:00+00:00', title: 'Old', url: 'http://abadis-med.com/old/', date: '2020-01-01T00:00:00+00:00', blocks: [{ t: 'html', html: '<p>old</p>' }] }];
  const catMap = { 22: 'news', 6: 'articles' };
  const locale = { id: 'fa', shape: 'archive', manifest: 'posts.json', html: [] };
  const report = diffLocale(locale, { posts: fixture.posts, source: 'rest', catMap }, localIndex(local, 'archive'), new Map([['1', 'news']]));
  if (report.new.length !== 1 || report.new[0].id !== '2') throw new Error('self-test: expected post 2 to be new');
  if (report.modified.length !== 1 || report.modified[0].id !== '1') throw new Error('self-test: expected post 1 to be modified');
  const again = diffLocale(locale, { posts: [fixture.posts[0]], source: 'rest', catMap }, localIndex([{ ...local[0], modified: '2026-01-01T00:00:00+00:00' }], 'archive'), new Map([['1', 'news']]));
  if (again.modified.length || again.new.length) throw new Error('self-test: identical modified stamp must be unchanged');
  const onDisk = diffLocale(locale, { posts: fixture.posts, source: 'rest', catMap, complete: true }, localIndex([], 'archive'), new Map(), new Set(['new']));
  if (onDisk.new.some((r) => r.id === '2')) throw new Error('self-test: slug already on disk must not be new');
  if (onDisk.new.length !== 1 || onDisk.new[0].id !== '1') throw new Error('self-test: only the off-disk post is new');
  const savedRest = process.env.ABADIS_WP_REST;
  const savedEn = process.env.ABADIS_WP_REST_EN;
  const savedAr = process.env.ABADIS_WP_REST_AR;
  process.env.ABADIS_WP_REST = 'http://cms.example/wp-json/wp/v2';
  process.env.ABADIS_WP_REST_EN = 'http://cms.example/en/wp-json/wp/v2/';
  process.env.ABADIS_WP_REST_AR = 'http://cms.example/arabic/wp-json/wp/v2';
  const cat = localeCatalog();
  if (cat[0].rest !== 'http://cms.example/wp-json/wp/v2') throw new Error('self-test: FA REST env');
  if (cat[1].rest !== 'http://cms.example/en/wp-json/wp/v2') throw new Error('self-test: EN REST env');
  if (cat[2].rest !== 'http://cms.example/arabic/wp-json/wp/v2') throw new Error('self-test: AR REST env');
  if (cat[0].sitemap !== 'http://abadis-med.com/post-sitemap.xml') throw new Error('self-test: sitemap default');
  if (savedRest === undefined) delete process.env.ABADIS_WP_REST; else process.env.ABADIS_WP_REST = savedRest;
  if (savedEn === undefined) delete process.env.ABADIS_WP_REST_EN; else process.env.ABADIS_WP_REST_EN = savedEn;
  if (savedAr === undefined) delete process.env.ABADIS_WP_REST_AR; else process.env.ABADIS_WP_REST_AR = savedAr;
  const savedLangs = process.env.ABADIS_SYNC_LANGS;
  const savedRest2 = process.env.ABADIS_WP_REST;
  const savedEn2 = process.env.ABADIS_WP_REST_EN;
  const savedAr2 = process.env.ABADIS_WP_REST_AR;
  delete process.env.ABADIS_SYNC_LANGS;
  process.env.ABADIS_WP_REST = 'http://cms.example/wp-json/wp/v2';
  delete process.env.ABADIS_WP_REST_EN;
  delete process.env.ABADIS_WP_REST_AR;
  const onlyFa = selectedLocales(localeCatalog(), 'sync').map((l) => l.id);
  if (onlyFa.join(',') !== 'fa') throw new Error('self-test: FA-only sync must not include EN/AR, got ' + onlyFa.join(','));
  if (selectedLocales(localeCatalog(), 'check').length !== 3) throw new Error('self-test: --check still covers three languages');
  process.env.ABADIS_WP_REST_EN = 'http://cms.example/en/wp-json/wp/v2';
  const withEn = selectedLocales(localeCatalog(), 'sync').map((l) => l.id);
  if (!withEn.includes('en') || withEn.includes('ar')) throw new Error('self-test: EN override should opt in only EN');
  delete process.env.ABADIS_WP_REST_EN;
  process.env.ABADIS_SYNC_LANGS = 'fa,ar';
  const withAr = selectedLocales(localeCatalog(), 'sync').map((l) => l.id);
  if (!withAr.includes('ar') || withAr.includes('en')) throw new Error('self-test: ABADIS_SYNC_LANGS should opt in AR');
  if (savedLangs === undefined) delete process.env.ABADIS_SYNC_LANGS; else process.env.ABADIS_SYNC_LANGS = savedLangs;
  if (savedRest2 === undefined) delete process.env.ABADIS_WP_REST; else process.env.ABADIS_WP_REST = savedRest2;
  if (savedEn2 === undefined) delete process.env.ABADIS_WP_REST_EN; else process.env.ABADIS_WP_REST_EN = savedEn2;
  if (savedAr2 === undefined) delete process.env.ABADIS_WP_REST_AR; else process.env.ABADIS_WP_REST_AR = savedAr2;
  const retryLog = [];
  let attempts = 0;
  const recovered = await withRestRetry(() => {
    attempts += 1;
    if (attempts < 3) {
      const err = new TypeError('fetch failed');
      err.message = 'fetch failed Authorization: Basic c2VjcmV0 http://user:pass@cms.example/wp-json';
      throw err;
    }
    return 'ok';
  }, { delays: [0, 0, 0], sleep: async () => {}, log: (line) => retryLog.push(line) });
  if (recovered !== 'ok' || attempts !== 3) throw new Error('self-test: REST retry did not recover, attempts=' + attempts);
  if (retryLog.length !== 2 || !retryLog[0].startsWith('REST retry 1/3 in 0s:')) throw new Error('self-test: retry was not logged');
  if (/c2VjcmV0|user:pass/.test(retryLog.join('\n'))) throw new Error('self-test: retry log leaked credentials');
  let clientErrors = 0;
  try {
    await withRestRetry(() => {
      clientErrors += 1;
      throw new Error('404 http://cms.example/wp-json/wp/v2/posts');
    }, { delays: [0, 0, 0], sleep: async () => {}, log: () => {} });
    throw new Error('self-test: 404 should throw');
  } catch (err) {
    if (clientErrors !== 1) throw new Error('self-test: 404 must not retry');
    if (!String(err.message).startsWith('404')) throw err;
  }
  let serverErrors = 0;
  const after500 = await withRestRetry(() => {
    serverErrors += 1;
    if (serverErrors === 1) throw new Error('503 http://cms.example/wp-json/wp/v2/posts');
    return 'up';
  }, { delays: [0, 0, 0], sleep: async () => {}, log: () => {} });
  if (after500 !== 'up' || serverErrors !== 2) throw new Error('self-test: 5xx should retry once');
  await protectedArchiveSelfTest();
  const { mediaSelfTest } = await import('./publish-post-media.mjs');
  await mediaSelfTest();
  const { unpublishSelfTest } = await import('./unpublish-posts.mjs');
  await unpublishSelfTest();
  await rm(dir, { recursive: true, force: true });
  console.log('self-test ok');
  return 0;
}

async function protectedArchiveSelfTest() {
  const { mkdtemp, mkdir, writeFile, readFile, rm } = await import('node:fs/promises');
  const os = await import('node:os');
  const dir = await mkdtemp(path.join(os.tmpdir(), 'abadis-sync-protect-'));
  const savedRoot = ROOT;
  const savedFetch = globalThis.fetch;
  const nelatonBody = '<p>approved nelaton body</p>';
  const urineBody = '<p>approved urine body</p>';
  const otherBody = '<p>old other body</p>';
  const manifest = [
    { id: '18793', modified: '2020-01-01T00:00:00+00:00', title: 'Nelaton', url: 'https://abadis-med.com/nelaton/', path: '/nelaton/', desc: 'keep-nelaton', image: '', date: '2020-01-01T00:00:00+00:00', author: '', mode: 'html', snapshot: 'keep', blocks: [{ t: 'html', html: nelatonBody }] },
    { id: '19696', modified: '2020-01-01T00:00:00+00:00', title: 'Urine', url: 'https://abadis-med.com/urine/', path: '/urine/', desc: 'keep-urine', image: '', date: '2020-01-01T00:00:00+00:00', author: '', mode: 'html', snapshot: 'keep', blocks: [{ t: 'html', html: urineBody }] },
    { id: '99', modified: '2020-01-01T00:00:00+00:00', title: 'Other', url: 'https://abadis-med.com/other/', path: '/other/', desc: 'old-other', image: '', date: '2020-01-01T00:00:00+00:00', author: '', mode: 'html', snapshot: 'keep', blocks: [{ t: 'html', html: otherBody }] },
  ];
  const remote = {
    18793: { id: 18793, modified_gmt: '2027-01-01T00:00:00', date_gmt: '2020-01-01T00:00:00', slug: 'nelaton', link: 'http://abadis-med.com/nelaton/', status: 'publish', categories: [6], title: { rendered: 'Nelaton WP' }, excerpt: { rendered: 'wp' }, content: { rendered: '<p>wordpress nelaton overwrite</p>' }, featured_media: 0 },
    19696: { id: 19696, modified_gmt: '2027-01-01T00:00:00', date_gmt: '2020-01-01T00:00:00', slug: 'urine', link: 'http://abadis-med.com/urine/', status: 'publish', categories: [6], title: { rendered: 'Urine WP' }, excerpt: { rendered: 'wp' }, content: { rendered: '<p>wordpress urine overwrite</p>' }, featured_media: 0 },
    99: { id: 99, modified_gmt: '2027-01-01T00:00:00', date_gmt: '2020-01-01T00:00:00', slug: 'other', link: 'http://abadis-med.com/other/', status: 'publish', categories: [6], title: { rendered: 'Other WP' }, excerpt: { rendered: 'new-other' }, content: { rendered: '<p>wordpress other synced</p>' }, featured_media: 0 },
  };
  ROOT = dir;
  globalThis.fetch = async (url) => {
    const href = String(url);
    const post = href.match(/\/posts\/(\d+)/);
    if (post && remote[post[1]]) {
      return { ok: true, status: 200, headers: { get: () => null }, text: async () => JSON.stringify(remote[post[1]]) };
    }
    throw new Error('self-test: unexpected fetch ' + href);
  };
  const logs = [];
  const origLog = console.log;
  console.log = (...args) => { logs.push(args.map(String).join(' ')); };
  try {
    await mkdir(path.join(dir, 'tools/redesign/data'), { recursive: true });
    await writeFile(path.join(dir, 'tools/redesign/data/posts.json'), JSON.stringify(manifest, null, 2) + '\n');
    const locale = { id: 'fa', rest: 'http://cms.example/wp-json/wp/v2', manifest: 'tools/redesign/data/posts.json', shape: 'archive', html: [], disk: 'site' };
    const reports = [{
      locale: 'fa', source: 'rest', complete: true, liveIds: ['18793', '19696', '99'],
      new: [], partial: [],
      modified: [
        { id: '18793', kind: 'articles', modified: '2027-01-01T00:00:00+00:00', slug: 'nelaton' },
        { id: '19696', kind: 'articles', modified: '2027-01-01T00:00:00+00:00', slug: 'urine' },
        { id: '99', kind: 'articles', modified: '2027-01-01T00:00:00+00:00', slug: 'other' },
      ],
    }];
    await applySync(reports, [locale]);
    const next = JSON.parse(await readFile(path.join(dir, 'tools/redesign/data/posts.json'), 'utf8'));
    const byId = Object.fromEntries(next.map((item) => [String(item.id), item]));
    if (byId['18793'].blocks[0].html !== nelatonBody) throw new Error('self-test: protected post 18793 body was overwritten');
    if (byId['19696'].blocks[0].html !== urineBody) throw new Error('self-test: protected post 19696 body was overwritten');
    if (byId['18793'].title !== 'Nelaton' || byId['18793'].desc !== 'keep-nelaton' || byId['18793'].mode !== 'html') throw new Error('self-test: protected post 18793 fields changed');
    if (byId['19696'].title !== 'Urine' || byId['19696'].desc !== 'keep-urine' || byId['19696'].mode !== 'html') throw new Error('self-test: protected post 19696 fields changed');
    if (byId['99'].blocks[0].html !== '<p>wordpress other synced</p>') throw new Error('self-test: unprotected post 99 did not sync');
    if (byId['99'].title !== 'Other WP') throw new Error('self-test: unprotected post 99 title did not sync');
    let nelatonMd = '';
    let urineMd = '';
    try { nelatonMd = await readFile(path.join(dir, 'content/fa/articles/18793.md'), 'utf8'); } catch { /* absent */ }
    try { urineMd = await readFile(path.join(dir, 'content/fa/articles/19696.md'), 'utf8'); } catch { /* absent */ }
    if (nelatonMd || urineMd) throw new Error('self-test: protected posts must not write WordPress markdown');
    const otherMd = await readFile(path.join(dir, 'content/fa/articles/99.md'), 'utf8');
    if (!otherMd.includes('wordpress other synced')) throw new Error('self-test: unprotected post markdown missing');
    const state = JSON.parse(await readFile(path.join(dir, 'tools/redesign/data/news-sync-state.json'), 'utf8'));
    if (state.locales?.fa?.['18793'] || state.locales?.fa?.['19696']) throw new Error('self-test: protected skip must not hide the WordPress update in sync state');
    if (!state.locales?.fa?.['99']) throw new Error('self-test: unprotected post state was not updated');
    if (!logs.some((line) => line.includes('protected FA post #18793') && line.includes('manual review'))) throw new Error('self-test: missing 18793 protection log');
    if (!logs.some((line) => line.includes('protected FA post #19696') && line.includes('manual review'))) throw new Error('self-test: missing 19696 protection log');
  } finally {
    console.log = origLog;
    globalThis.fetch = savedFetch;
    ROOT = savedRoot;
    await rm(dir, { recursive: true, force: true });
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  run().then((code) => process.exit(code)).catch((err) => {
    console.error('FAIL', err.message || err);
    process.exit(1);
  });
}
