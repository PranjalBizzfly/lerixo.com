// Single source of truth for Deals & Offers. Everything that shows an offer reads this file:
// the footer block, the Pricing menu, the Pricing page section, /pricing/deals_and_offers,
// every offer page, the /lerixo popup strip and the route registry.
//
// To add an offer: add one entry to DEALS. Its page, route and links appear by themselves.
// Status is never typed by hand: it comes from the dates (see dealStatus), so an offer moves from
// Upcoming to Live to Ended on its own and can never be listed twice.
//
// OWNER ACTION NEEDED: no discount has been approved for any offer. While `discount` is null, every page says
// so and shows the published plan prices. Only fill it in once the terms are confirmed. Never guess it.
import type { FaqItem } from './faqs/types';
import type { PlanName } from './plans';
import { PLANS } from './catalog';

export const DEALS_PATH = '/pricing/deals_and_offers';
export const DEALS_TITLE = 'Deals & Offers';

export type DealStatus = 'live' | 'upcoming' | 'ended';
/** Hero artwork, matched to the occasion (components/deals/DealScene.tsx). */
export type DealScene = 'gift' | 'calendar' | 'envelope' | 'tickets';
export type DealIcon = 'link' | 'lock' | 'bell' | 'zap' | 'chart' | 'clock' | 'phone' | 'cursor' | 'server' | 'share' | 'repeat';

export type Deal = {
  /** snake_case; becomes the last part of the URL. */
  slug: string;
  title: string;
  /** Short label for the footer and breadcrumbs. */
  name: string;
  badge: string;
  scene: DealScene;
  /** First moment the offer is live (UTC). */
  startsAt: string;
  /** First moment the offer is over (UTC, exclusive). */
  endsAt: string;
  /** Approved price reduction, or null while none is confirmed. */
  discount: { label: string; terms: string } | null;
  /** Plan the offer page highlights. */
  plan: PlanName;
  headline: string;
  summary: string;
  deliverables: { title: string; text: string; icon: DealIcon; to: string; plan?: PlanName }[];
  faqs: FaqItem[];
  cta: { label: string; to: string };
  closing: { title: string; text: string };
};

