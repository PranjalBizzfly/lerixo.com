// Finds the passage of /knowledge-base.md that best answers a question. Plain word matching in the browser: no AI, no server.
export type Passage = { page: string; path: string; heading: string; text: string };
type Indexed = Passage & { headingWords: Set<string>; pageWords: Set<string>; textWords: Set<string>; question: boolean };
export type Knowledge = { passages: Indexed[]; weight: (word: string) => number };

const cut = (w: string) => (w.length > 4 ? w.replace(/ies$/, 'y').replace(/(ing|ed|es|s)$/, '').replace(/e$/, '') : w.replace(/s$/, ''));

const STOP = new Set(('a an and are as at be been but by can could did do does for from had has have how i if in into is it its me my of on or our please '
  + 'should so some tell than that the their them there these they this to us was we were what when where which who why will with would you your '
  + 'about any also just know like want need get got give much many hi hello hey thanks tell').split(' '));
/** Words that say little about the topic, so they count for less. */
const SOFT = new Set('lerixo website site help support check work use include offer anytime time set make show feature page possible available see'.split(' ').map((w) => cut(w)));
const SAME: Record<string, string> = {
  cost: 'price', pricing: 'price', prices: 'price', fee: 'price', subscription: 'plan', colour: 'color', payment: 'pay', paid: 'pay', payments: 'pay',
  login: 'signin', signup: 'register', staff: 'team', teammate: 'team', teammates: 'team', kept: 'keep', stored: 'keep', store: 'keep', retention: 'keep',
  costs: 'price', charges: 'price', job: 'career', jobs: 'career', hiring: 'career', vacancies: 'career', lerixos: 'lerixo', program: 'programme', jira: 'tracker', trello: 'tracker', asana: 'tracker', cancellation: 'cancel', cancelled: 'cancel', cancelling: 'cancel',
  tariff: 'price', wcag: 'accessibility', speed: 'performance', slow: 'performance', export: 'download', a11y: 'accessibility',
};
const stem = (w: string) => cut(SAME[w] ?? w);
const words = (s: string) => (s.toLowerCase().replace(/[’']/g, '').replace(/sign in|log in/g, 'signin').replace(/sign up/g, 'register')
  .replace(/free trial/g, 'free plan').replace(/(what|which) (plans|are (the|your) plans)( do you (have|offer))?/g, 'price plans')
  .replace(/how much (is|does|are|do|for)\b/g, 'price')
  .replace(/next\.js/g, 'nextjs').match(/[a-z0-9]+/g) ?? []).filter((w) => !STOP.has(w)).map(stem).filter(Boolean);

export function parseKnowledge(markdown: string): Knowledge {
  const passages: Indexed[] = [];
  const seen = new Set<string>();
  for (const section of markdown.replace(/\r/g, '').split(/^## /m).slice(1)) {
    const page = section.slice(0, section.indexOf('\n')).trim();
    const path = /^Path: (\S+)/m.exec(section)?.[1] ?? '/';
    const body = section.slice(section.indexOf('\n', section.indexOf('Path: ')) + 1);
    body.split(/^### /m).forEach((part, i) => {
      const cut = i ? part.indexOf('\n') : 0;
      const heading = i ? part.slice(0, cut < 0 ? undefined : cut).trim() : page;
      const text = (cut < 0 ? '' : part.slice(cut)).trim();
      const key = `${heading}|${text}`;
      if (text.length < 30 || seen.has(key)) return;
      seen.add(key);
      passages.push({ page, path, heading, text, question: heading.endsWith('?'), headingWords: new Set(words(heading)), pageWords: new Set(words(page)), textWords: new Set(words(text)) });
    });
  }
  const count = new Map<string, number>();
  for (const p of passages) for (const w of new Set([...p.headingWords, ...p.pageWords, ...p.textWords])) count.set(w, (count.get(w) ?? 0) + 1);
  return { passages, weight: (w) => Math.log(1 + passages.length / (1 + (count.get(w) ?? 0))) * (SOFT.has(w) ? 0.25 : 1) };
}

/** The best passage, or null when nothing covers enough of the question. */
export function search({ passages, weight }: Knowledge, question: string): Passage | null {
  const asked = [...new Set(words(question))];
  if (!asked.length) return null;
  if (asked.every((w) => SOFT.has(w)) && !/\blerixo\b/i.test(question)) return null;
  const total = asked.reduce((n, w) => n + weight(w), 0);
  let best: Passage | null = null, bestScore = 0;
  for (const p of passages) {
    let covered = 0, score = 0, inHeading = 0;
    for (const w of asked) {
      const v = weight(w), h = p.headingWords.has(w), g = p.pageWords.has(w), t = p.textWords.has(w);
      if (h || g || t) covered += v;
      if (h || g) inHeading += v;
      score += v * (h ? 3 : g ? 2 : t ? 1 : 0);
    }
    if (covered / total < 0.7 || inHeading / total < (p.question ? 0.35 : 0.6)) continue;
    // Prefer written questions, headings without unrelated words, and passages that are not a wall of text.
    let extra = 0;
    for (const w of p.headingWords) if (!asked.includes(w)) extra += weight(w);
    score = score / total + (p.question ? 0.8 : 0) - Math.min(1.2, extra / total * 0.6) - Math.min(0.5, p.textWords.size / 400);
    if (score > bestScore) { bestScore = score; best = p; }
  }
  return best;
}

/** Whole lines and sentences up to a length that fits the chat window. */
export function excerpt(text: string, max = 340): { text: string; list: string[] } {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const list = lines.filter((l) => l.startsWith('- ') && l.length > 4).slice(0, 5).map((l) => l.slice(2));
  let out = '';
  for (const s of lines.filter((l) => !/^- ?/.test(l) && !l.includes(' | ')).join('\n').match(/[^.!?\n]+(?:[.!?](?!\s|$)[^.!?\n]*)*[.!?]*\s*/g) ?? []) {
    if (out && out.length + s.length > max) break;
    out += s;
  }
  return { text: out.trim(), list };
}
