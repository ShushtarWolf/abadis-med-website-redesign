# Academy API (scaffold — not wired in v1 UI)

Liara can run a small **Node.js** app beside static files:

- Static: `academy/` HTML/JSON/Markdown (this repo folder)
- Node app: `server/` — login, JWT, form submissions

## Suggested endpoints

| Method | Path | Purpose |
|--------|------|---------|
| POST | `/api/auth/login` | username + password → `httpOnly` JWT |
| POST | `/api/auth/logout` | clear cookie |
| GET | `/api/me` | roles, departments, positions |
| POST | `/api/applications` | hiring form + MBTI result (applicant) |

## Security notes

- Never ship password hashes to the browser.
- Serve academy static and API on the same site origin (or configure CORS + credentials carefully).
- Store uploads (resume PDF) on Liara disk or object storage; scan before processing.

## Minimal local run (after `npm install`)

```bash
cd academy/server
npm install
ACADEMY_JWT_SECRET=dev-only node index.js
```

`index.js` is a stub returning `501` until credentials storage is configured.