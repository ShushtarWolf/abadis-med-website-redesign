/* Abadis Academy — shared chrome: theme, header scroll, mobile menu */
(() => {
  const root = document.documentElement;
  const KEY = 'abadis-theme';
  const THEMES = ['light', 'dark', 'noir'];
  const header = document.getElementById('header');
  const toggle = document.querySelector('.theme-toggle');
  const NAMES = {
    light: 'روشن', dark: 'تیره', noir: 'نوآر',
    label(cur, next) { return `حالت نمایش: ${cur} — تغییر به ${next}`; },
  };
  const nextOf = (t) => THEMES[(THEMES.indexOf(t) + 1) % THEMES.length];
  const pressedOf = (t) => (t === 'dark' ? 'true' : t === 'noir' ? 'mixed' : 'false');

  function setTheme(t, save) {
    if (!THEMES.includes(t)) t = 'light';
    root.dataset.theme = t;
    if (save) { try { localStorage.setItem(KEY, t); } catch (_) {} }
    if (toggle) {
      const label = NAMES.label(NAMES[t], NAMES[nextOf(t)]);
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
      toggle.setAttribute('aria-pressed', pressedOf(t));
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === 'light' ? '#e8f3f3' : t === 'dark' ? '#061719' : '#0a0a12';
  }
  setTheme(root.dataset.theme || 'light', false);
  if (toggle) toggle.addEventListener('click', () => setTheme(nextOf(root.dataset.theme || 'light'), true));

  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const btn = header.querySelector('.menu-btn');
    const nav = header.querySelector('.nav');
    if (btn && nav) {
      btn.addEventListener('click', () => {
        const open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
        header.classList.toggle('open', !open);
      });
    }
  }

  window.AbadisAcademyShell = {
    base() {
      const el = document.querySelector('script[data-academy-base]');
      if (el) return el.getAttribute('data-academy-base') || './';
      return './';
    },
    renderUserbar(slot) {
      if (!slot || !window.AbadisAcademyAuth) return;
      const s = window.AbadisAcademyAuth.session();
      if (!s) {
        slot.innerHTML = `<a class="btn btn-primary" style="min-height:38px;padding:8px 16px;font-size:.85rem" href="${this.base()}login.html">ورود</a>`;
        return;
      }
      slot.innerHTML = `<span class="ac-userbar" title="${s.username}">${s.displayName || s.username}</span>
        <button type="button" class="btn btn-ghost" style="min-height:38px;padding:8px 14px;font-size:.85rem" data-ac-logout>خروج</button>`;
      slot.querySelector('[data-ac-logout]')?.addEventListener('click', async () => {
        await window.AbadisAcademyAuth.logout();
        location.href = `${this.base()}login.html`;
      });
    },
  };
})();