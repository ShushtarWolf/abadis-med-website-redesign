import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { createApp } from './app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../../.env') });
dotenv.config();

const app = createApp();
const academyRoot = path.join(__dirname, '../..');

app.use('/assets/*', serveStatic({ root: academyRoot }));
app.use('/data/*', serveStatic({ root: academyRoot }));
app.use('/content/*', serveStatic({ root: academyRoot }));
app.use('/knowledge/*', serveStatic({ root: academyRoot }));
app.use('/experience/*', serveStatic({ root: academyRoot }));
app.use('/hiring/*', serveStatic({ root: academyRoot }));
app.get('/', serveStatic({ path: path.join(academyRoot, 'index.html') }));
app.get('/login.html', serveStatic({ path: path.join(academyRoot, 'login.html') }));
app.get('/robots.txt', serveStatic({ path: path.join(academyRoot, 'robots.txt') }));
app.get('/*', serveStatic({ root: academyRoot }));

const port = Number(process.env.PORT || 3000);
serve({ fetch: app.fetch, port }, () => {
  // eslint-disable-next-line no-console
  console.log(`Abadis Academy listening on http://127.0.0.1:${port}`);
});