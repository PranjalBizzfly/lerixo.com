import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Dash } from './Dashboards';
import { dealPath } from '../../content/deals';
import { useCurrentDeals } from '../../components/deals/useDeals';

// Shown once per browser session, about 0.7 s after the /lerixo page loads. Closing it reveals the page underneath.
const KEY = 'lx-promo-dismissed';
const EASE = [0.22, 1, 0.36, 1] as const;

const remember = () => { try { sessionStorage.setItem(KEY, '1'); } catch { /* storage blocked: popup may show again */ } };

/** The Lerixo shield mark (same drawing as the site logo). */
export const LxMark = ({ small = false }: { small?: boolean }) => (
  <span className={`l7-mark${small ? ' l7-mark-sm' : ''}`} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.2L4.2 5.6V11.5C4.2 16.7 7.5 21.5 12 22.8C16.5 21.5 19.8 16.7 19.8 11.5V5.6L12 2.2Z" /><path d="M8.4 12.3L10.8 14.7L15.6 9.8" /></svg>
  </span>
);

/** Renders fixed overlays on <body>, so the page-enter transform cannot shift them; keeps the .lx-page colour tokens. */
export function LxPortal({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(<div className="lx-page l7 l3 lx-portal">{children}</div>, document.body);
}

export function PromoPopup({ onExplore }: { onExplore: () => void }) {
  const [open, setOpen] = useState(false);
  const { live, upcoming } = useCurrentDeals();
  const deal = live[0] ?? upcoming[0];
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === '1'; } catch { /* treat as not seen */ }
    if (seen) return;
    const t = window.setTimeout(() => {
      lastFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    }, 700);
    return () => window.clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    remember();
    setOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  // Scroll lock, Escape to close, focus trap.
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const f = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab' || !cardRef.current) return;
      const items = cardRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || !cardRef.current.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !cardRef.current.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(f);
    };
  }, [open, close]);

  return (
    <LxPortal>
    <AnimatePresence>
      {open && (
        <motion.div
          className="l7-pop-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.3 }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}
        >
          <motion.div
            ref={cardRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="l7-pop-title"
            aria-describedby="l7-pop-desc"
            className="l7-pop"
            initial={{ opacity: 0, y: reduced ? 0 : 28, scale: reduced ? 1 : 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduced ? 0 : 16, scale: reduced ? 1 : 0.98 }}
            transition={{ duration: reduced ? 0.01 : 0.5, ease: EASE }}
          >
            <button ref={closeRef} type="button" className="l7-pop-close" onClick={close} aria-label="Close and view the Lerixo page">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>

            <div className="l7-pop-visual" aria-hidden="true">
              <div className="l7-pop-glow" />
              <div className="l7-pop-shot">
                <div className="l7-chrome"><i /><i /><i /><span>Lerixo · Audit overview (illustration)</span></div>
                <Dash kind="overview" />
              </div>
              <div className="l7-pop-chip l7-pop-chip-a"><b>20 audit modules</b> · 8 tools</div>
              <div className="l7-pop-chip l7-pop-chip-b"><span className="l7-dot" /> Health score 0–100</div>
            </div>

            <div className="l7-pop-body">
              <div className="l7-pop-brand">
                <LxMark />
                <span>Lerixo</span>
                <em>Website Audits</em>
              </div>
              <h2 id="l7-pop-title" className="l7-pop-title">
                Catch website issues <span className="lpx-grad-text">before your users do.</span>
              </h2>
              <p id="l7-pop-desc" className="l7-pop-desc">
                Run 20 audit modules on any site, see every finding ranked by severity, watch your domains with uptime, SSL and DNS
                monitors, and share reports with your team or clients.
              </p>
              <ul className="l7-pop-points">
                <li>20 audit modules</li>
                <li>5 severity levels</li>
                <li>PDF, JSON &amp; CSV reports</li>
              </ul>
              <div className="l7-pop-actions">
                <button type="button" className="l7-btn l7-btn-primary" onClick={() => { close(); onExplore(); }}>
                  Explore Lerixo
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
                <Link className="l7-btn l7-btn-ghost" to="/signup" onClick={remember}>Start Free</Link>
              </div>
              {deal && (
                <p className="l7-pop-note">
                  {live.length ? 'Live now' : 'Upcoming'}: <Link to={dealPath(deal)} onClick={remember} style={{ color: 'var(--ink-primary)', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 3 }}>{deal.title}</Link>
                </p>
              )}
              <p className="l7-pop-note">Free plan: $0 forever · Close to view the full page</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </LxPortal>
  );
}
