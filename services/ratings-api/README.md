# Article ratings API

A small Flask app for the live star widget on abadis-med.com. It is ready to deploy as its own Liara app. This repository does not create the app and does not run `liara deploy`.

`VOTE_ENDPOINT` in `tools/redesign/article_ratings.py` is `https://abadis-med.com/rating` (no trailing slash). The static site proxies that path to this app. Browsers call `https://abadis-med.com/rating/ratings/<slug>` and `https://abadis-med.com/rating/vote`. Website forms post to `https://abadis-med.com/rating/forms/submit`.

## Endpoints

- `GET /health` → `{"ok": true}` when Postgres answers.
- `GET /ratings/<slug>` → `{"slug", "average", "count"}`. Unknown slugs are 404.
- `POST /vote` with JSON `{"url", "stars"}`. `stars` is an integer from 1 to 5. `url` may be a full URL, a path, or a slug. It is normalised to one article slug. Only slugs loaded by the seed are accepted (404). A bad body is 400. The response is the updated `{"slug", "average", "count", "already"}`.
- `OPTIONS` on `/vote` and `/ratings/<slug>` answers the browser preflight.
- `POST /forms/submit` accepts multipart or urlencoded website forms and emails `forms@abadis-med.com`. The recipient is fixed on the server. Missing SMTP settings return 503 on this route only. `/health` and votes do not use mail.
- `POST /hit` records one first-party page view or click from `site.js` (`sendBeacon`, `text/plain` JSON). It sets no cookie. See **Visit stats** below.
- `GET /admin/stats` is the password-protected dashboard. Login is `POST /admin/login`.

Product votes use the same visitor cookie, hashed IP, origin check and per-IP rate limit. Totals start at zero. Nothing is seeded.

- `GET /products` → `{"products": [{"key", "average", "count"}, ...]}` for every product key. `count` is 0 and `average` is null until someone votes.
- `GET /products/<key>` → `{"key", "average", "count"}`. A known key with no votes returns `count` 0 and `average` null. An unknown key is 404.
- `POST /products/vote` with JSON `{"key", "stars"}`. `stars` is an integer from 1 to 5. The response is `{"key", "average", "count", "already"}`.
- `python3 reset_products.py` deletes product votes and sets those totals back to zero, for every key or for the keys named on the command line. It is not an HTTP route. Use it to remove staff test votes before customers are asked to rate.

The static site calls `https://abadis-med.com/rating/products` and `https://abadis-med.com/rating/products/vote`. Article `POST /vote` is unchanged.

One vote per visitor per article. The visitor key is HMAC-SHA256 of the client IP (secret `IP_HASH_SECRET`) plus a random cookie, `abadis_vid`. The database stores the hash and the random cookie id only. It does not store the raw IP or any other personal data. The widget's script does not read the cookie, so it is `Secure` and `HttpOnly`. If the cookie is missing, the hashed IP still blocks a second vote.

Through `https://abadis-med.com/rating/` the browser and the API are the same site. The cookie is then `SameSite=Lax` and `Path=/rating`, so it is only sent back to `/rating/`. On the public `abadis-ratings.liara.run` host (until that host expires, about 20 Dec) the cookie stays `SameSite=None` and `Path=/`. `Path=/rating` would not match `/vote` on that host, and `SameSite=Lax` would not be stored on a cross-site call. The script still dedupes by hashed IP when the cookie is absent.

`POST /vote` is limited per hashed IP (`RATE_PER_MIN`, default 10 per minute). The next call returns 429 with `Retry-After: 60`.

## Client IP

Do this check on the first production votes, before treating the buckets as correct. Set `IP_BUCKET_DEBUG=1`, reload, vote from two different networks, read the log, then set it back to unset. The line is:

`rating-ip bucket=<8 hex> hops=… via=proxy|direct xff_n=… chosen_private=0|1 xri_public=0|1 xri_match=0|1`

It is a hash prefix. It does not contain the raw IP.

