import { useEffect, useState } from 'react';
import { currentDeals } from '../../content/deals';

/** Current time, refreshed every `every` ms, so an open tab moves offers between Upcoming, Live and Ended. */
export function useNow(every = 30_000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), every);
    return () => window.clearInterval(id);
  }, [every]);
  return now;
}

export const useCurrentDeals = () => currentDeals(useNow());
