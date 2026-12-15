/* Abadis Med redesign — shared behaviour.
   Theme toggle (light/dark/noir, persisted), transparent header, mobile menu,
   mosaic (square-grid) video, lightbox, scroll reveal, CSR background fade.
   Deliberately NO mousemove / hover-driven motion. */
(() => {
  const root = document.documentElement;
  const KEY = 'abadis-theme';
  const THEMES = ['light', 'dark', 'noir'];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- theme ----------
     One compact button (left corner of the header) cycles light → dark → noir.
     The new theme is revealed as a growing circle from the button (View
     Transitions API); browsers without it get a soft crossfade.
     Choice persists in localStorage; ?theme= in the URL still works. */
  const header = document.getElementById('header');
  const toggle = document.querySelector('.theme-toggle');
  const langCode = ((root.lang || 'fa').toLowerCase().startsWith('ar')) ? 'ar'
    : ((root.lang || 'fa').toLowerCase().startsWith('en')) ? 'en' : 'fa';
  const THEME_COPY = {
    fa: { light: 'روشن', dark: 'تیره', noir: 'نوآر',
      label: (cur, next) => 'حالت نمایش: ' + cur + ' — تغییر به ' + next },
    en: { light: 'Light', dark: 'Dark', noir: 'Noir',
      label: (cur, next) => 'Display mode: ' + cur + ' — switch to ' + next },
    ar: { light: 'فاتح', dark: 'داكن', noir: 'نوير',
      label: (cur, next) => 'وضع العرض: ' + cur + ' — التغيير إلى ' + next },
  };
  const NAMES = THEME_COPY[langCode];
  const nextOf = (t) => THEMES[(THEMES.indexOf(t) + 1) % THEMES.length];
  const pressedOf = (t) => (t === 'dark' ? 'true' : t === 'noir' ? 'mixed' : 'false');
  function setTheme(t, save) {
    if (!THEMES.includes(t)) t = 'light';
    root.dataset.theme = t;
    if (save) { try { localStorage.setItem(KEY, t); } catch (_) {} }
    if (toggle) {
      const label = NAMES.label(NAMES[t], NAMES[nextOf(t)]);
      toggle.setAttribute('aria-label', label); toggle.title = label;
      toggle.setAttribute('aria-pressed', pressedOf(t));
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === 'light' ? '#e8f3f3' : t === 'dark' ? '#061719' : '#0a0a12';
    document.dispatchEvent(new CustomEvent('themechange', { detail: t }));
  }
  setTheme(root.dataset.theme || 'light', false);
  /* Nothing saved: follow the system. A saved light/dark/noir choice wins,
     including a choice made with ?theme=. Do not write the system value,
     so a later OS change still applies until the visitor toggles. */
  try {
    const scheme = matchMedia('(prefers-color-scheme: dark)');
    const onScheme = () => {
      let saved = null;
      try { saved = localStorage.getItem(KEY); } catch (_) {}
      if (saved === 'light' || saved === 'dark' || saved === 'noir') return;
      setTheme(scheme.matches ? 'dark' : 'light', false);
      tone();
    };
    if (scheme.addEventListener) scheme.addEventListener('change', onScheme);
  } catch (_) {}
  if (toggle) toggle.addEventListener('click', () => {
    const next = nextOf(root.dataset.theme || 'light');
    toggle.classList.remove('spin'); void toggle.offsetWidth; toggle.classList.add('spin');
    if (reduce) { setTheme(next, true); return; }
    if (document.startViewTransition) {
      const r = toggle.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const vt = document.startViewTransition(() => { setTheme(next, true); tone(); });
      vt.ready.then(() => {
        root.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + end + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 750, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' });
      }).catch(() => {});
    } else {
      root.classList.add('theme-fade');
      setTheme(next, true);
      setTimeout(() => root.classList.remove('theme-fade'), 550);
    }
  });

  /* ---------- game button (Angry Bags) ----------
     Injected once here so every page sharing this header gets it. The link is
     resolved relative to this script's own URL (…/assets/js/site.js → site root),
     so it works on GitHub Pages, githack and any sub-folder. */
  (() => {
    const hdr = document.getElementById('header');
    if (!hdr || hdr.querySelector('.play-btn')) return;
    const me = document.querySelector('script[src*="assets/js/site.js"]');
    const base = me ? new URL('../../', me.src).href : new URL('./', location.href).href;
    const l = (root.lang || 'fa').slice(0, 2);
    const code = l === 'en' ? 'en' : l === 'ar' ? 'ar' : 'fa';
    const label = { fa: 'بازی', en: 'Play', ar: 'العب' }[code];
    const title = { fa: 'بازی کیسه‌های خشمگین', en: 'Play Angry Bags', ar: 'العب الأكياس الغاضبة' }[code];
    const href = base + 'seed-slingshot/?lang=' + code;
    const icon = '<svg class="pb-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 3v7a5 5 0 0 0 10 0V3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M12 15v6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="12" cy="8.6" rx="2.6" ry="3" fill="currentColor"/><path d="M9.6 6.6h4.8" stroke="var(--pb-bg,#066163)" stroke-width="1.2"/></svg>';
    const a = document.createElement('a');
    a.className = 'play-btn'; a.href = href; a.title = title; a.setAttribute('aria-label', title);
    a.dataset.track = 'game_open';
    a.innerHTML = icon + '<span class="pb-label">' + label + '</span>';
    const anchor = hdr.querySelector('.lang-switch') || hdr.querySelector('.theme-toggle');
    hdr.insertBefore(a, anchor);
    const nav = hdr.querySelector('.nav');
    if (nav) {
      const m = document.createElement('a');
      m.className = 'nav-play'; m.href = href; m.innerHTML = icon + '<span>' + title + '</span>';
      nav.appendChild(m);
    }
  })();

  /* ---------- header ----------
     Transparent in every theme. `.scrolled` only fades in an untinted blur;
     `.on-light` (light theme only) switches the ink + logo to teal while the
     bar sits over light content, and back to white over dark bands. */
  const DARK = '.hero, .page-hero, .deep, .site-footer, .cta-band, .media-frame, .product-visual, [data-tone="dark"]';
  const zones = header ? [...header.querySelectorAll('.logo, .nav, .menu-btn, .theme-toggle, .lang-switch')] : [];
  const isLightAt = (x, y) => {
    const el = document.elementsFromPoint(x, y).find((n) => !header.contains(n));
    return !!el && !el.closest(DARK);
  };
  /* Each part of the bar (logo, menu, buttons) picks its own ink from what is
     directly underneath it, so nothing turns white-on-mint or teal-on-teal. */
  function tone() {
    if (!header) return;
    const film = document.getElementById('film');
    /* When the bag page owns header-over-film, skip so we do not double-apply. */
    if (window.ABADIS_BAG_FILM_HEADER && document.body.classList.contains('page-bag') && film && film.getBoundingClientRect().bottom > 72) {
      return;
    }
    if (!window.ABADIS_BAG_FILM_HEADER && document.body.classList.contains('page-bag') && film) {
      const fr = film.getBoundingClientRect();
      if (fr.bottom > 72) {
        zones.forEach((z) => z.classList.remove('on-light'));
        return;
      }
    }
    const light = (root.dataset.theme || 'light') === 'light';
    const mobileMenu = menuBtnVisible();
    zones.forEach((z) => {
      let on = false;
      if (light && !(z.classList.contains('nav') && mobileMenu)) {
        const r = z.getBoundingClientRect();
        if (r.width && r.height) {
          const y = r.top + r.height / 2;
          const xs = z.classList.contains('nav') ? [r.left + r.width * .15, r.left + r.width * .5, r.left + r.width * .85] : [r.left + r.width / 2];
          on = xs.filter((x) => isLightAt(x, y)).length * 2 > xs.length;
        }
      }
      z.classList.toggle('on-light', on);
    });
  }
  function menuBtnVisible() {
    const m = header && header.querySelector('.menu-btn');
    return !!m && getComputedStyle(m).display !== 'none';
  }
  if (header) {
    let ticking = false;
    const on = () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const film = document.getElementById('film');
        const heroUp = document.body.classList.contains('page-bag') && film && film.getBoundingClientRect().bottom > 72;
        if (!(window.ABADIS_BAG_FILM_HEADER && heroUp)) {
          header.classList.toggle('scrolled', scrollY > 24 && !heroUp);
        }
        if (!header.classList.contains('open')) {
          header.querySelectorAll('.nav-item.open').forEach((el) => {
            el.classList.remove('open');
            const t = el.querySelector('.nav-parent');
            if (t) t.setAttribute('aria-expanded', 'false');
          });
          const ae = document.activeElement;
          if (ae && header.contains(ae) && ae.closest('.nav-item')) ae.blur();
        }
        tone();
      });
    };
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    document.addEventListener('themechange', on);
    addEventListener('load', on);
    on();
  }
  const menuBtn = document.querySelector('.menu-btn');
  if (menuBtn && header) {
    const setOpen = (open) => {
      header.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      if (!open) header.querySelectorAll('.nav-item.open').forEach((el) => {
        el.classList.remove('open');
        const t = el.querySelector('.nav-parent');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    };
    menuBtn.addEventListener('click', () => setOpen(!header.classList.contains('open')));
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      if (getComputedStyle(menuBtn).display !== 'none') return;
      header.querySelectorAll('.nav-item.has-sub').forEach((item) => {
        const parent = item.querySelector('.nav-parent');
        if (!parent) return;
        const focused = item.contains(document.activeElement);
        if (focused || parent.getAttribute('aria-expanded') === 'true') {
          parent.setAttribute('aria-expanded', 'false');
          item.classList.remove('open');
          item.classList.add('nav-dismissed');
          if (focused) parent.focus();
        }
      });
    });
    document.addEventListener('click', (e) => { if (!header.contains(e.target)) setOpen(false); });
  }

  /* About-group (and any .nav-item.has-sub): toggle on click for touch / mobile hamburger */
  document.querySelectorAll('.nav-item.has-sub > .nav-parent').forEach((parent) => {
    if (!parent.querySelector('.nav-caret')) {
      parent.insertAdjacentHTML('beforeend', '<svg class="nav-caret" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false"><path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>');
    }
    const item = parent.parentElement;
    parent.addEventListener('click', (e) => {
      const mobile = menuBtn && getComputedStyle(menuBtn).display !== 'none';
      if (!mobile && matchMedia('(hover: hover) and (pointer: fine)').matches) return; /* desktop hover */
      e.preventDefault();
      const willOpen = !item.classList.contains('open');
      item.parentElement.querySelectorAll('.nav-item.open').forEach((el) => {
        if (el !== item) {
          el.classList.remove('open');
          const t = el.querySelector('.nav-parent');
          if (t) t.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('open', willOpen);
      parent.setAttribute('aria-expanded', String(willOpen));
    });
  });

  /* Desktop: aria-expanded follows hover and keyboard focus. Esc (above) closes. */
  const desktopNav = () => menuBtn && getComputedStyle(menuBtn).display === 'none';
  document.querySelectorAll('.nav-item.has-sub').forEach((item) => {
    const parent = item.querySelector(':scope > .nav-parent') || item.querySelector('.nav-parent');
    if (!parent) return;
    const sync = (open) => parent.setAttribute('aria-expanded', open ? 'true' : 'false');
    item.addEventListener('mouseenter', () => {
      if (!desktopNav()) return;
      item.classList.remove('nav-dismissed');
      sync(true);
    });
    item.addEventListener('mouseleave', () => {
      if (!desktopNav()) return;
      item.classList.remove('nav-dismissed');
      sync(false);
    });
    item.addEventListener('focusin', () => {
      if (!desktopNav() || item.classList.contains('nav-dismissed')) return;
      sync(true);
    });
    item.addEventListener('focusout', (e) => {
      if (!desktopNav() || item.contains(e.relatedTarget)) return;
      sync(false);
    });
  });

  /* ---------- scroll reveal ----------
     Fail-safe: IntersectionObserver is only the fast path. Some WebKit
     builds (iOS Safari / in-app browsers, overflow-x:clip on html/body) skip
     callbacks, which left every card below the first screen at opacity 0
     ("only the first few images load"). So we also reveal on scroll/resize,
     whenever a paged list shows more items, and reveal everything if the
     observer never fires at all. */
  const rev = document.querySelectorAll('.reveal');
  let ioFired = false;
  const revealAll = () => rev.forEach((e) => e.classList.add('in'));
  const showInView = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight || 0;
    rev.forEach((e) => {
      if (e.classList.contains('in')) return;
      const r = e.getBoundingClientRect();
      if (!r.width && !r.height) return; // display:none (paged / filtered out)
      // anything in view or already scrolled past
      if (r.top < vh * 1.05) e.classList.add('in');
    });
  };
  window.__abadisShowInView = showInView;
  if (reduce || !('IntersectionObserver' in window)) revealAll();
  else {
    // Percentage rootMargin throws on older WebKit.
    let io = null;
    const cb = (en) => en.forEach((x) => {
      ioFired = true;
      if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
    });
    try { io = new IntersectionObserver(cb, { rootMargin: '0px 0px -8% 0px' }); }
    catch (err) {
      try { io = new IntersectionObserver(cb, { rootMargin: '0px 0px -40px 0px' }); }
      catch (err2) { io = null; revealAll(); }
    }
    if (io) {
      rev.forEach((e) => io.observe(e));
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { ticking = false; showInView(); });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      window.addEventListener('load', showInView, { once: true });
      requestAnimationFrame(showInView);
      setTimeout(showInView, 400);
      // observer never delivered a single entry: it is broken here, show all
      setTimeout(() => { if (!ioFired) revealAll(); }, 2500);
    }
  }

  /* sustainability counters — final value is already in the element */
  document.querySelectorAll('[data-sdg-count]').forEach((el) => {
    const to = parseFloat(el.getAttribute('data-sdg-count'));
    if (!isFinite(to)) return;
    const lang = document.documentElement.lang || '';
    const loc = lang.startsWith('en') ? 'en' : (lang.startsWith('ar') ? 'ar-EG' : 'fa-IR');
    const fmt = (n) => n.toLocaleString(loc, { maximumFractionDigits: 0, useGrouping: false });
    if (reduce) { el.textContent = fmt(to); return; }
    el.textContent = fmt(to);
    const dur = 1100;
    const tick = (t0) => (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(to * e));
      if (p < 1) requestAnimationFrame(tick(t0));
    };
    const start = () => requestAnimationFrame((now) => requestAnimationFrame(tick(now)));
    if (!('IntersectionObserver' in window)) { start(); return; }
    const cio = new IntersectionObserver((ents) => {
      if (!ents.some((x) => x.isIntersecting)) return;
      cio.disconnect();
      start();
    }, { threshold: 0.35 });
    cio.observe(el.closest('.sdg-stat') || el);
  });

  /* ---------- mosaic video (مربع مربعی) ----------
     The <video> is decoded off-screen; every frame is sampled down to a
     grid (one pixel per tile) and redrawn as crisp square tiles with a
     thin gap. On load the tiles resolve from coarse to fine; while the
     hero scrolls away they grow coarse again. Scroll-driven only. */
  /* Square-tile rendering is retired site-wide (Siamak, Oct 2026): any leftover .mosaic host just
     plays its video plainly. Flip to true to bring the tiles back. */
  const MOSAIC_TILES = false;
  function mosaic(host) {
    const video = host.querySelector('video');
    if (!MOSAIC_TILES) {
      host.classList.add('no-canvas');
      if (video) { if (reduce) { video.removeAttribute('autoplay'); video.pause(); } else video.play().catch(() => {}); }
      return;
    }
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx || !video) { host.classList.add('no-canvas'); return; }
    host.appendChild(canvas);
    const small = document.createElement('canvas');
    const sctx = small.getContext('2d');
    const poster = new Image();
    poster.src = video.getAttribute('poster') || '';
    const fine = Number(host.dataset.tile || 12);
    let W = 0, H = 0, dpr = 1, gap = '#062a2c', visible = true, t0 = performance.now();
    const patterns = new Map();

    function readGap() {
      gap = getComputedStyle(root).getPropertyValue('--mosaic-gap').trim() || '#062a2c';
      patterns.clear();
    }
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = Math.round(host.clientWidth * dpr); H = Math.round(host.clientHeight * dpr);
      canvas.width = W; canvas.height = H;
    }
    function pattern(t) {
      const k = t;
      if (patterns.has(k)) return patterns.get(k);
      const p = document.createElement('canvas'); p.width = p.height = t;
      const g = p.getContext('2d');
      const gw = Math.max(1, Math.round(t * 0.1));
      g.fillStyle = gap; g.fillRect(0, 0, t, t); g.clearRect(0, 0, t - gw, t - gw);
      const pat = ctx.createPattern(p, 'repeat'); patterns.set(k, pat); return pat;
    }
    function tileNow() {
      const mobile = host.clientWidth < 700;
      const base = mobile ? Math.max(7, fine - 4) : fine;
      let intro = 1;
      if (!reduce) intro = Math.min(1, (performance.now() - t0) / 1800);
      const ease = 1 - Math.pow(1 - intro, 3);
      let tile = base + (base * 5) * (1 - ease);          // coarse → fine on load
      const r = host.getBoundingClientRect();
      const out = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
      if (!reduce) tile += base * 2.5 * out;                 // coarser as hero scrolls away
      return Math.max(4, Math.round(tile * dpr));
    }
    function draw() {
      const src = video.readyState >= 2 ? video : (poster.complete && poster.naturalWidth ? poster : null);
      if (!src || !W) return;
      const sw = src.videoWidth || src.naturalWidth, sh = src.videoHeight || src.naturalHeight;
      const t = tileNow();
      const cols = Math.ceil(W / t), rows = Math.ceil(H / t);
      // cover-crop source to canvas aspect
      const ca = (cols * t) / (rows * t), sa = sw / sh;
      let cx = 0, cy = 0, cw = sw, ch = sh;
      if (sa > ca) { cw = sh * ca; cx = (sw - cw) / 2; } else { ch = sw / ca; cy = (sh - ch) / 2; }
      if (small.width !== cols || small.height !== rows) { small.width = cols; small.height = rows; }
      sctx.drawImage(src, cx, cy, cw, ch, 0, 0, cols, rows);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(small, 0, 0, cols, rows, 0, 0, cols * t, rows * t);
      ctx.fillStyle = pattern(t);
      ctx.fillRect(0, 0, W, H);
    }
    function loop() {
      if (visible) draw();
      requestAnimationFrame(loop);
    }
    readGap(); size();
    poster.addEventListener('load', draw); video.addEventListener('loadeddata', draw);
    addEventListener('resize', size);
    document.addEventListener('themechange', readGap);
    new IntersectionObserver((en) => {
      visible = en[0].isIntersecting;
      if (visible) video.play().catch(() => {}); else video.pause();
    }).observe(host);
    if (reduce) { video.removeAttribute('autoplay'); video.pause(); video.addEventListener('loadeddata', draw); poster.onload = draw; }
    else video.play().catch(() => {});
    loop();
  }
  document.querySelectorAll('.mosaic').forEach(mosaic);

  /* Background <video>: iOS Low Power Mode rejects autoplay and paints a native
     play button on the paused box. Hide that box until playback actually starts
     (CSS .is-playing) and keep the poster on the parent. */
  (function () {
    var vids = Array.prototype.slice.call(document.querySelectorAll('video:not([controls])'));
    function photoBg(el) {
      return /url\(/i.test(getComputedStyle(el).backgroundImage || '');
    }
    function decorative(v) {
      if (v.classList.contains('wp-video-shortcode')) return false;
      if (v.closest('.wp-video, .mejs-mediaelement, .mejs-container')) return false;
      return true;
    }
    function arm(v) {
      var hero = v.closest('.about-hero, .page-hero, .co-hero, .careers-hero');
      function on() {
        v.classList.add('is-playing');
        if (hero) hero.classList.add('has-playing-video');
      }
      function off() {
        v.classList.remove('is-playing');
        if (hero) hero.classList.remove('has-playing-video');
      }
      v.addEventListener('playing', on);
      v.addEventListener('timeupdate', function () {
        if (!v.paused && v.currentTime > 0) on();
      });
      v.addEventListener('pause', off);
      v.addEventListener('ended', off);
      v.addEventListener('emptied', off);
      if (!v.paused && v.readyState >= 2) on();
    }
    function tryPlay(v) {
      if (reduce || !decorative(v)) return;
      if (!v.autoplay && !v.hasAttribute('autoplay')) return;
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
      v.removeAttribute('controls');
      var pending = v.play();
      if (pending && pending.catch) pending.catch(function () {
        v.classList.remove('is-playing');
        var hero = v.closest('.about-hero, .page-hero, .co-hero, .careers-hero');
        if (hero) hero.classList.remove('has-playing-video');
      });
    }
    vids.forEach(function (v) {
      var poster = v.getAttribute('poster');
      var parent = v.parentElement;
      if (poster && parent && !parent.closest('.about-hero, .page-hero, .co-hero, .careers-hero') && !photoBg(parent)) {
        parent.style.backgroundImage = 'url("' + poster.replace(/"/g, '') + '")';
        parent.style.backgroundSize = 'cover';
        parent.style.backgroundPosition = 'center';
        parent.style.backgroundRepeat = 'no-repeat';
      }
      arm(v);
      tryPlay(v);
    });
    if (reduce || !vids.length) return;
    function kick() { vids.forEach(tryPlay); }
    ['touchstart', 'click', 'scroll'].forEach(function (ev) {
      document.addEventListener(ev, kick, { passive: true, once: true });
    });
  })();

  /* ---------- CSR background: fade in once the painting is decoded ---------- */
  const csr = document.querySelector('.csr-bg');
  if (csr) {
    const img = new Image();
    img.src = csr.dataset.src;
    const show = () => requestAnimationFrame(() => requestAnimationFrame(() => csr.classList.add('shown')));
    (img.decode ? img.decode() : Promise.reject()).then(show, () => { img.onload = show; if (img.complete) show(); });
  }

  /* ---------- lightbox (click / keyboard / swipe) ---------- */
  const lb = document.getElementById('lightbox');
  if (lb) {
    const img = lb.querySelector('img'), cap = lb.querySelector('figcaption'), cnt = lb.querySelector('.lb-count');
    let items = [], idx = 0, last = null;
    const fa = (n) => n.toLocaleString('fa-IR');
    const show = (i) => {
      idx = (i + items.length) % items.length;
      const a = items[idx], alt = (a.querySelector('img') || {}).alt || '';
      img.src = a.getAttribute('href'); img.alt = alt; cap.textContent = alt;
      cnt.textContent = fa(idx + 1) + ' / ' + fa(items.length);
    };
    const open = (a) => {
      items = [...document.querySelectorAll('[data-gallery="' + a.dataset.gallery + '"]')];
      last = document.activeElement; lb.hidden = false; lb.classList.add('open');
      document.body.classList.add('lb-lock'); show(items.indexOf(a)); lb.querySelector('.lb-close').focus();
    };
    const close = () => { lb.classList.remove('open'); lb.hidden = true; document.body.classList.remove('lb-lock'); if (last) last.focus(); };
    document.querySelectorAll('[data-gallery]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); open(a); }));
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', () => show(idx - 1));
    lb.querySelector('.lb-next').addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') show(idx - 1); else if (e.key === 'ArrowLeft') show(idx + 1);
    });
    let sx = null, sy = 0;
    lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) show(idx + (dx > 0 ? 1 : -1));
    });
  }

  /* ---------- forms: POST to configurable endpoint, mailto fallback ----------
     Validation is done here (form.noValidate) so multi-step forms (careers)
     never fail silently: the first step with a missing/invalid field is opened,
     the fields are outlined with an inline message, and an alert is shown. */
  const formEndpoint = (document.querySelector('meta[name="abadis-form-endpoint"]')?.content || '').trim();
  const formMailtoDefault = (document.querySelector('meta[name="abadis-form-mailto"]')?.content || 'info@abadis-med.com').trim();
  document.querySelectorAll('.form-offline-hint').forEach((el) => { el.hidden = !!formEndpoint; });

  const formLang = (document.documentElement.lang || 'fa').slice(0, 2).toLowerCase();
  const FORM_TXT = {
    fa: {
      required: 'این فیلد الزامی است.',
      range: (a, b) => 'عددی بین ' + a + ' تا ' + b + ' وارد کنید.',
      invalid: 'مقدار واردشده معتبر نیست.',
      fixStep: (n) => 'لطفاً فیلدهای الزامی مشخص‌شده در گام ' + n + ' را تکمیل کنید.',
      fix: 'لطفاً فیلدهای الزامی مشخص‌شده را تکمیل کنید.',
      sending: 'در حال ارسال…',
      sent: 'پیام شما ثبت شد. به‌زودی با شما تماس می‌گیریم.',
      mailto: 'برنامهٔ ایمیل شما با متن درخواست باز شد؛ ایمیل را از همان‌جا ارسال کنید تا به دست ما برسد.',
      fallback: (to) => 'اگر برنامهٔ ایمیل باز نشد، متن درخواست را کپی کنید و به ' + to + ' بفرستید.',
      copy: 'کپی متن درخواست', copied: 'متن درخواست کپی شد.', openMail: 'باز کردن دوبارهٔ ایمیل',
      serverFail: 'ارسال از طریق سرور ممکن نشد؛ ایمیل آماده باز می‌شود.',
    },
    en: {
      required: 'This field is required.',
      range: (a, b) => 'Enter a number from ' + a + ' to ' + b + '.',
      invalid: 'Please enter a valid value.',
      fixStep: (n) => 'Please complete the highlighted required fields in step ' + n + '.',
      fix: 'Please complete the highlighted required fields.',
      sending: 'Sending…',
      sent: 'Your message has been received. We will contact you soon.',
      mailto: 'Your email app has opened with your application. Send the email from there so it reaches us.',
      fallback: (to) => 'If your email app did not open, copy the application text and send it to ' + to + '.',
      copy: 'Copy application text', copied: 'Application text copied.', openMail: 'Open email again',
      serverFail: 'Sending through the server failed; your email app will open with the message.',
    },
    ar: {
      required: 'هذا الحقل مطلوب.',
      range: (a, b) => 'أدخل رقمًا من ' + a + ' إلى ' + b + '.',
      invalid: 'يرجى إدخال قيمة صحيحة.',
      fixStep: (n) => 'يرجى إكمال الحقول المطلوبة المحددة في الخطوة ' + n + '.',
      fix: 'يرجى إكمال الحقول المطلوبة المحددة.',
      sending: 'جارٍ الإرسال…',
      sent: 'تم استلام رسالتك. سنتواصل معك قريبًا.',
      mailto: 'تم فتح تطبيق البريد الإلكتروني مع طلبك. أرسل الرسالة من هناك لتصل إلينا.',
      fallback: (to) => 'إذا لم يُفتح تطبيق البريد، انسخ نص الطلب وأرسله إلى ' + to + '.',
      copy: 'نسخ نص الطلب', copied: 'تم نسخ نص الطلب.', openMail: 'فتح البريد مرة أخرى',
      serverFail: 'تعذّر الإرسال عبر الخادم؛ سيُفتح تطبيق البريد مع الرسالة.',
    },
  };
  const T = FORM_TXT[formLang] || FORM_TXT.fa;
  const locNum = (n) => new Intl.NumberFormat(formLang === 'en' ? 'en-US' : formLang === 'ar' ? 'ar-EG' : 'fa-IR').format(n);

  const asciiDigits = (s) => String(s ?? '').replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

  function formBodyLines(fd) {
    const lines = [];
    fd.forEach((v, k) => {
      if (k === '_gotcha' || k === 'form_name') return;
      if (typeof v === 'string' && !v.trim()) return;
      lines.push(k + ': ' + v);
    });
    return lines.join('\n');
  }

  function mailtoParts(form, fd) {
    const to = form.dataset.mailtoForm || formMailtoDefault;
    let subject = form.dataset.subject || 'درخواست از وب‌سایت';
    if (form.id === 'leadForm' && fd.get('topic')) subject += ' — ' + fd.get('topic');
    const body = form.id === 'leadForm'
      ? ['نام: ' + (fd.get('name') || ''), 'مرکز درمانی / شرکت: ' + (fd.get('org') || ''),
         'تلفن: ' + (fd.get('phone') || ''), 'موضوع: ' + (fd.get('topic') || ''), '', fd.get('msg') || ''].join('\n')
      : formBodyLines(fd);
    return { to, subject, body, href: 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body) };
  }

  function openMailto(form, fd) {
    const m = mailtoParts(form, fd);
    location.href = m.href;
    return m;
  }

  function statusEl(form) {
    let s = form.querySelector('.form-status') || (form.id === 'leadForm' ? document.getElementById('formStatus') : null);
    if (!s) {
      s = document.createElement('p');
      s.className = 'form-status';
      s.setAttribute('role', 'status');
      s.setAttribute('aria-live', 'polite');
      const anchor = form.querySelector('.cf-submit-note') || form.querySelector('[type="submit"]');
      if (anchor) anchor.after(s); else form.appendChild(s);
    }
    return s;
  }

  function setFormStatus(form, text, isError) {
    const s = statusEl(form);
    s.textContent = text;
    s.classList.toggle('is-error', !!isError);
    s.classList.remove('is-success');
    return s;
  }

  function showMailtoDone(form, m) {
    const s = setFormStatus(form, '', false);
    s.classList.add('is-success');
    const p1 = document.createElement('span'); p1.className = 'form-status-line'; p1.textContent = T.mailto;
    const p2 = document.createElement('span'); p2.className = 'form-status-line form-status-sub'; p2.textContent = T.fallback(m.to);
    const acts = document.createElement('span'); acts.className = 'form-status-actions';
    const copyBtn = document.createElement('button'); copyBtn.type = 'button'; copyBtn.className = 'cf-btn-ghost'; copyBtn.textContent = T.copy;
    copyBtn.addEventListener('click', async () => {
      const text = m.subject + '\n\n' + m.body;
      try { await navigator.clipboard.writeText(text); }
      catch (_) {
        const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (__) {} ta.remove();
      }
      copyBtn.textContent = T.copied;
    });
    const link = document.createElement('a'); link.className = 'cf-btn-ghost'; link.href = m.href; link.textContent = T.openMail;
    acts.append(copyBtn, link);
    s.append(p1, p2, acts);
    s.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }

  /* number fields: accept Persian/Arabic digits (type=number rejects them silently) */
  function prepNumberFields(form) {
    form.querySelectorAll('input[type="number"]').forEach((inp) => {
      const min = inp.getAttribute('min'), max = inp.getAttribute('max');
      inp.type = 'text';
      inp.setAttribute('inputmode', 'numeric');
      inp.dataset.numMin = min || '';
      inp.dataset.numMax = max || '';
    });
  }
  function checkNumberField(inp) {
    if (!('numMin' in inp.dataset)) return;
    const v = asciiDigits(inp.value).trim();
    if (v !== inp.value) inp.value = v;
    let msg = '';
    if (v !== '') {
      const n = Number(v);
      const min = inp.dataset.numMin === '' ? -Infinity : Number(inp.dataset.numMin);
      const max = inp.dataset.numMax === '' ? Infinity : Number(inp.dataset.numMax);
      if (!/^-?\d+(\.\d+)?$/.test(v) || n < min || n > max) {
        msg = (isFinite(min) && isFinite(max)) ? T.range(locNum(min), locNum(max)) : T.invalid;
      }
    }
    inp.setCustomValidity(msg);
  }

  function fieldMsg(el) {
    if (el.validity.valueMissing) return T.required;
    if (el.validity.customError) return el.validationMessage;
    return T.invalid;
  }
  function clearFieldError(el) {
    el.classList.remove('is-invalid');
    el.removeAttribute('aria-invalid');
    const box = el.closest('label') || el.parentElement;
    const err = box && box.querySelector(':scope > .cf-field-err');
    if (err) err.remove();
    const pane = el.closest('[data-step-pane]');
    const form = el.form;
    if (pane && form && !pane.querySelector('.is-invalid')) {
      form.querySelectorAll('[data-step-btn="' + pane.dataset.stepPane + '"]').forEach((t) => t.classList.remove('has-error'));
    }
    if (form && !form.querySelector('.is-invalid')) {
      const a = form.querySelector('.cf-form-alert'); if (a) { a.hidden = true; a.textContent = ''; }
    }
  }
  function markFieldError(el) {
    el.classList.add('is-invalid');
    el.setAttribute('aria-invalid', 'true');
    const box = el.closest('label') || el.parentElement;
    if (!box) return;
    let err = box.querySelector(':scope > .cf-field-err');
    if (!err) { err = document.createElement('span'); err.className = 'cf-field-err'; box.appendChild(err); }
    err.textContent = fieldMsg(el);
  }

  function showStep(form, n) {
    const tab = form.querySelector('[data-step-btn="' + n + '"]');
    if (tab) { tab.click(); return; }
    form.querySelectorAll('.cf-step-pane').forEach((p) => p.classList.toggle('is-active', p.dataset.stepPane === String(n)));
  }

  /* returns true when valid; otherwise reveals the first problem and returns false */
  function validateForm(form) {
    form.querySelectorAll('input[data-num-min]').forEach(checkNumberField);
    const bad = Array.from(form.elements).filter((el) => el.willValidate && !el.checkValidity());
    form.querySelectorAll('.is-invalid').forEach((el) => { if (!bad.includes(el)) clearFieldError(el); });
    if (!bad.length) return true;
    bad.forEach(markFieldError);
    const first = bad[0];
    const pane = first.closest('[data-step-pane]');
    let alertText = T.fix;
    if (pane) {
      const stepNo = pane.dataset.stepPane;
      form.querySelectorAll('[data-step-btn]').forEach((t) => {
        const p = form.querySelector('[data-step-pane="' + t.dataset.stepBtn + '"]');
        t.classList.toggle('has-error', !!(p && p.querySelector('.is-invalid')));
      });
      if (!pane.classList.contains('is-active')) showStep(form, stepNo);
      alertText = T.fixStep(locNum(Number(stepNo)));
    }
    let alertBox = form.querySelector('.cf-form-alert');
    if (!alertBox) {
      alertBox = document.createElement('p');
      alertBox.className = 'cf-form-alert';
      alertBox.setAttribute('role', 'alert');
      const stepper = form.querySelector('.cf-stepper');
      if (stepper) stepper.after(alertBox); else form.prepend(alertBox);
    }
    alertBox.textContent = alertText;
    alertBox.hidden = false;
    const st = form.querySelector('.form-status'); if (st) { st.textContent = ''; st.classList.remove('is-success', 'is-error'); }
    requestAnimationFrame(() => {
      first.scrollIntoView({ block: 'center', behavior: 'auto' });
      try { first.focus({ preventScroll: true }); } catch (_) { first.focus(); }
    });
    return false;
  }

  document.querySelectorAll('form[data-abadis-form], form#leadForm, form[data-mailto-form]').forEach((form) => {
    if (form.dataset.formBound) return;
    form.dataset.formBound = '1';
    form.noValidate = true;
    prepNumberFields(form);
    const onEdit = (e) => {
      const el = e.target;
      if (!el || !el.form) return;
      if (el.dataset && 'numMin' in el.dataset) checkNumberField(el);
      if (el.classList.contains('is-invalid')) {
        if (el.checkValidity()) clearFieldError(el); else markFieldError(el);
      }
    };
    form.addEventListener('input', onEdit);
    form.addEventListener('change', onEdit);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validateForm(form)) return;
      const btn = form.querySelector('[type="submit"]');
      const fd = new FormData(form);
      // honeypot: pretend success, do nothing
      if ((fd.get('_gotcha') || '').toString().trim()) {
        setFormStatus(form, T.sent, false);
        form.reset();
        return;
      }
      // normalize Persian/Arabic digits in tel-like fields
      ['phone', 'تلفن ثابت', 'تلفن همراه', 'شماره شناسنامه', 'تاریخ تولد'].forEach((k) => {
        if (fd.has(k)) fd.set(k, asciiDigits(fd.get(k)));
      });
      if (!fd.get('form_name')) fd.set('form_name', form.dataset.abadisForm || form.id || 'form');

      if (!formEndpoint) {
        showMailtoDone(form, openMailto(form, fd));
        return;
      }

      if (btn) btn.disabled = true;
      setFormStatus(form, T.sending, false);
      try {
        // give up after 15 s (endpoint unreachable) and fall back to mailto
        const ctl = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = ctl ? setTimeout(() => ctl.abort(), 15000) : 0;
        const res = await fetch(formEndpoint, {
          method: 'POST',
          body: fd,
          headers: { Accept: 'application/json' },
          signal: ctl ? ctl.signal : undefined,
        }).finally(() => clearTimeout(timer));
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const s = setFormStatus(form, T.sent, false);
        s.classList.add('is-success');
        s.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
        form.reset();
      } catch (err) {
        setFormStatus(form, T.serverFail, true);
        const m = openMailto(form, fd);
        showMailtoDone(form, m);
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  });

  /* careers wizard: a row added by "add row" must not inherit the error marks of the row it was cloned from */
  document.querySelectorAll('[data-cf-add]').forEach((btn) => {
    btn.addEventListener('click', () => setTimeout(() => {
      const rows = btn.closest('[data-cf-list]')?.querySelectorAll('.cf-list-row');
      const last = rows && rows[rows.length - 1];
      if (!last || rows.length < 2) return;
      last.querySelectorAll('.cf-field-err').forEach((x) => x.remove());
      last.querySelectorAll('.is-invalid').forEach((x) => { x.classList.remove('is-invalid'); x.removeAttribute('aria-invalid'); });
    }, 0));
  });

  /* careers list fields: clone row */
  document.querySelectorAll('[data-list-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const root = btn.closest('[data-list-field]');
      const rows = root && root.querySelector('.list-rows');
      const first = rows && rows.querySelector('.list-row');
      if (!first) return;
      const clone = first.cloneNode(true);
      clone.querySelectorAll('input').forEach((inp) => {
        inp.value = '';
        inp.removeAttribute('required');
        const base = inp.getAttribute('name') || '';
        const n = rows.querySelectorAll('.list-row').length + 1;
        inp.setAttribute('name', base.replace(/ \(\d+\)$/, '') + ' (' + n + ')');
      });
      rows.appendChild(clone);
    });
  });

  /* ---------- phase 2: paged lists + live search ---------- */
  const pageLang = (() => {
    const htmlLang = (document.documentElement.getAttribute('lang') || '').trim().slice(0, 2).toLowerCase();
    if (htmlLang === 'en' || htmlLang === 'ar') return htmlLang;
    const path = (location.pathname || '').toLowerCase();
    if (path === '/en' || path.startsWith('/en/')) return 'en';
    if (path.startsWith('/arabic/')) return 'ar';
    return 'fa';
  })();
  const faNum = (n) => new Intl.NumberFormat(pageLang === 'en' ? 'en-US' : pageLang === 'ar' ? 'ar' : 'fa-IR').format(n);
  const moreLabels = { en: 'Read more', ar: 'عرض المزيد', fa: 'نمایش بیشتر' };
  const moreLabel = moreLabels[pageLang] || moreLabels.fa;
  document.querySelectorAll('[data-paged]').forEach((grid) => {
    /* Finalist D: #postGrid sits in a sibling section; news-finalist.js paginates it. */
    if (grid.id === 'postGrid' && document.querySelector('[data-news-finalist]')) return;
    const step = parseInt(grid.dataset.paged, 10) || 12;
    let shown = step;
    const items = Array.from(grid.children);
    const input = document.querySelector('[data-filter="#' + grid.id + '"]');
    const count = document.querySelector('[data-count-for="#' + grid.id + '"]');
    const empty = grid.parentElement.querySelector('.empty-msg');
    const unit = count ? count.textContent.replace(/^[\d۰-۹٬,]+\s*/, '') : '';
    let btn = null;
    if (items.length > step) {
      const wrap = document.createElement('div'); wrap.className = 'more-wrap';
      btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn btn-ghost'; btn.textContent = moreLabel;
      wrap.appendChild(btn); grid.after(wrap);
      btn.addEventListener('click', () => { shown += step; apply(); });
    }
    const norm = (t) => (t || '').replace(/[\u200c\s]+/g, ' ').replace(/ي/g, 'ی').replace(/ك/g, 'ک').trim();
    function apply() {
      const q = input ? norm(input.value) : '';
      let n = 0, visible = 0;
      items.forEach((el) => {
        const hit = !q || norm(el.dataset.name || el.textContent).includes(q);
        if (!hit) { el.setAttribute('data-filter-hidden', ''); el.classList.remove('is-hidden'); return; }
        el.removeAttribute('data-filter-hidden'); n++;
        const hide = !q && n > shown;
        el.classList.toggle('is-hidden', hide);
        if (!hide) visible++;
      });
      // items that just became visible must not stay at reveal opacity 0
      requestAnimationFrame(showInView);
      if (btn) btn.parentElement.hidden = !!q || shown >= items.length;
      if (count) count.textContent = faNum(n) + ' ' + unit;
      if (empty) empty.hidden = n > 0;
    }
    if (input) input.addEventListener('input', apply);
    apply();
  });

  /* ---------- phase 2: dealers province filter ---------- */
  const chips = document.getElementById('provChips');
  if (chips) chips.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-prov]');
    if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    chips.querySelectorAll('button[data-prov]').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    document.querySelectorAll('.prov-group').forEach((g) => { g.hidden = on && g.dataset.prov !== b.dataset.prov; });
    if (on) { const g = document.querySelector('.prov-group[data-prov="' + b.dataset.prov + '"]'); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });

  /* ---------- footer: accordions closed on mobile; forced open on desktop ---------- */
  const footMq = window.matchMedia('(max-width: 560px)');
  function syncFootAcc() {
    document.querySelectorAll('.site-footer .foot-acc').forEach((d) => {
      if (footMq.matches) {
        /* compact mobile: start collapsed (contact block stays outside details) */
        if (d.classList.contains('foot-nav') || d.classList.contains('foot-more') || d.classList.contains('foot-address')) {
          d.open = false;
        }
      } else {
        d.open = true;
      }
    });
  }
  syncFootAcc();
  if (footMq.addEventListener) footMq.addEventListener('change', syncFootAcc);
  else if (footMq.addListener) footMq.addListener(syncFootAcc);
  document.querySelectorAll('.site-footer .foot-acc').forEach((d) => {
    d.addEventListener('toggle', () => {
      if (!footMq.matches && !d.open) d.open = true;
    });
  });

  /* ---------- home: first-screen OR video — reduced motion keeps the poster; pause off-screen ---------- */
  const orVid = document.getElementById('homeOrVideo');
  if (orVid) {
    if (reduce) { orVid.removeAttribute('autoplay'); orVid.pause(); }
    else if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { const pr = orVid.play(); if (pr && pr.catch) pr.catch(() => {}); } else orVid.pause();
      }).observe(orVid);
    }
  }

  /* ---------- home customers logo carousel (infinite marquee; track-only) ---------- */
  document.querySelectorAll('[data-logo-carousel]').forEach((root) => {
    const track = root.querySelector('.logo-carousel-track');
    const prev = root.querySelector('.logo-carousel-prev');
    const next = root.querySelector('.logo-carousel-next');
    if (!track) return;

    const originals = [...track.querySelectorAll('.home-logo')];
    if (originals.length < 2) return;

    /* Build [clone][original][clone] inside a strip; move via transform (never window). */
    const strip = document.createElement('div');
    strip.className = 'logo-carousel-strip';
    const mkClone = () => originals.map((el) => {
      const c = el.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
      return c;
    });
    mkClone().forEach((c) => strip.appendChild(c));
    originals.forEach((el) => strip.appendChild(el));
    mkClone().forEach((c) => strip.appendChild(c));
    track.replaceChildren(strip);

    const slides = [...strip.querySelectorAll('.home-logo')];
    const n = originals.length;
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const PX_PER_SEC = 28; /* slow linear marquee */

    /* Logical travel distance (unbounded). Displayed x = baseX + mod(offset, setW). */
    let offset = 0;
    let setW = 0;
    let baseX = 0;
    let inView = false;
    let hoverPaused = false;
    let interactPaused = false;
    let dragging = false;
    let raf = 0;
    let lastTs = 0;
    let resumeTimer = 0;
    let stepAnim = 0;

    function reduce() { return reduceMq.matches; }
    function canAutoplay() {
      return inView && !hoverPaused && !interactPaused && !dragging && !document.hidden && !reduce() && !stepAnim;
    }

    function modOffset() {
      if (!(setW > 0)) return 0;
      let d = offset % setW;
      if (d < 0) d += setW;
      /* Float edge: treat 0 and setW as the same seam */
      if (d < 0.05 || d > setW - 0.05) d = 0;
      return d;
    }
    function apply() {
      strip.style.transform = 'translate3d(' + (baseX + modOffset()) + 'px,0,0)';
    }
    function trackCenterX() {
      const r = track.getBoundingClientRect();
      return (r.left + r.right) / 2;
    }
    function markCenter() {
      const mid = trackCenterX();
      let best = null, bestAbs = Infinity;
      for (let i = 0; i < slides.length; i++) {
        const r = slides[i].getBoundingClientRect();
        const a = Math.abs((r.left + r.right) / 2 - mid);
        if (a < bestAbs) { bestAbs = a; best = slides[i]; }
      }
      for (let i = 0; i < slides.length; i++) {
        slides[i].classList.toggle('is-center', slides[i] === best);
      }
    }
    /** Measure one-set width and center the first logo of the middle set. */
    function layout() {
      const kept = modOffset();
      strip.style.transform = 'translate3d(0,0,0)';
      const a = slides[n].getBoundingClientRect();
      const b = slides[n * 2].getBoundingClientRect();
      setW = Math.abs(b.left - a.left);
      if (setW < 1) setW = 1;
      const mid = trackCenterX();
      const logoMid = (a.left + a.right) / 2;
      baseX = mid - logoMid;
      offset = kept; /* preserve phase across resize */
      apply();
      markCenter();
    }

    function scheduleResume(ms) {
      if (resumeTimer) window.clearTimeout(resumeTimer);
      interactPaused = true;
      resumeTimer = window.setTimeout(() => {
        resumeTimer = 0;
        interactPaused = false;
        lastTs = 0;
      }, ms);
    }

    function stepBy(dir) {
      /* dir +1 = marquee / reading direction (strip +X); -1 = opposite */
      if (!setW || stepAnim) return;
      scheduleResume(2200);
      const from = offset;
      const gap = parseFloat(getComputedStyle(strip).gap) || 28;
      const sample = slides[n];
      const step = (sample ? sample.getBoundingClientRect().width : 110) + gap;
      const to = from + dir * step;
      if (reduce()) {
        offset = to; apply(); markCenter();
        return;
      }
      const t0 = performance.now();
      const dur = 420;
      stepAnim = 1;
      function tickStep(now) {
        const t = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - t, 3);
        offset = from + (to - from) * e;
        apply();
        markCenter();
        if (t < 1) requestAnimationFrame(tickStep);
        else { stepAnim = 0; lastTs = 0; }
      }
      requestAnimationFrame(tickStep);
    }

    function loop(ts) {
      raf = requestAnimationFrame(loop);
      if (!canAutoplay()) { lastTs = 0; markCenter(); return; }
      if (!lastTs) lastTs = ts;
      const dt = Math.min(64, ts - lastTs);
      lastTs = ts;
      /* RTL reading: advance through DOM order → positive translateX */
      offset += (PX_PER_SEC * dt) / 1000;
      apply();
      markCenter();
    }

    if (prev) prev.addEventListener('click', () => stepBy(-1));
    if (next) next.addEventListener('click', () => stepBy(1));

    root.addEventListener('mouseenter', () => { hoverPaused = true; lastTs = 0; });
    root.addEventListener('mouseleave', () => { hoverPaused = false; lastTs = 0; });

    /* Drag / swipe on the track (both directions); loop wraps both ways */
    let dragStartX = 0, dragOrigin = 0, dragPid = 0;
    track.addEventListener('pointerdown', (e) => {
      if (e.button != null && e.button !== 0) return;
      if (e.target.closest && e.target.closest('.logo-carousel-btn')) return;
      dragging = true;
      interactPaused = true;
      if (resumeTimer) { window.clearTimeout(resumeTimer); resumeTimer = 0; }
      dragStartX = e.clientX;
      dragOrigin = offset;
      dragPid = e.pointerId;
      try { track.setPointerCapture(e.pointerId); } catch (_) {}
      lastTs = 0;
    });
    track.addEventListener('pointermove', (e) => {
      if (!dragging || e.pointerId !== dragPid) return;
      offset = dragOrigin + (e.clientX - dragStartX);
      apply();
      markCenter();
    });
    function endDrag(e) {
      if (!dragging || (e && e.pointerId !== dragPid)) return;
      dragging = false;
      dragPid = 0;
      apply();
      markCenter();
      scheduleResume(1800);
    }
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        const e = entries[0];
        inView = !!(e && e.isIntersecting && e.intersectionRatio >= 0.2);
        lastTs = 0;
      }, { threshold: [0, 0.2, 0.5, 0.75] });
      io.observe(root);
    } else {
      inView = true;
    }

    document.addEventListener('visibilitychange', () => { lastTs = 0; });
    if (reduceMq.addEventListener) {
      reduceMq.addEventListener('change', () => { lastTs = 0; markCenter(); });
    }

    let resizeRaf = 0;
    window.addEventListener('resize', () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => { resizeRaf = 0; layout(); lastTs = 0; });
    }, { passive: true });

    layout();
    /* Second pass after fonts/images settle so the row stays filled both sides */
    requestAnimationFrame(() => {
      layout();
      raf = requestAnimationFrame(loop);
      /* One deferred remeasure; avoid fighting active drag/autoplay later */
      window.setTimeout(() => { if (!dragging) { layout(); lastTs = 0; } }, 400);
    });
  });
})();

