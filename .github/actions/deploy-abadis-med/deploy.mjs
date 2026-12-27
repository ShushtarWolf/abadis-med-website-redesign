#!/usr/bin/env node
/**
 * Production Liara upload helper for app abadis-med.
 *
 * @liara/cli 9.7.0 `liara deploy` packs the site, POSTs the whole archive once
 * to /v2/projects/:app/sources, then creates a release. It does not retry, and
 * the sources POST disables the request timeout. This helper packs with
 * tools/liara/pack_source.py (same ignore rules and gzip level 9, duplicate
 * files stored as tar hardlinks), then uploads with progress logs, a stall
 * abort, and upload-only retries. Release creation is never retried.
 */
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import os from 'node:os';
import path from 'node:path';

const PINNED_CLI_VERSION = '9.7.0';
const APP = 'abadis-med';
const TEAM_ID = '6af9496176b2026d7493a542';
const PLATFORM = 'static';
const PORT = 80;
const MAX_SOURCE_SIZE = 256 * 1024 * 1024;
const MAX_UPLOAD_ATTEMPTS = 3;
const DEFAULT_API_URL = 'https://api.liara.ir';
const DEFAULT_STALL_MS = 180_000;
const DEFAULT_CONNECT_MS = 30_000;
const DEFAULT_RELEASE_TIMEOUT_MS = 60_000;
const DEFAULT_BUILD_WAIT_MS = 20 * 60_000;
const DEFAULT_PROGRESS_LOG_MS = 10_000;
const DEFAULT_RETRY_DELAY_MS = 5_000;

const TRANSIENT_CODES = new Set([
  'ECONNRESET',
  'ECONNREFUSED',
  'ETIMEDOUT',
  'EPIPE',
  'EAI_AGAIN',
  'ECONNABORTED',
  'ENETUNREACH',
  'EHOSTUNREACH',
  'UND_ERR_CONNECT_TIMEOUT',
  'UND_ERR_SOCKET',
  'UND_ERR_HEADERS_TIMEOUT',
  'UND_ERR_BODY_TIMEOUT',
]);

const token = process.env.LIARA_TOKEN || process.env.LIARA_API_TOKEN || '';

function redact(value) {
  let text = String(value ?? '');
  if (token) {
    text = text.split(token).join('[redacted]');
  }
  text = text.replace(/Bearer\s+[A-Za-z0-9._\-+=/]+/gi, 'Bearer [redacted]');
  text = text.replace(/api-token\s+\S+/gi, 'api-token [redacted]');
  return text;
}

function log(message) {
  process.stdout.write(`${redact(message)}\n`);
}

function logError(message) {
  process.stderr.write(`${redact(message)}\n`);
}

function fail(message, code = 1) {
  logError(message);
  process.exit(code);
}

function envInt(name, fallback) {
  const raw = process.env[name];
  if (raw == null || raw === '') return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) {
    fail(`Invalid ${name}: ${raw}`);
  }
  return n;
}

function testMode() {
  return process.env.ABADIS_DEPLOY_TEST === '1';
}

