// Title Case for headings, applied by the shared heading components (Hero, SectionHead, RevealWords,
// content Blocks, docs and app page headers) so every heading on the site is capitalised the same way.
//
// Rules: capitalise every word except short joining words (a, an, the, and, of, to, …) unless they are
// the first or last word or follow a colon. Words that already contain a capital (SEO, iOS, Next.js),
// start with a non-letter (404, /path, .env) or look like code/URLs (robots.txt, x-frame-options) are left alone.

const MINOR = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'nor', 'for', 'so', 'yet', 'as', 'at', 'by', 'in', 'of', 'off', 'on', 'per', 'to', 'up', 'via', 'vs', 'vs.', 'with', 'from', 'into', 'over']);

const looksLikeCode = (w: string) => /[a-z]\.[a-z]/i.test(w) || /[/_@=<>`{}]/.test(w) || /^[a-z]+(-[a-z]+){2,}$/.test(w);

const capitalise = (w: string) => w.replace(/^([("'“‘]*)([a-z])/, (_, pre: string, c: string) => pre + c.toUpperCase());

export function headingCase(text: string): string {
  const words = text.split(' ');
  let afterColon = false;
  return words.map((raw, i) => {
    const w = raw;
    const first = i === 0 || afterColon;
    const last = i === words.length - 1;
    afterColon = /[:?!]$/.test(w);
    // Leave acronyms and brand spellings (capitals after the first letter: SEO, iOS) and code-like words alone.
    if (!w || /^[("'“‘]*.+[A-Z]/.test(w.replace(/-[A-Z]/g, '-x')) && !/^[A-Z][a-z]+(-[a-z]+)+$/.test(w) || !/^[("'“‘]*[a-zA-Z]/.test(w) || looksLikeCode(w)) return w;
    const bare = w.replace(/[^a-z.]/gi, '').toLowerCase();
    if (!first && !last && MINOR.has(bare)) return w.toLowerCase();
    // Hyphenated words: capitalise each part (Rule-Based, One-Url → keep "URL" style parts as written).
    return w.split('-').map((part, pi) => (pi > 0 && MINOR.has(part.toLowerCase()) ? part : capitalise(part))).join('-');
  }).join(' ');
}

/** Only strings are converted; rich heading content is returned unchanged. */
export const headingCaseNode = <T,>(node: T): T => (typeof node === 'string' ? (headingCase(node) as unknown as T) : node);
