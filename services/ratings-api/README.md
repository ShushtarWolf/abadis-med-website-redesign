# Article ratings API

A small Flask app for the live star widget on abadis-med.com. It is ready to deploy as its own Liara app. This repository does not create the app and does not run `liara deploy`.

`VOTE_ENDPOINT` in `tools/redesign/article_ratings.py` is `https://abadis-med.com/rating` (no trailing slash). The static site proxies that path to this app. Browsers call `https://abadis-med.com/rating/ratings/<slug>` and `https://abadis-med.com/rating/vote`.

## Endpoints

- `GET /health` → `{"ok": true}` when Postgres answers.
- `GET /ratings/<slug>` → `{"slug", "average", "count"}`. Unknown slugs are 404.
- `POST /vote` with JSON `{"url", "stars"}`. `stars` is an integer from 1 to 5. `url` may be a full URL, a path, or a slug. It is normalised to one article slug. Only slugs loaded by the seed are accepted (404). A bad body is 400. The response is the updated `{"slug", "average", "count", "already"}`.
- `OPTIONS` on `/vote` and `/ratings/<slug>` answers the browser preflight.

One vote per visitor per article. The visitor key is HMAC-SHA256 of the client IP (secret `IP_HASH_SECRET`) plus a random cookie, `abadis_vid`. The database stores the hash and the random cookie id only. It does not store the raw IP or any other personal data. The widget's script does not read the cookie, so it is `Secure` and `HttpOnly`. If the cookie is missing, the hashed IP still blocks a second vote.

Through `https://abadis-med.com/rating/` the browser and the API are the same site. The cookie is then `SameSite=Lax` and `Path=/rating`, so it is only sent back to `/rating/`. On the public `abadis-ratings.liara.run` host (until that host expires, about 20 Dec) the cookie stays `SameSite=None` and `Path=/`. `Path=/rating` would not match `/vote` on that host, and `SameSite=Lax` would not be stored on a cross-site call. The script still dedupes by hashed IP when the cookie is absent.

`POST /vote` is limited per hashed IP (`RATE_PER_MIN`, default 10 per minute). The next call returns 429 with `Retry-After: 60`.

## Client IP

Liara's edge appends the address it accepted onto `X-Forwarded-For`. abadis-med's nginx, for `/rating/` only, appends `$proxy_add_x_forwarded_for` (that same list, plus the address that connected to nginx) and sets `X-Real-IP` to `$remote_addr`.

On the private-network hop that address is Liara's edge inside the platform, not the visitor. Using it as the bucket would put every visitor in one rate-limit key. The app therefore does not trust a private `X-Real-IP` from that hop. It trusts a public `X-Real-IP` only when the hop count itself landed on a private address (the nginx `real_ip` module would already have put the visitor in `$remote_addr`).

`TRUSTED_PROXY_HOPS` is the hop count for that `/rating/` path. Unset means 2:

1. Liara's edge in front of the static site appends the visitor.
2. abadis-med nginx appends `$remote_addr`.

The visitor is the address two places from the right. A forged prefix further left is ignored. If a private ingress also sits in front of `abadis-ratings` (unlikely for the bare app hostname; likely if traffic enters through the public `liara.run` router), that adds a third append and 2 would select the edge instead of the visitor. Set `TRUSTED_PROXY_HOPS=3` only after the check below shows one shared bucket.

The public `abadis-ratings.liara.run` host still has one Liara edge. It keeps hop count 1 even when `TRUSTED_PROXY_HOPS=2`, so a forged prefix cannot choose the bucket there. Override that with `TRUSTED_PROXY_HOPS_PUBLIC` only if you have measured a different chain. Leave it unset.

A request is the site proxy when `Host` is `abadis-ratings` (the value nginx sets) and the socket address is on the private network. The public host keeps its own hostname, so the two chains stay apart. If an extra router rewrites `Host` back to the public name, the log below shows `via=direct` for `/rating/` traffic.

If the panel still has `TRUSTED_PROXY_HOPS=1` from the first deploy, change it to `2` or delete it. Leaving `1` selects the appended edge address and every visitor shares one bucket.

### Check it in production

