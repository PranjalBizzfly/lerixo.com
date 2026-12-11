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

async function main() {
  const paths = PAGES.map((p) => p.path);
  const dupes = paths.filter((p, i) => paths.indexOf(p) !== i);
  const failures: string[] = [];
  if (PAGES.length !== 387) failures.push(`Expected 387 pages, found ${PAGES.length}`);
  if (dupes.length) failures.push(`Duplicate paths: ${dupes.join(', ')}`);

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
