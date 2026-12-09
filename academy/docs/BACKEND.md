# Abadis Academy — Backend

Node **Hono** API + **PostgreSQL** (`DATABASE_URL`). Same codebase runs on:

| Target | UI | API | Database |
|--------|----|-----|----------|
| **Preview** | Vercel static (`academy/`) | Vercel Serverless `academy/api` | Neon |
| **Production** | Liara Node (`npm start`) | Same process | Liara Postgres |

## Local development

```bash
cd academy
cp .env.example .env
# edit DATABASE_URL (Neon dev branch or local Postgres)

npm install
npm run migrate
SEED_DEMO_USERS=1 npm run seed   # preview-only demo accounts
COOKIE_SECURE=false npm run dev   # http://127.0.0.1:3000
```

Open `http://127.0.0.1:3000` — static + `/api/*` on one origin (cookies work).

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | yes | Postgres connection string |
| `DATABASE_SSL` | no | `false` for local Postgres without TLS |
| `COOKIE_SECURE` | no | `false` for local HTTP; `true` on HTTPS |
| `NODE_ENV` | no | `production` on deploy |
| `SEED_DEMO_USERS` | no | Set `1` on **preview only** to upsert demo users |
| `CORS_ORIGIN` | no | Only if UI and API are on different origins |

Never commit `.env`. See `.env.example`.

## Migrations

```bash
npm run migrate
```

SQL files in `server/migrations/` apply in lexical order; versions recorded in `schema_migrations`.

## Demo users (seed)

Only when `SEED_DEMO_USERS=1`:

| Username | Password | Role |
|----------|----------|------|
| `admin` | `admin-demo` | admin |
| `employee` | `employee-demo` | employee |
| `applicant` | `applicant-demo` | applicant |

Do **not** enable seed on production Liara.

## API overview

All routes under `/api`. Session cookie: `academy_session` (httpOnly).

- `POST /api/auth/login` — rate-limited
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `POST /api/auth/password` — change own password
- `GET|POST /api/knowledge/progress`
- `GET /api/experience/access`
- `POST /api/hiring/applications`, `GET /api/hiring/applications`
- `POST /api/hiring/quiz-results`
- `POST /api/hiring/interviews/start` — **501** placeholder
- Admin: `GET|POST /api/admin/users`, `PATCH /api/admin/users/:id`

Roles enforced on every protected route server-side.

## Vercel preview (`siaamaks` team)

1. Create/link project with **Root Directory** = `academy`.
2. Add env: `DATABASE_URL` (Neon), `COOKIE_SECURE=true`, `NODE_ENV=production`.
3. For first deploy: add `SEED_DEMO_USERS=1`, deploy, then remove seed flag.
4. Build runs `npm run migrate` automatically (`vercel.json`).

`api/index.js` exports a **Web `fetch` handler** (`export function fetch`) for `/api/*` on Vercel (not the legacy Node `req, res` shape). Liara production uses `npm start` → `server/src/index.js` only. Static files served from `academy/`.

## Liara production (when approved)

1. Liara **Postgres** + copy `DATABASE_URL` to the Node app.
2. Deploy `academy/` Node app: `npm start` (serves static + API).
3. `COOKIE_SECURE=true`, `SEED_DEMO_USERS=0`.
4. Create real admin users via SQL or `PATCH /api/admin/users` after first bootstrap.

## Security notes

- Passwords hashed with **bcrypt** (cost 12).
- Login: max 10 failures / 15 minutes / IP.
- Inputs validated with **zod**.
- Disabled users cannot authenticate; sessions revoked on disable.