import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { setCookie, deleteCookie } from 'hono/cookie';
import { z } from 'zod';
import { query } from './db.js';
import { hashPassword, verifyPassword, assertPasswordPolicy } from './lib/password.js';
import {
  cookieName,
  createSession,
  destroySession,
  sessionCookieOptions,
  publicUser,
} from './lib/session.js';
import {
  canAccessKnowledge,
  canAccessExperience,
} from './lib/permissions.js';
import { authMiddleware, requireUser, requireRole } from './middleware/auth.js';
import { loginRateLimited, recordLoginAttempt } from './middleware/rateLimit.js';

export function createApp() {
  const app = new Hono();

  const allowedOrigin = process.env.CORS_ORIGIN || '';
  if (allowedOrigin) {
    app.use(
      '/api/*',
      cors({
        origin: allowedOrigin,
        credentials: true,
      }),
    );
  }

  app.use('/api/*', authMiddleware());

  app.get('/api/health', (c) => c.json({ ok: true, service: 'abadis-academy-api' }));

  app.get('/api/auth/me', (c) => {
    const user = c.get('user');
    if (!user) return c.json({ user: null });
    return c.json({ user });
  });

  app.post('/api/auth/login', async (c) => {
    if (await loginRateLimited(c)) {
      return c.json({ error: 'تعداد تلاش‌های ورود زیاد است. چند دقیقه بعد دوباره امتحان کنید.' }, 429);
    }
    let body;
    try {
      body = loginSchema.parse(await c.req.json());
    } catch {
      return c.json({ error: 'ورودی نامعتبر است.' }, 400);
    }
    const { rows } = await query(
      `SELECT id, username, password_hash, role, display_name, department_ids, position_ids, disabled_at
       FROM users WHERE lower(username) = lower($1)`,
      [body.username.trim()],
    );
    const row = rows[0];
    const ok = row && !row.disabled_at && await verifyPassword(body.password, row.password_hash);
    await recordLoginAttempt(c, body.username, !!ok);
    if (!ok) {
      return c.json({ error: 'نام کاربری یا رمز عبور نادرست است.' }, 401);
    }
    const token = await createSession(row.id);
    setCookie(c, cookieName(), token, sessionCookieOptions());
    return c.json({ user: publicUser(row) });
  });

  app.post('/api/auth/logout', requireUser(), async (c) => {
    await destroySession(c.get('sessionToken'));
    deleteCookie(c, cookieName(), { path: '/' });
    return c.json({ ok: true });
  });

  app.post('/api/auth/password', requireUser(), async (c) => {
    let body;
    try {
      body = passwordChangeSchema.parse(await c.req.json());
    } catch (e) {
      return c.json({ error: e.message || 'ورودی نامعتبر است.' }, 400);
    }
    try {
      assertPasswordPolicy(body.newPassword);
    } catch (e) {
      return c.json({ error: e.message }, 400);
    }
    const user = c.get('user');
    const { rows } = await query('SELECT password_hash FROM users WHERE id = $1', [user.id]);
    if (!rows[0] || !(await verifyPassword(body.currentPassword, rows[0].password_hash))) {
      return c.json({ error: 'رمز فعلی نادرست است.' }, 401);
    }
    const password_hash = await hashPassword(body.newPassword);
    await query('UPDATE users SET password_hash = $1, updated_at = now() WHERE id = $2', [
      password_hash,
      user.id,
    ]);
    return c.json({ ok: true });
  });

  /* ---------- knowledge ---------- */
  app.get('/api/knowledge/progress', requireUser(), async (c) => {
    const user = c.get('user');
    if (!canAccessKnowledge(user)) {
      return c.json({ error: 'دسترسی مجاز نیست.' }, 403);
    }
    const { rows } = await query(
      `SELECT position_id, instruction_viewed_at, video_seconds, completed_at, meta, updated_at
       FROM knowledge_progress WHERE user_id = $1`,
      [user.id],
    );
    return c.json({ progress: rows });
  });

  app.post('/api/knowledge/progress', requireUser(), async (c) => {
    const user = c.get('user');
    let body;
    try {
      body = progressSchema.parse(await c.req.json());
    } catch {
      return c.json({ error: 'ورودی نامعتبر است.' }, 400);
    }
    if (!canAccessKnowledge(user, body.positionId)) {
      return c.json({ error: 'دسترسی به این سمت مجاز نیست.' }, 403);
    }
    await query(
      `INSERT INTO knowledge_progress (user_id, position_id, instruction_viewed_at, video_seconds, completed_at, meta, updated_at)
       VALUES ($1, $2, COALESCE($3::timestamptz, now()), $4, $5, $6::jsonb, now())
       ON CONFLICT (user_id, position_id) DO UPDATE SET
         instruction_viewed_at = COALESCE(EXCLUDED.instruction_viewed_at, knowledge_progress.instruction_viewed_at),
         video_seconds = COALESCE(EXCLUDED.video_seconds, knowledge_progress.video_seconds),
         completed_at = COALESCE(EXCLUDED.completed_at, knowledge_progress.completed_at),
         meta = knowledge_progress.meta || EXCLUDED.meta,
         updated_at = now()`,
      [
        user.id,
        body.positionId,
        body.instructionViewed ? new Date().toISOString() : null,
        body.videoSeconds ?? null,
        body.completed ? new Date().toISOString() : null,
        JSON.stringify(body.meta || {}),
      ],
    );
    return c.json({ ok: true });
  });

  /* ---------- experience (read gate only; content stays static) ---------- */
  app.get('/api/experience/access', requireUser(), (c) => {
    const user = c.get('user');
    if (!canAccessExperience(user)) {
      return c.json({ allowed: false }, 403);
    }
    return c.json({ allowed: true });
  });

  /* ---------- hiring ---------- */
  app.post('/api/hiring/applications', requireUser(), async (c) => {
    const user = c.get('user');
    if (user.role !== 'applicant' && user.role !== 'admin') {
      return c.json({ error: 'فقط متقاضیان می‌توانند درخواست ثبت کنند.' }, 403);
    }
    let body;
    try {
      body = applicationSchema.parse(await c.req.json());
    } catch {
      return c.json({ error: 'ورودی نامعتبر است.' }, 400);
    }
    const { rows } = await query(
      `INSERT INTO applications (user_id, full_name, phone, email, position_interest, resume_text)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, status, created_at`,
      [
        user.id,
        body.fullName,
        body.phone,
        body.email || null,
        body.position || null,
        body.resume || null,
      ],
    );
    await query(
      `INSERT INTO interview_records (application_id, status, payload)
       VALUES ($1, 'placeholder', $2::jsonb)`,
      [rows[0].id, JSON.stringify({ message: 'AI interview not implemented' })],
    );
    return c.json({ application: rows[0] });
  });

  app.get('/api/hiring/applications', requireUser(), async (c) => {
    const user = c.get('user');
    if (user.role === 'admin') {
      const { rows } = await query(
        `SELECT a.id, a.user_id, u.username, a.full_name, a.phone, a.email, a.position_interest,
                a.status, a.created_at, a.updated_at
         FROM applications a JOIN users u ON u.id = a.user_id
         ORDER BY a.created_at DESC LIMIT 200`,
      );
      return c.json({ applications: rows });
    }
    if (user.role !== 'applicant') {
      return c.json({ error: 'دسترسی مجاز نیست.' }, 403);
    }
    const { rows } = await query(
      `SELECT id, full_name, phone, email, position_interest, status, created_at, updated_at
       FROM applications WHERE user_id = $1 ORDER BY created_at DESC`,
      [user.id],
    );
    return c.json({ applications: rows });
  });

  app.post('/api/hiring/quiz-results', requireUser(), async (c) => {
    const user = c.get('user');
    if (user.role !== 'applicant' && user.role !== 'admin') {
      return c.json({ error: 'دسترسی مجاز نیست.' }, 403);
    }
    let body;
    try {
      body = quizSchema.parse(await c.req.json());
    } catch {
      return c.json({ error: 'ورودی نامعتبر است.' }, 400);
    }
    const { rows } = await query(
      `INSERT INTO quiz_results (user_id, quiz_type, answers, result)
       VALUES ($1, $2, $3::jsonb, $4::jsonb)
       RETURNING id, created_at`,
      [user.id, body.quizType, JSON.stringify(body.answers || {}), JSON.stringify(body.result || {})],
    );
    return c.json({ quizResult: rows[0] });
  });

  app.post('/api/hiring/interviews/start', requireUser(), (c) => {
    return c.json(
      {
        status: 'coming_soon',
        message: 'مصاحبهٔ هوشمند هنوز فعال نیست.',
      },
      501,
    );
  });

  /* ---------- admin ---------- */
  app.get('/api/admin/users', requireRole('admin'), async (c) => {
    const { rows } = await query(
      `SELECT id, username, role, display_name, department_ids, position_ids, disabled_at, created_at
       FROM users ORDER BY created_at DESC`,
    );
    return c.json({
      users: rows.map((r) => ({
        ...publicUser(r),
        disabledAt: r.disabled_at,
        createdAt: r.created_at,
      })),
    });
  });

  app.post('/api/admin/users', requireRole('admin'), async (c) => {
    let body;
    try {
      body = adminCreateUserSchema.parse(await c.req.json());
    } catch (e) {
      return c.json({ error: e.message || 'ورودی نامعتبر است.' }, 400);
    }
    try {
      assertPasswordPolicy(body.password);
    } catch (e) {
      return c.json({ error: e.message }, 400);
    }
    const password_hash = await hashPassword(body.password);
    try {
      const { rows } = await query(
        `INSERT INTO users (username, password_hash, role, display_name, department_ids, position_ids)
         VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb)
         RETURNING id, username, role, display_name, department_ids, position_ids`,
        [
          body.username.trim(),
          password_hash,
          body.role,
          body.displayName || body.username,
          JSON.stringify(body.departmentIds || []),
          JSON.stringify(body.positionIds || []),
        ],
      );
      return c.json({ user: publicUser(rows[0]) }, 201);
    } catch (e) {
      if (e.code === '23505') return c.json({ error: 'نام کاربری تکراری است.' }, 409);
      throw e;
    }
  });

  app.patch('/api/admin/users/:id', requireRole('admin'), async (c) => {
    const id = c.req.param('id');
    let body;
    try {
      body = adminPatchUserSchema.parse(await c.req.json());
    } catch (e) {
      return c.json({ error: e.message || 'ورودی نامعتبر است.' }, 400);
    }
    if (body.password) {
      try {
        assertPasswordPolicy(body.password);
      } catch (e) {
        return c.json({ error: e.message }, 400);
      }
      const password_hash = await hashPassword(body.password);
      await query('UPDATE users SET password_hash = $1, updated_at = now() WHERE id = $2', [
        password_hash,
        id,
      ]);
    }
    if (body.disabled === true) {
      await query('UPDATE users SET disabled_at = now(), updated_at = now() WHERE id = $1', [id]);
      await query('DELETE FROM sessions WHERE user_id = $1', [id]);
    } else if (body.disabled === false) {
      await query('UPDATE users SET disabled_at = NULL, updated_at = now() WHERE id = $1', [id]);
    }
    if (body.displayName != null) {
      await query('UPDATE users SET display_name = $1, updated_at = now() WHERE id = $2', [
        body.displayName,
        id,
      ]);
    }
    if (body.role) {
      await query('UPDATE users SET role = $1, updated_at = now() WHERE id = $2', [body.role, id]);
    }
    if (body.departmentIds) {
      await query('UPDATE users SET department_ids = $1::jsonb, updated_at = now() WHERE id = $2', [
        JSON.stringify(body.departmentIds),
        id,
      ]);
    }
    if (body.positionIds) {
      await query('UPDATE users SET position_ids = $1::jsonb, updated_at = now() WHERE id = $2', [
        JSON.stringify(body.positionIds),
        id,
      ]);
    }
    const { rows } = await query(
      `SELECT id, username, role, display_name, department_ids, position_ids, disabled_at FROM users WHERE id = $1`,
      [id],
    );
    if (!rows[0]) return c.json({ error: 'کاربر یافت نشد.' }, 404);
    return c.json({
      user: { ...publicUser(rows[0]), disabledAt: rows[0].disabled_at },
    });
  });

  return app;
}

