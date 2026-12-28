// Footer sitemap: every public page of the site, grouped. Only existing routes from src/routes/registry.ts
// (checked by `npm run test:routes`). Legal pages are listed once, in the footer's legal row.
import { MODULES, TOOLS } from './catalog';

export type SitemapLink = { label: string; to: string };
export type SitemapGroup = { title: string; links: SitemapLink[] };

/** Desktop columns, left to right. Resources and Company come first, so they sit on the left. */
export const FOOTER_COLUMNS: SitemapGroup[][] = [
  [
    { title: 'Resources', links: [
      { label: 'Blog', to: '/blog' }, { label: 'Resources', to: '/resources' }, { label: 'FAQ', to: '/faq' },
      { label: 'Community', to: '/community' }, { label: 'Changelog', to: '/changelog' }, { label: 'Roadmap', to: '/roadmap' },
      { label: 'System status', to: '/status' },
    ] },
    { title: 'Documentation', links: [
      { label: 'Docs home', to: '/docs' }, { label: 'Introduction', to: '/docs/getting-started/introduction' },
      { label: 'Quickstart', to: '/docs/getting-started/quickstart' }, { label: 'Concepts', to: '/docs/concepts/audits' },
      { label: 'Guides', to: '/docs/guides/ci-cd' }, { label: 'API reference', to: '/docs/api/overview' },
      { label: 'Troubleshooting', to: '/docs/troubleshooting/blocked-crawler' },
    ] },
  ],
  [
    { title: 'Company', links: [
      { label: 'About', to: '/about' }, { label: 'Customers', to: '/customers' }, { label: 'Enterprise', to: '/enterprise' },
      { label: 'Careers', to: '/careers' }, { label: 'Press', to: '/press' }, { label: 'Partners', to: '/partners' },
      { label: 'Book a demo', to: '/demo' }, { label: 'Contact', to: '/contact' }, { label: 'Recognition', to: '/recognition' },
    ] },
    { title: 'Account', links: [
      { label: 'Sign in', to: '/login' }, { label: 'Create account', to: '/signup' }, { label: 'Single sign-on', to: '/sso' },
      { label: 'Sign in with a link', to: '/magic-link' }, { label: 'Reset password', to: '/forgot-password' },
    ] },
  ],
  [
    { title: 'Product', links: [
      { label: 'Lerixo overview', to: '/lerixo' }, { label: 'Features', to: '/features' }, { label: 'How it works', to: '/how-it-works' }, { label: 'Pricing', to: '/pricing' },
      { label: 'Fair Price Guarantee', to: '/pricing/fair-price-guarantee' },
      { label: 'Domain monitoring', to: '/monitoring' }, { label: 'Reports', to: '/reports' }, { label: 'Alerts', to: '/alerts' },
      { label: 'AI summaries', to: '/ai' }, { label: 'Team collaboration', to: '/team-collaboration' },
      { label: 'Integrations', to: '/integrations' }, { label: 'REST API', to: '/api' }, { label: 'Security', to: '/security' },
    ] },
  ],
  [
    { title: `Audit modules (${MODULES.length})`, links: [
      { label: 'All modules', to: '/modules' }, ...MODULES.map((m) => ({ label: m.name, to: `/modules/${m.slug}` })),
    ] },
  ],
  [
    { title: `Standalone tools (${TOOLS.length})`, links: [
      { label: 'All tools', to: '/tools' }, ...TOOLS.map((t) => ({ label: t.name, to: `/tools/${t.slug}` })),
    ] },
  ],
  [
    { title: 'Solutions by team', links: [
      { label: 'Agencies', to: '/solutions/agencies' }, { label: 'E-commerce', to: '/solutions/ecommerce' },
      { label: 'SaaS', to: '/solutions/saas' }, { label: 'Publishers', to: '/solutions/publishers' },
      { label: 'Marketing teams', to: '/solutions/marketing-teams' }, { label: 'Developers', to: '/solutions/developers' },
      { label: 'QA teams', to: '/solutions/qa-teams' }, { label: 'SEO teams', to: '/solutions/seo-teams' },
    ] },
    { title: 'Solutions by platform', links: [
      { label: 'WordPress', to: '/solutions/wordpress' }, { label: 'Next.js', to: '/solutions/nextjs' },
      { label: 'Shopify', to: '/solutions/shopify' }, { label: 'Webflow', to: '/solutions/webflow' },
    ] },
  ],
];

/** Legal links shown with the copyright line. */
export const FOOTER_LEGAL: SitemapLink[] = [
  { label: 'Privacy Policy', to: '/legal/privacy' }, { label: 'Terms', to: '/legal/terms' }, { label: 'Cookies', to: '/legal/cookies' },
  { label: 'DPA', to: '/legal/dpa' }, { label: 'SLA', to: '/legal/sla' }, { label: 'Acceptable use', to: '/legal/acceptable-use' },
  { label: 'Subprocessors', to: '/legal/subprocessors' }, { label: 'GDPR', to: '/legal/gdpr' },
  { label: 'Responsible disclosure', to: '/legal/responsible-disclosure' },
];
