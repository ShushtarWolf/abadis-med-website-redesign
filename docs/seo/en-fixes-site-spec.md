> Repo copy for the PR (added 16 Dec 2026). Data files are already committed in tools/redesign/data/:
> en_seo_meta.csv (from en-meta.csv), hreflang_pairs.csv, fa_news_hreflang_reset.csv, persian_pdfs_on_en_pages.csv, sitemap_removals.csv.
> Paths below under /workspace/seo/ refer to the author's machine; use the repo copies.
> The 6 EN article rows also covered by the parallel article-titles PR (nelaton, wall suction, chest bottle, microdrip, extension tube, sterile suction bag) were aligned in en_seo_meta.csv to that PR's exact title and description. Do not change them.
> Scope of this PR: items 1 to 5 plus the representatives fix. Proposals P1 to P12 are NOT part of it (their CSV is intentionally not committed).

# EN fixes: site spec for Abadis Site

From: Abadis SEO (for Hamid). Date: 15 Dec 2026 (Asia/Tehran).
Repo: ShushtarWolf/abadis-med-website-redesign. Clone I read: main at 1829e64 (read-only, nothing changed).
Evidence: /workspace/seo/en-export-audit.md ([GSC] and [CRAWL] tags). Live crawl of 229 EN, AR and FA pages is in /workspace/seo/en-audit/.
Data files (all UTF-8 with BOM, open in Excel or read with csv): /workspace/seo/en-fixes-data/

Goal: the EN site is the export site. Fix hreflang, titles, Persian leftovers, Persian PDFs and sitemap junk on /en/ pages (and the matching FA and AR junk pages) without touching design or content.

Hard rules for the PR
- Production abadis-med.com only. abadis-test.liara.run stays noindex.
- No emojis. Kalameh is the only font. Hamid checks on iPhone Safari. Never bring back old-site content.
- Do not change visible page design. These are head, sitemap and link fixes only.
- Every fix must be an idempotent step that also runs in the posts-scoped build. The 15-minute posts-publish job regenerates pages, and committed HTML is overwritten by generators, so a one-off edit of site/ will be reverted. See "How to implement" below.

## How to implement (one design for all items)

1. Put the data files into tools/redesign/data/ (en_seo_meta.csv, hreflang_pairs.csv, etc.; keep the columns).
2. Add one module, tools/redesign/en_seo.py, written like seo_drop.py (idempotent, reads the data files, rewrites site/ HTML). It sets the <title>, meta description, og:title, og:description, twitter tags, JSON-LD headline/description where they repeat the title, robots meta, hreflang links and the sitemap.
3. Call it in tools/redesign/build.py right after seo_drop.apply() and also after refresh_posts_sitemap() in the posts-scoped branch, and before restore_frozen_jsonld() so the frozen dial JSON-LD is not touched wrongly. Check build.py lines 80 to 145.
4. Also fix the generators where the cause is in the source (listed per item), so a clean regeneration produces the right output and en_seo.py becomes a safety net.

## 1. hreflang (highest value)

Findings
- 96 EN pages have no hreflang at all. 96 more carry only a self "en" plus x-default. 83 EN articles and pages actually have a translation.
- 103 FA news posts carry hreflang "en" and "ar" pointing at the EN and AR archive (news list), not at a translation. 29 of them have a real EN twin (use the pair), 74 have none.
- Cause: pages_posts.py passes fa_path='news/' or fa_path=f'{cat}/' (lines near 181, 201 and 251) into layout.head(...). i18n.hreflang_tags / translation_entry then looks up data/i18n-map.json by the section path and returns the archive's alternates for every post.

