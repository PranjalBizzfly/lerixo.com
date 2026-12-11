import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { headingCase } from '../../lib/headingCase';

/** Headline animation styles (styles.css → "Headline effects"). Each major section uses its own. */
export type HeadlineEffect = 'words' | 'rise' | 'wipe' | 'zoom' | 'mask' | 'track' | 'split' | 'underline';

type Props = {
  text: ReactNode;
  className?: string;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'div';
  id?: string;
  delay?: number;
  /** Words (case-insensitive, space separated) to emphasise with a gradient fill and a growing underline. */
  accent?: string;
  /** 'letters' animates each character — use only for short headings (≤ 24 characters). */
  split?: 'words' | 'letters';
  /** Animation style. Default 'words' (word-by-word). */
  effect?: HeadlineEffect;
};

/**
 * Word-by-word (or letter-by-letter) heading reveal, triggered by the global observer in lib/reveal.ts.
 * Strings only — rich content renders as-is with a simple fade-up. Screen readers get the full text once.
 */
export function RevealWords({ text: raw, className, as: Tag = 'span', id, delay, accent, split = 'words', effect = 'words' }: Props) {
  // Headings (h1–h3) are shown in Title Case; other uses keep their text as written.
  const text = typeof raw === 'string' && /^h[1-3]$/.test(Tag) ? headingCase(raw) : raw;
  if (typeof text !== 'string') return <Tag id={id} className={className} data-reveal="up" data-delay={delay}>{text}</Tag>;
  // Whole-heading effects animate the element itself; the text stays one readable node.
  if (effect === 'underline') return <Tag id={id} className={className} data-reveal="underline" data-delay={delay}><span className="wt-hl-line">{text}</span></Tag>;
  if (effect !== 'words' && effect !== 'split') return <Tag id={id} className={className} data-reveal={effect} data-delay={delay}>{text}</Tag>;

  if (split === 'letters' && text.length <= 24) {
    return (
      <Tag id={id} className={className} data-reveal="words" data-delay={delay} aria-label={text} style={{ ['--step' as string]: '35ms' }}>
        {Array.from(text).map((ch, i) => (
          <span key={i} aria-hidden className="wt-word" style={{ ['--i' as string]: i }}>{ch === ' ' ? ' ' : ch}</span>
        ))}
      </Tag>
    );
  }

  const words = text.split(/\s+/).filter(Boolean);
  const accentSet = new Set((accent ?? '').toLowerCase().split(/\s+/).filter(Boolean));
  const isAccent = (w: string) => accentSet.has(w.toLowerCase().replace(/[.,!?;:]+$/, ''));

  // Group consecutive accent words so they share one underline.
  const groups: { accent: boolean; words: { w: string; i: number }[] }[] = [];
  words.forEach((w, i) => {
    const a = isAccent(w);
    const last = groups[groups.length - 1];
    if (last && last.accent === a) last.words.push({ w, i }); else groups.push({ accent: a, words: [{ w, i }] });
  });

  const renderWord = ({ w, i }: { w: string; i: number }, a: boolean, lastInText: boolean) => (
    <Fragment key={i}>
      <span aria-hidden className={a ? 'wt-word wt-gradient-word' : 'wt-word'} style={{ ['--i' as string]: i }}>{w}</span>
      {!lastInText && ' '}
    </Fragment>
  );

  return (
    <Tag id={id} className={className} data-reveal="words" data-split={effect === 'split' || undefined} data-delay={delay} aria-label={text}>
      {groups.map((g, gi) => {
        const items = g.words.map((x) => renderWord(x, g.accent, x.i === words.length - 1));
        return g.accent ? <span key={gi} aria-hidden className="wt-underline">{items}</span> : <Fragment key={gi}>{items}</Fragment>;
      })}
    </Tag>
  );
}

/**
 * Number that counts up when it scrolls into view. Uses the global reveal observer (listens for its
 * `wt:reveal` event), so no extra observer is created. Renders the final value without JS / with reduced motion.
 */
export function CountUp({ value, duration = 1200, suffix = '', className }: { value: number; duration?: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains('wt-reveal') || el.dataset.revealed) return;
    setN(0);
    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / duration);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    el.addEventListener('wt:reveal', run, { once: true });
    return () => { el.removeEventListener('wt:reveal', run); cancelAnimationFrame(frame); setN(value); };
  }, [value, duration]);
  return <span ref={ref} data-reveal="fade" className={className} aria-label={`${value}${suffix}`}><span aria-hidden>{n}{suffix}</span></span>;
}