export const DEALS: Deal[] = [
  {
    slug: 'christmas_offer', title: 'Christmas Offer', name: 'Christmas', badge: 'Christmas', scene: 'gift',
    startsAt: '2026-12-01T00:00:00Z', endsAt: '2026-12-31T00:00:00Z',
    discount: null, plan: 'Pro',
    headline: 'A website that works while you are on holiday.',
    summary: 'December brings more visitors, more last-minute edits and fewer people at their desks. Check the pages that matter, then let alerts watch the rest.',
    deliverables: [
      { title: 'Gift guide links', text: 'Link Checker sorts up to 60 links into OK, redirect, slow or broken.', icon: 'link', to: '/tools/link-checker', plan: 'Free' },
      { title: 'Certificate expiry', text: 'The SSL / TLS tool shows when your certificate runs out, before visitors see a warning.', icon: 'lock', to: '/tools/ssl-tls', plan: 'Free' },
      { title: 'Alerts while you are away', text: 'Severity alerts and a daily digest bring problems to you.', icon: 'bell', to: '/alerts', plan: 'Pro' },
      { title: 'Quick page check', text: 'Response time, page weight and the top findings for any URL.', icon: 'zap', to: '/tools/quick-check', plan: 'Free' },
    ],
    faqs: [
      { q: 'How can I find out about problems while the office is closed?', a: 'Severity alerts and a daily digest, listed on the Pro plan, send problems to you instead of waiting for someone to look.' },
      { q: 'What happens if my certificate expires over Christmas?', a: 'Visitors would see a browser warning and many would leave. Check the expiry date now with the free SSL / TLS tool.' },
      { q: 'Can I give Lerixo as a gift?', a: 'Gift subscriptions are not a published option. You can share a report with someone using a share link instead.' },
    ],
    cta: { label: 'Start free', to: '/signup' },
    closing: { title: 'Check your site before you switch off', text: 'The Free plan includes 1 project, 10 audits a month and all 8 standalone tools.' },
  },
  {
    slug: 'new_year_offer', title: 'New Year Offer', name: 'New Year', badge: 'New Year', scene: 'calendar',
    startsAt: '2026-12-31T00:00:00Z', endsAt: '2027-01-08T00:00:00Z',
    discount: null, plan: 'Pro',
    headline: 'A website resolution you can keep.',
    summary: 'Most website resolutions fail because someone has to remember to check. Set a baseline in January, then let scheduled audits do the remembering.',
    deliverables: [
      { title: 'Set a baseline', text: 'Run your first audit and compare every later audit against it.', icon: 'chart', to: '/docs/getting-started/first-audit' },
      { title: 'Make it regular', text: 'Scheduled audits run on their own, so the habit does not depend on memory.', icon: 'repeat', to: '/docs/guides/scheduled-audits' },
      { title: 'Update the footer year', text: 'The Custom search module checks your copyright year, which is easy to forget in January.', icon: 'clock', to: '/modules/customSearch', plan: 'Pro' },
    ],
    faqs: [
      { q: 'What is a good first check for the new year?', a: 'Run a full audit to set a baseline, then fix the critical issues first. Do not forget the copyright year in your footer.' },
      { q: 'How do I make website checks a regular habit?', a: 'Use scheduled audits so checks run on their own. The scheduled audits guide in the docs explains how to set one up.' },
      { q: 'Can I start free and upgrade later in the year?', a: 'Yes. You can move from Free to Pro or Enterprise whenever you need more projects, audits or features.' },
    ],
    cta: { label: 'Create your account', to: '/signup' },
    closing: { title: 'Start the year with a baseline audit', text: 'Free includes 1 project and 10 audits a month at no cost.' },
  },
  {
    slug: 'valentines_day_offer', title: 'Valentine’s Day Offer', name: 'Valentine’s Day', badge: 'Valentine’s Day', scene: 'envelope',
    startsAt: '2027-02-08T00:00:00Z', endsAt: '2027-02-15T00:00:00Z',
    discount: null, plan: 'Pro',
    headline: 'Show your website some love.',
    summary: 'Gift shops, florists and restaurants get a short, sharp rush around 14 February. Booking forms, order buttons and contact details have to be right first time.',
    deliverables: [
      { title: 'Contact details', text: 'The Custom search module checks for your real email, phone, address and social links.', icon: 'phone', to: '/modules/customSearch', plan: 'Pro' },
      { title: 'Booking and order buttons', text: 'The Functional & UX module finds broken calls to action.', icon: 'cursor', to: '/modules/functional', plan: 'Pro' },
      { title: 'Gift and menu pages', text: 'Quick Check shows how heavy a page is and how fast it responds.', icon: 'zap', to: '/tools/quick-check', plan: 'Free' },
    ],
    faqs: [
      { q: 'My business is busiest in February. What matters most?', a: 'Booking and order buttons that work, contact details that are correct and pages that load quickly on mobile. Fix those before anything else.' },
      { q: 'Can Lerixo check my contact details are correct?', a: 'The Custom search module, part of the 20 audit modules listed on Pro, checks for your real email, phone, address and social links.' },
      { q: 'Is the Free plan enough for one small shop?', a: 'For occasional checks on one site, often yes. Free covers 1 project and 10 audits a month, and Pro adds the full set of audit modules.' },
    ],
    cta: { label: 'Create a free account', to: '/signup' },
    closing: { title: 'Make sure customers can reach you', text: 'Start free with 1 project and 10 audits a month.' },
  },
  {
    slug: 'easter_offer', title: 'Easter Offer', name: 'Easter', badge: 'Easter', scene: 'tickets',
    startsAt: '2027-03-22T00:00:00Z', endsAt: '2027-03-30T00:00:00Z',
    discount: null, plan: 'Pro',
    headline: 'Launch the campaign, then enjoy the long weekend.',
    summary: 'Easter often means a landing page, a newsletter and a four-day weekend. Check all three before the break.',
    deliverables: [
      { title: 'Campaign landing pages', text: 'Link Checker confirms every link on the page goes somewhere.', icon: 'link', to: '/tools/link-checker', plan: 'Free' },
      { title: 'Newsletter deliverability', text: 'DNS Records checks SPF and DMARC before the Easter email goes out.', icon: 'server', to: '/tools/dns-records', plan: 'Free' },
      { title: 'Social previews', text: 'Schema Validator shows your Open Graph and X card tags, so shared links look right.', icon: 'share', to: '/tools/schema-validator', plan: 'Free' },
    ],
    faqs: [
      { q: 'How can I check how my Easter page looks when shared?', a: 'Run Schema Validator on the page. It reports your Open Graph and X card tags, which control the preview on social networks.' },
      { q: 'Can a marketing team share results without everyone signing up?', a: 'Yes. Reports can be shared with a link, and on the Free plan share links last 7 days.' },
      { q: 'Do I need a paid plan to check one landing page?', a: 'No. The standalone tools are included on the Free plan and work on any public URL.' },
    ],
    cta: { label: 'Sign up free', to: '/signup' },
    closing: { title: 'Check your Easter campaign', text: 'The Free plan costs nothing and includes all 8 standalone tools.' },
  },
];

