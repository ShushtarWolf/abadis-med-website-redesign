/* Abadis Med — F1 + F8 Fingerprint Motif Add-on
 * Matches homepage ridge geometry from site/assets/js/fingerprint-hero.js.
 * Purely decorative (aria-hidden="true", pointer-events: none), zero SEO/copy/form-logic impact.
 */
(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var TAU = Math.PI * 2;

  /* Deterministic 2D value noise matching fingerprint-hero.js */
  function hash(i, j) {
    var h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }
  function vn(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    var a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbm(x, y) {
    return vn(x, y) * 0.65 + vn(x * 2.1 + 5.2, y * 2.1 + 1.3) * 0.35;
  }

  /* Build SVG ridge paths using the homepage fingerprint equation (ax = 0.84, organic gaps) */
  function buildFingerprintSvg(opts) {
    var rings = opts.rings || 22;
    var steps = opts.steps || 72;
    var w = opts.width || 420;
    var h = opts.height || 460;
    var cx = w * 0.5;
    var cy = h * 0.52;
    var sp = opts.spacing || 8.4;
    var sw = opts.strokeWidth || 1.25;
    var gapThr = opts.gapThr != null ? opts.gapThr : 0.72;

    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    if (opts.className) svg.setAttribute('class', opts.className);

    var dParts = [];
    for (var k = 2; k <= rings; k++) {
      var u = k / rings;
      var rb = k * sp;
      var core = (1 - u) * (1 - u);
      var penDown = false;
      for (var s = 0; s <= steps; s++) {
        var th = (s / steps) * TAU;
        var gap = vn(Math.cos(th) * 3.1 + k * 0.43 + 1.9, Math.sin(th) * 3.1 + k * 0.27);
        if (s < steps && gap > gapThr && k > 3) {
          penDown = false;
          continue;
        }
        var c = Math.cos(th), sn = Math.sin(th);
        var n = fbm(c * 1.7 + k * 0.11 + 7.3, sn * 1.7 + 2.1);
        var disp = (n - 0.5) * 2 * 0.75 * sp * Math.min(1, k / 8);
        var r = rb + disp;
        var x = cx + c * r * 0.84 + Math.sin(k * 0.21) * core * sp * 3.4;
        var y = cy + sn * r - core * sp * rings * 0.08;
        dParts.push((penDown ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1));
        penDown = true;
      }
    }

    var path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', dParts.join(' '));
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', String(sw));
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    return svg;
  }

  /* F1: Inject subtle decorative section watermarks */
  function initWatermarks() {
    var main = document.querySelector('main') || document.body;
    if (!main) return;

    var wmTemplate = buildFingerprintSvg({
      rings: 22,
      steps: 68,
      width: 420,
      height: 460,
      spacing: 8.6,
      strokeWidth: 1.25,
      gapThr: 0.74,
      className: 'fp-wm-svg'
    });

    var bands = [];
    var children = main.children;
    for (var i = 0; i < children.length; i++) {
      var el = children[i];
      if (el.tagName !== 'SECTION') continue;
      if (el.hasAttribute('hidden')) continue;
      if (el.classList.contains('f3d')) continue;
      /* On video heroes, skip watermark so video stays unobstructed */
      if (el.classList.contains('has-playing-video') || el.querySelector('.about-hero-video')) continue;
      if (el.classList.contains('section') || el.classList.contains('page-hero') || el.classList.contains('deep')) {
        bands.push(el);
      }
    }

    for (var b = 0; b < bands.length; b++) {
      var sec = bands[b];
      if (sec.querySelector(':scope > .fp-wm')) continue;
      sec.setAttribute('data-fp-band', '1');
      var wrap = document.createElement('div');
      var isDarkHero = sec.classList.contains('page-hero') || sec.classList.contains('deep');
      /* Match f1.png: light bands start at inline-end (left in RTL), dark bands at inline-start (right in RTL) */
      var side = isDarkHero ? 'start' : (b % 2 === 0 ? 'end' : 'start');
      wrap.className = 'fp-wm fp-wm--' + side;
      wrap.setAttribute('aria-hidden', 'true');
      wrap.appendChild(wmTemplate.cloneNode(true));
      sec.insertBefore(wrap, sec.firstChild);
    }
  }

  /* F8: Interactive soft teal fingerprint ripple + clean static fallback on <=480px / reduced motion */
  function isStaticMode() {
    return window.matchMedia('(max-width: 480px), (prefers-reduced-motion: reduce)').matches;
  }

  function initInteractiveRipples() {
    var rippleTemplate = buildFingerprintSvg({
      rings: 7,
      steps: 44,
      width: 148,
      height: 162,
      spacing: 8.8,
      strokeWidth: 1.5,
      gapThr: 0.80
    });

    var miniTemplate = buildFingerprintSvg({
      rings: 5,
      steps: 36,
      width: 44,
      height: 48,
      spacing: 3.6,
      strokeWidth: 1.5,
      gapThr: 0.84
    });

    function spawnRipple(target, clientX, clientY) {
      if (isStaticMode()) return;
      var rect = target.getBoundingClientRect();
      var x = (typeof clientX === 'number' && clientX > 0) ? (clientX - rect.left) : rect.width * 0.5;
      var y = (typeof clientY === 'number' && clientY > 0) ? (clientY - rect.top) : rect.height * 0.5;

      var holder = document.createElement('span');
      var onLight = target.classList.contains('sdg-logo') ||
                    target.classList.contains('w2-kpi') ||
                    target.classList.contains('cho-sla-pill') ||
                    target.classList.contains('form-status');
      holder.className = 'fp-ripple' + (onLight ? ' fp-ripple--on-light' : '');
      holder.setAttribute('aria-hidden', 'true');
      holder.style.left = x.toFixed(1) + 'px';
      holder.style.top = y.toFixed(1) + 'px';
      holder.appendChild(rippleTemplate.cloneNode(true));
      target.appendChild(holder);

      var cleaned = false;
      function cleanup() {
        if (cleaned) return;
        cleaned = true;
        if (holder.parentNode) holder.parentNode.removeChild(holder);
      }
      holder.addEventListener('animationend', cleanup, { once: true });
      setTimeout(cleanup, 780);
    }

    /* Collect F8 targets: consultation CTAs + SDGs impact tiles/counters + About/Contact key counters */
    var selector = [
      'main .btn-primary',
      'main .btn-light',
      'main .ch-btn-call',
      'main .ch-btn-wa',
      'main #leadForm button[type="submit"]',
      'main .sdg-logo',
      'main .w2-kpi',
      'main .cho-sla-pill',
      'main .ps-tabs button'
    ].join(', ');

    var targets = document.querySelectorAll(selector);
    for (var i = 0; i < targets.length; i++) {
      (function (el) {
        if (el.getAttribute('data-fp-ripple') === '1') return;
        el.setAttribute('data-fp-ripple', '1');

        /* Static subtle accent inside primary consultation CTAs for mobile Safari (<=480px) & reduced-motion */
        var isPrimaryCta = el.classList.contains('btn-primary') ||
                           el.classList.contains('ch-btn-call') ||
                           el.classList.contains('ch-btn-wa');
        if (isPrimaryCta && !el.querySelector('.fp-static-mark')) {
          var sm = document.createElement('span');
          sm.className = 'fp-static-mark';
          sm.setAttribute('aria-hidden', 'true');
          sm.appendChild(miniTemplate.cloneNode(true));
          el.appendChild(sm);
        }

        el.addEventListener('pointerdown', function (e) {
          spawnRipple(el, e.clientX, e.clientY);
        }, { passive: true });

        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            spawnRipple(el, 0, 0);
          }
        }, { passive: true });
      })(targets[i]);
    }

    /* /contact/ existing client-side confirmation/feedback state ONLY (zero form submit/action changes) */
    var statusNodes = document.querySelectorAll('#formStatus, .form-status');
    for (var s = 0; s < statusNodes.length; s++) {
      (function (statusEl) {
        statusEl.setAttribute('data-fp-ripple', '1');

        var lastStamped = false;
        var obs = null;
        var obsOpts = { attributes: true, attributeFilter: ['class'], childList: true };

        function syncStamp() {
          var hasText = (statusEl.textContent || '').trim().length > 0;
          var isSuccess = statusEl.classList.contains('is-success');
          if (obs) obs.disconnect();
          try {
            if (isSuccess && hasText) {
              if (!statusEl.querySelector('.fp-stamp')) {
                var stamp = document.createElement('span');
                stamp.className = 'fp-stamp';
                stamp.setAttribute('aria-hidden', 'true');
                stamp.appendChild(miniTemplate.cloneNode(true));
                statusEl.insertBefore(stamp, statusEl.firstChild);
              }
              if (!statusEl.classList.contains('fp-has-stamp')) {
                statusEl.classList.add('fp-has-stamp');
              }
              if (!lastStamped) {
                lastStamped = true;
                spawnRipple(statusEl, 0, 0);
              }
            } else if (!hasText || !isSuccess) {
              lastStamped = false;
              if (statusEl.classList.contains('fp-has-stamp')) {
                statusEl.classList.remove('fp-has-stamp');
              }
              var old = statusEl.querySelector('.fp-stamp');
              if (old && old.parentNode) old.parentNode.removeChild(old);
            }
          } finally {
            if (obs) obs.observe(statusEl, obsOpts);
          }
        }

        obs = new MutationObserver(syncStamp);
        syncStamp();
      })(statusNodes[s]);
    }
  }

  function boot() {
    initWatermarks();
    initInteractiveRipples();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
