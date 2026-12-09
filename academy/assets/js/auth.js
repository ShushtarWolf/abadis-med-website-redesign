/**
 * Abadis Academy auth — server session cookie (httpOnly).
 */
(() => {
  /** @type {object | null} */
  let cache = null;
  /** @type {Promise<object|null> | null} */
  let inflight = null;

  function rootPrefix() {
    const r = document.body?.dataset?.academyRoot;
    return typeof r === 'string' ? r : '';
  }

  async function refreshMe() {
    if (!window.AbadisAcademyApi) return null;
    if (inflight) return inflight;
    inflight = (async () => {
      const { ok, data } = await window.AbadisAcademyApi.api('/api/auth/me');
      cache = ok && data?.user ? data.user : null;
      inflight = null;
      document.dispatchEvent(new CustomEvent('academy-auth', { detail: cache }));
      return cache;
    })();
    return inflight;
  }

  function session() {
    return cache;
  }

  async function ensureSession() {
    if (cache) return cache;
    return refreshMe();
  }

  async function login(username, password) {
    const { ok, data, status } = await window.AbadisAcademyApi.api('/api/auth/login', {
      method: 'POST',
      body: { username, password },
    });
    if (!ok) {
      return {
        ok: false,
        error: data?.error || (status === 429
          ? 'تعداد تلاش‌ها زیاد است.'
          : 'نام کاربری یا رمز عبور نادرست است.'),
      };
    }
    cache = data.user;
    document.dispatchEvent(new CustomEvent('academy-auth', { detail: cache }));
    return { ok: true, session: cache };
  }

  async function logout() {
    try {
      await window.AbadisAcademyApi.api('/api/auth/logout', { method: 'POST' });
    } catch (_) {}
    cache = null;
    document.dispatchEvent(new CustomEvent('academy-auth', { detail: null }));
  }

  function canAccess(area, ctx = {}) {
    const s = cache;
    if (!s) return false;
    if (s.role === 'admin') return true;
    if (area === 'hiring') return true;
    if (s.role === 'applicant') return area === 'hiring';
    if (area === 'knowledge') {
      if (s.role !== 'employee') return false;
      const posId = ctx.positionId;
      if (!posId) return true;
      if (s.positionIds?.length) return s.positionIds.includes(posId);
      return true;
    }
    if (area === 'experience') return s.role === 'employee';
    return false;
  }

  async function requireAuth(area, ctx) {
    const s = await ensureSession();
    if (!s) {
      const next = encodeURIComponent(location.pathname + location.search);
      location.href = `${rootPrefix()}login.html?next=${next}`;
      return false;
    }
    if (!canAccess(area, ctx)) {
      location.href = `${rootPrefix()}index.html#access-denied`;
      return false;
    }
    return true;
  }

  window.AbadisAcademyAuth = {
    login,
    logout,
    session,
    ensureSession,
    refreshMe,
    canAccess,
    requireAuth,
    demoAccountsHelp:
      'حساب‌های پیش‌نمایش: admin و admin-demo — employee و employee-demo — applicant و applicant-demo',
  };

  document.addEventListener('DOMContentLoaded', () => {
    refreshMe();
  });
})();