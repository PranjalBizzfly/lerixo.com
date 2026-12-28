// Shared building blocks for public pages, so every marketing/resources page uses the same
// hero, section spacing and section heading (one design system).
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { RevealWords, type HeadlineEffect } from '../ui/reveal';
import { cn } from '../../lib/cn';
import { PageScene } from '../scene3d/PageScene';

const PLATFORM = ['/features', '/modules', '/monitoring', '/reports', '/alerts', '/ai', '/api', '/integrations', '/security', '/team-collaboration', '/solutions'];
const RESOURCES = ['/resources', '/blog', '/faq', '/community', '/changelog', '/roadmap', '/status'];
const COMPANY = ['/about', '/customers', '/careers', '/press', '/partners', '/enterprise', '/demo'];
const under = (path: string, roots: string[]) => roots.some((r) => path === r || path.startsWith(`${r}/`));

/** Each area of the site gets its own headline animation (styles.css → "Headline effects"). */
export function headlineEffectFor(path: string): HeadlineEffect {
  if (path === '/pricing') return 'track';
  if (path === '/contact') return 'underline';
  if (path === '/how-it-works') return 'zoom';
  if (under(path, ['/tools'])) return 'wipe';
  if (under(path, PLATFORM)) return 'rise';
  if (under(path, RESOURCES)) return 'mask';
  if (under(path, COMPANY)) return 'split';
  return 'words';
}

export const Hero = ({ eyebrow, title, subtitle, children, accent, effect }: { eyebrow?: string; title: ReactNode; subtitle?: ReactNode; children?: ReactNode; accent?: string; effect?: HeadlineEffect }) => {
  const { pathname } = useLocation();
  return (
    <section className="wt-container pt-10 sm:pt-14 pb-10 grid items-center gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10">
      <div className="min-w-0 max-w-4xl">
        {eyebrow && <div data-reveal="fade" className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-ink mb-3">{eyebrow}</div>}
        {typeof title === 'string'
          ? <RevealWords as="h1" text={title} accent={accent} effect={effect ?? headlineEffectFor(pathname)} className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.08]" />
          : <h1 data-reveal="up" className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.08]">{title}</h1>}
        {subtitle && <p data-reveal="fade" data-delay="200" className="text-base sm:text-lg text-body mt-4 leading-relaxed">{subtitle}</p>}
        {children && <div data-reveal="up" data-delay="300" className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
      <PageScene />
    </section>
  );
};
export const SectionHead = ({ eyebrow, title, text, id, accent, effect, center }: { eyebrow: string; title: string; text?: string; id?: string; accent?: string; effect?: HeadlineEffect; center?: boolean }) => (
  <div className={cn('max-w-3xl mb-8', center && 'mx-auto text-center')}>
    <div data-reveal="fade" className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-ink mb-2">{eyebrow}</div>
    <RevealWords as="h2" id={id} text={title} accent={accent} effect={effect} className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink scroll-mt-24" />
    {text && <p data-reveal="fade" data-delay="100" className="mt-2 text-body">{text}</p>}
  </div>
);
export const Section = ({ children, className }: { children: ReactNode; className?: string }) => <section className={cn('wt-container pb-14 sm:pb-16', className)}>{children}</section>;
