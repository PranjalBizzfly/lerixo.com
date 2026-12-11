/**
 * Global scroll-reveal system: one IntersectionObserver + CSS transitions (see "Scroll reveal" in styles.css).
 *
 * Markup API (works on any element, including ones rendered later by routing or data loading):
 *   data-reveal="up | left | right | fade | scale | words | highlight"
 *              headline effects: "rise | wipe | zoom | mask | track | underline" (+ words with data-split)
 *   data-delay="100 | 200 | 300"            → extra delay in ms
 *   data-reveal-stagger="up | fade | …"     → on a container: each direct child reveals in turn
 *                                              (90 ms apart, capped so long lists never wait long)
 *
 * Safety:
 *   - Content is only hidden once this script adds `wt-reveal` to <html>; without JS nothing is hidden.
 *   - Reduced-motion users, browsers without IntersectionObserver and printing get everything revealed.
 *   - Each element is unobserved after its first reveal. After the transition the element is marked
 *     `done`, which drops the reveal styles so hover transitions on the element work as before.
 */

const STAGGER_MS = 90;
const STAGGER_CAP = 8; // longest wait in a list = 8 × 90 ms
const DURATION_MS = 700;
/** Headline effects that run longer than the default (styles.css → "Headline effects"). */
const LONG_DURATION: Record<string, number> = { rise: 1000, wipe: 1000, zoom: 1000, mask: 900, track: 1100, underline: 1300 };
const REVEAL_SELECTOR = '[data-reveal]';
const STAGGER_SELECTOR = '[data-reveal-stagger]';

let refs = 0;
let teardown: (() => void) | null = null;

function delayOf(el: HTMLElement): number {
  const own = Number(el.dataset.delay);
  return Number.isFinite(own) ? own : 0;
}

function prepareStagger(container: HTMLElement) {
  const kind = container.dataset.revealStagger || 'up';
  const base = delayOf(container);
  Array.from(container.children).forEach((child, i) => {
    const el = child as HTMLElement;
    if (!el.dataset.reveal) el.dataset.reveal = kind;
    if (!el.dataset.delay) el.dataset.delay = String(base + Math.min(i, STAGGER_CAP) * STAGGER_MS);
  });
}

function markRevealed(el: HTMLElement) {
  if (el.dataset.revealed) return;
  const delay = delayOf(el);
  el.style.setProperty('--reveal-delay', `${delay}ms`);
  el.dataset.revealed = 'in';
  el.dispatchEvent(new CustomEvent('wt:reveal'));
  // Word reveals finish later: the last word waits for its own index.
  const words = el.dataset.reveal === 'words' ? el.querySelectorAll('.wt-word').length : 0;
  const duration = LONG_DURATION[el.dataset.reveal ?? ''] ?? DURATION_MS;
  window.setTimeout(() => { if (el.dataset.revealed === 'in') el.dataset.revealed = 'done'; }, delay + duration + words * 60 + 100);
}

export function initScrollReveal(): () => void {
  refs += 1;
  if (teardown) return release;
  if (typeof window === 'undefined' || typeof document === 'undefined') return release;

  const root = document.documentElement;
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const supported = 'IntersectionObserver' in window && 'MutationObserver' in window;

  // Reveal everything at once (reduced motion, old browsers, printing).
  const revealAll = () => document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => { el.dataset.revealed = 'done'; });

  if (!supported || reduce?.matches) {
    root.classList.remove('wt-reveal');
    teardown = () => {};
    return release;
  }

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      markRevealed(e.target as HTMLElement);
    }
  // The root extends far above the viewport, so content that was jumped past (anchor links, fast
  // scrolling, page restored mid-way) counts as seen and is never left hidden above the reader.
  }, { threshold: 0.12, rootMargin: '100000px 0px -6% 0px' });

  const scan = (scope: ParentNode) => {
    if (scope instanceof HTMLElement && scope.matches(STAGGER_SELECTOR)) prepareStagger(scope);
    // A child added later to an existing stagger list (e.g. after a filter change).
    if (scope instanceof HTMLElement && scope.parentElement?.matches(STAGGER_SELECTOR)) prepareStagger(scope.parentElement);
    scope.querySelectorAll<HTMLElement>(STAGGER_SELECTOR).forEach(prepareStagger);
    const targets: HTMLElement[] = [];
    if (scope instanceof HTMLElement && scope.matches(REVEAL_SELECTOR)) targets.push(scope);
    scope.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => targets.push(el));
    for (const el of targets) if (!el.dataset.revealed) io.observe(el);
  };

  // New content from route changes, lazy pages and data loading.
  let pending: Node[] = [];
  let frame = 0;
  const mo = new MutationObserver((records) => {
    for (const r of records) r.addedNodes.forEach((n) => { if (n.nodeType === 1) pending.push(n); });
    if (pending.length && !frame) {
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const batch = pending; pending = [];
        for (const n of batch) if ((n as Element).isConnected) scan(n as ParentNode);
      });
    }
  });

  root.classList.add('wt-reveal');
  scan(document);
  mo.observe(document.body, { childList: true, subtree: true });

  const onMotionChange = () => { if (reduce?.matches) { revealAll(); root.classList.remove('wt-reveal'); } };
  reduce?.addEventListener?.('change', onMotionChange);
  window.addEventListener('beforeprint', revealAll);

  teardown = () => {
    io.disconnect();
    mo.disconnect();
    if (frame) window.cancelAnimationFrame(frame);
    reduce?.removeEventListener?.('change', onMotionChange);
    window.removeEventListener('beforeprint', revealAll);
    root.classList.remove('wt-reveal');
    revealAll();
  };
  return release;
}

function release() {
  refs = Math.max(0, refs - 1);
  // StrictMode mounts effects twice; only tear down when nothing uses the system any more.
  window.setTimeout(() => { if (refs === 0 && teardown) { teardown(); teardown = null; } }, 0);
}
