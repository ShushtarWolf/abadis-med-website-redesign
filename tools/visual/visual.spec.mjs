/**
 * Viewport screenshots of approved pages, compared to tools/visual/baselines/.
 * Serves site/ on 127.0.0.1. Any other host is aborted.
 * Page list: pages.json.
 */
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const cfg = JSON.parse(fs.readFileSync(path.join(here, 'pages.json'), 'utf8'));

const FREEZE = `
  [data-cin-root] canvas, .cin-bar { visibility: hidden !important; }
  [data-cin-root] .cin-still, .cin-still {
    opacity: 1 !important; visibility: visible !important;
  }
  [data-cust-marquee], [data-cust-marquee] * { animation: none !important; }
  .fp-canvas, .fp-ecg, .f3d-gl { visibility: hidden !important; }
  html { scrollbar-width: none; }
  ::-webkit-scrollbar { display: none; }
`;

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('abadis-consent', 'accepted');
      localStorage.setItem('abadis-lang-suggest', '1');
      localStorage.setItem('abadis-theme', 'light');
    } catch (e) { /* private mode */ }
  });

  await page.route('**/*', (route) => {
    let host = '';
    try { host = new URL(route.request().url()).hostname; } catch { /* ignore */ }
    if (host === '127.0.0.1' || host === 'localhost') return route.continue();
    return route.abort();
  });
});

async function openPage(page, path) {
  const leaked = [];
  page.on('response', (res) => {
    try {
      const host = new URL(res.url()).hostname;
      if (host !== '127.0.0.1' && host !== 'localhost') leaked.push(res.url());
    } catch { /* ignore */ }
  });
  const url = path + (path.includes('?') ? '&' : '?') + 'theme=light';
  const response = await page.goto(url, { waitUntil: 'load', timeout: 30_000 });
  expect(response, path).toBeTruthy();
  expect(response.status(), path).toBeLessThan(400);
  await page.addStyleTag({ content: FREEZE });
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
  });
  return leaked;
}

async function maskLocators(page) {
  const masks = [];
  for (const sel of cfg.mask) {
    const loc = page.locator(sel);
    if (await loc.count()) masks.push(loc);
  }
  return masks;
}

async function shootElements(page, path, masks) {
  const items = (cfg.elements || []).filter((item) => item.path === path);
  for (const item of items) {
    if (item.prepare === 'faq') {
      await page.evaluate(() => {
        if (document.getElementById('visual-faq')) return;
        const start = [...document.querySelectorAll('h2')].find((h) => h.textContent.trim() === 'سوالات متداول');
        if (!start) return;
        const wrap = document.createElement('div');
        wrap.id = 'visual-faq';
        start.before(wrap);
        let node = start;
        while (node) {
          if (node !== start && node.nodeType === 1 && node.tagName === 'H2') break;
          const next = node.nextSibling;
          wrap.appendChild(node);
          node = next;
        }
      });
    }
    const loc = page.locator(item.selector);
    const count = await loc.count();
    expect(count, `${item.id} ${item.selector}`).toBeGreaterThan(0);
    const indexes = [];
    const n = item.each ? count : 1;
    for (let i = 0; i < n; i++) {
      const box = await loc.nth(i).boundingBox();
      if (box && box.width > 2 && box.height > 2) indexes.push(i);
    }
    expect(indexes.length, `${item.id} has no visible match`).toBeGreaterThan(0);
    for (let nShot = 0; nShot < indexes.length; nShot++) {
      const one = loc.nth(indexes[nShot]);
      await one.scrollIntoViewIfNeeded({ timeout: 5_000 });
      await one.evaluate(async (el) => {
        const imgs = [...el.querySelectorAll('img')];
        await Promise.all(imgs.map((img) => {
          if (img.complete) return null;
          return Promise.race([
            img.decode().catch(() => {}),
            new Promise((resolve) => setTimeout(resolve, 800)),
          ]);
        }));
      });
      const name = item.each ? `${item.id}-${nShot + 1}.png` : `${item.id}.png`;
      await expect(one).toHaveScreenshot(name, { mask: masks });
    }
  }
}

for (const entry of cfg.pages) {
  test(entry.id, async ({ page }, testInfo) => {
    const leaked = await openPage(page, entry.path);
    if (entry.scroll) {
      const target = page.locator(entry.scroll).first();
      await target.waitFor({ state: 'attached', timeout: 10_000 });
      await target.evaluate((el) => {
        const bar = document.querySelector('header');
        const h = bar ? bar.getBoundingClientRect().height : 0;
        const top = el.getBoundingClientRect().top + window.scrollY - h - 12;
        window.scrollTo(0, Math.max(0, top));
      });
    }
    await page.evaluate(async () => {
      const imgs = [...document.images].filter((img) => {
        const r = img.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
      });
      await Promise.all(imgs.map((img) => {
        if (img.complete) return null;
        return Promise.race([
          img.decode().catch(() => {}),
          new Promise((resolve) => setTimeout(resolve, 800)),
        ]);
      }));
      await new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      });
    });
    if (entry.scroll === '.ps-grid' && testInfo.project.use.hasTouch) {
      const hoverNone = await page.evaluate(() => matchMedia('(hover: none)').matches);
      expect(hoverNone, '390px project must match (hover: none) so the card seam is in the shot').toBe(true);
    }

    const masks = await maskLocators(page);
    await expect(page).toHaveScreenshot(`${entry.id}.png`, {
      fullPage: false,
      mask: masks,
    });
    await shootElements(page, entry.path, masks);
    expect(leaked, `request left 127.0.0.1: ${leaked.slice(0, 5).join(' ')}`).toEqual([]);
  });
}

const elementOnlyPaths = [...new Set((cfg.elements || []).filter((item) => item.elementOnly).map((item) => item.path))];
for (const path of elementOnlyPaths) {
  const id = (cfg.elements || []).filter((item) => item.path === path).map((item) => item.id).join('+');
  test(id, async ({ page }) => {
    const leaked = await openPage(page, path);
    const masks = await maskLocators(page);
    await shootElements(page, path, masks);
    expect(leaked, `request left 127.0.0.1: ${leaked.slice(0, 5).join(' ')}`).toEqual([]);
  });
}
