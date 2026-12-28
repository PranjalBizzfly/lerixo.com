import { Link } from 'react-router-dom';
import { DEALS_PATH, DEALS_TITLE, FOOTER_MAX, dealPath, type Deal } from '../../content/deals';
import { useCurrentDeals } from './useDeals';
import './deals.css';

const Group = ({ status, deals }: { status: 'live' | 'upcoming'; deals: Deal[] }) => deals.length === 0 ? null : (
  <div>
    <h4 className="dl-foot-sub" data-status={status}>{status === 'live' ? 'Live now' : 'Upcoming'}</h4>
    <ul className="text-[13px] text-left space-y-2.5">
      {deals.map((d) => <li key={d.slug}><Link to={dealPath(d)} data-footer-deal={status} className="wt-sitemap-link wt-focus rounded-sm">{d.name}</Link></li>)}
    </ul>
  </div>
);

/** Footer block: up to 2 live and 3 upcoming offers. `row` lays the groups side by side (Lerixo page footer). */
export function FooterDeals({ row = false }: { row?: boolean }) {
  const { live, upcoming } = useCurrentDeals();
  return (
    <nav aria-label={DEALS_TITLE} data-footer-deals>
      <h3 className="wt-footer-head">{DEALS_TITLE}</h3>
      <div className={row ? 'flex flex-wrap items-start gap-x-14 gap-y-5' : 'space-y-4'}>
        <Group status="live" deals={live.slice(0, FOOTER_MAX.live)} />
        <Group status="upcoming" deals={upcoming.slice(0, FOOTER_MAX.upcoming)} />
        <Link to={DEALS_PATH} className="dl-foot-all wt-focus">See All Offers</Link>
      </div>
    </nav>
  );
}
