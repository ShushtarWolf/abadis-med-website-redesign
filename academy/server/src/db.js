import pg from 'pg';

const { Pool } = pg;

let pool;

export function getPool() {
  if (!pool) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('DATABASE_URL is not set');
    pool = new Pool({
      connectionString: url,
      ssl: sslOpts(url),
      max: 10,
    });
  }
  return pool;
}

function sslOpts(url) {
  if (process.env.DATABASE_SSL === 'false') return false;
  try {
    const u = new URL(url);
    if (u.hostname.includes('localhost') || u.hostname === '127.0.0.1') return false;
  } catch (_) {}
  return { rejectUnauthorized: true };
}

export async function query(text, params) {
  return getPool().query(text, params);
}