Set `IP_BUCKET_DEBUG=1` on the ratings app, reload, and vote from two networks. The log line is `rating-ip bucket=<8 hex> hops=… via=proxy|direct xff_n=… chosen_private=0|1 xri_public=0|1 xri_match=0|1`. It does not contain the raw IP.

- Two visitors should have two different `bucket` values, `via=proxy`, `hops=2`, `chosen_private=0`.
- `chosen_private=1` on every line means the hop count is too low and the bucket is a platform address. Raise `TRUSTED_PROXY_HOPS`.
- `xri_match=1` together with distinct buckets means `X-Real-IP` is already the visitor (real-ip on the static nginx) and it agrees with the hop count.
- `xri_public=0` and distinct buckets is the expected case for this nginx block: `X-Real-IP` is the private edge, and the visitor came from `X-Forwarded-For`.
- Turn `IP_BUCKET_DEBUG` off after the check.

JSON responses are `application/json` and `Cache-Control: no-store`. The nginx location also sends `no-store` and `X-Robots-Tag: noindex, nofollow`. Same-origin pages do not need CORS. `ALLOWED_ORIGINS` (default `https://abadis-med.com`) still echoes that origin on credentialed responses, which a same-origin browser ignores. Any other `Origin` is 403 and gets no `Access-Control-Allow-Origin` header.

## Environment

| Name | Purpose | Placeholder |
|---|---|---|
| `DATABASE_URL` | Managed Postgres connection string | `postgres://USER:PASSWORD@HOST:5432/DBNAME` |
| `IP_HASH_SECRET` | HMAC key for visitor IP hashes. At least 16 characters. | `replace-with-a-long-random-string` |
| `ALLOWED_ORIGINS` | Comma-separated browser origins. Default `https://abadis-med.com`. Harmless for same-origin `/rating/`. | `https://abadis-med.com` |
| `PORT` | HTTP port. Liara sets this from `liara.json`. Private-network callers use this port. | `8000` |
| `RATE_PER_MIN` | `POST /vote` limit per hashed IP. Default 10. | `10` |
| `TRUSTED_PROXY_HOPS` | Hop count for the `/rating/` proxy only. Unset means 2. Set `2`. Do not leave `1`. | `2` |
| `TRUSTED_PROXY_HOPS_PUBLIC` | Hop count for `abadis-ratings.liara.run`. Unset means 1. Leave unset. | |
| `IP_BUCKET_DEBUG` | `1` logs a short hash bucket and no raw IP. Leave unset after checking. | |

`.env.example` has those placeholders and nothing else. Do not commit a real database URI, password, or HMAC secret.

Generate a secret locally with `python3 -c "import secrets; print(secrets.token_hex(32))"`.

## Schema and seed

`schema.sql` creates `articles`, `votes`, and `rate_hits`. `python3 migrate.py` applies it and can be run again.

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

## Site widget

`VOTE_ENDPOINT` is `https://abadis-med.com/rating` with no trailing slash. The path is part of the base. `site/assets/js/site.js` requests `<endpoint>/ratings/<slug>` and `<endpoint>/vote`, so a path prefix is not stripped.

`python3 tools/redesign/article_ratings.py` (or `build.py`, which calls the same `apply()`) writes `data-vote-endpoint` on the 101 rated articles. The JSON-LD `AggregateRating` stays the numbers from `article_ratings.json`. There is no build-time request.

Deploy this API before the static site that points at `/rating/`. The API has to be the build that counts two hops, or every visitor shares one bucket. Set `TRUSTED_PROXY_HOPS=2` (or delete a leftover `1`) in the Liara panel. Leave `ALLOWED_ORIGINS` as `https://abadis-med.com`. Do not change `IP_HASH_SECRET` or `DATABASE_URL`. No new variable is required beyond `TRUSTED_PROXY_HOPS` if that panel value is still `1`. `IP_BUCKET_DEBUG` is optional and temporary.

Each rated page fetches `GET /rating/ratings/<slug>` (3 second timeout) and, if that succeeds, the stars accept a tap, click, or keyboard vote. A failed or timed-out load leaves the built numbers on screen and does not enable voting. After a vote the average, the count, and a short Persian line update. A repeat vote says the visitor has already voted. If `site.js` or `site.css` changed, bump `ASSET_VERSION` in `article_ratings.py` before regenerating so browsers fetch the new files.
