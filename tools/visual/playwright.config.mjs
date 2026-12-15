import { defineConfig } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const cfg = JSON.parse(fs.readFileSync(path.join(here, 'pages.json'), 'utf8'));

const projects = [];
for (const browserName of ['chromium', 'webkit']) {
  for (const vp of cfg.viewports) {
    projects.push({
      name: `${browserName}-${vp.name}`,
      use: {
        browserName,
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 1,
        hasTouch: !!vp.touch,
        isMobile: !!vp.touch,
        reducedMotion: 'reduce',
        colorScheme: 'light',
        locale: 'fa-IR',
        timezoneId: 'Asia/Tehran',
      },
    });
  }
}

export default defineConfig({
  testDir: here,
  testMatch: /visual\.spec\.mjs$/,
  timeout: 90_000,
  expect: {
    timeout: 15_000,
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.01,
      threshold: 0.2,
      animations: 'disabled',
      caret: 'hide',
      scale: 'css',
    },
  },
  fullyParallel: true,
  workers: process.env.CI ? 2 : 2,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: path.join(here, 'playwright-report') }]],
  outputDir: path.join(here, 'test-results'),
  snapshotPathTemplate: '{testDir}/baselines/{platform}/{projectName}/{arg}{ext}',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    headless: true,
  },
  webServer: {
    command: 'python3 -m http.server 4173 --bind 127.0.0.1 --directory ../../site',
    cwd: here,
    url: 'http://127.0.0.1:4173/',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
  projects,
});
