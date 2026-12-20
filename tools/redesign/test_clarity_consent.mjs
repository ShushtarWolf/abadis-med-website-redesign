/**
 * Microsoft Clarity gating in site/assets/js/consent.js
 * Run: node tools/redesign/test_clarity_consent.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const CONSENT_JS = fs.readFileSync(path.join(ROOT, 'site/assets/js/consent.js'), 'utf8');
const CLARITY_SRC = 'https://www.clarity.ms/tag/zw8dnnjtb1';

function makeEl(tag) {
  const el = {
    tagName: String(tag).toUpperCase(),
    className: '',
    textContent: '',
    type: '',
    href: '',
    async: 0,
    src: '',
    style: { setProperty() {} },
    children: [],
    attrs: {},
    listeners: {},
    parentNode: null,
    offsetHeight: 40,
    classList: { contains() { return false; } },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k] ?? null; },
    addEventListener(type, fn) {
      (this.listeners[type] ||= []).push(fn);
    },
    appendChild(child) {
      child.parentNode = this;
      this.children.push(child);
      return child;
    },
    insertBefore(child, ref) {
      child.parentNode = this;
      const i = this.children.indexOf(ref);
      if (i === -1) this.children.push(child);
      else this.children.splice(i, 0, child);
      return child;
    },
    remove() {
      if (!this.parentNode) return;
      this.parentNode.children = this.parentNode.children.filter((c) => c !== this);
      this.parentNode = null;
    },
    closest(sel) {
      if (sel.split(',').map((s) => s.trim()).includes('.' + this.className)) return this;
      return this.parentNode && this.parentNode.closest ? this.parentNode.closest(sel) : null;
    },
    click() {
      for (const fn of this.listeners.click || []) fn({ target: this });
    },
  };
  return el;
}

function walk(node, pred, out = []) {
  if (pred(node)) out.push(node);
  for (const child of node.children || []) walk(child, pred, out);
  return out;
}

function loadConsent({ hostname, consent, ua, presetClarity }) {
  const store = {};
  if (consent) store['abadis-consent'] = consent;
  const html = makeEl('html');
  html.getAttribute = (k) => (k === 'lang' ? 'fa-IR' : html.attrs[k] ?? null);
  html.attrs.lang = 'fa-IR';
  const body = makeEl('body');
  const head = makeEl('head');
  const firstScript = makeEl('script');
  firstScript.src = '/assets/js/consent.js';
  head.appendChild(firstScript);
  html.appendChild(head);
  html.appendChild(body);

  const documentListeners = {};
  const document = {
    readyState: 'complete',
    documentElement: html,
    body,
    cookie: '',
    querySelector(sel) {
      const cls = sel.startsWith('.') ? sel.slice(1) : null;
      if (!cls) return null;
      return walk(html, (n) => (n.className || '').split(/\s+/).includes(cls))[0] || null;
    },
    createElement: makeEl,
    getElementsByTagName(tag) {
      return walk(html, (n) => n.tagName === String(tag).toUpperCase());
    },
    addEventListener(type, fn) {
      (documentListeners[type] ||= []).push(fn);
    },
  };

  const windowObj = {
    document,
    navigator: { userAgent: ua || 'Mozilla/5.0' },
    location: {
      hostname,
      pathname: '/',
      origin: 'https://' + hostname,
      search: '',
    },
    localStorage: {
      getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
      setItem(k, v) { store[k] = String(v); },
    },
    sessionStorage: {
      getItem() { return null; },
      setItem() {},
    },
    addEventListener() {},
    matchMedia() { return { matches: false }; },
    scrollY: 0,
    innerHeight: 800,
  };
  windowObj.window = windowObj;
  if (presetClarity) windowObj.clarity = function () {};

  const context = vm.createContext(windowObj);
  vm.runInContext(CONSENT_JS, context);

  return {
    window: windowObj,
    context,
    store,
    clarityScripts() {
      return document.getElementsByTagName('script').filter((s) => String(s.src).includes('clarity.ms'));
    },
    accept() {
      const btn = document.querySelector('.consent-accept');
      assert.ok(btn, 'expected consent accept button');
      btn.click();
      for (const fn of documentListeners.click || []) fn({ target: btn });
    },
    reject() {
      const btn = document.querySelector('.consent-reject');
      assert.ok(btn, 'expected consent reject button');
      btn.click();
      for (const fn of documentListeners.click || []) fn({ target: btn });
    },
  };
}

function assertNoClarity(env, label) {
  assert.equal(env.clarityScripts().length, 0, label + ': Clarity must not load');
  assert.equal(typeof env.window.clarity, 'undefined', label + ': window.clarity must stay unset');
}

function assertClarityOnce(env, label) {
  const scripts = env.clarityScripts();
  assert.equal(scripts.length, 1, label + ': Clarity script injected once');
  assert.equal(scripts[0].src, CLARITY_SRC, label + ': exact Clarity tag URL');
  assert.equal(scripts[0].async, 1, label + ': Clarity script is async');
  assert.equal(typeof env.window.clarity, 'function', label + ': window.clarity stub exists');
}

// Non-production hosts never load Clarity, even with consent.
for (const hostname of ['localhost', '127.0.0.1', 'abadis-test.liara.run', 'shushtarwolf.github.io']) {
  const env = loadConsent({ hostname, consent: 'accepted' });
  assertNoClarity(env, hostname + ' boot');
}

// Production: unset / declined consent does not load Clarity.
{
  const unset = loadConsent({ hostname: 'abadis-med.com', consent: '' });
  assertNoClarity(unset, 'prod unset boot');
  unset.reject();
  assertNoClarity(unset, 'prod reject click');
}
{
  const declined = loadConsent({ hostname: 'abadis-med.com', consent: 'rejected' });
  assertNoClarity(declined, 'prod declined boot');
}

// Production crawlers do not load Clarity.
{
  const bot = loadConsent({
    hostname: 'abadis-med.com',
    consent: 'accepted',
    ua: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  });
  assertNoClarity(bot, 'prod crawler boot');
}

// Production + accepted consent loads Clarity once on boot, including www.
for (const hostname of ['abadis-med.com', 'www.abadis-med.com']) {
  const env = loadConsent({ hostname, consent: 'accepted' });
  assertClarityOnce(env, hostname + ' boot');
  env.window.loadClarity && env.window.loadClarity();
  assert.equal(env.clarityScripts().length, 1, hostname + ' stays idempotent');
}

// Production: Accept click loads Clarity immediately, once.
{
  const env = loadConsent({ hostname: 'abadis-med.com', consent: '' });
  assertNoClarity(env, 'prod before accept');
  env.accept();
  assert.equal(env.store['abadis-consent'], 'accepted');
  assertClarityOnce(env, 'prod accept click');
  vm.runInContext(CONSENT_JS, env.context);
  assert.equal(env.clarityScripts().length, 1, 'second boot does not inject Clarity again');
}

// Existing window.clarity is treated as already loaded.
{
  const env = loadConsent({ hostname: 'abadis-med.com', consent: 'accepted', presetClarity: true });
  assert.equal(env.clarityScripts().length, 0, 'preset window.clarity skips a second tag');
}

console.log('ok: Clarity gating checks passed');
