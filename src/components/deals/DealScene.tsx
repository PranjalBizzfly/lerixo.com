// Hero artwork, one per occasion. Each is a few flat layers that open and close on their own in a slow loop,
// and are held open as the page scrolls down. Decorative: hidden from assistive technology.
import { useMemo, useRef } from 'react';
import { motion, motionValue, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { TiltCard } from './DealMotion';
import { dealStart, type Deal, type DealScene as Scene } from '../../content/deals';

type P = { p: MotionValue<number>; deal: Deal };

/** Gift box: the lid lifts and a report card rises out. The tag can be dragged and springs back. */
function Gift({ p, deal }: P) {
  const reduced = useReducedMotion();
  const lidY = useTransform(p, [0, 1], [-26, -104]);
  const lidR = useTransform(p, [0, 1], [-5, -16]);
  const cardY = useTransform(p, [0, 1], [-34, -92]);
  return (
    <div className="dl-gift">
      <motion.div className="dl-gift-card" style={{ y: cardY }}><b>Site check</b><i /><i /><i /></motion.div>
      <div className="dl-gift-box"><span className="dl-ribbon-v" /></div>
      <motion.div className="dl-gift-lid" style={{ y: lidY, rotate: lidR }}><span className="dl-ribbon-v" /><span className="dl-bow" /></motion.div>
      <motion.div className="dl-tag" drag={!reduced} dragSnapToOrigin dragElastic={0.5} dragConstraints={{ left: -50, right: 50, top: -40, bottom: 40 }} whileDrag={{ scale: 1.06 }}>
        {deal.name}
      </motion.div>
    </div>
  );
}

/** Tear-off calendar: the December page folds up over the top to show January. */
function Calendar({ p }: P) {
  const fold = useTransform(p, [0, 1], [14, 172]);
  const fade = useTransform(p, [0.45, 0.62], [1, 0]);
  return (
    <div className="dl-cal">
      <div className="dl-cal-page dl-cal-under2" /><div className="dl-cal-page dl-cal-under" />
      <div className="dl-cal-page"><span>January</span><b>1</b></div>
      <motion.div className="dl-cal-page dl-cal-top" style={{ rotateX: fold, opacity: fade }}><span>December</span><b>31</b></motion.div>
      <div className="dl-cal-bar" />
    </div>
  );
}

/** Envelope: the flap opens and the letter slides up. */
function Envelope({ p }: P) {
  const flap = useTransform(p, [0, 0.5], [35, 178]);
  const letter = useTransform(p, [0.2, 1], [-14, -96]);
  return (
    <div className="dl-env">
      <div className="dl-env-back" />
      <motion.div className="dl-env-flap" style={{ rotateX: flap }} />
      <motion.div className="dl-env-letter" style={{ y: letter }}>
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.300 3 4.500 6.700 4.500c2.200 0 4 1.200 5.300 3.200 1.300-2 3.100-3.200 5.300-3.200 3.700 0 5.800 3.800 4.300 7.300C19.500 16.400 12 21 12 21z" /></svg>
        <i /><i /><i />
      </motion.div>
      <div className="dl-env-front" />
    </div>
  );
}

/** Three campaign tickets that fan out from one stack. */
function Tickets({ p }: P) {
  const l = useTransform(p, [0, 1], [-5, -19]), r = useTransform(p, [0, 1], [5, 19]);
  const lx = useTransform(p, [0, 1], [-10, -46]), rx = useTransform(p, [0, 1], [10, 46]);
  const up = useTransform(p, [0, 1], [0, -26]);
  return (
    <div className="dl-tix">
      <motion.div className="dl-ticket" style={{ rotate: l, x: lx }}><b>Newsletter</b><i /><i /></motion.div>
      <motion.div className="dl-ticket" style={{ rotate: r, x: rx }}><b>Social preview</b><i /><i /></motion.div>
      <motion.div className="dl-ticket dl-ticket-main" style={{ y: up }}><b>Landing page</b><i /><i /><i /></motion.div>
    </div>
  );
}

const SCENES: Record<Scene, (props: P) => React.ReactNode> = { gift: Gift, calendar: Calendar, envelope: Envelope, tickets: Tickets };

export function DealScene({ deal }: { deal: Deal }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.3', 'end 0.1'] });
  const inView = useInView(ref);
  const p = useMotionValue(0);
  // 7 s loop: opens, rests, closes. Scrolling can only open it further.
  useAnimationFrame((ms) => {
    if (reduced || !inView) return;
    const auto = Math.min(1, Math.max(0, 0.5 - 0.75 * Math.cos((ms / 7000) * Math.PI * 2)));
    p.set(Math.max(auto, scrollYProgress.get()));
  });
  const still = useMemo(() => motionValue(0.35), []);
  const Art = SCENES[deal.scene];
  return (
    <div ref={ref} aria-hidden="true" className="relative">
      <TiltCard className="dl-stage" max={6}>
        <Art p={reduced ? still : p} deal={deal} />
        <span className="dl-stage-note">{deal.title} · {dealStart(deal)}</span>
      </TiltCard>
    </div>
  );
}
