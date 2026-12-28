// "Current Deals & Offers" on the home page: the seasonal offer as a banner, then the always-on offers as cards.
// Hidden when there is nothing to show. data-kb-skip: the chatbot reads the offers from deals.ts, not from this text.
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DEALS_PATH, STORE_OFFERS } from '../../content/deals';
import { FeaturedDeal, OfferList, useFeaturedDeal } from './OfferParts';
import './homeWidgets.css';

export function HomeDeals() {
  const deal = useFeaturedDeal();
  if (!deal && !STORE_OFFERS.length) return null;
  return (
    <section id="deals" data-kb-skip aria-labelledby="home-deals-title" className="hd wt-container pb-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <span data-reveal="fade" className="mb-2 inline-block rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-ink">Save now</span>
          <h2 id="home-deals-title" data-reveal="up" className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Current Deals &amp; Offers</h2>
        </div>
        <Link to={DEALS_PATH} className="hd-link">All deals and offers <ArrowRight size={16} aria-hidden /></Link>
      </div>
      {deal && <div data-reveal="up"><FeaturedDeal deal={deal} /></div>}
      {STORE_OFFERS.length > 0 && (
        <>
          <h3 className="sr-only">Offers you can use now</h3>
          <OfferList />
        </>
      )}
    </section>
  );
}
