/* Angry Bags (Abadis Med). Savings use only config.json (dial-practical surgery formula, n = 1 per jar). */
(function () {
  'use strict';
  var M = Matter, Eng = M.Engine, Bodies = M.Bodies, Body = M.Body, Comp = M.Composite, Events = M.Events;
  var STORE = 'abadis-slingshot-v1', AB = window.AngryBagsApi;
  var TEST = false;
  try { TEST = new URLSearchParams(location.search).get('test') === '1'; } catch (e) {}
  var canvas = document.getElementById('view'), ctx = canvas.getContext('2d');
  var $ = function (id) { return document.getElementById(id); };
  var cfg, i18n, per, lang = 'fa', W, H, dpr = 1, view = { s: 1, ox: 0, oy: 0 };
  var IMG = {}, engine, level = null, prog, soundOn = false;
  var props = [], parts = [], floats = [], oaks = [], streams = [], actors = [], splashes = [];
  var aim = null, bag = null, flying = null, slow = 0, shake = 0, lastT = 0, acc = 0, fps = 60, frames = 0, fpsT = 0;
  var errors = [];
  var DIM = {
    jar1: [74, 118], jar2: [74, 118], jar3: [64, 136], bucket: [104, 112], can: [70, 120], sink: [146, 128],
    crate: [104, 104], stone: [110, 102], plank: [290, 30], nurse: [150, 225]
  };
  var BREAK = { jar1: 2.6, jar2: 2.6, jar3: 2.4, bucket: 3.4, can: 3.0, sink: 4.4 };
  var WATER_LEN = { jar1: 170, jar2: 170, jar3: 190, bucket: 260, can: 0, sink: 330 };
  var WASTE = { jar1: 1, jar2: 1, jar3: 1, bucket: 1, can: 1, sink: 1 };
  var JAR = { jar1: 1, jar2: 1, jar3: 1 };

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function t(k, v) { var s = (i18n[lang] && i18n[lang][k]) || k; if (v) Object.keys(v).forEach(function (n) { s = s.split('{' + n + '}').join(v[n]); }); return s; }
  function fmt(n, d) { return Number(n).toLocaleString(lang === 'fa' ? 'fa-IR' : lang === 'ar' ? 'ar-EG' : 'en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function money(c) { return c >= 1e6 ? fmt(c / 1e6, 2) + ' ' + t('million') : fmt(Math.round(c)) + ' ' + t('toman'); }
  function hours(h) { return fmt(h, 2) + ' ' + t('hour'); }
  function litres(l) { return fmt(l, 1) + ' ' + t('litre'); }

  /* ---------- audio (silent until first tap) ---------- */
  var audio = (function () {
    var ac, master;
    function ensure() { if (ac) return; var A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination); }
    function tone(f, d, type, peak, slide) {
      if (!ac || !soundOn) return; var o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime;
      o.type = type || 'sine'; o.frequency.setValueAtTime(f, n); if (slide) o.frequency.exponentialRampToValueAtTime(slide, n + d);
      g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(peak || 0.08, n + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, n + d);
      o.connect(g); g.connect(master); o.start(n); o.stop(n + d + 0.05);
    }
    function noise(d, f, peak, q) {
      if (!ac || !soundOn) return; var n = ac.currentTime, len = Math.ceil(ac.sampleRate * d), b = ac.createBuffer(1, len, ac.sampleRate), x = b.getChannelData(0);
      for (var i = 0; i < len; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
      var s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = q || 1; g.gain.value = peak || 0.2;
      s.connect(fl); fl.connect(g); g.connect(master); s.start(n);
    }
    return {
      on: function (v) { ensure(); if (!ac) return; ac.resume(); master.gain.setTargetAtTime(v ? 0.8 : 0, ac.currentTime, 0.05); },
      stretch: function (k) { tone(160 + k * 220, 0.06, 'triangle', 0.025); },
      whoosh: function () { noise(0.35, 900, 0.18, 0.7); },
      glass: function () { [1800, 2400, 3100].forEach(function (f, i) { setTimeout(function () { tone(f + Math.random() * 300, 0.25, 'sine', 0.04); }, i * 35); }); noise(0.18, 4000, 0.12, 2); },
      thud: function (v) { tone(90 + Math.random() * 30, 0.14, 'sine', clamp(v * 0.02, 0.02, 0.1), 50); },
      splash: function () { noise(0.6, 700, 0.22, 0.6); },
      pop: function () { tone(520, 0.12, 'sine', 0.06, 900); },
      seed: function () { tone(880 + Math.random() * 300, 0.18, 'sine', 0.03, 1400); },
      free: function () { [523, 659, 784].forEach(function (f, i) { setTimeout(function () { tone(f, 0.3, 'sine', 0.05); }, i * 90); }); },
      win: function () { [523, 659, 784, 1046].forEach(function (f, i) { setTimeout(function () { tone(f, 0.5, 'triangle', 0.05); }, i * 130); }); },
      chirp: function (fly) { if (fly) { tone(1800, 0.09, 'sine', 0.022, 2400); setTimeout(function () { tone(2100, 0.08, 'sine', 0.018, 1600); }, 110); } else { tone(1400, 0.07, 'sine', 0.018, 1900); } }
    };
  })();
  function setSound(v) { soundOn = v; audio.on(v); var b = $('soundBtn'); b.textContent = v ? '🔊' : '🔇'; b.setAttribute('aria-pressed', v ? 'true' : 'false'); b.setAttribute('aria-label', t('sound')); try { localStorage.setItem('abadis-slingshot-sound', v ? '1' : '0'); } catch (e) {} }
  var firstTap = false;
  function onFirstTap() { if (firstTap) return; firstTap = true; var p = '1'; try { p = localStorage.getItem('abadis-slingshot-sound') || '1'; } catch (e) {} setSound(p === '1'); }

  /* ---------- progress ---------- */
  function loadProg() { try { var p = JSON.parse(localStorage.getItem(STORE) || 'null'); if (p && p.stars) return p; } catch (e) {} return { stars: {}, unlocked: 1, total: { water: 0, hours: 0, cost: 0, oaks: 0 } }; }
  function saveProg() { try { localStorage.setItem(STORE, JSON.stringify(prog)); } catch (e) {} }

  /* ---------- level ---------- */
  function sprFor(kind) { return { nurse: 'nurse_wash', rock: 'boulder', ledge: 'stone', mover: 'plank' }[kind] || kind; }
  function addBody(b, kind, w, h) { b.kind = kind; b.w = w; b.h = h; b.spr = sprFor(kind); b.home = { x: b.position.x, y: b.position.y }; Comp.add(engine.world, b); return b; }
  function buildLevel(idx) {
    var L = cfg.levels[idx], G = cfg.world.ground;
    if (engine) { Comp.clear(engine.world, false); Eng.clear(engine); }
    engine = Eng.create({ positionIterations: 8, velocityIterations: 6 });
    engine.gravity.y = 1;
    Comp.add(engine.world, [
      Bodies.rectangle(800, G + 60, 6000, 120, { isStatic: true, friction: 0.9, label: 'ground' }),
      Bodies.rectangle(-400, 400, 100, 2000, { isStatic: true, label: 'wall' })
    ]);
    props = []; parts = []; floats = []; oaks = []; streams = []; actors = []; splashes = [];
    resetWildlife();
    level = { idx: idx, def: L, bagsLeft: L.bags, used: 0, waste: 0, wasteTotal: 0, nurses: 0, nursesTotal: 0, freed: 0,
      water: 0, hours: 0, cost: 0, oaks: 0, jars: 0, start: performance.now(), settled: false, over: false, endAt: 0, idleSince: 0, wind: L.wind || 0, movers: [] };
    var tops = [];
    L.items.forEach(function (it, ii) {
      var k = it[0], x = it[1], on = it[2], b;
      var yb = on === 'g' ? G : (typeof on === 'number' && k !== 'mover' ? tops[on] : on);
      tops[ii] = yb - (k === 'rock' ? it[3] * 1.9 : k === 'ledge' ? it[4] : k === 'mover' ? 0 : DIM[k][1]);
      if (k === 'mover') tops[ii] = on;
      if (k === 'rock') { b = Bodies.circle(x, yb - it[3] * 0.9, it[3], { isStatic: true, friction: 0.9 }); addBody(b, 'rock', it[3] * 2, it[3] * 2); return; }
      if (k === 'ledge') { b = Bodies.rectangle(x, yb - it[4] / 2, it[3], it[4], { isStatic: true, friction: 0.9 }); addBody(b, 'ledge', it[3], it[4]); return; }
      if (k === 'mover') { b = Bodies.rectangle(x, yb + 14, it[3], 28, { isStatic: true, friction: 1 }); addBody(b, 'mover', it[3], 28); b.amp = it[4]; b.x0 = x; b.y0 = yb + 14; level.movers.push(b); return; }
      var d = DIM[k], w = d[0], h = d[1];
      var opts = { friction: 0.8, frictionStatic: 1, restitution: 0.05, density: 0.0012, chamfer: { radius: Math.min(6, w * 0.1) } };
      if (k === 'stone') opts.density = 0.004;
      if (k === 'plank') opts.density = 0.0016;
      if (k === 'nurse') { opts.density = 0.003; opts.inertia = Infinity; }
      if (WASTE[k]) opts.density = k === 'sink' ? 0.004 : 0.0015;
      /* The nurse's sink stays anchored beside her and upright; it still breaks on a hard hit. */
      if (k === 'sink') { opts.isStatic = true; opts.inertia = Infinity; }
      b = Bodies.rectangle(x, yb - h / 2, w, h, opts);
      addBody(b, k, w, h);
      if (WASTE[k]) { level.waste++; level.wasteTotal++; }
      if (k === 'nurse') { level.nurses++; level.nursesTotal++; }
    });
    Events.on(engine, 'collisionStart', onCollide);
    for (var i = 0; i < 90; i++) Eng.update(engine, 1000 / 60);
    Comp.allBodies(engine.world).forEach(function (b) { if (!b.isStatic) { Body.setVelocity(b, { x: 0, y: 0 }); Body.setAngularVelocity(b, 0); b.home = { x: b.position.x, y: b.position.y }; } });
    level.settled = true; level.armedAt = performance.now() + 400;
    loadBag();
    paintHud();
  }
  function slingPt() { return { x: cfg.world.slingX, y: cfg.world.slingY }; }
  function loadBag() {
    if (!level || level.bagsLeft <= 0) { bag = null; return; }
    var p = slingPt();
    bag = { x: p.x, y: p.y, loaded: true, pop: performance.now() };
  }
  function relSpeed(a, b) { var va = a.velocity, vb = b.velocity; return Math.hypot(va.x - vb.x, va.y - vb.y); }
  function onCollide(e) {
    if (!level || !level.settled || performance.now() < level.armedAt) return;
    e.pairs.forEach(function (p) {
      var a = p.bodyA, b = p.bodyB, v = relSpeed(a, b);
      [[a, b], [b, a]].forEach(function (q) {
        var x = q[0], o = q[1];
        if (x.kind === 'bag' && !x.burst && v > 1) { x.burst = performance.now() + 60; }
        if (WASTE[x.kind] && !x.dead) {
          var thr = ((level.def.break && level.def.break[x.kind]) || BREAK[x.kind]) * (o.kind === 'bag' ? 0.7 : 1);
          if (v > thr) x.breakAt = performance.now();
          else if (o.kind === 'bag' && level.def.bagBreak && level.def.bagBreak.indexOf(x.kind) >= 0) x.breakAt = performance.now();
          else if (v > 1.5) audio.thud(v);
        }
        if (x.kind === 'nurse' && !x.freed && o.label !== 'ground' && v > (o.kind === 'bag' ? 1.2 : 1.8)) x.freeAt = performance.now();
      });
      if (v > 4 && (a.kind === 'bag' || b.kind === 'bag')) shake = Math.min(14, v * 1.2);
    });
  }
  function destroyWaste(b) {
    if (b.dead) return; b.dead = true; Comp.remove(engine.world, b);
    level.waste--;
    var x = b.position.x, y = b.position.y;
    if (b.kind === 'can') audio.thud(6); else audio.glass();
    if (WATER_LEN[b.kind]) { audio.splash(); splashes.push({ x: x, y: y, t: performance.now(), s: b.kind === 'sink' ? 1.3 : 0.9 }); streams.push({ x: x, len: 0, max: WATER_LEN[b.kind], t: performance.now() }); }
    for (var i = 0; i < 18; i++) parts.push({ x: x, y: y, vx: (Math.random() - 0.5) * 9, vy: -Math.random() * 9, life: 900 + Math.random() * 600, t: performance.now(), c: b.kind === 'can' ? '#c9a37a' : (i % 3 ? 'rgba(160,215,235,.9)' : 'rgba(120,80,40,.8)'), r: 2 + Math.random() * 4, g: 0.35 });
    plantOak(x + (Math.random() - 0.5) * 30, true);
    if (JAR[b.kind]) {
      level.jars++; level.water += per.water; level.hours += per.hours; level.cost += per.cost;
      floats.push({ x: x, y: y - 40, text: '+' + litres(per.water), t: performance.now(), c: '#1f6f9a' });
      bump('cWater'); bump('cStaff'); bump('cMoney'); showSavebar(2600);
    }
    paintHud();
    if (level.waste === 0) { slow = performance.now() + 1300; audio.win(); maybeEnd(); if (!level.endAt) { var hn = $('hint'); hn.textContent = t('hintNurse'); hn.hidden = false; } }
  }
  function maybeEnd() {
    if (!level || level.endAt || level.waste > 0) return;
    if (level.freed >= level.nursesTotal || (level.bagsLeft <= 0 && !flying && !bag)) { level.endAt = performance.now() + 2600; $('hint').hidden = true; }
  }
  function freeNurse(b) {
    if (b.freed) return; b.freed = true; Comp.remove(engine.world, b);
    level.freed++; audio.free();
    var vb0 = viewBox(), nx = clamp(b.home.x, vb0.l + 150, vb0.r - 60);
    actors.push({ x: nx + 34, y: cfg.world.ground, t: performance.now(), dir: -1 });
    /* Levels that already have a sink keep that one; don't add a second sink beside her. */
    var hasSink = Comp.allBodies(engine.world).some(function (o) { return o.kind === 'sink' && !o.dead; }) || props.some(function (p) { return p.n === 'sink'; });
    if (!hasSink) props.push({ x: Math.min(nx - b.w * 0.18 - 6, vb0.r - 150), n: 'sink', angle: 0 });
    floats.push({ x: b.position.x, y: b.position.y - 120, text: t('freed'), t: performance.now(), c: '#0d5962', big: true });
    for (var i = 0; i < 14; i++) parts.push({ x: b.position.x, y: b.position.y - 60, vx: (Math.random() - 0.5) * 6, vy: -2 - Math.random() * 5, life: 1100, t: performance.now(), c: i % 2 ? '#ffe7a0' : '#bff0e6', r: 2 + Math.random() * 3, g: 0.08, glow: true });
    paintHud();
    maybeEnd();
  }
  /* Oaks grow in background slots spread across the whole width, on the painted slope.
     Slots are never behind the slingshot or HUD, and a slot hidden by gameplay objects is skipped. */
  var OAK_SLOTS = [
    { x: 372, lift: 290, s: 0.6 }, { x: 1252, lift: 300, s: 0.5 }, { x: 812, lift: 285, s: 0.56 },
    { x: 1502, lift: 320, s: 0.44 }, { x: 584, lift: 320, s: 0.46 }, { x: 1032, lift: 320, s: 0.44 },
    { x: 1390, lift: 270, s: 0.58 }, { x: 470, lift: 315, s: 0.42 }, { x: 922, lift: 275, s: 0.62 },
    { x: 1146, lift: 270, s: 0.6 }, { x: 690, lift: 270, s: 0.60 }, { x: 480, lift: 250, s: 0.5 },
    { x: 300, lift: 250, s: 0.48 }, { x: 1090, lift: 350, s: 0.36 }, { x: 1300, lift: 355, s: 0.36 },
    { x: 1450, lift: 360, s: 0.34 }, { x: 980, lift: 350, s: 0.36 }, { x: 1190, lift: 350, s: 0.38 },
    { x: 740, lift: 350, s: 0.38 }, { x: 850, lift: 350, s: 0.36 }, { x: 580, lift: 350, s: 0.36 },
    { x: 1530, lift: 230, s: 0.4 }, { x: 1370, lift: 240, s: 0.4 }, { x: 1000, lift: 250, s: 0.4 },
    { x: 660, lift: 210, s: 0.44 }, { x: 930, lift: 200, s: 0.44 }, { x: 1180, lift: 210, s: 0.44 }
  ];
  function viewBox() { return { l: -view.ox / view.s, t: -view.oy / view.s, r: (W - view.ox) / view.s, b: (H - view.oy) / view.s }; }
  function hudBottomWorld() {
    var bot = 0;
    ['hud', 'savebar'].forEach(function (id) {
      var el = $(id); if (!el || el.hidden) return;
      if (id === 'savebar' && el.classList.contains('away')) return;
      var r = el.getBoundingClientRect(); if (r.height) bot = Math.max(bot, r.bottom);
    });
    return (bot + 6 - view.oy) / view.s;
  }
  function overlapArea(a, b) {
    var w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
    return w > 0 && h > 0 ? w * h : 0;
  }
  function bodyBoxes(pad) {
    pad = pad || 0;
    var out = [];
    if (!engine) return out;
    Comp.allBodies(engine.world).forEach(function (b) {
      if (!b.kind || b.kind === 'bag') return;
      var hw = b.w / 2, hh = b.h / 2;
      if (b.kind === 'nurse') { hw = b.h * 0.5; }
      out.push({ x0: b.position.x - hw - pad, x1: b.position.x + hw + pad, y0: b.position.y - hh - pad, y1: b.position.y + hh + pad, kind: b.kind });
    });
    props.forEach(function (p) { out.push({ x0: p.x - 60 - pad, x1: p.x + 60 + pad, y0: cfg.world.ground - 106 - pad, y1: cfg.world.ground + pad, kind: 'sink' }); });
    actors.forEach(function (a) { out.push({ x0: a.x - 60 - pad, x1: a.x + 60 + pad, y0: cfg.world.ground - 235 - pad, y1: cfg.world.ground + pad, kind: 'nurse' }); });
    return out;
  }
  function oakBox(sp) {
    var h = 220 * sp.s, w = h * 0.92, base = cfg.world.ground + 4 - sp.lift;
    return { x0: sp.x - w / 2, x1: sp.x + w / 2, y0: base - h, y1: base };
  }
  function slingBox() { var sx = cfg.world.slingX; return { x0: sx - 95, x1: sx + 80, y0: cfg.world.slingY - 80, y1: cfg.world.ground + 10 }; }
  function oakSlotScore(i) {
    var sp = OAK_SLOTS[i], box = oakBox(sp), vb = viewBox(), pen = 0;
    if (overlapArea(box, slingBox())) pen += 1e6;
    if (box.x0 < vb.l + 8 || box.x1 > vb.r - 8) pen += 1e6;
    if (box.y0 < hudBottomWorld()) pen += 1e5;
    bodyBoxes(6).forEach(function (bb) { pen += overlapArea(box, bb); });
    if (wild && level) {
      var clearing = wildClearing();
      if (clearing) {
        /* Leave one open area on the lower slope for the larger animals. */
        var full = oakBox(sp), h = full.y1 - full.y0, w = h * 0.92;
        var trunk = { x0: sp.x - w * 0.24 - 6, x1: sp.x + w * 0.24 + 6, y0: full.y1 - h, y1: full.y1 + 4 };
        if (overlapArea(trunk, clearing)) pen += 30000;
      }
    }
    return pen;
  }
  function plantOak(x, near) {
    var best = null, bestScore = Infinity, clear = [];
    for (var i = 0; i < OAK_SLOTS.length; i++) {
      if (oaks.some(function (o) { return o.slot === i; })) continue;
      var sc = oakSlotScore(i);
      if (sc <= 1) clear.push(i);
      if (sc < bestScore - 1) { bestScore = sc; best = i; }
    }
    if (clear.length) {
      /* among clear slots, pick the one farthest from the trees already planted, so trees spread out */
      best = clear[0];
      if (oaks.length) {
        var bestD = -Infinity;
        clear.forEach(function (ci) {
          var d = Math.min.apply(null, oaks.map(function (o) { return Math.abs(o.x - OAK_SLOTS[ci].x); }));
          /* Spread trees, without sending them all to the outer edges. */
          d = Math.min(d, 280);
          var tree = oakBox(OAK_SLOTS[ci]);
          wild.items.forEach(function (a) {
            if (!a.fly && overlapArea(tree, wildBox(a))) d -= 400;
          });
          d -= OAK_SLOTS[ci].lift < 240 ? 80 : 0;
          if (d > bestD) { bestD = d; best = ci; }
        });
      }
    }
    if (best == null) return;
    var sp = OAK_SLOTS[best];
    oaks.push({ x: sp.x, lift: sp.lift, g: 0, t: performance.now(), s: sp.s, flip: best % 2 === 1, slot: best });
    level.oaks++;
    audio.seed();
    void x; void near;
  }
  function burstBag(b) {
    if (b.dead) return; b.dead = true; Comp.remove(engine.world, b);
    audio.pop();
    var x = b.position.x, y = b.position.y, vx = b.velocity.x, vy = b.velocity.y;
    for (var i = 0; i < 2; i++) parts.push({ x: x, y: y, vx: (Math.random() - 0.5) * 2.2, vy: 1 + Math.random() * 1.5, life: 900, t: performance.now(), acorn: true, r: 14, g: 1.15, plants: false });
    for (var j = 0; j < 22; j++) parts.push({ x: x, y: y, vx: (Math.random() - 0.5) * 10, vy: (Math.random() - 0.5) * 10, life: 700, t: performance.now(), c: j % 2 ? 'rgba(255,240,180,.95)' : 'rgba(255,255,255,.9)', r: 2 + Math.random() * 3, g: 0.05, glow: true });
    flying = null;
    var owner = level;
    setTimeout(function () { if (level === owner && !level.over) { loadBag(); paintHud(); } }, 180);
  }
  function fire(dx, dy) {
    var p = slingPt(), k = cfg.world.power;
    var b = Bodies.rectangle(bag.x, bag.y, 50, 100, { density: 0.012, friction: 0.5, restitution: 0.2, frictionAir: 0, chamfer: { radius: 14 } });
    b.kind = 'bag'; b.w = 50; b.h = 100; b.spr = 'bag'; b.launched = performance.now();
    Comp.add(engine.world, b);
    Body.setVelocity(b, { x: (p.x - bag.x) * k, y: (p.y - bag.y) * k });
    Body.setAngularVelocity(b, 0.04);
    flying = b; bag = null; level.bagsLeft--; level.used++;
    audio.whoosh();
    paintHud();
    void dx; void dy;
  }

  /* ---------- simulation ---------- */
  function step(dtMs, now) {
    if (!level) return;
    var ts = now < slow ? 0.28 : 1;
    level.movers.forEach(function (m) {
      var nx = m.x0 + Math.sin((now - level.start) / 1400) * m.amp;
      Body.setVelocity(m, { x: nx - m.position.x, y: 0 }); Body.setPosition(m, { x: nx, y: m.y0 });
    });
    if (flying && level.wind) Body.applyForce(flying, flying.position, { x: level.wind * 0.00012 * flying.mass, y: 0 });
    Eng.update(engine, dtMs * ts);
    var all = Comp.allBodies(engine.world);
    all.forEach(function (b) {
      if (b.dead || b.freed) return;
      if (b.kind === 'bag') {
        if ((b.burst && now >= b.burst) || b.position.y > 1100 || b.position.x > 2000 || (now - b.launched > 6000)) burstBag(b);
      } else if (WASTE[b.kind]) {
        var tilted = Math.abs(Math.sin(b.angle)) > 0.75 && b.speed < 0.3 && b.position.y > cfg.world.ground - 80;
        if (b.breakAt || b.position.y > 1100 || b.position.x > 1900 || tilted) destroyWaste(b);
      } else if (b.kind === 'nurse') {
        var moved = Math.hypot(b.position.x - b.home.x, b.position.y - b.home.y) > 26;
        if (b.freeAt || moved || Math.abs(b.angle) > 0.3) freeNurse(b);
      }
    });
  }
  function updateFx(dt, now) {
    var G = cfg.world.ground, ts = now < slow ? 0.28 : 1, k = dt / 16.67 * ts;
    parts = parts.filter(function (p) {
      p.vy += p.g * k; p.x += p.vx * k; p.y += p.vy * k;
      if (p.acorn && p.y > G - 10) {
        p.y = G - 10; if (!p.landed) { p.landed = true; p.vx *= 0.3; p.vy = 0; p.landT = now; if (p.plants) plantOak(p.x); }
        p.vx *= 0.9; p.vy = 0;
      }
      return now - p.t < p.life && !p.landed;
    });
    streams.forEach(function (s) { s.len = Math.min(s.max, s.len + dt * 0.18 * ts); });
    oaks.forEach(function (o) {
      var wet = streams.some(function (s) { return o.x > s.x - 40 && o.x < s.x + s.len + 40; });
      o.wet = wet; o.g = Math.min(1, o.g + dt / 1000 * (wet ? 0.55 : 0.22) * ts);
    });
    /* A freed nurse stays beside her sink, fully inside the visible area. */
    var vb = viewBox();
    actors.forEach(function (a) {
      a.x = clamp(a.x, vb.l + 70, vb.r - 50);
    });
    floats = floats.filter(function (f) { return now - f.t < 1600; });
    splashes = splashes.filter(function (s) { return now - s.t < 900; });
    if (shake > 0) shake = Math.max(0, shake - dt * 0.03);
    updateWildlife(dt, now);
    if (level && !level.over && level.bagsLeft > 0 && !bag && !flying && !aim) {
      if (!level.bagMissingSince) level.bagMissingSince = now;
      else if (now - level.bagMissingSince > 450) { loadBag(); paintHud(); level.bagMissingSince = 0; }
    } else if (level) level.bagMissingSince = 0;
    if (level && !level.over) {
      if (level.endAt && now > level.endAt) endLevel(true);
      else if (!level.endAt && level.waste === 0 && level.bagsLeft <= 0 && !flying && !bag) maybeEnd();
      else if (!level.endAt && level.bagsLeft <= 0 && !flying && !bag) {
        var calm = Comp.allBodies(engine.world).every(function (b) { return b.isStatic || b.speed < 0.25; });
        if (calm) { if (!level.idleSince) level.idleSince = now; else if (now - level.idleSince > 1800) endLevel(false); }
        else level.idleSince = 0;
      }
    }
  }

  /* ---------- input ---------- */
  function toWorld(e) { var r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left - view.ox) / view.s, y: (e.clientY - r.top - view.oy) / view.s }; }
  function onDown(e) {
    onFirstTap();
    if (!level || level.over || !bag || !$('end').hidden) return;
    var p = toWorld(e), s = slingPt();
    if (Math.hypot(p.x - s.x, p.y - s.y) > 170) {
      // forgiving: grabbing anywhere left half of the world also works
      if (p.x > s.x + 260) return;
    }
    aim = { id: e.pointerId, sx: p.x, sy: p.y, lastK: 0 };
    try { canvas.setPointerCapture(e.pointerId); } catch (er) {}
    $('hint').hidden = true;
    onMove(e);
  }
  function onMove(e) {
    if (!aim || e.pointerId !== aim.id || !bag) return;
    var p = toWorld(e), s = slingPt(), mp = cfg.world.maxPull;
    var dx = p.x - aim.sx, dy = p.y - aim.sy, d = Math.hypot(dx, dy);
    if (d > mp) { dx *= mp / d; dy *= mp / d; d = mp; }
    bag.x = s.x + dx; bag.y = s.y + dy;
    var k = Math.round(d / 25); if (k !== aim.lastK) { aim.lastK = k; audio.stretch(d / mp); }
  }
  function onUp(e) {
    if (!aim || e.pointerId !== aim.id) return;
    aim = null;
    if (!bag) return;
    var s = slingPt(), d = Math.hypot(bag.x - s.x, bag.y - s.y);
    if (d < 25) { bag.x = s.x; bag.y = s.y; return; }
    fire();
  }
  function preview() {
    if (!bag || !aim) return [];
    var s = slingPt(), k = cfg.world.power, vx = (s.x - bag.x) * k, vy = (s.y - bag.y) * k, x = bag.x, y = bag.y, g = 1000 / 60 * 1000 / 60 * 0.001, pts = [];
    var wind = level.wind * 0.00012 * (1000 / 60) * (1000 / 60);
    for (var i = 0; i < 70; i++) { vy += g; vx += wind; x += vx; y += vy; if (i % 3 === 2) pts.push([x, y]); if (y > cfg.world.ground) break; }
    return pts.slice(0, 18);
  }

  /* ---------- Zagros wildlife (decorative only) ----------
     Driven by cfg.wildlife. Appears as oaks grow; drawn behind gameplay bodies.
     Does not create physics bodies and does not change score or savings. */
  var wild = { items: [], flock: [], labels: [], seen: {}, stage: 0, won: false };
  /* Drawn height relative to config h: squirrels small, chukar small, goat/deer medium, bear/leopard larger. */
  var WILD_SCALE = { squirrel: 1.05, chukar: 1.15, goat: 1.5, deer: 1.62, eagle: 1.425, bear: 1.8, leopard: 1.725 };
  var WILD_FLOCK_SCALE = 1.15;
  function wildCfg() { return cfg.wildlife || null; }
  function grownOaks() {
    var wc = wildCfg(), at = wc && wc.grownAt != null ? wc.grownAt : 0.3, n = 0;
    oaks.forEach(function (o) { if (o.g >= at) n++; });
    return n;
  }
  function resetWildlife() { wild = { items: [], flock: [], labels: [], seen: {}, stage: 0, won: false, queue: [], queued: {}, lastArrive: -1e9, lastCheck: -1e9, rareDone: false, flockDone: false }; }
  function rareSpecies() {
    var wc = wildCfg(), r = (wc && wc.rare) || 'alternate';
    if (r === 'bear' || r === 'leopard') return r;
    return level && level.idx % 2 ? 'leopard' : 'bear';
  }
  function wildSize(def) {
    var im = img(def.spr), sp = def.species || 'chukar';
    var h = (def.h || 44) * (def.celebration ? WILD_FLOCK_SCALE : (WILD_SCALE[sp] || 1));
    return { h: h, w: im ? h * im.width / im.height : h };
  }
  function wildBox(a, x) {
    var sz = wildSize(a), G = cfg.world.ground;
    x = x == null ? (a.fly ? a.x : (a.x0 != null && a.placed ? a.x0 : a.x)) : x;
    if (a.fly) {
      var vh = sz.h * 1.08, amp = (a.amp || 20) * 0.4;
      return { x0: x - sz.w / 2 - 5, x1: x + sz.w / 2 + 5, y0: a.y - vh / 2 - amp - 3, y1: a.y + vh / 2 + amp + 3 };
    }
    var feet = G + 4 - (a.lift || 0), wk = a.walk || 0;
    return { x0: x - sz.w / 2 - wk - 5, x1: x + sz.w / 2 + wk + 5, y0: feet - sz.h - 4, y1: feet + 4 };
  }
  function wildBodyBoxes() {
    var out = [], pad = 8, G = cfg.world.ground;
    if (!engine) return out;
    Comp.allBodies(engine.world).forEach(function (b) {
      if (!b.kind || b.kind === 'bag' || b.dead || b.freed) return;
      var im = img(b.spr), w = b.w, h = b.h, dw = w, dh = h;
      var x0, y0, x1, y1;
      if (b.kind === 'ledge') {
        x0 = -w / 2 - 20; x1 = w / 2 + 24; y0 = -h / 2 - 8; y1 = h / 2;
      } else {
        if (im) {
          if (b.kind === 'rock') { dw = w * 1.08; dh = dw * im.height / im.width; }
          else if (b.kind === 'crate') { dw = w * 1.14; dh = h * 1.02; }
          else if (b.kind === 'stone') { dw = w * 1.12; dh = h * 1.05; }
          else if (b.kind === 'plank' || b.kind === 'mover') { dw = w * 1.04; dh = h * 1.6; }
          else if (b.kind === 'nurse') { dh = h * 1.12; dw = dh * im.width / im.height; }
          else { dh = h * 1.06; dw = dh * im.width / im.height; }
        }
        if (b.kind === 'nurse') {
          x0 = -dw / 2 - dw * 0.08; x1 = x0 + dw; y0 = -dh / 2 - (dh - h); y1 = y0 + dh;
        } else {
          x0 = -dw / 2; x1 = dw / 2; y0 = -dh + h / 2; y1 = h / 2;
        }
      }
      var c = Math.cos(b.angle), s = Math.sin(b.angle);
      var box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
      [[x0, y0], [x0, y1], [x1, y0], [x1, y1]].forEach(function (p) {
        var px = b.position.x + p[0] * c - p[1] * s, py = b.position.y + p[0] * s + p[1] * c;
        box.x0 = Math.min(box.x0, px); box.x1 = Math.max(box.x1, px);
        box.y0 = Math.min(box.y0, py); box.y1 = Math.max(box.y1, py);
      });
      if (b.kind === 'mover') {
        box.x0 = Math.min(box.x0, b.x0 - b.amp + x0);
        box.x1 = Math.max(box.x1, b.x0 + b.amp + x1);
      }
      box.x0 -= pad; box.y0 -= pad; box.x1 += pad; box.y1 += pad;
      out.push(box);
    });
    props.forEach(function (p) {
      var im = img(p.n), w = im ? 100 * im.width / im.height : 120;
      out.push({ x0: p.x - w / 2 - pad, x1: p.x + w / 2 + pad, y0: G - 94 - pad, y1: G + 6 + pad });
    });
    actors.forEach(function (a) {
      var im = img('nurse_wave'), w = im ? 235 * im.width / im.height : 120;
      out.push({ x0: a.x - w / 2 - pad, x1: a.x + w / 2 + pad, y0: G - 235 - pad, y1: G + 4 + pad });
    });
    return out;
  }
  function wildHudBoxes() {
    var out = [], els = [];
    var hud = $('hud');
    if (hud && !hud.hidden) Array.prototype.forEach.call(hud.querySelectorAll('.pill'), function (el) { els.push(el); });
    /* Reserve the savings bar even while it is faded, so birds stay clear when it returns. */
    ['savebar', 'hint'].forEach(function (id) { if ($(id) && !$(id).hidden) els.push($(id)); });
    els.forEach(function (el) {
      if (el.hidden) return;
      var r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
      out.push({ x0: (r.left - view.ox) / view.s - 6, x1: (r.right - view.ox) / view.s + 6,
        y0: (r.top - view.oy) / view.s - 6, y1: (r.bottom - view.oy) / view.s + (el.id === 'savebar' ? 8 / view.s : 0) + 6 });
    });
    return out;
  }
  function wildSceneBoxes() {
    var base = wildBodyBoxes().concat(wildHudBoxes());
    var s = slingPt(), fh = 300, fw = fh * 162 / 300;
    base.push(slingBox());
    base.push({ x0: s.x - fw * 0.55 - 6, x1: s.x + fw * 0.45 + 6, y0: s.y - 70, y1: s.y - fh * 0.12 + fh + 6 });
    var ground = base.slice(), sky = base.slice(), canopies = [];
    oaks.forEach(function (o) {
      var full = oakBox(o), h = full.y1 - full.y0, im = img('oak');
      var w = im ? h * im.width / im.height : h * 0.92;
      /* Reserve the trunk and roots at full growth; canopies are only a preference. */
      ground.push({ x0: o.x - w * 0.15 - 3, x1: o.x + w * 0.15 + 3, y0: full.y1 - h * 0.46, y1: full.y1 + 3 });
      ground.push({ x0: o.x - w * 0.24 - 3, x1: o.x + w * 0.24 + 3, y0: full.y1 - h * 0.13, y1: full.y1 + 3 });
      var tree = { x0: o.x - w / 2, x1: o.x + w / 2, y0: full.y0, y1: full.y1 };
      sky.push(tree); canopies.push(tree);
    });
    return { ground: ground, sky: sky, trees: canopies };
  }
  function wildScene() {
    var now = performance.now();
    if (!wild.scene || now - wild.scene.t > 100 || wild.scene.t < 0) {
      wild.scene = wildSceneBoxes(); wild.scene.t = now;
    }
    return wild.scene;
  }
  function wildObstacles(self) {
    var sc = wildScene();
    var obs = (self && self.fly ? sc.sky : sc.ground).slice();
    wild.items.concat(wild.flock).forEach(function (o) {
      if (o !== self && !o.hidden) obs.push(wildBox(o));
    });
    return obs;
  }
  function wildSkyBottom() {
    var vb = viewBox();
    return 440;
  }
  function wildFits(a, x, obs) {
    var box = wildBox(a, x), vb = viewBox();
    if (box.x0 < vb.l + 6 || box.x1 > vb.r - 6 || box.y0 < vb.t + 4 || box.y1 > vb.b - 2) return false;
    if (a.fly && box.y1 > wildSkyBottom()) return false;
    for (var i = 0; i < obs.length; i++) if (overlapArea(box, obs[i])) return false;
    return true;
  }
  function placeWild(a) {
    var obs = wildObstacles(a), vb = viewBox(), sz = wildSize(a), sc = wildScene();
    var best = null, bestScore = Infinity;
    var targetX = a.placed ? (a.fly ? a.x : a.x0) : a.x0;
    var targetLift = a.homeLift != null ? a.homeLift : (a.lift || 0);
    var others = wild.items.concat(wild.flock).filter(function (o) { return o !== a && !o.hidden; });
    function consider(x, lift, y) {
      if (a.fly) a.y = y; else a.lift = lift;
      if (!wildFits(a, x, obs)) return;
      var box = wildBox(a, x), score = 0;
      if (a.fly) {
        score = Math.abs(x - targetX) * 0.25 + Math.abs(y - a.homeY) * 0.5;
        if (!a.placed) score = Math.abs(x - 1180) * 0.16 + Math.abs(y - 215) * 0.4;
      } else {
        score = Math.abs(x - targetX) * 0.30 + Math.abs(lift - targetLift) * 0.65;
        if (lift > 160) score += (lift - 160) * 3;
        if (wild.clearing && a.species !== 'bear' && a.species !== 'leopard') {
          var used = overlapArea(box, wild.clearing);
          if (used) score += 90 * used / Math.max(1, (box.x1 - box.x0) * (box.y1 - box.y0));
        }
        if (a.species === 'bear' || a.species === 'leopard') {
          score = Math.abs(x - 650) * 0.18 + lift * 1.6;
          if (lift > 140) score += (lift - 140) * 3;
        }
        sc.trees.forEach(function (tr) {
          var area = overlapArea(box, tr);
          if (area) score += 450 * area / Math.max(1, (box.x1 - box.x0) * (box.y1 - box.y0));
        });
      }
      others.forEach(function (o) {
        if (!!o.fly !== !!a.fly) return;
        var ob = wildBox(o);
        var gap = Math.max(0, Math.max(box.x0 - ob.x1, ob.x0 - box.x1));
        if (gap < 100) score += (100 - gap) * 1.5;
        if (a.fly && !a.placed) score -= Math.min(220, gap) * 0.35;
      });
      if (a.fly && !a.placed && !others.some(function (o) { return o.fly; })) {
        /* First bird starts near the middle of the sky. */
        score = Math.abs(x - 1080) * 0.25 + Math.abs(y - 215) * 0.4;
      }
      if (!a.fly) {
        if (box.x0 < cfg.world.slingX + 80) score += 650;
        else if (box.x1 > 1560) score += 120;
      }
      if (score < bestScore) { bestScore = score; best = { x: x, lift: lift, y: y }; }
    }
    var margin = sz.w / 2 + (a.fly ? 0 : (a.walk || 0)) + 12;
    if (a.fly) {
      var ys = [a.homeY, 230, 250, 270, 290, 310, 330, 350, 370, 210, 190, 170];
      ys.forEach(function (y) {
        if (y == null) return;
        for (var x = vb.l + margin; x <= vb.r - margin; x += 20) consider(x, 0, y);
      });
    } else {
      var lifts = [targetLift];
      for (var l = 0; l <= 280; l += 20) if (l !== targetLift) lifts.push(l);
      lifts.forEach(function (lift) {
        for (var x = vb.l + margin; x <= vb.r - margin; x += 16) consider(x, lift, 0);
      });
    }
    if (!best) return false;
    a.x = best.x; a.x0 = best.x;
    if (a.fly) a.y = best.y; else a.lift = best.lift;
    a.placed = true; a.hidden = false;
    return true;
  }
  function wildClearing() {
    if (wild.clearing) return wild.clearing;
    var wc = wildCfg(); if (!wc) return null;
    var rd = null, rare = rareSpecies();
    wc.animals.forEach(function (d) { if (d.stage === 'win' && d.species === rare) rd = d; });
    if (!rd || !img(rd.spr)) return null;
    var a = makeWild(rd, 0), vb = viewBox(), sz = wildSize(a);
    var obs = wildBodyBoxes().concat(wildHudBoxes(), [slingBox()]);
    var best = null, bestScore = Infinity;
    var margin = sz.w / 2 + (a.walk || 0) + 12;
    for (var lift = 0; lift <= 280; lift += 20) {
      a.lift = lift;
      for (var x = vb.l + margin; x <= vb.r - margin; x += 16) {
        if (!wildFits(a, x, obs)) continue;
        var score = Math.abs(x - 585) * 0.25 + lift * 1.4;
        if (lift > 180) score += (lift - 180) * 3;
        if (score < bestScore) { bestScore = score; best = { x: x, lift: lift, box: wildBox(a, x) }; }
      }
    }
    if (!best) return null;
    wild.clearing = best.box;
    wild.clearingSpot = best;
    return wild.clearing;
  }
  function makeWild(def, now) {
    var ov = (level.def.wildlife && level.def.wildlife.spots && level.def.wildlife.spots[def.id]) || {};
    var lift = ov.lift != null ? ov.lift : (def.lift || 0);
    var y = ov.y != null ? ov.y : (def.y || 0);
    if (def.fly && y > 250) y = 240;
    return {
      id: def.id, species: def.species, spr: def.spr, fly: !!def.fly,
      x: ov.x != null ? ov.x : def.x, y: y, homeY: y,
      x0: ov.x != null ? ov.x : def.x, lift: lift, homeLift: lift, h: def.h, dir: def.dir || 1, face: def.face || 1,
      amp: def.amp || 20, walk: (def.species === 'bear' || def.species === 'leopard' || def.species === 'deer' || def.species === 'goat') ? Math.min(def.walk || 0, 4) : (def.walk || 0), art: def.art || 'left', t: now, phase: Math.random() * 6.28
    };
  }
  function wildSnapshot() {
    return {
      items: wild.items.slice(), flock: wild.flock.slice(),
      poses: wild.items.concat(wild.flock).map(function (a) {
        return { a: a, x: a.x, x0: a.x0, y: a.y, lift: a.lift, placed: a.placed, hidden: a.hidden };
      })
    };
  }
  function wildRestore(s) {
    wild.items = s.items.slice(); wild.flock = s.flock.slice();
    s.poses.forEach(function (p) {
      p.a.x = p.x; p.a.x0 = p.x0; p.a.y = p.y; p.a.lift = p.lift; p.a.placed = p.placed; p.a.hidden = p.hidden;
    });
  }
  /* Rearrange the whole group only when an animal cannot fit beside the others. */
  function repackWild(items, flock) {
    var snap = wildSnapshot();
    wild.items = []; wild.flock = [];
    var all = items.concat(flock);
    all.sort(function (p, q) {
      var ps = wildSize(p), qs = wildSize(q);
      return qs.w * qs.h - ps.w * ps.h;
    });
    for (var i = 0; i < all.length; i++) {
      var a = all[i];
      a.placed = false;
      if (!placeWild(a)) {
        wildRestore(snap);
        /* New animals included in the attempted group must not be marked placed. */
        all.forEach(function (b) {
          if (!snap.poses.some(function (p) { return p.a === b; })) b.placed = false;
        });
        return false;
      }
      if (a.celebration) wild.flock.push(a); else wild.items.push(a);
    }
    return true;
  }
  function announceWild(a, now) {
    if (!wild.seen[a.species]) {
      wild.seen[a.species] = true;
      wild.labels.push({ species: a.species, id: a.id, t: now });
      audio.chirp(!!a.fly);
    }
  }
  function spawnWild(def, now) {
    var hide = level.def.wildlife && level.def.wildlife.hide;
    if (hide && hide.indexOf(def.id) >= 0) return true;
    if (wild.items.some(function (it) { return it.id === def.id; })) return true;
    if (!img(def.spr)) return false;
    var a = makeWild(def, now);
    if (placeWild(a)) {
      wild.items.push(a);
      /* If a smaller animal blocks the lower meadow, rearrange to give the rare animal room there. */
      if ((a.species === 'bear' || a.species === 'leopard' || a.species === 'deer' || a.species === 'goat') && a.lift > 120 && wild.items.length > 1) {
        var snap = wildSnapshot(), oldLift = a.lift;
        if (!repackWild(wild.items.slice(), wild.flock.slice()) || a.lift >= oldLift) wildRestore(snap);
      }
    }
    else if (!repackWild(wild.items.concat([a]), wild.flock.slice())) return false;
    a.x0 = a.x;
    announceWild(a, now);
    return true;
  }
  function queueWild(def) {
    if (wild.queued[def.id]) return;
    wild.queued[def.id] = true;
    wild.queue.push(def);
  }
  function wildCount() { return wild.items.length + wild.flock.length; }
  function maintainWild() {
    var bad = false;
    wild.scene = null;
    wild.items.concat(wild.flock).forEach(function (a) {
      var x = a.fly ? a.x : a.x0;
      if (a.hidden || !wildFits(a, x, wildObstacles(a))) {
        if (!placeWild(a)) bad = true;
      }
    });
    if (bad) {
      var ok = repackWild(wild.items.slice(), wild.flock.slice());
      if (!ok) {
        /* Last resort: hide only animals with no clear spot, and retry later. */
        wild.items.concat(wild.flock).forEach(function (a) {
          var x = a.fly ? a.x : a.x0;
          if (!a.hidden && !wildFits(a, x, wildObstacles(a))) a.hidden = true;
        });
      }
    }
  }
  function updateWinWildlife(now) {
    var wc = wildCfg(), cap = Math.max(0, oaks.length);
    if (!wild.rareDone) {
      var rare = rareSpecies(), rd = null;
      wc.animals.forEach(function (d) { if (d.stage === 'win' && d.species === rare) rd = d; });
      if (!rd || cap === 0) {
        if (!rd) wild.rareDone = true;
      } else if (img(rd.spr)) {
        if (wildCount() < cap && spawnWild(rd, now)) wild.rareDone = true;
        else if (wild.items.length) {
          /* The rare visitor replaces one common animal when every tree already has one. */
          var candidates = wild.items.slice().sort(function (p, q) {
            var ps = wildSize(p), qs = wildSize(q);
            return ps.w * ps.h - qs.w * qs.h;
          });
          var removed = candidates[0], snap = wildSnapshot();
          var remaining = wild.items.filter(function (a) { return a !== removed; });
          if (remaining.length + wild.flock.length < cap) {
            var a = makeWild(rd, now);
            wild.items = remaining;
            var ok = placeWild(a);
            if (ok) {
              wild.items.push(a);
              if (a.lift > 120 && wild.items.length > 1) {
                var beforeRepack = wildSnapshot(), previousLift = a.lift;
                if (!repackWild(wild.items.slice(), wild.flock.slice()) || a.lift >= previousLift) wildRestore(beforeRepack);
              }
            }
            else ok = repackWild(remaining.concat([a]), wild.flock.slice());
            if (ok) {
              wild.rareDone = true;
              wild.labels = wild.labels.filter(function (l) { return l.id !== removed.id; });
              announceWild(a, now);
            } else wildRestore(snap);
          }
        }
      }
    }
    if (!wild.flockDone && wild.rareDone) {
      wild.flockDone = true;
      var room = Math.max(0, Math.min(3, cap - wildCount()));
      (wc.flock || []).slice(0, room).forEach(function (f, i) {
        if (!img(f.spr)) return;
        var bird = {
          id: 'flock' + i, celebration: true, species: 'chukar', spr: f.spr, fly: true,
          x: 400 + i * 350, x0: 400 + i * 350, y: 240, homeY: 240 + i * 20,
          h: f.h || 44, art: f.art || 'left', t: now, phase: i * 1.7, dir: 1, amp: 20, walk: 0, i: i
        };
        if (placeWild(bird)) wild.flock.push(bird);
      });
    }
  }
  function updateWildlife(dt, now) {
    var wc = wildCfg();
    if (!wc || !level) return;
    wild.flock = wild.flock.filter(function (f) { return now - f.t < 8000; });
    var g = grownOaks(), want = 0;
    if (g >= (wc.firstTrees || 1)) want = 1;
    if (g >= (wc.moreTrees || 3)) want = 2;
    if (want > wild.stage) {
      wc.animals.forEach(function (d) {
        if (d.stage === 'first' && wild.stage < 1 && want >= 1) queueWild(d);
        if (d.stage === 'more' && wild.stage < 2 && want >= 2) queueWild(d);
      });
      wild.stage = want;
    }
    if (now - wild.lastCheck >= 200) {
      wild.lastCheck = now;
      if (wildCount()) maintainWild();
    }
    var gap = wc.arriveGapMs || 1600;
    var winning = level.waste === 0 && (level.endAt || (level.over && level.win));
    /* About one animal per grown tree, and never more than the level has trees. */
    var cap = Math.min(g, oaks.length);
    if (!winning && wild.queue.length && wildCount() < cap && now - wild.lastArrive >= gap) {
      var placed = false;
      for (var qi = 0; qi < wild.queue.length; qi++) {
        if (spawnWild(wild.queue[qi], now)) { wild.queue.splice(qi, 1); placed = true; break; }
      }
      wild.lastArrive = placed ? now : now - gap + 1000;
    }
    if (winning && !wild.won) {
      wild.won = true;
      wild.lastWinTry = now;
      maintainWild();
      updateWinWildlife(now);
      audio.chirp(true);
    } else if (wild.won && !wild.flockDone && now - wild.lastWinTry >= 500) {
      wild.lastWinTry = now;
      updateWinWildlife(now);
    }
    var ts = now < slow ? 0.28 : 1;
    wild.items.concat(wild.flock).forEach(function (a) {
      if (!a.fly || a.hidden) return;
      var old = a.x;
      a.x += a.dir * (a.celebration ? 0.035 : 0.025) * dt * ts;
      a.x0 = a.x;
      if (!wildFits(a, a.x, wildObstacles(a))) {
        a.x = old; a.x0 = old; a.dir = -a.dir;
      }
    });
    wild.labels = wild.labels.filter(function (l) { return now - l.t < 2600; });
  }
  function drawWildlife(now) {
    var G = cfg.world.ground;
    wild.items.concat(wild.flock).forEach(function (a) {
      var im = img(a.spr); if (!im || a.hidden) return;
      var fade = clamp((now - a.t) / 700, 0, 1);
      if (a.celebration) fade = Math.min(fade, clamp((8000 - (now - a.t)) / 700, 0, 1));
      var sz = wildSize(a), h = sz.h, w = sz.w;
      var x = a.x, bob = 0, sy = 1, faceRight;
      if (a.fly) {
        bob = Math.sin(now / 480 + a.phase) * a.amp * 0.4;
        sy = 1 + Math.sin(now / 150 + a.phase) * 0.055;
        faceRight = a.dir > 0;
      } else if (a.walk) {
        var ph = (now - a.t) / 2600 + a.phase;
        x = a.x0 + Math.sin(ph) * a.walk;
        bob = Math.abs(Math.sin(now / 280 + a.phase)) * 2.2;
        faceRight = Math.cos(ph) >= 0;
        a.x = x;
      } else {
        bob = Math.sin(now / 520 + a.phase) * 1.4;
        faceRight = a.face > 0;
      }
      var y = a.fly ? a.y + bob : G + 4 - bob - (a.lift || 0);
      ctx.save();
      ctx.globalAlpha = fade * 0.95;
      if (!a.fly) shadow(x, G + 2 - (a.lift || 0), w * 0.28);
      ctx.translate(x, y);
      if (faceRight !== (a.art === 'right')) ctx.scale(-1, 1);
      ctx.scale(1, sy);
      if (a.fly) {
        ctx.save(); ctx.shadowColor = 'rgba(255,250,232,.95)'; ctx.shadowBlur = 7;
        ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.restore();
        ctx.drawImage(im, -w / 2, -h / 2, w, h);
      }
      else ctx.drawImage(im, -w / 2, -h, w, h);
      ctx.restore();
    });
    wild.labels.forEach(function (l) {
      var a = null;
      wild.items.forEach(function (it) { if (it.id === l.id) a = it; });
      if (!a || a.hidden) return;
      var u = (now - l.t) / 2600;
      var text = t('an_' + l.species);
      var sz = wildSize(a), vb = viewBox();
      var y = a.fly ? a.y - sz.h / 2 - (a.amp || 20) * 0.4 - 24 : G - (a.lift || 0) - sz.h - 22;
      ctx.save();
      ctx.globalAlpha = u < 0.12 ? u / 0.12 : (u > 0.75 ? Math.max(0, (1 - u) / 0.25) : 1);
      ctx.font = '800 26px Kalameh, system-ui, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.direction = lang === 'en' ? 'ltr' : 'rtl';
      var tw = ctx.measureText(text).width;
      var px = clamp(a.x, vb.l + 30 + tw / 2, vb.r - 30 - tw / 2);
      var rw = tw + 28, rh = 40;
      var labelBox = { x0: px - rw / 2, x1: px + rw / 2, y0: y - rh / 2, y1: y + rh / 2 };
      if (wildHudBoxes().some(function (hb) { return overlapArea(labelBox, hb); })) {
        y = a.fly ? a.y + sz.h / 2 + (a.amp || 20) * 0.4 + 24 : y;
      }
      ctx.fillStyle = 'rgba(13,89,98,.9)';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(px - rw / 2, y - rh / 2, rw, rh, 18); else ctx.rect(px - rw / 2, y - rh / 2, rw, rh);
      ctx.fill();
      ctx.fillStyle = '#f3fafa';
      ctx.fillText(text, px, y + 1);
      ctx.restore();
    });
  }

  /* ---------- render ---------- */
  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    var s = Math.min(W / cfg.world.w, H / cfg.world.h);
    view.s = s; view.ox = (W - cfg.world.w * s) / 2; view.oy = (H - cfg.world.h * s) / 2;
    if (W < H) { s = W / 1720; view.s = s; view.ox = 40 * s; view.oy = H * 0.72 - cfg.world.ground * s; }
    $('rotate').hidden = !(W < H && W < 700);
  }
  function img(n) { return IMG[n]; }
  function drawImg(n, x, y, w, h, flip) {
    var im = img(n); if (!im) return;
    if (flip) { ctx.save(); ctx.translate(x + w / 2, 0); ctx.scale(-1, 1); ctx.drawImage(im, -w / 2, y, w, h); ctx.restore(); }
    else ctx.drawImage(im, x, y, w, h);
  }
  function drawBg(now) {
    var bgi = img('bg' + (level ? level.def.bg : 1)); if (!bgi) return;
    var vl = -view.ox / view.s, vt = -view.oy / view.s, vw = W / view.s, vh = H / view.s;
    var bw = Math.max(vw, cfg.world.w), bh = bw * 9 / 16;
    if (bh < vh) { bh = vh; bw = bh * 16 / 9; }
    var bx = vl + (vw - bw) / 2, by = 900 - bh + (bh - 900) * 0;
    if (by > vt) by = vt;
    if (by + bh < vt + vh) by = vt + vh - bh;
    var par = aim ? 0 : Math.sin(now / 9000) * 4;
    /* Wide, short landscape: covering the width would crop the sky and mountains.
       Fit the full background height and fill the side gaps with a softly blurred,
       stretched strip of the background's own edge (no mirrored copy, no seam). */
    /* Wide, short landscape: covering the width would crop the sky and mountains.
       Fit the full background height and extend the sides by continuing the painting's own
       edge columns outward (stretched sideways, softened vertically), fading in over the
       painting's edge. No mirrored copy, so no repeated hills or rocks and no seam. */
    /* Wide, short landscape: fitting the full background height would leave side gaps.
       Instead use a slight zoom: scale the painting to cover the full view width and keep its
       bottom (the ground) aligned, cropping only the top of the sky. No side fill, no mirror, no seam. */
    if (by < vt - 1 && vh <= 920 && bw < vw) {
      bw = vw; bh = bw * 9 / 16;
      bx = vl; by = vt + vh - bh;
      par = 0;
    }
    ctx.drawImage(bgi, bx + par, by, bw, bh);
    if (vt + vh > by + bh - 2) { ctx.fillStyle = '#6b5232'; ctx.fillRect(vl, by + bh - 2, vw, vt + vh - by - bh + 4); }
    var G = cfg.world.ground;
    var gr = ctx.createLinearGradient(0, G - 20, 0, G + 80);
    gr.addColorStop(0, 'rgba(60,40,20,0)'); gr.addColorStop(0.3, 'rgba(60,40,20,.18)'); gr.addColorStop(1, 'rgba(40,26,12,.35)');
    ctx.fillStyle = gr; ctx.fillRect(vl, G - 20, vw, vt + vh - G + 20);
  }
  function shadow(x, y, w) { ctx.fillStyle = 'rgba(40,25,8,.28)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.16, 0, 0, 7); ctx.fill(); }
  function groundBlocked() {
    /* x-intervals on the play ground occupied by objects standing on it */
    var G = cfg.world.ground, out = [];
    if (engine) Comp.allBodies(engine.world).forEach(function (b) {
      if (!b.kind || b.kind === 'bag') return;
      var bb = b.bounds;
      if (bb.max.y < G - 26) return;
      out.push([bb.min.x - 10, bb.max.x + 10]);
    });
    props.forEach(function (p) { out.push([p.x - 62, p.x + 62]); });
    actors.forEach(function (a) { out.push([a.x - 40, a.x + 40]); });
    out.push([cfg.world.slingX - 80, cfg.world.slingX + 70]);
    return out;
  }
  function freeRuns(x0, x1, blocked) {
    var runs = [[x0, x1]];
    blocked.forEach(function (bl) {
      var next = [];
      runs.forEach(function (r) {
        if (bl[1] <= r[0] || bl[0] >= r[1]) { next.push(r); return; }
        if (bl[0] > r[0]) next.push([r[0], bl[0]]);
        if (bl[1] < r[1]) next.push([bl[1], r[1]]);
      });
      runs = next;
    });
    return runs.filter(function (r) { return r[1] - r[0] > 26; });
  }
  function drawStreams(now) {
    var G = cfg.world.ground, blocked = groundBlocked();
    streams.forEach(function (s) {
      var x0 = s.x - 34, x1 = s.x + Math.max(24, s.len) + 14;
      freeRuns(x0, x1, blocked).forEach(function (run) { drawPool(run[0], run[1], s.x, now); });
    });
  }
  function drawPool(x0, x1, seed, now) {
    var G = cfg.world.ground;
    var span = x1 - x0, cy = G + 12;
    function taper(x) { var u = (x - x0) / span; return Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.55); }
    function wob(x, k) { return Math.sin(x * 0.031 + seed * 0.7 + k) * 2.2 + Math.sin(x * 0.083 + k * 2.1) * 1.2; }
    function top(x) { return cy - (9 + 2 * Math.sin(x * 0.02 + seed)) * taper(x) + wob(x, 0) * taper(x); }
    function bot(x) { return cy + (17 + 3 * Math.sin(x * 0.017 + seed * 0.3)) * taper(x) + wob(x, 1.3) * taper(x); }
    function path() {
      ctx.beginPath();
      for (var x = x0; x <= x1; x += 5) { if (x === x0) ctx.moveTo(x, top(x)); else ctx.lineTo(x, top(x)); }
      for (var xb = x1; xb >= x0; xb -= 5) ctx.lineTo(xb, bot(xb));
      ctx.closePath();
    }
    /* damp earth rim */
    ctx.save();
    ctx.translate(0, 0);
    ctx.fillStyle = 'rgba(52,36,18,.38)';
    ctx.beginPath();
    for (var x = x0 - 6; x <= x1 + 6; x += 5) { var yt = top(Math.max(x0, Math.min(x1, x))) - 4; if (x === x0 - 6) ctx.moveTo(x, yt); else ctx.lineTo(x, yt); }
    for (var xr = x1 + 6; xr >= x0 - 6; xr -= 5) ctx.lineTo(xr, bot(Math.max(x0, Math.min(x1, xr))) + 5);
    ctx.closePath(); ctx.fill();
    path();
    var g = ctx.createLinearGradient(0, cy - 12, 0, cy + 22);
    g.addColorStop(0, 'rgba(176,222,236,.92)');
    g.addColorStop(0.35, 'rgba(92,168,206,.92)');
    g.addColorStop(0.75, 'rgba(40,108,156,.94)');
    g.addColorStop(1, 'rgba(26,78,124,.94)');
    ctx.fillStyle = g; ctx.fill();
    ctx.clip();
    /* depth shading toward the near edge */
    var dg = ctx.createLinearGradient(0, cy, 0, cy + 22);
    dg.addColorStop(0, 'rgba(20,60,100,0)'); dg.addColorStop(1, 'rgba(14,48,86,.45)');
    ctx.fillStyle = dg; ctx.fillRect(x0, cy, span, 26);
    /* sky reflection band along the far edge */
    ctx.strokeStyle = 'rgba(226,244,250,.55)'; ctx.lineWidth = 2;
    ctx.beginPath();
    for (var xs = x0; xs <= x1; xs += 5) { var yy = top(xs) + 3; if (xs === x0) ctx.moveTo(xs, yy); else ctx.lineTo(xs, yy); }
    ctx.stroke();
    /* gentle moving ripples */
    ctx.lineCap = 'round';
    for (var j = 0; j < 7; j++) {
      var u = ((now / 3200 + j / 7) % 1);
      var rx = x0 + u * span;
      if (taper(rx) < 0.45) continue;
      var ry = cy - 2 + ((j * 7) % 13) - 4 + Math.sin(now / 700 + j) * 1.2;
      var rw = 10 + (j % 3) * 6;
      ctx.strokeStyle = j % 2 ? 'rgba(255,255,255,.62)' : 'rgba(210,238,248,.5)';
      ctx.lineWidth = j % 2 ? 1.6 : 1.2;
      ctx.beginPath(); ctx.moveTo(rx - rw, ry); ctx.quadraticCurveTo(rx, ry - 2.2, rx + rw, ry); ctx.stroke();
    }
    /* small sparkles */
    for (var k = 0; k < 4; k++) {
      var sx = x0 + span * (0.2 + 0.2 * k) + Math.sin(now / 1100 + k * 1.7) * 6;
      if (taper(sx) < 0.5) continue;
      var al = 0.35 + 0.35 * Math.sin(now / 380 + k * 2.1);
      ctx.fillStyle = 'rgba(255,255,255,' + Math.max(0, al).toFixed(2) + ')';
      ctx.beginPath(); ctx.ellipse(sx, cy + 4 + (k % 2) * 5, 4.5, 1.3, 0, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  function drawGreenery() {
    var G = cfg.world.ground;
    oaks.forEach(function (o, oi) {
      var a = Math.min(1, o.g / 0.75);
      if (a <= 0.02) return;
      var base = G + 4 - (o.lift || 0);
      var spread = (26 + 64 * a) * Math.max(0.7, o.s + 0.2);
      var n = Math.round(6 + 22 * a);
      var rnd = function (k) { var v = Math.sin(o.slot * 91.7 + k * 47.3 + oi * 3.1) * 43758.5453; return v - Math.floor(v); };
      ctx.save();
      for (var i = 0; i < n; i++) {
        var u = (i + 0.5) / n * 2 - 1;
        var gx = o.x + u * spread * (0.75 + 0.25 * rnd(i)) + (rnd(i + 40) - 0.5) * 8;
        var gy = base + 2 + (rnd(i + 80) - 0.3) * 9 * (1 - Math.abs(u) * 0.5);
        var grow = clamp(a * 1.6 - Math.abs(u) * 0.6, 0, 1);
        if (grow <= 0.05) continue;
        var gh = (13 + 15 * rnd(i + 120)) * grow * Math.max(0.8, o.s + 0.2);
        var blades = 3 + Math.floor(rnd(i + 160) * 3);
        for (var b = 0; b < blades; b++) {
          var lean = (b - (blades - 1) / 2) * (0.45 + 0.2 * rnd(i + b));
          var bh = gh * (0.65 + 0.35 * rnd(i * 3 + b));
          var tone = rnd(i * 7 + b);
          ctx.fillStyle = tone < 0.34 ? 'rgba(52,104,36,.92)' : tone < 0.7 ? 'rgba(78,132,44,.92)' : 'rgba(112,156,58,.9)';
          var bx = gx + (b - (blades - 1) / 2) * 2.6;
          ctx.beginPath();
          ctx.moveTo(bx - 1.9, gy);
          ctx.quadraticCurveTo(bx - 0.6 + lean * bh * 0.4, gy - bh * 0.6, bx + lean * bh, gy - bh);
          ctx.quadraticCurveTo(bx + 1.6 + lean * bh * 0.4, gy - bh * 0.55, bx + 1.9, gy);
          ctx.closePath(); ctx.fill();
        }
      }
      ctx.restore();
    });
  }
  function drawOaks(now) {
    var G = cfg.world.ground;
    oaks.forEach(function (o) {
      var g = o.g, e = 1 - Math.pow(1 - g, 3), n, h;
      if (g < 0.3) { n = 'sprout'; h = 34 + 40 * (g / 0.3); }
      else if (g < 0.65) { n = 'sapling'; h = 80 + 70 * ((g - 0.3) / 0.35); }
      else { n = 'oak'; h = 150 + 70 * ((g - 0.65) / 0.35); }
      h *= o.s; var im = img(n); if (!im) return;
      var w = h * im.width / im.height, sway = Math.sin(now / 900 + o.x) * 0.02;
      var base = G + 4 - (o.lift || 0);
      shadow(o.x, base - 2, w * 0.28);
      ctx.save(); ctx.translate(o.x, base); ctx.rotate(sway); if (o.flip) ctx.scale(-1, 1);
      var pop = Math.min(1, (now - o.t) / 300); ctx.scale(pop, pop);
      /* soft dark rim so new trees stand out from the painted background oaks */
      ctx.save(); ctx.shadowColor = 'rgba(28,20,8,.55)'; ctx.shadowBlur = 7;
      ctx.drawImage(im, -w / 2, -h, w, h); ctx.drawImage(im, -w / 2, -h, w, h); ctx.restore();
      ctx.drawImage(im, -w / 2, -h, w, h); ctx.restore();
      if (o.wet && g < 1) { ctx.fillStyle = 'rgba(200,255,200,' + (0.25 + 0.2 * Math.sin(now / 200)) + ')'; ctx.beginPath(); ctx.arc(o.x, base - h * 0.5, 6, 0, 7); ctx.fill(); }
      void e;
    });
  }
  function drawBody(b, now) {
    var n = b.spr, im = img(n); if (!im) return;
    var w = b.w, h = b.h, dw = w, dh = h;
    if (b.kind === 'rock') { dw = w * 1.08; dh = dw * im.height / im.width; }
    else if (b.kind === 'crate') { dw = w * 1.14; dh = h * 1.02; }
    else if (b.kind === 'stone') { dw = w * 1.12; dh = h * 1.05; }
    else if (b.kind === 'plank' || b.kind === 'mover') { dw = w * 1.04; dh = h * 1.6; }
    else if (b.kind === 'nurse') { dh = h * 1.12; dw = dh * im.width / im.height; }
    else if (b.kind === 'ledge') { ctx.save(); ctx.translate(b.position.x, b.position.y); var pat = ctx.createLinearGradient(0, -h / 2, 0, h / 2); pat.addColorStop(0, '#b9a07a'); pat.addColorStop(1, '#7d6646'); ctx.fillStyle = pat; ctx.beginPath(); ctx.moveTo(-w / 2 - 20, h / 2); ctx.lineTo(-w / 2 + 10, -h / 2 + 6); ctx.quadraticCurveTo(0, -h / 2 - 8, w / 2 - 10, -h / 2 + 4); ctx.lineTo(w / 2 + 24, h / 2); ctx.closePath(); ctx.fill(); ctx.drawImage(im, -w / 2 + 6, -h / 2 - 4, w - 12, 44); ctx.restore(); return; }
    else { dh = h * 1.06; dw = dh * im.width / im.height; }
    ctx.save(); ctx.translate(b.position.x, b.position.y); ctx.rotate(b.angle);
    if (b.kind === 'nurse') { var bob = Math.sin(now / 500) * 1.5; ctx.drawImage(im, -dw / 2 - dw * 0.08, -dh / 2 - (dh - h) + bob * 0, dw, dh); }
    else ctx.drawImage(im, -dw / 2, -dh / 2 - (dh - h) / 2, dw, dh);
    ctx.restore();
  }
  function drawSling(now) {
    var s = slingPt(), fh = 300, fw = fh * 162 / 300, fx = s.x - fw * 0.55, fy = s.y - fh * 0.12;
    var lt = { x: fx + fw * 0.2, y: fy + fh * 0.15 }, rt = { x: fx + fw * 0.88, y: fy + fh * 0.16 };
    var bp = bag ? { x: bag.x, y: bag.y } : { x: s.x, y: s.y + 6 };
    var pull = bag ? Math.hypot(bag.x - s.x, bag.y - s.y) / cfg.world.maxPull : 0;
    shadow(s.x, cfg.world.ground + 4, 60);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#6b3f1d'; ctx.lineWidth = 7 - pull * 2.5;
    ctx.beginPath(); ctx.moveTo(rt.x, rt.y); ctx.lineTo(bp.x + 14, bp.y + 10); ctx.stroke();
    drawImg('fork', fx, fy, fw, fh);
    if (bag) {
      var bh = 104, bw = bh * 72 / 150, wob = bag.loaded && !aim ? Math.sin(now / 300) * 1.5 : 0;
      var pop = clamp((now - bag.pop) / 250, 0, 1); bh *= pop; bw *= pop;
      ctx.save(); ctx.translate(bag.x, bag.y); ctx.rotate(aim ? Math.atan2(s.y - bag.y, s.x - bag.x) * 0.15 : 0);
      if (img('bag') && bw > 0 && bh > 0) ctx.drawImage(img('bag'), -bw / 2, -bh * 0.62 + wob, bw, bh);
      ctx.restore();
    }
    var pw = 84, ph = pw * 97 / 112;
    drawImg('pouch', bp.x - pw * 0.55, bp.y - ph * 0.15, pw, ph);
    ctx.strokeStyle = '#7a4a22'; ctx.lineWidth = 7 - pull * 2.5;
    ctx.beginPath(); ctx.moveTo(lt.x, lt.y); ctx.lineTo(bp.x - 22, bp.y + 12); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,220,170,.35)'; ctx.lineWidth = 1.5; ctx.stroke();
  }
  function drawActors(now) {
    actors.forEach(function (a) {
      var age = now - a.t, n = 'nurse_wave', im = img(n); if (!im) return;
      var h = 235, w = h * im.width / im.height, bob = a.walk ? Math.abs(Math.sin(age / 160)) * 5 : Math.sin(age / 120) * 2;
      shadow(a.x, cfg.world.ground + 2, 34);
      drawImg(n, a.x - w / 2, cfg.world.ground - h - bob + 4, w, h, n === 'nurse_walk' && a.dir < 0);
    });
  }
  function drawFx(now) {
    splashes.forEach(function (s) {
      var u = (now - s.t) / 900, im = img('splash'); if (!im) return;
      var h = 150 * s.s * (0.5 + u), w = h * im.width / im.height;
      ctx.globalAlpha = 1 - u * u; ctx.drawImage(im, s.x - w / 2, s.y - h * 0.7, w, h); ctx.globalAlpha = 1;
    });
    parts.forEach(function (p) {
      var u = (now - p.t) / p.life;
      if (p.acorn) {
        var im = img('acorn'), r = 16;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.vx * 0.05 + (p.landed ? 0 : now / 200));
        ctx.globalAlpha = clamp(1 - Math.max(0, u - 0.45) / 0.55, 0, 1);
        ctx.drawImage(im, -r / 2, -r * 0.6, r, r * im.height / im.width); ctx.restore(); ctx.globalAlpha = 1;
        return;
      }
      ctx.globalAlpha = clamp(1 - u, 0, 1);
      if (p.glow) { var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3); g.addColorStop(0, p.c); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3, 0, 7); ctx.fill(); }
      else { ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
    });
    floats.forEach(function (f) {
      var u = (now - f.t) / 1600;
      ctx.globalAlpha = clamp(1.4 - u * 1.4, 0, 1);
      ctx.font = '900 ' + (f.big ? 34 : 26) + 'px Kalameh, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,250,235,.9)'; ctx.strokeText(f.text, f.x, f.y - u * 50);
      ctx.fillStyle = f.c; ctx.fillText(f.text, f.x, f.y - u * 50);
      ctx.globalAlpha = 1;
    });
  }
  function drawPreview(now) {
    var pts = preview();
    pts.forEach(function (p, i) {
      var r = 7 - i * 0.28, a = 1 - i / pts.length * 0.7;
      var g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r * 2.4); g.addColorStop(0, 'rgba(255,240,170,' + a + ')'); g.addColorStop(1, 'rgba(255,220,120,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], r * 2.4, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,248,215,' + a + ')'; ctx.beginPath(); ctx.arc(p[0], p[1], r * 0.8, 0, 7); ctx.fill();
    });
    void now;
  }
  function drawHand(now) {
    if (!level || level.used > 0 || aim || !bag || level.idx > 0) return;
    var s = slingPt(), u = (now / 1600) % 1, k = u < 0.6 ? u / 0.6 : 1;
    var x = s.x - 120 * k, y = s.y + 50 * k;
    ctx.globalAlpha = u < 0.85 ? 1 : (1 - u) / 0.15;
    ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.strokeStyle = 'rgba(13,89,98,.9)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x + 10, y + 14, 18, 0, 7); ctx.fill(); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  function render(now) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#2a2418'; ctx.fillRect(0, 0, W, H);
    var sx = shake ? (Math.random() - 0.5) * shake : 0, sy = shake ? (Math.random() - 0.5) * shake : 0;
    ctx.setTransform(dpr * view.s, 0, 0, dpr * view.s, dpr * (view.ox + sx), dpr * (view.oy + sy));
    drawBg(now);
    if (!level) return;
    drawStreams(now);
    drawGreenery();
    drawOaks(now);
    drawWildlife(now);
    var bodies = Comp.allBodies(engine.world);
    bodies.forEach(function (b) { if (b.kind && b.kind !== 'bag' && !b.isStatic && b.position.y > cfg.world.ground - b.h) shadow(b.position.x, cfg.world.ground + 2, b.w * 0.55); });
    bodies.forEach(function (b) { if (b.kind && b.kind !== 'bag') drawBody(b, now); });
    props.forEach(function (p) { var im = img(p.n); if (!im) return; var h = 100, w = h * im.width / im.height; shadow(p.x, cfg.world.ground + 2, w * 0.45); ctx.drawImage(im, p.x - w / 2, cfg.world.ground - h + 6, w, h); });
    drawActors(now);
    if (level.def.tint) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = level.def.tint.replace(/,[.\d]+\)$/, ',1)'); ctx.globalAlpha = parseFloat(level.def.tint.split(',').pop()); ctx.fillRect(-2000, -2000, 6000, 6000); ctx.restore(); }
    drawPreview(now);
    drawSling(now);
    bodies.forEach(function (b) {
      if (b.kind !== 'bag' || !img('bag')) return;
      var im = img('bag'), bh = 104, bw = bh * im.width / im.height;
      ctx.save(); ctx.translate(b.position.x, b.position.y); ctx.rotate(b.angle); ctx.drawImage(im, -bw / 2, -bh / 2, bw, bh); ctx.restore();
    });
    drawFx(now);
    drawHand(now);
    if (now < slow) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); var vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(20,10,0,.35)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); }
  }

  /* ---------- UI ---------- */
  var savebarTimer = 0;
  function showSavebar(ms) {
    var sb = $('savebar'); if (!sb) return;
    sb.classList.remove('away');
    clearTimeout(savebarTimer);
    savebarTimer = setTimeout(function () { if (W >= H) sb.classList.add('away'); }, ms || 4500);
  }
  function bump(id) { var el = $(id); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  function paintHud() {
    if (!level) return;
    $('lvlName').textContent = t('level', { n: fmt(level.idx + 1) }) + ' · ' + t('l' + level.def.id);
    var bp = $('bagsPill'); bp.innerHTML = '';
    for (var i = 0; i < level.def.bags; i++) { var im = document.createElement('img'); im.src = 'img/bag.webp'; im.alt = ''; if (i >= level.bagsLeft + (bag ? 0 : 0)) im.className = 'used'; bp.appendChild(im); }
    bp.setAttribute('aria-label', t('bags') + ' ' + level.bagsLeft);
    var wp = $('windPill');
    if (level.wind) { wp.hidden = false; var right = level.wind > 0; wp.textContent = t('wind') + ' ' + (right ? '→' : '←') + ' ' + fmt(Math.abs(level.wind) * 10) ; } else wp.hidden = true;
    $('cWater').textContent = litres(level.water);
    $('cStaff').textContent = hours(level.hours);
    $('cMoney').textContent = money(level.cost);
    $('sbTot').textContent = fmt(level.jars) + ' ' + t('jarsWord') + ' · ' + fmt(level.water, 2) + ' ' + t('litre') + ' · ' + mins(level.hours) + ' · ' + money(level.cost);
  }
  function mins(h) { return fmt(h * 60, 1) + ' ' + t('minute'); }
  function paintPer() {
    if (!per) return;
    $('sbPerK').textContent = t('perBag'); $('sbTotK').textContent = t('runTotal');
    $('sbW').textContent = fmt(per.water, 2) + ' ' + t('litre');
    $('sbS').textContent = mins(per.hours);
    $('sbM').textContent = fmt(Math.round(per.cost)) + ' ' + t('toman');
  }
  function show(id) { ['title', 'select', 'end', 'gate'].forEach(function (s) { $(s).hidden = s !== id; }); $('hud').hidden = !!id; $('savebar').hidden = !!id; $('rotate').classList.toggle('off', !!id); if (id !== 'gate') clearInterval(gateTimer); }
  /* ---------- replay gate ---------- */
  var gateTimer = 0, gateReturn = 'title';
  function gate() { if (TEST) return { locked: false }; return AB.gateStatus(cfg.gate); }
  function clock(ms) { var s = Math.ceil(ms / 1000), m = Math.floor(s / 60), r = s % 60, h = Math.floor(m / 60); m = m % 60; return (h ? fmt(h) + ':' + (m < 10 ? fmt(0) : '') : '') + fmt(m) + ':' + (r < 10 ? fmt(0) : '') + fmt(r); }
  function siteLinks() {
    var L = { fa: [['../about/', 'gAbout'], ['../products/', 'gProducts'], ['../csr/', 'gCsr'], ['../news/', 'gNews']],
      en: [['../en/about-us/', 'gAbout'], ['../en/products/', 'gProducts'], ['../en/csr/', 'gCsr'], ['../en/latest-news/', 'gNews']],
      ar: [['../arabic/%D9%85%D9%86-%D9%86%D8%AD%D9%86/', 'gAbout'], ['../arabic/%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA/', 'gProducts'], ['../csr/', 'gCsr'], ['../arabic/%D8%A7%D9%84%D8%A7%D8%AE%D8%A8%D8%A7%D8%B1/', 'gNews']] }[lang];
    var box = $('gLinks'); box.innerHTML = '';
    L.forEach(function (x) { var a = document.createElement('a'); a.className = 'btn ghost'; a.href = x[0]; a.textContent = t(x[1]); box.appendChild(a); });
  }
  function paintGate() {
    var g = gate();
    if (!g.locked) { clearInterval(gateTimer); toast(t('unlocked')); show(gateReturn); return; }
    $('gHour').textContent = clock(g.leftWait);
    $('gBrowse').textContent = clock(g.browsed) + ' / ' + clock(g.browseNeed);
    $('gBar').style.width = Math.min(100, g.browsed / g.browseNeed * 100) + '%';
  }
  function openGate(from) {
    gateReturn = from || 'title'; siteLinks(); show('gate'); paintGate();
    clearInterval(gateTimer); gateTimer = setInterval(paintGate, 1000);
    track('gate_shown', {});
  }
  function startLevel(idx) {
    if (gate().locked) { openGate($('end').hidden ? 'title' : 'end'); return; }
    show(null); buildLevel(idx); showSavebar(4000);
    var h = $('hint'); h.textContent = t('hintDrag'); h.hidden = level.idx > 0 && prog.stars[1] != null;
  }
  function endLevel(win) {
    if (level.over) return; level.over = true; aim = null;
    var L = level, stars = 0;
    if (win) { stars = 1; if (L.freed >= L.nursesTotal) stars++; if (L.used <= L.def.par) stars++; }
    if (win) {
      var id = L.def.id; prog.stars[id] = Math.max(prog.stars[id] || 0, stars);
      prog.unlocked = Math.max(prog.unlocked, Math.min(cfg.levels.length, L.idx + 2));
    }
    prog.total.water += L.water; prog.total.hours += L.hours; prog.total.cost += L.cost; prog.total.oaks += L.oaks;
    saveProg();
    var st = $('eStars'); st.innerHTML = '';
    for (var i = 0; i < 3; i++) { var s = document.createElement('span'); s.textContent = '★'; if (i < stars) s.className = 'on'; st.appendChild(s); }
    $('eTitle').textContent = win ? (L.idx === cfg.levels.length - 1 ? t('allDone') : t('win')) : t('lose');
    $('eOaksK').textContent = t('oaks'); $('eOaks').textContent = fmt(L.oaks);
    $('eWaterK').textContent = t('waterSaved'); $('eWater').textContent = litres(L.water);
    $('eStaffK').textContent = t('staffFreed'); $('eStaff').textContent = hours(L.hours);
    $('eMoneyK').textContent = t('moneySaved'); $('eMoney').textContent = money(L.cost);
    $('eNote').textContent = t('unitNote');
    var S = cfg.score;
    L.score = L.jars * S.perJar + L.freed * S.perNurse + L.oaks * S.perOak + stars * S.perStar + (win ? Math.max(0, L.bagsLeft) * S.perBagLeftOnWin : 0);
    L.stars = stars; L.win = win; L.ms = Math.round(performance.now() - L.start);
    $('eScore').textContent = fmt(L.score);
    var gated = !win || L.idx >= cfg.levels.length - 1; if (gated && !TEST) AB.lockGate(); $('eGate').hidden = !gated || TEST; $('eGate').textContent = t('gEnd');
    paintEntry(); loadBoard();
    var nx = $('eNext'); nx.hidden = !win || L.idx >= cfg.levels.length - 1;
    setTimeout(function () { show('end'); $('hud').hidden = false; (nx.hidden ? $('eRetry') : nx).focus(); }, win ? 200 : 0);
    track(win ? 'level_win' : 'level_lose', { level: L.def.id, stars: stars, bags: L.used });
  }
  /* ---------- score entry + leaderboard ---------- */
  var api, submitted = false;
  function paintEntry() {
    submitted = false;
    var on = api.enabled() && level && level.used > 0;
    $('fSoon').hidden = on; $('fFields').hidden = !on; $('fSoon').textContent = t('fSoon');
    $('fMsg').textContent = ''; $('fMsg').className = 'ferr'; $('fSend').disabled = false;
  }
  function loadBoard() {
    var list = $('bList'); list.innerHTML = ''; $('bEmpty').textContent = '';
    if (!api.enabled()) { $('bEmpty').textContent = t('bSoon'); return; }
    api.board().then(function (r) {
      var rows = (r && r.ok && r.rows) || [];
      if (!rows.length) { $('bEmpty').textContent = t('bEmpty'); return; }
      rows.slice(0, 10).forEach(function (x) { var li = document.createElement('li'); var n = document.createElement('span'); n.textContent = String(x.name || '').slice(0, 24); var b = document.createElement('b'); b.textContent = fmt(+x.score || 0); li.appendChild(n); li.appendChild(b); list.appendChild(li); });
    }).catch(function () { $('bEmpty').textContent = t('errNet'); });
  }
  function onSubmit(e) {
    e.preventDefault();
    if (!api.enabled() || submitted || !level || !level.over) return;
    var msg = $('fMsg'), name = AB.cleanName($('fName').value), phone = AB.normPhone($('fPhone').value);
    msg.className = 'ferr';
    if (!name) { msg.textContent = t('errName'); $('fName').focus(); return; }
    if (!phone) { msg.textContent = t('errPhone'); $('fPhone').focus(); return; }
    if (!$('fConsent').checked) { msg.textContent = t('errConsent'); return; }
    var L = level; $('fSend').disabled = true; msg.textContent = t('sending');
    api.submit({ name: name, phone: phone, consent: true, lang: lang, level: L.def.id, win: !!L.win, jars: L.jars, nurses: L.freed, oaks: L.oaks, stars: L.stars, bagsLeft: Math.max(0, L.bagsLeft), bagsUsed: L.used, ms: L.ms, score: L.score })
      .then(function (r) {
        if (r && r.ok) { submitted = true; msg.className = 'fok'; msg.textContent = t('sent', { s: fmt(r.best || L.score) }); $('fPhone').value = ''; loadBoard(); track('score_submit', { level: L.def.id }); }
        else { $('fSend').disabled = false; msg.textContent = t(r && r.error === 'rate' ? 'errRate' : 'errServer'); }
      }).catch(function () { $('fSend').disabled = false; msg.textContent = t('errNet'); });
    $('fPhone').value = '';
  }
  function track(name, d) { try { window.dispatchEvent(new CustomEvent('abadis-slingshot', { detail: Object.assign({ event: name }, d) })); } catch (e) {} }
  function paintSelect() {
    var g = $('lgrid'); g.innerHTML = '';
    cfg.levels.forEach(function (L, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'lcard'; b.style.backgroundImage = 'url(img/bg' + L.bg + '.webp)';
      var lock = !TEST && i + 1 > prog.unlocked; b.disabled = lock;
      var s = prog.stars[L.id] || 0;
      b.innerHTML = '<em>' + (lock ? '🔒' : '★★★'.slice(0, s) + '<span style="opacity:.35;position:static;background:none;padding:0">' + '★★★'.slice(0, 3 - s) + '</span>') + '</em><span>' + fmt(i + 1) + ' · ' + t('l' + L.id) + '</span>';
      b.setAttribute('aria-label', t('level', { n: i + 1 }) + ' ' + t('l' + L.id) + (lock ? ' ' + t('locked') : ''));
      b.addEventListener('click', function () { onFirstTap(); startLevel(i); });
      g.appendChild(b);
    });
  }
  function paintStatic() {
    document.title = t('title') + ' · ' + t('brand');
    $('tTitle').textContent = t('title'); $('tTag').textContent = t('tagline');
    $('playBtn').textContent = t('play'); $('levelsBtn').textContent = t('levels');
    $('sTitle').textContent = t('levels'); $('selBack').textContent = t('back');
    $('eNext').textContent = t('next'); $('eRetry').textContent = t('retry'); $('eReal').textContent = t('realSavings'); $('eZag').textContent = t('zagros'); $('eShare').textContent = t('share'); $('eLevels').textContent = t('levels');
    if (TEST) { $('eReal').href = '../dial-practical/'; $('eZag').href = '../zagros-names/4-mix/'; }
    else { $('eReal').href = cfg.links.calculator; $('eZag').href = cfg.links.zagros; }
    $('rotate').querySelector('span').textContent = t('rotate');
    $('menuBtn').setAttribute('aria-label', t('menu'));
    var hu = lang === 'en' ? '../en/' : lang === 'ar' ? '../arabic/' : '../';
    ['homeBtn', 'tHome', 'eHome'].forEach(function (id) { var a = $(id); if (a) { a.href = hu; a.setAttribute('aria-label', t('home')); } });
    $('tHome').textContent = '⌂ ' + t('home'); $('eHome').textContent = t('home');
    document.querySelectorAll('.lang[data-lang]').forEach(function (b) { b.setAttribute('aria-current', b.dataset.lang === lang ? 'true' : 'false'); });
    paintHud(); paintSelect(); paintPer();
    $('eScoreK').textContent = t('score'); $('fTitle').textContent = t('fTitle'); $('fName').placeholder = t('fName'); $('fPhone').placeholder = t('fPhone');
    $('fConsentT').textContent = t('fConsent'); $('fSend').textContent = t('fSend'); $('bTitle').textContent = t('bTitle'); $('fSoon').textContent = t('fSoon');
    $('gTitle').textContent = t('gTitle'); $('gBody').textContent = t('gBody'); $('gHourK').textContent = t('gHour'); $('gBrowseK').textContent = t('gBrowse'); $('gNote').textContent = t('gNote'); $('gBack').textContent = t('gBack'); $('eGate').textContent = t('gEnd');
    if (!$('gate').hidden) siteLinks();
  }
  function setLang(c) {
    lang = ['fa', 'en', 'ar'].indexOf(c) >= 0 ? c : 'fa';
    document.documentElement.lang = lang === 'fa' ? 'fa-IR' : lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    try { localStorage.setItem('abadis-slingshot-lang', lang); } catch (e) {}
    paintStatic();
  }
  function toast(m) { var e = $('toast'); e.textContent = m; e.classList.add('on'); setTimeout(function () { e.classList.remove('on'); }, 2200); }
  function share() {
    var url = location.href.split('?')[0], txt = t('shareText', { l: fmt(Math.round(prog.total.water)), o: fmt(prog.total.oaks) });
    if (navigator.share) navigator.share({ title: t('title'), text: txt, url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(txt + ' ' + url).then(function () { toast(t('copied')); }, function () {});
    track('share', {});
  }
  function bind() {
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', function () { aim = null; if (bag) { var s = slingPt(); bag.x = s.x; bag.y = s.y; } });
    window.addEventListener('resize', resize);
    document.addEventListener('pointerdown', onFirstTap, { once: true });
    $('playBtn').addEventListener('click', function () { onFirstTap(); var n = 0; for (var i = 0; i < cfg.levels.length; i++) if (prog.stars[cfg.levels[i].id] == null) { n = i; break; } else n = i; startLevel(Math.min(n, prog.unlocked - 1)); });
    $('levelsBtn').addEventListener('click', function () { paintSelect(); show('select'); });
    $('selBack').addEventListener('click', function () { show('title'); });
    $('eNext').addEventListener('click', function () { startLevel(level.idx + 1); });
    $('eRetry').addEventListener('click', function () { startLevel(level.idx); });
    $('eLevels').addEventListener('click', function () { paintSelect(); show('select'); });
    $('eShare').addEventListener('click', share);
    $('entry').addEventListener('submit', onSubmit);
    $('gBack').addEventListener('click', function () { show(gateReturn); });
    $('fPhone').addEventListener('input', function () { var v = AB.toLatinDigits(this.value); if (v !== this.value) this.value = v; });
    $('eReal').addEventListener('click', function () { track('cta_calculator', {}); });
    $('eZag').addEventListener('click', function () { track('cta_zagros', {}); });
    $('menuBtn').addEventListener('click', function () { aim = null; paintSelect(); show('select'); });
    $('soundBtn').addEventListener('click', function (e) { e.stopPropagation(); firstTap = true; setSound(!soundOn); });
    document.querySelectorAll('.lang[data-lang]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
    document.addEventListener('visibilitychange', function () { lastT = performance.now(); });
  }
  function frame(now) {
    var dt = Math.min(50, now - (lastT || now)); lastT = now;
    if (level && !level.over || (level && level.over)) {
      acc += dt; var n = 0;
      while (acc >= 1000 / 60 && n < 4) { step(1000 / 60, now); acc -= 1000 / 60; n++; }
      if (n === 4) acc = 0;
    }
    updateFx(dt, now);
    render(now);
    frames++; if (now - fpsT > 1000) { fps = frames * 1000 / (now - fpsT); frames = 0; fpsT = now; }
    requestAnimationFrame(frame);
  }
  function loadImages(names) {
    return Promise.all(names.map(function (n) { return new Promise(function (res) { var im = new Image(); im.onload = function () { IMG[n] = im; res(); }; im.onerror = function () { errors.push('img ' + n); res(); }; im.src = 'img/' + n + '.webp'; }); }));
  }
  window.__SS = {
    get fps() { return fps; }, get level() { return level; }, get prog() { return prog; }, get per() { return per; },
    view: function () { return view; }, sling: function () { return slingPt(); }, hasBag: function () { return !!bag; }, flying: function () { return !!flying; },
    bodies: function () { return Comp.allBodies(engine.world).filter(function (b) { return b.kind; }).map(function (b) { return { kind: b.kind, x: b.position.x, y: b.position.y }; }); },
    start: function (i) { startLevel(i); }, end: function (w) { endLevel(!!w); }, gate: function () { return gate(); },
    wildlife: function () { return { stage: wild.stage, won: wild.won, items: wild.items.map(function (a) { return a.species; }), flock: wild.flock.length, labels: wild.labels.map(function (l) { return l.species; }), oaks: oaks.length, grown: grownOaks() }; },
    test: function () { return TEST; },
    plant: function () { plantOak(0, false); },
    scores: function () { return OAK_SLOTS.map(function (sp, i) { return [sp.x, Math.round(oakSlotScore(i))]; }); },
    oaks: function () { return oaks.map(function (o) { return [Math.round(o.x), o.lift, o.slot, +o.g.toFixed(2)]; }); },
    wildpos: function () { return wild.items.map(function (a) { return [a.id, Math.round(a.x), Math.round(a.y), a.lift, a.fly]; }); }
  };
  function boot() {
    Promise.all([fetch('config.json').then(function (r) { return r.json(); }), fetch('i18n.json').then(function (r) { return r.json(); })]).then(function (r) {
      cfg = r[0]; i18n = r[1];
      var f = cfg.formula;
      per = { water: f.waterLitres[0] * f.waterLitres[1], cost: f.costToman[0] * f.costToman[1], hours: f.staffHours.minutes / 60 * f.staffHours.k1 * f.staffHours.k2 };
      prog = loadProg(); api = new AB.Api(cfg.leaderboard);
      var q = new URLSearchParams(location.search).get('lang'), st = null; try { st = localStorage.getItem('abadis-slingshot-lang'); } catch (e) {}
      resize(); bind(); setLang(q || st || 'fa');
      level = null;
      return loadImages(['bg1']).then(function () {
        requestAnimationFrame(frame);
        return loadImages(['bg2', 'bg3', 'bg4', 'bg5', 'fork', 'pouch', 'bag', 'jar1', 'jar2', 'jar3', 'bucket', 'can', 'sink', 'plank', 'crate', 'stone', 'boulder', 'nurse_wash', 'nurse_wave', 'nurse_walk', 'acorn', 'sprout', 'sapling', 'oak', 'splash', 'squirrel_sit', 'squirrel_run', 'chukar_stand', 'chukar_fly1', 'chukar_fly2', 'eagle', 'goat', 'deer', 'bear', 'leopard']);
      });
    }).catch(function (e) { errors.push(String(e)); $('tTag').textContent = 'Failed to load.'; });
  }
  boot();
})();