/* Analytics hooks (brief §6): no third-party key. Pushes to window.dataLayer and fires a
   CustomEvent "abadis:track" so any tag manager added later can listen.
   Events: catalogue_download, contact_click, form_submit, language_switch. */
(function () {
  window.dataLayer = window.dataLayer || [];
  function consentGranted() {
    try { return localStorage.getItem('abadis-consent') === 'accepted'; } catch (e) { return false; }
  }
  function track(name, data) {
    /* Cookie banner (consent.js) must be accepted before any analytics event. */
    if (!consentGranted()) return;
    var ev = Object.assign({ event: name, page: location.pathname }, data || {});
    window.dataLayer.push(ev);
    try { document.dispatchEvent(new CustomEvent('abadis:track', { detail: ev })); } catch (e) {}
  }
  window.abadisTrack = track;
  function kind(a) {
    if (a.dataset.track) return a.dataset.track;
    var h = (a.getAttribute('href') || '').toLowerCase();
    if (/\.pdf($|\?)/.test(h)) return 'catalogue_download';
    if (/^(tel:|mailto:|https?:\/\/(wa\.me|api\.whatsapp\.com|t\.me))/.test(h)) return 'contact_click';
    if (a.classList.contains('lang-link')) return 'language_switch';
    return '';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var k = kind(a);
    if (!k) return;
    var d = { href: a.getAttribute('href'), label: (a.dataset.trackLabel || a.textContent || '').trim().slice(0, 80) };
    if (k === 'language_switch') d.lang = a.getAttribute('hreflang');
    track(k, d);
  }, true);
})();

