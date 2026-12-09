# Abadis Academy (`academy/`)

Self-contained Persian RTL site for **آکادمی آبادیس** (future domain `abadisacademy.ir`). Brand assets are copied from the main `site/` via `scripts/sync-brand-assets.sh` so this folder can deploy alone on Liara static hosting.

## Local preview

From repository root:

```bash
python3 -m http.server 8080 --directory academy
```

Open http://localhost:8080/

## Architecture (v1)

| Layer | Choice | Why |
|--------|--------|-----|
| UI | Static HTML + CSS + vanilla JS | Matches main Abadis site; works on Iran national network with no CDNs |
| Content | JSON manifests + Markdown files | Easy for HR (Niloufar) to drop files without touching layout |
| Auth (now) | **Prototype** in `assets/js/auth.js` | Liara static hosting cannot verify secrets server-side |
| Auth (target) | Liara Node app in `server/` | JWT in `httpOnly` cookie, users in DB or Liara object storage |

## Auth prototype (current)

- Session in `sessionStorage` after login.
- Demo accounts (not secret — for UI testing only):
  - `admin` / `admin-demo` — full access
  - `employee` / `employee-demo` — knowledge for listed positions + experience bank
  - `applicant` / `applicant-demo` — hiring flow only
- **Do not use in production.** See `server/README.md` for the real API sketch.

## Content for Niloufar

See [docs/CONTENT-FORMAT.md](docs/CONTENT-FORMAT.md).

## Deploy (standalone)

1. Run `./scripts/sync-brand-assets.sh` if brand files changed in `site/`.
2. Publish the `academy/` directory as the site root on Liara (or a separate app).
3. Add the Node `server/` app when ready for real login and form storage.