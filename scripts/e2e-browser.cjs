// Real-browser checks against `vite preview` (production build).
// Not part of the default toolchain (puppeteer-core is not a project dependency).
// Usage: NODE_PATH=<dir containing puppeteer-core> node scripts/e2e-browser.cjs <routes.json> [chrome path]
//   routes.json: [{ path, kind }] — every registry path with params filled in.
const path = require('path');
const puppeteer = require('puppeteer-core');
const routes = require(path.resolve(process.argv[2]));
const BASE = process.env.E2E_BASE || 'http://127.0.0.1:4173';
const CHROME = process.argv[3] || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const results = [];
const pass = (name) => results.push({ name, ok: true });
const fail = (name, why) => results.push({ name, ok: false, why });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const assert = (c, msg) => { if (!c) throw new Error(msg); };
async function check(name, fn) { try { await fn(); pass(name); } catch (e) { fail(name, String(e.message).split('\n')[0]); } }

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 900 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error' && !/favicon|fonts\.g/.test(m.text())) errors.push(`console: ${m.text()}`); });
  page.on('requestfailed', (r) => { if (!/fonts\.g/.test(r.url())) errors.push(`requestfailed: ${r.url()}`); });

  const visible = (sel) => page.$eval(sel, (el) => !!(el.offsetWidth || el.offsetHeight)).catch(() => false);
  const text = () => page.evaluate(() => document.body.innerText);
  const waitText = (t, timeout = 5000) => page.waitForFunction((x) => document.body.innerText.includes(x), { timeout }, t);
  const go = async (p) => { await page.goto(BASE + p, { waitUntil: 'networkidle0' }); };
  const btn = async (label, scope = '') => { const [b] = await page.$$(`xpath/.${scope}//button[contains(., "${label}")]`); assert(b, `button "${label}" not found`); return b; };

  // ---------------------------------------------------------- 1. every route
  const t0 = Date.now();
  let routeOk = 0;
  for (const r of routes) {
    errors.length = 0;
    try {
      await go(r.path);
      await page.waitForFunction(() => !document.querySelector('[aria-label="Loading page"],[aria-label="Loading"]'), { timeout: 8000 });
      const body = await text();
      const problems = [];
      if (!(await page.$('h1'))) problems.push('no <h1>');
      if (/This page hit an error|This page could not be loaded/.test(body)) problems.push('error boundary');
      if (r.kind !== 'error' && /Page not found/.test(body)) problems.push('404');
      if (errors.length) problems.push(errors[0]);
      if (problems.length) fail(`route ${r.path}`, problems.join('; ')); else routeOk++;
    } catch (e) { fail(`route ${r.path}`, String(e.message).split('\n')[0]); }
  }
  console.log(`Routes OK in browser: ${routeOk}/${routes.length} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);

  // ---------------------------------------------------------- 2. interactions (desktop)
  await check('theme toggle switches data-theme and persists', async () => {
    await go('/features');
    const before = await page.evaluate(() => document.documentElement.dataset.theme);
    await page.click('button[aria-label^="Switch to"]');
    const after = await page.evaluate(() => document.documentElement.dataset.theme);
    assert(before !== after, `theme unchanged (${before})`);
    await page.reload({ waitUntil: 'networkidle0' });
    assert((await page.evaluate(() => document.documentElement.dataset.theme)) === after, 'theme not persisted');
    await page.click('button[aria-label^="Switch to"]');
  });

  await check('marketing dropdown menu opens and navigates', async () => {
    await go('/features');
    (await btn('Platform', '//nav[@aria-label="Main"]')).click();
    await page.waitForSelector('#menu-platform a[href="/solutions/agencies"]', { visible: true });
    await page.click('#menu-platform a[href="/solutions/agencies"]');
    await page.waitForFunction(() => location.pathname === '/solutions/agencies');
  });

  await check('command palette (Ctrl+K) finds and opens a page', async () => {
    await go('/app');
    await page.keyboard.down('Control'); await page.keyboard.press('KeyK'); await page.keyboard.up('Control');
    await page.waitForSelector('[role="dialog"] input', { visible: true });
    await page.keyboard.type('api keys');
    await sleep(100);
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => location.pathname === '/app/settings/api-keys', { timeout: 4000 });
  });

  await check('list page shows integration-pending state (no fake data)', async () => {
    await page.evaluate(() => localStorage.removeItem('wt-sample-preview'));
    await go('/app/projects');
    await waitText('Backend not connected');
    await waitText('projects.list');
    assert((await page.$$('tbody tr')).length === 0, 'table rendered without data');
  });

  await check('sample preview: labelled data, search filter, row navigation', async () => {
    await go('/app/projects');
    await (await btn('Preview with sample data')).click();
    await page.waitForSelector('tbody tr', { timeout: 5000 });
    assert((await text()).includes('SAMPLE DATA') || (await text()).includes('Sample data'), 'sample badge missing');
    const n1 = (await page.$$('tbody tr')).length;
    await page.type('input[aria-label="Search Projects"]', '1XL');
    await sleep(150);
    const n2 = (await page.$$('tbody tr')).length;
    assert(n1 === 3 && n2 === 1, `filter: ${n1} -> ${n2}`);
    await page.click('tbody tr');
    await page.waitForFunction(() => location.pathname === '/app/projects/proj-1xl');
  });

  await check('project tabs navigate between sub-pages', async () => {
    await page.waitForSelector('nav[aria-label="Sections"] a[href="/app/projects/proj-1xl/issues"]');
    await page.click('nav[aria-label="Sections"] a[href="/app/projects/proj-1xl/issues"]');
    await page.waitForFunction(() => location.pathname.endsWith('/issues'));
    await page.waitForSelector('tbody tr');
  });

  await check('table severity filter + sort', async () => {
    await go('/app/issues');
    await page.waitForSelector('tbody tr');
    await page.select('select[aria-label="Severities"]', 'critical');
    await sleep(100);
    const n = (await page.$$('tbody tr')).length;
    assert(n === 1, `critical rows = ${n}`);
    await page.select('select[aria-label="Severities"]', '');
    const [sortBtn] = await page.$$('xpath/.//th//button[contains(., "Issue")]');
    await sortBtn.click();
    assert((await page.$$('tbody tr')).length > 1, 'sort broke table');
  });

  await check('issue triage: status change is not faked', async () => {
    await go('/app/issues/iss-101');
    await page.waitForSelector('#iss-status');
    await page.select('#iss-status', 'Resolved');
    await (await btn('Update status')).click();
    await waitText('Nothing was saved');
    assert(!/Status changed to/.test(await text()), 'fake success shown');
  });

  await check('form validation + honest submit (monitors/new)', async () => {
    await go('/app/monitors/new');
    await (await btn('Create monitor')).click();
    await waitText('Domain or URL is required');
    await page.type('input[name="domain"]', 'not a url');
    await (await btn('Create monitor')).click();
    await waitText('Enter a valid URL');
    await page.click('input[name="domain"]', { clickCount: 3 });
    await page.keyboard.press('Backspace');
    await page.type('input[name="domain"]', 'https://example.com');
    await (await btn('Create monitor')).click();
    await waitText('Not sent — backend integration pending');
    assert(!(await text()).includes('Monitor created'), 'fake success');
  });

  await check('create dialog: focus moves in, stays trapped, Escape closes', async () => {
    await go('/app/settings/api-keys');
    await (await btn('Create API key')).click();
    await page.waitForSelector('[role="dialog"]', { visible: true });
    await sleep(80);
    assert(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]')), 'focus not moved into dialog');
    for (let i = 0; i < 8; i++) await page.keyboard.press('Tab');
    assert(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]')), 'focus escaped dialog');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('[role="dialog"]'), { timeout: 3000 });
  });

  await check('module switches toggle; save is honest', async () => {
    await go('/app/modules');
    await page.waitForSelector('button[role="switch"]');
    const sw = (await page.$$('button[role="switch"]'))[0];
    const before = await sw.evaluate((b) => b.getAttribute('aria-checked'));
    await sw.click();
    assert(before !== (await sw.evaluate((b) => b.getAttribute('aria-checked'))), 'switch did not toggle');
    await (await btn('Save changes')).click();
    await waitText('Nothing was saved');
  });

  await check('run audit shows the known POST /api/v1/audits contract', async () => {
    await go('/app/audits/new');
    await page.waitForSelector('#na-project');
    assert((await text()).includes('POST /api/v1/audits'), 'request preview missing');
    await (await btn('Start audit')).click();
    await waitText('VITE_API_BASE_URL is not set');
  });

  await check('public tool: URL validation + honest result', async () => {
    await page.evaluate(() => localStorage.removeItem('wt-sample-preview'));
    await go('/tools/ssl-tls');
    await (await btn('Run SSL / TLS')).click();
    await waitText('Enter a valid website address');
    await page.type('#tool-url-ssl-tls', 'example.com');
    await (await btn('Run SSL / TLS')).click();
    await waitText('tools.run');
    assert(!/Grade:|HTTP 200 OK/.test(await text()), 'fabricated result shown');
  });

  await check('home hero quick check routes to the tool with the URL', async () => {
    await go('/');
    await page.type('input[placeholder^="Paste URL"]', 'https://example.com');
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => location.pathname === '/tools/quick-check' && location.search.includes('example.com'));
    await page.waitForSelector('#tool-url-quick-check');
    const v = await page.$eval('#tool-url-quick-check', (i) => i.value);
    assert(v === 'https://example.com', `prefill = ${v}`);
  });

  await check('home "Sign in" goes to /login', async () => {
    await go('/');
    await page.click('header a[href="/login"]');
    await page.waitForFunction(() => location.pathname === '/login');
  });

  await check('home header: shield logo + Platform mega menu (all 20 modules, inside viewport) + Tools menu', async () => {
    await go('/');
    assert(await page.$('header .wt-logo-badge svg'), 'shield logo missing');
    (await btn('Platform', '//nav[@aria-label="Main"]')).click();
    await page.waitForSelector('#menu-platform a[href="/modules/performance"]', { visible: true });
    const n = await page.$$eval('#menu-platform a[href^="/modules/"]', (a) => a.length);
    assert(n === 20, `expected 20 module links, got ${n}`);
    const box = await page.$eval('#menu-platform > div', (el) => { const r = el.getBoundingClientRect(); return [r.left, r.right, innerWidth]; });
    assert(box[0] >= 0 && box[1] <= box[2], 'mega menu overflows viewport: ' + box.join(','));
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('#menu-platform'));
    (await btn('Tools', '//nav[@aria-label="Main"]')).click();
    await page.waitForSelector('#menu-tools a[href="/tools/quick-check"]', { visible: true });
    await page.click('#menu-tools a[href="/tools/quick-check"]');
    await page.waitForFunction(() => location.pathname === '/tools/quick-check');
  });

  await check('login validation + no navigation without backend', async () => {
    await go('/login');
    const [submit] = await page.$$('xpath/.//button[@type="submit"][contains(., "Sign in")]');
    await submit.click();
    await waitText('Enter your work email.');
    await page.type('input[type="email"]', 'person@example.com');
    await page.type('input[autocomplete="current-password"]', 'correct horse battery');
    await submit.click();
    await waitText('authentication service is not connected');
    const p = await page.evaluate(() => location.pathname);
    assert(p === '/login', `navigated to ${p} without a backend`);
  });

  await check('signup password meter reacts', async () => {
    await go('/signup');
    await page.type('input[autocomplete="new-password"]', 'Abcdefgh1234!');
    await waitText('Very strong');
  });

  await check('onboarding: progress + skip navigation', async () => {
    await go('/onboarding/modules');
    assert((await text()).includes('STEP 3 OF 6'), 'step indicator missing');
    const [skip] = await page.$$('xpath/.//a[contains(., "Skip this step")]');
    await skip.click();
    await page.waitForFunction(() => location.pathname === '/onboarding/team');
  });

  await check('docs sidebar filter + prev/next', async () => {
    await go('/docs/getting-started/quickstart');
    await page.type('input[aria-label="Filter documentation"]', 'webhook');
    await sleep(100);
    const links = await page.$$eval('aside nav[aria-label="Documentation"] a', (as) => as.map((a) => a.textContent));
    assert(links.length >= 1 && links.every((l) => /webhook/i.test(l)), `filter: ${links.join(',')}`);
    const [next] = await page.$$('xpath/.//nav[@aria-label="Previous and next"]//a[contains(., "Next")]');
    await next.click();
    await page.waitForFunction(() => location.pathname === '/docs/getting-started/first-audit');
  });

  await check('module category tabs filter (public)', async () => {
    await go('/modules');
    const all = (await page.$$('main [data-module-card]')).length;
    const [tab] = await page.$$('xpath/.//button[@role="tab"][contains(., "Integrations & AI")]');
    await tab.click();
    const some = (await page.$$('main [data-module-card]')).length;
    assert(all === 20 && some > 0 && some < 20, `${all} -> ${some}`);
  });

  await check('contact form validates and does not fake success', async () => {
    await go('/contact');
    await waitText('Frontend prototype');
    await (await btn('Send message')).click();
    await waitText('Full name is required.');
    await waitText('Choose an inquiry category.');
    await page.type('#contact-name', 'Alex Morgan');
    await page.type('#contact-email', 'alex@example.com');
    await page.type('#contact-subject', 'Question');
    const [chip] = await page.$$('xpath/.//label[contains(., "Product question")]');
    await chip.click();
    await page.type('#contact-message', 'Hello there');
    await (await btn('Send message')).click();
    await waitText('Not sent');
    assert(!(await text()).includes('Message sent'), 'fake success shown');
  });

  await check('header: order ends Pricing, Contact and Contact is marked active', async () => {
    await go('/contact');
    const order = await page.$$eval('header nav[aria-label="Main"] > *', (els) => els.map((e) => (e.querySelector('button') || e).textContent.trim()));
    const want = ['Home', 'Platform', 'Tools', 'How It Works', 'Resources', 'Pricing', 'Company', 'Contact'];
    assert(order.length === want.length && want.every((w, i) => order[i].startsWith(w)), 'order: ' + order.join(','));
    const right = await page.$$eval('header a[href="/login"], header a[href="/signup"]', (a) => a.map((x) => x.textContent.trim()));
    assert(right.includes('Sign In') && right.some((t) => t.startsWith('Get Started')), 'cta: ' + right.join(','));
    const cur = await page.$eval('header nav[aria-label="Main"] a[href="/contact"]', (x) => x.getAttribute('aria-current'));
    assert(cur === 'page', 'aria-current=' + cur);
  });

  await check('blog: search, category filter, load more and empty state', async () => {
    await go('/blog');
    const cards = () => page.$$eval('main article a[href^="/blog/"]', (as) => new Set(as.map((x) => x.getAttribute('href'))).size);
    const before = await cards();
    const [more] = await page.$$('xpath/.//button[contains(., "Load more")]');
    if (more) {
      await more.click();
      await page.waitForFunction((n) => new Set([...document.querySelectorAll('main article a[href^="/blog/"]')].map((x) => x.getAttribute('href'))).size > n, { timeout: 3000 }, before);
    }
    await page.type('input[aria-label="Search articles"]', 'zzzznotfound');
    await page.waitForFunction(() => location.search.includes('q=zzzz'));
    await waitText('No articles match');
    await page.click('button[aria-label="Clear search"]');
    const [cat] = await page.$$('xpath/.//div[@aria-label="Filter by category"]/button[2]');
    await cat.click();
    await page.waitForFunction(() => location.search.includes('category='));
    assert((await cards()) > 0, 'category shows no articles');
  });

  await check('blog article: TOC, progress bar, share and related', async () => {
    await go('/blog/how-to-test-a-website-before-launching');
    assert(await page.$('[role="progressbar"][aria-label="Reading progress"]'), 'no progress bar');
    const toc = await page.$$('nav[aria-label="Table of contents"] a');
    assert(toc.length >= 2, 'toc ' + toc.length);
    await toc[toc.length - 1].click();
    await page.waitForFunction(() => window.scrollY > 400, { timeout: 4000 });
    assert(await page.$('a[href*="linkedin.com/sharing"]'), 'no share link');
    await waitText('Related articles');
  });

  await check('changelog: filters, search, expandable entries, upcoming kept separate', async () => {
    await go('/changelog');
    await waitText('Discover the latest improvements, features, and fixes in Lerixo.');
    await waitText('Sample release notes');
    const rel = 'ol[aria-label="Releases, newest first"] > li';
    const all = (await page.$$(rel)).length;
    const [fixes] = await page.$$('xpath/.//div[@aria-label="Filter updates"]/button[contains(., "Bug fixes")]');
    await fixes.click();
    await sleep(200);
    const some = (await page.$$(rel)).length;
    assert(all > 0 && some <= all, all + ' -> ' + some);
    const [allBtn] = await page.$$('xpath/.//div[@aria-label="Filter updates"]/button[1]');
    await allBtn.click();
    await page.type('input[aria-label="Search updates"]', 'zzzznotfound');
    await waitText('No updates match');
    await (await btn('Reset filters')).click();
    await page.waitForSelector('ol[aria-label="Releases, newest first"] button[aria-expanded="false"]');
    await page.click('ol[aria-label="Releases, newest first"] button[aria-expanded="false"]');
    await page.waitForSelector('ol[aria-label="Releases, newest first"] button[aria-expanded="true"]');
    await waitText('No upcoming updates have been announced');
  });

  await check('tools: search filters cards, empty state, connection view', async () => {
    await go('/tools');
    const count = () => page.$$eval('[data-tool-card]', (l) => l.length);
    const n0 = await count();
    assert(n0 === 8, 'tools ' + n0);
    await page.type('#tools-search', 'header');
    await page.waitForFunction(() => document.querySelectorAll('[data-tool-card]').length < 8);
    await page.type('#tools-search', 'zzzz');
    await waitText('No tool matches');
    const opts = await page.$$('[data-tech-option]');
    assert(opts.length > 2, 'no connection options');
    await opts[2].click();
    await page.waitForFunction(() => document.querySelectorAll('[data-linked]').length > 0);
  });

  await check('pricing: selecting a plan highlights its comparison column', async () => {
    await go('/pricing');
    const [b] = await page.$$('xpath/.//*[@data-plan-card="Enterprise"]//button[@aria-pressed]');
    await b.click();
    await page.waitForFunction(() => location.search.includes('plan=Enterprise') && !!document.querySelector('th[data-plan-col="Enterprise"][data-selected]'));
  });

  await check('home: count-up statistics reach their real values', async () => {
    await go('/');
    const sec = await page.$('section[aria-label="Lerixo in numbers"]');
    await sec.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await page.waitForFunction(() => /20\s*Audit modules/.test(document.querySelector('section[aria-label="Lerixo in numbers"]').innerText), { timeout: 4000 });
  });

  await check('features demo: severity filter is interactive', async () => {
    await go('/features');
    const pressed = await page.$$('main button[aria-pressed]');
    assert(pressed.length > 1, 'no demo filter');
    await pressed[1].click();
    assert(await pressed[1].evaluate((x) => x.getAttribute('aria-pressed') === 'true'), 'not pressed');
  });

  await check('solutions: module row expands', async () => {
    await go('/solutions/agencies');
    await page.click('main button[aria-expanded="false"]');
    await page.waitForSelector('main button[aria-expanded="true"]');
  });

  await check('x-ray: hero autoplays, labels itself as an illustration, pauses off screen, stages are selectable', async () => {
    await go('/');
    const hero = '[data-xray-variant="hero"]';
    await waitText('not a real scan');
    const first = await page.$eval(`${hero} [aria-pressed="true"]`, (x) => x.getAttribute('aria-label'));
    await page.waitForFunction((h, f) => document.querySelector(`${h} [aria-pressed="true"]`).getAttribute('aria-label') !== f, { timeout: 6000 }, hero, first);
    await page.evaluate(() => window.scrollTo({ top: 4000, behavior: 'instant' }));
    await page.waitForFunction((h) => document.querySelector(h).dataset.running === 'false', { timeout: 3000 }, hero);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.click(`${hero} button[aria-label="Findings"]`);
    await page.waitForFunction((h) => document.querySelector(h).dataset.static === 'true' && /Illustrative/i.test(document.querySelector(h).innerText), { timeout: 3000 }, hero);
  });

  await check('x-ray: showcase on /features and /how-it-works, compact preview on analyzer pages', async () => {
    for (const p of ['/features', '/how-it-works']) { await go(p); assert(await page.$('[data-xray-variant="showcase"]'), 'no showcase on ' + p); }
    await page.click('[data-xray-variant="showcase"] ol button:nth-child(1)');
    for (const p of ['/tools/link-checker', '/modules/security']) { await go(p); assert(await page.$('[data-xray-variant="compact"]'), 'no compact on ' + p); }
    await go('/modules/grammar');
    assert(!(await page.$('[data-xray-variant="compact"]')), 'compact shown on a module it does not illustrate');
  });

  await check('cards: hover intensity differs by card type (pricing strong, severity soft, steps slide)', async () => {
    const lift = async (sel) => {
      const el = await page.$(sel);
      await el.evaluate((x) => x.scrollIntoView({ block: 'center', behavior: 'instant' }));
      // let the entrance animation finish first (its transition would otherwise blend with the hover)
      await page.waitForFunction((x) => !x.hasAttribute('data-reveal') || x.dataset.revealed === 'done', { timeout: 8000 }, el);
      await el.hover();
      await sleep(450);
      return el.evaluate((x) => { const m = new DOMMatrix(getComputedStyle(x).transform); return [Math.round(m.m41), Math.round(m.m42)]; });
    };
    await go('/pricing');
    const strong = await lift('[data-plan-card="Pro"]');
    await go('/');
    const soft = await lift('.wt-card-soft');
    await go('/how-it-works');
    const step = await lift('.wt-card-step');
    assert(strong[1] <= -5 && soft[1] === -2 && step[0] === 3 && step[1] === 0, `strong ${strong} soft ${soft} step ${step}`);
  });

  await check('docs article has a scrollspy table of contents', async () => {
    await go('/docs/getting-started/introduction');
    const links = await page.$$('aside nav[aria-label="On this page"] a');
    assert(links.length >= 2, 'toc ' + links.length);
    await links[links.length - 1].click();
    await page.waitForFunction(() => !!document.querySelector('aside nav a[aria-current="location"]') && window.scrollY > 300, { timeout: 4000 });
  });

  await check('pricing: recommender uses real limits and admits when nothing fits', async () => {
    await go('/pricing');
    const input = await page.$('form[aria-label="Plan recommender"] input[type="number"]');
    const setNum = async (n) => { await input.focus(); await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control'); await page.keyboard.press('Backspace'); await input.type(n); };
    await setNum('150');
    await waitText('No published plan fits');
    await setNum('1');
    const [monthly] = await page.$$('xpath/.//label[contains(., "About once a month")]');
    await monthly.click();
    await page.waitForFunction(() => /Recommended plan\s*Free/i.test(document.body.innerText));
    await setNum('30');
    await page.waitForFunction(() => /Recommended plan\s*Enterprise/i.test(document.body.innerText));
  });

  await check('pricing: #compare link scrolls to the comparison table', async () => {
    await go('/pricing#compare');
    await page.waitForFunction(() => window.scrollY > 300, { timeout: 4000 });
    assert(await page.$('table caption'), 'comparison table missing');
  });

  await check('modules: coverage area expands with honest status', async () => {
    await go('/modules');
    (await btn('Browser compatibility')).click();
    await waitText('headless Chromium only');
    await waitText('Not offered');
  });

  await check('modules: card "How it works" expands steps', async () => {
    await go('/modules');
    (await btn('How it works')).click();
    await page.waitForSelector('article ol li', { visible: true });
  });

  await check('how it works: clicking a workflow step activates it', async () => {
    await go('/how-it-works');
    (await btn('Review detected issues')).click();
    await page.waitForFunction(() => (document.querySelector('[aria-current="step"]')?.textContent || '').includes('Review detected issues'));
    await waitText('Findings by severity');
  });

  await check('module page shows all seven explainer sections', async () => {
    await go('/modules/security');
    for (const id of ['what', 'how', 'features', 'tech', 'benefits', 'use-case', 'output']) assert(await page.$('#m-' + id), 'section ' + id + ' missing');
    await page.waitForFunction(() => document.body.innerText.toLowerCase().includes('illustration — not a real result'));
  });

  await check('unknown URL shows 404', async () => { await go('/definitely/not/here'); await waitText('Page not found'); });

  // ---------------------------------------------------------- 2b. scroll reveal
  // Scroll the whole page, then list any [data-reveal] element that is rendered, on-screen
  // horizontally (not clipped inside a sideways track) and still unrevealed.
  const hiddenAfterScroll = async () => {
    await page.evaluate(async () => {
      for (let y = 0; y <= document.documentElement.scrollHeight; y += Math.round(innerHeight * 0.6)) {
        window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 90));
      }
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
    });
    await sleep(1300);
    return page.evaluate(() => Array.from(document.querySelectorAll('[data-reveal]')).filter((el) => {
      if (el.getAttribute('data-revealed')) return false;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height || getComputedStyle(el).display === 'none') return false;
      const clip = el.closest('[class*="overflow-x"],[class*="snap-x"]');
      if (clip) { const c = clip.getBoundingClientRect(); if (r.left >= c.right - 1 || r.right <= c.left + 1) return false; }
      return r.left < innerWidth && r.right > 0;
    }).map((el) => el.tagName + ':' + (el.textContent || '').trim().slice(0, 40)));
  };
  const REVEAL_PAGES = ['/', '/modules', '/modules/seo', '/tools', '/pricing', '/features', '/how-it-works', '/about', '/contact', '/solutions/agencies', '/docs', '/blog', '/changelog'];

  await check('scroll reveal: system active and hero words animate in', async () => {
    await go('/');
    assert(await page.evaluate(() => document.documentElement.classList.contains('wt-reveal')), 'html.wt-reveal missing');
    await page.waitForFunction(() => document.querySelector('h1[data-reveal="words"]')?.getAttribute('data-revealed'), { timeout: 3000 });
    const n = await page.$$eval('h1[data-reveal="words"] .wt-word', (w) => w.length);
    assert(n >= 6, 'hero words not split (' + n + ')');
  });

  for (const [w, h] of [[1366, 900], [820, 1180], [390, 844]]) {
    await check(`scroll reveal: nothing left hidden after scrolling (${w}px, ${REVEAL_PAGES.length} pages)`, async () => {
      await page.setViewport({ width: w, height: h });
      const bad = [];
      for (const p of REVEAL_PAGES) { await go(p); const left = await hiddenAfterScroll(); if (left.length) bad.push(p + ' → ' + left.slice(0, 3).join(' | ')); }
      await page.setViewport({ width: 1366, height: 900 });
      assert(!bad.length, bad.join(' ;; '));
    });
  }

  await check('scroll reveal: content from client-side navigation is revealed', async () => {
    await go('/features');
    await page.click('header button[data-nav-key="Pricing"]');
    await page.waitForSelector('#menu-pricing a[href="/pricing"]', { visible: true });
    await page.click('#menu-pricing a[href="/pricing"]');
    await page.waitForFunction(() => location.pathname === '/pricing');
    await page.waitForSelector('[data-reveal-stagger] > [data-reveal]');
    const left = await hiddenAfterScroll();
    assert(!left.length, left.join(' | '));
  });

  await check('scroll reveal: stagger delays grow with card index and are capped', async () => {
    await go('/modules');
    // delays sit on the grid cells (direct children of the stagger container) that wrap each card
    const delays = await page.$$eval('[data-reveal-stagger] > * > [data-module-card]', (c) => c.map((el) => Number(el.parentElement.getAttribute('data-delay'))));
    assert(delays[0] === 0 && delays[1] === 90 && delays[2] === 180, 'unexpected stagger ' + delays.slice(0, 3));
    assert(Math.max(...delays) <= 720, 'stagger not capped: ' + Math.max(...delays));
  });

  await check('scroll reveal: reduced motion shows everything immediately', async () => {
    const ctx = await (browser.createBrowserContext || browser.createIncognitoBrowserContext).call(browser);
    const p2 = await ctx.newPage();
    await p2.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await p2.goto(BASE + '/pricing', { waitUntil: 'networkidle0' });
    const st = await p2.evaluate(() => ({ cls: document.documentElement.classList.contains('wt-reveal'), op: Math.min(...Array.from(document.querySelectorAll('[data-reveal]')).map((e) => Number(getComputedStyle(e).opacity))) }));
    await ctx.close();
    assert(!st.cls && st.op === 1, JSON.stringify(st));
  });

  // ---------------------------------------------------------- 3. mobile
  await page.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });
  const overflow = [];
  const MOBILE = ['/', '/features', '/pricing', '/modules', '/tools/quick-check', '/docs/api/audits', '/login', '/onboarding/website', '/app', '/app/projects', '/app/issues/iss-101', '/app/projects/proj-ullaa/settings/brand', '/app/billing/plans', '/app/audits/new', '/no-such-page'];
  for (const p of MOBILE) {
    await go(p);
    await sleep(300);
    const w = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    if (w.sw > w.iw + 1) overflow.push(`${p} (${w.sw}px)`);
  }
  if (overflow.length) fail('no horizontal overflow at 375px', overflow.join(', ')); else pass(`no horizontal overflow at 375px (${MOBILE.length} pages)`);

  await check('mobile app drawer opens and navigates', async () => {
    await go('/app');
    await page.click('button[aria-label="Open navigation"]');
    await page.waitForSelector('[role="dialog"] nav[aria-label="App"]', { visible: true });
    await sleep(500); // let the slide-in animation settle before clicking
    const [link] = await page.$$('xpath/.//*[@role="dialog"]//a[contains(., "Monitors")]');
    await link.click();
    await page.waitForFunction(() => location.pathname === '/app/monitors');
    await page.waitForFunction(() => !document.querySelector('[role="dialog"]'));
  });

  await check('mobile tables render as cards', async () => {
    await page.evaluate(() => localStorage.setItem('wt-sample-preview', '1'));
    await go('/app/issues');
    await page.waitForSelector('ul.md\\:hidden li');
    assert(!(await visible('table')), 'desktop table visible on mobile');
    await page.evaluate(() => localStorage.removeItem('wt-sample-preview'));
  });

  await check('mobile marketing menu drawer', async () => {
    await go('/features');
    await page.click('button[aria-label="Open menu"]');
    await page.waitForSelector('[role="dialog"] a[href="/modules/seo"]', { visible: true });
    await sleep(500); // let the slide-in animation settle before clicking
    const [res] = await page.$$('xpath/.//*[@role="dialog"]//summary[contains(., "Resources")]');
    await res.click();
    await page.waitForSelector('[role="dialog"] a[href="/docs"]', { visible: true });
    await page.click('[role="dialog"] a[href="/docs"]');
    await page.waitForFunction(() => location.pathname === '/docs');
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  const interactions = results.filter((r) => !r.name.startsWith('route '));
  console.log(`Interaction checks: ${interactions.filter((r) => r.ok).length}/${interactions.length} passed`);
  for (const f of failed) console.log(` FAIL ${f.name} → ${f.why}`);
  process.exitCode = failed.length ? 1 : 0;
})();