/* Sub-product tabs. CSS :target covers no-JS; this only syncs the active tab and hash. */
(function () {
  var roots = document.querySelectorAll('[data-ptabs]');
  if (!roots.length) return;
  function panel(root, id) {
    if (!id) return null;
    var el = document.getElementById(id);
    return el && root.contains(el) ? el : null;
  }
  function activate(root, id, scroll) {
    var panels = root.querySelectorAll('.ptab');
    var hit = panel(root, id);
    if (!hit && panels[0]) hit = panels[0];
    panels.forEach(function (p) { p.classList.toggle('is-on', p === hit); });
    var on = hit ? hit.id : '';
    root.querySelectorAll('[data-ptab]').forEach(function (a) {
      var yes = a.getAttribute('data-ptab') === on;
      a.classList.toggle('is-on', yes);
      if (yes) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (scroll && hit) hit.scrollIntoView({ block: 'start' });
  }
  function sync(scroll) {
    var id = '';
    try { id = decodeURIComponent((location.hash || '').replace(/^#/, '')); } catch (e) { id = ''; }
    roots.forEach(function (root) {
      root.classList.add('js-tabs');
      activate(root, panel(root, id) ? id : '', scroll && !!panel(root, id));
    });
  }
  sync(!!location.hash);
  window.addEventListener('hashchange', function () { sync(true); });
})();

/* Products / solutions switcher, homepage snap rails, and the sales configurator. */
(function () {
  var roots = document.querySelectorAll('[data-ps]');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function tabFromHash(root) {
    var hash = location.hash || '';
    if (!hash) return '';
    try { hash = decodeURIComponent(hash); } catch (e) { /* keep raw */ }
    var tabs = root.querySelectorAll('[data-ps-tab]');
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].getAttribute('href') === hash) return tabs[i].getAttribute('data-ps-tab');
    }
    var panel = null;
    try { panel = root.querySelector(hash); } catch (e2) { panel = null; }
    return panel && panel.getAttribute('data-ps-panel') ? panel.getAttribute('data-ps-panel') : '';
  }

  function apply(root, name) {
    var tabs = root.querySelectorAll('[data-ps-tab]');
    var known = false;
    tabs.forEach(function (a) { if (a.getAttribute('data-ps-tab') === name) known = true; });
    if (!known) name = root.getAttribute('data-ps-default') || (tabs[0] && tabs[0].getAttribute('data-ps-tab')) || 'product';
    root.classList.remove('is-tab-product', 'is-tab-solution', 'is-tab-news', 'is-tab-articles');
    root.classList.add('is-tab-' + name);
    root.setAttribute('data-ps-current', name);
    var home = root.hasAttribute('data-ps-home');
    tabs.forEach(function (a) {
      var on = a.getAttribute('data-ps-tab') === name;
      a.setAttribute('aria-selected', on ? 'true' : 'false');
      if (home) a.tabIndex = on ? 0 : -1;
    });
    root.querySelectorAll('[data-ps-panel]').forEach(function (p) {
      p.hidden = p.getAttribute('data-ps-panel') !== name;
    });
    root.querySelectorAll('[data-ps-cta]').forEach(function (a) {
      var match = a.getAttribute('data-ps-cta') === name;
      a.hidden = !match;
      a.style.display = match ? '' : 'none';
    });
    if (home) requestAnimationFrame(function () { paintRails(root); });
  }

  function selected(root) {
    var on = root.querySelector('[data-ps-tab][aria-selected="true"]');
    return on ? on.getAttribute('data-ps-tab') : '';
  }

  function sync() {
    roots.forEach(function (root) {
      root.classList.add('js-ps');
      // A hash that belongs to the other homepage box must not reset this one.
      apply(root, tabFromHash(root) || selected(root) || root.getAttribute('data-ps-default') || 'product');
    });
  }

  function rtlOf(el) { return getComputedStyle(el).direction === 'rtl'; }

  function initRail(rail) {
    if (rail._psReady) return;
    var scroller = rail.querySelector('[data-ps-scroller]');
    if (!scroller) return;
    rail._psReady = true;
    var prev = rail.querySelector('[data-ps-prev]');
    var next = rail.querySelector('[data-ps-next]');
    var dots = rail.querySelector('[data-ps-dots]');
    function cards() {
      return Array.prototype.slice.call(scroller.querySelectorAll('.h-track > .ps-card, .h-track > .post-card'));
    }
    function indexOfStart() {
      var items = cards();
      var box = scroller.getBoundingClientRect();
      var rtl = rtlOf(scroller);
      var best = 0, bestDist = Infinity;
      items.forEach(function (el, i) {
        var r = el.getBoundingClientRect();
        var dist = Math.abs((rtl ? r.right : r.left) - (rtl ? box.right : box.left));
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      return best;
    }
    function go(i) {
      var items = cards();
      if (!items.length) return;
      i = Math.max(0, Math.min(items.length - 1, i));
      var el = items[i];
      var box = scroller.getBoundingClientRect();
      var r = el.getBoundingClientRect();
      var delta = rtlOf(scroller) ? (r.right - box.right) : (r.left - box.left);
      scroller.scrollBy({ left: delta, behavior: reduce ? 'auto' : 'smooth' });
    }
    function paint() {
      if (rail.closest('[hidden]')) return;
      var items = cards();
      var box = scroller.getBoundingClientRect();
      var rtl = rtlOf(scroller);
      var i = indexOfStart();
      var atStart = true, atEnd = true;
      if (items.length) {
        var first = items[0].getBoundingClientRect();
        var last = items[items.length - 1].getBoundingClientRect();
        atStart = rtl ? first.right <= box.right + 4 : first.left >= box.left - 4;
        atEnd = rtl ? last.left >= box.left - 4 : last.right <= box.right + 4;
      }
      if (prev) prev.disabled = atStart;
      if (next) next.disabled = atEnd;
      if (dots) {
        Array.prototype.forEach.call(dots.children, function (b, n) {
          var on = n === i;
          b.classList.toggle('is-on', on);
          if (on) b.setAttribute('aria-current', 'true');
          else b.removeAttribute('aria-current');
        });
      }
    }
    if (prev) prev.addEventListener('click', function () { go(indexOfStart() - 1); });
    if (next) next.addEventListener('click', function () { go(indexOfStart() + 1); });
    if (dots) {
      Array.prototype.forEach.call(dots.children, function (b, n) {
        b.addEventListener('click', function () { go(n); });
      });
    }
    var timer;
    scroller.addEventListener('scroll', function () {
      clearTimeout(timer);
      timer = setTimeout(paint, 60);
    }, { passive: true });
    rail._psPaint = paint;
  }

  function paintRails(root) {
    root.querySelectorAll('[data-ps-rail]').forEach(function (rail) {
      initRail(rail);
      if (rail._psPaint && !rail.closest('[hidden]')) rail._psPaint();
    });
  }

  if (roots.length) {
    roots.forEach(function (root) {
      if (!root.hasAttribute('data-ps-home')) return;
      root.querySelectorAll('[data-ps-tab]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          e.preventDefault();
          var name = a.getAttribute('data-ps-tab');
          apply(root, name);
          var href = a.getAttribute('href') || '';
          if (href && location.hash !== href) history.pushState(null, '', href);
        });
        a.addEventListener('keydown', function (e) {
          var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-ps-tab]'));
          var i = tabs.indexOf(a);
          var rtl = rtlOf(root);
          var delta = 0;
          if (e.key === 'ArrowRight') delta = rtl ? -1 : 1;
          else if (e.key === 'ArrowLeft') delta = rtl ? 1 : -1;
          else if (e.key === 'Home') delta = 'home';
          else if (e.key === 'End') delta = 'end';
          else return;
          e.preventDefault();
          var nxt = delta === 'home' ? tabs[0] : delta === 'end' ? tabs[tabs.length - 1] : tabs[(i + delta + tabs.length) % tabs.length];
          if (nxt) nxt.click();
        });
      });
    });
    sync();
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    window.addEventListener('resize', function () {
      roots.forEach(paintRails);
    });
  }
  document.querySelectorAll('[data-sol-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var d = document.getElementById('sol-config');
      if (!d) return;
      if (d.showModal) d.showModal();
      else d.hidden = false;
    });
  });
  var form = document.querySelector('[data-sol-form]');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var lines = [];
    form.querySelectorAll('[data-sum]').forEach(function (field) {
      var val = (field.value || '').trim();
      if (!val) return;
      var lab = field.getAttribute('data-sum') || '';
      lines.push(lab + ': ' + val);
    });
    var parts = [];
    document.querySelectorAll('.ps-part').forEach(function (el) {
      var name = (el.querySelector('strong') || {}).textContent || '';
      var badge = (el.querySelector('.ps-badge') || {}).textContent || '';
      if (name) parts.push(name.trim() + (badge ? ' — ' + badge.trim() : ''));
    });
    if (parts.length) lines.push((form.getAttribute('data-reco-label') || '') + ': ' + parts.join(' | '));
    var text = lines.join('\n');
    var box = document.getElementById('sol-summary');
    if (box) {
      box.hidden = false;
      var pre = box.querySelector('pre');
      if (pre) pre.textContent = text;
    }
    var wa = document.getElementById('sol-wa');
    if (wa) wa.href = 'https://wa.me/989100145809?text=' + encodeURIComponent(text);
    var mail = document.getElementById('sol-mail');
    if (mail) {
      var sub = form.getAttribute('data-subject') || 'Abadis';
      mail.href = 'mailto:info@abadis-med.com?subject=' + encodeURIComponent(sub) + '&body=' + encodeURIComponent(text);
    }
  });

})();

