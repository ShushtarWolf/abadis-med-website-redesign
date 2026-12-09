import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { query, getPool } from '../src/db.js';
import { hashPassword } from '../src/lib/password.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../../.env') });

const DEMO = [
  {
    username: 'admin',
    password: 'admin-demo',
    role: 'admin',
    displayName: 'مدیر آکادمی (نمونه)',
    departmentIds: [],
    positionIds: [],
  },
  {
    username: 'employee',
    password: 'employee-demo',
    role: 'employee',
    displayName: 'کارمند (نمونه)',
    departmentIds: ['quality'],
    positionIds: ['sample-qc-operator', 'sample-production-operator'],
  },
  {
    username: 'applicant',
    password: 'applicant-demo',
    role: 'applicant',
    displayName: 'متقاضی (نمونه)',
    departmentIds: [],
    positionIds: [],
  },
];

async function upsertUser(u) {
  const password_hash = await hashPassword(u.password);
  const { rows } = await query(
    `SELECT id FROM users WHERE lower(username) = lower($1)`,
    [u.username],
  );
  if (rows[0]) {
    await query(
      `UPDATE users SET password_hash = $1, role = $2, display_name = $3,
       department_ids = $4::jsonb, position_ids = $5::jsonb, disabled_at = NULL, updated_at = now()
       WHERE id = $6`,
      [
        password_hash,
        u.role,
        u.displayName,
        JSON.stringify(u.departmentIds),
        JSON.stringify(u.positionIds),
        rows[0].id,
      ],
    );
    console.log(`updated ${u.username}`);
    return;
  }
  await query(
    `INSERT INTO users (username, password_hash, role, display_name, department_ids, position_ids)
     VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb)`,
    [
      u.username,
      password_hash,
      u.role,
      u.displayName,
      JSON.stringify(u.departmentIds),
      JSON.stringify(u.positionIds),
    ],
  );
  console.log(`created ${u.username}`);
}

async function main() {
  if (process.env.SEED_DEMO_USERS !== '1') {
    console.error('Set SEED_DEMO_USERS=1 to run seed (preview only).');
    process.exit(1);
  }
  for (const u of DEMO) await upsertUser(u);
  await getPool().end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});