/**
 * Fingerprint hero canvas must cover the full-screen hero.
 * Catches late CSS: JS used to measure once and pin inline pixel size.
 *
 * Run (from repo root, site served on 8080):
 *   node tools/redesign/test_fingerprint_hero_cover.mjs
 * Optional: BASE=http://127.0.0.1:8080 PLAYWRIGHT_DIR=tools/visual
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const require = createRequire(path.join(root, 'tools/visual/package.json'));
const { webkit } = require('playwright');

const BASE = process.env.BASE || 'http://127.0.0.1:8080';
const PAGES = [
  { lang: 'fa', path: '/' },
  { lang: 'en', path: '/en/' },
  { lang: 'ar', path: '/arabic/' },
];

const IPHONE = {
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
};

let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    failed += 1;
    console.error('FAIL', msg);
  } else {
    console.log('ok', msg);
  }
}

function coverState() {
  const hero = document.querySelector('.fp-hero');
  const canvas = document.querySelector('.fp-canvas');
  const hr = hero.getBoundingClientRect();
  const cr = canvas.getBoundingClientRect();
  return {
    heroW: Math.round(hr.width),
    heroH: Math.round(hr.height),
    canvasW: Math.round(cr.width),
    canvasH: Math.round(cr.height),
    innerW: window.innerWidth,
    innerH: window.innerHeight,
  };
}

function covers(state) {
  return (
    Math.abs(state.canvasW - state.heroW) <= 1 &&
    Math.abs(state.canvasH - state.heroH) <= 1 &&
    state.heroH >= state.innerH - 1
  );
}

async function withPage(contextOpts, delayCss, fn) {
  const browser = await webkit.launch();
  const ctx = await browser.newContext(contextOpts);
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    try {
      localStorage.setItem('abadis-consent', 'accepted');
      localStorage.setItem('abadis-lang-suggest', '1');
    } catch (e) {}
  });
  if (delayCss) {
    await page.route('**/fingerprint-hero.css*', async (route) => {
      await new Promise((r) => setTimeout(r, 1200));
      await route.continue();
    });
  }
  try {
    await fn(page);
  } finally {
    await browser.close();
  }
}

for (const pageInfo of PAGES) {
  for (const delayCss of [false, true]) {
    const label = `${pageInfo.lang} 390x844 ${delayCss ? 'late-css' : 'normal'}`;
    await withPage(IPHONE, delayCss, async (page) => {
      await page.goto(BASE + pageInfo.path + '?theme=dark', { waitUntil: 'load', timeout: 30000 });
      await page.waitForTimeout(delayCss ? 400 : 200);
      const state = await page.evaluate(coverState);
      assert(covers(state), `${label} canvas ${state.canvasW}x${state.canvasH} covers hero ${state.heroW}x${state.heroH}`);

      await page.setViewportSize({ width: 844, height: 390 });
      await page.waitForTimeout(250);
      const rotated = await page.evaluate(coverState);
      assert(
        covers(rotated),
        `${label} after rotate canvas ${rotated.canvasW}x${rotated.canvasH} covers hero ${rotated.heroW}x${rotated.heroH}`
      );
    });
  }
}

await withPage({ viewport: { width: 1440, height: 900 } }, false, async (page) => {
  await page.goto(BASE + '/?theme=dark', { waitUntil: 'load', timeout: 30000 });
  await page.waitForTimeout(200);
  const state = await page.evaluate(coverState);
  assert(covers(state), `desktop canvas ${state.canvasW}x${state.canvasH} covers hero ${state.heroW}x${state.heroH}`);
});

if (failed) {
  console.error(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log('\nall fingerprint hero cover checks passed');