// ------------------------------------------------------------------ helpers
/** `badge` is the corner badge (big part, small part). `tag` is an optional note such as "Limited time". */
export type StoreOffer = { title: string; detail: string; code?: string; badge: [string, string]; icon: 'percent' | 'truck' | 'gift'; tag?: string };

/**
 * Always-on offers for the home page (section and popup) and the Ask Me chatbot. An empty list hides them everywhere.
 * OWNER ACTION NEEDED: these are the example offers from the popup request. Confirm each one, and that
 * WELCOME20 works at checkout, before the site goes live.
 */
export const STORE_OFFERS: StoreOffer[] = [
  { title: '20% off your first order', detail: 'Use this code at checkout', code: 'WELCOME20', badge: ['20%', 'OFF'], icon: 'percent', tag: 'Limited time' },
  { title: 'Free shipping', detail: 'On orders over $50', badge: ['FREE', 'shipping'], icon: 'truck' },
  { title: 'Buy 2 Get 1 Free', detail: 'On selected items', badge: ['1 FREE', 'with 2'], icon: 'gift' },
];

export const dealPath = (d: Pick<Deal, 'slug'>) => `${DEALS_PATH}/${d.slug}`;
export const dealBySlug = (slug: string) => DEALS.find((d) => d.slug === slug);

export function dealStatus(d: Pick<Deal, 'startsAt' | 'endsAt'>, now: number = Date.now()): DealStatus {
  if (now < Date.parse(d.startsAt)) return 'upcoming';
  return now < Date.parse(d.endsAt) ? 'live' : 'ended';
}

/** Live offers (ending soonest first) and upcoming offers (starting soonest first). Ended offers are left out. */
export function currentDeals(now: number = Date.now()): { live: Deal[]; upcoming: Deal[] } {
  const by = (s: DealStatus, key: 'startsAt' | 'endsAt') =>
    DEALS.filter((d) => dealStatus(d, now) === s).sort((a, b) => Date.parse(a[key]) - Date.parse(b[key]));
  return { live: by('live', 'endsAt'), upcoming: by('upcoming', 'startsAt') };
}

/** The footer shows at most 2 live and 3 upcoming offers. */
export const FOOTER_MAX = { live: 2, upcoming: 3 };

const fmt = (ms: number) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(ms);
export const dealStart = (d: Deal) => fmt(Date.parse(d.startsAt));
/** Last full day of the offer (endsAt is exclusive). */
export const dealLastDay = (d: Deal) => fmt(Date.parse(d.endsAt) - 1);
export const dealWindow = (d: Deal) => `${dealStart(d)} to ${dealLastDay(d)}`;
export const discountLabel = (d: Deal) => d.discount?.label ?? 'Discount not confirmed';

export type DealTerm = { label: string; front: string; hint: string; back: string[] };

/** Flip cards on the offer page: headline on the front, exact terms on the back. */
export function dealTerms(d: Deal): DealTerm[] {
  const plan = PLANS.find((p) => p.name === d.plan)!;
  return [
    { label: 'Discount', front: d.discount?.label ?? 'Not confirmed yet', hint: 'What it takes off the price',
      back: d.discount
        ? [d.discount.terms, 'Country discounts cannot be combined with seasonal campaigns. The single largest reduction is used.']
        : ['No price reduction has been confirmed for this offer.', 'Until one appears here, the published plan prices apply.'] },
    { label: 'Billing', front: `${plan.name}: ${plan.price} ${plan.period}`, hint: 'Published plan price',
      back: ['Paid plans are billed monthly. No yearly option is published.', 'You can cancel at any time.'] },
    { label: 'Dates', front: dealWindow(d), hint: 'When the offer runs',
      back: [`Starts ${dealStart(d)} at 00:00 UTC.`, `Ends ${dealLastDay(d)} at 23:59 UTC.`] },
    { label: 'Verification', front: 'Check it here first', hint: 'How to know it is genuine',
      back: ['This page is the reference for the offer.', 'If someone sends you a code or price that is not shown here, ask sales before you pay.'] },
  ];
}

export function dealFaqs(d: Deal): FaqItem[] {
  return [
    { q: `Does the ${d.title} include a discount?`, a: d.discount ? `${d.discount.label}. ${d.discount.terms}` : 'No discount has been confirmed. The published plan prices apply until one is shown on this page.' },
    { q: `When does the ${d.title} run?`, a: `From ${dealStart(d)} to the end of ${dealLastDay(d)}, in UTC.` },
    ...d.faqs,
  ];
}
