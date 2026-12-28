import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { LerixoLogo } from '../../components/brand';
import { FooterDeals } from '../../components/deals/FooterDeals';

/* Footer used only on /lerixo. Every link points at a section on this page or an existing route.
   Social icons are intentionally absent: the site has no configured social profile URLs yet. */

type L = { label: string; href: string };
export const LERIXO_FOOTER_COLS: { title: string; links: L[] }[] = [
  { title: 'Product', links: [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Integrations', href: '#integrations' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Audit Modules', href: '/modules' },
  ] },
  { title: 'Company', links: [
    { label: 'About Lerixo', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Recognition', href: '/recognition' },
  ] },
  { title: 'Resources', links: [
    { label: 'Blog', href: '/blog' },
    { label: 'FAQs', href: '#faq' },
    { label: 'Documentation', href: '/docs' },
    { label: 'Standalone Tools', href: '/tools' },
  ] },
  { title: 'Legal', links: [
    { label: 'Privacy Policy', href: '/legal/privacy' },
    { label: 'Terms of Service', href: '/legal/terms' },
    { label: 'Cookie Policy', href: '/legal/cookies' },
    { label: 'Fair Price Guarantee', href: '/pricing/fair-price-guarantee' },
  ] },
];

const toSection = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
  const el = document.getElementById(hash.slice(1));
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', hash);
};

export function LerixoFooter() {
  return (
    <footer className="l7f" aria-labelledby="l7f-title">
      <div className="l7f-glow" aria-hidden="true" />
      <div className="lpx-container l7f-in">
        <div className="l7f-top">
          <div className="l7f-brand">
            <a href="#top" className="l7f-logo" onClick={(e) => toSection(e, '#top')} aria-label="Lerixo, back to top">
              <LerixoLogo darkText={false} />
            </a>
            <p id="l7f-title" className="l7f-tagline">Website audits, monitoring &amp; reports.</p>
            <p className="l7f-desc">
              20 audit modules and 8 inspection tools in one dashboard for every site you run, with monitoring, severity alerts
              and shareable reports.
            </p>
            <div className="l7f-actions">
              <Link className="l7-btn l7-btn-primary" to="/signup">Get Started Free</Link>
              <Link className="l7-btn l7-btn-ghost" to="/login">Sign In</Link>
            </div>
          </div>

          <nav className="l7f-cols" aria-label="Lerixo footer">
            {LERIXO_FOOTER_COLS.map((c) => (
              <div key={c.title} className="l7f-col">
                <h3>{c.title}</h3>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.href.startsWith('#') ? (
                        <a href={l.href} onClick={(e) => toSection(e, l.href)}>{l.label}</a>
                      ) : (
                        <Link to={l.href}>{l.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14"><FooterDeals row /></div>

        <div className="l7f-bar">
          <p>© {new Date().getFullYear()} Lerixo. All rights reserved.</p>
          <div className="l7f-bar-links">
            <Link to="/">Main Website</Link>
            <Link to="/#footer-sitemap-title">All Pages</Link>
            <a href="#top" onClick={(e) => toSection(e, '#top')}>Back To Top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
