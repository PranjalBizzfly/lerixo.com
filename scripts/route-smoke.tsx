// Route smoke test: renders every page in the registry (waiting for all lazy chunks)
// and fails on render errors, missing templates, or accidental 404s.
// Run with: npm run test:routes
import { prerenderToNodeStream } from 'react-dom/static';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App';
import { PAGES } from '../src/routes/registry';
import { MARKETING } from '../src/content/marketing';
import { DOCS } from '../src/content/docs';
import { FOOTER_COLUMNS, FOOTER_LEGAL } from '../src/content/footerSitemap';
import { ARCH_SECTIONS, ARCH_NEW_PAGES } from '../src/content/architecture';
import { ARCH_MARKETING } from '../src/content/arch';
import { faqFor, PAGES_WITH_OWN_FAQ } from '../src/content/faqs';
import { ARTICLES } from '../src/content/blog';
import { DEALS, DEALS_PATH, FOOTER_MAX, currentDeals, dealFaqs, dealPath, dealStatus } from '../src/content/deals';
import { sceneFor } from '../src/components/scene3d/sceneFor';
import { rmSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { PageDef } from '../src/routes/types';

/** Text that must appear once the page (not just a loading fallback) has rendered. */
const expectedText = (p: PageDef): string | null => {
  const props = (p.props ?? {}) as Record<string, string>;
  if (p.kind === 'marketing') return MARKETING[props.key]?.title ?? null;
  if (p.kind === 'doc') return DOCS[props.key]?.title ?? null;
  if (p.kind === 'home') return 'Before Users Do';
  if (p.kind === 'lerixo') return 'Before Your Users Do';
  if (p.kind === 'recognition') return 'Recognised For';
  if (p.kind === 'fairPrice') return 'Fair Price Guarantee';
  if (p.kind === 'redirect') return 'has moved';
  if (p.kind === 'module') return p.title.replace(/ module$/, '');
  if (p.layout === 'app' && (p.tabs === 'project' || p.tabs === 'projectSettings' || p.tabs === 'audit')) return p.title;
  if (['auth', 'error', 'blogPost', 'sharedReport', 'docsHome', 'pricing', 'modulesIndex', 'toolsIndex'].includes(p.kind)) return null;
  return p.title;
};

const SAMPLE_PARAMS: Record<string, string> = {
  projectId: 'proj-ullaa', auditId: 'aud-418', issueId: 'iss-101', pageId: 'pg-1', monitorId: 'mon-1',
  reportId: 'rep-1', memberId: 'mem-1', slug: 'hello-world', token: 'tok_example',
};
const toUrl = (path: string) => (path === '*' ? '/this-page-does-not-exist' : path.replace(/:(\w+)/g, (_, k) => SAMPLE_PARAMS[k] ?? 'x'));

async function render(url: string) {
  const errors: string[] = [];
  const origError = console.error;
  console.error = (...a: unknown[]) => { errors.push(a.map(String).join(' ')); };
  try {
    const { prelude } = await prerenderToNodeStream(<MemoryRouter initialEntries={[url]}><App /></MemoryRouter>, {
      onError: (e) => { errors.push(String((e as Error)?.stack ?? e)); },
    });
    let html = '';
    for await (const chunk of prelude) html += chunk;
    return { html, errors };
  } finally {
    console.error = origError;
  }
}

const strip = (html: string) => html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&#x27;|&quot;|&amp;/g, ' ').replace(/\s+/g, ' ');

/** 370 pages outside Deals & Offers, plus the hub and one page per offer. */
const EXPECTED_PAGES = 370 + 1 + DEALS.length;

async function main() {
  const paths = PAGES.map((p) => p.path);
  const dupes = paths.filter((p, i) => paths.indexOf(p) !== i);
  const failures: string[] = [];
  if (PAGES.length !== EXPECTED_PAGES) failures.push(`Expected ${EXPECTED_PAGES} pages, found ${PAGES.length}`);
  if (dupes.length) failures.push(`Duplicate paths: ${dupes.join(', ')}`);

  // 3D scenes: every page has its own entry and no two pages share a model + icon pair.
  const ownArtwork = (p: PageDef) => ['deal', 'lerixo', 'redirect'].includes(p.kind) || p.path === '/login';
  const pairs = new Map<string, string>();
  for (const path of [...PAGES.filter((p) => !ownArtwork(p)).map((p) => p.path), ...ARTICLES.map((a) => `/blog/${a.slug}`)]) {
    const s = sceneFor(path), pair = `${s.model}/${s.icon.displayName}`;
    if (!s.known) failures.push(`${path} has no 3D scene (src/components/scene3d/sceneFor.ts)`);
    if (pairs.has(pair)) failures.push(`${path} has the same 3D scene as ${pairs.get(pair)} (${pair})`);
    pairs.set(pair, path);
  }
  console.log(`3D scenes: ${pairs.size} pages checked`);

  // Footer: every sitemap and legal link must be an existing route, listed only once.
  const footerLinks = [...FOOTER_COLUMNS.flat().flatMap((g) => g.links), ...FOOTER_LEGAL];
  for (const l of footerLinks) if (!paths.includes(l.to)) failures.push(`Footer link "${l.label}" → ${l.to} has no route`);
  const footerDupes = footerLinks.map((l) => l.to).filter((t, i, a) => a.indexOf(t) !== i);
  if (footerDupes.length) failures.push(`Footer links repeated: ${footerDupes.join(', ')}`);
  console.log(`Footer: ${footerLinks.length} links checked`);

  // Architecture footer section (from the PDF): every link is a real route, and every new page has copy.
  const archLinks = ARCH_SECTIONS.flatMap((s) => s.groups.flatMap((g) => g.links));
  for (const l of archLinks) if (!paths.includes(l.to)) failures.push(`Architecture link "${l.label}" → ${l.to} has no route`);
  for (const [path] of ARCH_NEW_PAGES) if (!ARCH_MARKETING[path]) failures.push(`Architecture page ${path} has no copy`);
  console.log(`Architecture: ${archLinks.length} links, ${ARCH_NEW_PAGES.length} new pages checked`);

  // Deals & Offers: clean slugs, valid dates, correct status at the edges, and every internal link resolves.
  if (new Set(DEALS.map((d) => d.slug)).size !== DEALS.length) failures.push('Duplicate offer slug');
  if (paths.some((p) => p.startsWith('/deals'))) failures.push('Legacy /deals route still registered');
  for (const d of DEALS) {
    const [start, end] = [Date.parse(d.startsAt), Date.parse(d.endsAt)];
    if (!/^[a-z0-9]+(_[a-z0-9]+)*$/.test(d.slug)) failures.push(`Offer slug "${d.slug}" is not snake_case`);
    if (!(start < end)) failures.push(`Offer ${d.slug}: invalid dates`);
    const got = [start - 1, start, end - 1, end].map((t) => dealStatus(d, t)).join();
    if (got !== 'upcoming,live,live,ended') failures.push(`Offer ${d.slug}: status at its edges is ${got}`);
    for (const to of [dealPath(d), d.cta.to, ...d.deliverables.map((x) => x.to)]) if (!paths.includes(to)) failures.push(`Offer ${d.slug} links to ${to}, which has no route`);
    const n = dealFaqs(d).length;
    if (n < 4 || n > 6) failures.push(`Offer ${d.slug} has ${n} FAQs (expected 4–6)`);
  }
  const names = (at: string) => { const c = currentDeals(Date.parse(at)); return `${c.live.map((d) => d.slug)}|${c.upcoming.map((d) => d.slug)}`; };
  if (names('2026-12-24T12:00:00Z') !== 'christmas_offer|new_year_offer,valentines_day_offer,easter_offer') failures.push(`24 Dec 2026 offers: ${names('2026-12-24T12:00:00Z')}`);
  if (names('2026-12-31T00:00:00Z') !== 'new_year_offer|valentines_day_offer,easter_offer') failures.push(`31 Dec 2026 offers: ${names('2026-12-31T00:00:00Z')}`);
  {
    const { html } = await render(DEALS_PATH);
    const { live, upcoming } = currentDeals();
    const footer = html.slice(html.indexOf('data-footer-deals'));
    for (const d of [...live.slice(0, FOOTER_MAX.live), ...upcoming.slice(0, FOOTER_MAX.upcoming)]) if (!footer.includes(`href="${dealPath(d)}"`)) failures.push(`Footer does not link to ${d.slug}`);
    if (!footer.includes(`href="${DEALS_PATH}"`)) failures.push('Footer "See All Offers" link missing');
    if ((html.match(/data-deal-card/g) ?? []).length !== live.length + upcoming.length) failures.push('Hub does not show each current offer exactly once');
  }
  console.log(`Offers: ${DEALS.length} checked`);

  // Page FAQs: every public page with the marketing footer has 4–6 questions of its own (or its own FAQ section).
  const publicUrls = [...PAGES.filter((p) => (p.layout === 'marketing' || p.layout === 'docs') && !p.path.includes(':')).map((p) => p.path), ...ARTICLES.map((a) => `/blog/${a.slug}`)];
  let faqPages = 0;
  for (const url of publicUrls) {
    if (PAGES_WITH_OWN_FAQ.includes(url)) continue;
    const items = faqFor(url);
    if (!items) { failures.push(`No FAQ for ${url}`); continue; }
    if (items.length < 4 || items.length > 6) failures.push(`FAQ for ${url} has ${items.length} questions (expected 4–6)`);
    for (const it of items) if (!it.q.trim().endsWith('?') || it.a.trim().length < 20) failures.push(`FAQ for ${url}: malformed item "${it.q.slice(0, 50)}"`);
    faqPages++;
  }
  console.log(`FAQs: ${faqPages} pages checked`);

  const t0 = Date.now();
  let ok = 0;
  for (const page of PAGES) {
    const url = toUrl(page.path);
    try {
      const { html, errors } = await render(url);
      const text = strip(html);
      const problems: string[] = [];
      if (text.trim().length < 40) problems.push('empty render');
      const want = expectedText(page);
      const norm = (x: string) => x.toLowerCase().replace(/&[#\w]+;/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
      if (want && !norm(text).includes(norm(want))) problems.push(`missing expected text "${want}"`);
      if (!want && page.kind === 'auth' && !/<h1/.test(html)) problems.push('no heading');
      if (/This page hit an error|could not be loaded|No template for page kind/.test(text)) problems.push('error boundary shown');
      if (page.path !== '*' && /Page not found/.test(text) && page.kind !== 'error') problems.push('rendered 404');
      if (page.path === '*' && !/Page not found/.test(text)) problems.push('404 page missing');
      const realErrors = errors.filter((e) => !/useLayoutEffect does nothing on the server/.test(e));
      if (realErrors.length) problems.push(`console errors: ${realErrors[0].slice(0, 300)}`);
      if (problems.length) failures.push(`${url} [${page.kind}] → ${problems.join('; ')}`);
      else ok++;
    } catch (e) {
      failures.push(`${url} [${page.kind}] → threw ${(e as Error).message}`);
    }
  }
  console.log(`Rendered ${ok}/${PAGES.length} pages OK in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  const byLayout = PAGES.reduce<Record<string, number>>((a, p) => ({ ...a, [p.layout]: (a[p.layout] ?? 0) + 1 }), {});
  console.log('Pages by layout:', JSON.stringify(byLayout));
  if (failures.length) {
    console.error(`\n${failures.length} failure(s):\n` + failures.map((f) => ` - ${f}`).join('\n'));
    process.exitCode = 1;
  }
}

main()
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => { try { rmSync(dirname(fileURLToPath(import.meta.url)), { recursive: true, force: true }); } catch { /* ignore */ } });