Fix
- In pages_posts.py pass the page's own canonical FA path (or its EN/AR path for EN/AR posts), so the lookup hits the page's own entry. Where no entry exists, output self-only hreflang for that language and no x-default pointing at a different page.
- Add the pair rows to data/i18n-map.json (keyed by FA path, with fa/en/ar relative paths), or read them from hreflang_pairs.csv inside en_seo.py. Rows: /workspace/seo/en-fixes-data/hreflang-pairs.csv (83 rows: kind, fa_url, en_url, ar_url, confidence, note). 81 have an FA twin, 15 an AR twin, 13 have all three. Two rows have EN and AR only (no FA twin): hreflang en+ar only, x-default = EN URL.
- 38 rows are confidence "high" (same date and matching title). 45 are "medium" (same publish day, manual title check by me; bulk-translated 2024 to 2026 articles). Ship all 83: I checked each pair by hand against the titles. If you want to be careful, ship the 38 first.
- FA news posts: /workspace/seo/en-fixes-data/fa-news-hreflang-reset.csv (103 rows). action = "use pair from hreflang-pairs.csv" (29) or "remove all hreflang tags (no translation)" (74). For the 74 emit no alternate links (or self-only), never the archive.
- EN-only and AR-only articles with no twin: self-referencing hreflang only. 11 EN articles have no twin (listed in en-audit/unpaired_en.json); leave them self-only.
- Rules: x-default = the FA URL when an FA twin exists. Every alternate must be reciprocal (each page lists all members, itself included) and use the exact canonical URL (trailing slash, decoded Persian path percent-encoded as the site does today).
- Map entries with no 'fa' key (csr, sdgs, customers, careers, export, articles): these are EN utility pages. Check whether an FA page exists. If yes, add it, if not keep self-only.
- Callers to check: layout.head, apply_shell.inject_hreflang, close_gaps.ensure_self_hreflang (line 621; it must not re-add the archive link), discovery.write_sitemap (sitemap xhtml:link entries must match the page tags).
- Five FA twins in the old posts data are not in the live sitemap (unresolved, no row). Ignore them.

## 2. EN titles and descriptions

Findings (229 EN pages): 215 titles end with " — Abadis Medical Reservoirs" (a buyer in Uzbekistan or Kenya sees a long brand string that is not the search brand "Abadis Med"). 32 titles and 43 descriptions contain Persian. 11 contain raw qTranslate text ("[:en]..."). 2 descriptions are empty.

Fix
- Required, all pages: remove the suffix and use " | Abadis Med" only when the whole title is 48 characters or less (the data file already does this). The cause: layout.head appends " — {brand}" with LANGS['en']['brand'] = 'Abadis Medical Reservoirs' (i18n.py line 62). Add a separate EN title suffix key, 'Abadis Med', used for titles. Do not rename the brand string itself (logo alt, footer and JSON-LD Organization name stay as they are; see proposal P8).
- The suffix is also baked into: build_suction_bag_page.py:212 and :1220, dial_i18n.py lines 25 and 30, pages_archives.py lines 999 to 1002 (calculator titles), news_topics.py:76, import_suction_catheter_post.py:538 and in committed HTML and JSON-LD (ORG dict in seo_postprocess.py). Fix the generators you can; en_seo.py covers the rest.
- Values per page: /workspace/seo/en-fixes-data/en-meta.csv (229 rows). Columns: url, repo_file, kind, current_title, new_title, current_desc, new_desc, actions, note, new_title_len. "(unchanged)" in new_desc means leave it.
- Articles (kind=article): I wrote free-form titles and descriptions for 16 high-value ones (Nelaton catheter, chest tube, chest bottle, wall suction, extension tube, suction liners, buyers guide, sterile suction bag, suction tube, antibacterial filters, microdrip set, OPA, Corona activities, pressure drop, Yankauer, fixture). Hamid approved free article-title changes. Abadis Content must confirm they match the article body (I read only the existing titles and first paragraphs). The rest of the articles get suffix removal only.
- Non-article pages (home, about, products, solutions, export, contact, catalogue, representatives and so on): only suffix removal and Persian removal in en-meta.csv. Wider rewrites for these are separate proposals (see "Proposals", file en-meta-proposals-non-article.csv). Do NOT apply those without Hamid's go.
- Persian in tag and category archives (27 Persian-named tag pages and the Persian-named EN categories): these pages become noindex (item 5), so their titles do not matter. Give the 3 categories the English titles in the file. Tags with Persian names keep their text (the tag name is the tag).
- Raw "[:en]" text: the cause is pages_archives.qtrans() (line 178), which only handles the pattern it expects. Make it strip all [:xx] markers and keep the EN part only, then regenerate. en-meta.csv already lists the cleaned descriptions. If a description is empty after cleaning, it is listed with an empty new_desc, which means "needs English copy": ask Abadis Content, and until then omit the meta description tag.
- Max length: titles up to about 70 characters are fine, descriptions 120 to 160. Some article titles are longer than 65 (43 rows); this is not an error, leave them.
- Paged archives: add " - Page N" to titles (rows already do). Keep them indexable and self-canonical.

