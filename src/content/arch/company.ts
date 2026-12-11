// Company, offerings, customer and corporate pages from the site-architecture set.
// Facts must match src/content/catalog.ts, src/content/plans.ts and src/content/marketing.ts.
// Anything not yet published (history, people, offices, awards, customers, ESG data) is marked with a 'pending' callout.
import type { ArchPage } from './types';

const START_FREE = { label: 'Start free', to: '/signup' };
const CONTACT = { label: 'Contact us', to: '/contact' };

export const COMPANY_PAGES: Record<string, ArchPage> = {
  // ---------------------------------------------------------------------------
  // About us
  // ---------------------------------------------------------------------------
  '/about/our-story': {
    eyebrow: 'Our story',
    title: 'How Website Tester came to be',
    subtitle: 'The history of the product, the milestones along the way and how it has changed over time.',
    primaryCta: { label: 'About us', to: '/about' },
    secondaryCta: { label: 'Product changelog', to: '/changelog' },
    blocks: [
      { type: 'h2', text: 'Where we are today' },
      { type: 'p', text: 'Website Tester is a website auditing workspace with 20 audit modules, 8 standalone tools, severity-ranked findings, domain monitoring and shareable reports. It is part of Ullaa.' },
      { type: 'callout', tone: 'pending', text: 'Our company history has not been published yet. This page will tell the story once it is confirmed, and we will not fill the gap with guesses.' },
      { type: 'h2', text: 'What this page will cover' },
      { type: 'list', items: [
        'Why Website Tester was started and the problem it set out to solve',
        'The founding journey and the people involved',
        'Key milestones in the product and the company',
        'How the product has grown from its first checks to the current set of modules and tools',
      ] },
      { type: 'links', items: [
        { label: 'Changelog', to: '/changelog', text: 'Every release, newest first. The most complete record of how the product has evolved.' },
        { label: 'Roadmap', to: '/roadmap', text: 'What is being worked on next.' },
        { label: 'Mission and vision', to: '/about/mission-vision', text: 'What we are working towards.' },
      ] },
      { type: 'cta', title: 'Want to know more about the company?', primary: CONTACT, secondary: { label: 'Press and media', to: '/press' } },
    ],
    faqs: [
      { q: 'When was Website Tester founded?', a: 'The founding date has not been published yet. It will appear on this page once the company history is confirmed.' },
      { q: 'Who owns Website Tester?', a: 'Website Tester is part of Ullaa. Further company details will be published on the About pages.' },
      { q: 'Where can I see how the product has changed over time?', a: 'The changelog lists every release, newest first. It is the most complete public record of how the product has developed.' },
      { q: 'Why is the history not written up yet?', a: 'We only publish facts that have been confirmed. Rather than guess at dates or milestones, we have marked this page as pending until the story is ready.' },
    ],
  },

  '/about/mission-vision': {
    eyebrow: 'Mission and vision',
    title: 'Catch website issues before users do',
    subtitle: 'What we are trying to achieve for the teams that run websites, and the principles that guide how we build.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Our values', to: '/about/values' },
    blocks: [
      { type: 'h2', text: 'What we set out to do' },
      { type: 'p', text: 'Website Tester audits, monitors and reports on the websites you run, so problems are found by you rather than your visitors. Every part of the product, from the 20 audit modules to severity alerts, serves that goal.' },
      { type: 'h2', text: 'Principles that shape the product' },
      { type: 'features', items: [
        { icon: 'check', title: 'Consistent results', text: 'Every check is rule-based, so the same page produces the same findings.' },
        { icon: 'chart', title: 'Clear priorities', text: 'Five severity levels and a health score from 0 to 100 show what to fix first.' },
        { icon: 'sparkles', title: 'AI as a helper', text: 'AI summaries and code patches are optional and use your own provider key.' },
        { icon: 'lock', title: 'Privacy-minded', text: 'One first-party session cookie and no third-party tracking.' },
      ] },
      { type: 'callout', tone: 'pending', text: 'A formal mission statement, vision statement and long-term objectives have not been published yet. They will appear here once they are agreed.' },
      { type: 'cta', title: 'See the mission in practice', text: 'Run an audit and see which issues your visitors would have found first.', primary: START_FREE, secondary: { label: 'How it works', to: '/how-it-works' } },
    ],
    faqs: [
      { q: 'What is Website Tester trying to achieve?', a: 'We want teams to find website problems before their visitors do. The product audits, monitors and reports on sites to make that possible.' },
      { q: 'Why are findings rule-based rather than AI-first?', a: 'Rule-based checks give the same result on the same page every time. That makes findings easier to trust, compare over time and act on.' },
      { q: 'Is there a published vision statement?', a: 'Not yet. A formal vision statement and long-term objectives will be published on this page once they are agreed.' },
      { q: 'How does the mission show up in the product?', a: 'Severity levels tell you what to fix first, alerts tell you when something breaks, and reports help you share the work. Each feature exists to surface problems early.' },
    ],
  },

  '/about/values': {
    eyebrow: 'Our values',
    title: 'How we work and what we stand for',
    subtitle: 'The principles behind the product and the way we build it.',
    primaryCta: { label: 'Careers', to: '/careers' },
    secondaryCta: { label: 'About us', to: '/about' },
    blocks: [
      { type: 'h2', text: 'Principles we already work by' },
      { type: 'features', items: [
        { icon: 'check', title: 'Deterministic first', text: 'Every check should give the same result on the same page.' },
        { icon: 'eye', title: 'Honest product', text: 'Pending work is labelled as pending, and AI output is labelled as AI.' },
        { icon: 'lock', title: 'Privacy-minded', text: 'One first-party session cookie and no third-party tracking on our own site.' },
        { icon: 'users', title: 'You stay in control', text: 'AI is optional, you bring your own provider key, and you choose which modules run.' },
      ] },
      { type: 'p', text: 'You can see these principles on this website: pages without confirmed information say so plainly instead of filling the gap.' },
      { type: 'callout', tone: 'pending', text: 'A full statement of our values, ethical standards and culture has not been published yet. It will appear here once confirmed.' },
      { type: 'links', items: [
        { label: 'Speak up', to: '/speak-up', text: 'Raise an ethics or workplace concern.' },
        { label: 'Security', to: '/security', text: 'How we handle your data.' },
        { label: 'Governance', to: '/governance', text: 'Oversight and accountability.' },
      ] },
      { type: 'cta', title: 'Share our way of working?', primary: { label: 'See careers', to: '/careers' }, secondary: CONTACT },
    ],
    faqs: [
      { q: 'What does deterministic first mean?', a: 'It means a check should give the same result every time it runs on the same page. Findings you can repeat are findings you can trust.' },
      { q: 'Why do some pages on this site say information is pending?', a: 'We would rather tell you something is not published yet than make it up. Pending sections are replaced once the real information is confirmed.' },
      { q: 'How are AI-generated findings marked?', a: 'Findings from the AI Visual Review module are labelled as AI-generated. That way you always know which results came from rules and which came from AI.' },
      { q: 'How can I raise a concern about our conduct?', a: 'Use the Speak up pages to report ethics or workplace concerns. You can also send a message through the contact form.' },
    ],
  },

  '/about/leadership': {
    eyebrow: 'Leadership',
    title: 'The people leading Website Tester',
    subtitle: 'Founders, executives and senior managers, with their roles and backgrounds.',
    primaryCta: { label: 'About us', to: '/about' },
    secondaryCta: CONTACT,
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Leadership profiles have not been published yet. Names, roles and biographies will appear here once they are confirmed for publication.' },
      { type: 'h2', text: 'What this page will cover' },
      { type: 'list', items: [
        'Founders and how they came to build Website Tester',
        'Executive and senior management roles',
        'Short biographies and areas of responsibility',
        'How leadership connects with Ullaa, of which Website Tester is part',
      ] },
      { type: 'links', items: [
        { label: 'Governance', to: '/governance', text: 'Oversight and accountability.' },
        { label: 'Our team', to: '/about/team', text: 'The teams behind the product.' },
        { label: 'Media enquiries', to: '/contact/media', text: 'Interview and comment requests.' },
      ] },
      { type: 'cta', title: 'Need to reach the leadership team?', text: 'Send a message and tell us what it is about. We will make sure it reaches the right person.', primary: CONTACT, secondary: { label: 'Media enquiries', to: '/contact/media' } },
    ],
    faqs: [
      { q: 'Who runs Website Tester?', a: 'Leadership profiles have not been published yet. They will appear on this page once confirmed.' },
      { q: 'How is Website Tester related to Ullaa?', a: 'Website Tester is part of Ullaa. More detail on the relationship will be published with the leadership and governance information.' },
      { q: 'Can I request an interview with a company leader?', a: 'Yes. Send a request through the media enquiries page and we will reply by email.' },
      { q: 'Will this page include biographies?', a: 'Yes. Each profile will include the person’s role and a short biography once they are approved for publication.' },
    ],
  },

  '/about/team': {
    eyebrow: 'Our team',
    title: 'The teams behind Website Tester',
    subtitle: 'How the work is organised across the product, from audit checks to monitoring, reports and the API.',
    primaryCta: { label: 'Careers', to: '/careers' },
    secondaryCta: { label: 'About us', to: '/about' },
    blocks: [
      { type: 'h2', text: 'What the product needs' },
      { type: 'p', text: 'Website Tester covers several areas of work. These describe the product, not a published team structure.' },
      { type: 'features', items: [
        { icon: 'search', title: 'Auditing', text: 'Rule-based checks across performance, SEO, accessibility, content, security, DNS and more.' },
        { icon: 'gauge', title: 'Monitoring', text: 'Uptime, SSL and DNS monitoring with incident history.' },
        { icon: 'file', title: 'Reporting', text: 'Exports, share links and optional AI summaries.' },
        { icon: 'code', title: 'Platform', text: 'The REST API, scoped API keys and signed webhooks.' },
      ] },
      { type: 'callout', tone: 'pending', text: 'Details of our teams, departments and roles have not been published yet. They will appear here once confirmed.' },
      { type: 'cta', title: 'Want to join us?', text: 'Open roles are listed on the careers page as they are published.', primary: { label: 'See careers', to: '/careers' }, secondary: CONTACT },
    ],
    faqs: [
      { q: 'How many people work at Website Tester?', a: 'Team size has not been published. Details of our teams and departments will appear on this page once confirmed.' },
      { q: 'What kind of work goes into the product?', a: 'The product spans auditing, monitoring, reporting and an API platform. Each area needs its own checks, infrastructure and design work.' },
      { q: 'Where can I find open roles?', a: 'Open roles are listed on the careers page as they are published. You can also introduce yourself through the contact form.' },
      { q: 'Can I talk to someone on the product team?', a: 'Yes. Send your question through the contact form and we will pass it to the right person.' },
    ],
  },

  '/about/locations': {
    eyebrow: 'Locations',
    title: 'Where we work',
    subtitle: 'Offices, regional operations and how to reach us.',
    primaryCta: CONTACT,
    secondaryCta: { label: 'Office locations', to: '/contact/locations' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Office addresses and regional operations have not been published yet. They will appear here once confirmed. Until then, the contact form is the quickest way to reach us.' },
      { type: 'h2', text: 'What this page will cover' },
      { type: 'list', items: [
        'Office addresses',
        'Regional operations and the areas they serve',
        'Contact details for each location',
      ] },
      { type: 'h2', text: 'Reach us today' },
      { type: 'links', items: [
        { label: 'Contact', to: '/contact', text: 'General questions, Enterprise and security reviews.' },
        { label: 'Contact sales', to: '/contact/sales', text: 'Plans, project limits and audit volume.' },
        { label: 'Contact support', to: '/support/contact', text: 'Help with your workspace.' },
        { label: 'Media enquiries', to: '/contact/media', text: 'For journalists and publishers.' },
      ] },
      { type: 'cta', title: 'Need to get in touch?', primary: CONTACT, secondary: { label: 'Support', to: '/support' } },
    ],
    faqs: [
      { q: 'Where is Website Tester based?', a: 'Office locations have not been published yet. They will be listed here once confirmed.' },
      { q: 'Can I visit an office?', a: 'Visiting details will be shared with each office address once published. For now, please contact us through the contact form.' },
      { q: 'Does my location affect pricing?', a: 'Pricing automatically detects your country to set the billing currency. Payments are processed by Stripe and Razorpay.' },
      { q: 'What is the fastest way to reach you?', a: 'The contact form is the fastest route. Choose the topic that fits and we will reply by email.' },
    ],
  },

  '/about/awards': {
    eyebrow: 'Awards and recognition',
    title: 'Awards and recognition',
    subtitle: 'Verified awards, certifications and industry recognition.',
    primaryCta: { label: 'Trust centre', to: '/trust' },
    secondaryCta: { label: 'Press', to: '/press' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'There are no awards or recognition to list yet. We will only add items here once they are verified.' },
      { type: 'h2', text: 'How we list recognition' },
      { type: 'list', items: [
        'Only verified awards and recognition are listed',
        'Each entry will name the awarding body and the year',
        'Security and compliance certifications are listed in the trust centre',
      ] },
      { type: 'links', items: [
        { label: 'Certifications', to: '/trust/certifications', text: 'Security and compliance certifications.' },
        { label: 'Press', to: '/press', text: 'Announcements and company facts.' },
        { label: 'News', to: '/news', text: 'Official company news.' },
      ] },
      { type: 'cta', title: 'Judge the product for yourself', text: 'All 8 standalone tools are included on the Free plan.', primary: START_FREE, secondary: { label: 'Try Quick Check', to: '/tools/quick-check' } },
    ],
    faqs: [
      { q: 'Has Website Tester won any awards?', a: 'No awards are listed yet. Any award will be added here only once it is verified.' },
      { q: 'Where do I find security certifications?', a: 'Certifications are covered in the trust centre on the certifications page. That page will list what has been confirmed.' },
      { q: 'How do you decide what to list here?', a: 'We list only recognition we can verify, with the awarding body named. Unverified mentions are left out.' },
      { q: 'I want to nominate Website Tester for an award. Who do I contact?', a: 'Please send the details through the media enquiries page. We will reply by email.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Offerings
  // ---------------------------------------------------------------------------
  '/products': {
    eyebrow: 'Products',
    title: 'Website Tester: audit, monitor and report on your websites',
    subtitle: 'One workspace with 20 audit modules, 8 standalone tools, domain monitoring, shareable reports and a REST API.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'features', items: [
        { icon: 'layers', title: '20 audit modules', text: 'Performance, SEO, accessibility, content, security, DNS, tracking, brand consistency and more.', },
        { icon: 'zap', title: '8 standalone tools', text: 'One-URL checks such as Quick Check, Link Checker and SSL / TLS. All 8 are included on the Free plan.' },
        { icon: 'chart', title: 'Severity and health score', text: 'Findings ranked Critical, Major, Warning, Notice or Suggestion, with a health score from 0 to 100.' },
        { icon: 'globe', title: 'Domain monitoring', text: 'Uptime, SSL and DNS monitoring, with email alerts on the severity you choose.' },
        { icon: 'file', title: 'Reports', text: 'Per-issue PDFs, PDF/JSON/CSV exports and signed share links with an expiry you set.' },
        { icon: 'code', title: 'REST API and webhooks', text: 'Trigger audits from CI/CD and receive HMAC-SHA256 signed webhooks for regressions.' },
      ] },
      { type: 'h2', text: 'Plans' },
      { type: 'table', head: ['Plan', 'Price', 'Highlights'], rows: [
        ['Free', '$0 forever', '1 project, 10 audits a month, all 8 standalone tools, 7-day report share links'],
        ['Pro', '$19 / month', '20 projects, 1,000 audits a month, all 20 audit modules and Live Browser, severity alerts, AI summaries and exports'],
        ['Enterprise', '$200 / month', '100 projects, unlimited or custom audits, REST API keys and HMAC webhooks, multi-company RBAC and priority SLA'],
      ] },
      { type: 'h2', text: 'Explore the product' },
      { type: 'links', items: [
        { label: 'Features', to: '/features', text: 'Everything in one place.' },
        { label: 'Audit modules', to: '/modules', text: 'What each of the 20 modules checks.' },
        { label: 'Standalone tools', to: '/tools', text: 'One-URL checks you can run now.' },
        { label: 'Monitoring', to: '/monitoring', text: 'Watch every site you run.' },
        { label: 'Reports', to: '/reports', text: 'Exports and share links.' },
        { label: 'REST API', to: '/api', text: 'Audits on every deploy.' },
      ] },
      { type: 'cta', title: 'Run your first audit', text: 'Under 5 minutes to your first triaged audit.', primary: START_FREE, secondary: { label: 'Compare plans', to: '/pricing' } },
    ],
    faqs: [
      { q: 'What products does Website Tester offer?', a: 'Website Tester is a single workspace that combines audits, standalone tools, monitoring, reports and an API. You choose the plan that matches how many sites you run.' },
      { q: 'What is the difference between a module and a tool?', a: 'Modules run as part of a project audit and their findings are tracked over time. Tools are one-URL checks you can run without setting up a project.' },
      { q: 'Which plan includes the REST API?', a: 'REST API keys and HMAC-SHA256 signed webhooks are included in the Enterprise plan.' },
      { q: 'Can I try the product without paying?', a: 'Yes. The Free plan is $0 and includes 1 project, 10 audits a month and all 8 standalone tools.' },
      { q: 'Does the product need a browser extension or a code snippet?', a: 'No. Audits work from your site’s URL. The optional Live Browser module runs a real headless Chromium browser on our side.' },
    ],
  },

  '/services': {
    eyebrow: 'Services',
    title: 'Professional services',
    subtitle: 'Help with consulting, implementation and support around Website Tester.',
    primaryCta: { label: 'Contact sales', to: '/contact/sales' },
    secondaryCta: { label: 'Book a demo', to: '/demo' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'A professional services offering has not been published. If services are offered, their scope and terms will be described here.' },
      { type: 'h2', text: 'Help that is available today' },
      { type: 'features', items: [
        { icon: 'eye', title: 'Guided demo', text: 'A walkthrough of audits, severity triage, monitoring and reporting on your own site.' },
        { icon: 'file', title: 'Documentation', text: 'Quickstart, concepts, guides and API reference.' },
        { icon: 'shield', title: 'Priority SLA', text: 'Priority support terms for Enterprise accounts.' },
        { icon: 'users', title: 'Partners', text: 'Agencies and consultants who audit and maintain client sites can apply to partner with us.' },
      ] },
      { type: 'links', items: [
        { label: 'Book a demo', to: '/demo' },
        { label: 'Documentation', to: '/docs' },
        { label: 'Support', to: '/support' },
        { label: 'Find a partner', to: '/partners/find-a-partner' },
      ] },
      { type: 'cta', title: 'Need help rolling out Website Tester?', text: 'Tell us what you need and we will reply by email.', primary: { label: 'Contact sales', to: '/contact/sales' }, secondary: { label: 'Enterprise', to: '/enterprise' } },
    ],
    faqs: [
      { q: 'Do you offer consulting or implementation services?', a: 'A professional services offering has not been published. Contact sales to describe what you need.' },
      { q: 'How can I get help setting up audits in CI/CD?', a: 'Start with the CI/CD guide in the documentation. Enterprise customers can also contact sales for help with their setup.' },
      { q: 'Can someone show me the product before I sign up?', a: 'Yes. Request a demo and we will walk through audits, severity triage, monitoring and reporting on your own site.' },
      { q: 'Can an agency fix the issues Website Tester finds?', a: 'Agencies and consultants can apply to our partner programme. Partner tiers and a partner directory have not been published yet.' },
    ],
  },

  '/solutions': {
    eyebrow: 'Solutions',
    title: 'Solutions for the way you run websites',
    subtitle: 'See how Website Tester fits your team, your industry and your platform.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Industries', to: '/industries' },
    blocks: [
      { type: 'h2', text: 'By business type' },
      { type: 'links', items: [
        { label: 'Ecommerce', to: '/solutions/ecommerce', text: 'Find broken CTAs, slow pages, missing pixels and security gaps before they cost you orders.' },
        { label: 'SaaS', to: '/solutions/saas', text: 'Catch SEO, performance and tracking regressions on every deploy.' },
        { label: 'Agencies', to: '/solutions/agencies', text: 'Audit, monitor and report across every client.' },
        { label: 'Publishers', to: '/solutions/publishers', text: 'Catch typos, duplicate titles, slow pages and broken links.' },
      ] },
      { type: 'h2', text: 'By team' },
      { type: 'links', items: [
        { label: 'Marketing teams', to: '/solutions/marketing-teams', text: 'Verify tracking, catch broken CTAs and keep copy on-brand.' },
        { label: 'Developers', to: '/solutions/developers', text: 'Deterministic checks, a REST API and signed webhooks.' },
        { label: 'QA teams', to: '/solutions/qa-teams', text: 'Automated website QA on every release.' },
        { label: 'SEO teams', to: '/solutions/seo-teams', text: 'Titles, meta, canonical tags, sitemaps and more.' },
      ] },
      { type: 'h2', text: 'By platform' },
      { type: 'links', items: [
        { label: 'WordPress', to: '/solutions/wordpress', text: 'Exposed wp-config backups, version disclosure, xmlrpc.php and user enumeration.' },
        { label: 'Next.js', to: '/solutions/nextjs', text: 'Dev builds in production, exposed source maps and images bypassing next/image.' },
        { label: 'Shopify', to: '/solutions/shopify', text: 'Default address, canonical and password wall checks.' },
        { label: 'Webflow', to: '/solutions/webflow', text: 'Default address, canonical and password wall checks.' },
      ] },
      { type: 'cta', title: 'Not sure where to start?', text: 'Run Quick Check on any URL and see the top findings by severity.', primary: { label: 'Try Quick Check', to: '/tools/quick-check' }, secondary: START_FREE },
    ],
    faqs: [
      { q: 'Which solution page should I read first?', a: 'Start with the page for your business type, then read the one for your platform. Platform checks run automatically when that platform is detected.' },
      { q: 'Do platform checks need any setup?', a: 'No. The WordPress, Next.js and hosted site builder modules only fire when that platform is detected on your site.' },
      { q: 'Is my platform missing from the list?', a: 'Every site gets the general modules, such as performance, SEO, accessibility and security. Dedicated checks also cover Wix and Squarespace through the hosted site builders module.' },
      { q: 'Can one workspace cover several solutions?', a: 'Yes. A single workspace can hold projects on different platforms, and each project runs the modules that apply to it.' },
    ],
  },

  '/industries': {
    eyebrow: 'Industries',
    title: 'Industries we serve',
    subtitle: 'The website problems that matter most in each industry, and how Website Tester helps.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'All solutions', to: '/solutions' },
    blocks: [
      { type: 'h2', text: 'Challenges by industry' },
      { type: 'table', head: ['Industry', 'Common challenges', 'Checks that help'], rows: [
        ['Ecommerce', 'Broken calls to action, slow product pages, tracking that does not fire', 'Functional & UX, Performance, Tracking, Security'],
        ['SaaS', 'Regressions on the marketing site after each deploy', 'CI/CD audits, signed webhooks, SEO, Next.js'],
        ['Agencies', 'Many client sites to watch and report on', 'Multi-company workspaces, share links, alerts'],
        ['Publishing', 'Typos, duplicate titles and heavy pages across many articles', 'Grammar, Content, SEO, Performance'],
      ] },
      { type: 'links', items: [
        { label: 'Ecommerce', to: '/solutions/ecommerce' },
        { label: 'SaaS', to: '/solutions/saas' },
        { label: 'Agencies', to: '/solutions/agencies' },
        { label: 'Publishers', to: '/solutions/publishers' },
      ] },
      { type: 'callout', tone: 'pending', text: 'Pages for further industries and segments have not been published yet. They will be added here once ready.' },
      { type: 'cta', title: 'Your industry not listed?', text: 'The 20 audit modules apply to any public website. Tell us about your sector and we will help you get set up.', primary: CONTACT, secondary: START_FREE },
    ],
    faqs: [
      { q: 'Does Website Tester work for industries not listed here?', a: 'Yes. The audit modules check any public website, whatever the sector. The listed industries simply have dedicated pages.' },
      { q: 'What matters most for an online shop?', a: 'Working calls to action, fast pages, tracking that fires and solid security. The ecommerce page explains which checks cover each.' },
      { q: 'Are there industry-specific compliance checks?', a: 'No industry-specific compliance checks are published. Modules such as Accessibility and Security cover general best practice.' },
      { q: 'Will more industries be added?', a: 'Yes, further industry pages are planned. They will be listed here once they are published.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Customers
  // ---------------------------------------------------------------------------
  '/case-studies': {
    eyebrow: 'Case studies',
    title: 'Customer case studies',
    subtitle: 'Detailed accounts of how teams use Website Tester to find, fix and prevent website issues.',
    primaryCta: { label: 'Customers', to: '/customers' },
    secondaryCta: START_FREE,
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No case studies have been published yet. Each one will be added with the customer’s permission.' },
      { type: 'h2', text: 'What each case study will include' },
      { type: 'list', items: [
        'The customer and the websites they run',
        'The problem they needed to solve',
        'How they set up Website Tester: modules, monitoring, alerts and reports',
        'The results, stated only as the customer has approved them',
      ] },
      { type: 'h2', text: 'See typical setups now' },
      { type: 'links', items: [
        { label: 'For agencies', to: '/solutions/agencies', text: 'Pitch, onboard and retain clients with audits and reports.' },
        { label: 'For SaaS', to: '/solutions/saas', text: 'Audits on every deploy.' },
        { label: 'For ecommerce', to: '/solutions/ecommerce', text: 'Protect the pages that make you money.' },
      ] },
      { type: 'cta', title: 'Would you share your story?', text: 'If Website Tester has helped your team, we would like to hear from you.', primary: CONTACT, secondary: { label: 'Success stories', to: '/success-stories' } },
    ],
    faqs: [
      { q: 'Are there any case studies yet?', a: 'Not yet. Case studies will be published here once customers have approved them.' },
      { q: 'How is a case study different from a success story?', a: 'A case study is a detailed account of a customer’s setup and approach. A success story is a shorter summary of the outcome.' },
      { q: 'Can my company be featured in a case study?', a: 'Yes, we would like to hear from you. Get in touch through the contact form and tell us how you use Website Tester.' },
      { q: 'Will case studies include figures?', a: 'Only figures the customer has measured and approved for publication. We do not estimate results on a customer’s behalf.' },
    ],
  },

  '/testimonials': {
    eyebrow: 'Testimonials',
    title: 'What customers say',
    subtitle: 'Feedback from teams that use Website Tester, published with their permission.',
    primaryCta: { label: 'Customers', to: '/customers' },
    secondaryCta: START_FREE,
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No testimonials have been published yet. We only show quotes that customers have authorised.' },
      { type: 'h2', text: 'How testimonials are collected' },
      { type: 'steps', items: [
        { title: 'Feedback', text: 'Customers share their experience with us.' },
        { title: 'Permission', text: 'Nothing is quoted without the customer’s permission.' },
        { title: 'Publication', text: 'Approved quotes appear here with the name and role the customer has agreed to.' },
      ] },
      { type: 'links', items: [
        { label: 'Share feedback', to: '/feedback', text: 'Tell us what works and what does not.' },
        { label: 'Case studies', to: '/case-studies', text: 'Detailed customer accounts.' },
      ] },
      { type: 'cta', title: 'Form your own view', text: 'The Free plan is $0 and includes all 8 standalone tools.', primary: START_FREE, secondary: { label: 'Try Quick Check', to: '/tools/quick-check' } },
    ],
    faqs: [
      { q: 'Are the testimonials on this page real?', a: 'Every testimonial shown here will be a real quote that the customer has authorised. None have been published yet.' },
      { q: 'Can I give a testimonial?', a: 'Yes. Share your experience through the feedback page and let us know you are happy for it to be quoted.' },
      { q: 'Can I withdraw a testimonial later?', a: 'Yes. Contact us and we will remove it from the site.' },
      { q: 'Will you edit what I say?', a: 'A quote is only published in the wording the customer has authorised.' },
    ],
  },

  '/success-stories': {
    eyebrow: 'Success stories',
    title: 'Customer success stories',
    subtitle: 'Documented outcomes from teams that use Website Tester.',
    primaryCta: { label: 'Case studies', to: '/case-studies' },
    secondaryCta: START_FREE,
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No success stories have been published yet. Each story will be based on outcomes the customer has documented and approved.' },
      { type: 'h2', text: 'Outcomes the product is built for' },
      { type: 'p', text: 'These are the goals Website Tester is designed around, not reported customer results.' },
      { type: 'features', items: [
        { icon: 'bell', title: 'Find problems first', text: 'Severity alerts tell you about new issues before your visitors report them.' },
        { icon: 'chart', title: 'Track improvement', text: 'Each project’s health score from 0 to 100 shows whether quality is getting better.' },
        { icon: 'share', title: 'Share progress', text: 'Signed share links and exports show clients and stakeholders what has been fixed.' },
      ] },
      { type: 'cta', title: 'Start your own story', primary: START_FREE, secondary: CONTACT },
    ],
    faqs: [
      { q: 'What counts as a success story?', a: 'A short account of a measurable outcome a customer has achieved with Website Tester. Each one will be approved by the customer before it is published.' },
      { q: 'How can I measure my own progress?', a: 'Each project has a health score from 0 to 100, and audit history is kept for the lifetime of the project. Comparing audits shows what has changed.' },
      { q: 'Why are there no stories yet?', a: 'We only publish outcomes that customers have documented and approved. Stories will appear here as they are confirmed.' },
      { q: 'Can I suggest my team for a success story?', a: 'Yes. Send us a message through the contact form with a short summary of your results.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Corporate
  // ---------------------------------------------------------------------------
  '/news': {
    eyebrow: 'News',
    title: 'Company news',
    subtitle: 'Official announcements from Website Tester.',
    primaryCta: { label: 'Press', to: '/press' },
    secondaryCta: { label: 'Changelog', to: '/changelog' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No company announcements have been published yet. Official news will appear here as it is released.' },
      { type: 'h2', text: 'Where to follow updates now' },
      { type: 'links', items: [
        { label: 'Changelog', to: '/changelog', text: 'Every product release, newest first.' },
        { label: 'Roadmap', to: '/roadmap', text: 'What is being worked on next.' },
        { label: 'Blog', to: '/blog', text: 'Articles on website quality.' },
        { label: 'System status', to: '/status', text: 'Live status of the platform.' },
      ] },
      { type: 'h2', text: 'What will be announced here' },
      { type: 'list', items: [
        'Company announcements and official statements',
        'Major product launches',
        'Partnership and programme news',
      ] },
      { type: 'cta', title: 'Writing about Website Tester?', primary: { label: 'Media enquiries', to: '/contact/media' }, secondary: { label: 'Media kit', to: '/media' } },
    ],
    faqs: [
      { q: 'What is the difference between news and the changelog?', a: 'The changelog lists every product release. This page is for company announcements and official statements.' },
      { q: 'How do I hear about new features?', a: 'New features are listed in the changelog as they ship. You can also turn on product update emails in your notification settings.' },
      { q: 'Where can I check if the service is down?', a: 'The system status page shows the live status of the Website Tester platform.' },
      { q: 'Who do I contact about a news story?', a: 'Use the media enquiries page and we will reply by email.' },
    ],
  },

  '/media': {
    eyebrow: 'Media',
    title: 'Media centre',
    subtitle: 'Press releases, brand assets and company facts for journalists.',
    primaryCta: { label: 'Media enquiries', to: '/contact/media' },
    secondaryCta: { label: 'Press', to: '/press' },
    blocks: [
      { type: 'h2', text: 'Company facts' },
      { type: 'table', head: ['', ''], rows: [
        ['Product', 'Website auditing, monitoring and reporting'],
        ['Audit modules', '20, from performance and SEO to DNS & email-auth and brand consistency'],
        ['Standalone tools', '8 one-URL checks, all included on the Free plan'],
        ['Plans', 'Free ($0), Pro ($19 / month), Enterprise ($200 / month)'],
        ['Company', 'Part of Ullaa'],
      ] },
      { type: 'h2', text: 'Media kit' },
      { type: 'callout', tone: 'pending', text: 'Press releases, logos, product screenshots and approved brand assets have not been published yet. Until they are, request them through a media enquiry.' },
      { type: 'links', items: [
        { label: 'Press', to: '/press', text: 'About Website Tester and product news.' },
        { label: 'News', to: '/news', text: 'Official company announcements.' },
        { label: 'Features', to: '/features', text: 'A full overview of the product.' },
      ] },
      { type: 'cta', title: 'Need a quote, asset or interview?', primary: { label: 'Media enquiries', to: '/contact/media' }, secondary: CONTACT },
    ],
    faqs: [
      { q: 'Where can I download the Website Tester logo?', a: 'The logo and brand assets are not available to download yet. Request them through the media enquiries page.' },
      { q: 'How should I describe Website Tester in an article?', a: 'Website Tester is a website auditing workspace with 20 audit modules, 8 standalone tools, domain monitoring and shareable reports. It is part of Ullaa.' },
      { q: 'Can I use product screenshots in my coverage?', a: 'Approved screenshots will be part of the media kit. Until it is published, ask through a media enquiry and we will help.' },
      { q: 'How quickly do you reply to journalists?', a: 'We reply to media enquiries by email. A response time has not been published.' },
    ],
  },

  '/investors': {
    eyebrow: 'Investors',
    title: 'Investor information',
    subtitle: 'Information and materials for investors.',
    primaryCta: CONTACT,
    secondaryCta: { label: 'Governance', to: '/governance' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No investor information has been published. Website Tester is part of Ullaa, and any investor materials will be shared here once they are approved for release.' },
      { type: 'h2', text: 'What this page will cover' },
      { type: 'list', items: [
        'Company overview and ownership',
        'Investor materials and reports, where published',
        'Governance and oversight',
        'Contact route for investor enquiries',
      ] },
      { type: 'links', items: [
        { label: 'Governance', to: '/governance', text: 'Oversight and accountability.' },
        { label: 'News', to: '/news', text: 'Official company announcements.' },
        { label: 'Products', to: '/products', text: 'What Website Tester offers.' },
      ] },
      { type: 'cta', title: 'Investor enquiry?', text: 'Send a message through the contact form and we will reply by email.', primary: CONTACT, secondary: { label: 'About us', to: '/about' } },
    ],
    faqs: [
      { q: 'Is Website Tester a public company?', a: 'No listing has been published. Website Tester is part of Ullaa.' },
      { q: 'Where can I find financial reports?', a: 'No financial reports have been published. If any are released, they will be linked from this page.' },
      { q: 'How do I make an investor enquiry?', a: 'Use the contact form and mention that your message is an investor enquiry. We will reply by email.' },
      { q: 'Who oversees the company?', a: 'Governance details have not been published yet. They will appear on the governance page once confirmed.' },
    ],
  },

  '/sustainability': {
    eyebrow: 'Sustainability',
    title: 'Sustainability',
    subtitle: 'Our sustainability initiatives and commitments.',
    primaryCta: { label: 'ESG', to: '/esg' },
    secondaryCta: CONTACT,
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Our sustainability commitments have not been published yet. We will only state commitments and figures we can stand behind.' },
      { type: 'h2', text: 'What this page will cover' },
      { type: 'list', items: [
        'Sustainability commitments and how progress is tracked',
        'How we run our infrastructure',
        'Initiatives in our own operations',
      ] },
      { type: 'h2', text: 'Help for lighter websites' },
      { type: 'p', text: 'The Performance module checks page weight, image bytes, render-blocking resources and text compression. These checks are about speed, but they also point to data your pages may not need to send.' },
      { type: 'links', items: [
        { label: 'Performance module', to: '/modules/performance', text: 'Page weight, image bytes and compression.' },
        { label: 'ESG', to: '/esg', text: 'Environmental, social and governance information.' },
        { label: 'CSR', to: '/csr', text: 'Community programmes.' },
      ] },
      { type: 'cta', title: 'See what your pages weigh', primary: { label: 'Try Quick Check', to: '/tools/quick-check' }, secondary: START_FREE },
    ],
    faqs: [
      { q: 'Does Website Tester have a sustainability policy?', a: 'A sustainability policy has not been published yet. It will appear on this page once confirmed.' },
      { q: 'Can Website Tester help reduce my site’s page weight?', a: 'Yes. The Performance module reports total page weight, image bytes, render-blocking resources and text compression, so you can see what to trim.' },
      { q: 'Do you publish carbon figures?', a: 'No carbon or energy figures have been published. We will only share figures we have measured.' },
      { q: 'Who can I ask about sustainability for a supplier review?', a: 'Send your questions through the contact form. You can also review the procurement page for supplier information.' },
    ],
  },

  '/esg': {
    eyebrow: 'ESG',
    title: 'Environmental, social and governance',
    subtitle: 'How we approach environmental, social and governance matters.',
    primaryCta: { label: 'Trust centre', to: '/trust' },
    secondaryCta: CONTACT,
    blocks: [
      { type: 'callout', tone: 'pending', text: 'ESG information has not been published yet. This page will be updated with confirmed policies and data only.' },
      { type: 'h2', text: 'What we can point to today' },
      { type: 'features', items: [
        { icon: 'lock', title: 'Data protection', text: 'Workspace data is isolated per company account, with one first-party session cookie and no third-party tracking.' },
        { icon: 'clock', title: 'Defined retention', text: 'Uptime pings are deleted after 90 days. Audit history is kept for the lifetime of the project.' },
        { icon: 'eye', title: 'Accessibility checks', text: 'The Accessibility module helps customers check alt text, form labels, language and heading structure.' },
        { icon: 'shield', title: 'Responsible disclosure', text: 'A published process for reporting security vulnerabilities.' },
      ] },
      { type: 'h2', text: 'Related pages' },
      { type: 'links', items: [
        { label: 'Sustainability', to: '/sustainability' },
        { label: 'Corporate social responsibility', to: '/csr' },
        { label: 'Governance', to: '/governance' },
        { label: 'Privacy policy', to: '/legal/privacy' },
      ] },
      { type: 'cta', title: 'Completing an ESG questionnaire?', text: 'Send it through the contact form and we will reply by email.', primary: CONTACT, secondary: { label: 'Procurement', to: '/procurement' } },
    ],
    faqs: [
      { q: 'Do you publish an ESG report?', a: 'No ESG report has been published. If one is released, it will be linked from this page.' },
      { q: 'How is customer data protected?', a: 'Workspace data is isolated per company account, and our site uses one first-party session cookie with no third-party tracking. The security and privacy pages give more detail.' },
      { q: 'Can you complete our ESG supplier questionnaire?', a: 'Send the questionnaire through the contact form. We will answer with confirmed information only.' },
      { q: 'How long do you keep monitoring data?', a: 'Uptime pings are deleted after 90 days. Audit history and resolved-issue trails are kept for the lifetime of the project.' },
    ],
  },

  '/csr': {
    eyebrow: 'Corporate social responsibility',
    title: 'Corporate social responsibility',
    subtitle: 'Our community programmes and responsibilities beyond the product.',
    primaryCta: CONTACT,
    secondaryCta: { label: 'ESG', to: '/esg' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No CSR or community programmes have been published yet. Any programme will be described here once it is confirmed.' },
      { type: 'h2', text: 'What this page will cover' },
      { type: 'list', items: [
        'Community programmes and who they serve',
        'How organisations can take part',
        'Progress updates for each programme',
      ] },
      { type: 'h2', text: 'Free for everyone today' },
      { type: 'p', text: 'All 8 standalone tools are included on the Free plan, so anyone can check a site’s links, SSL certificate, DNS records, headers and more at no cost.' },
      { type: 'links', items: [
        { label: 'Standalone tools', to: '/tools', text: 'One-URL checks, free to use.' },
        { label: 'Community', to: '/community', text: 'Learn alongside other users.' },
        { label: 'Sustainability', to: '/sustainability', text: 'Our sustainability commitments.' },
      ] },
      { type: 'cta', title: 'Run a community organisation?', text: 'Tell us about your organisation and the websites you run.', primary: CONTACT, secondary: { label: 'Free tools', to: '/tools' } },
    ],
    faqs: [
      { q: 'Do you offer discounts for charities or non-profits?', a: 'No non-profit pricing has been published. Contact us to describe your organisation and what you need.' },
      { q: 'What can a small organisation use for free?', a: 'The Free plan is $0 and includes 1 project, 10 audits a month and all 8 standalone tools.' },
      { q: 'Can my organisation partner with you on a community programme?', a: 'Get in touch through the contact form with your proposal. Community programmes will be listed here once confirmed.' },
      { q: 'Where will programme updates be shared?', a: 'Updates will be posted on this page and announced on the news page.' },
    ],
  },

  '/governance': {
    eyebrow: 'Governance',
    title: 'Governance',
    subtitle: 'Our governance framework, oversight and accountability.',
    primaryCta: { label: 'Trust centre', to: '/trust' },
    secondaryCta: { label: 'Speak up', to: '/speak-up' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Our governance framework has not been published yet. Board, oversight and committee details will appear here once confirmed.' },
      { type: 'h2', text: 'Accountability you can use today' },
      { type: 'links', items: [
        { label: 'Speak up', to: '/speak-up', text: 'Raise an ethics, workplace or whistleblower concern.' },
        { label: 'Responsible disclosure', to: '/legal/responsible-disclosure', text: 'Report a security vulnerability.' },
        { label: 'Complaints', to: '/feedback/complaints', text: 'Tell us when something has gone wrong.' },
        { label: 'Legal centre', to: '/legal', text: 'Terms, privacy, cookies and other policies.' },
      ] },
      { type: 'h2', text: 'What this page will cover' },
      { type: 'list', items: [
        'How the company is overseen, including its relationship with Ullaa',
        'Roles and responsibilities for key decisions',
        'Policies on ethics, conflicts of interest and compliance',
        'How concerns are escalated and handled',
      ] },
      { type: 'cta', title: 'Governance question?', primary: CONTACT, secondary: { label: 'Compliance', to: '/trust/compliance' } },
    ],
    faqs: [
      { q: 'Who is accountable for decisions at Website Tester?', a: 'Our governance framework has not been published yet. It will set out roles and responsibilities once confirmed.' },
      { q: 'How do I report wrongdoing?', a: 'Use the Speak up pages, which include routes for anonymous, ethics, workplace and whistleblower reports.' },
      { q: 'How do I report a security vulnerability?', a: 'Follow the responsible disclosure process rather than using the contact form.' },
      { q: 'Where can I read your policies?', a: 'Terms, privacy, cookies, data processing and other policies are linked from the legal centre.' },
    ],
  },
};
