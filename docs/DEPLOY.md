# Production deploy rules / قوانین استقرار تولید

## English

Production site **abadis-med.com** is the Liara static app **`abadis-med`**. Only commits on **`main`** may be deployed there.

### Who can deploy

- **Deploy to Liara (manual)** — `workflow_dispatch` on **`main` only**. The workflow checks out `main` and refuses any other ref, even if an admin selects another branch in the GitHub UI.
- **Publish WordPress posts** (15‑minute job when `ABADIS_PUBLISH_ENABLED=1`) — syncs and builds on **`main`**, may push commits to **`main`** and optionally mirror to **`liara-test`**. Production deploy uses **`main`** `site/` only; it never deploys the `liara-test` worktree.

GitHub Pages (`pages.yml`) previews **`main`** `site/` only; it does not touch Liara production.

### Forward-only deploys (`version.json`)

Every production deploy writes **`/version.json`** on the site:

```json
{
  "commit": "<full git sha>",
  "branch": "main",
  "built_at": "<UTC ISO8601>",
  "repo": "ShushtarWolf/abadis-med-website-redesign"
}
```

Before upload, the workflow fetches **`https://abadis-med.com/version.json`**. Deploy proceeds only if the live commit is an **ancestor** of the commit being deployed (`git merge-base --is-ancestor`). That blocks accidental rollbacks and deploys from diverged histories.

- **First deploy** when live has no `version.json` (404): allowed, with a clear log note.
- **Deliberate rollback**: manual **Deploy to Liara** only — set `force_rollback=true` and type **`ROLLBACK`** in `force_confirmation`.

### Post-deploy smoke test

After Liara upload, **`tools/liara/smoke_prod.sh`** curls key FA/EN/AR URLs (home, blog load-more, about certificates, canister tabs, new suction articles, `version.json`). Failure fails the workflow.

### What not to do

- Do not run **Deploy to Liara** from `siamak/redesign`, `liara-test`, or feature branches.
- Do not bypass guards by deploying `site/` manually to `abadis-med` without updating `version.json` consistently (the next guarded deploy may refuse or smoke tests may fail).

### Local helpers

```bash
python3 tools/liara/write_version_json.py /path/to/staged-site --ref HEAD --branch main
python3 tools/liara/guard_deploy_forward.py --deploy-sha HEAD
BASE_URL=https://abadis-med.com bash tools/liara/smoke_prod.sh
```

---

## فارسی

سایت تولید **abadis-med.com** همان اپ استاتیک لیارا با نام **`abadis-med`** است. فقط محتوای شاخهٔ **`main`** اجازهٔ استقرار روی تولید را دارد.

### مسیرهای استقرار

- **Deploy to Liara (manual)** — فقط از **`main`**. حتی با انتخاب شاخهٔ دیگر در رابط گیت‌هاب، workflow خطا می‌دهد.
- **Publish WordPress posts** (هر ۱۵ دقیقه در صورت `ABADIS_PUBLISH_ENABLED=1`) — همگام‌سازی و build روی **`main`**؛ ممکن است به **`main`** (و اختیاری **`liara-test`**) commit بزند. استقرار تولید **فقط** از درخت **`main`** است، نه `liara-test`.

### جلوگیری از برگشت به عقب (`version.json`)

هر استقرار فایل **`/version.json`** را با sha کامیت، شاخه، زمان build و نام repo می‌نویسد.

قبل از آپلود، workflow نسخهٔ زنده را می‌خواند. استقرار فقط وقتی مجاز است که sha زنده **جزء تاریخچهٔ** sha جدید باشد (استقرار رو به جلو). اولین استقرار بدون `version.json` روی زنده مجاز است.

**برگشت عمدی:** فقط workflow دستی، با `force_rollback` و تایپ **`ROLLBACK`**.

### تست دود پس از استقرار

اسکریپت **`tools/liara/smoke_prod.sh`** صفحات کلیدی FA/EN/AR را بررسی می‌کند؛ شکست = شکست workflow.

### شاخه‌های ممنوع برای تولید

از **`siamak/redesign`** و **`liara-test`** و شاخه‌های feature برای Liara تولید استفاده نکنید.