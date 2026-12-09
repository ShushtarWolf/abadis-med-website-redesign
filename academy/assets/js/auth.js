/**
 * PROTOTYPE AUTH — not secure. Credentials ship in this file for demo only.
 * Production: Liara Node service (see academy/server/) with httpOnly JWT cookies.
 */
(() => {
  const STORAGE_KEY = 'abadis-academy-session';
  /** @type {Array<{username:string,password:string,role:string,displayName?:string,departmentIds?:string[],positionIds?:string[]}>} */
  const DEMO_USERS = [
    {
      username: 'admin',
      password: 'admin-demo',
      role: 'admin',
      displayName: 'مدیر آکادمی (نمونه)',
    },
    {
      username: 'employee',
      password: 'employee-demo',
      role: 'employee',
      displayName: 'کارمند (نمونه)',
      departmentIds: ['quality'],
      positionIds: ['sample-qc-operator', 'sample-production-operator'],
    },
    {
      username: 'applicant',
      password: 'applicant-demo',
      role: 'applicant',
      displayName: 'متقاضی (نمونه)',
    },
  ];

  function session() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function login(username, password) {
    const u = DEMO_USERS.find(
      (x) => x.username === username.trim() && x.password === password,
    );
    if (!u) return { ok: false, error: 'نام کاربری یا رمز عبور نادرست است.' };
    const payload = {
      username: u.username,
      role: u.role,
      displayName: u.displayName || u.username,
      departmentIds: u.departmentIds || [],
      positionIds: u.positionIds || [],
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return { ok: true, session: payload };
  }

  function logout() {
    sessionStorage.removeItem(STORAGE_KEY);
  }

  function canAccess(area, ctx = {}) {
    const s = session();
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

  function rootPrefix() {
    const r = document.body?.dataset?.academyRoot;
    return typeof r === 'string' ? r : '';
  }

  function requireAuth(area, ctx) {
    const s = session();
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
    canAccess,
    requireAuth,
    demoAccountsHelp:
      'حساب‌های نمایشی (نام کاربری / رمز): مدیر admin و admin-demo — کارمند employee و employee-demo — متقاضی applicant و applicant-demo',
  };
})();