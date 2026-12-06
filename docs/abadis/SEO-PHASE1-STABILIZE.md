# SEO Phase 1 — Stabilize (no UI change)

## What this phase does
- Keeps production **indexable** after rebuild/deploy (`INDEXABLE=True` by default).
- Strips launch-preview `noindex` from public HTML; leaves intentional stubs/sandboxes alone.
- Writes `site/robots.txt` as `Allow: /` + sitemap.
- Skips design sandboxes from `sitemap.xml`.
- Records the GSC money-page watchlist for manual re-indexing.

## Money pages (GSC)
Source: `tools/redesign/data/seo_money_pages.tsv` (top 30 by clicks, export 2026-12-06).

## What you do in Google Search Console (manual)
There is no GSC API in this agent. For each URL in the watchlist:

1. Open GSC → **URL Inspection**
2. Paste `https://abadis-med.com` + path
3. **Request indexing** if the live page is 200 and not `noindex`

Priority order: follow the TSV top-to-bottom (Nelaton, Extension tube, home, …).

Also: **Sitemaps** → confirm `https://abadis-med.com/sitemap.xml` is submitted.

## Rebuild / preview
```bash
# production (default)
python3 tools/redesign/stabilize_indexable.py

# local preview that must not be crawled
ABADIS_INDEXABLE=0 python3 tools/redesign/stabilize_indexable.py
```

Generators (`layout` / `i18n` / `discovery`) read `lib.INDEXABLE` on the next full build.

## Out of scope here
Redirect-chain flattening, CWV, title rewrites, mass 404 cleanup (Phase 2+).
