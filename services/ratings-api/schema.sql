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