function apiBase() {
  if (testMode() && process.env.LIARA_API_URL) {
    return process.env.LIARA_API_URL.replace(/\/+$/, '');
  }
  if (process.env.LIARA_API_URL && process.env.LIARA_API_URL.replace(/\/+$/, '') !== DEFAULT_API_URL) {
    fail('Refusing LIARA_API_URL override outside local tests.');
  }
  return DEFAULT_API_URL;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

function readText(file) {
  return fs.readFileSync(file, 'utf8');
}

function resolveCliRoot() {
  if (process.env.LIARA_CLI_ROOT) {
    return path.resolve(process.env.LIARA_CLI_ROOT);
  }
  const npmRoot = spawnSync('npm', ['root', '-g'], { encoding: 'utf8' });
  if (npmRoot.status !== 0) {
    fail('Could not resolve the global npm root for the pinned Liara CLI.');
  }
  return path.join(npmRoot.stdout.trim(), '@liara', 'cli');
}

function verifyCliContract(cliRoot) {
  const pkgPath = path.join(cliRoot, 'package.json');
  const uploadPath = path.join(cliRoot, 'lib', 'services', 'upload.js');
  const archivePath = path.join(cliRoot, 'lib', 'utils', 'create-archive.js');
  const deployPath = path.join(cliRoot, 'lib', 'commands', 'deploy.js');
  const constantsPath = path.join(cliRoot, 'lib', 'constants.js');
  for (const file of [pkgPath, uploadPath, archivePath, deployPath, constantsPath]) {
    if (!fs.existsSync(file)) {
      fail(`Pinned Liara CLI contract check failed: missing ${path.relative(cliRoot, file)}. Refusing to deploy.`);
    }
  }
  const pkg = JSON.parse(readText(pkgPath));
  if (pkg.name !== '@liara/cli' || pkg.version !== PINNED_CLI_VERSION) {
    fail(
      `Pinned Liara CLI contract check failed: expected @liara/cli@${PINNED_CLI_VERSION}, got ${pkg.name}@${pkg.version}. Refusing to deploy.`,
    );
  }
  const uploadSrc = readText(uploadPath);
  const archiveSrc = readText(archivePath);
  const deploySrc = readText(deployPath);
  const constantsSrc = readText(constantsPath);
  const checks = [
    [uploadSrc.includes('v2/projects/${project}/sources'), 'upload endpoint v2/projects/${project}/sources'],
    [uploadSrc.includes("body.append('file'"), 'multipart field file'],
    [uploadSrc.includes('request: undefined'), 'sources POST timeout override'],
    [archiveSrc.includes('level: 9'), 'gzip level 9 archive'],
    [archiveSrc.includes('.liaraignore'), '.liaraignore packaging'],
    [deploySrc.includes('v2/projects/${project}/releases'), 'release endpoint v2/projects/${project}/releases'],
    [deploySrc.includes('sourceID'), 'release waits for sourceID'],
    [constantsSrc.includes('https://api.liara.ir'), 'API host https://api.liara.ir'],
    [constantsSrc.includes('256 * 1024 * 1024'), '256 MiB source limit'],
  ];
  const failed = checks.filter(([ok]) => !ok).map(([, label]) => label);
  if (failed.length) {
    fail(
      `Pinned Liara CLI contract check failed: ${failed.join('; ')}. Refusing to deploy rather than bypassing guards.`,
    );
  }
}

function runGuard() {
  const custom = process.env.ABADIS_GUARD_CMD;
  let result;
  if (custom) {
    if (!testMode()) {
      fail('Refusing ABADIS_GUARD_CMD override outside local tests.');
    }
    result = spawnSync(custom, { shell: true, encoding: 'utf8', env: process.env });
  } else {
    const args = ['tools/liara/guard_deploy_forward.py', '--deploy-sha', 'HEAD'];
    if (process.env.FORCE_ROLLBACK === 'true') {
      args.push('--force-rollback', '--force-confirmation', process.env.FORCE_CONFIRMATION || '');
    }
    result = spawnSync('python3', args, { encoding: 'utf8', env: process.env });
  }
  if (result.stdout) process.stdout.write(redact(result.stdout));
  if (result.stderr) process.stderr.write(redact(result.stderr));
  if (result.status !== 0) {
    const err = new Error('Forward-only deploy guard refused this deploy.');
    err.code = 'GUARD_FAILED';
    err.retryable = false;
    throw err;
  }
}

function requestJson({ method, url, headers, body, timeoutMs, stallMs }) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const lib = parsed.protocol === 'https:' ? https : http;
    const req = lib.request(
      {
        protocol: parsed.protocol,
        hostname: parsed.hostname,
        port: parsed.port,
        path: `${parsed.pathname}${parsed.search}`,
        method,
        headers,
      },
      (res) => {
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => {
          const raw = Buffer.concat(chunks).toString('utf8');
          resolve({ status: res.statusCode || 0, headers: res.headers, raw });
        });
      },
    );
    const timer = setTimeout(() => {
      req.destroy(Object.assign(new Error(`Request timed out after ${timeoutMs}ms`), { code: 'ETIMEDOUT' }));
    }, timeoutMs);
    req.on('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
    req.on('close', () => clearTimeout(timer));
    if (stallMs) {
      req.setTimeout(stallMs, () => {
        req.destroy(Object.assign(new Error(`Request stalled after ${stallMs}ms`), { code: 'ETIMEDOUT', stall: true }));
      });
    }
    if (body) req.write(body);
    req.end();
  });
}

