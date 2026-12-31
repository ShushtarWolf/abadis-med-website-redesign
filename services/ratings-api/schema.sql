-- Running totals for known articles, one row per visitor vote, and a short
-- rate-limit log. ip_hash is HMAC-SHA256 of the client IP. No raw IP, name,
-- or other personal data is stored.

CREATE TABLE IF NOT EXISTS articles (
    slug TEXT PRIMARY KEY,
    vote_sum NUMERIC(14, 4) NOT NULL,
    vote_count INTEGER NOT NULL CHECK (vote_count >= 1),
    seeded_sum NUMERIC(14, 4) NOT NULL,
    seeded_count INTEGER NOT NULL CHECK (seeded_count >= 1)
);

CREATE TABLE IF NOT EXISTS votes (
    id BIGSERIAL PRIMARY KEY,
    slug TEXT NOT NULL REFERENCES articles (slug),
    stars SMALLINT NOT NULL CHECK (stars >= 1 AND stars <= 5),
    ip_hash TEXT NOT NULL,
    cookie_id TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT votes_ip_hash_shape CHECK (ip_hash ~ '^[0-9a-f]{64}$'),
    CONSTRAINT votes_cookie_shape CHECK (cookie_id IS NULL OR cookie_id ~ '^[A-Za-z0-9_-]{20,64}$')
);

CREATE UNIQUE INDEX IF NOT EXISTS votes_slug_ip_hash
    ON votes (slug, ip_hash);

CREATE UNIQUE INDEX IF NOT EXISTS votes_slug_cookie
    ON votes (slug, cookie_id)
    WHERE cookie_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS rate_hits (
    ip_hash TEXT NOT NULL,
    hit_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT rate_hits_ip_hash_shape CHECK (ip_hash ~ '^[0-9a-f]{64}$')
);

CREATE INDEX IF NOT EXISTS rate_hits_ip_time
    ON rate_hits (ip_hash, hit_at);

-- Product totals start at zero. A row with no votes is allowed.
-- There is no seed. Keys are shared by the Persian, English and Arabic pages.
CREATE TABLE IF NOT EXISTS products (
    key TEXT PRIMARY KEY,
    vote_sum NUMERIC(14, 4) NOT NULL DEFAULT 0,
    vote_count INTEGER NOT NULL DEFAULT 0 CHECK (vote_count >= 0)
);

CREATE TABLE IF NOT EXISTS product_votes (
    id BIGSERIAL PRIMARY KEY,
    key TEXT NOT NULL REFERENCES products (key),
    stars SMALLINT NOT NULL CHECK (stars >= 1 AND stars <= 5),
    ip_hash TEXT NOT NULL,
    cookie_id TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT product_votes_ip_hash_shape CHECK (ip_hash ~ '^[0-9a-f]{64}$'),
    CONSTRAINT product_votes_cookie_shape CHECK (cookie_id IS NULL OR cookie_id ~ '^[A-Za-z0-9_-]{20,64}$')
);

CREATE UNIQUE INDEX IF NOT EXISTS product_votes_key_ip_hash
    ON product_votes (key, ip_hash);

CREATE UNIQUE INDEX IF NOT EXISTS product_votes_key_cookie
    ON product_votes (key, cookie_id)
    WHERE cookie_id IS NOT NULL;

INSERT INTO products (key) VALUES
    ('suction-bag'),
    ('canister'),
    ('connections'),
    ('base-holder'),
    ('suction-tube'),
    ('oral-hygiene'),
    ('pva-bag'),
    ('filter-antibacterial'),
    ('filter-flow-stop'),
    ('filter-porous')
ON CONFLICT (key) DO NOTHING;

-- First-party visit stats. Aggregate counts only. visitor is a daily salted
-- hash; raw IPs, user agents and daily salts older than yesterday are not kept.
CREATE TABLE IF NOT EXISTS stats_daily (
    day DATE NOT NULL,
    lang TEXT NOT NULL,
    views INTEGER NOT NULL DEFAULT 0,
    home_views INTEGER NOT NULL DEFAULT 0,
    visitors INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, lang)
);

