// Motion building blocks for the offer pages. Transform and opacity only; pointer effects run for a mouse
// only (never touch) and everything is off under prefers-reduced-motion.
import { useEffect, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '../../lib/cn';
import type { DealTerm } from '../../content/deals';

const SPRING = { stiffness: 180, damping: 20, mass: 0.6 };

/** True with a mouse or trackpad. Dragging is off everywhere else, so touch scrolling stays free. */
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => { setFine(window.matchMedia('(hover: hover) and (pointer: fine)').matches); }, []);
  return fine;
}

/** Card that leans towards the cursor in 3D, with a soft light that follows it. */
export function TiltCard({ children, className, max = 7, spring = SPRING }: { children: ReactNode; className?: string; max?: number; spring?: typeof SPRING }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, spring), rotateY = useSpring(0, spring);
  const x = useMotionValue(0), y = useMotionValue(0);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    rotateY.set((px - 0.5) * 2 * max);
    rotateX.set((0.5 - py) * 2 * max);
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };
  const leave = () => { rotateX.set(0); rotateY.set(0); };
  return (
    <div className="dl-persp h-full" onPointerMove={move} onPointerLeave={leave}>
      <motion.div className={cn('dl-tilt', className)} style={{ rotateX, rotateY }}>
        {children}
        <span aria-hidden className="dl-sheen"><motion.span style={{ x, y }} /></span>
      </motion.div>
    </div>
  );
}

/** Nudges its child a few pixels towards the cursor. */
export function Magnetic({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const x = useSpring(0, SPRING), y = useSpring(0, SPRING);
  return (
    <motion.span className="inline-flex" style={{ x, y }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.18);
        y.set((e.clientY - r.top - r.height / 2) * 0.25);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.span>
  );
}

/** Term card: headline on the front, exact terms on the back. Works with click, tap, Enter and Space. */
export function FlipCard({ term }: { term: DealTerm }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button type="button" aria-expanded={flipped} onClick={() => setFlipped((f) => !f)} className="dl-flip wt-focus" data-flipped={flipped}>
      <span className="dl-flip-in">
        <span className="dl-face dl-face-front" aria-hidden={flipped}>
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-ink">{term.label}</span>
          <span className="mt-3 block text-xl font-extrabold leading-snug tracking-tight text-ink">{term.front}</span>
          <span className="mt-1.5 block text-[13px] text-body">{term.hint}</span>
          <span className="mt-auto pt-5 text-xs font-semibold text-brand-ink">Show terms</span>
        </span>
        <span className="dl-face dl-face-back" aria-hidden={!flipped}>
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-ink">{term.label}: terms</span>
          {term.back.map((t) => <span key={t} className="mt-3 block text-[13px] leading-relaxed text-ink">{t}</span>)}
          <span className="mt-auto pt-5 text-xs font-semibold text-brand-ink">Back</span>
        </span>
      </span>
    </button>
  );
}
