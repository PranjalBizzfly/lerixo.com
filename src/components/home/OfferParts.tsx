// Shared pieces for the home page offers: the "Current Deals & Offers" section and the popup are built from these,
// so both always show the same offers in the same style. Data: src/content/deals.ts. Styles: homeWidgets.css (hd-*).
// No pictures: everything is CSS, inline SVG patterns and lucide icons.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Clock, Copy, Gift, Percent, Tag, Truck, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STORE_OFFERS, dealLastDay, dealPath, dealStart, dealStatus, type Deal, type StoreOffer } from '../../content/deals';
import { useCurrentDeals, useNow } from '../deals/useDeals';

const ICONS: Record<StoreOffer['icon'], LucideIcon> = { percent: Percent, truck: Truck, gift: Gift };

/** The offer to feature: the live one that ends soonest, otherwise the next to start. */
export function useFeaturedDeal(): Deal | undefined {
  const { live, upcoming } = useCurrentDeals();
  return live[0] ?? upcoming[0];
}

/** Coupon code with a copy button. If the clipboard is blocked, the code is selected so it can be copied by hand. */
export function PromoCode({ code }: { code: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'select'>('idle');
  const text = useRef<HTMLElement>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let next: 'copied' | 'select' = 'copied';
    try { await navigator.clipboard.writeText(code); } catch {
      next = 'select';
      if (text.current) getSelection()?.selectAllChildren(text.current);
    }
    setState(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 2200);
  };

  return (
    <span className="hd-code" data-state={state}>
      <Tag size={15} aria-hidden />
      <code ref={text}>{code}</code>
      <button type="button" onClick={copy} aria-label={`Copy promo code ${code}`}>
        {state === 'copied' ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
        <span aria-hidden>{state === 'copied' ? 'Copied' : state === 'select' ? 'Selected' : 'Copy'}</span>
      </button>
      <span className="sr-only" role="status">{state === 'copied' ? `Code ${code} copied` : state === 'select' ? `Code ${code} selected. Copy it with your keyboard.` : ''}</span>
    </span>
  );
}

/** One offer: discount badge in the corner, icon, title, one line and its code. `compact` is the popup's row. */
export function OfferCard({ offer, compact = false, onNavigate }: { offer: StoreOffer; compact?: boolean; onNavigate?: () => void }) {
  const Icon = ICONS[offer.icon];
  const Title = compact ? 'h3' : 'h4';
  return (
    <article className={compact ? 'hd-card hd-card-compact' : 'hd-card'}>
      <svg className="hd-rings" viewBox="0 0 200 200" aria-hidden="true"><circle cx="200" cy="200" r="60" /><circle cx="200" cy="200" r="95" /><circle cx="200" cy="200" r="130" /><circle cx="200" cy="200" r="165" /></svg>
      <span className="hd-off" aria-hidden="true"><b>{offer.badge[0]}</b> {offer.badge[1]}</span>
      <span className="hd-icon" aria-hidden="true"><Icon size={compact ? 20 : 26} /></span>
      <div className="hd-card-text">
        <Title>{offer.title}</Title>
        <p>{offer.detail}</p>
      </div>
      {(offer.code || !compact) && (
        <div className="hd-card-foot">
          {offer.code ? <PromoCode code={offer.code} /> : <Link to="#shop" className="hd-link" onClick={onNavigate} aria-label={`See plans: ${offer.title}`}>See plans <ArrowRight size={16} aria-hidden /></Link>}
          {offer.tag && !compact && <span className="hd-tag"><Clock size={13} aria-hidden />{offer.tag}</span>}
        </div>
      )}
    </article>
  );
}

/** Days, hours, minutes and seconds to the offer's end (or its start). The dates are given in words for screen readers. */
function Countdown({ deal }: { deal: Deal }) {
  const now = useNow(1000);
  const live = dealStatus(deal, now) === 'live';
  const s = Math.max(0, Math.floor((Date.parse(live ? deal.endsAt : deal.startsAt) - now) / 1000));
  const units = [['days', Math.floor(s / 86400)], ['hrs', Math.floor(s / 3600) % 24], ['min', Math.floor(s / 60) % 60], ['sec', s % 60]] as const;
  return (
    <div className="hd-count">
      <span className="hd-count-label"><Clock size={15} aria-hidden />{live ? 'Ends in' : 'Starts in'}</span>
      <span className="hd-count-units" aria-hidden="true">{units.map(([u, n]) => <span key={u}><b>{String(n).padStart(2, '0')}</b>{u}</span>)}</span>
      <span className="sr-only">{live ? `Last day: ${dealLastDay(deal)}` : `First day: ${dealStart(deal)}`}</span>
    </div>
  );
}

/** The dark banner for the seasonal offer. It names a discount only once `discount` is confirmed in deals.ts. */
export function FeaturedDeal({ deal, compact = false, onNavigate }: { deal: Deal; compact?: boolean; onNavigate?: () => void }) {
  const live = dealStatus(deal, useNow()) === 'live';
  return (
    <article className={compact ? 'hd-hero hd-hero-compact' : 'hd-hero'}>
      <svg className="hd-dots" aria-hidden="true"><defs><pattern id={compact ? 'hd-dot-p' : 'hd-dot-s'} width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" /></pattern></defs><rect width="100%" height="100%" fill={`url(#${compact ? 'hd-dot-p' : 'hd-dot-s'})`} /></svg>
      <div className="hd-hero-text">
        <p className="hd-pills"><span className="hd-pill hd-pill-solid">{live ? 'Live now' : 'Coming soon'}</span><span className="hd-pill">{deal.title}</span></p>
        <h3>{deal.discount?.label ?? deal.headline}</h3>
        {!compact && <p className="hd-hero-sub">{deal.closing.text}</p>}
        <Countdown deal={deal} />
        {!compact && (
          <p className="hd-hero-cta">
            <Link to={deal.cta.to} className="hd-btn">{deal.cta.label} <ArrowRight size={18} aria-hidden /></Link>
            <Link to={dealPath(deal)} className="hd-btn-quiet">See the offer</Link>
          </p>
        )}
        {compact && <Link to={dealPath(deal)} className="hd-hero-more" onClick={onNavigate}>See the offer <ArrowRight size={15} aria-hidden /></Link>}
      </div>
      {!compact && (
        <div className="hd-ticket" aria-hidden="true">
          <span className="hd-ticket-back" />
          <span className="hd-ticket-front"><small>Free plan</small><b>$0</b><em>/ forever</em><i /><span>10 audits a month</span><span>All 8 standalone tools</span></span>
          <span className="hd-ticket-seal"><Gift size={26} /></span>
        </div>
      )}
    </article>
  );
}

export const OfferList = ({ compact, onNavigate }: { compact?: boolean; onNavigate?: () => void }) => (
  <ul className={compact ? 'hd-list' : 'hd-grid'}>{STORE_OFFERS.map((o) => <li key={o.title}><OfferCard offer={o} compact={compact} onNavigate={onNavigate} /></li>)}</ul>
);
