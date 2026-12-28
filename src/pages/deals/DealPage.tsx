import { Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, Bell, Check, Clock, Gauge, Info, Link2, Lock, MousePointerClick, Phone, Repeat, Server, Share2, Zap, type LucideIcon } from 'lucide-react';
import type { PageDef } from '../../routes/types';
import { PLANS } from '../../content/catalog';
import { DEALS_PATH, DEALS_TITLE, dealBySlug, dealFaqs, dealPath, dealStatus, dealTerms, dealWindow, type Deal, type DealIcon, type DealScene as Scene, type DealStatus } from '../../content/deals';
import { Section, SectionHead } from '../../components/marketing/Page';
import { Blocks } from '../../components/content/Blocks';
import { Badge, ButtonLink } from '../../components/ui/core';
import { Breadcrumbs, usePageMeta } from '../../components/ui/page';
import { CurrentDeals, StatusPill } from '../../components/deals/DealCard';
import { DealScene } from '../../components/deals/DealScene';
import { FlipCard, Magnetic } from '../../components/deals/DealMotion';
import { useNow } from '../../components/deals/useDeals';
import { balancedGrid } from '../../lib/grid';
import { cn } from '../../lib/cn';

const ICONS: Record<DealIcon, LucideIcon> = { link: Link2, lock: Lock, bell: Bell, zap: Zap, chart: Gauge, clock: Clock, phone: Phone, cursor: MousePointerClick, server: Server, share: Share2, repeat: Repeat };
/** How the benefit cards arrive, so each offer page moves differently. */
const ENTRANCE: Record<Scene, string> = { gift: 'up', calendar: 'left', envelope: 'scale', tickets: 'right' };

function Countdown({ deal, status }: { deal: Deal; status: DealStatus }) {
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

const noticeFor = (deal: Deal, status: DealStatus) =>
  status === 'ended' ? 'This offer has ended. The published plan prices apply.'
    : deal.discount ? `${deal.discount.label}. ${deal.discount.terms}`
      : 'No discount has been confirmed for this offer. The published plan prices apply until one is shown here.';

export default function DealPage({ def }: { def: PageDef }) {
  const deal = dealBySlug((def.props as { slug: string }).slug)!;
  const status = dealStatus(deal, useNow());
  usePageMeta({ title: deal.title, description: deal.summary, path: dealPath(deal) });
  const benefits = balancedGrid(deal.deliverables.length, { max: 4 });
  return (
    <MotionConfig reducedMotion="user">
      <article key={deal.slug}>
        <div className="wt-container dl-crumbs pt-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Pricing', to: '/pricing' }, { label: DEALS_TITLE, to: DEALS_PATH }, { label: deal.title }]} />
        </div>

        <section className="wt-container grid items-center gap-10 pb-16 pt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3"><StatusPill status={status} /><span className="text-sm text-body">{dealWindow(deal)}</span></div>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">{deal.title}</h1>
            <p className="mt-3 text-xl font-semibold leading-snug text-brand-ink">{deal.headline}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body sm:text-lg">{deal.summary}</p>
            <p className="mt-5 flex max-w-xl items-start gap-2.5 rounded-xl border border-line bg-surface p-3.5 text-sm text-ink"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" aria-hidden />{noticeFor(deal, status)}</p>
            <div className="mt-6"><Countdown deal={deal} status={status} /></div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Magnetic><ButtonLink to={deal.cta.to} size="lg" className="dl-cta">{deal.cta.label} <ArrowRight className="h-4 w-4" /></ButtonLink></Magnetic>
              <ButtonLink to="#terms" size="lg" variant="secondary">Read the terms</ButtonLink>
            </div>
          </div>
          <DealScene deal={deal} />
        </section>

        <Section>
          <SectionHead id="terms" eyebrow="Terms" title="Terms and eligibility" text="Select a card to turn it over and read the exact terms." />
          <div data-reveal-stagger="up" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dealTerms(deal).map((t) => <div key={t.label}><FlipCard term={t} /></div>)}
          </div>
        </Section>

        <Section>
          <SectionHead eyebrow="Included" title="What to check with Lerixo" text="These features are part of the published product, with or without an offer." />
          <div data-reveal-stagger={ENTRANCE[deal.scene]} className={benefits.container}>
            {deal.deliverables.map((b, i) => {
              const Icon = ICONS[b.icon];
              return (
                <div key={b.title} className={benefits.item(i)}>
                  <Link to={b.to} className="wt-card wt-focus flex h-full flex-col rounded-2xl border border-line bg-surface p-5">
                    <span className="flex items-center justify-between gap-2">
                      <span className="wt-card-icon flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand-ink"><Icon className="h-5 w-5" aria-hidden /></span>
                      {b.plan && <Badge>{b.plan} plan</Badge>}
                    </span>
                    <h3 className="mt-4 font-bold text-ink">{b.title}</h3>
                    <span className="mt-1 text-sm leading-relaxed text-body">{b.text}</span>
                  </Link>
                </div>
              );
            })}
          </div>
        </Section>

        <Section>
          <SectionHead eyebrow="Plans" title="Which plan fits" text="Published monthly prices." />
          <div data-reveal-stagger="up" className="grid gap-4 md:grid-cols-3">
            {PLANS.map((p) => (
              <div key={p.name} className={cn('rounded-2xl border bg-surface p-6', p.name === deal.plan ? 'border-brand' : 'border-line')}>
                <div className="flex items-center justify-between gap-2"><h3 className="text-lg font-bold text-ink">{p.name}</h3>{p.name === deal.plan && <Badge tone="brand">Suggested</Badge>}</div>
                <p className="mt-2"><span className="text-3xl font-extrabold text-ink">{p.price}</span> <span className="text-sm text-muted">{p.period}</span></p>
                <ul className="mt-4 space-y-2 text-sm text-body">{p.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" aria-hidden />{f}</li>)}</ul>
              </div>
            ))}
          </div>
          <Link to="/pricing#compare" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:underline">Compare every feature <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </Section>

        <Section>
          <SectionHead center eyebrow="FAQ" title="Frequently asked questions" />
          <div className="max-w-3xl mx-auto"><Blocks blocks={[{ type: 'faq', items: dealFaqs(deal) }]} variant="marketing" /></div>
        </Section>

        <Section>
          <div data-reveal="scale" className="flex flex-col gap-6 rounded-3xl border border-brand/30 bg-brand-soft p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div><h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{deal.closing.title}</h2><p className="mt-2 text-ink">{deal.closing.text}</p></div>
            <div className="flex flex-wrap gap-3">
              <Magnetic><ButtonLink to={deal.cta.to} size="lg" className="dl-cta">{deal.cta.label}</ButtonLink></Magnetic>
              <ButtonLink to="/pricing" size="lg" variant="secondary">See pricing</ButtonLink>
            </div>
          </div>
        </Section>

        <Section>
          <SectionHead eyebrow="More" title="Other live and upcoming offers" />
          <CurrentDeals except={deal.slug} />
          <ButtonLink to={DEALS_PATH} variant="secondary" className="mt-6">See All Offers</ButtonLink>
        </Section>
      </article>
    </MotionConfig>
  );
}