/* Slogan rotator on home impact and About heroes. Guarded so slogan-options.js
   can load too without starting a second timer. About lets the line-by-line
   fade finish, then starts the highlight cycle. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function arm(p) {
    var lines = Array.prototype.slice.call(p.querySelectorAll('.slogan-line'));
    if (!lines.length) return;
    var main = lines[0];
    var rest = lines.slice(1);
    main.classList.add('slogan-line--main');
    if (reduce || !rest.length) {
      p.classList.add('slogan-static');
      return;
    }
    var stage = document.createElement('span');
    stage.className = 'slogan-rotate';
    stage.setAttribute('aria-hidden', 'true');
    rest.forEach(function (line, i) {
      stage.appendChild(line);
      if (i === 0) line.classList.add('is-on');
    });
    p.appendChild(stage);
    p.classList.add('slogan-rotator', 'slogan-anim');
    var idx = 0;
    var timer = null;
    function tick() {
      rest[idx].classList.remove('is-on');
      idx = (idx + 1) % rest.length;
      rest[idx].classList.add('is-on');
    }
    function start() {
      if (timer || rest.length < 2) return;
      timer = setInterval(tick, 1500);
    }
    function stop() {
      if (!timer) return;
      clearInterval(timer);
      timer = null;
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) start();
          else stop();
        });
      }, { threshold: 0.25 });
      io.observe(p);
    } else {
      start();
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });
  }
  document.querySelectorAll('.impact .slogan, .about-hero .slogan, .page-hero .slogan').forEach(function (p) {
    if (p.dataset.sloganInit) return;
    p.dataset.sloganInit = '1';
    arm(p);
  });
})();

/* Auto-mount Abadis Sales & Academy Chatbot widget across site pages */
(function () {
  if (document.querySelector('script[src*="chatbot.js"]')) return;
  var cur = document.querySelector('script[src*="assets/js/site.js"]');
  var base = cur ? cur.getAttribute('src').replace(/assets\/js\/site\.js.*$/, '') : '/';
  var css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = base + 'assets/chatbot/chatbot.css?v=20261205ltr';
  document.head.appendChild(css);
  var cb = document.createElement('script');
  cb.src = base + 'assets/chatbot/chatbot.js?v=20261205ltr';
  cb.defer = true;
  cb.setAttribute('data-kb', base + 'assets/data/abadis-knowledge-base.json?v=20261205ltr');
  document.head.appendChild(cb);
})();