| What you see | What it means | What to do |
|---|---|---|
| `via=proxy`, `hops=3`, `chosen_private=0`, two networks, two buckets | The visitor was selected. | Leave `TRUSTED_PROXY_HOPS` unset or set to `3`. Turn the debug flag off. |
| `via=proxy`, `hops=3`, `chosen_private=1`, one bucket for every visitor | The hop count is short. The bucket is a platform address. | Set `TRUSTED_PROXY_HOPS=4`, reload, and repeat. Stop when buckets differ and `chosen_private=0`. |
| `via=proxy`, `hops=3`, `chosen_private=0`, one bucket for every visitor | A shared public address was selected (the edge). The platform nginx did not append. | Set `TRUSTED_PROXY_HOPS=2`, reload, and repeat until buckets differ and `chosen_private=0`. |
| `via=direct` on `/rating/` traffic | `Host` was not `abadis-ratings`, so the public-host count (1) was used. | The ratings platform nginx rewrote `Host`. Set `TRUSTED_PROXY_HOPS_PUBLIC` to the count that produces distinct buckets and `chosen_private=0`, then repeat. |
| `xri_public=0` with distinct buckets | Expected. `X-Real-IP` is a private platform address, and the visitor came from `X-Forwarded-For`. | No change. |
| `xri_match=1` with distinct buckets | `X-Real-IP` is already the visitor and agrees with the hop count. | No change. |

`TRUSTED_PROXY_HOPS` is the hop count for `/rating/` only. Unset means **3**. The chain is:

