import { Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Hero, Section, SectionHead } from '../../components/marketing/Page';
import { Breadcrumbs, usePageMeta } from '../../components/ui/page';
import { ButtonLink } from '../../components/ui/core';
import { DealGrid } from '../../components/deals/DealCard';
import { Magnetic } from '../../components/deals/DealMotion';
import { useCurrentDeals } from '../../components/deals/useDeals';
import { DEALS_PATH, DEALS_TITLE } from '../../content/deals';

/** /pricing/deals_and_offers: every live and upcoming offer, from src/content/deals.ts. */
export default function DealsHubPage() {
  const { live, upcoming } = useCurrentDeals();
  usePageMeta({ title: DEALS_TITLE, description: 'Live and upcoming Lerixo offers, with dates and full terms for each one.', path: DEALS_PATH });
  return (
    <MotionConfig reducedMotion="user">
      <div className="wt-container dl-crumbs pt-6"><Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Pricing', to: '/pricing' }, { label: DEALS_TITLE }]} /></div>
      <Hero title={DEALS_TITLE} subtitle="What is live now and what is coming next. Each offer has its own page with its dates and full terms.">
        <Magnetic><ButtonLink to="/pricing" size="lg" className="dl-cta">Compare plans</ButtonLink></Magnetic>
        <ButtonLink to="/contact/sales" size="lg" variant="secondary">Ask sales</ButtonLink>
      </Hero>
      <Section>
        <SectionHead id="live" eyebrow="Live" title="Live now" />
        {live.length ? <DealGrid deals={live} /> : (
          <p className="rounded-2xl border border-line bg-surface p-6 text-body">No offer is live today. The published prices on the <Link to="/pricing" className="font-semibold text-brand-ink underline underline-offset-4">pricing page</Link> apply.</p>
        )}
      </Section>
      {upcoming.length > 0 && (
        <Section>
          <SectionHead id="upcoming" eyebrow="Upcoming" title="Coming next" />
          <DealGrid deals={upcoming} />
        </Section>
      )}
    </MotionConfig>
  );
}