/* Solutions dimension chips: scroll target under sticky header (FA/EN/AR) */
(function () {
  function hdrOffset() {
    var h = document.getElementById('header') || document.querySelector('.header');
    var r = h ? h.getBoundingClientRect() : null;
    var base = r && r.bottom > 0 ? r.bottom : 72;
    return Math.round(base + 16);
  }
  function setVar() { document.documentElement.style.setProperty('--sticky-offset', hdrOffset() + 'px'); }
  setVar(); addEventListener('resize', setVar, { passive: true });
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-dim-btn]');
    if (!t) return;
    var k = t.getAttribute('data-dim-btn');
    var panel = t.closest('.sol-showcase-card') || t.closest('section') || document;
    var tabs = panel.querySelectorAll('[data-dim-btn]'), cards = panel.querySelectorAll('[data-dim-card]');
    tabs.forEach(function (x) { x.classList.toggle('is-on', x === t); x.setAttribute('aria-selected', x === t ? 'true' : 'false'); });
    var target = null;
    cards.forEach(function (c) {
      var m = k === 'all' || c.getAttribute('data-dim-card') === k;
      c.classList.toggle('is-highlighted', k !== 'all' && m);
      c.style.opacity = m ? '1' : '0.42';
      if (m && k !== 'all' && !target) target = c;
    });
    if (!target) target = panel.querySelector('h2') || panel;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var go = function () {
      var y = target.getBoundingClientRect().top + scrollY - hdrOffset();
      scrollTo({ top: Math.max(0, y), behavior: reduce ? 'auto' : 'smooth' });
    };
    go(); setTimeout(function () { var d = target.getBoundingClientRect().top - hdrOffset(); if (Math.abs(d) > 6) go(); }, 650);
  });
})();

