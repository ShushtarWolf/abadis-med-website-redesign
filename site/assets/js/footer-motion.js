/* Footer scroll motion driver (see footer-motion.css).
   Desktop: fallback only for browsers without CSS scroll-driven animations
     (progress 0 when the footer's top touches the screen bottom, 1 just before it has fully entered).
   Phones (<=760px): always JS, in every browser, so iOS Safari behaves the same:
     progress runs while the footer's top edge moves from the screen bottom to ~30% from the top
     (finishing early, never later than just before the page bottom), with light smoothing.
   ?fm=js forces the JS path on desktop too (for testing). */
(function () {
  var f = document.querySelector('.site-footer');
  if (!f) return;
  var root = document.documentElement;
  var force = /[?&]fm=js\b/.test(location.search);
  var native = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()'));
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var phoneMq = window.matchMedia('(max-width: 760px)');
  var PHONE_END = 0.30;       // footer top at 30% of the screen height = flat
  var SMOOTH = 0.2;           // phones: share of the remaining distance covered per frame
  var vh = 0, vw = 0, cur = -1, raf = 0, active = false;

  function num(name, dflt) {
    var v = parseFloat(getComputedStyle(f).getPropertyValue(name));
    return isNaN(v) ? dflt : v;
  }
  function measureViewport() {
    // Keep the height stable while the iOS URL bar shows/hides; re-measure only when the width changes (rotation).
    var w = root.clientWidth;
    if (w !== vw || !vh) { vw = w; vh = window.innerHeight; }
  }
  function target() {
    var y = 0, el = f; while (el) { y += el.offsetTop; el = el.offsetParent; }
    var top = y - window.pageYOffset;          // layout position (ignores the transform); rubber-band is clamped below
    var range;
    if (phoneMq.matches) {
      var maxScroll = root.scrollHeight - vh;
      var endTop = Math.max(vh * PHONE_END, y - maxScroll + 8); // must be reachable before the page ends
      range = vh - endTop;
    } else {
      range = Math.min(f.offsetHeight, vh) * 0.92; // matches 'entry 0% entry 92%' in the CSS
    }
    return Math.max(0, Math.min(1, (vh - top) / (range || 1)));
  }
  function apply(p) {
    if (p >= 0.999) { f.style.transform = ''; return; }
    var k = 1 - p;
    var tilt = num('--fm-tilt', -22), scale = num('--fm-scale', .94);
    f.style.transform = 'perspective(1000px) rotateX(' + (tilt * k).toFixed(3) + 'deg) scale(' + (1 - (1 - scale) * k).toFixed(4) + ')';
  }
  function frame() {
    raf = 0;
    if (!active) return;
    if (rm.matches) { f.style.transform = ''; cur = -1; return; }
    var t = target();
    if (cur < 0 || !phoneMq.matches) cur = t;
    else cur += (t - cur) * SMOOTH;
    if (Math.abs(t - cur) < 0.002) cur = t;
    apply(cur);
    if (cur !== t) raf = requestAnimationFrame(frame);
  }
  function req() { if (!raf) raf = requestAnimationFrame(frame); }
  function setup() {
    var want = force || !native || phoneMq.matches;
    if (want !== active) {
      active = want;
      root.classList.toggle('fm-js', want);
      if (!want) { f.style.transform = ''; cur = -1; }
    }
    measureViewport();
    if (active) { cur = -1; req(); }
  }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', function () { measureViewport(); req(); });
  window.addEventListener('orientationchange', function () { vh = 0; setTimeout(setup, 250); });
  [rm, phoneMq].forEach(function (m) {
    if (m.addEventListener) m.addEventListener('change', setup); else if (m.addListener) m.addListener(setup);
  });
  setup();
})();

/* Subtle F1 fingerprint watermark on .site-footer.
   Ridge geometry matches fingerprint-motif.js / fingerprint-hero.js.
   aria-hidden, pointer-events none, injected once. */
(function () {
  'use strict';
  var footer = document.querySelector('.site-footer');
  if (!footer || footer.querySelector(':scope > .fp-foot-wm')) return;

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var TAU = Math.PI * 2;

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

  function buildFingerprintSvg() {
    var rings = 22, steps = 68, w = 420, h = 460;
    var cx = w * 0.5, cy = h * 0.52, sp = 8.6, sw = 1.25, gapThr = 0.74;
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('class', 'fp-foot-wm-svg');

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

  var wrap = document.createElement('div');
  wrap.className = 'fp-foot-wm';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.appendChild(buildFingerprintSvg());
  footer.insertBefore(wrap, footer.firstChild);
})();