CREATE TABLE IF NOT EXISTS stats_pages (
    day DATE NOT NULL,
    lang TEXT NOT NULL,
    path TEXT NOT NULL,
    views INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, lang, path)
);

CREATE TABLE IF NOT EXISTS stats_sources (
    day DATE NOT NULL,
    lang TEXT NOT NULL,
    source TEXT NOT NULL,
    views INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, lang, source)
);

CREATE TABLE IF NOT EXISTS stats_events (
    day DATE NOT NULL,
    lang TEXT NOT NULL,
    kind TEXT NOT NULL,
    label TEXT NOT NULL DEFAULT '',
    n INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, lang, kind, label)
);

CREATE TABLE IF NOT EXISTS stats_visitors (
    day DATE NOT NULL,
    visitor TEXT NOT NULL,
    PRIMARY KEY (day, visitor)
);

CREATE TABLE IF NOT EXISTS stats_visitors_lang (
    day DATE NOT NULL,
    lang TEXT NOT NULL,
    visitor TEXT NOT NULL,
    PRIMARY KEY (day, lang, visitor)
);

CREATE TABLE IF NOT EXISTS stats_salts (
    day DATE PRIMARY KEY,
    salt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS stats_login_hits (
    ip_hash TEXT NOT NULL,
    hit_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS stats_login_hits_ip_time
    ON stats_login_hits (ip_hash, hit_at);

-- Add-only visit report tables. Existing stats_* tables stay unchanged.
CREATE TABLE IF NOT EXISTS stats_hourly (
    day DATE NOT NULL,
    hour SMALLINT NOT NULL,
    lang TEXT NOT NULL,
    views INTEGER NOT NULL DEFAULT 0,
    home_views INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, hour, lang)
);

CREATE TABLE IF NOT EXISTS stats_visit_sessions (
    day DATE NOT NULL,
    visitor TEXT NOT NULL,
    views INTEGER NOT NULL DEFAULT 0,
    home_views INTEGER NOT NULL DEFAULT 0,
    source TEXT NOT NULL DEFAULT 'direct',
    lang TEXT NOT NULL DEFAULT 'fa',
    PRIMARY KEY (day, visitor)
);

CREATE TABLE IF NOT EXISTS stats_visitor_hours (
    day DATE NOT NULL,
    hour SMALLINT NOT NULL,
    visitor TEXT NOT NULL,
    views INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, hour, visitor)
);

CREATE TABLE IF NOT EXISTS stats_utm (
    day DATE NOT NULL,
    lang TEXT NOT NULL,
    utm_source TEXT NOT NULL DEFAULT '',
    utm_medium TEXT NOT NULL DEFAULT '',
    utm_campaign TEXT NOT NULL DEFAULT '',
    views INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, lang, utm_source, utm_medium, utm_campaign)
);

CREATE TABLE IF NOT EXISTS stats_click_ids (
    day DATE NOT NULL,
    lang TEXT NOT NULL,
    kind TEXT NOT NULL,
    views INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, lang, kind)
);

CREATE TABLE IF NOT EXISTS stats_ops_daily (
    day DATE PRIMARY KEY,
    form_ok INTEGER NOT NULL DEFAULT 0,
    rating_views INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS daily_log_summary (
    date DATE PRIMARY KEY,
    page_views INTEGER NOT NULL DEFAULT 0,
    unique_visitors INTEGER NOT NULL DEFAULT 0,
    homepage_fa INTEGER NOT NULL DEFAULT 0,
    homepage_en INTEGER NOT NULL DEFAULT 0,
    homepage_ar INTEGER NOT NULL DEFAULT 0,
    referrers_json TEXT NOT NULL DEFAULT '{}',
    top_pages_json TEXT NOT NULL DEFAULT '[]',
    hourly_json TEXT NOT NULL DEFAULT '[]',
    gsc_clicks INTEGER,
    gsc_impressions INTEGER,
    source TEXT NOT NULL DEFAULT ''
);
