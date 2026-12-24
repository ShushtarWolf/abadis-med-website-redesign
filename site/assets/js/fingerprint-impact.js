/* Homepage #impact F1 fingerprint watermark (approved mockup 1D).
   Ridge geometry matches fingerprint-motif.js / fingerprint-hero.js / footer-motion.js.
   Decorative only: aria-hidden, pointer-events none. Homepage does not load the
   section-band motif add-on, so this injects only into #impact. */
(function () {
  'use strict';
  var section = document.getElementById('impact');
  if (!section || section.querySelector(':scope > .fp-impact-wm')) return;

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
    svg.setAttribute('class', 'fp-impact-wm-svg');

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
  wrap.className = 'fp-impact-wm';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.appendChild(buildFingerprintSvg());
  section.insertBefore(wrap, section.firstChild);
})();