## 3. Persian text on EN pages

- Persian titles and descriptions are covered in item 2.
- /en/fixture/ and /en/گیره-t-شکل/ have Persian body text on EN URLs. Titles and descriptions are replaced in en-meta.csv. Add noindex,follow and remove from sitemap until Abadis Content translates them (they are in sitemap-removals.csv). Do not delete them.
- /en/representatives/: the intro says "country representatives outside Iran" but the page opens with the 24 Iranian provinces in Persian. Correction to my audit: the foreign representatives (Iraq, Oman, UAE, Kenya, Tajikistan, Uganda) are already at the bottom of the page. Fix: pages_i18n.py around line 297 builds the body from pages_company.dealers_widget(lang) + intl_reps_widget(lang, p). For lang 'en' render the foreign block (intl_reps_widget) first, and put the Iranian provinces second under the heading "Representatives in Iran" with Latin names for the provinces (data/dealers_i18n.json and data/iran_provinces.json hold the data; province names in English, phone and address text left as is unless an English address exists). Leave Persian addresses as they are rather than invent translations; mark the order change for Hamid on his phone (iPhone Safari) before merging.
- Description for the page: see proposal P7.

## 4. Persian PDFs linked from EN pages

File: /workspace/seo/en-fixes-data/persian-pdfs-on-en-pages.csv (16 links on 10 EN pages: en_page, link_text, current_persian_pdf, english_replacement, note). I checked each English replacement returns HTTP 200 today.
- Full catalogue (Persian) is linked from 10 EN pages (export, base-and-holder, canisters, connections, filters, oral-swabs-tube-holders, airway-care, fluid-management, waste-management-pva, suction-tube). Replace with the English catalogue already listed on /en/catalogue/: https://abadis-media.storage.iran.liara.site/en/wp-content/uploads/2025/02/Abadis-Catalouge.pdf. The Persian one is the 2024/12 file, the English one is 2025/02. Ask Hamid or Abadis Content only if you think they differ in content; they are presented as the same catalogue.
- Filters catalogue, tube holder catalogue, trolley base and console installation guides: English files exist (rows say which).
- Portable base guide: the English file is named "Installation on a rail bracket". Probable match but not certain. Ship it, and note it in the PR description so Hamid can confirm.
- Suction tube catalogue (Persian only, /en/suction-tube/): no English file. Remove the link from the EN page and tell Hamid so Abadis Content or the design team can make one. Do not link the Persian file.
- The file with the Arabic mark in its name (endotracheal-tube-holder-catalog-ٍ-En.pdf) is an English file. Keep its exact URL.
- Sources: pdf_bucket.py, data/site_pdfs.txt, and the page generators pages_products.py / pages_home.py for the links.

## 5. Sitemap junk and thin pages

