import dotenv from 'dotenv';
import { createApp } from '../server/src/app.js';

dotenv.config();

const app = createApp();

/** Vercel: Web fetch handler (not legacy Node req/res). Liara uses server/src/index.js only. */
export function fetch(request) {
  return app.fetch(request);
}