async function liaraJson(method, pathname, { json, timeoutMs } = {}) {
  const url = `${apiBase()}${pathname}${pathname.includes('?') ? '&' : '?'}teamID=${encodeURIComponent(TEAM_ID)}`;
  const payload = json == null ? null : Buffer.from(JSON.stringify(json));
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
    'User-Agent': 'abadis-deploy-abadis-med/1',
  };
  if (payload) {
    headers['Content-Type'] = 'application/json';
    headers['Content-Length'] = String(payload.length);
  }
  const res = await requestJson({
    method,
    url,
    headers,
    body: payload,
    timeoutMs: timeoutMs || DEFAULT_RELEASE_TIMEOUT_MS,
  });
  let parsed = null;
  if (res.raw) {
    try {
      parsed = JSON.parse(res.raw);
    } catch {
      parsed = null;
    }
  }
  return { ...res, json: parsed };
}

function isTransientError(err) {
  if (!err) return false;
  if (err.retryable === true) return true;
  if (err.status === 408) return true;
  if (err.stall) return true;
  if (err.code && TRANSIENT_CODES.has(err.code)) return true;
  const msg = String(err.message || '');
  return /socket hang up|network|timed out|stalled/i.test(msg);
}

function uploadArchive({ archivePath, sourceSize, stallMs, connectMs, progressLogMs, attempt }) {
  return new Promise((resolve, reject) => {
    const boundary = `----abadis${randomBytes(12).toString('hex')}`;
    const filename = path.basename(archivePath);
    const preamble = Buffer.from(
      `--${boundary}\r\n` +
        `Content-Disposition: form-data; name="file"; filename="${filename}"\r\n` +
        `Content-Type: application/gzip\r\n\r\n`,
    );
    const epilogue = Buffer.from(`\r\n--${boundary}--\r\n`);
    const contentLength = preamble.length + sourceSize + epilogue.length;
    const parsed = new URL(
      `${apiBase()}/v2/projects/${APP}/sources?teamID=${encodeURIComponent(TEAM_ID)}`,
    );
    const lib = parsed.protocol === 'https:' ? https : http;
    const started = Date.now();
    let lastProgressAt = Date.now();
    let lastLoggedAt = 0;
    let uploaded = 0;
    let settled = false;
    let responseStarted = false;
    let bodyFinished = false;
    let watchdog;
    let connectTimer;

    const req = lib.request(
      {
        protocol: parsed.protocol,
        hostname: parsed.hostname,
        port: parsed.port,
        path: `${parsed.pathname}${parsed.search}`,
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
          'User-Agent': 'abadis-deploy-abadis-med/1',
          'Content-Type': `multipart/form-data; boundary=${boundary}`,
          'Content-Length': String(contentLength),
        },
      },
      (res) => {
        responseStarted = true;
        lastProgressAt = Date.now();
        const chunks = [];
        res.on('data', (chunk) => {
          lastProgressAt = Date.now();
          chunks.push(chunk);
        });
        res.on('end', () => {
          const raw = Buffer.concat(chunks).toString('utf8');
          finish({ status: res.statusCode || 0, raw });
        });
      },
    );

    function finish(result) {
      if (settled) return;
      settled = true;
      clearInterval(watchdog);
      clearTimeout(connectTimer);
      resolve(result);
    }

    function abort(err) {
      if (settled) return;
      settled = true;
      clearInterval(watchdog);
      clearTimeout(connectTimer);
      req.destroy();
      reject(err);
    }

    function noteProgress(bytes = 0) {
      uploaded = Math.min(sourceSize, uploaded + bytes);
      lastProgressAt = Date.now();
      const now = Date.now();
      if (now - lastLoggedAt >= progressLogMs || uploaded >= sourceSize) {
        lastLoggedAt = now;
        const pct = sourceSize ? ((uploaded / sourceSize) * 100).toFixed(1) : '100.0';
        const elapsed = ((now - started) / 1000).toFixed(1);
        log(
          `Upload attempt ${attempt}/${MAX_UPLOAD_ATTEMPTS}: ${formatBytes(uploaded)} / ${formatBytes(sourceSize)} (${pct}%) elapsed ${elapsed}s`,
        );
      }
    }

    function waitForDrain() {
      return new Promise((drainResolve, drainReject) => {
        const onDrain = () => {
          cleanup();
          lastProgressAt = Date.now();
          drainResolve();
        };
        const onError = (err) => {
          cleanup();
          drainReject(err);
        };
        const onClose = () => {
          cleanup();
          drainReject(Object.assign(new Error('Upload connection closed while waiting to send more data.'), { code: 'ECONNRESET' }));
        };
        function cleanup() {
          req.off('drain', onDrain);
          req.off('error', onError);
          req.off('close', onClose);
        }
        req.on('drain', onDrain);
        req.on('error', onError);
        req.on('close', onClose);
      });
    }

    connectTimer = setTimeout(() => {
      if (!req.socket || req.socket.connecting) {
        abort(Object.assign(new Error(`Upload connect timed out after ${connectMs}ms`), { code: 'ETIMEDOUT' }));
      }
    }, connectMs);

    req.on('socket', (socket) => {
      socket.on('connect', () => {
        clearTimeout(connectTimer);
        lastProgressAt = Date.now();
      });
    });

    watchdog = setInterval(() => {
      const idle = Date.now() - lastProgressAt;
      if (idle >= stallMs) {
        const phase = responseStarted || bodyFinished ? 'waiting for upload response' : 'sending archive';
        abort(
          Object.assign(
            new Error(
              `Upload stalled: no progress for ${idle}ms while ${phase} ` +
                `(${formatBytes(uploaded)} / ${formatBytes(sourceSize)} sent).`,
            ),
            { code: 'ETIMEDOUT', stall: true, retryable: true },
          ),
        );
      }
    }, Math.min(1000, Math.max(50, Math.floor(stallMs / 4))));

    req.on('error', (err) => abort(err));

    log(
      `Upload attempt ${attempt}/${MAX_UPLOAD_ATTEMPTS}: starting ${formatBytes(sourceSize)} archive POST to ${APP}`,
    );

    (async () => {
      try {
        if (!req.write(preamble)) await waitForDrain();
        lastProgressAt = Date.now();
        const file = fs.createReadStream(archivePath, { highWaterMark: 16 * 1024 });
        for await (const chunk of file) {
          if (settled) return;
          const ok = req.write(chunk);
          noteProgress(chunk.length);
          if (!ok) await waitForDrain();
        }
        if (settled) return;
        req.end(epilogue);
        bodyFinished = true;
        lastProgressAt = Date.now();
      } catch (err) {
        abort(err);
      }
    })();
  });
}

