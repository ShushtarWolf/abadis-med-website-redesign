# Article ratings API

A small Flask app for the live star widget on abadis-med.com. It is ready to deploy as its own Liara app. This repository does not create the app and does not run `liara deploy`.

`VOTE_ENDPOINT` in `tools/redesign/article_ratings.py` stays empty, so the static site keeps the display-only stars.

## Endpoints

- `GET /health` → `{"ok": true}` when Postgres answers.
- `GET /ratings/<slug>` → `{"slug", "average", "count"}`. Unknown slugs are 404.
- `POST /vote` with JSON `{"url", "stars"}`. `stars` is an integer from 1 to 5. `url` may be a full URL, a path, or a slug. It is normalised to one article slug. Only slugs loaded by the seed are accepted (404). A bad body is 400. The response is the updated `{"slug", "average", "count", "already"}`.
- `OPTIONS` on `/vote` and `/ratings/<slug>` answers the browser preflight.

One vote per visitor per article. The visitor key is HMAC-SHA256 of the client IP (secret `IP_HASH_SECRET`) plus a random cookie, `abadis_vid`. The cookie is `Secure`, `HttpOnly`, `SameSite=None`, so a cross-site call from abadis-med.com can store it. If Safari blocks that cookie, the hashed IP still blocks a second vote. The database stores the hash and the random cookie id only. It does not store the raw IP or any other personal data.

`POST /vote` is limited per hashed IP (`RATE_PER_MIN`, default 10 per minute). The next call returns 429 with `Retry-After: 60`.

Behind Liara, the edge appends the address it saw onto `X-Forwarded-For`. `TRUSTED_PROXY_HOPS` defaults to 1, so the last address is the visitor and earlier addresses are ignored. Set it to 0 only when nothing in front of the app should be trusted.

CORS allows the origins in `ALLOWED_ORIGINS` (default `https://abadis-med.com` only). Credentialed responses echo that origin. Any other `Origin` is 403 and gets no `Access-Control-Allow-Origin` header.

## Environment

| Name | Purpose | Placeholder |
|---|---|---|
| `DATABASE_URL` | Managed Postgres connection string | `postgres://USER:PASSWORD@HOST:5432/DBNAME` |
| `IP_HASH_SECRET` | HMAC key for visitor IP hashes. At least 16 characters. | `replace-with-a-long-random-string` |
| `ALLOWED_ORIGINS` | Comma-separated browser origins. Default `https://abadis-med.com`. | `https://abadis-med.com` |
| `PORT` | HTTP port. Liara sets this from `liara.json`. | `8000` |
| `RATE_PER_MIN` | `POST /vote` limit per hashed IP. Default 10. | `10` |
| `TRUSTED_PROXY_HOPS` | How many reverse-proxy hops appended the real client onto `X-Forwarded-For`. Default 1 for Liara. | `1` |

`.env.example` has those placeholders and nothing else. Do not commit a real database URI, password, or HMAC secret.

Generate a secret locally with `python3 -c "import secrets; print(secrets.token_hex(32))"`.

## Schema and seed

`schema.sql` creates `articles`, `votes`, and `rate_hits`. `python3 migrate.py` applies it and can be run again.

`python3 seed.py` reads `tools/redesign/data/article_ratings.json` (override with `RATINGS_JSON`). It loads only the `ratings` group, and only rows whose average is from 1 to 5 and whose count is at least 1: 101 rows. The other 3 averages are above 5 and are skipped. The stored sum is average × count, so a new vote is `(sum + stars) / (count + 1)`. Running the seed again does not add those totals a second time, and it does not wipe votes already cast.

There is no build-time call from the static site to this API.

## Content-Security-Policy

`site/liara_nginx.conf`, `site/redirects-nginx.conf`, and the page generators do not send a Content-Security-Policy, and the pages have no CSP meta tag. This service does not add one, and the site must not gain one while `VOTE_ENDPOINT` is empty.

When voting is turned on and a CSP is added, `connect-src` has to allow the API origin. No other directive needs to change for this widget: the script is the existing `site/assets/js/site.js`, and the widget loads no new images or frames.

```
connect-src 'self' https://<app-host>;
```

## Local run

```
pip install -r requirements.txt
python3 migrate.py
python3 seed.py
```

`DATABASE_URL` and `IP_HASH_SECRET` must be set first. Tests:

```
python3 -m unittest test_api.py
```

They use `postgresql:///ratings_test` unless `DATABASE_URL` is already set.

## Deploy on Liara

A person does this. Do not run it from the change that added this folder.

1. In the Liara panel, create a new app with the Flask platform. `liara.json` names it `abadis-ratings` and port `8000`; the panel name can differ. Do not reuse the static site app.
2. Create a managed Postgres database and attach it to this app so the app receives `DATABASE_URL`.
3. Set the variables from the table above in the app's environment. Keep `ALLOWED_ORIGINS` as `https://abadis-med.com` for production. Leave the real `DATABASE_URL` and `IP_HASH_SECRET` out of git.
4. From `services/ratings-api/`, after `npm i -g @liara/cli` and `liara login`, run `liara deploy`.
5. Apply the schema where it can see the database: `liara shell`, then `python migrate.py`. `schema.sql` is part of the deploy. You can run the same command from a checkout instead when `DATABASE_URL` is reachable from that machine.
6. Seed from a checkout of this repo (the JSON is not copied into the image). Export `DATABASE_URL` to the managed database. If the host is only reachable inside Liara, turn on the database's external access for this step, then turn it off. Run `python3 services/ratings-api/seed.py` and expect `accepted=101 skipped=3`. Run it a second time and expect `inserted=0`.
7. Open `https://<app-host>/health` and expect `{"ok": true}`. Then `GET /ratings/<slug>` for a seeded slug and expect `average` and `count`.

## Turn voting on in the site

Still a separate step. This folder ships with the site flag off.

1. Set `VOTE_ENDPOINT` in `tools/redesign/article_ratings.py` to the API origin only, with no path and no trailing slash: `https://<app-host>`.
2. If you add a Content-Security-Policy at the same time, include that origin in `connect-src` as shown above. Do not add a CSP while the variable is empty.
3. Run `python3 tools/redesign/article_ratings.py` (or `python3 tools/redesign/build.py`, which calls the same `apply()` at the end). That writes `data-vote-endpoint` on the 101 rated articles. The JSON-LD `AggregateRating` stays the numbers from `article_ratings.json`. There is no build-time request.
4. Deploy the static site with the existing human process. If `site.js` or `site.css` changed again, bump `ASSET_VERSION` in `article_ratings.py` before regenerating so browsers fetch the new files.

With the origin set, each rated page fetches `GET /ratings/:slug` (3 second timeout) and, if that succeeds, the stars accept a tap, click, or keyboard vote. A failed or timed-out load leaves the built numbers on screen and does not enable voting. After a vote the average, the count, and a short Persian line update. A repeat vote says the visitor has already voted.
