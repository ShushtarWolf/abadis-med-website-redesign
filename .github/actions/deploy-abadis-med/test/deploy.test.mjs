import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';

const here = path.dirname(fileURLToPath(import.meta.url));
const actionDir = path.resolve(here, '..');
const repoRoot = path.resolve(actionDir, '../../..');
const deployScript = path.join(actionDir, 'deploy.mjs');
const guardScript = path.join(here, 'mock-guard.sh');
const TOKEN = 'test-liara-token-SECRET-do-not-log';
const TEAM_ID = '6af9496176b2026d7493a542';

const cliPrefix = path.join(os.tmpdir(), 'abadis-liara-cli-test');
const cliRoot = path.join(cliPrefix, 'node_modules', '@liara', 'cli');

function listen(server) {
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve(server.address().port));
  });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

function createMock(state) {
  return http.createServer(async (req, res) => {
    req.on('error', () => {});
    res.on('error', () => {});
    req.socket.on('error', () => {});
    const url = new URL(req.url, 'http://127.0.0.1');
    state.requests.push({ method: req.method, path: url.pathname, teamID: url.searchParams.get('teamID') });
    const auth = req.headers.authorization || '';
    if (auth.includes(TOKEN) === false && state.requireAuth !== false) {
      res.writeHead(401, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'unauthorized' }));
      return;
    }

    if (req.method === 'GET' && url.pathname === '/v1/projects/abadis-med') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ project: { project_id: 'abadis-med', scale: 1, type: 'static' } }));
      return;
    }

    if (req.method === 'POST' && url.pathname === '/v2/projects/abadis-med/sources') {
      req.pause();
      req.socket.pause();
      state.uploadAttempts += 1;
      const attempt = state.uploadAttempts;
      const plan = state.uploadPlan[attempt - 1] || state.uploadPlan[state.uploadPlan.length - 1] || { type: 'ok' };

      if (plan.type === 'stall') {
        await new Promise((resolve) => req.socket.on('close', resolve));
        return;
      }
      if (plan.type === 'slow') {
        req.socket.resume();
        req.resume();
        await readBody(req);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ sourceID: `src-${attempt}` }));
        return;
      }
      if (plan.type === 'reset') {
        req.socket.destroy();
        return;
      }

      req.socket.resume();
      req.resume();
      await readBody(req);
      if (plan.type === 'http') {
        const body = plan.body || { message: `token=${TOKEN}` };
        res.writeHead(plan.status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(body));
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ sourceID: `src-${attempt}` }));
      return;
    }

    if (req.method === 'POST' && url.pathname === '/v2/projects/abadis-med/releases') {
      state.releaseAttempts += 1;
      const raw = await readBody(req);
      state.releaseBodies.push(JSON.parse(raw.toString('utf8') || '{}'));
      if (state.releasePlan === 'http-500') {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: `release boom ${TOKEN}` }));
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ releaseID: 'rel-1' }));
      return;
    }

    if (req.method === 'GET' && url.pathname === '/v2/releases/rel-1/build-logs') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ release: { state: 'READY' }, buildOutput: [] }));
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'not found' }));
  });
}

function makeStage(blobBytes = 256 * 1024) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'abadis-stage-'));
  fs.writeFileSync(path.join(dir, 'index.html'), '<html><body>ok</body></html>\n');
  fs.writeFileSync(path.join(dir, 'app.js'), 'console.log("ok")\n');
  fs.writeFileSync(path.join(dir, 'blob.bin'), randomBytes(blobBytes));
  return dir;
}

function runDeploy(env) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [deployScript], {
      cwd: repoRoot,
      env: { ...process.env, ...env },
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (c) => {
      stdout += c.toString('utf8');
    });
    child.stderr.on('data', (c) => {
      stderr += c.toString('utf8');
    });
    child.on('close', (code) => resolve({ code, stdout, stderr, out: `${stdout}\n${stderr}` }));
  });
}

