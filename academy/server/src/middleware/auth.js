import { getCookie } from 'hono/cookie';
import { cookieName, findSessionUser } from '../lib/session.js';

export function authMiddleware() {
  return async (c, next) => {
    const token = getCookie(c, cookieName());
    c.set('user', token ? await findSessionUser(token) : null);
    c.set('sessionToken', token || null);
    await next();
  };
}

export function requireUser() {
  return async (c, next) => {
    if (!c.get('user')) {
      return c.json({ error: 'احراز هویت لازم است.' }, 401);
    }
    await next();
  };
}

export function requireRole(...roles) {
  return async (c, next) => {
    const user = c.get('user');
    if (!user) return c.json({ error: 'احراز هویت لازم است.' }, 401);
    if (!roles.includes(user.role)) {
      return c.json({ error: 'دسترسی مجاز نیست.' }, 403);
    }
    await next();
  };
}