function parseUploadResult(res) {
  if (res.status === 408) {
    const err = new Error('Upload failed with HTTP 408.');
    err.status = 408;
    err.retryable = true;
    throw err;
  }
  if (res.status < 200 || res.status >= 300) {
    const err = new Error(`Upload failed with HTTP ${res.status}.`);
    err.status = res.status;
    err.retryable = false;
    throw err;
  }
  let body = null;
  try {
    body = JSON.parse(res.raw || '{}');
  } catch {
    body = null;
  }
  const sourceID = body && (body.sourceID || body.sourceId);
  if (!sourceID) {
    const err = new Error('Upload succeeded but response had no sourceID. Not creating a release.');
    err.retryable = false;
    throw err;
  }
  return sourceID;
}

async function collectGitInfo(cwd) {
  const run = (args) => {
    const r = spawnSync('git', args, { cwd, encoding: 'utf8' });
    if (r.status !== 0) return null;
    return (r.stdout || '').trim();
  };
  const tags = run(['tag', '--points-at']);
  return {
    branch: run(['rev-parse', '--abbrev-ref', 'HEAD']),
    message: run(['log', '--format=%B', '-n', '1', 'HEAD']),
    commit: run(['rev-parse', 'HEAD']),
    committedAt: run(['log', '--format=%ct', '-n', '1', 'HEAD']),
    tags: tags ? tags.split('\n') : [],
    remote: run(['ls-remote', '--get-url']),
    author: {
      email: run(['log', '--format=%aE', '-n', '1', 'HEAD']),
      name: run(['log', '--format=%aN', '-n', '1', 'HEAD']),
    },
  };
}

