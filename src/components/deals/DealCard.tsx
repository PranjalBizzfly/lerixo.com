import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Gift, Heart, PartyPopper, Tag, Ticket, type LucideIcon } from 'lucide-react';
import { dealPath, dealStatus, dealWindow, discountLabel, type Deal, type DealScene, type DealStatus } from '../../content/deals';
import { balancedGrid } from '../../lib/grid';
import { TiltCard } from './DealMotion';
import { useCurrentDeals, useNow } from './useDeals';
import './deals.css';

const ICONS: Record<DealScene, LucideIcon> = { gift: Gift, calendar: PartyPopper, envelope: Heart, tickets: Ticket };
const STATUS: Record<DealStatus, string> = { live: 'Live', upcoming: 'Upcoming', ended: 'Ended' };

export const StatusPill = ({ status }: { status: DealStatus }) => <span className="dl-pill" data-status={status}>{STATUS[status]}</span>;

/** The whole card links to the offer's own page. */
export function DealCard({ deal }: { deal: Deal }) {
  const status = dealStatus(deal, useNow());
  const Icon = ICONS[deal.scene];
  return (
    <TiltCard className="h-full rounded-2xl">
      <Link to={dealPath(deal)} data-deal-card={status} className="wt-focus group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand/60">
        <span className="flex items-center justify-between gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand-ink"><Icon className="h-5 w-5" aria-hidden /></span>
          <StatusPill status={status} />
        </span>
        <h3 className="mt-5 text-xl font-extrabold tracking-tight text-ink">{deal.title}</h3>
        <span className="mt-1.5 block flex-1 text-sm leading-relaxed text-body">{deal.headline}</span>
        <span className="mt-5 flex items-center gap-2 text-[13px] text-body"><CalendarDays className="h-4 w-4 shrink-0 text-brand-ink" aria-hidden />{dealWindow(deal)}</span>
        <span className="mt-2 flex items-center gap-2 text-[13px] text-body"><Tag className="h-4 w-4 shrink-0 text-brand-ink" aria-hidden />{discountLabel(deal)}</span>
        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-sm font-semibold text-brand-ink">View offer <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
      </Link>
    </TiltCard>
  );
}

export function DealGrid({ deals }: { deals: Deal[] }) {
  const g = balancedGrid(deals.length, { max: 3, gap: 'gap-5' });
  return (
    <div data-reveal-stagger="up" className={g.container}>
      {deals.map((d, i) => <div key={d.slug} className={g.item(i)}><DealCard deal={d} /></div>)}
    </div>
  );
}

/** Live and upcoming offers in one grid (Pricing page section, related offers strip). */
export function CurrentDeals({ except }: { except?: string }) {
  const { live, upcoming } = useCurrentDeals();
  const deals = [...live, ...upcoming].filter((d) => d.slug !== except);
  return deals.length ? <DealGrid deals={deals} /> : <p className="text-body">No other offers are planned at the moment.</p>;
}
