import type { Deal, DealStatus } from '../../content/deals';
import { useNow } from './useDeals';

/** Time to the end of a live offer, or to the start of an upcoming one. */
export function Countdown({ deal, status }: { deal: Deal; status: DealStatus }) {
  const now = useNow(1000);
  if (status === 'ended') return null;
  const left = Math.max(0, Date.parse(status === 'live' ? deal.endsAt : deal.startsAt) - now);
  const s = Math.floor(left / 1000);
  const parts: [string, number][] = [['days', Math.floor(s / 86400)], ['hours', Math.floor(s / 3600) % 24], ['min', Math.floor(s / 60) % 60], ['sec', s % 60]];
  return (
    <div>
      <p className="text-[13px] font-semibold text-body">{status === 'live' ? 'Ends in' : 'Starts in'}</p>
      <div role="timer" aria-live="off" className="mt-2 grid max-w-sm grid-cols-4 gap-2">
        {parts.map(([label, n]) => (
          <div key={label} className="rounded-xl border border-line bg-surface py-2.5 text-center">
            <div className="text-2xl font-extrabold tabular-nums text-ink">{String(n).padStart(2, '0')}</div>
            <div className="text-[11px] text-muted">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
