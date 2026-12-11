import { useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

// Click a logo: a light traces the badge border, the shield redraws and the wordmark shimmers (styles: .wt-logo in styles.css).
// Logos inside links can remount when the click navigates; a logo mounted right after a click plays the animation too.
let lastLogoClick = 0;

export const WebsiteTesterLogo = ({ darkText = true, compact = false }: { darkText?: boolean; compact?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const play = () => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('is-running');
    void el.offsetWidth; // restart the CSS animation on repeated clicks
    el.classList.add('is-running');
  };
  useEffect(() => { if (Date.now() - lastLogoClick < 500) play(); }, []);
  return (
    <div ref={ref} className="wt-logo"
      onClick={() => { lastLogoClick = Date.now(); play(); }}
      onAnimationEnd={(e) => { if (e.animationName === 'wt-logo-shimmer' || (compact && e.animationName === 'wt-logo-border')) ref.current?.classList.remove('is-running'); }}>
      <div className="wt-logo-badge">
        <svg className="wt-logo-trace" viewBox="0 0 44 44" fill="none" aria-hidden>
          <rect className="wt-logo-trace-rect" x="2" y="2" width="40" height="40" rx="11" stroke="#6EE7B7" strokeWidth="2.2" />
        </svg>
        <svg className="wt-logo-svg" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path className="wt-logo-shield" d="M12 2.2L4.2 5.6V11.5C4.2 16.7 7.5 21.5 12 22.8C16.5 21.5 19.8 16.7 19.8 11.5V5.6L12 2.2Z" stroke="#2EE59D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.4 12.3L10.8 14.7L15.6 9.8" stroke="#2EE59D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {!compact && <span className={`wt-logo-word ${darkText ? 'text-ink' : 'wt-logo-word-light text-white'}`}>Website Tester</span>}
    </div>
  );
};

// Theme lives on <html data-theme> (set before paint in index.html) and in localStorage.
const getTheme = () =>
  typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

export const ThemeToggle = ({ className = '' }: { className?: string }) => {
  const [theme, setTheme] = useState(getTheme);
  const next = theme === 'dark' ? 'light' : 'dark';
  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('wt-theme', next); } catch { /* storage unavailable */ }
    setTheme(next);
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={`wt-btn h-9 w-9 shrink-0 rounded-full border border-line-strong bg-surface text-brand-ink shadow-xs flex items-center justify-center hover:border-brand/60 hover:bg-brand-soft transition-colors ${className}`}
    >
      {theme === 'light' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
};

const SOCIALS = [
  { name: 'Facebook', path: 'M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z' },
  { name: 'LinkedIn', path: 'M6.5 8.5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM5 10h3v9H5v-9zm5 0h2.9v1.2h.1c.4-.8 1.4-1.5 2.9-1.5 3.1 0 3.6 2 3.6 4.7V19h-3v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1V19h-3v-9z' },
  { name: 'X (Twitter)', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
  { name: 'YouTube', path: 'M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.2 5 12 5 12 5s-4.2 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.8.8 2.2.9 1.6.1 6.8.2 6.8.2s4.2 0 7-.1c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5c0-1.6-.2-3.2-.2-3.2zM10 14.5v-5l5 2.5-5 2.5z' },
];

/** Social profile URLs are not configured yet, so these render as disabled placeholders. */
export const SocialIconButtons = () => (
  <div className="flex items-center gap-2.5">
    {SOCIALS.map((s) => (
      <span
        key={s.name}
        role="img"
        aria-label={`${s.name} (link not configured)`}
        title={`${s.name}: profile link not configured yet`}
        className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 text-slate-400 flex items-center justify-center"
      >
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden><path d={s.path} /></svg>
      </span>
    ))}
  </div>
);
