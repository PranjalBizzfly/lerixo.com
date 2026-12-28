import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FeaturedDeal, OfferList, useFeaturedDeal } from './OfferParts';

export function DealsPopup({ onClose }: { onClose: () => void }) {
  const card = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const deal = useFeaturedDeal();

  // Focus moves in and is kept inside; Escape closes; the page behind does not scroll.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const { overflow } = root.style;
    const { paddingRight } = document.body.style;
    const bar = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    if (bar > 0) document.body.style.paddingRight = `${bar}px`; // stops the page jumping when the scrollbar goes
    card.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { closeRef.current(); return; }
      if (e.key !== 'Tab' || !card.current) return;
      const items = card.current.querySelectorAll<HTMLElement>('a[href], button');
      const first = items[0], last = items[items.length - 1], at = document.activeElement;
      if (e.shiftKey && (at === first || at === card.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      root.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      before?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <div className="hw-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={card} className="hw-modal" role="dialog" aria-modal="true" aria-labelledby="hw-deals-title" aria-describedby="hw-deals-sub" tabIndex={-1}>
        <button type="button" className="hw-x hw-modal-x" onClick={onClose} aria-label="Close deals popup"><X size={18} aria-hidden /></button>
        <div>
          <span className="hw-badge">Limited Time</span>
          <h2 id="hw-deals-title">Current Deals &amp; Offers</h2>
          <p id="hw-deals-sub" className="hw-sub">A few ways to save on your next order.</p>
        </div>
        {deal && <FeaturedDeal deal={deal} compact onNavigate={onClose} />}
        <OfferList compact onNavigate={onClose} />
        <Link to="#shop" className="hd-btn hw-cta" onClick={onClose}>Shop Deals Now <ArrowRight size={18} aria-hidden /></Link>
        <button type="button" className="hw-later" onClick={onClose}>No thanks, maybe later</button>
      </div>
    </div>
  );
}