async function waitForBuild(releaseID, buildWaitMs) {
  const started = Date.now();
  let since = '';
  while (Date.now() - started < buildWaitMs) {
    const qs = since ? `?since=${encodeURIComponent(since)}` : '?since=';
    let res;
    try {
      res = await liaraJson('GET', `/v2/releases/${releaseID}/build-logs${qs}`, {
        timeoutMs: 30_000,
      });
    } catch (err) {
      log(`Build log poll error: ${err.code || err.message}`);
      await sleep(testMode() ? 50 : 1000);
      continue;
    }
    if (res.status >= 400) {
      log(`Build log poll HTTP ${res.status}`);
      await sleep(testMode() ? 50 : 1000);
      continue;
    }
    const release = res.json && res.json.release;
    const buildOutput = (res.json && res.json.buildOutput) || [];
    for (const output of buildOutput) {
      if (output.stream && output.stream !== 'STDOUT') {
        fail(`Release build failed: ${output.line || output.stream}`);
      }
      if (output.line) log(output.line);
    }
    if (buildOutput.length) {
      since = buildOutput[buildOutput.length - 1].createdAt || since;
    } else if (release) {
      if (release.state === 'READY') {
        log('Release is healthy.');
        return;
      }
      if (release.state === 'FAILED' || release.state === 'CANCELED' || release.state === 'TIMEDOUT') {
        fail(`Release failed with state ${release.state}${release.failReason ? `: ${release.failReason}` : ''}.`);
      }
      if (release.state === 'UNHEALTHY') {
        fail('Release is not healthy.');
      }
    }
    await sleep(testMode() ? 50 : 3000);
  }
  fail(`Timed out waiting for release ${releaseID} to become ready.`);
}