File: /workspace/seo/en-fixes-data/sitemap-removals.csv (99 rows: url, reason, action).
- noindex,follow plus remove from sitemap: 51 EN tag pages (thin, many with Persian names); EN, AR and FA /jet-menu/* pages (internal menu items: EN 4, AR 3, FA 3); /seed-slingshot/ in FA, EN and AR; /en/academy/_full/ and /ar/academy/_full/ (duplicate of the academy page); /en/representatives_01/ (archive stub). Keep /en/representatives_01/iraq/ indexable: it is the only country page for Iraq, a high-priority market; it is thin (171 words), see the content note; the junk categories (resellers, uncategorized, installation guide, accessories); /en/fixture/ and the T-clamp page until translated.
- /en/blog/ and /en/category/blog/ (and their /2 to /6 pages) repeat /en/articles/: make /en/articles/ the one list, noindex,follow the blog duplicates, and drop them from the sitemap. Do not delete them (inbound links).
- Paged archives (page 2 and up): keep indexable but drop from the sitemap, so the sitemap lists real content.
- Where: data/seo_sitemap_exclude.txt is written by seo_drop.write_data() and read by discovery.sitemap_omit (line 176) and write_sitemap (line 233). Add the new keys to the generation source (not only the text file) so seo_drop --write-data does not wipe them. Noindex goes in via the robots meta in layout.head or en_seo.py. A noindex page must also not be a canonical target.
- Check refresh_posts_sitemap() applies the same exclusions.
- Do not remove anything in Search Console. Hamid decides on any removal requests.

## 6. Duplicate and structure notes (no action unless listed)
- Overlapping EN suction tube articles: proposal only (P9); no change now.

## Proposals (not part of this PR unless Hamid says so)
- P1 to P7: wider title and description rewrites for the home, products, solutions, product category pages, export, contact, catalogue and representatives. File: /workspace/seo/en-fixes-data/en-meta-proposals-non-article.csv (id, url, proposed_title, proposed_description, why). Hamid and the bosses must approve.
- P8: Organization name "Abadis Medical Reservoirs" in JSON-LD, og:site_name, logo alt and footer. A shorter "Abadis Med" would match what buyers type, but the legal name is a company decision (Navid and Alireza).
- P9: the EN suction tube topic has overlapping articles (what-is-suction-tube and a second, older one). Check and merge with a 301 and one canonical.
- P10: x-default currently points to the FA page. For export markets an English x-default may be better. Decision for later.
- P11: old thin EN pages disposable-suction-cups and disposable-suction-bags: merge into the product pages with 301s.
- P12: /en/reservoir-calculator/ and /en/calculator/ both have 336 words and look like the same tool under two titles ("Reservoir calculator" is the old name). Check, and keep one with a 301 if they are the same.

## Post-deploy checks (run after Migration Boss deploys; I will re-crawl too)
1. curl -s https://abadis-med.com/en/what-is-a-nelaton-catheter/ | grep -E "<title>|hreflang|name=\"description\"": title has no "Abadis Medical Reservoirs"; hreflang has en, fa (if a twin exists) and x-default, all reciprocal.
2. Open the matching FA page: it lists the same en alternate, and not /en/blog/ or /en/latest-news/.
3. A FA news post with no translation has no en/ar alternate at all.
4. grep -c "Medical Reservoirs" in <title> across site/en/**/index.html is 0 (JSON-LD org name may stay until P8 is decided).
5. No Persian characters in <title> or meta description on EN pages that are not noindex.
6. https://abadis-med.com/sitemap.xml (and each language sitemap) has none of the URLs in sitemap-removals.csv; each of those pages returns 200 with robots noindex,follow.
7. The 16 PDF links on the 10 EN pages return 200 and none contain Persian letters in the filename.
8. /en/representatives/ shows the foreign block first (Iraq, Oman, UAE, Kenya, Tajikistan, Uganda) and the Iran block second. Check on iPhone Safari and with the Kalameh font only.
9. smoke test: tools/liara/smoke_prod.sh. Deploy rules in docs/DEPLOY.md: main only, forward-only version.json, Migration Boss deploys. abadis-test.liara.run must keep noindex.
10. Search Console: after deploy I will check the Page indexing report for "Duplicate, Google chose different canonical" and hreflang notes; I will tell Hamid when to use Validate fix (only he can okay it).

## Report back to me
PR link, which of items 1 to 5 are in it, the list of rows you skipped (and why), and the generators you changed.