const loginSchema = z.object({
  username: z.string().min(1).max(64),
  password: z.string().min(1).max(200),
});

const passwordChangeSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).max(200),
});

const progressSchema = z.object({
  positionId: z.string().min(1).max(120),
  instructionViewed: z.boolean().optional(),
  videoSeconds: z.number().int().min(0).optional(),
  completed: z.boolean().optional(),
  meta: z.record(z.unknown()).optional(),
});

const applicationSchema = z.object({
  fullName: z.string().min(2).max(200),
  phone: z.string().min(8).max(40),
  email: z.string().email().max(200).optional().or(z.literal('')),
  position: z.string().max(120).optional(),
  resume: z.string().max(20000).optional(),
});

const quizSchema = z.object({
  quizType: z.string().min(1).max(40),
  answers: z.record(z.unknown()).optional(),
  result: z.record(z.unknown()).optional(),
});

const adminCreateUserSchema = z.object({
  username: z.string().min(2).max(64),
  password: z.string().min(8).max(200),
  role: z.enum(['admin', 'employee', 'applicant']),
  displayName: z.string().max(200).optional(),
  departmentIds: z.array(z.string()).optional(),
  positionIds: z.array(z.string()).optional(),
});

const adminPatchUserSchema = z.object({
  password: z.string().min(8).max(200).optional(),
  disabled: z.boolean().optional(),
  displayName: z.string().max(200).optional(),
  role: z.enum(['admin', 'employee', 'applicant']).optional(),
  departmentIds: z.array(z.string()).optional(),
  positionIds: z.array(z.string()).optional(),
});