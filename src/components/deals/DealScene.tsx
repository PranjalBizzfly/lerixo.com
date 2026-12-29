// Hero artwork, one per occasion. Each is a few flat layers that open part of the way when the page loads; scrolling
// down opens them fully and scrolling up closes them again. The name tag can be dragged with a mouse.
// Decorative: hidden from assistive technology.
import { useEffect, useRef } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { TiltCard, useFinePointer } from './DealMotion';
import { dealStart, type Deal, type DealScene as Scene } from '../../content/deals';

type P = { p: MotionValue<number>; deal: Deal };

/** Springs back when let go. */
function NameTag({ deal }: { deal: Deal }) {
  const reduced = useReducedMotion();
  const drag = useFinePointer() && !reduced;
  return (
    <motion.div className="dl-tag" drag={drag} dragSnapToOrigin dragElastic={0.5} dragConstraints={{ left: -50, right: 50, top: -40, bottom: 40 }} whileDrag={{ scale: 1.06 }}>
      {deal.name}
    </motion.div>
  );
}

/** Gift box: the lid lifts and a report card rises out. */
function Gift({ p, deal }: P) {
  const lidY = useTransform(p, [0, 1], [-26, -104]);
  const lidR = useTransform(p, [0, 1], [-5, -16]);
  const cardY = useTransform(p, [0, 1], [-34, -92]);
  return (
    <div className="dl-gift">
      <motion.div className="dl-gift-card" style={{ y: cardY }}><b>Site check</b><i /><i /><i /></motion.div>
      <div className="dl-gift-box"><span className="dl-ribbon-v" /></div>
      <motion.div className="dl-gift-lid" style={{ y: lidY, rotate: lidR }}><span className="dl-ribbon-v" /><span className="dl-bow" /></motion.div>
      <NameTag deal={deal} />
    </div>
  );
}

/** Tear-off calendar: the December page folds up over the top to show January. */
function Calendar({ p, deal }: P) {
  const fold = useTransform(p, [0, 1], [14, 172]);
  const fade = useTransform(p, [0.45, 0.62], [1, 0]);
  return (
    <div className="dl-cal">
      <div className="dl-cal-page dl-cal-under2" /><div className="dl-cal-page dl-cal-under" />
      <div className="dl-cal-page"><span>January</span><b>1</b></div>
      <motion.div className="dl-cal-page dl-cal-top" style={{ rotateX: fold, opacity: fade }}><span>December</span><b>31</b></motion.div>
      <div className="dl-cal-bar" />
      <NameTag deal={deal} />
    </div>
  );
}

/** Envelope: the flap opens and the letter slides up. */
function Envelope({ p, deal }: P) {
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
      <NameTag deal={deal} />
    </div>
  );
}

/** Three campaign tickets that fan out from one stack. */
function Tickets({ p, deal }: P) {
  const l = useTransform(p, [0, 1], [-5, -19]), r = useTransform(p, [0, 1], [5, 19]);
  const lx = useTransform(p, [0, 1], [-10, -46]), rx = useTransform(p, [0, 1], [10, 46]);
  const up = useTransform(p, [0, 1], [0, -26]);
  return (
    <div className="dl-tix">
      <motion.div className="dl-ticket" style={{ rotate: l, x: lx }}><b>Newsletter</b><i /><i /></motion.div>
      <motion.div className="dl-ticket" style={{ rotate: r, x: rx }}><b>Social preview</b><i /><i /></motion.div>
      <motion.div className="dl-ticket dl-ticket-main" style={{ y: up }}><b>Landing page</b><i /><i /><i /></motion.div>
      <NameTag deal={deal} />
    </div>
  );
}

const SCENES: Record<Scene, (props: P) => React.ReactNode> = { gift: Gift, calendar: Calendar, envelope: Envelope, tickets: Tickets };

/** How each scene answers the pointer: a light box bounces, a calendar is crisp, a letter floats, tickets flick. */
const TILT: Record<Scene, { stiffness: number; damping: number; mass: number }> = {
  gift: { stiffness: 150, damping: 11, mass: 0.7 },
  calendar: { stiffness: 260, damping: 26, mass: 0.6 },
  envelope: { stiffness: 60, damping: 12, mass: 0.9 },
  tickets: { stiffness: 210, damping: 15, mass: 0.5 },
};

export function DealScene({ deal }: { deal: Deal }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  // from the moment the whole scene is on screen until it is almost scrolled away
  const { scrollYProgress } = useScroll({ target: ref, offset: ['end end', 'end 0.2'] });
  const scroll = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });
  const intro = useMotionValue(0);
  useEffect(() => {
    const a = animate(intro, 1, { duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] });
    return () => a.stop();
  }, [intro]);
  const p = useTransform(() => intro.get() * (0.25 + 0.75 * scroll.get()));
  const still = useMotionValue(1);
  const Art = SCENES[deal.scene];
  return (
    <div ref={ref} aria-hidden="true" className="relative">
      <TiltCard className="dl-stage" max={8} spring={TILT[deal.scene]}>
        <Art p={reduced ? still : p} deal={deal} />
        <span className="dl-stage-foil" />
        <span className="dl-stage-note">{deal.title} · {dealStart(deal)}</span>
      </TiltCard>
    </div>
  );
}
