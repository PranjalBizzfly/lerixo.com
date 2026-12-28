// Responsive audit: loads every route in headless Chrome at 375, 768 and 1280 px wide and reports
// horizontal overflow (content wider than the viewport that is not clipped by a scroll/overflow container)
// and overlapping items in the site header.
//
// Run with: npm run test:responsive   (needs `npm run build` first; uses the installed Chrome or Edge, no extra packages)
// Optional: AUDIT_PATHS="/,/pricing" to limit routes, CHROME_PATH to pick a browser.
// To run widths side by side, start one process per width with its own AUDIT_WIDTHS and AUDIT_PORT.
// AUDIT_SHARD=1/3 checks every third route, so one width can be split across processes too.
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PAGES } from '../src/routes/registry';

const WIDTHS = process.env.AUDIT_WIDTHS?.split(',').map(Number) ?? [375, 768, 1280];
const PORT = Number(process.env.AUDIT_PORT ?? 4179);
const DEBUG_PORT = PORT + 5160;
const BASE = `http://127.0.0.1:${PORT}`;

const BROWSERS = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean) as string[];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Runs in the page: returns a list of problems at the current viewport width. */
const PROBE = `(() => {
  const vw = document.documentElement.clientWidth;
  const out = [];
  const clips = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o !== 'visible') return true; } return false; };
  const label = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\\s+/).slice(0, 3).join('.') : '');
  const docW = document.documentElement.scrollWidth;
  if (docW > vw + 1) {
    const culprits = [];
    for (const el of document.body.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if ((r.right > vw + 1 || r.left < -1) && !clips(el)) culprits.push(label(el) + ' [' + Math.round(r.left) + '..' + Math.round(r.right) + ']');
      if (culprits.length >= 4) break;
    }
    out.push('page is ' + docW + 'px wide (viewport ' + vw + '): ' + culprits.join(' | '));
  }
  const header = document.querySelector('header');
  if (header) {
    const items = [...header.querySelectorAll('a, button')].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[id^="menu-"]'); });
    // Header items pushed past the screen edge (even when a parent clips them, they are cut off).
    for (const el of items) { const r = el.getBoundingClientRect(); if (r.right > vw + 1 || r.left < -1) out.push('header item off-screen: ' + label(el) + ' [' + Math.round(r.left) + '..' + Math.round(r.right) + ']'); }
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      if (items[i].contains(items[j]) || items[j].contains(items[i])) continue;
      const a = items[i].getBoundingClientRect(), b = items[j].getBoundingClientRect();
      const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > 2 && oy > 2) out.push('header overlap: ' + label(items[i]) + ' / ' + label(items[j]));
    }
  }
  return out;
})()`;

class Cdp {
  private id = 0;
  private waiters = new Map<number, (v: any) => void>();
  private listeners: ((m: any) => void)[] = [];
  constructor(private ws: WebSocket) {
    ws.addEventListener('message', (e) => {
      const m = JSON.parse(String(e.data));
      if (m.id && this.waiters.has(m.id)) { this.waiters.get(m.id)!(m); this.waiters.delete(m.id); }
      else this.listeners.forEach((l) => l(m));
    });
  }
  send(method: string, params: object = {}, sessionId?: string): Promise<any> {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    return new Promise((res, rej) => this.waiters.set(id, (m) => (m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result))));
  }
  once(method: string, sessionId: string, timeout = 15000): Promise<void> {
    return new Promise((res) => {
      const t = setTimeout(() => { this.listeners = this.listeners.filter((l) => l !== fn); res(); }, timeout);
      const fn = (m: any) => { if (m.method === method && m.sessionId === sessionId) { clearTimeout(t); this.listeners = this.listeners.filter((l) => l !== fn); res(); } };
      this.listeners.push(fn);
    });
  }
}

async function waitFor(url: string, tries = 60) {
  for (let i = 0; i < tries; i++) { try { const r = await fetch(url); if (r.ok) return r; } catch { /* not up yet */ } await sleep(250); }
  throw new Error(`Timed out waiting for ${url}`);
}

async function main() {
  const browser = BROWSERS.find((b) => existsSync(b));
  if (!browser) throw new Error('No Chrome or Edge found; set CHROME_PATH.');
  if (!existsSync('dist/index.html')) throw new Error('Run `npm run build` first.');

  const only = process.env.AUDIT_PATHS?.split(',').map((s) => s.trim()).filter(Boolean);
  const [shard, shards] = (process.env.AUDIT_SHARD ?? '1/1').split('/').map(Number);
  const paths = (only ?? PAGES.filter((p) => !p.path.includes(':') && p.path !== '*').map((p) => p.path)).filter((_, i) => i % shards === shard - 1);

  const procs: ChildProcess[] = [];
  const profile = mkdtempSync(join(tmpdir(), 'wt-audit-'));
  const cleanup = () => { procs.forEach((p) => p.kill()); try { rmSync(profile, { recursive: true, force: true }); } catch { /* browser may still hold files */ } };
  process.on('exit', cleanup);

  procs.push(spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'], { stdio: 'ignore' }));
  await waitFor(`${BASE}/`);
  procs.push(spawn(browser, ['--headless=new', `--remote-debugging-port=${DEBUG_PORT}`, `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' }));
  const version = await (await waitFor(`http://127.0.0.1:${DEBUG_PORT}/json/version`)).json() as { webSocketDebuggerUrl: string };

  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  const cdp = new Cdp(ws);
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  await cdp.send('Page.enable', {}, sessionId);
  await cdp.send('Runtime.enable', {}, sessionId);
  // Reduced motion: scroll reveals and entrance animations show their final state immediately.
  await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }, sessionId);

  const problems: string[] = [];
  let checked = 0;
  const started = Date.now();
  for (const width of WIDTHS) {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 }, sessionId);
    for (const path of paths) {
      const loaded = cdp.once('Page.loadEventFired', sessionId);
      await cdp.send('Page.navigate', { url: BASE + path }, sessionId);
      await loaded;
      await sleep(450); // lazy route chunks and fonts
      const { result } = await cdp.send('Runtime.evaluate', { expression: PROBE, returnByValue: true }, sessionId);
      for (const p of (result.value as string[]) ?? []) problems.push(`${width}px ${path}: ${p}`);
      checked++;
    }
    console.log(`${width}px: ${paths.length} routes checked`);
  }
  ws.close();
  cleanup();

  console.log(`\nChecked ${checked} route/width combinations in ${Math.round((Date.now() - started) / 1000)}s.`);
  if (problems.length) {
    console.log(`\n${problems.length} problem(s):`);
    problems.forEach((p) => console.log(' - ' + p));
    process.exit(1);
  }
  console.log('No horizontal overflow or header overlaps found.');
  process.exit(0);
}

main().catch((e) => { console.error(e); process.exit(1); });
