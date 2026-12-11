// Site architecture footer section, from "Master Website & Subdomain Architecture - SaaS" (PDF).
// Sections 1, 2, 3, 4, 5 and 7 are included; section 6 (reporting and engagement subdomains) is left out on purpose.
// Subdomains (account.domain.com and so on) point to the matching page on this site, because the
// subdomains themselves are not set up. Where the PDF path collides with an existing page that has a different
// purpose (/reports is the product's reports feature), the research library lives at /research-reports.
// Every link must be a page in src/routes/registry.ts (checked by `npm run test:routes`).
import type { SitemapGroup } from './footerSitemap';

export type ArchSection = { title: string; groups: SitemapGroup[] };

/** New pages created for this section: [path, title, registry group]. Content: src/content/arch/*. */
export const ARCH_NEW_PAGES: [string, string, string][] = [
  // About us
  ['/about/our-story', 'Our story', 'Company'], ['/about/mission-vision', 'Mission and vision', 'Company'], ['/about/values', 'Our values', 'Company'],
  ['/about/leadership', 'Leadership', 'Company'], ['/about/team', 'Our team', 'Company'], ['/about/locations', 'Locations', 'Company'], ['/about/awards', 'Awards and recognition', 'Company'],
  // Offerings
  ['/products', 'Products', 'Product'], ['/services', 'Services', 'Product'], ['/solutions', 'Solutions', 'Solutions'], ['/industries', 'Industries', 'Solutions'],
  // Customers
  ['/case-studies', 'Case studies', 'Company'], ['/testimonials', 'Testimonials', 'Company'], ['/success-stories', 'Success stories', 'Company'],
  // Resources
  ['/insights', 'Insights', 'Resources'], ['/guides', 'Guides', 'Resources'], ['/research-reports', 'Research reports', 'Resources'], ['/whitepapers', 'Whitepapers', 'Resources'],
  ['/webinars', 'Webinars', 'Resources'], ['/events', 'Events', 'Resources'],
  // Business
  ['/partners/become-a-partner', 'Become a partner', 'Business'], ['/partners/find-a-partner', 'Find a partner', 'Business'],
  ['/vendors', 'Vendors', 'Business'], ['/vendors/become-a-vendor', 'Become a vendor', 'Business'], ['/vendors/requirements', 'Vendor requirements', 'Business'], ['/vendors/policies', 'Vendor policies', 'Business'],
  ['/affiliates', 'Affiliate programme', 'Business'], ['/affiliates/join', 'Join the affiliate programme', 'Business'], ['/affiliates/terms', 'Affiliate terms', 'Business'],
  // Corporate
  ['/news', 'News', 'Company'], ['/media', 'Media', 'Company'], ['/investors', 'Investors', 'Company'], ['/sustainability', 'Sustainability', 'Company'],
  ['/esg', 'ESG', 'Company'], ['/csr', 'Corporate social responsibility', 'Company'], ['/governance', 'Governance', 'Company'],
  // Trust and security
  ['/trust', 'Trust centre', 'Trust'], ['/trust/security', 'Security practices', 'Trust'], ['/trust/privacy', 'Privacy practices', 'Trust'],
  ['/trust/compliance', 'Compliance', 'Trust'], ['/trust/certifications', 'Certifications', 'Trust'],
  // Engagement and reporting
  ['/feedback', 'Feedback', 'Support'], ['/feedback/complaints', 'Complaints', 'Support'],
  ['/speak-up', 'Speak up', 'Support'], ['/speak-up/anonymous-report', 'Anonymous report', 'Support'], ['/speak-up/ethics', 'Ethics concerns', 'Support'],
  ['/speak-up/workplace', 'Workplace concerns', 'Support'], ['/speak-up/whistleblower', 'Whistleblower reporting', 'Support'],
  // Support and contact
  ['/support', 'Support', 'Support'], ['/support/help-centre', 'Help centre', 'Support'], ['/support/contact', 'Contact support', 'Support'],
  ['/contact/sales', 'Contact sales', 'Support'], ['/contact/media', 'Media enquiries', 'Support'], ['/contact/partners', 'Partnership enquiries', 'Support'], ['/contact/locations', 'Office locations', 'Support'],
  // Legal
  ['/legal', 'Legal', 'Legal'], ['/legal/accessibility', 'Accessibility statement', 'Legal'], ['/legal/notices', 'Legal notices', 'Legal'],
  ['/legal/disclaimer', 'Disclaimer', 'Legal'], ['/legal/licenses', 'Licences', 'Legal'],
  // Ecosystem pages (stand-ins for the subdomains in sections 2 to 4)
  ['/academy', 'Academy', 'Ecosystem'], ['/resellers', 'Resellers', 'Ecosystem'], ['/marketplace', 'Marketplace', 'Ecosystem'], ['/procurement', 'Procurement', 'Ecosystem'],
  ['/developers', 'Developers', 'Ecosystem'], ['/sandbox', 'Sandbox', 'Ecosystem'], ['/labs', 'Labs', 'Ecosystem'],
  // Promotional campaigns
  ...([
    ['black-friday', 'Black Friday'], ['cyber-monday', 'Cyber Monday'], ['11-11-singles-day', '11.11 Singles’ Day'], ['christmas', 'Christmas'], ['new-year', 'New Year'],
    ['boxing-day', 'Boxing Day'], ['year-end-clearance', 'Year-end clearance'], ['easter', 'Easter'], ['valentines-day', 'Valentine’s Day'], ['summer-sale', 'Summer sale'],
    ['back-to-business', 'Back to business'], ['spring-sale', 'Spring sale'], ['anniversary', 'Anniversary'], ['founders-day', 'Founders’ Day'], ['flash-sale', 'Flash sale'],
    ['lifetime-deal', 'Lifetime deal'], ['startup-small-business', 'Startup and small business'], ['world-productivity-day', 'World Productivity Day'], ['halloween', 'Halloween'], ['secret-deal', 'Secret deal'],
  ] as const).map(([slug, name]): [string, string, string] => [`/deals/${slug}`, `${name} deals`, 'Deals']),
];