function createSlowTcpServer(state, readBytes, readEveryMs) {
  return net.createServer((socket) => {
    socket.on('error', () => {});
    let buf = Buffer.alloc(0);
    let headersDone = false;
    let contentLength = 0;
    let headerText = '';
    let finished = false;
    socket.pause();
    const pump = setInterval(() => {
      if (socket.destroyed || finished) return;
      socket.resume();
      setTimeout(() => {
        if (!socket.destroyed && !finished) socket.pause();
      }, 10);
    }, readEveryMs);
    socket.on('close', () => clearInterval(pump));
    socket.on('data', (chunk) => {
      buf = Buffer.concat([buf, chunk]);
      if (!headersDone) {
        const idx = buf.indexOf('\r\n\r\n');
        if (idx === -1) return;
        headerText = buf.slice(0, idx).toString('utf8');
        contentLength = Number((/content-length:\s*(\d+)/i.exec(headerText) || [])[1] || 0);
        buf = buf.slice(idx + 4);
        headersDone = true;
      }
      if (headersDone && !finished && buf.length >= contentLength) {
        finished = true;
        clearInterval(pump);
        handle(headerText, buf.slice(0, contentLength));
      }
    });

    function send(status, obj) {
      const payload = Buffer.from(JSON.stringify(obj));
      socket.write(
        `HTTP/1.1 ${status} OK\r\nContent-Type: application/json\r\nContent-Length: ${payload.length}\r\nConnection: close\r\n\r\n`,
      );
      socket.end(payload);
    }

    function handle(headers, body) {
      const first = headers.split('\r\n')[0] || '';
      const [method, rawPath] = first.split(' ');
      const url = new URL(rawPath, 'http://127.0.0.1');
      state.requests.push({ method, path: url.pathname, teamID: url.searchParams.get('teamID') });
      if (method === 'GET' && url.pathname === '/v1/projects/abadis-med') {
        send(200, { project: { project_id: 'abadis-med', scale: 1, type: 'static' } });
        return;
      }
      if (method === 'POST' && url.pathname === '/v2/projects/abadis-med/sources') {
        state.uploadAttempts += 1;
        send(200, { sourceID: `src-${state.uploadAttempts}` });
        return;
      }
      if (method === 'POST' && url.pathname === '/v2/projects/abadis-med/releases') {
        state.releaseAttempts += 1;
        state.releaseBodies.push(JSON.parse(body.toString('utf8') || '{}'));
        send(200, { releaseID: 'rel-1' });
        return;
      }
      if (method === 'GET' && url.pathname === '/v2/releases/rel-1/build-logs') {
        send(200, { release: { state: 'READY' }, buildOutput: [] });
        return;
      }
      send(404, { message: 'not found' });
    }
  });
}

async function withMock(uploadPlan, extra, fn) {
  const state = {
    requests: [],
    uploadAttempts: 0,
    releaseAttempts: 0,
    releaseBodies: [],
    uploadPlan,
    releasePlan: extra.releasePlan || 'ok',
  };
  const server = extra.slowTcp
    ? createSlowTcpServer(state, extra.readBytes || 32 * 1024, extra.readEveryMs || 40)
    : createMock(state);
  const port = await listen(server);
  const stage = makeStage(extra.blobBytes);
  const guardCount = path.join(os.tmpdir(), `abadis-guard-${process.pid}-${Date.now()}-${Math.random()}`);
  const env = {
    ABADIS_DEPLOY_TEST: '1',
    LIARA_API_URL: `http://127.0.0.1:${port}`,
    LIARA_CLI_ROOT: extra.cliRoot || cliRoot,
    LIARA_TOKEN: TOKEN,
    STAGED: stage,
    ABADIS_GUARD_CMD: `bash ${guardScript}`,
    ABADIS_GUARD_COUNT_FILE: guardCount,
    ABADIS_GUARD_FAIL_ON: extra.guardFailOn ? String(extra.guardFailOn) : '',
    ABADIS_UPLOAD_STALL_MS: String(extra.stallMs || 400),
    ABADIS_UPLOAD_CONNECT_MS: '1000',
    ABADIS_UPLOAD_PROGRESS_MS: '50',
    ABADIS_UPLOAD_RETRY_DELAY_MS: '0',
    ABADIS_BUILD_WAIT_MS: '2000',
    FORCE_ROLLBACK: 'false',
    FORCE_CONFIRMATION: '',
  };
  try {
    const result = await fn({ state, env, port });
    return { result, state, guardCount };
  } finally {
    server.closeAllConnections?.();
    server.close();
    fs.rmSync(stage, { recursive: true, force: true });
  }
}