/* Article votes. Display-only pages have no [data-vote-endpoint], so this
   returns before any listener or request. data-vote-endpoint is VOTE_ENDPOINT
   (tools/redesign/article_ratings.py): a base URL with no trailing slash.
   A path prefix is kept. Requests are <endpoint>/ratings/<slug> and
   <endpoint>/vote. */
(function () {
  var box = document.querySelector('.art-rate[data-vote-endpoint]:not(.product-rate)');
  if (!box) return;
  var buttons = box.querySelectorAll('button[data-vote]');
  var endpoint = (box.getAttribute('data-vote-endpoint') || '').replace(/^\s+|\s+$/g, '').replace(/\/+$/, '');
  var allowed = /^https:\/\//.test(endpoint) || /^http:\/\/(127\.0\.0\.1|localhost)(:|\/|$)/.test(endpoint);
  if (!endpoint || !allowed || !buttons.length) {
    showStatic();
    return;
  }
  var status = box.querySelector('.art-rate-status');
  var busy = false;
  var locked = false;

  function say(text) { if (status) status.textContent = text || ''; }
  function faDigits(value) {
    return String(value).replace(/[0-9]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.charAt(Number(d)); });
  }
  function formatAvg(n) {
    var rounded = Math.round(Number(n) * 100) / 100;
    if (!isFinite(rounded)) return '';
    var t = rounded.toFixed(2);
    if (/\.00$/.test(t)) t = t.slice(0, -1);
    else if (/0$/.test(t)) t = t.slice(0, -1);
    return faDigits(t).replace('.', '\u066b');
  }
  function formatCount(n) {
    var grouped = String(Math.round(Number(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '\u066c');
    return faDigits(grouped);
  }
  function paint(avg, count) {
    var strong = box.querySelector('.art-rate-score strong');
    var countEl = box.querySelector('.art-rate-count');
    if (strong) strong.textContent = formatAvg(avg);
    if (countEl) countEl.textContent = formatCount(count) + ' رأی';
    var stars = box.querySelectorAll('.art-rate-star');
    for (var i = 0; i < stars.length; i++) {
      var fill = Number(avg) - i;
      if (fill < 0) fill = 0;
      if (fill > 1) fill = 1;
      var fg = stars[i].querySelector('.art-rate-fg');
      if (!fg) continue;
      if (fill <= 0) { fg.style.display = 'none'; continue; }
      fg.style.display = '';
      if (fill >= 0.999) {
        fg.style.webkitClipPath = '';
        fg.style.clipPath = '';
      } else {
        var left = ((1 - fill) * 100).toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
        var clip = 'inset(0 0 0 ' + left + '%)';
        fg.style.webkitClipPath = clip;
        fg.style.clipPath = clip;
      }
    }
  }
  function showStatic() {
    box.classList.remove('is-live');
    box.classList.add('is-static');
    say('');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-disabled', 'true');
      buttons[i].setAttribute('tabindex', '-1');
    }
  }
  function enable() {
    box.classList.remove('is-static');
    box.classList.add('is-live');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-disabled', 'false');
      buttons[i].setAttribute('tabindex', i === 0 ? '0' : '-1');
    }
  }
  function lock() {
    locked = true;
    box.classList.add('is-done');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-disabled', 'true');
      buttons[i].setAttribute('tabindex', '-1');
    }
  }
  function focusStar(index) {
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('tabindex', i === index ? '0' : '-1');
    }
    buttons[index].focus();
  }
  function pageSlug() {
    var path = location.pathname || '';
    try { path = decodeURIComponent(path); } catch (e) {}
    return path.replace(/^\/+|\/+$/g, '');
  }
  function fetchTimeout(url, options) {
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 3000);
    var opts = options || {};
    opts.credentials = 'include';
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(url, opts).then(function (res) {
      clearTimeout(timer);
      return res;
    }, function (err) {
      clearTimeout(timer);
      throw err;
    });
  }
  function vote(btn) {
    if (busy || locked || !box.classList.contains('is-live')) return;
    if (btn.getAttribute('aria-disabled') === 'true') return;
    var stars = Number(btn.getAttribute('data-vote'));
    if (stars < 1 || stars > 5 || stars !== Math.round(stars)) return;
    busy = true;
    fetchTimeout(endpoint + '/vote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ url: location.pathname, stars: stars })
    }).then(function (res) {
      if (res.status === 429) {
        busy = false;
        say('لطفاً کمی بعد دوباره تلاش کنید');
        return null;
      }
      if (!res.ok) throw new Error('status');
      return res.json();
    }).then(function (data) {
      if (!data) return;
      if (typeof data.average !== 'number' || typeof data.count !== 'number') throw new Error('shape');
      paint(data.average, data.count);
      say(data.already ? 'پیش‌تر رأی داده‌اید' : 'رأی شما ثبت شد');
      busy = false;
      lock();
    }).catch(function () {
      busy = false;
      say('ثبت امتیاز انجام نشد');
    });
  }

  box.addEventListener('keydown', function (e) {
    if (!box.classList.contains('is-live') || locked) return;
    var key = e.key;
    if (key !== 'ArrowLeft' && key !== 'ArrowRight' && key !== 'ArrowUp' && key !== 'ArrowDown' && key !== 'Home' && key !== 'End') return;
    var list = Array.prototype.slice.call(buttons);
    var current = list.indexOf(document.activeElement);
    if (current < 0) current = 0;
    var next = current;
    if (key === 'ArrowLeft' || key === 'ArrowUp') next = Math.min(list.length - 1, current + 1);
    else if (key === 'ArrowRight' || key === 'ArrowDown') next = Math.max(0, current - 1);
    else if (key === 'Home') next = 0;
    else if (key === 'End') next = list.length - 1;
    e.preventDefault();
    focusStar(next);
  });
  Array.prototype.forEach.call(buttons, function (btn) {
    btn.addEventListener('click', function () { vote(btn); });
  });

  fetchTimeout(endpoint + '/ratings/' + encodeURIComponent(pageSlug()), {
    method: 'GET',
    headers: { 'Accept': 'application/json' }
  }).then(function (res) {
    if (!res.ok) throw new Error('status');
    return res.json();
  }).then(function (data) {
    if (!data || typeof data.average !== 'number' || typeof data.count !== 'number') throw new Error('shape');
    paint(data.average, data.count);
    enable();
  }).catch(function () {
    showStatic();
  });
})();

