// Layout audit: finds card grids with orphan rows or large unused space on the right.
// Usage: NODE_PATH=<puppeteer-core dir> node scripts/grid-audit.cjs <routes.json> [widths] [filter]
const path = require('path');
const puppeteer = require('puppeteer-core');
const routes = require(path.resolve(process.argv[2]));
const WIDTHS = (process.argv[3] || '1366,820').split(',').map(Number);
const FILTER = process.argv[4] ? new RegExp(process.argv[4]) : null;
const BASE = process.env.E2E_BASE || 'http://127.0.0.1:4173';

(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
  const p = await b.newPage();
  // measure cards at rest: reduced motion shows everything immediately, without entrance offsets
  await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  const issues = [];
  for (const w of WIDTHS) {
    await p.setViewport({ width: w, height: 900 });
    for (const r of routes) {
      if (FILTER && !FILTER.test(r.path)) continue;
      try {
        await p.goto(BASE + r.path, { waitUntil: 'networkidle0' });
        const found = await p.evaluate(() => {
          const out = [];
          const desc = (el) => {
            const cls = (el.className && typeof el.className === 'string' ? el.className : '').split(' ').filter((c) => /grid|flex|cols|gap/.test(c)).slice(0, 6).join(' ');
            const h = el.closest('section')?.querySelector('h2,h3')?.textContent?.trim().slice(0, 40) || '';
            return `${el.tagName.toLowerCase()}.${cls} [${h}]`;
          };
          for (const el of document.querySelectorAll('main *, #main *')) {
            const cs = getComputedStyle(el);
            const isGrid = cs.display === 'grid' || cs.display === 'inline-grid';
            const isWrap = cs.display === 'flex' && cs.flexWrap === 'wrap';
            if (!isGrid && !isWrap) continue;
            const kids = [...el.children].filter((k) => { const r = k.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(k).position !== 'absolute'; });
            if (kids.length < 2) continue;
            const box = el.getBoundingClientRect();
            if (box.width < 500) continue;
            // only "card-like" children: reasonably big boxes
            const big = kids.filter((k) => { const r = k.getBoundingClientRect(); return r.width >= 160 && r.height >= 70; });
            if (big.length !== kids.length) continue;
            const rows = [];
            for (const k of kids) {
              const t = Math.round(k.getBoundingClientRect().top);
              const row = rows.find((x) => Math.abs(x.t - t) < 6);
              if (row) row.k.push(k); else rows.push({ t, k: [k] });
            }
            const usedRight = (ks) => Math.max(...ks.map((k) => k.getBoundingClientRect().right)) - box.left;
            const usedLeft = (ks) => Math.min(...ks.map((k) => k.getBoundingClientRect().left)) - box.left;
            if (rows.length === 1) {
              if (usedRight(rows[0].k) < box.width * 0.8) out.push(`single row uses ${Math.round(usedRight(rows[0].k) / box.width * 100)}% width: ${desc(el)}`);
              continue;
            }
            const first = rows[0].k.length;
            const last = rows[rows.length - 1].k;
            if (first > 1 && last.length < first) {
              const span = (usedRight(last) - usedLeft(last)) / box.width;
              const centered = Math.abs(usedLeft(last) - (box.width - usedRight(last))) < 12;
              if (span < 0.9 && !centered) out.push(`orphan row ${rows.map((x) => x.k.length).join('+')}: ${desc(el)}`);
            }
          }
          return out;
        });
        for (const f of found) issues.push(`${w} ${r.path} :: ${f}`);
      } catch (e) { issues.push(`${w} ${r.path} :: ERROR ${e.message.split('\n')[0]}`); }
    }
  }
  console.log(issues.length ? issues.join('\n') : 'no grid issues');
  console.log(`total: ${issues.length}`);
  await b.close();
})();
