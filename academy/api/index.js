import { handle } from 'hono/vercel';
import dotenv from 'dotenv';
import { createApp } from '../server/src/app.js';

dotenv.config();

const app = createApp();
export default handle(app);