/* Product votes. Separate from article votes: filters pages have three
   widgets, and the key is data-rating-key. The baked numbers stay until
   this visitor's own vote succeeds. A failed read leaves voting off. */
(function () {
  var boxes = document.querySelectorAll('.product-rate[data-rating-key]');
  if (!boxes.length) return;

  function digitsOf(lang) {
    if (lang === 'ar') return '٠١٢٣٤٥٦٧٨٩';
    if (lang === 'en') return '';
    return '۰۱۲۳۴۵۶۷۸۹';
  }
  function localize(text, lang) {
    var map = digitsOf(lang);
    if (!map) return text;
    return String(text).replace(/[0-9]/g, function (d) { return map.charAt(Number(d)); });
  }
  function formatAvg(n, lang) {
    var rounded = Math.round(Number(n) * 100) / 100;
    if (!isFinite(rounded)) return '';
    var t = rounded.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
    if (lang === 'en') return t;
    return localize(t, lang).replace('.', '\u066b');
  }
  function formatCount(n, lang) {
    var grouped = String(Math.round(Number(n))).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : '\u066c');
    return localize(grouped, lang);
  }
  function paint(box, avg, count) {
    var lang = box.getAttribute('data-digits') || 'fa';
    var score = box.querySelector('.art-rate-score');
    var strong = box.querySelector('.art-rate-score strong');
    var of = box.querySelector('.art-rate-score span');
    var countEl = box.querySelector('.art-rate-count');
    box.classList.remove('is-unrated');
    if (score) score.hidden = false;
    if (strong) strong.textContent = formatAvg(avg, lang);
    if (of) of.textContent = box.getAttribute('data-out-of') || '';
    var n = Math.round(Number(count));
    var suffix = box.getAttribute('data-count-suffix') || '';
    if (n === 1 && box.getAttribute('data-count-suffix-one')) suffix = box.getAttribute('data-count-suffix-one');
    if (countEl) countEl.textContent = formatCount(count, lang) + ' ' + suffix;
    var ltr = (box.getAttribute('dir') || '') === 'ltr';
    var stars = box.querySelectorAll('.art-rate-star');
    for (var i = 0; i < stars.length; i++) {
      var fill = Number(avg) - i;
      if (fill < 0) fill = 0;
      if (fill > 1) fill = 1;
      var fg = stars[i].querySelector('.art-rate-fg');
      if (!fg) continue;
      if (fill <= 0) { fg.style.display = 'none'; continue; }
      fg.style.display = '';
      if (fill >= 0.999) {
        fg.style.webkitClipPath = '';
        fg.style.clipPath = '';
      } else {
        var pct = ((1 - fill) * 100).toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
        var clip = ltr ? 'inset(0 ' + pct + '% 0 0)' : 'inset(0 0 0 ' + pct + '%)';
        fg.style.webkitClipPath = clip;
        fg.style.clipPath = clip;
      }
    }
  }
  function fetchTimeout(url, options) {
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 3000);
    var opts = options || {};
    opts.credentials = 'include';
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(url, opts).then(function (res) {
      clearTimeout(timer);
      return res;
    }, function (err) {
      clearTimeout(timer);
      throw err;
    });
  }
  function bind(box) {
    var buttons = box.querySelectorAll('button[data-vote]');
    var endpoint = (box.getAttribute('data-vote-endpoint') || '').replace(/^\s+|\s+$/g, '').replace(/\/+$/, '');
    var key = (box.getAttribute('data-rating-key') || '').replace(/^\s+|\s+$/g, '');
    var allowed = /^https:\/\//.test(endpoint) || /^http:\/\/(127\.0\.0\.1|localhost)(:|\/|$)/.test(endpoint);
    var status = box.querySelector('.art-rate-status');
    var busy = false;
    var locked = false;
    function say(name) {
      if (!status) return;
      status.textContent = name ? (box.getAttribute('data-msg-' + name) || '') : '';
    }
    function showStatic() {
      box.classList.remove('is-live');
      box.classList.add('is-static');
      say('');
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].setAttribute('aria-disabled', 'true');
        buttons[i].setAttribute('tabindex', '-1');
      }
    }
    function enable() {
      box.classList.remove('is-static');
      box.classList.add('is-live');
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].setAttribute('aria-disabled', 'false');
        buttons[i].setAttribute('tabindex', i === 0 ? '0' : '-1');
      }
    }
    function lock() {
      locked = true;
      box.classList.add('is-done');
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].setAttribute('aria-disabled', 'true');
        buttons[i].setAttribute('tabindex', '-1');
      }
    }
    function focusStar(index) {
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].setAttribute('tabindex', i === index ? '0' : '-1');
      }
      buttons[index].focus();
    }
    if (!endpoint || !allowed || !key || !buttons.length) {
      showStatic();
      return;
    }
    function vote(btn) {
      if (busy || locked || !box.classList.contains('is-live')) return;
      if (btn.getAttribute('aria-disabled') === 'true') return;
      var stars = Number(btn.getAttribute('data-vote'));
      if (stars < 1 || stars > 5 || stars !== Math.round(stars)) return;
      busy = true;
      fetchTimeout(endpoint + '/products/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ key: key, stars: stars })
      }).then(function (res) {
        if (res.status === 429) {
          busy = false;
          say('limited');
          return null;
        }
        if (!res.ok) throw new Error('status');
        return res.json();
      }).then(function (data) {
        if (!data) return;
        if (typeof data.average !== 'number' || typeof data.count !== 'number') throw new Error('shape');
        paint(box, data.average, data.count);
        say(data.already ? 'already' : 'saved');
        busy = false;
        lock();
      }).catch(function () {
        busy = false;
        say('error');
      });
    }
    box.addEventListener('keydown', function (e) {
      if (!box.classList.contains('is-live') || locked) return;
      var keyName = e.key;
      if (keyName !== 'ArrowLeft' && keyName !== 'ArrowRight' && keyName !== 'ArrowUp' && keyName !== 'ArrowDown' && keyName !== 'Home' && keyName !== 'End') return;
      var list = Array.prototype.slice.call(buttons);
      var current = list.indexOf(document.activeElement);
      if (current < 0) current = 0;
      var ltr = (box.getAttribute('dir') || '') === 'ltr';
      var next = current;
      var higher = ltr ? (keyName === 'ArrowRight' || keyName === 'ArrowUp') : (keyName === 'ArrowLeft' || keyName === 'ArrowUp');
      var lower = ltr ? (keyName === 'ArrowLeft' || keyName === 'ArrowDown') : (keyName === 'ArrowRight' || keyName === 'ArrowDown');
      if (higher) next = Math.min(list.length - 1, current + 1);
      else if (lower) next = Math.max(0, current - 1);
      else if (keyName === 'Home') next = 0;
      else if (keyName === 'End') next = list.length - 1;
      e.preventDefault();
      focusStar(next);
    });
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener('click', function () { vote(btn); });
    });
    fetchTimeout(endpoint + '/products/' + encodeURIComponent(key), {
      method: 'GET',
      headers: { 'Accept': 'application/json' }
    }).then(function (res) {
      if (!res.ok) throw new Error('status');
      return res.json();
    }).then(function (data) {
      if (!data || typeof data.count !== 'number' || data.key !== key) throw new Error('shape');
      if (data.count > 0 && typeof data.average !== 'number') throw new Error('shape');
      enable();
    }).catch(function () {
      showStatic();
    });
  }
  Array.prototype.forEach.call(boxes, bind);
})();
