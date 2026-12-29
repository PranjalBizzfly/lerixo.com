// The feature cards on an offer page start as one stack and are dealt into their grid as the section scrolls into
// view; scrolling up gathers them again. Each occasion deals them its own way. With a mouse a card can be dragged: it
// springs back, and a drag never follows the link. Phones and reduced motion get the plain grid.
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import type { DealScene } from '../../content/deals';
import { balancedGrid } from '../../lib/grid';
import { useFinePointer } from './DealMotion';

type Feel = { lift: number; turn: number; rotateX: number; rotateY: number; step: number };
const FEEL: Record<DealScene, Feel> = {
  gift: { lift: 80, turn: 4, rotateX: 0, rotateY: 0, step: 0.08 }, // lifted out of the box
  calendar: { lift: -30, turn: 0, rotateX: -60, rotateY: 0, step: 0.12 }, // pages turning down
  envelope: { lift: 40, turn: 0, rotateX: 0, rotateY: 38, step: 0.1 }, // unfolded like a letter
  tickets: { lift: 10, turn: 13, rotateX: 0, rotateY: 0, step: 0.05 }, // fanned from one hand
};
type Point = { x: number; y: number };

function Layer({ p, i, n, from, feel, drag, className, children }: { p: MotionValue<number>; i: number; n: number; from?: Point; feel: Feel; drag: boolean; className: string; children: ReactNode }) {
  const dragged = useRef(false);
  const start = i * feel.step;
  const q = useTransform(p, [start, start + 1 - (n - 1) * feel.step], [1, 0]);
  const x = useTransform(q, (v) => v * (from?.x ?? 0));
  const y = useTransform(q, (v) => v * ((from?.y ?? 0) + feel.lift));
  const rotate = useTransform(q, (v) => v * (i - (n - 1) / 2) * feel.turn);
  const rotateX = useTransform(q, (v) => v * feel.rotateX);
  const rotateY = useTransform(q, (v) => v * feel.rotateY);
  return (
    <motion.div data-layer className={className} style={from ? { x, y, rotate, rotateX, rotateY, transformPerspective: 1000, zIndex: n - i } : undefined}>
      <motion.div className={drag ? 'h-full cursor-grab active:cursor-grabbing' : 'h-full'}
        drag={drag} dragSnapToOrigin dragElastic={0.4} dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} whileDrag={{ scale: 1.03 }}
        onPointerDown={() => { dragged.current = false; }}
        onDragStart={() => { dragged.current = true; }}
        onClickCapture={(e) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); dragged.current = false; } }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

export function DealLayers({ scene, items }: { scene: DealScene; items: { key: string; node: ReactNode }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const [from, setFrom] = useState<Point[]>([]); // distance from each card to the middle of the grid; empty on phones
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'start 0.45'] });
  const p = useSpring(scrollYProgress, { stiffness: 170, damping: 28 });
  useLayoutEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => setFrom(window.innerWidth < 768 ? [] : ([...el.children] as HTMLElement[]).map((c) => ({
      x: el.offsetWidth / 2 - c.offsetLeft - c.offsetWidth / 2,
      y: el.offsetHeight / 2 - c.offsetTop - c.offsetHeight / 2,
    }))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [items.length]);
  const grid = balancedGrid(items.length, { max: 4 });
  return (
    <div ref={ref} data-layers={scene} className={`relative ${grid.container}`}>
      {items.map((it, i) => (
        <Layer key={it.key} p={p} i={i} n={items.length} from={reduced ? undefined : from[i]} feel={FEEL[scene]} drag={fine && !reduced} className={grid.item(i)}>{it.node}</Layer>
      ))}
    </div>
  );
}
