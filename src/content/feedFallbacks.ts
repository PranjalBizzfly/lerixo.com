// What the listing pages show while the CMS feed (`content.feed`) is not connected. Real entries replace this once it is.
// State only facts from this site, and never invent customers, roles, releases or an uptime figure.
import type { Block } from './types';

export const FEED_FALLBACKS: Record<string, Block[]> = {
  customers: [
    { type: 'h2', text: 'Who Lerixo is built for' },
    { type: 'links', items: [
      { label: 'Agencies', to: '/solutions/agencies', text: 'Audit client sites and share reports without extra logins.' },
      { label: 'E-commerce', to: '/solutions/ecommerce', text: 'Find broken journeys, slow pages and missing tags.' },
      { label: 'SaaS', to: '/solutions/saas', text: 'Check marketing and product pages after each release.' },
      { label: 'Publishers', to: '/solutions/publishers', text: 'Keep large content sites fast, readable and indexable.' },
      { label: 'Developers', to: '/solutions/developers', text: 'Run audits from CI/CD and get a suggested fix for each finding.' },
      { label: 'SEO teams', to: '/solutions/seo-teams', text: 'Review titles, canonicals, sitemaps and structured data.' },
    ] },
    { type: 'p', text: 'We only show a customer’s name or story with their permission. If you use Lerixo and want to share your experience, send it through the feedback page.' },
    { type: 'cta', title: 'See what it finds on your site', primary: { label: 'Start free', to: '/signup' }, secondary: { label: 'Share your experience', to: '/feedback' } },
  ],
  careers: [
    { type: 'p', text: 'There are no open roles listed right now. You can still introduce yourself: use the contact form, choose "Other" and start the subject with "Job application".' },
  ],
  press: [
    { type: 'p', text: 'There are no press releases listed right now. For a comment, an interview or brand assets, use the contact form and choose the "Press" category.' },
  ],
  roadmap: [
    { type: 'h2', text: 'What you can use today' },
    { type: 'features', items: [
      { icon: 'search', title: '20 audit modules', text: 'Performance, SEO, accessibility, content, security, tracking and more.' },
      { icon: 'zap', title: '8 inspection tools', text: 'Check a single URL without setting up a project.' },
      { icon: 'bell', title: 'Monitoring and alerts', text: 'Watch your domains and get severity-based email alerts.' },
      { icon: 'code', title: 'API and webhooks', text: 'Start audits from your pipeline and receive signed webhooks on Enterprise.' },
    ] },
    { type: 'h2', text: 'Help us decide what comes next' },
    { type: 'p', text: 'We do not list dates or promises here. Tell us which check, platform or report would help you most, and why.' },
    { type: 'cta', title: 'Have an idea for Lerixo?', primary: { label: 'Send feedback', to: '/feedback' }, secondary: { label: 'See features', to: '/features' } },
  ],
  status: [
    { type: 'h2', text: 'Having a problem with Lerixo?' },
    { type: 'steps', items: [
      { title: 'Reload and try again', text: 'Sign out and back in if a page does not load. Try another browser if the problem stays.' },
      { title: 'Check the guides', text: 'The troubleshooting guides cover blocked audits, timeouts, missing pages and missing emails.' },
      { title: 'Tell us', text: 'Send the page address, the time it happened and what you saw. We reply by email.' },
    ] },
    { type: 'links', items: [
      { label: 'Contact support', to: '/support/contact', text: 'Report a problem with your workspace.' },
      { label: 'Audit timeouts', to: '/docs/troubleshooting/timeouts', text: 'What to check when pages are slow to respond.' },
      { label: 'Monitor your own site', to: '/monitoring', text: 'Watch uptime, SSL and DNS for the websites you run.' },
    ] },
  ],
};
