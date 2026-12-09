import { query } from '../db.js';

function clientIp(c) {
  const fwd = c.req.header('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return c.req.header('x-real-ip') || 'unknown';
}

export async function recordLoginAttempt(c, username, success) {
  const ip = clientIp(c);
  await query(
    `INSERT INTO login_attempts (ip, username, success) VALUES ($1, $2, $3)`,
    [ip, username || null, success],
  );
}

export async function loginRateLimited(c) {
  const ip = clientIp(c);
  const { rows } = await query(
    `SELECT COUNT(*)::int AS failures FROM login_attempts
     WHERE ip = $1 AND success = false AND attempted_at > now() - interval '15 minutes'`,
    [ip],
  );
  return rows[0].failures >= 10;
}