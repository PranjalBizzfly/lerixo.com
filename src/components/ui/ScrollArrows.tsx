// Floating "top" and "bottom" arrows on the right edge of every page (mounted once in AppRoutes).
// Glass capsule with a slowly rotating emerald border, a progress ring around each arrow and a live percentage.
// Hidden when the page is too short to scroll; each arrow dims when you are already at that end.
// Styles: the "Scroll arrows" block in styles.css.
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { cn } from '../../lib/cn';

const EDGE = 80; // px from the top/bottom that counts as "already there"
const R = 21; // progress ring radius (in a 46×46 box)
const CIRC = 2 * Math.PI * R;

const smooth = (): ScrollBehavior =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

export function ScrollArrows() {
  const [flags, setFlags] = useState({ scrollable: false, atTop: true, atBottom: false });
  const upRingRef = useRef<SVGCircleElement>(null);
  const downRingRef = useRef<SVGCircleElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    let lastPct = -1;
    const read = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const scrollable = max > 200;
      const atTop = y < EDGE;
      const atBottom = y > max - EDGE;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      const pct = Math.round(progress * 100);
      if (pct !== lastPct) {
        lastPct = pct;
        if (upRingRef.current) upRingRef.current.style.strokeDashoffset = String(CIRC * (1 - progress));
        if (downRingRef.current) downRingRef.current.style.strokeDashoffset = String(CIRC * progress);
        if (pctRef.current) pctRef.current.textContent = String(pct);
      }
      setFlags((s) => (s.scrollable === scrollable && s.atTop === atTop && s.atBottom === atBottom ? s : { scrollable, atTop, atBottom }));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // Lazy-loaded pages and expanding FAQs change the page height without a scroll event.
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    ro?.observe(document.body);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ro?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = () => window.scrollTo({ top: 0, behavior: smooth() });
  const toBottom = () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: smooth() });
  const tab = flags.scrollable ? 0 : -1;

  return (
    <div className={cn('wt-sa fixed right-4 sm:right-6 bottom-4 sm:bottom-6 z-50', flags.scrollable && 'is-on')} aria-hidden={!flags.scrollable || undefined}>
      <div className="wt-sa-inner">
        <button type="button" onClick={toTop} disabled={flags.atTop} aria-label="Scroll to top" title="Back to top" tabIndex={tab} className="wt-sa-btn wt-sa-up">
          <svg viewBox="0 0 46 46" className="wt-sa-ring" aria-hidden>
            <circle cx="23" cy="23" r={R} className="wt-sa-ring-track" />
            <circle ref={upRingRef} cx="23" cy="23" r={R} className="wt-sa-ring-fill" strokeDasharray={CIRC} strokeDashoffset={CIRC} />
          </svg>
          <span className="wt-sa-core"><ArrowUp className="w-4 h-4 stroke-[2.75]" /></span>
        </button>
        <span className="wt-sa-pct" aria-hidden><span ref={pctRef}>0</span><small>%</small></span>
        <button type="button" onClick={toBottom} disabled={flags.atBottom} aria-label="Scroll to bottom" title="Go to bottom" tabIndex={tab} className={cn('wt-sa-btn wt-sa-down', flags.atTop && 'is-hint')}>
          <svg viewBox="0 0 46 46" className="wt-sa-ring" aria-hidden>
            <circle cx="23" cy="23" r={R} className="wt-sa-ring-track" />
            <circle ref={downRingRef} cx="23" cy="23" r={R} className="wt-sa-ring-fill" strokeDasharray={CIRC} strokeDashoffset={0} />
          </svg>
          <span className="wt-sa-core"><ArrowDown className="w-4 h-4 stroke-[2.75]" /></span>
        </button>
      </div>
    </div>
  );
}
