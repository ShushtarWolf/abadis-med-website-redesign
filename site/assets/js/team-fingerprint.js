/* About team fingerprint: large ridge print made of coworker marks. */
(function () {
  'use strict';
  var root = document.querySelector('#team.team-fp');
  if (!root) return;
  var stage = root.querySelector('.team-fp-stage');
  var cv = stage && stage.querySelector('canvas');
  var tip = root.querySelector('.team-fp-tip');
  var people = Array.prototype.slice.call(root.querySelectorAll('.team-fp-person'));
  if (!stage || !cv || !tip || !people.length) return;
  shuffle(people);

  var TAU = Math.PI * 2;
  var ctx = cv.getContext('2d');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hits = [];
  var active = -1;
  var pinned = -1;
  var W = 0, H = 0, dpr = 1, size = 58;

  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }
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
  function fbm(x, y) { return vn(x, y) * 0.65 + vn(x * 2.1 + 5.2, y * 2.1 + 1.3) * 0.35; }
  function gapNoise(k, th) {
    return vn(Math.cos(th) * 3.1 + k * 0.37 + 11, Math.sin(th) * 3.1 + k * 0.23 + 7.9);
  }
  function themeDark() {
    var t = document.documentElement.getAttribute('data-theme');
    return t === 'dark' || t === 'noir';
  }
  function fingerprint(cx, cy, R, opt, target) {
    var cxt = target || ctx;
    var N = opt.N || 20, sp = R / N, A = 0.72, f = 1.7, ax = 0.86, thr = 0.68, seed = opt.seed || 0;
    cxt.save();
    cxt.translate(cx, cy);
    cxt.rotate(opt.rot || 0);
    cxt.lineJoin = 'round';
    cxt.lineCap = 'round';
    var rgb = opt.rgb || '5,104,107';
    for (var k = 1; k <= N; k++) {
      var u = k / N, rb = k * sp, M = Math.min(180, Math.max(28, (TAU * rb * ax / 4.2) | 0));
      var edge = 1 - Math.pow(Math.max(0, (u - 0.76) / 0.24), 2);
      var a = (opt.alpha || 1) * (0.98 - 0.22 * u) * edge;
      cxt.strokeStyle = 'rgba(' + rgb + ',' + Math.min(1, a).toFixed(3) + ')';
      cxt.lineWidth = opt.lw || Math.max(1.1, R / 18);
      cxt.beginPath();
      var pen = false;
      for (var m = 0; m <= M; m++) {
        var th = m / M * TAU;
        if (gapNoise(k + seed, th) > thr) { pen = false; continue; }
        var c = Math.cos(th), s = Math.sin(th);
        var n = fbm(c * f + k * 0.11 + 7.3 + seed, s * f + 2.1 + seed);
        var d = (n - 0.5) * 2 * A * sp * Math.min(1, k / 8);
        var r = rb + d;
        var core = (1 - u) * (1 - u);
        var x = c * r * ax + Math.sin(k * 0.21) * core * sp * 5;
        var y = s * r - core * sp * N * 0.1;
        if (pen) cxt.lineTo(x, y); else { cxt.moveTo(x, y); pen = true; }
      }
      cxt.stroke();
    }
    cxt.restore();
  }
  function bigRidge(cx, cy, R, alpha, rgb) {
    var N = 48, sp = R / N, A = 0.75, f = 1.7, ax = 0.84, thr = 0.66;
    ctx.lineCap = 'round';
    for (var k = 1; k <= N; k++) {
      var u = k / N, rb = k * sp, M = Math.min(360, Math.max(40, (TAU * rb * ax / 6) | 0));
      var edge = 1 - Math.pow(Math.max(0, (u - 0.8) / 0.2), 2);
      ctx.strokeStyle = 'rgba(' + rgb + ',' + (alpha * edge).toFixed(3) + ')';
      ctx.lineWidth = Math.max(1.2, R / 180);
      ctx.beginPath();
      var pen = false;
      for (var m = 0; m <= M; m++) {
        var th = m / M * TAU;
        if (gapNoise(k, th) > thr) { pen = false; continue; }
        var c = Math.cos(th), s = Math.sin(th);
        var n = fbm(c * f + k * 0.11 + 7.3, s * f + 2.1);
        var d = (n - 0.5) * 2 * A * sp * Math.min(1, k / 8);
        var r = rb + d;
        var core = (1 - u) * (1 - u);
        var x = cx + c * r * ax + Math.sin(k * 0.21) * core * sp * 5;
        var y = cy + s * r - core * sp * N * 0.1;
        if (pen) ctx.lineTo(x, y); else { ctx.moveTo(x, y); pen = true; }
      }
      ctx.stroke();
    }
  }
  function sampleRidges(cx, cy, R) {
    var N = 36, sp = R / N, A = 0.75, f = 1.7, ax = 0.84, thr = 0.66;
    var pts = [];
    for (var k = 3; k <= N; k += 3) {
      var u = k / N, rb = k * sp, M = Math.min(420, Math.max(48, (TAU * rb * ax / 4) | 0));
      var prev = null;
      for (var m = 0; m <= M; m++) {
        var th = m / M * TAU;
        if (gapNoise(k, th) > thr) { prev = null; continue; }
        var c = Math.cos(th), s = Math.sin(th);
        var n = fbm(c * f + k * 0.11 + 7.3, s * f + 2.1);
        var d = (n - 0.5) * 2 * A * sp * Math.min(1, k / 8);
        var r = rb + d;
        var core = (1 - u) * (1 - u);
        var x = cx + c * r * ax + Math.sin(k * 0.21) * core * sp * 5;
        var y = cy + s * r - core * sp * N * 0.1;
        var ang = prev ? Math.atan2(y - prev[1], x - prev[0]) : 0;
        pts.push({ x: x, y: y, ang: ang });
        prev = [x, y];
      }
    }
    return pts;
  }
  function pick(pts, n) {
    if (!pts.length) return [];
    var chosen = [pts[Math.floor(pts.length * 0.18)]];
    while (chosen.length < n) {
      var best = null, bestD = -1;
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i], md = 1e12;
        for (var j = 0; j < chosen.length; j++) {
          var c = chosen[j];
          var dd = (p.x - c.x) * (p.x - c.x) + (p.y - c.y) * (p.y - c.y);
          if (dd < md) md = dd;
        }
        if (md > bestD) { bestD = md; best = p; }
      }
      chosen.push(best);
    }
    return chosen;
  }
  function hideTip() {
    tip.hidden = true;
    active = -1;
    hits.forEach(function (btn) { btn.setAttribute('aria-expanded', 'false'); });
    draw(false);
  }
  function placeTip(i) {
    var btn = hits[i];
    if (!btn) return;
    var name = people[i].getAttribute('data-name') || '';
    var role = people[i].getAttribute('data-role') || '';
    var photo = people[i].getAttribute('data-photo') || '';
    var img = tip.querySelector('img');
    tip.querySelector('strong').textContent = name;
    tip.querySelector('span').textContent = role;
    if (photo) {
      img.hidden = false;
      img.alt = name;
      if (img.getAttribute('src') !== photo) {
        img.onload = function () { if (active === i) placeTip(i); };
        img.src = photo;
      }
    } else {
      img.hidden = true;
      img.removeAttribute('src');
      img.alt = '';
    }
    tip.hidden = false;
    var stageRect = stage.getBoundingClientRect();
    var btnRect = btn.getBoundingClientRect();
    var x = btnRect.left - stageRect.left + btnRect.width / 2;
    var y = btnRect.top - stageRect.top + btnRect.height / 2;
    var tw = tip.offsetWidth;
    var th = tip.offsetHeight;
    var left = Math.max(8, Math.min(W - tw - 8, x - tw / 2));
    var top = y - size * 1.15 - th - 10;
    if (top < 8) top = Math.min(H - th - 8, y + size * 1.15 + 10);
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }
  function show(i, pin) {
    if (i < 0 || i >= hits.length) return;
    active = i;
    if (pin) pinned = i;
    hits.forEach(function (btn, idx) {
      btn.setAttribute('aria-expanded', idx === i ? 'true' : 'false');
    });
    draw(false);
    placeTip(i);
  }
  function nearest(x, y) {
    var best = -1, bestD = 1e12;
    var maxD = Math.max(size * 1.45, 22);
    var stageRect = stage.getBoundingClientRect();
    for (var i = 0; i < hits.length; i++) {
      var btnRect = hits[i].getBoundingClientRect();
      var bx = btnRect.left - stageRect.left + btnRect.width / 2;
      var by = btnRect.top - stageRect.top + btnRect.height / 2;
      var d = Math.hypot(x - bx, y - by);
      if (d < bestD) { bestD = d; best = i; }
    }
    return bestD <= maxD ? best : -1;
  }
  function draw(rebuildHits) {
    var dark = themeDark();
    var ridge = dark ? '94,234,212' : '41,120,115';
    var mark = dark ? '94,234,212' : '5,104,107';
    var mobile = W < 520;
    var cx = W / 2, cy = H / 2 + (mobile ? 6 : 0);
    var R = mobile ? Math.min(W * 0.43, H * 0.34) : Math.min(W * 0.36, H * 0.40);
    size = mobile ? Math.max(22, Math.min(30, W / (people.length > 22 ? 15 : 14))) : 58;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    bigRidge(cx, cy, R, dark ? 0.28 : 0.20, ridge);
    var pts = sampleRidges(cx, cy, R * 0.92);
    var chosen = pick(pts, people.length);
    if (rebuildHits && hits.length !== people.length) {
      hits.forEach(function (btn) { btn.remove(); });
      hits = [];
    }
    chosen.forEach(function (p, i) {
      var former = people[i].getAttribute('data-status') === 'former';
      var btn = hits[i];
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'team-fp-hit';
        btn.setAttribute('aria-expanded', 'false');
        var disc = document.createElement('canvas');
        disc.className = 'team-fp-disc';
        disc.setAttribute('aria-hidden', 'true');
        btn.appendChild(disc);
        stage.appendChild(btn);
        hits.push(btn);
        btn.addEventListener('pointerenter', function () { if (pinned < 0) show(i, false); });
        btn.addEventListener('focus', function () { show(i, true); });
        btn.addEventListener('focusin', function () { show(i, true); });
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          if (pinned === i) { pinned = -1; hideTip(); }
          else show(i, true);
        });
      }
      var hit = Math.max(mobile ? 36 : 52, size * 2.05);
      btn.style.left = p.x + 'px';
      btn.style.top = p.y + 'px';
      btn.style.width = hit + 'px';
      btn.style.height = hit + 'px';
      var near = 1e9;
      for (var n = 0; n < chosen.length; n++) {
        if (n === i) continue;
        var nd = Math.hypot(p.x - chosen[n].x, p.y - chosen[n].y);
        if (nd < near) near = nd;
      }
      var travel = mobile ? (5 + (i % 4)) : (8 + (i % 5));
      if (near < size * 2 + travel) travel = mobile ? 5 : 8;
      var rx = p.x - W / 2, ry = p.y - H / 2;
      var rlen = Math.hypot(rx, ry) || 1;
      var tx = -ry / rlen, ty = rx / rlen;
      var dx = tx * travel, dy = ty * travel;
      if (p.x + dx - size < 2 || p.x + dx + size > W - 2 || p.y + dy - size < 2 || p.y + dy + size > H - 2) {
        dx = -dx;
        dy = -dy;
      }
      var rot = ((i % 5) - 2) * 0.7;
      if (!rot) rot = 1.1;
      btn.style.setProperty('--fp-dur', (5 + (i % 4) * 0.75).toFixed(2) + 's');
      btn.style.setProperty('--fp-delay', (-(i * 0.53 + (i % 3) * 0.41)).toFixed(2) + 's');
      btn.style.setProperty('--fp-dx', dx.toFixed(2) + 'px');
      btn.style.setProperty('--fp-dy', dy.toFixed(2) + 'px');
      btn.style.setProperty('--fp-rot', rot.toFixed(2) + 'deg');
      btn.setAttribute('data-person', people[i].getAttribute('data-name') || '');
      btn.setAttribute('aria-label', (people[i].getAttribute('data-name') || '') + ' — ' + (people[i].getAttribute('data-role') || ''));
      btn.setAttribute('aria-controls', tip.id);
      var discCv = btn.querySelector('.team-fp-disc');
      var dsz = Math.ceil(Math.max(hit, size * 2.5));
      discCv.width = Math.round(dsz * dpr);
      discCv.height = Math.round(dsz * dpr);
      discCv.style.width = dsz + 'px';
      discCv.style.height = dsz + 'px';
      discCv.style.maxWidth = 'none';
      var dctx = discCv.getContext('2d');
      dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dctx.clearRect(0, 0, dsz, dsz);
      fingerprint(dsz / 2, dsz / 2, size, {
        seed: i + 2,
        rot: p.ang * 0.4,
        lw: mobile ? 1.05 : 1.55,
        alpha: former ? 0.45 : 1,
        rgb: former ? ridge : mark
      }, dctx);
      if (i === active) {
        dctx.beginPath();
        dctx.arc(dsz / 2, dsz / 2, size * 1.15, 0, TAU);
        dctx.strokeStyle = '#5eead4';
        dctx.lineWidth = mobile ? 2 : 3;
        dctx.stroke();
      }
    });
    if (active >= 0) placeTip(active);
  }
  function resize() {
    var rect = stage.getBoundingClientRect();
    var nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    var nextW = Math.max(1, Math.round(rect.width));
    var nextH = Math.max(1, Math.round(rect.height));
    if (nextW === W && nextH === H && nextDpr === dpr) return;
    dpr = nextDpr;
    W = nextW;
    H = nextH;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    draw(true);
  }

  stage.addEventListener('pointerleave', function () {
    if (pinned < 0 && document.activeElement && !stage.contains(document.activeElement)) hideTip();
    else if (pinned < 0 && !(document.activeElement && document.activeElement.classList.contains('team-fp-hit'))) hideTip();
  });
  stage.addEventListener('pointerup', function (e) {
    if (e.target.closest('.team-fp-hit')) return;
    var rect = stage.getBoundingClientRect();
    var i = nearest(e.clientX - rect.left, e.clientY - rect.top);
    if (i >= 0) show(i, true);
    else { pinned = -1; hideTip(); }
  });
  document.addEventListener('pointerdown', function (e) {
    if (!root.contains(e.target)) { pinned = -1; hideTip(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { pinned = -1; hideTip(); }
  });
  root.addEventListener('focusout', function (e) {
    if (e.relatedTarget && root.contains(e.relatedTarget)) return;
    if (pinned < 0) hideTip();
  });
  window.addEventListener('resize', resize);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(stage);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(resize);
  new MutationObserver(function () { draw(false); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (reduce) root.classList.add('is-reduced');
  tip.hidden = true;
  resize();
})();
