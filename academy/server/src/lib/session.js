import crypto from 'node:crypto';
import { query } from '../db.js';

const COOKIE_NAME = 'academy_session';
const TTL_MS = 7 * 24 * 60 * 60 * 1000;

function sha256(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function cookieName() {
  return COOKIE_NAME;
}

export function sessionCookieOptions() {
  const secure = process.env.COOKIE_SECURE !== 'false'
    && process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure,
    sameSite: 'Lax',
    path: '/',
    maxAge: TTL_MS / 1000,
  };
}

export async function createSession(userId) {
  const token = crypto.randomBytes(32).toString('base64url');
  const tokenHash = sha256(token);
  const expires = new Date(Date.now() + TTL_MS);
  await query(
    `INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, $3)`,
    [tokenHash, userId, expires.toISOString()],
  );
  return token;
}

export async function destroySession(token) {
  if (!token) return;
  await query('DELETE FROM sessions WHERE token_hash = $1', [sha256(token)]);
}

export async function destroyAllSessions(userId) {
  await query('DELETE FROM sessions WHERE user_id = $1', [userId]);
}

export async function findSessionUser(token) {
  if (!token) return null;
  const { rows } = await query(
    `SELECT u.id, u.username, u.role, u.display_name, u.department_ids, u.position_ids, u.disabled_at
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [sha256(token)],
  );
  const row = rows[0];
  if (!row || row.disabled_at) return null;
  return publicUser(row);
}

export function publicUser(row) {
  return {
    id: row.id,
    username: row.username,
    role: row.role,
    displayName: row.display_name || row.username,
    departmentIds: row.department_ids || [],
    positionIds: row.position_ids || [],
  };
}

export function getTokenFromCookie(cookieHeader) {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const [k, ...v] = part.trim().split('=');
    if (k === COOKIE_NAME) return decodeURIComponent(v.join('='));
  }
  return null;
}