async function main() {
  if (!token) {
    fail('LIARA_API_TOKEN is not set. Not deploying.');
  }
  const staged = process.env.STAGED;
  if (!staged || !fs.existsSync(path.join(staged, 'index.html'))) {
    fail('Staged site is missing. Not deploying.');
  }
  if (fs.readdirSync(staged).length === 0) {
    fail('Directory is empty!');
  }

  const stallMs = testMode() ? envInt('ABADIS_UPLOAD_STALL_MS', DEFAULT_STALL_MS) : DEFAULT_STALL_MS;
  const connectMs = testMode() ? envInt('ABADIS_UPLOAD_CONNECT_MS', DEFAULT_CONNECT_MS) : DEFAULT_CONNECT_MS;
  const progressLogMs = testMode()
    ? envInt('ABADIS_UPLOAD_PROGRESS_MS', DEFAULT_PROGRESS_LOG_MS)
    : DEFAULT_PROGRESS_LOG_MS;
  const retryDelayMs = testMode() ? envInt('ABADIS_UPLOAD_RETRY_DELAY_MS', 0) : DEFAULT_RETRY_DELAY_MS;
  const buildWaitMs = testMode() ? envInt('ABADIS_BUILD_WAIT_MS', 5_000) : DEFAULT_BUILD_WAIT_MS;

  log(`Liara CLI pin: @liara/cli@${PINNED_CLI_VERSION}`);
  log(`Upload stall timeout: ${stallMs}ms without progress; slow uploads that keep sending may finish.`);
  log(`Upload attempts: ${MAX_UPLOAD_ATTEMPTS} (retry HTTP 408, stall, and transient connection errors only).`);

  const cliRoot = resolveCliRoot();
  verifyCliContract(cliRoot);
  log(`Verified @liara/cli@${PINNED_CLI_VERSION} upload, archive, and release contract.`);

  const projectRes = await liaraJson('GET', `/v1/projects/${APP}`, { timeoutMs: 30_000 });
  if (projectRes.status === 404) {
    fail(`Could not find the app ${APP}.`);
  }
  if (projectRes.status === 401 || projectRes.status === 403) {
    fail(`Authentication failed with HTTP ${projectRes.status}.`);
  }
  if (projectRes.status < 200 || projectRes.status >= 300 || !projectRes.json || !projectRes.json.project) {
    fail(`Could not load app ${APP}: HTTP ${projectRes.status}.`);
  }
  if (!projectRes.json.project.scale) {
    fail(`The ${APP} app isn't running. Please start the app first.`);
  }
  log(`App: ${APP}`);
  log(`Path: ${staged}`);
  log(`Platform: ${PLATFORM}`);
  log(`Port: ${PORT}`);

  const archivePath = path.join(os.tmpdir(), `abadis-med-source-${Date.now()}.tar.gz`);
  log('Creating an archive with duplicate files stored as tar hardlinks...');
  const packed = spawnSync('python3', ['tools/liara/pack_source.py', staged, archivePath], {
    encoding: 'utf8',
    env: process.env,
  });
  if (packed.stdout) process.stdout.write(redact(packed.stdout));
  if (packed.stderr) process.stderr.write(redact(packed.stderr));
  if (packed.status !== 0 || !fs.existsSync(archivePath)) {
    fail('Could not pack the staged site. Not deploying.');
  }
  const sourceSize = fs.statSync(archivePath).size;
  log(`Compressed size: ${formatBytes(sourceSize)} (${sourceSize} bytes)`);
  if (sourceSize > MAX_SOURCE_SIZE) {
    fs.unlinkSync(archivePath);
    fail(`Archive exceeds the 256 MiB Liara source limit (${sourceSize} bytes).`);
  }

  let sourceID = null;
  let lastError = null;
  for (let attempt = 1; attempt <= MAX_UPLOAD_ATTEMPTS; attempt += 1) {
    if (attempt > 1) {
      log(`Rechecking forward-only guard before upload retry ${attempt}/${MAX_UPLOAD_ATTEMPTS}.`);
      try {
        runGuard();
      } catch (err) {
        fs.unlink(archivePath, () => {});
        fail(err.message);
      }
      if (retryDelayMs) await sleep(retryDelayMs);
    }
    try {
      const res = await uploadArchive({
        archivePath,
        sourceSize,
        stallMs,
        connectMs,
        progressLogMs,
        attempt,
      });
      sourceID = parseUploadResult(res);
      log(`Upload attempt ${attempt}/${MAX_UPLOAD_ATTEMPTS} finished with HTTP ${res.status}.`);
      lastError = null;
      break;
    } catch (err) {
      lastError = err;
      const status = err.status ? ` HTTP ${err.status}` : '';
      const code = err.code ? ` ${err.code}` : '';
      logError(`Upload attempt ${attempt}/${MAX_UPLOAD_ATTEMPTS} failed:${status}${code} ${err.message}`);
      if (!isTransientError(err) || attempt === MAX_UPLOAD_ATTEMPTS) {
        break;
      }
      log(`Retrying upload only (${attempt}/${MAX_UPLOAD_ATTEMPTS} used). Release will not be created yet.`);
    }
  }

  fs.unlink(archivePath, () => {});

  if (!sourceID) {
    if (lastError && lastError.code === 'GUARD_FAILED') {
      fail(lastError.message);
    }
    fail(
      lastError
        ? `Upload failed after retries: ${lastError.status ? `HTTP ${lastError.status} ` : ''}${lastError.code || ''} ${lastError.message}`
        : 'Upload failed.',
    );
  }

  log('Rechecking forward-only guard before creating the release.');
  try {
    runGuard();
  } catch (err) {
    fail(`${err.message} Upload succeeded; release was not created.`);
  }

  const gitInfo = await collectGitInfo(process.cwd());
  const releaseBody = {
    build: { cache: true },
    port: PORT,
    type: PLATFORM,
    gitInfo,
    platformConfig: {},
    sourceID,
  };

  log('Creating release once after successful upload.');
  let releaseRes;
  try {
    releaseRes = await liaraJson('POST', `/v2/projects/${APP}/releases`, {
      json: releaseBody,
      timeoutMs: DEFAULT_RELEASE_TIMEOUT_MS,
    });
  } catch (err) {
    fail(`Release creation failed: ${err.code || ''} ${err.message}. Not retrying release creation.`);
  }
  if (releaseRes.status < 200 || releaseRes.status >= 300) {
    fail(`Release creation failed with HTTP ${releaseRes.status}. Not retrying release creation.`);
  }
  const releaseID = releaseRes.json && (releaseRes.json.releaseID || releaseRes.json.releaseId);
  if (!releaseID) {
    fail('Release creation returned no releaseID. Not retrying release creation.');
  }
  log(`Release created: ${releaseID}`);
  await waitForBuild(releaseID, buildWaitMs);
  log('Deployment finished successfully.');
}

main().catch((err) => {
  fail(err && err.stack ? err.stack : String(err));
});
