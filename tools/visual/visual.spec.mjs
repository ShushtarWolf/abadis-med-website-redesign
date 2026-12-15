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

for (const entry of cfg.pages) {
  test(entry.id, async ({ page }) => {
    const leaked = [];
    page.on('response', (res) => {
      try {
        const host = new URL(res.url()).hostname;
        if (host !== '127.0.0.1' && host !== 'localhost') leaked.push(res.url());
      } catch { /* ignore */ }
    });

    const url = entry.path + (entry.path.includes('?') ? '&' : '?') + 'theme=light';
    const response = await page.goto(url, { waitUntil: 'load', timeout: 30_000 });
    expect(response, entry.path).toBeTruthy();
    expect(response.status(), entry.path).toBeLessThan(400);
    await page.addStyleTag({ content: FREEZE });

    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
    });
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
      await Promise.all(imgs.map((img) => (img.complete ? null : img.decode().catch(() => {}))));
      await new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      });
    });

    const masks = [];
    for (const sel of cfg.mask) {
      const loc = page.locator(sel);
      if (await loc.count()) masks.push(loc);
    }

    await expect(page).toHaveScreenshot(`${entry.id}.png`, {
      fullPage: false,
      mask: masks,
    });
    expect(leaked, `request left 127.0.0.1: ${leaked.slice(0, 5).join(' ')}`).toEqual([]);
  });
}