1. Liara's edge in front of abadis-med appends the visitor onto `X-Forwarded-For`.
2. abadis-med nginx appends `$remote_addr` (`$proxy_add_x_forwarded_for`) and sets `X-Real-IP` to that same address. On this hop it is the edge, not the visitor.
3. Liara's platform nginx on port 80, in front of gunicorn, receives that private-network connection. Liara's Flask guide counts one reverse proxy (`ProxyFix` `x_for=1`), and the nginx configs Liara publishes append with `$proxy_add_x_forwarded_for` and set `X-Real-IP` to `$remote_addr`. That appends the address this nginx accepted (abadis-med's nginx) and replaces `X-Real-IP` with it. Liara does not publish the platform file itself, so this third append is the documented pattern, confirmed only by the port-80 health check (port 8000 is closed from the private network).

The visitor is three places from the right. A forged prefix further left is ignored. A private `X-Real-IP` is not the bucket. A public `X-Real-IP` is used only when the hop count landed on a private address.

The public `abadis-ratings.liara.run` host still has one Liara proxy in front of gunicorn. It keeps hop count 1 even when `TRUSTED_PROXY_HOPS=3`. Override that with `TRUSTED_PROXY_HOPS_PUBLIC` only after the log shows `via=direct`. Leave it unset otherwise.

A request is the site proxy when `Host` is `abadis-ratings` (the value abadis-med nginx sets) and the socket address is on the private network. If the platform nginx forwards that `Host`, the two chains stay apart.

If the panel still has `TRUSTED_PROXY_HOPS=1` or `2` from an earlier deploy, set it to `3` or delete it, then run the check above. `1` or `2` selects an appended platform address and every visitor shares one bucket.

JSON responses are `application/json` and `Cache-Control: no-store`. The nginx location also sends `no-store` and `X-Robots-Tag: noindex, nofollow`. Same-origin pages do not need CORS. `ALLOWED_ORIGINS` (default `https://abadis-med.com`) still echoes that origin on credentialed responses, which a same-origin browser ignores. Any other `Origin` is 403 and gets no `Access-Control-Allow-Origin` header.

## Environment

| Name | Purpose | Placeholder |
|---|---|---|
| `DATABASE_URL` | Managed Postgres connection string | `postgres://USER:PASSWORD@HOST:5432/DBNAME` |
| `IP_HASH_SECRET` | HMAC key for visitor IP hashes. At least 16 characters. | `replace-with-a-long-random-string` |
| `ALLOWED_ORIGINS` | Comma-separated browser origins. Default `https://abadis-med.com`. Harmless for same-origin `/rating/`. | `https://abadis-med.com` |
| `PORT` | Port gunicorn listens on. Liara's platform nginx publishes the app on port 80 and proxies to this port. Other apps on the private network use port 80. | `8000` |
| `RATE_PER_MIN` | `POST /vote` limit per hashed IP. Default 10. | `10` |
| `TRUSTED_PROXY_HOPS` | Hop count for the `/rating/` proxy only. Unset means 3. Set `3`, or delete a leftover `1` or `2`. | `3` |
| `TRUSTED_PROXY_HOPS_PUBLIC` | Hop count for `abadis-ratings.liara.run`. Unset means 1. Leave unset. | |
| `IP_BUCKET_DEBUG` | `1` logs a short hash bucket and no raw IP. Leave unset after checking. | |
| `FORM_SMTP_HOST` | SmarterMail host. Unset ⇒ forms return 503; ratings keep working. | `mail.abadis-med.com` |
| `FORM_SMTP_PORT` | `465` (SSL) or `587` (STARTTLS). | `465` |
| `FORM_SMTP_TLS` | `ssl` or `starttls`. Empty uses SSL on 465 and STARTTLS otherwise. | `ssl` |
| `FORM_SMTP_USER` | SMTP login. | `forms@abadis-med.com` |
| `FORM_SMTP_PASS` | SMTP password. Panel only. | |
| `FORM_MAIL_FROM` | Envelope sender. | `forms@abadis-med.com` |
| `FORM_MAIL_TO` | Fixed recipient. Client fields cannot change it. | `forms@abadis-med.com` |
| `FORM_ALLOWED_ORIGINS` | Browser origins for `/forms/submit`. | `https://abadis-med.com,https://www.abadis-med.com` |
| `FORM_RATE_PER_MIN` | Form posts per visitor IP per minute. Default 5. | `5` |
| `FORM_RATE_GLOBAL_PER_MIN` | Form posts for the whole app per minute. Default 30. | `30` |
| `FORM_MAX_BYTES` | Max form body. Default 256 KiB. | `262144` |
| `FORM_MAX_ATTACH_BYTES` | Max attachment bytes if a form uploads files. Default 512 KiB. | `524288` |
| `FORM_MAX_FIELD_CHARS` | Max characters kept per field. Default 4000. | `4000` |
| `FORM_SMTP_TIMEOUT` | SMTP timeout in seconds. Default 12. | `12` |
| `STATS_ADMIN_USER` | Username for `/admin/stats`. Unset ⇒ the dashboard stays closed. | `stats-admin` |
| `STATS_ADMIN_PASSWORD` | Password for `/admin/stats`. At least 8 characters. Panel only. Never commit it. | |
| `STATS_RATE_PER_MIN` | `/hit` posts per hashed visitor IP per minute. Default 80. | `80` |
| `STATS_ALLOW_LOCAL` | `1` counts beacons from localhost. Leave unset in production. | |

`.env.example` has those placeholders and nothing else. Do not commit a real database URI, password, or HMAC secret. Ratings variables stay unchanged.

Generate a secret locally with `python3 -c "import secrets; print(secrets.token_hex(32))"`.

## Schema and seed

`schema.sql` creates `articles`, `votes`, `rate_hits`, `products`, and `product_votes`. `python3 migrate.py` applies it and can be run again. The ten product keys are inserted with a sum of 0 and a count of 0. Running migrate again does not add a second row and does not change totals.

`python3 seed.py` reads `tools/redesign/data/article_ratings.json` (override with `RATINGS_JSON`). It loads only the `ratings` group, and only rows whose average is from 1 to 5 and whose count is at least 1: 101 rows. The other 3 averages are above 5 and are skipped. The stored sum is average × count, so a new vote is `(sum + stars) / (count + 1)`. Running the seed again does not add those totals a second time, and it does not wipe votes already cast.

There is no build-time call from the static site to this API.

## Content-Security-Policy

`site/liara_nginx.conf`, `site/redirects-nginx.conf`, and the page generators do not send a Content-Security-Policy, and the pages have no CSP meta tag. This service does not add one.

Votes are same-origin (`https://abadis-med.com/rating/...`). A CSP added later covers them with `connect-src 'self'`. The script is the existing `site/assets/js/site.js`, and the widget loads no new images or frames. Do not add the expiring `liara.run` host to `connect-src`.

## Local run

```
pip install -r requirements.txt
python3 migrate.py
python3 seed.py
```

`DATABASE_URL` and `IP_HASH_SECRET` must be set first. Tests:

```
python3 -m unittest test_api.py test_forms.py test_stats.py
```

They use `postgresql:///ratings_test` unless `DATABASE_URL` is already set.

`migrate.py` has to be applied on the ratings service before the site that calls `/rating/products` is published. `reset_products.py` clears staff votes after a check and before customers rate.

## Deploy on Liara

A person does this. Do not run it from the change that added this folder.

1. In the Liara panel, create a new app with the Flask platform. `liara.json` names it `abadis-ratings` and port `8000`; the panel name can differ. Do not reuse the static site app.
2. Create a managed Postgres database and attach it to this app so the app receives `DATABASE_URL`.
3. Set the variables from the table above in the app's environment. Keep `ALLOWED_ORIGINS` as `https://abadis-med.com` for production. Leave the real `DATABASE_URL` and `IP_HASH_SECRET` out of git.
4. From `services/ratings-api/`, after `npm i -g @liara/cli` and `liara login`, run `liara deploy`.
5. Apply the schema where it can see the database: `liara shell`, then `python migrate.py`. `schema.sql` is part of the deploy. You can run the same command from a checkout instead when `DATABASE_URL` is reachable from that machine.
6. Seed from a checkout of this repo (the JSON is not copied into the image). Export `DATABASE_URL` to the managed database. If the host is only reachable inside Liara, turn on the database's external access for this step, then turn it off. Run `python3 services/ratings-api/seed.py` and expect `accepted=101 skipped=3`. Run it a second time and expect `inserted=0`.
7. Open `https://<app-host>/health` and expect `{"ok": true}`. Then `GET /ratings/<slug>` for a seeded slug and expect `average` and `count`.

## Site widget

`VOTE_ENDPOINT` is `https://abadis-med.com/rating` with no trailing slash. The path is part of the base. `site/assets/js/site.js` requests `<endpoint>/ratings/<slug>` and `<endpoint>/vote`, so a path prefix is not stripped.

`python3 tools/redesign/article_ratings.py` (or `build.py`, which calls the same `apply()`) writes `data-vote-endpoint` on the 101 rated articles. The JSON-LD `AggregateRating` stays the numbers from `article_ratings.json`. There is no build-time request.

Deploy this API before the static site that points at `/rating/`. The API has to be the build that counts three hops, or every visitor shares one bucket. Set `TRUSTED_PROXY_HOPS=3` (or delete a leftover `1` or `2`) in the Liara panel. Leave `ALLOWED_ORIGINS` as `https://abadis-med.com`. Do not change `IP_HASH_SECRET` or `DATABASE_URL`. Set `IP_BUCKET_DEBUG=1` for the first votes from two networks, read the table above, then remove it.

Each rated page fetches `GET /rating/ratings/<slug>` (3 second timeout) and, if that succeeds, the stars accept a tap, click, or keyboard vote. A failed or timed-out load leaves the built numbers on screen and does not enable voting. After a vote the average, the count, and a short Persian line update. A repeat vote says the visitor has already voted. If `site.js` or `site.css` changed, bump `ASSET_VERSION` in `article_ratings.py` before regenerating so browsers fetch the new files.

## Visit stats

`site/assets/js/site.js` sends one `POST /rating/hit` per page load, plus clicks and successful form submits. The body is `text/plain` JSON so mobile Safari `sendBeacon` does not need a CORS preflight. The beacon sets no cookie, skips Do Not Track / Global Privacy Control, skips bot user agents, and does not change layout.

The day is the Asia/Tehran date. Unique visitors are an HMAC of the hashed IP and user agent under a random salt that is new every Tehran day. Salts older than yesterday are deleted. Raw IPs and user agents are not stored. Counts are aggregated in Postgres: `stats_daily`, `stats_pages`, `stats_sources`, `stats_events`.

`GET /rating/admin/stats?range=today|yesterday|7|30&lang=fa|en|ar` shows real versus suspected-bot views, homepage views by language, grouped sources, UTM campaigns, click IDs, an hourly chart, comparison cards, top 15 pages, clicks, ratings DB counts, and imported server-log rows. The page is `noindex`. Failed logins are limited to 5 per hashed IP per 15 minutes.

`POST /rating/admin/import-summary` upserts `daily_log_summary` by date. Auth is the dashboard session cookie or HTTP Basic with `STATS_ADMIN_USER` / `STATS_ADMIN_PASSWORD`. Body:

```
{
  "date": "2026-12-31",
  "page_views": 100,
  "unique_visitors": 40,
  "homepage_fa": 20,
  "homepage_en": 5,
  "homepage_ar": 2,
  "referrers": {"google.com": 10, "direct": 20},
  "top_pages": [{"path": "/", "views": 20}],
  "hourly": [0, 1, 2],
  "gsc_clicks": 12,
  "gsc_impressions": 400,
  "source": "liara-logs"
}
```

`hourly` is 24 integers, Tehran hours 0–23. `gsc_clicks` and `gsc_impressions` are optional. `python3 scripts/liara_log_summary.py YYYY-MM-DD` reads Liara logs with `LIARA_API_TOKEN` and posts that payload.

Existing ratings and forms variables stay as they are. Schema changes are add-only. After deploying this API, set `STATS_ADMIN_USER` and `STATS_ADMIN_PASSWORD` in the Liara panel for `abadis-ratings`, then from `services/ratings-api/` run `liara deploy`, then `python migrate.py` (or `liara shell`) so the new tables exist. Then publish the static site so browsers fetch `site.js?v=20261231t`.