const DEAL_LINKS = ARCH_NEW_PAGES.filter(([p]) => p.startsWith('/deals/')).map(([to, title]) => ({ label: title.replace(/ deals$/, ''), to }));

export const ARCH_SECTIONS: ArchSection[] = [
  { title: 'Main Website', groups: [
    { title: 'About Us', links: [
      { label: 'Home', to: '/' }, { label: 'About', to: '/about' }, { label: 'Our story', to: '/about/our-story' }, { label: 'Mission and vision', to: '/about/mission-vision' },
      { label: 'Values', to: '/about/values' }, { label: 'Leadership', to: '/about/leadership' }, { label: 'Team', to: '/about/team' },
      { label: 'Locations', to: '/about/locations' }, { label: 'Awards', to: '/about/awards' },
    ] },
    { title: 'Offerings', links: [
      { label: 'Products', to: '/products' }, { label: 'Services', to: '/services' }, { label: 'Solutions', to: '/solutions' }, { label: 'Industries', to: '/industries' },
    ] },
    { title: 'Customers', links: [
      { label: 'Customers', to: '/customers' }, { label: 'Case studies', to: '/case-studies' }, { label: 'Testimonials', to: '/testimonials' }, { label: 'Success stories', to: '/success-stories' },
    ] },
    { title: 'Resources', links: [
      { label: 'Resources', to: '/resources' }, { label: 'Blog', to: '/blog' }, { label: 'Insights', to: '/insights' }, { label: 'Guides', to: '/guides' },
      { label: 'Research reports', to: '/research-reports' }, { label: 'Whitepapers', to: '/whitepapers' }, { label: 'Webinars', to: '/webinars' }, { label: 'Events', to: '/events' },
    ] },
    { title: 'Business', links: [
      { label: 'Partners', to: '/partners' }, { label: 'Become a partner', to: '/partners/become-a-partner' }, { label: 'Find a partner', to: '/partners/find-a-partner' },
      { label: 'Vendors', to: '/vendors' }, { label: 'Become a vendor', to: '/vendors/become-a-vendor' }, { label: 'Vendor requirements', to: '/vendors/requirements' },
      { label: 'Vendor policies', to: '/vendors/policies' }, { label: 'Affiliates', to: '/affiliates' }, { label: 'Join affiliates', to: '/affiliates/join' }, { label: 'Affiliate terms', to: '/affiliates/terms' },
    ] },
    { title: 'Corporate', links: [
      { label: 'Careers', to: '/careers' }, { label: 'News', to: '/news' }, { label: 'Media', to: '/media' }, { label: 'Investors', to: '/investors' },
      { label: 'Sustainability', to: '/sustainability' }, { label: 'ESG', to: '/esg' }, { label: 'CSR', to: '/csr' }, { label: 'Governance', to: '/governance' },
    ] },
    { title: 'Trust & Security', links: [
      { label: 'Trust centre', to: '/trust' }, { label: 'Security', to: '/trust/security' }, { label: 'Privacy', to: '/trust/privacy' }, { label: 'Compliance', to: '/trust/compliance' },
      { label: 'Certifications', to: '/trust/certifications' }, { label: 'Responsible disclosure', to: '/legal/responsible-disclosure' },
    ] },
    { title: 'Engagement & Reporting', links: [
      { label: 'Feedback', to: '/feedback' }, { label: 'Complaints', to: '/feedback/complaints' }, { label: 'Speak up', to: '/speak-up' },
      { label: 'Anonymous report', to: '/speak-up/anonymous-report' }, { label: 'Ethics', to: '/speak-up/ethics' }, { label: 'Workplace', to: '/speak-up/workplace' },
      { label: 'Whistleblower', to: '/speak-up/whistleblower' },
    ] },
    { title: 'Support & Contact', links: [
      { label: 'Support', to: '/support' }, { label: 'Help centre', to: '/support/help-centre' }, { label: 'Support FAQ', to: '/faq' }, { label: 'Contact support', to: '/support/contact' },
      { label: 'Contact', to: '/contact' }, { label: 'Sales', to: '/contact/sales' }, { label: 'Media enquiries', to: '/contact/media' },
      { label: 'Partner enquiries', to: '/contact/partners' }, { label: 'Office locations', to: '/contact/locations' },
    ] },
    { title: 'Legal', links: [
      { label: 'Legal centre', to: '/legal' }, { label: 'Terms', to: '/legal/terms' }, { label: 'Privacy policy', to: '/legal/privacy' }, { label: 'Cookies', to: '/legal/cookies' },
      { label: 'Accessibility', to: '/legal/accessibility' }, { label: 'Notices', to: '/legal/notices' }, { label: 'Disclaimer', to: '/legal/disclaimer' },
      { label: 'Licences', to: '/legal/licenses' }, { label: 'DPA', to: '/legal/dpa' },
    ] },
  ] },
  { title: 'Ecosystem', groups: [
    { title: 'Customer Ecosystem', links: [
      { label: 'Account', to: '/login' }, { label: 'Customer portal', to: '/app' }, { label: 'Support', to: '/support' }, { label: 'Community', to: '/community' },
      { label: 'Academy', to: '/academy' }, { label: 'Billing', to: '/app/billing' }, { label: 'Onboarding', to: '/onboarding/company' }, { label: 'Feedback', to: '/feedback' },
    ] },
    { title: 'Business Ecosystem', links: [
      { label: 'Partners', to: '/partners' }, { label: 'Vendors', to: '/vendors' }, { label: 'Affiliates', to: '/affiliates' },
      { label: 'Resellers', to: '/resellers' }, { label: 'Marketplace', to: '/marketplace' }, { label: 'Procurement', to: '/procurement' },
    ] },
    { title: 'Technology Ecosystem', links: [
      { label: 'Developers', to: '/developers' }, { label: 'Docs', to: '/docs' }, { label: 'API', to: '/api' }, { label: 'Status', to: '/status' },
      { label: 'Integrations', to: '/integrations' }, { label: 'Sandbox', to: '/sandbox' }, { label: 'Labs', to: '/labs' }, { label: 'Changelog', to: '/changelog' },
    ] },
    { title: 'Corporate & Governance', links: [
      { label: 'Careers', to: '/careers' }, { label: 'Trust', to: '/trust' }, { label: 'Media', to: '/media' },
      { label: 'Investors', to: '/investors' }, { label: 'Sustainability', to: '/sustainability' },
    ] },
    { title: 'Promotional Campaigns', links: DEAL_LINKS },
  ] },
];
