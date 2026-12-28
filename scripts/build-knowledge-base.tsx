// Writes public/knowledge-base.md: the text of every public page. The Ask Me chatbot answers from this file only
// (plus the small talk and business answers in src/content/askMe.ts).
// Run after changing website content: npm run kb
import { prerenderToNodeStream } from 'react-dom/static';
import { MemoryRouter } from 'react-router-dom';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import App from '../src/App';
import { PAGES } from '../src/routes/registry';
import { faqFor } from '../src/content/faqs';
import { HOME_FAQS } from '../src/content/faqs/home';
import { DEALS_PATH } from '../src/content/deals';

const OUT = 'public/knowledge-base.md';

/** Left out: offers (they expire, so the chatbot reads deals.ts live), sample release notes, unpublished sample articles
 *  and the /lerixo page (interactive demos with sample data; its features are covered by the other pages). */
const EXCLUDED = [DEALS_PATH, '/changelog', '/blog', '/lerixo'];
const excluded = (path: string) => EXCLUDED.some((e) => path === e || path.startsWith(`${e}/`));

const pages = PAGES.filter((p) => ['home', 'marketing', 'docs'].includes(p.layout) && !p.path.includes(':') && !excluded(p.path)).map((p) => p.path);

/** Large sections are kept in place (progressiveChunkSize), instead of being sent after the page. */
async function render(url: string) {
  const { prelude } = await prerenderToNodeStream(<MemoryRouter initialEntries={[url]}><App /></MemoryRouter>, { progressiveChunkSize: Infinity });
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ' };
const decode = (s: string) => s.replace(/&(#x?[\da-f]+|\w+);/gi, (m, e: string) =>
  e[0] === '#' ? String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : ENTITIES[e] ?? m);

const VOID = new Set(['area', 'br', 'col', 'hr', 'img', 'input', 'link', 'meta', 'source', 'wbr']);
const SKIP = new Set(['script', 'style', 'template', 'svg', 'canvas', 'nav', 'footer', 'form', 'button', 'select', 'aside', 'pre']);
const INLINE = new Set(['a', 'b', 'strong', 'em', 'i', 'code', 'small', 'sup', 'sub', 'mark', 'abbr', 'time', 'kbd']);
/** Illustrations show sample data, which must never be repeated as fact. */
const skipped = (tag: string, attrs: string) => SKIP.has(tag) || (tag === 'header' && attrs.includes('sticky')) || /aria-hidden="true"|role="(img|tablist|search)"|data-kb-skip|aria-labelledby="page-faq-title"|aria-label="Breadcrumb"/.test(attrs);

/** The readable text of a page. React always writes balanced tags, so a simple stack is enough. */
function toMarkdown(html: string): { title: string; body: string } {
  const main = html.indexOf('<main') >= 0 ? html.slice(html.indexOf('<main'), html.lastIndexOf('</main>') + 7) : html;
  let out = '', title = '', heading = '', label = '', inQuestion = false, depth = 0;
  for (const [, comment, close, name, attrs, text] of main.matchAll(/(<!--[\s\S]*?-->|<!doctype[^>]*>)|<(\/?)([a-z][\w-]*)([^>]*)>|([^<]+)/gi)) {
    if (comment) continue;
    if (text !== undefined) { if (!depth) { if (heading) heading += decode(text); else out += decode(text); } continue; }
    const tag = name.toLowerCase();
    if (depth) { if (!VOID.has(tag) && !attrs.endsWith('/')) depth += close ? -1 : 1; continue; }
    // Accordion questions are buttons: keep them as headings.
    const question = tag === 'button' && (close ? inQuestion : attrs.includes('aria-expanded'));
    if (question) inQuestion = !close;
    if (question && !close && heading) continue;
    if (question && close && !heading) continue;
    if (!close && !question && !VOID.has(tag) && skipped(tag, attrs)) { depth = 1; continue; }
    if (question || /^(h[1-6]|dt)$/.test(tag)) {
      if (!close) { heading = '\u0001'; label = decode(/aria-label="([^"]*)"/.exec(attrs)?.[1] ?? ''); continue; }
      const h = (label || heading.slice(1)).replace(/\s+/g, ' ').trim();
      heading = '';
      if (tag === 'h1' && !title) title = h; else if (tag === 'dt' && !h.endsWith('?')) out += `\n${h}: `; else if (h) out += `\n\n### ${h}\n`;
    } else if (heading) heading += INLINE.has(tag) ? '' : ' ';
    else if (tag === 'li' && !close) out += '\n- ';
    else if (tag === 'td' || tag === 'th') out += close ? ' | ' : '';
    else if (tag === 'dd' && !close) out += ' ';
    else if (tag === 'a') out += ' '; // neighbouring links must not run together
    else if (!INLINE.has(tag)) out += tag === 'span' ? ' ' : '\n';
  }
  const body = out.split('\n').map((l) => l.replace(/\s+/g, ' ').replace(/ ([.,;:!?])/g, '$1').replace(/(\| ?)+$/, '').trim()).filter((l) => l && l !== '-').join('\n').replace(/\n###/g, '\n\n###');
  return { title, body };
}

async function main() {
  const sections: string[] = [];
  for (const url of pages) {
    await render(url); // the first pass loads the page's code, so the second has all of its content in place
    const { title, body } = toMarkdown(await render(url));
    if (!title || !body) throw new Error(`${url} produced no text`);
    const faqs = (url === '/' ? HOME_FAQS : faqFor(url) ?? []).map((f) => `### ${f.q}\n${f.a}`).join('\n\n');
    sections.push(`## ${title}\nPath: ${url}\n\n${body}${faqs ? `\n\n${faqs}` : ''}`);
  }
  const intro = `# Lerixo website knowledge base\n\nGenerated from the pages of this website by scripts/build-knowledge-base.tsx (${pages.length} pages).\nEvery statement below is text taken from a page of this website. To update it, change the website, then run \`npm run kb\`.`;
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, `${intro}\n\n${sections.join('\n\n')}\n`);
  console.log(`${OUT}: ${pages.length} pages, ${Math.round(sections.join('').length / 1024)} KB`);
}

main()
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => { rmSync(dirname(fileURLToPath(import.meta.url)), { recursive: true, force: true }); });
