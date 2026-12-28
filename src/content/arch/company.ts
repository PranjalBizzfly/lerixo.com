// Company, offerings, customer and corporate pages from the site-architecture set.
// Facts must match src/content/catalog.ts, src/content/plans.ts and src/content/marketing.ts.
// Never invent history, people, offices, awards, customers or ESG data: say how to ask for it instead.
import type { ArchPage } from './types';

const START_FREE = { label: 'Start free', to: '/signup' };
const CONTACT = { label: 'Contact us', to: '/contact' };

export const COMPANY_PAGES: Record<string, ArchPage> = {
  // ---------------------------------------------------------------------------
  // About us
  // ---------------------------------------------------------------------------
  '/about/our-story': {
    eyebrow: 'Our story',
    title: 'The story behind Lerixo',
    subtitle: 'What Lerixo is, the problem it solves and how the product works today.',
    primaryCta: { label: 'About us', to: '/about' },
    secondaryCta: { label: 'Product changelog', to: '/changelog' },
    blocks: [
      { type: 'h2', text: 'Where we are today' },
      { type: 'p', text: 'Lerixo is a website auditing workspace with 20 audit modules, 8 standalone tools, severity-ranked findings, domain monitoring and shareable reports. It is part of Ullaa.' },
      { type: 'h2', text: 'The problem Lerixo solves' },
      { type: 'p', text: 'Websites change all the time. A release breaks a link, a tag goes missing or a certificate gets close to its expiry date, and a visitor is often the first to notice. Lerixo exists so that you find these issues first.' },
      { type: 'h2', text: 'What the product does today' },
      { type: 'features', items: [
        { icon: 'search', title: 'Audits', text: '20 modules check performance, SEO, accessibility, content, security, tracking and more.' },
        { icon: 'bell', title: 'Monitoring', text: 'Domain monitors and severity-based email alerts tell you when something needs attention.' },
        { icon: 'file', title: 'Reports', text: 'PDF, JSON and CSV exports, plus signed share links for people without an account.' },
        { icon: 'zap', title: 'Quick checks', text: '8 standalone tools inspect a single URL without a project.' },
      ] },
      { type: 'links', items: [
        { label: 'Changelog', to: '/changelog', text: 'Product updates, newest first.' },
        { label: 'Roadmap', to: '/roadmap', text: 'What you can use today, and how to suggest what comes next.' },
        { label: 'Mission and vision', to: '/about/mission-vision', text: 'What we are working towards.' },
      ] },
      { type: 'cta', title: 'Want to know more about the company?', primary: CONTACT, secondary: { label: 'Press and media', to: '/press' } },
    ],
    faqs: [
      { q: 'When was Lerixo founded?', a: 'This page is about the product rather than company dates. If you need company details for an article or a supplier check, ask through the contact form.' },
      { q: 'Who owns Lerixo?', a: 'Lerixo is part of Ullaa.' },
      { q: 'Where can I see how the product has changed over time?', a: 'See the changelog for product updates.' },
      { q: 'Why does Lerixo exist?', a: 'To help teams find website issues before their visitors do. Audits, monitoring and reports all serve that goal.' },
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
      { type: 'p', text: 'Lerixo audits, monitors and reports on the websites you run, so problems are found by you rather than your visitors. Every part of the product, from the 20 audit modules to severity alerts, serves that goal.' },
      { type: 'h2', text: 'Principles that shape the product' },
      { type: 'features', items: [
        { icon: 'check', title: 'Consistent results', text: 'Every check is rule-based, so the same page produces the same findings.' },
        { icon: 'chart', title: 'Clear priorities', text: 'Five severity levels and a health score from 0 to 100 show what to fix first.' },
        { icon: 'sparkles', title: 'AI as a helper', text: 'AI summaries and code patches are optional and use your own provider key.' },
        { icon: 'lock', title: 'Privacy-minded', text: 'One first-party session cookie and no third-party tracking.' },
      ] },
      { type: 'h2', text: 'Our mission in one sentence' },
      { type: 'p', text: 'Help every team that runs a website catch its issues before users do.' },
      { type: 'cta', title: 'See the mission in practice', text: 'Run an audit and see which issues your visitors would have found first.', primary: START_FREE, secondary: { label: 'How it works', to: '/how-it-works' } },
    ],
    faqs: [
      { q: 'What is Lerixo trying to achieve?', a: 'We want teams to find website problems before their visitors do. The product audits, monitors and reports on sites to make that possible.' },
      { q: 'Why are findings rule-based rather than AI-first?', a: 'Rule-based checks give the same result on the same page every time. That makes findings easier to trust, compare over time and act on.' },
      { q: 'What is the vision behind Lerixo?', a: 'Our aim is simple: the people who run a website should be the first to know when something is wrong with it. The principles on this page guide how we build towards that.' },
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
        { icon: 'eye', title: 'Honest product', text: 'We describe what the product does today, and AI output is labelled as AI.' },
        { icon: 'lock', title: 'Privacy-minded', text: 'One first-party session cookie and no third-party tracking on our own site.' },
        { icon: 'users', title: 'You stay in control', text: 'AI is optional, you bring your own provider key, and you choose which modules run.' },
      ] },
      { type: 'p', text: 'You can see these principles in the product: each finding states its severity and a suggested fix, and AI Visual Review findings are labelled as AI-generated.' },
      { type: 'h2', text: 'What this means for you' },
      { type: 'list', items: [
        'You can repeat an audit and compare the results fairly.',
        'You decide which modules run and whether AI is used at all.',
        'Your workspace data stays separate from every other company account.',
        'You can raise a concern with us through the Speak up pages.',
      ] },
      { type: 'links', items: [
        { label: 'Speak up', to: '/speak-up', text: 'Raise an ethics or workplace concern.' },
        { label: 'Security', to: '/security', text: 'How we handle your data.' },
        { label: 'Governance', to: '/governance', text: 'Oversight and accountability.' },
      ] },
      { type: 'cta', title: 'Share our way of working?', primary: { label: 'See careers', to: '/careers' }, secondary: CONTACT },
    ],
    faqs: [
      { q: 'What does deterministic first mean?', a: 'It means a check should give the same result every time it runs on the same page. Findings you can repeat are findings you can trust.' },
      { q: 'How do you keep product claims honest?', a: 'We state what Lerixo does and where its limits are. For example, the security checks are configuration checks and not a penetration test, and we say so.' },
      { q: 'How are AI-generated findings marked?', a: 'Findings from the AI Visual Review module are labelled as AI-generated. That way you always know which results came from rules and which came from AI.' },
      { q: 'How can I raise a concern about our conduct?', a: 'Use the Speak up pages to report ethics or workplace concerns. You can also send a message through the contact form.' },
    ],
  },

  '/about/leadership': {
    eyebrow: 'Leadership',
    title: 'Reach the people behind Lerixo',
    subtitle: 'Who is behind the product, and how to get your message to the right person.',
    primaryCta: { label: 'About us', to: '/about' },
    secondaryCta: CONTACT,
    blocks: [
      { type: 'h2', text: 'Who is behind Lerixo' },
      { type: 'p', text: 'Lerixo is part of Ullaa. The work covers audit checks, monitoring, reporting and the API, and our team page explains each area.' },
      { type: 'h2', text: 'What to contact us about' },
      { type: 'list', items: [
        'Media interviews and comment requests: choose the "Press" category',
        'Partnership and reseller proposals',
        'Enterprise plans and security reviews',
        'Concerns about conduct, through the Speak up pages',
      ] },
      { type: 'links', items: [
        { label: 'Governance', to: '/governance', text: 'Oversight and accountability.' },
        { label: 'Our team', to: '/about/team', text: 'The teams behind the product.' },
        { label: 'Media enquiries', to: '/contact/media', text: 'Interview and comment requests.' },
      ] },
      { type: 'cta', title: 'Need to reach the leadership team?', text: 'Send a message and tell us what it is about. We will make sure it reaches the right person.', primary: CONTACT, secondary: { label: 'Media enquiries', to: '/contact/media' } },
    ],
    faqs: [
      { q: 'Who runs Lerixo?', a: 'Lerixo is part of Ullaa. If you need to reach a decision maker, send a message through the contact form and say what it is about.' },
      { q: 'How is Lerixo related to Ullaa?', a: 'Lerixo is part of Ullaa. It is the website auditing, monitoring and reporting workspace.' },
      { q: 'Can I request an interview with a company leader?', a: 'Yes. Send a request through the media enquiries page and we will reply by email.' },
      { q: 'How do I send something to the leadership team?', a: 'Use the contact form, choose the category that fits best and describe your request. We reply by email.' },
    ],
  },

  '/about/team': {
    eyebrow: 'Our team',
    title: 'The teams behind Lerixo',
    subtitle: 'How the work is organised across the product, from audit checks to monitoring, reports and the API.',
    primaryCta: { label: 'Careers', to: '/careers' },
    secondaryCta: { label: 'About us', to: '/about' },
    blocks: [
      { type: 'h2', text: 'What the product needs' },
      { type: 'p', text: 'Lerixo covers several areas of work. These describe the product, not a published team structure.' },
      { type: 'features', items: [
        { icon: 'search', title: 'Auditing', text: 'Rule-based checks across performance, SEO, accessibility, content, security, DNS and more.' },
        { icon: 'gauge', title: 'Monitoring', text: 'Uptime, SSL and DNS monitoring with incident history.' },
        { icon: 'file', title: 'Reporting', text: 'Exports, share links and optional AI summaries.' },
        { icon: 'code', title: 'Platform', text: 'The REST API, scoped API keys and signed webhooks.' },
      ] },
      { type: 'h2', text: 'Working with us' },
      { type: 'p', text: 'Questions about a check, a report or the API are welcome. Tell us which area your message is about so it reaches the right people.' },
      { type: 'cta', title: 'Want to join us?', text: 'Open roles are listed on the careers page as they are published.', primary: { label: 'See careers', to: '/careers' }, secondary: CONTACT },
    ],
    faqs: [
      { q: 'How many people work at Lerixo?', a: 'This page describes the work rather than headcount. If you need company details for a supplier check, ask through the contact form.' },
      { q: 'What kind of work goes into the product?', a: 'The product spans auditing, monitoring, reporting and an API platform. Each area needs its own checks, infrastructure and design work.' },
      { q: 'Where can I find open roles?', a: 'Open roles are listed on the careers page as they are published. You can also introduce yourself through the contact form.' },
      { q: 'Can I talk to someone on the product team?', a: 'Yes. Send your question through the contact form and we will pass it to the right person.' },
    ],
  },

  '/about/locations': {
    eyebrow: 'Locations',
    title: 'Reach us from anywhere',
    subtitle: 'Lerixo is an online workspace. Here is how to contact the right team.',
    primaryCta: CONTACT,
    secondaryCta: { label: 'Office locations', to: '/contact/locations' },
    blocks: [
      { type: 'h2', text: 'An online product' },
      { type: 'p', text: 'Lerixo runs in your browser, so you can use it and get help wherever you are. Pricing is shown for your country automatically.' },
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
      { q: 'Where is Lerixo based?', a: 'Lerixo is an online product and is part of Ullaa. For a postal or registered address, ask through the contact form and say what it is for.' },
      { q: 'Can I visit an office?', a: 'We handle enquiries online. For a walk-through of the product, book a demo.' },
      { q: 'Does my location affect pricing?', a: 'Pricing automatically detects your country to set the billing currency. Payments are processed by Stripe and Razorpay.' },
      { q: 'What is the fastest way to reach you?', a: 'The contact form is the fastest route. Choose the topic that fits and we will reply by email.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Offerings
  // ---------------------------------------------------------------------------
  '/products': {
    eyebrow: 'Products',
    title: 'Lerixo: audit, monitor and report on your websites',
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
      { q: 'What products does Lerixo offer?', a: 'Lerixo is a single workspace that combines audits, standalone tools, monitoring, reports and an API. You choose the plan that matches how many sites you run.' },
      { q: 'What is the difference between a module and a tool?', a: 'Modules run as part of a project audit and their findings are tracked over time. Tools are one-URL checks you can run without setting up a project.' },
      { q: 'Which plan includes the REST API?', a: 'REST API keys and HMAC-SHA256 signed webhooks are included in the Enterprise plan.' },
      { q: 'Can I try the product without paying?', a: 'Yes. The Free plan is $0 and includes 1 project, 10 audits a month and all 8 standalone tools.' },
      { q: 'Does the product need a browser extension or a code snippet?', a: 'No. Audits work from your site’s URL. The optional Live Browser module runs a real headless Chromium browser on our side.' },
    ],
  },

  '/services': {
    eyebrow: 'Services',
    title: 'Help with Lerixo',
    subtitle: 'Demos, documentation and support to get your team up and running.',
    primaryCta: { label: 'Contact sales', to: '/contact/sales' },
    secondaryCta: { label: 'Book a demo', to: '/demo' },
    blocks: [
      { type: 'p', text: 'Lerixo is a self-service product: you run the audits, and your team or agency makes the fixes. These are the ways we can help you get started.' },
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
      { type: 'cta', title: 'Need help rolling out Lerixo?', text: 'Tell us what you need and we will reply by email.', primary: { label: 'Contact sales', to: '/contact/sales' }, secondary: { label: 'Enterprise', to: '/enterprise' } },
    ],
    faqs: [
      { q: 'Do you offer consulting or implementation services?', a: 'Lerixo is a self-service workspace. If you need more help than the documentation and support provide, contact sales and describe what you need.' },
      { q: 'How can I get help setting up audits in CI/CD?', a: 'Start with the CI/CD guide in the documentation. Enterprise customers can also contact sales for help with their setup.' },
      { q: 'Can someone show me the product before I sign up?', a: 'Yes. Request a demo and we will walk through audits, severity triage, monitoring and reporting on your own site.' },
      { q: 'Can an agency fix the issues Lerixo finds?', a: 'Yes. Every finding includes a suggested fix, and you can send an agency a share link or an export. Agencies can also apply to our partner programme.' },
    ],
  },

  '/solutions': {
    eyebrow: 'Solutions',
    title: 'Solutions for the way you run websites',
    subtitle: 'See how Lerixo fits your team, your industry and your platform.',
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
    subtitle: 'The website problems that matter most in each industry, and how Lerixo helps.',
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
      { type: 'p', text: 'These pages cover the most common cases. The same 20 modules apply to any public website, whatever the sector.' },
      { type: 'cta', title: 'Your industry not listed?', text: 'The 20 audit modules apply to any public website. Tell us about your sector and we will help you get set up.', primary: CONTACT, secondary: START_FREE },
    ],
    faqs: [
      { q: 'Does Lerixo work for industries not listed here?', a: 'Yes. The audit modules check any public website, whatever the sector. The listed industries simply have dedicated pages.' },
      { q: 'What matters most for an online shop?', a: 'Working calls to action, fast pages, tracking that fires and solid security. The ecommerce page explains which checks cover each.' },
      { q: 'Are there industry-specific compliance checks?', a: 'No industry-specific compliance checks are published. Modules such as Accessibility and Security cover general best practice.' },
      { q: 'What if my industry is not listed?', a: 'You do not need a dedicated page to use Lerixo. The audit modules work on any public website, and we can help you choose which ones to run.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Customers
  // ---------------------------------------------------------------------------
  '/case-studies': {
    eyebrow: 'Case studies',
    title: 'Customer case studies',
    subtitle: 'How to see what Lerixo finds on your own site, and how to share your experience with us.',
    primaryCta: { label: 'Customers', to: '/customers' },
    secondaryCta: START_FREE,
    blocks: [
      { type: 'p', text: 'We only publish customer accounts with permission, and there are none to show today. You can judge Lerixo on your own site instead: the Free plan includes 10 audits a month and all 8 standalone tools.' },
      { type: 'h2', text: 'Try it as your own case study' },
      { type: 'steps', items: [
        { title: 'Run an audit', text: 'Create a project for your site and run the modules you care about.' },
        { title: 'Fix the most severe issues', text: 'Start with Critical and Major findings. Each one has a suggested fix.' },
        { title: 'Run it again', text: 'Compare the two runs and check that the health score has improved.' },
        { title: 'Share the result', text: 'Export a report or send a share link to your team or client.' },
      ] },
      { type: 'h2', text: 'See typical setups now' },
      { type: 'links', items: [
        { label: 'For agencies', to: '/solutions/agencies', text: 'Pitch, onboard and retain clients with audits and reports.' },
        { label: 'For SaaS', to: '/solutions/saas', text: 'Audits on every deploy.' },
        { label: 'For ecommerce', to: '/solutions/ecommerce', text: 'Protect the pages that make you money.' },
      ] },
      { type: 'cta', title: 'Would you share your story?', text: 'If Lerixo has helped your team, we would like to hear from you.', primary: CONTACT, secondary: { label: 'Success stories', to: '/success-stories' } },
    ],
    faqs: [
      { q: 'Are there any case studies yet?', a: 'There are none on this page today. We only publish them with the customer’s permission. You can try Lerixo on your own site with the Free plan.' },
      { q: 'How is a case study different from a success story?', a: 'A case study is a detailed account of a customer’s setup and approach. A success story is a shorter summary of the outcome.' },
      { q: 'Can my company be featured in a case study?', a: 'Yes, we would like to hear from you. Get in touch through the contact form and tell us how you use Lerixo.' },
      { q: 'Will case studies include figures?', a: 'Only figures the customer has measured and approved for publication. We do not estimate results on a customer’s behalf.' },
    ],
  },

  '/testimonials': {
    eyebrow: 'Testimonials',
    title: 'What customers say',
    subtitle: 'How we collect customer feedback, and how to share yours.',
    primaryCta: { label: 'Customers', to: '/customers' },
    secondaryCta: START_FREE,
    blocks: [
      { type: 'p', text: 'We only publish customer accounts with permission, and there are none to show today. If you use Lerixo, we would like to hear from you.' },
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
      { q: 'Are the testimonials on this page real?', a: 'We only show real quotes that a customer has authorised. There are none on this page today, and we will not make one up.' },
      { q: 'Can I give a testimonial?', a: 'Yes. Share your experience through the feedback page and let us know you are happy for it to be quoted.' },
      { q: 'Can I withdraw a testimonial later?', a: 'Yes. Contact us and we will remove it from the site.' },
      { q: 'Will you edit what I say?', a: 'A quote is only published in the wording the customer has authorised.' },
    ],
  },

  '/success-stories': {
    eyebrow: 'Success stories',
    title: 'What success looks like with Lerixo',
    subtitle: 'The outcomes Lerixo is built for, and how to measure them on your own site.',
    primaryCta: { label: 'Case studies', to: '/case-studies' },
    secondaryCta: START_FREE,
    blocks: [
      { type: 'p', text: 'We only publish customer accounts with permission, and there are none to show today. The goals below show what the product is built to help with.' },
      { type: 'h2', text: 'Outcomes the product is built for' },
      { type: 'p', text: 'These are the goals Lerixo is designed around, not reported customer results.' },
      { type: 'features', items: [
        { icon: 'bell', title: 'Find problems first', text: 'Severity alerts tell you about new issues before your visitors report them.' },
        { icon: 'chart', title: 'Track improvement', text: 'Each project’s health score from 0 to 100 shows whether quality is getting better.' },
        { icon: 'share', title: 'Share progress', text: 'Signed share links and exports show clients and stakeholders what has been fixed.' },
      ] },
      { type: 'cta', title: 'Start your own story', primary: START_FREE, secondary: CONTACT },
    ],
    faqs: [
      { q: 'What counts as a success story?', a: 'A short account of a measurable outcome a customer has achieved with Lerixo. Each one will be approved by the customer before it is published.' },
      { q: 'How can I measure my own progress?', a: 'Each project has a health score from 0 to 100, and audit history is kept for the lifetime of the project. Comparing audits shows what has changed.' },
      { q: 'Why are there no customer stories here?', a: 'We only publish outcomes that a customer has documented and approved. In the meantime, you can measure your own results by comparing audits over time.' },
      { q: 'Can I suggest my team for a success story?', a: 'Yes. Send us a message through the contact form with a short summary of your results.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Corporate
  // ---------------------------------------------------------------------------
  '/news': {
    eyebrow: 'News',
    title: 'Company news',
    subtitle: 'Where to follow Lerixo, and how to contact us about a story.',
    primaryCta: { label: 'Press', to: '/press' },
    secondaryCta: { label: 'Changelog', to: '/changelog' },
    blocks: [
      { type: 'p', text: 'Lerixo is a website auditing workspace with 20 audit modules and 8 standalone tools, and it is part of Ullaa. The pages below are the best places to follow it.' },
      { type: 'h2', text: 'Where to follow updates now' },
      { type: 'links', items: [
        { label: 'Changelog', to: '/changelog', text: 'Product updates, newest first.' },
        { label: 'Roadmap', to: '/roadmap', text: 'What you can use today, and how to suggest what comes next.' },
        { label: 'Blog', to: '/blog', text: 'Articles on website quality.' },
        { label: 'System status', to: '/status', text: 'What to do if something is not working.' },
      ] },
      { type: 'h2', text: 'Topics we share news about' },
      { type: 'list', items: [
        'Company announcements and official statements',
        'Major product launches',
        'Partnership and programme news',
      ] },
      { type: 'cta', title: 'Writing about Lerixo?', primary: { label: 'Media enquiries', to: '/contact/media' }, secondary: { label: 'Media kit', to: '/media' } },
    ],
    faqs: [
      { q: 'What is the difference between news and the changelog?', a: 'The changelog lists every product release. This page is for company announcements and official statements.' },
      { q: 'How do I hear about new features?', a: 'New features are listed in the changelog as they ship. You can also turn on product update emails in your notification settings.' },
      { q: 'Where can I check if the service is down?', a: 'The system status page shows the live status of the Lerixo platform.' },
      { q: 'Who do I contact about a news story?', a: 'Use the media enquiries page and we will reply by email.' },
    ],
  },

  '/media': {
    eyebrow: 'Media',
    title: 'Media centre',
    subtitle: 'Company facts for journalists, and how to request brand assets.',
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
      { type: 'p', text: 'Need a logo, a product screenshot or a quote? Send a request through the contact form, choose the "Press" category, and tell us what you need, the format and your deadline.' },
      { type: 'links', items: [
        { label: 'Press', to: '/press', text: 'About Lerixo and product news.' },
        { label: 'News', to: '/news', text: 'Official company announcements.' },
        { label: 'Features', to: '/features', text: 'A full overview of the product.' },
      ] },
      { type: 'cta', title: 'Need a quote, asset or interview?', primary: { label: 'Media enquiries', to: '/contact/media' }, secondary: CONTACT },
    ],
    faqs: [
      { q: 'Where can I download the Lerixo logo?', a: 'Request it through the contact form with the "Press" category. Tell us where it will appear and which format you need.' },
      { q: 'How should I describe Lerixo in an article?', a: 'Lerixo is a website auditing workspace with 20 audit modules, 8 standalone tools, domain monitoring and shareable reports. It is part of Ullaa.' },
      { q: 'Can I use product screenshots in my coverage?', a: 'Approved screenshots will be part of the media kit. Until it is published, ask through a media enquiry and we will help.' },
      { q: 'How quickly do you reply to journalists?', a: 'We reply to media enquiries by email. Include your deadline so we can take it into account.' },
    ],
  },

  '/investors': {
    eyebrow: 'Investors',
    title: 'Investor information',
    subtitle: 'What Lerixo is, and how to send an investor enquiry.',
    primaryCta: CONTACT,
    secondaryCta: { label: 'Governance', to: '/governance' },
    blocks: [
      { type: 'h2', text: 'Lerixo at a glance' },
      { type: 'list', items: [
        'A website auditing, monitoring and reporting workspace, part of Ullaa',
        '20 audit modules and 8 standalone tools',
        'Three plans: Free, Pro at $19 a month and Enterprise at $200 a month',
      ] },
      { type: 'h2', text: 'Investor enquiries' },
      { type: 'p', text: 'Send your question through the contact form and say who you represent. We reply by email.' },
      { type: 'links', items: [
        { label: 'Governance', to: '/governance', text: 'Oversight and accountability.' },
        { label: 'News', to: '/news', text: 'Official company announcements.' },
        { label: 'Products', to: '/products', text: 'What Lerixo offers.' },
      ] },
      { type: 'cta', title: 'Investor enquiry?', text: 'Send a message through the contact form and we will reply by email.', primary: CONTACT, secondary: { label: 'About us', to: '/about' } },
    ],
    faqs: [
      { q: 'Is Lerixo a public company?', a: 'No listing has been published. Lerixo is part of Ullaa.' },
      { q: 'Where can I find financial reports?', a: 'No financial reports have been published. If any are released, they will be linked from this page.' },
      { q: 'How do I make an investor enquiry?', a: 'Use the contact form and mention that your message is an investor enquiry. We will reply by email.' },
      { q: 'Who oversees the company?', a: 'Lerixo is part of Ullaa. For specific questions about oversight, use the contact form.' },
    ],
  },

  '/sustainability': {
    eyebrow: 'Sustainability',
    title: 'Sustainability',
    subtitle: 'How Lerixo helps you build lighter web pages.',
    primaryCta: { label: 'ESG', to: '/esg' },
    secondaryCta: CONTACT,
    blocks: [
      { type: 'h2', text: 'How a lighter website helps' },
      { type: 'p', text: 'Smaller pages move less data every time someone visits. Lerixo helps you find the weight you can remove.' },
      { type: 'features', items: [
        { icon: 'gauge', title: 'Page weight', text: 'The Performance module measures total page weight and image bytes.' },
        { icon: 'zap', title: 'Compression', text: 'It flags text that is sent without compression.' },
        { icon: 'layers', title: 'Render-blocking files', text: 'It lists scripts and styles that delay the page.' },
      ] },
      { type: 'p', text: 'We do not make claims about our own environmental performance on this page.' },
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
      { q: 'Does Lerixo have a sustainability policy?', a: 'This page covers what the product can help you with, not a company policy. If you need an answer for a questionnaire, send it through the contact form.' },
      { q: 'Can Lerixo help reduce my site’s page weight?', a: 'Yes. The Performance module reports total page weight, image bytes, render-blocking resources and text compression, so you can see what to trim.' },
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
      { type: 'p', text: 'This page lists the practices you can check in the product today. We do not publish ESG scores or figures.' },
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
    subtitle: 'What Lerixo offers beyond paid plans, and how to suggest a project.',
    primaryCta: CONTACT,
    secondaryCta: { label: 'ESG', to: '/esg' },
    blocks: [
      { type: 'h2', text: 'What anyone can use for free' },
      { type: 'list', items: [
        'All 8 standalone tools are on the Free plan, which costs $0',
        'The documentation and testing guides are open to everyone',
        'The Accessibility module helps teams find missing alt text, labels and language settings',
      ] },
      { type: 'h2', text: 'Suggest a project' },
      { type: 'p', text: 'If you run a community or non-profit website and think Lerixo could help, tell us about it through the contact form.' },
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
      { q: 'Can my organisation partner with you on a community programme?', a: 'Send your proposal through the contact form. Tell us about your organisation and the websites involved, and we will reply by email.' },
      { q: 'Where will programme updates be shared?', a: 'Updates will be posted on this page and announced on the news page.' },
    ],
  },

  '/governance': {
    eyebrow: 'Governance',
    title: 'Governance',
    subtitle: 'How to raise a concern with us and where our policies are.',
    primaryCta: { label: 'Trust centre', to: '/trust' },
    secondaryCta: { label: 'Speak up', to: '/speak-up' },
    blocks: [
      { type: 'p', text: 'Lerixo is part of Ullaa. This page shows how to hold us to account, from security reports to complaints.' },
      { type: 'h2', text: 'Accountability you can use today' },
      { type: 'links', items: [
        { label: 'Speak up', to: '/speak-up', text: 'Raise an ethics, workplace or whistleblower concern.' },
        { label: 'Responsible disclosure', to: '/legal/responsible-disclosure', text: 'Report a security vulnerability.' },
        { label: 'Complaints', to: '/feedback/complaints', text: 'Tell us when something has gone wrong.' },
        { label: 'Legal centre', to: '/legal', text: 'Terms, privacy, cookies and other policies.' },
      ] },
      { type: 'h2', text: 'What you can expect from us' },
      { type: 'list', items: [
        'Security reports are handled through responsible disclosure',
        'Complaints and conduct concerns each have their own page',
        'Workspace data is kept separate for each company account',
        'AI-generated findings are labelled',
      ] },
      { type: 'cta', title: 'Governance question?', primary: CONTACT, secondary: { label: 'Compliance', to: '/trust/compliance' } },
    ],
    faqs: [
      { q: 'Who is accountable for decisions at Lerixo?', a: 'Lerixo is part of Ullaa. To question a decision, use the complaints page or the contact form and describe what happened.' },
      { q: 'How do I report wrongdoing?', a: 'Use the Speak up pages, which include routes for anonymous, ethics, workplace and whistleblower reports.' },
      { q: 'How do I report a security vulnerability?', a: 'Follow the responsible disclosure process rather than using the contact form.' },
      { q: 'Where can I read your policies?', a: 'Terms, privacy, cookies, data processing and other policies are linked from the legal centre.' },
    ],
  },
};