describe('deploy-abadis-med upload helper', () => {
  before(() => {
    fs.mkdirSync(cliPrefix, { recursive: true });
    const install = spawn(
      'npm',
      ['install', '--prefix', cliPrefix, '@liara/cli@9.7.0', '--no-fund', '--no-audit'],
      { stdio: 'inherit' },
    );
    return new Promise((resolve, reject) => {
      install.on('close', (code) => {
        if (code !== 0) reject(new Error(`npm install @liara/cli@9.7.0 failed: ${code}`));
        else resolve();
      });
    });
  });

  after(() => {
    fs.rmSync(cliPrefix, { recursive: true, force: true });
  });

  test('success uploads once and creates one release', async () => {
    const { result, state } = await withMock([{ type: 'ok' }], {}, ({ env }) => runDeploy(env));
    assert.equal(result.code, 0, result.out);
    assert.equal(state.uploadAttempts, 1);
    assert.equal(state.releaseAttempts, 1);
    assert.equal(state.releaseBodies[0].sourceID, 'src-1');
    assert.match(result.out, /Upload attempt 1\/3/);
    assert.match(result.out, /Release created: rel-1/);
    assert.equal(result.out.includes(TOKEN), false);
    assert.ok(state.requests.every((r) => r.teamID === TEAM_ID));
  });

  test('HTTP 408 then success retries upload only', async () => {
    const { result, state } = await withMock(
      [{ type: 'http', status: 408 }, { type: 'ok' }],
      {},
      ({ env }) => runDeploy(env),
    );
    assert.equal(result.code, 0, result.out);
    assert.equal(state.uploadAttempts, 2);
    assert.equal(state.releaseAttempts, 1);
    assert.match(result.out, /HTTP 408/);
    assert.match(result.out, /Rechecking forward-only guard before upload retry/);
  });

  test('transient connection reset then success', async () => {
    const { result, state } = await withMock(
      [{ type: 'reset' }, { type: 'ok' }],
      {},
      ({ env }) => runDeploy(env),
    );
    assert.equal(result.code, 0, result.out);
    assert.equal(state.uploadAttempts, 2);
    assert.equal(state.releaseAttempts, 1);
  });

  test('slow but progressing upload is allowed to finish', async () => {
    const { result, state } = await withMock(
      [{ type: 'ok' }],
      { stallMs: 400, slowTcp: true, blobBytes: 8 * 1024 * 1024, readBytes: 32 * 1024, readEveryMs: 80 },
      ({ env }) => runDeploy(env),
    );
    assert.equal(result.code, 0, result.out);
    assert.equal(state.uploadAttempts, 1);
    assert.equal(state.releaseAttempts, 1);
    assert.match(result.out, /Upload attempt 1\/3 finished with HTTP 200/);
  });

  test('stalled upload is aborted and retried', async () => {
    const { result, state } = await withMock(
      [{ type: 'stall' }, { type: 'ok' }],
      { stallMs: 350 },
      ({ env }) => runDeploy(env),
    );
    assert.equal(result.code, 0, result.out);
    assert.equal(state.uploadAttempts, 2);
    assert.equal(state.releaseAttempts, 1);
    assert.match(result.out, /stalled/i);
  });

  test('exhausted retries fail without creating a release', async () => {
    const { result, state } = await withMock(
      [{ type: 'http', status: 408 }, { type: 'http', status: 408 }, { type: 'http', status: 408 }],
      {},
      ({ env }) => runDeploy(env),
    );
    assert.notEqual(result.code, 0);
    assert.equal(state.uploadAttempts, 3);
    assert.equal(state.releaseAttempts, 0);
    assert.match(result.out, /Upload failed after retries/);
  });

  test('non-retryable HTTP error does not retry or release', async () => {
    const { result, state } = await withMock(
      [{ type: 'http', status: 413, body: { message: 'too large' } }],
      {},
      ({ env }) => runDeploy(env),
    );
    assert.notEqual(result.code, 0);
    assert.equal(state.uploadAttempts, 1);
    assert.equal(state.releaseAttempts, 0);
    assert.match(result.out, /HTTP 413/);
  });

  test('failed forward-only guard before retry stops the deploy', async () => {
    const { result, state } = await withMock(
      [{ type: 'http', status: 408 }, { type: 'ok' }],
      { guardFailOn: 1 },
      ({ env }) => runDeploy(env),
    );
    assert.notEqual(result.code, 0);
    assert.equal(state.uploadAttempts, 1);
    assert.equal(state.releaseAttempts, 0);
    assert.match(result.out, /Forward-only deploy guard refused/);
  });

  test('failed forward-only guard before release does not create a release', async () => {
    const { result, state } = await withMock(
      [{ type: 'ok' }],
      { guardFailOn: 1 },
      ({ env }) => runDeploy(env),
    );
    assert.notEqual(result.code, 0);
    assert.equal(state.uploadAttempts, 1);
    assert.equal(state.releaseAttempts, 0);
    assert.match(result.out, /release was not created/);
  });

  test('release creation errors are not retried', async () => {
    const { result, state } = await withMock(
      [{ type: 'ok' }],
      { releasePlan: 'http-500' },
      ({ env }) => runDeploy(env),
    );
    assert.notEqual(result.code, 0);
    assert.equal(state.uploadAttempts, 1);
    assert.equal(state.releaseAttempts, 1);
    assert.match(result.out, /Not retrying release creation/);
    assert.equal(result.out.includes(TOKEN), false);
  });

  test('secret redaction hides the API token in error output', async () => {
    const { result } = await withMock(
      [{ type: 'http', status: 401, body: { message: `bad token ${TOKEN}` } }],
      {},
      ({ env }) => runDeploy(env),
    );
    assert.notEqual(result.code, 0);
    assert.equal(result.out.includes(TOKEN), false);
    assert.match(result.out, /HTTP 401/);
  });

  test('unexpected CLI contract fails safely', async () => {
    const fakeRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'fake-cli-'));
    fs.mkdirSync(path.join(fakeRoot, 'lib', 'services'), { recursive: true });
    fs.mkdirSync(path.join(fakeRoot, 'lib', 'utils'), { recursive: true });
    fs.mkdirSync(path.join(fakeRoot, 'lib', 'commands'), { recursive: true });
    fs.writeFileSync(
      path.join(fakeRoot, 'package.json'),
      JSON.stringify({ name: '@liara/cli', version: '9.7.0' }),
    );
    fs.writeFileSync(path.join(fakeRoot, 'lib', 'services', 'upload.js'), 'export default function upload() {}\n');
    fs.writeFileSync(path.join(fakeRoot, 'lib', 'utils', 'create-archive.js'), 'export default async function createArchive() {}\n');
    fs.writeFileSync(path.join(fakeRoot, 'lib', 'commands', 'deploy.js'), 'export default class Deploy {}\n');
    fs.writeFileSync(path.join(fakeRoot, 'lib', 'constants.js'), 'export const MAX_SOURCE_SIZE = 1;\n');
    try {
      const { result, state } = await withMock(
        [{ type: 'ok' }],
        { cliRoot: fakeRoot },
        ({ env }) => runDeploy(env),
      );
      assert.notEqual(result.code, 0);
      assert.equal(state.uploadAttempts, 0);
      assert.equal(state.releaseAttempts, 0);
      assert.match(result.out, /contract check failed/);
    } finally {
      fs.rmSync(fakeRoot, { recursive: true, force: true });
    }
  });
});
