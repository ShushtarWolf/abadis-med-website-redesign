# Approved-page regressions (December 2026)

Approved pages kept breaking after later merges. This note is the root cause of the three cases the CEO raised, plus the December content reversions that had to be restored by hand. It does not change the site. The visual check that should stop the next one is `tools/visual/` and `.github/workflows/visual-regression.yml`.

Baselines in this change were shot from `main` at `9d998a218` (the glance-table fix from PR #318 is already on `main`). Regenerate them after PR #319, PR #320, and the home-card fix merge. Do not treat this first set as the approved look of those still-open fixes.

## 1. Glance table lost its values on a phone

**What broke.** On viewports up to 800px, «مشخصات در یک نگاه» on the suction-bag page showed labels and a blank where the values should be. The value text was still in the HTML.

**Commit.** `942573348` (2026-11-15, `fix(site): R-004 let FAQ and article tables scroll sideways`), merged to `main` by PR #83 (`653787bb4`, 2026-11-16). The same rule was committed again as `8036ffc68` and merged to `liara-test` by PR #84 (`4694bc199`, 2026-11-16). `git blame` on the current rule points at `942573348`.

**Why.** The new block in `site/assets/css/site.css` is:

```css
@media (max-width: 800px) {
  .table-scroll > table {
    width: max-content;
    min-width: 40rem;
    max-width: none;
  }
}
```

That was meant for wide FAQ and article tables. The glance table is also `.table-scroll > table`, and it is `.pack-table` with `width: 100%` in `suction-bag-page.css`. `.table-scroll > table` wins on specificity. The table becomes about 40rem wide. In RTL the value cells sit off the left of a 390px screen, so the scroll origin shows only the label column. English hides the values off the right edge. The same rule pushes the second column of the PVA code tables off screen.

**Fix already on main.** PR #318 (`9d998a218`, 2026-12-15) puts `width: 100%` back on `.table-scroll > table.pack-table` inside that media query, and bumps `product_ratings.ASSET_VERSION` to `20261216a` so product pages do not keep the old `site.css`.

## 2. Product category cards split in half on iPhone Safari

**What broke.** On the FA products hub («بر اساس محصول»), and the EN and AR hubs that share the stylesheet, each category card drew a hard seam: photo on one side, 3D sketch on the other.

**Commit.** `3acb6824e` (2026-11-09, Abadis Designer, `Add 1L bag sketch gallery + cinematic; restore photos (additions only)`), which is on `main`. The hub link `product-3d-pilot.css?v=20261109a` comes from `00c45a2b4` the same day and from `tools/redesign/pages_products.py`.

**Why.** `site/assets/css/product-3d-pilot.css` contains:

```css
@media (hover: none) {
  .ps-card .ph.ph--dual .ph-sketch { opacity: 1; clip-path: inset(0 0 0 55%); }
  .ps-card .ph.ph--dual .ph-photo { clip-path: inset(0 45% 0 0); opacity: 1; }
}
```

iPhone Safari matches `(hover: none)`. The 55/45 clip is a seam, not a hover crossfade. Pointer devices were already fine: the whole photo, crossfading to the whole sketch on hover.

**Still open.** PR #319 clears `clip-path` under `(hover: none)` and bumps the hub query to `?v=20261215a`. Until that merges, a cached `?v=20261109a` keeps the seam even after the file on disk changes.

## 3. Home `.ph--dual` cards: photo and sketch halves do not line up

**What broke.** The home product rail uses the same `ph ph--dual` markup (photo plus light/dark sketch). The halves do not stack as one picture.

**Commits.** The markup is emitted by `tools/redesign/solutions_arch.py` `_card`, and `pages_home.products_v2` injects that rail. It first shows up in `site/index.html` in `68614487f` (2026-11-16, `feat(site): match product categories to the live products page`), merged by PR #85 (`372371089`). The positioning rules were added the week before, only in `product-3d-pilot.css` (`3acb6824e`). `git log -S product-3d-pilot.css` on `site/index.html` and `site/en/index.html` is empty: home has never linked that sheet.

**Why.** Home loads `site.css`, which says:

```css
.ps-card .ph { display: grid; overflow: hidden; aspect-ratio: 4/3; }
.ps-card .ph img { width: 100%; height: 100%; object-fit: contain; }
```

The photo and the sketch span are two grid items in one clipped box, and both theme sketches stay visible because the light/dark switch also lives only in `product-3d-pilot.css`. The hub seam and the home misalignment are the same markup with two different stylesheets. PR #319 edits the pilot sheet and the hub `<link>`. It does not attach that sheet to home, so the home rail stays on the grid rule until the home-card fix lands.

The WordPress publisher also rewrote this markup: `536fc516d` (2026-11-19, `feat(site): publish WordPress news and articles`) changes the `ph--dual` count in `site/index.html`. A post publish is enough to regenerate the homepage.

## 4. Approved pages reverted after merges

**9 December consolidation.** Three long-lived lines were folded into `main` the same day:

- `ebe39fd29` — `merge: origin/liara-test (content and fixes not on main)`
- `03e906f7a` — `merge: origin/siamak/redesign (live parity + redesign-only commits)`
- `81059a92f` — PR #277, `chore(site): consolidate redesign + deploy guards`

Approved content was gone afterwards and had to be put back:

- PR #283 (`745a59d75`, 2026-12-11). `b38f5856d` (2026-12-09, `fix(site): fold PR #279 mesvak photos + EN certs + finalist i18n`) rebuilt About with six factory stations. `factory-3d-v24.js` only animates five, so the approved tour could not run. Restored by `89f47ecc8` and `85a7684b6`. `f68480bfb` put the nine home membership logos back.
- PR #285 (`663ddaf0f`, 2026-12-11), commit `24a6046f5` (`feat(site): restore approved redesign content lost on 9 Dec`): FAQ scroll wrappers, article images, the Other Products group, three EN articles, Nurse Day 1405, EN CSR and careers, product copy, download cards, the Goharan home section. `190359bce` rebuilt the English suction-bag page from the 6 December cinematic template because that layout had been overwritten.

**Generator rebuilds the same week.** `4ace8eabc` and `b5971052e` (both 2026-12-09) rewrote post archives and touched product HTML while restoring `INDEXABLE` / `SKETCH_CARD`. `build.py` writes generated pages from the Python sources. A rebuild started on a stale tree, or a posts job that also renders home and product hubs, replaces an approved page with whatever that tree contained. Hand-built files are not safe either if a later `url_migrate.py` or shell rewrite touches them. `tools/build_site.py` is the old phase-1 generator and will overwrite home, suction-bag, CSR, and contact with the old nav.

**Two copies of every feature.** Through November, the same change was merged to `main` and to `liara-test` (PR #83 and PR #84 for the table rule, and the same pairing for header, PDF, SEO, and day/night). Merging the older line back later is how a fixed page returns to the previous version.

**Cache tokens.** Product pages share one `?v=` rewritten by `product_ratings.ASSET_VERSION`. The hubs use a separate `product-3d-pilot.css?v=20261109a` baked in `pages_products.py`. Home uses `site.css?v=20261205e` and `home.css?v=20261205dn`. A CSS fix that does not bump the query the page actually loads is invisible to anyone with the old file cached, which looks like the page reverted.

## Prevention

1. In `site.css`, scope a new rule to the block that needs it (`.faq-a .table-scroll > table`, `.article.prose .table-scroll > table`). Do not set `width`, `min-width`, `clip-path`, or `position` on a bare shared class such as `.table-scroll > table` or `.ps-card .ph img`. Before merging, open every other component that uses that class at 390px and at 1440px.
2. Do not use `@media (hover: none)` to show a second composition of an approved card. iPhone Safari matches it. Hover-only effects stay inside `@media (hover: hover)` and must leave a complete photo when the pointer cannot hover.
3. If the generator emits a class (`ph--dual`), every page that receives that HTML must link the stylesheet that positions it. Home and the product hubs have to be updated together. A hub-only `<link>` bump does not fix the home rail.
4. Bump the query string that page loads in the same commit as the CSS or JS (`ASSET_VERSION`, `pages_products.py`, the `?v=` on `home.css` / `site.css`).
5. Do not rebuild the whole site to change one section. Do not run `tools/build_site.py`. A WordPress publish or a posts rebuild must not rewrite home, product hubs, or product pages.
6. Do not merge `liara-test`, `siamak/redesign`, or any other long-lived branch over `main` to "catch up". Merge `main` into the branch, and keep the newer page when both sides edited it. The visual workflow below fails the PR when an approved screenshot changes.
7. An intentional design change updates the baselines in the same PR, using the method in the next section, and a person reviews the new images before merge.

## Visual guard

`tools/visual/pages.json` is the only page list. Playwright (Chromium and WebKit) serves `site/` on `127.0.0.1` and blocks every other host. It compares the first viewport at 390×844 (touch, so `(hover: none)` matches) and 1440×900 to committed PNGs under `tools/visual/baselines/`.

Masked with Playwright's mask (a flat swatch in the baseline): publication dates (`time`), article and product rating counts, the customer logo marquee, and the slogan rotator. The suction-bag film canvas and its progress bar are hidden so the still image stays. The home fingerprint canvas and the About factory WebGL canvas are hidden the same way, because a mask rectangle would also cover the headline sitting on top of them. The hero type, buttons, and the About title card stay in the shot. Shots are one viewport, not the whole page. Product hubs are scrolled so `.ps-grid` (the category cards) sits under the header, which is where the iPhone seam shows. The same run also screenshots these components wherever they sit on the page: the «مشخصات در یک نگاه» scrollport (`#specs .table-scroll`) on the FA, EN, and AR suction-bag pages; the glance/code table on the FA PVA page and the AR PVA page (`كيس-نفايات-pva`); each filter code table on the FA, EN, and AR filters pages; the home product rail (`#products .h-scroller:has(.ph--dual)`) on FA, EN, and AR home; the FAQ block on `/کیسه-ساکشن-چیست/`; and `footer.site-footer` on FA home. The English specialized-bags page has no glance or pack table, so it is not in this set. The 390×844 projects use Playwright `hasTouch: true` and `isMobile: true` and nothing else: the test does not copy `@media` rules onto the page. A laptop and the Ubuntu 24.04 runner can apply `(hover: none)` differently. The committed PNGs are whatever that runner rendered, so the check and the baselines stay on the same machine.

The check runs on every pull request to `main` (`.github/workflows/visual-regression.yml`) and is a required job of `.github/workflows/deploy-liara.yml` before the existing deploy. Deploy still runs only when `confirm` is `DEPLOY`, still refuses a non-forward publish except the existing rollback confirmation, and does not gain a new `force_rollback` path.

Diff images are uploaded as the `visual-diffs` artifact when the check fails.

### Updating baselines

When a design change is approved, regenerate from the branch that contains that change:

- Locally: `bash tools/visual/update-baselines.sh`, then commit `tools/visual/baselines/` and open the PR. The script only rewrites PNGs.
- Or GitHub: Actions → Visual regression → Run workflow, on that branch, with **update baselines** set. The job commits and pushes the new PNGs to the branch you selected. Review those images in the PR. Do not dispatch it on `main` to bless a change that is not reviewed.

The PNGs in this branch were written by the Ubuntu 24.04 `update-baselines` job after main included PR #319 (touch cards keep one photo) and PR #320 (product ratings removed). PR #321 is still open; regenerate again after it merges.
