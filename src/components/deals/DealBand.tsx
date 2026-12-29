// Dates, countdown and price band. The bar follows the scroll both ways; reduced motion shows it finished.
// It never shows a saving: prices come from the published plans, and a discount appears only once `discount` is set.
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PLANS } from '../../content/catalog';
import { dealLastDay, dealStart, discountLabel, type Deal, type DealStatus } from '../../content/deals';
import { Section, SectionHead } from '../marketing/Page';
import { ButtonLink } from '../ui/core';
import { Countdown } from './Countdown';
import { Magnetic } from './DealMotion';

const DAY = 86_400_000;

export function DealBand({ deal, status }: { deal: Deal; status: DealStatus }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.35'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 28 });
  const start = Date.parse(deal.startsAt), end = Date.parse(deal.endsAt);
  const total = Math.round((end - start) / DAY);
  const day = Math.min(total, Math.max(0, Math.floor((Date.now() - start) / DAY) + 1));
  const live = status === 'live';
  const reach = live ? day / total : 1; // live: how far through its dates; upcoming: the whole window, drawn in a pale tone
  const scaleX = useTransform(smooth, [0, 1], [0, reach]);
  const markX = useTransform(smooth, [0, 1], ['0%', `${reach * 100}%`]);
  const plan = PLANS.find((p) => p.name === deal.plan)!;
  if (status === 'ended') return null;
  return (
    <Section>
      <div ref={ref} className="dl-band">
        <div className="min-w-0">
          <SectionHead id="dates" eyebrow="Dates and price" title={live ? `Open until ${dealLastDay(deal)}` : `Opens on ${dealStart(deal)}`} text={`The offer runs for ${total} days.`} />
          <div aria-hidden className="dl-window" data-status={status}>
            <div className="dl-track"><motion.i style={{ scaleX: reduced ? reach : scaleX }} /></div>
            <motion.div className="dl-mark" style={{ x: reduced ? `${reach * 100}%` : markX }}><span /></motion.div>
          </div>
          <p className="mt-4 flex justify-between gap-3 text-[13px] text-body"><span>{dealStart(deal)}</span><b className="text-ink">{live ? `Day ${day} of ${total}` : 'Not open yet'}</b><span className="text-right">{dealLastDay(deal)}</span></p>
          <dl className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="dl-fact"><dt>{plan.name}, published price</dt><dd>{plan.price} <small>{plan.period}</small></dd></div>
            <div className="dl-fact"><dt>Offer discount</dt><dd className="dl-fact-text">{discountLabel(deal)}</dd></div>
          </dl>
        </div>
        <div className="dl-panel">
          <Countdown deal={deal} status={status} />
          <div className="mt-6"><Magnetic><ButtonLink to={deal.cta.to} size="lg" className="dl-cta">{deal.cta.label} <ArrowRight className="h-4 w-4" /></ButtonLink></Magnetic></div>
        </div>
      </div>
    </Section>
  );
}
