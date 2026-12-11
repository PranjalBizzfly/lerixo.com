import type { ArchPage } from './types';

// Resources, business ecosystem and technology ecosystem pages from the site architecture.
// Facts come from catalog.ts, plans.ts, docs.ts and marketing.ts. Anything not yet published is marked 'pending'.

const START_FREE = { label: 'Start free', to: '/signup' };
const PARTNER_FORM = { label: 'Apply on the partners page', to: '/partners#form' };

export const BUSINESS_PAGES: Record<string, ArchPage> = {
  // ---------------------------------------------------------------------------
  // Resources
  // ---------------------------------------------------------------------------
  '/insights': {
    eyebrow: 'Insights',
    title: 'Insights on website quality',
    subtitle: 'Expert perspectives, industry analysis and technology trends in website testing, monitoring and auditing.',
    primaryCta: { label: 'Read the blog', to: '/blog' },
    secondaryCta: { label: 'Guides', to: '/guides' },
    blocks: [
      { type: 'h2', text: 'What insights will cover' },
      { type: 'list', items: [
        'How teams decide what to test, and how often',
        'Changes in web standards such as Core Web Vitals and accessibility guidelines',
        'Where rule-based checks end and human or AI review begins',
        'Lessons from running audits across many sites at once',
      ] },
      { type: 'callout', tone: 'pending', text: 'Insight articles have not been published yet. Until they are, the blog covers testing practice in depth.' },
      { type: 'h2', text: 'Read now on the blog' },
      { type: 'links', items: [
        { label: 'Manual testing vs automated testing', to: '/blog/manual-vs-automated-testing', text: 'Where human judgement wins and where scripts win.' },
        { label: 'Website testing best practices for developers', to: '/blog/website-testing-best-practices-for-developers', text: 'Habits that keep regressions out of production.' },
        { label: 'How visual regression testing works', to: '/blog/how-visual-regression-testing-works', text: 'Catching visual changes nobody looked for.' },
        { label: 'Website security testing explained', to: '/blog/website-security-testing-explained', text: 'Configuration checks, scanning and penetration testing compared.' },
      ] },
      { type: 'cta', title: 'See what an audit finds on your site', primary: START_FREE, secondary: { label: 'Try Quick Check', to: '/tools/quick-check' } },
    ],
    faqs: [
      { q: 'How are insights different from the blog?', a: 'The blog explains how to test specific things. Insights will step back and look at trends and wider questions in website quality.' },
      { q: 'Are insight articles published yet?', a: 'Not yet. This page will list them once they are, and the blog is the best place to read in the meantime.' },
      { q: 'Will insights promote Website Tester features?', a: 'They will focus on the topic first. Where a product feature is relevant, it will be described as it works today and not as a future promise.' },
      { q: 'Can I suggest a topic for an insight article?', a: 'Yes. Send your suggestion through the contact form and tell us what question you would like answered.' },
    ],
  },

  '/guides': {
    eyebrow: 'Guides',
    title: 'Practical guides and checklists',
    subtitle: 'Step-by-step tutorials for setting up Website Tester and for testing websites well.',
    primaryCta: { label: 'Open the docs', to: '/docs' },
    secondaryCta: { label: 'Read the blog', to: '/blog' },
    blocks: [
      { type: 'h2', text: 'Product guides' },
      { type: 'links', items: [
        { label: 'Quickstart', to: '/docs/getting-started/quickstart', text: 'Create a project and run your first audit.' },
        { label: 'Audits in CI/CD', to: '/docs/guides/ci-cd', text: 'Trigger an audit on every deploy.' },
        { label: 'Scheduled audits', to: '/docs/guides/scheduled-audits', text: 'Run audits on a regular schedule.' },
        { label: 'Sharing reports', to: '/docs/guides/sharing-reports', text: 'Send clients and colleagues a signed share link.' },
        { label: 'Custom search rules', to: '/docs/guides/custom-search-rules', text: 'Search every page for text or patterns you choose.' },
        { label: 'Set up SPF, DKIM and DMARC', to: '/docs/guides/email-auth-setup', text: 'Fix DNS and email-auth findings.' },
      ] },
      { type: 'h2', text: 'Testing checklists' },
      { type: 'links', items: [
        { label: 'How to test a website before launching', to: '/blog/how-to-test-a-website-before-launching', text: 'A pre-launch checklist from functionality to security.' },
        { label: 'Complete SEO testing guide', to: '/blog/seo-testing-guide', text: 'Crawlability, indexability and on-page signals.' },
        { label: 'Website accessibility testing guide', to: '/blog/website-accessibility-testing-guide', text: 'Testing against WCAG 2.2 AA.' },
        { label: 'How to find and fix broken links', to: '/blog/find-and-fix-broken-links', text: 'A workflow for dead links and redirects.' },
        { label: '10 ways to improve website loading speed', to: '/blog/improve-website-loading-speed', text: 'From server response to images and fonts.' },
      ] },
      { type: 'callout', tone: 'info', text: 'Product guides live in the documentation. Testing checklists that apply to any website are published on the blog.' },
      { type: 'cta', title: 'Put a checklist into practice', primary: START_FREE, secondary: { label: 'Free tools', to: '/tools' } },
    ],
    faqs: [
      { q: 'Where do product setup guides live?', a: 'In the documentation under Guides. They cover CI/CD, scheduled audits, sharing reports, exports, AI summaries, custom search, brand rules, Live Browser and email authentication.' },
      { q: 'Do the checklists only work with Website Tester?', a: 'No. The blog checklists describe good testing practice for any website, and you can follow them by hand or with any tool.' },
      { q: 'Which guide should I read first?', a: 'Start with the Quickstart in the docs. It takes you from creating a project to reading your first audit results.' },
      { q: 'Is there a guide for fixing email authentication findings?', a: 'Yes. The SPF, DKIM and DMARC guide explains each record, gives an example DMARC record and shows how to verify the fix.' },
      { q: 'Can I request a new guide?', a: 'Yes. Tell us what you are trying to do through the contact form and we will consider it for the docs or the blog.' },
    ],
  },

  '/research-reports': {
    eyebrow: 'Research reports',
    title: 'Research reports',
    subtitle: 'Studies, survey findings and data-led reports on website quality.',
    primaryCta: { label: 'Read the blog', to: '/blog' },
    secondaryCta: { label: 'Contact us', to: '/contact' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No research reports have been published yet. This page will list them once they are, with the method behind each one explained.' },
      { type: 'h2', text: 'What reports will cover' },
      { type: 'list', items: [
        'Common issue types found across performance, SEO, accessibility and security',
        'How site quality changes between releases',
        'Adoption of practices such as security headers and email authentication',
        'Survey findings from teams that build and maintain websites',
      ] },
      { type: 'h2', text: 'How we will handle data' },
      { type: 'p', text: 'Each company workspace is isolated, and customer audit data stays in that workspace. Any report will state where its data came from and how it was collected.' },
      { type: 'links', items: [
        { label: 'Privacy', to: '/docs/account/privacy', text: 'How Website Tester handles your data.' },
        { label: 'Guides', to: '/guides', text: 'Practical guides you can use today.' },
      ] },
      { type: 'cta', title: 'Want to hear when the first report is out?', primary: { label: 'Contact us', to: '/contact' }, secondary: { label: 'Read the blog', to: '/blog' } },
    ],
    faqs: [
      { q: 'Has Website Tester published any research yet?', a: 'No. Reports will appear on this page once they are ready, and none are listed until then.' },
      { q: 'Will reports use data from my audits?', a: 'Each company workspace is isolated. Every report will explain where its data came from, so you can see exactly what was used.' },
      { q: 'Why is this page at /research-reports and not /reports?', a: 'The /reports page describes the reporting feature inside the product. Research lives here so the two are not confused.' },
      { q: 'Can I take part in a survey?', a: 'No survey is running at the moment. If you would like to be contacted when one starts, let us know through the contact form.' },
    ],
  },

  '/whitepapers': {
    eyebrow: 'Whitepapers',
    title: 'Whitepapers',
    subtitle: 'Technical and business papers on how website auditing works and how to make the case for it.',
    primaryCta: { label: 'How it works', to: '/how-it-works' },
    secondaryCta: { label: 'Security', to: '/security' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No whitepapers have been published yet. Until they are, the pages below cover the same ground.' },
      { type: 'h2', text: 'Planned topics' },
      { type: 'features', items: [
        { icon: 'layers', title: 'How the audit engine works', text: 'Static HTML and network parsing for 19 modules, and headless Chromium for the optional Live Browser.' },
        { icon: 'chart', title: 'Severity and health scoring', text: 'How five severity levels and a 0 to 100 health score help teams decide what to fix first.' },
        { icon: 'shield', title: 'Security and data handling', text: 'Workspace isolation, scoped API keys and signed webhooks.' },
        { icon: 'building', title: 'The business case', text: 'Questions to ask when choosing a website quality tool for a team.' },
      ] },
      { type: 'h2', text: 'Read now' },
      { type: 'links', items: [
        { label: 'How it works', to: '/how-it-works' },
        { label: 'Severity levels', to: '/docs/concepts/severity-levels' },
        { label: 'Health score', to: '/docs/concepts/health-score' },
        { label: 'Security', to: '/security' },
      ] },
      { type: 'cta', title: 'Need a technical answer now?', primary: { label: 'Contact sales', to: '/contact/sales' }, secondary: { label: 'Read the docs', to: '/docs' } },
    ],
    faqs: [
      { q: 'Are any whitepapers available to download?', a: 'Not yet. This page will list them once they are published.' },
      { q: 'Where can I read about how audits work today?', a: 'The How it works page and the Concepts section of the docs explain audits, modules, crawling, severity levels and the health score.' },
      { q: 'Will whitepapers need a form to download?', a: 'That has not been decided. Whatever the format, the page will say so before you start.' },
      { q: 'I need security details for an internal review. Where should I look?', a: 'Start with the Security page and the account security docs. For anything not covered there, contact sales.' },
    ],
  },

  '/webinars': {
    eyebrow: 'Webinars',
    title: 'Webinars and product demos',
    subtitle: 'Online presentations and walk-throughs of Website Tester.',
    primaryCta: { label: 'Book a demo', to: '/demo' },
    secondaryCta: { label: 'How it works', to: '/how-it-works' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No webinars are scheduled at the moment. Sessions and recordings will be listed here once they are announced.' },
      { type: 'h2', text: 'Want a walk-through now?' },
      { type: 'p', text: 'Book a demo and we will show you Website Tester on a site that matters to you, from running an audit to reading severity-ranked findings and sharing a report.' },
      { type: 'h2', text: 'What webinars will cover' },
      { type: 'list', items: [
        'Getting started: projects, audits and the 20 modules',
        'Monitoring and alerts: uptime, SSL and DNS checks with severity alerts',
        'Reporting for clients: exports, per-issue PDFs and share links',
        'Automation: triggering audits from CI/CD and receiving signed webhooks',
      ] },
      { type: 'cta', title: 'See Website Tester in action', primary: { label: 'Book a demo', to: '/demo' }, secondary: START_FREE },
    ],
    faqs: [
      { q: 'When is the next webinar?', a: 'None is scheduled yet. Dates will be posted on this page once they are confirmed.' },
      { q: 'Can I get a live demo instead?', a: 'Yes. Book a demo and we will walk you through the product.' },
      { q: 'Will webinar recordings be available?', a: 'The format for recordings has not been decided. This page will say what is available when sessions are announced.' },
      { q: 'Can I explore the product on my own first?', a: 'Yes. The Free plan includes 1 project, 10 audits a month and all 8 standalone tools at no cost.' },
    ],
  },

  '/events': {
    eyebrow: 'Events',
    title: 'Events',
    subtitle: 'Conferences, workshops and meet-ups where you can meet the Website Tester team.',
    primaryCta: { label: 'Contact us', to: '/contact' },
    secondaryCta: { label: 'Webinars', to: '/webinars' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No events are listed at the moment. Conferences, workshops and other events will appear here once they are confirmed.' },
      { type: 'h2', text: 'What you will find here' },
      { type: 'list', items: [
        'Conferences where the team is speaking or attending',
        'Hands-on workshops on website testing and auditing',
        'Community meet-ups for Website Tester users',
      ] },
      { type: 'h2', text: 'Invite us to your event' },
      { type: 'p', text: 'If you run an event about web development, SEO, accessibility or website operations and would like a speaker, tell us about it through the media enquiries page.' },
      { type: 'links', items: [
        { label: 'Media enquiries', to: '/contact/media' },
        { label: 'Community', to: '/community' },
        { label: 'News', to: '/news' },
      ] },
      { type: 'cta', title: 'Prefer to talk one to one?', primary: { label: 'Book a demo', to: '/demo' }, secondary: { label: 'Contact us', to: '/contact' } },
    ],
    faqs: [
      { q: 'Is Website Tester attending any conferences soon?', a: 'Nothing is confirmed yet. Events will be listed on this page once they are.' },
      { q: 'Can I invite someone from Website Tester to speak?', a: 'Yes. Send the details of your event through the media enquiries page.' },
      { q: 'Will there be workshops for customers?', a: 'Workshops are planned for this page but none have been scheduled. In the meantime, the docs and a demo are the best way to learn the product.' },
      { q: 'Are events in person or online?', a: 'Each listing will say. Online sessions will appear on the webinars page.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Partners
  // ---------------------------------------------------------------------------
  '/partners/become-a-partner': {
    eyebrow: 'Partners',
    title: 'Become a partner',
    subtitle: 'How agencies, consultants, platforms and resellers apply to work with Website Tester.',
    primaryCta: PARTNER_FORM,
    secondaryCta: { label: 'Partnership enquiries', to: '/contact/partners' },
    blocks: [
      { type: 'h2', text: 'Choose how you want to work with us' },
      { type: 'table', head: ['Model', 'Suited to'], rows: [
        ['Service partner', 'Agencies and consultants who audit, fix and report on client sites'],
        ['Technology partner', 'Platforms that want to connect through the REST API and webhooks'],
        ['Referral (affiliate)', 'Creators and educators who recommend tools to their audience'],
        ['Reseller', 'Hosting providers and agencies that want to resell Website Tester'],
      ] },
      { type: 'h2', text: 'How applying works' },
      { type: 'steps', items: [
        { title: 'Apply', text: 'Fill in the form on the partners page with details of your business and the sites you manage.' },
        { title: 'Review', text: 'We read every application and reply by email.' },
        { title: 'Get started', text: 'Set up your workspace and start auditing client sites.' },
      ] },
      { type: 'h2', text: 'What to have ready' },
      { type: 'list', items: [
        'Your business name and website',
        'The kind of sites you manage and roughly how many',
        'Which partner model interests you and why',
      ] },
      { type: 'callout', tone: 'pending', title: 'Programme terms', text: 'Partner tiers, benefits, a partner directory and a partner portal have not been published. They will appear on the partners page once confirmed.' },
      { type: 'cta', title: 'Ready to apply?', primary: PARTNER_FORM, secondary: { label: 'For agencies', to: '/solutions/agencies' } },
    ],
    faqs: [
      { q: 'Where is the partner application form?', a: 'It is at the bottom of the partners page. One form covers every partner model.' },
      { q: 'How long does a partner application take to review?', a: 'We read every application and reply by email. A target response time has not been published.' },
      { q: 'Do I need a paid plan before applying as a partner?', a: 'No plan requirement has been published. Tell us which plan you use, if any, when you apply.' },
      { q: 'What do partners get in return?', a: 'Partner tiers and benefits have not been published yet. Today you can use product features such as multi-company RBAC, share links and exports with clients.' },
      { q: 'Can a technology partner build on the API?', a: 'Yes. The REST API, scoped API keys and HMAC-SHA256 signed webhooks are on the Enterprise plan, and the API overview is the best place to start.' },
    ],
  },

  '/partners/find-a-partner': {
    eyebrow: 'Partners',
    title: 'Find a partner',
    subtitle: 'Get help from an agency or consultant who knows your industry, platform and location.',
    primaryCta: { label: 'Partnership enquiries', to: '/contact/partners' },
    secondaryCta: { label: 'Partners', to: '/partners' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'The partner directory has not been published. Until it is, contact us and we will help you directly.' },
      { type: 'h2', text: 'How the directory will help' },
      { type: 'features', items: [
        { icon: 'globe', title: 'By location', text: 'Find a partner who works in your country or region.' },
        { icon: 'building', title: 'By industry', text: 'Find a partner who knows sites like yours, from e-commerce to publishing and SaaS.' },
        { icon: 'code', title: 'By expertise', text: 'Find a partner who works with your platform, such as WordPress, Next.js, Shopify or Webflow.' },
      ] },
      { type: 'h2', text: 'Prefer to do it yourself?' },
      { type: 'p', text: 'Website Tester is built so your own team can audit, monitor and report without outside help. Start with the Free plan or read the solution pages for your platform.' },
      { type: 'links', items: [
        { label: 'WordPress', to: '/solutions/wordpress' },
        { label: 'Shopify', to: '/solutions/shopify' },
        { label: 'Next.js', to: '/solutions/nextjs' },
        { label: 'Webflow', to: '/solutions/webflow' },
      ] },
      { type: 'cta', title: 'Tell us what you need', primary: { label: 'Partnership enquiries', to: '/contact/partners' }, secondary: START_FREE },
    ],
    faqs: [
      { q: 'Is there a list of Website Tester partners I can browse?', a: 'Not yet. The directory will appear on this page once it is published.' },
      { q: 'How do I find a partner before the directory exists?', a: 'Send us your location, industry and platform through the partnership enquiries page and we will help directly.' },
      { q: 'Does a partner need access to my account?', a: 'On the Enterprise plan, multi-company role-based access lets you invite people with the role they need. You stay in control of who has access.' },
      { q: 'I am an agency. How do I get listed?', a: 'Apply through the form on the partners page. Listing criteria for the directory have not been published yet.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Vendors
  // ---------------------------------------------------------------------------
  '/vendors': {
    eyebrow: 'Vendors',
    title: 'Supplying Website Tester',
    subtitle: 'Information for companies that want to supply goods or services to Website Tester, part of Ullaa.',
    primaryCta: { label: 'Become a vendor', to: '/vendors/become-a-vendor' },
    secondaryCta: { label: 'Contact us', to: '/contact' },
    blocks: [
      { type: 'p', text: 'This section is for suppliers. If you want to buy Website Tester, see the procurement page. If you want to resell or refer it, see resellers or affiliates.' },
      { type: 'callout', tone: 'pending', text: 'The vendor programme, supplier requirements and registration process have not been published. The pages below describe what each will cover.' },
      { type: 'links', items: [
        { label: 'Become a vendor', to: '/vendors/become-a-vendor', text: 'How registration will work and what you will submit.' },
        { label: 'Vendor requirements', to: '/vendors/requirements', text: 'Eligibility, documentation and compliance.' },
        { label: 'Vendor policies', to: '/vendors/policies', text: 'Supplier standards and ethics.' },
        { label: 'Subprocessors', to: '/legal/subprocessors', text: 'Third parties that process customer data.' },
      ] },
      { type: 'cta', title: 'Have a proposal for us?', primary: { label: 'Contact us', to: '/contact' }, secondary: { label: 'Procurement', to: '/procurement' } },
    ],
    faqs: [
      { q: 'Is this page for buying Website Tester?', a: 'No. This section is for companies that want to supply Website Tester. Buyers should read the procurement page.' },
      { q: 'Is the vendor programme open?', a: 'Vendor registration has not been published yet. You can still send a proposal through the contact form.' },
      { q: 'Where can I see which suppliers process customer data?', a: 'The subprocessors page is where that list will be published.' },
      { q: 'Who runs Website Tester?', a: 'Website Tester is part of Ullaa. Supplier questions go through the contact form on this site.' },
    ],
  },

  '/vendors/become-a-vendor': {
    eyebrow: 'Vendors',
    title: 'Become a vendor',
    subtitle: 'How prospective suppliers will register with Website Tester and what they will submit.',
    primaryCta: { label: 'Contact us', to: '/contact' },
    secondaryCta: { label: 'Vendor requirements', to: '/vendors/requirements' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Vendor registration is not open yet. The steps below describe how it is expected to work and may change before launch.' },
      { type: 'h2', text: 'How registration will work' },
      { type: 'steps', items: [
        { title: 'Introduce your company', text: 'Tell us who you are, what you supply and how it could help Website Tester.' },
        { title: 'Submit documents', text: 'Provide the documents listed on the vendor requirements page once it is final.' },
        { title: 'Review', text: 'We review your submission against our requirements and policies.' },
        { title: 'Outcome', text: 'We tell you whether you have been approved and what happens next.' },
      ] },
      { type: 'h2', text: 'Before registration opens' },
      { type: 'p', text: 'If you have a proposal now, send a short summary through the contact form. Include your company name, what you supply and a contact email.' },
      { type: 'cta', title: 'Send us an introduction', primary: { label: 'Contact us', to: '/contact' }, secondary: { label: 'Vendor policies', to: '/vendors/policies' } },
    ],
    faqs: [
      { q: 'Can I register as a vendor today?', a: 'Not yet. Registration will open once the vendor requirements are final.' },
      { q: 'What should I include in an introduction?', a: 'Your company name, what you supply, how it could help Website Tester and a contact email.' },
      { q: 'Will registering guarantee that we buy from you?', a: 'No. Registration means your company can be considered, and each purchase decision is made separately.' },
      { q: 'Is there a fee to become a vendor?', a: 'No fee has been published. The final process will be described on this page.' },
    ],
  },

  '/vendors/requirements': {
    eyebrow: 'Vendors',
    title: 'Vendor requirements',
    subtitle: 'The eligibility, documentation and compliance requirements suppliers will need to meet.',
    primaryCta: { label: 'Contact us', to: '/contact' },
    secondaryCta: { label: 'Vendor policies', to: '/vendors/policies' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Vendor requirements have not been finalised. The outline below describes what this page will cover. It is not a list of final requirements.' },
      { type: 'h2', text: 'What this page will cover' },
      { type: 'list', items: [
        'Eligibility: the kinds of suppliers we work with',
        'Company documentation: registration and contact details',
        'Financial documentation: invoicing and payment details',
        'Security and privacy: how suppliers that handle data must protect it',
        'Compliance: legal and regulatory obligations that apply to suppliers',
      ] },
      { type: 'h2', text: 'Suppliers that process customer data' },
      { type: 'p', text: 'Any supplier that processes customer data on our behalf will be listed as a subprocessor. Our data processing terms are published on the DPA page.' },
      { type: 'links', items: [
        { label: 'Subprocessors', to: '/legal/subprocessors' },
        { label: 'Data processing agreement', to: '/legal/dpa' },
        { label: 'Security', to: '/security' },
      ] },
      { type: 'cta', title: 'Questions about requirements?', primary: { label: 'Contact us', to: '/contact' }, secondary: { label: 'Become a vendor', to: '/vendors/become-a-vendor' } },
    ],
    faqs: [
      { q: 'Are the vendor requirements final?', a: 'No. This page is an outline of what the requirements will cover, and the final list will replace it.' },
      { q: 'Will suppliers that handle customer data have extra requirements?', a: 'Yes, that is expected. Those suppliers will be listed on the subprocessors page and covered by our data processing terms.' },
      { q: 'Which documents should I prepare now?', a: 'We cannot give a final list yet. Company registration, contact and invoicing details are a sensible start.' },
      { q: 'Who can I ask about a specific requirement?', a: 'Send your question through the contact form and say that it is about vendor requirements.' },
    ],
  },

  '/vendors/policies': {
    eyebrow: 'Vendors',
    title: 'Vendor policies',
    subtitle: 'The standards and ethics we will expect from every supplier.',
    primaryCta: { label: 'Contact us', to: '/contact' },
    secondaryCta: { label: 'Vendor requirements', to: '/vendors/requirements' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Pending legal review. This page will be published with the final policy text. The outline below describes what it will cover.' },
      { type: 'h2', text: 'What the policies will cover' },
      { type: 'list', items: [
        'Business ethics, including bribery, gifts and conflicts of interest',
        'Data protection and information security',
        'Fair treatment of workers',
        'Environmental responsibility',
        'How suppliers can raise concerns',
      ] },
      { type: 'h2', text: 'Raising a concern' },
      { type: 'p', text: 'Suppliers, like anyone else, can raise an ethics concern through our speak up pages, including anonymously.' },
      { type: 'links', items: [
        { label: 'Ethics concerns', to: '/speak-up/ethics' },
        { label: 'Anonymous report', to: '/speak-up/anonymous-report' },
        { label: 'Governance', to: '/governance' },
      ] },
      { type: 'cta', title: 'Questions about our standards?', primary: { label: 'Contact us', to: '/contact' }, secondary: { label: 'Speak up', to: '/speak-up' } },
    ],
    faqs: [
      { q: 'Are the vendor policies published?', a: 'Not yet. They are pending legal review and this page shows an outline until the final text is ready.' },
      { q: 'How can a supplier report unethical behaviour?', a: 'Use the ethics concerns page or the anonymous report page in our speak up section.' },
      { q: 'Will suppliers have to agree to these policies?', a: 'How suppliers accept the policies will be set out in the final text.' },
      { q: 'Do the policies cover data protection?', a: 'Yes. Data protection and information security are among the topics the final policies will cover.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Affiliates
  // ---------------------------------------------------------------------------
  '/affiliates': {
    eyebrow: 'Affiliates',
    title: 'Affiliate programme',
    subtitle: 'For creators, educators and communities who recommend Website Tester to their audience.',
    primaryCta: { label: 'How to join', to: '/affiliates/join' },
    secondaryCta: { label: 'Partners', to: '/partners' },
    blocks: [
      { type: 'h2', text: 'Who it is for' },
      { type: 'features', items: [
        { icon: 'users', title: 'Creators', text: 'People who write, film or stream about web development, SEO or site operations.' },
        { icon: 'file', title: 'Educators', text: 'Course authors and trainers who teach website testing and quality.' },
        { icon: 'share', title: 'Communities', text: 'Newsletters and groups for people who build and run websites.' },
      ] },
      { type: 'h2', text: 'What you would be recommending' },
      { type: 'p', text: 'A website auditing workspace with 20 audit modules, 8 free standalone tools, severity-ranked findings, domain monitoring and shareable reports, with a Free plan to start.' },
      { type: 'callout', tone: 'pending', title: 'Programme details', text: 'Commission rates, cookie periods, payout methods and eligibility rules have not been published. They will appear on the affiliate terms page once confirmed.' },
      { type: 'links', items: [
        { label: 'Join the programme', to: '/affiliates/join' },
        { label: 'Affiliate terms', to: '/affiliates/terms' },
        { label: 'Pricing', to: '/pricing' },
      ] },
      { type: 'cta', title: 'Interested in becoming an affiliate?', primary: { label: 'How to join', to: '/affiliates/join' }, secondary: PARTNER_FORM },
    ],
    faqs: [
      { q: 'How much commission do affiliates earn?', a: 'Commission rates have not been published yet. They will be set out on the affiliate terms page.' },
      { q: 'Is the affiliate programme the same as the referral partner model?', a: 'Yes. The partners page lists referral (affiliate) as one of the ways to work with us.' },
      { q: 'Do I need to be a customer to become an affiliate?', a: 'Eligibility rules have not been published. It helps to know the product, and the Free plan lets you try it at no cost.' },
      { q: 'What can I point my audience to for free?', a: 'The 8 standalone tools, such as Quick Check and Link Checker, and the Free plan with 1 project and 10 audits a month.' },
    ],
  },

  '/affiliates/join': {
    eyebrow: 'Affiliates',
    title: 'Join the affiliate programme',
    subtitle: 'How to apply as a referral (affiliate) partner.',
    primaryCta: PARTNER_FORM,
    secondaryCta: { label: 'Affiliate programme', to: '/affiliates' },
    blocks: [
      { type: 'h2', text: 'How to apply' },
      { type: 'steps', items: [
        { title: 'Open the form', text: 'Go to the application form at the bottom of the partners page.' },
        { title: 'Choose referral', text: 'Say that you are interested in the referral (affiliate) model.' },
        { title: 'Tell us about your audience', text: 'Share where you publish, who your audience is and roughly how large it is.' },
        { title: 'Wait for our reply', text: 'We read every application and reply by email.' },
      ] },
      { type: 'h2', text: 'Before you apply' },
      { type: 'list', items: [
        'Try the product yourself on the Free plan or with the free tools',
        'Read the affiliate terms outline so you know what is still pending',
        'Have links to the channels where you would recommend Website Tester',
      ] },
      { type: 'callout', tone: 'pending', text: 'Affiliate terms, including commission and payouts, are not final. Applying now registers your interest and does not commit you to any terms.' },
      { type: 'cta', title: 'Apply as an affiliate', primary: PARTNER_FORM, secondary: { label: 'Affiliate terms', to: '/affiliates/terms' } },
    ],
    faqs: [
      { q: 'Is there a separate affiliate application form?', a: 'No. Use the form on the partners page and say you are interested in the referral model.' },
      { q: 'What details should I give about my audience?', a: 'Where you publish, who your audience is and roughly how many people you reach.' },
      { q: 'Am I agreeing to terms when I apply as an affiliate?', a: 'No. The terms are not final, so an application only registers your interest.' },
      { q: 'Will I get an affiliate link straight away?', a: 'No. Tracking links, dashboards and payouts have not been published, and we will reply by email after reviewing your application.' },
    ],
  },

  '/affiliates/terms': {
    eyebrow: 'Affiliates',
    title: 'Affiliate terms',
    subtitle: 'The terms that will govern the Website Tester affiliate programme.',
    primaryCta: { label: 'Affiliate programme', to: '/affiliates' },
    secondaryCta: { label: 'Contact us', to: '/contact' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Pending legal review. This page will be published with the final terms. The outline below describes what they will cover.' },
      { type: 'h2', text: 'What the terms will cover' },
      { type: 'list', items: [
        'Who can join and how applications are approved',
        'How referrals are tracked and credited',
        'Commission, payout timing and payment methods',
        'Rules for promotion, including brand use, paid ads and disclosure',
        'Ending the agreement and what happens to unpaid commission',
      ] },
      { type: 'h2', text: 'Related terms' },
      { type: 'links', items: [
        { label: 'Terms of service', to: '/legal/terms' },
        { label: 'Acceptable use', to: '/legal/acceptable-use' },
        { label: 'Privacy policy', to: '/legal/privacy' },
      ] },
      { type: 'cta', title: 'Questions about the terms?', primary: { label: 'Contact us', to: '/contact' }, secondary: { label: 'How to join', to: '/affiliates/join' } },
    ],
    faqs: [
      { q: 'Are the affiliate terms in force?', a: 'No. They are pending legal review and only an outline is shown here.' },
      { q: 'Will the terms explain how referrals are tracked?', a: 'Yes. Tracking and crediting of referrals is one of the topics the final terms will cover.' },
      { q: 'Will affiliates have to disclose that they earn commission?', a: 'Disclosure rules will be part of the promotion rules in the final terms.' },
      { q: 'Do the general terms of service apply to affiliates?', a: 'If you also use the product, the terms of service apply to that use. The affiliate terms will cover the programme itself.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Business ecosystem
  // ---------------------------------------------------------------------------
  '/resellers': {
    eyebrow: 'Resellers',
    title: 'Resell Website Tester',
    subtitle: 'For hosting providers and agencies that want to offer Website Tester to their own customers.',
    primaryCta: PARTNER_FORM,
    secondaryCta: { label: 'Contact sales', to: '/contact/sales' },
    blocks: [
      { type: 'h2', text: 'Features that suit reselling today' },
      { type: 'features', items: [
        { icon: 'building', title: 'Multi-company RBAC', text: 'On Enterprise, manage several companies with role-based access, so each customer stays separate.' },
        { icon: 'layers', title: '100 projects', text: 'Enterprise covers 100 projects and unlimited or custom audits.' },
        { icon: 'share', title: 'Share links and exports', text: 'Send reports with signed share links, or export PDF, JSON and CSV.' },
        { icon: 'code', title: 'REST API and webhooks', text: 'Connect Website Tester to your own platform with scoped API keys and signed webhooks.' },
      ] },
      { type: 'h2', text: 'How to register' },
      { type: 'steps', items: [
        { title: 'Apply', text: 'Use the form on the partners page and choose the reseller model.' },
        { title: 'Review', text: 'We read every application and reply by email.' },
        { title: 'Agree arrangements', text: 'We discuss how reselling would work for your business.' },
      ] },
      { type: 'callout', tone: 'pending', text: 'Reseller pricing, margins, white-label options and contract terms have not been published.' },
      { type: 'cta', title: 'Talk to us about reselling', primary: PARTNER_FORM, secondary: { label: 'Compare plans', to: '/pricing' } },
    ],
    faqs: [
      { q: 'Can I white-label Website Tester?', a: 'White-label options have not been published. Ask about them when you apply.' },
      { q: 'Which plan suits a reseller with many customers?', a: 'Enterprise covers 100 projects, unlimited or custom audits and multi-company RBAC, which keeps each customer separate.' },
      { q: 'Is there a reseller discount?', a: 'Reseller pricing and margins have not been published. They will be discussed after you apply.' },
      { q: 'Can my customers see each other’s data?', a: 'No. Each company workspace is isolated, even for people who belong to several companies.' },
    ],
  },

  '/marketplace': {
    eyebrow: 'Marketplace',
    title: 'Marketplace',
    subtitle: 'Apps, integrations and extensions that work with Website Tester.',
    primaryCta: { label: 'See integrations', to: '/integrations' },
    secondaryCta: { label: 'Developers', to: '/developers' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'There is no third-party marketplace yet. No apps or extensions are listed, and this page will be updated if one launches.' },
      { type: 'h2', text: 'Built-in integrations available today' },
      { type: 'features', items: [
        { icon: 'gauge', title: 'PageSpeed Insights', text: 'Google’s Lighthouse run, with Core Web Vitals and improvement opportunities.' },
        { icon: 'chart', title: 'GTmetrix', text: 'Lighthouse performance and Web Vitals through the GTmetrix API, with your own GTmetrix API key.' },
        { icon: 'sparkles', title: 'Bring your own AI', text: 'OpenAI, Anthropic, Google Gemini, xAI Grok, Mistral, DeepSeek, Groq or OpenRouter.' },
        { icon: 'globe', title: 'Platform checks', text: 'Dedicated checks for WordPress, Next.js, Shopify, Wix, Squarespace and Webflow sites.' },
      ] },
      { type: 'h2', text: 'Build your own integration' },
      { type: 'p', text: 'On Enterprise, the REST API and HMAC-SHA256 signed webhooks let you connect audit results to your own tools.' },
      { type: 'cta', title: 'Want to build on Website Tester?', primary: { label: 'Developers', to: '/developers' }, secondary: { label: 'Partnership enquiries', to: '/contact/partners' } },
    ],
    faqs: [
      { q: 'Can I install third-party apps in Website Tester?', a: 'No. There is no app marketplace yet, and integrations today are built into the product.' },
      { q: 'Which services does Website Tester already connect to?', a: 'PageSpeed Insights, GTmetrix with your own key, and eight AI providers for optional summaries and patches.' },
      { q: 'How would I list an integration I have built?', a: 'There is no listing process yet. Tell us about your integration through the partnership enquiries page.' },
      { q: 'Do I need a key to use GTmetrix data?', a: 'Yes. The GTmetrix module requires your own GTmetrix API key and is off until you add one.' },
    ],
  },

  '/procurement': {
    eyebrow: 'Procurement',
    title: 'Buying Website Tester',
    subtitle: 'What your purchasing, finance and security teams need to know before you buy.',
    primaryCta: { label: 'Contact sales', to: '/contact/sales' },
    secondaryCta: { label: 'Compare plans', to: '/pricing' },
    blocks: [
      { type: 'h2', text: 'Plans and payment' },
      { type: 'table', head: ['Plan', 'Price', 'Includes'], rows: [
        ['Free', '$0 forever', '1 project, 10 audits a month, all 8 standalone tools'],
        ['Pro', '$19 / month', '20 projects, 1,000 audits a month, all 20 modules and Live Browser'],
        ['Enterprise', '$200 / month', '100 projects, unlimited or custom audits, REST API, multi-company RBAC, priority SLA'],
      ] },
      { type: 'p', text: 'Payments are processed by Stripe or Razorpay. Pricing is set automatically for your country, and you can cancel at any time.' },
      { type: 'h2', text: 'A typical purchasing process' },
      { type: 'steps', items: [
        { title: 'Evaluate', text: 'Try the Free plan or book a demo to check that Website Tester fits your needs.' },
        { title: 'Review security and data', text: 'Share the security, privacy and data processing pages with your reviewers.' },
        { title: 'Talk to sales', text: 'Raise purchase orders, invoicing needs or questionnaires with the sales team.' },
        { title: 'Subscribe', text: 'Choose your plan and manage it under Billing in the app.' },
      ] },
      { type: 'callout', tone: 'pending', text: 'Details on purchase orders, invoices, yearly billing and security questionnaires have not been published. Contact sales for these.' },
      { type: 'links', items: [
        { label: 'Security', to: '/security' },
        { label: 'Data processing agreement', to: '/legal/dpa' },
        { label: 'Subprocessors', to: '/legal/subprocessors' },
        { label: 'SLA', to: '/legal/sla' },
      ] },
      { type: 'cta', title: 'Start a purchase', primary: { label: 'Contact sales', to: '/contact/sales' }, secondary: { label: 'Book a demo', to: '/demo' } },
    ],
    faqs: [
      { q: 'Can we pay with a purchase order?', a: 'Purchase order handling has not been published. Contact sales to discuss it.' },
      { q: 'Is yearly billing available?', a: 'A yearly option is not published. Pro and Enterprise are billed monthly.' },
      { q: 'Which payment processors does Website Tester use?', a: 'Payments are processed by Stripe or Razorpay.' },
      { q: 'What should our security team review?', a: 'The Security page, the account security and privacy docs, the DPA and the subprocessors page. Send any remaining questions to sales.' },
      { q: 'Can we cancel if it does not work out?', a: 'Yes. You can cancel at any time.' },
    ],
  },

  '/academy': {
    eyebrow: 'Academy',
    title: 'Website Tester Academy',
    subtitle: 'Learn to audit, monitor and report on websites with Website Tester.',
    primaryCta: { label: 'Start with the Quickstart', to: '/docs/getting-started/quickstart' },
    secondaryCta: { label: 'Open the docs', to: '/docs' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Academy courses and certifications have not been published. Until they are, the learning paths below use the existing documentation.' },
      { type: 'h2', text: 'Learning path: the basics' },
      { type: 'links', items: [
        { label: 'Introduction', to: '/docs/getting-started/introduction' },
        { label: 'Your first audit', to: '/docs/getting-started/first-audit' },
        { label: 'Modules', to: '/docs/concepts/modules' },
        { label: 'Severity levels', to: '/docs/concepts/severity-levels' },
        { label: 'Health score', to: '/docs/concepts/health-score' },
      ] },
      { type: 'h2', text: 'Learning path: monitoring and reporting' },
      { type: 'links', items: [
        { label: 'Monitors', to: '/docs/concepts/monitors' },
        { label: 'Alerts', to: '/docs/concepts/alerts' },
        { label: 'Reports', to: '/docs/concepts/reports' },
        { label: 'Sharing reports', to: '/docs/guides/sharing-reports' },
      ] },
      { type: 'h2', text: 'Learning path: automation' },
      { type: 'links', items: [
        { label: 'API overview', to: '/docs/api/overview' },
        { label: 'Audits in CI/CD', to: '/docs/guides/ci-cd' },
        { label: 'Webhooks', to: '/docs/api/webhooks' },
      ] },
      { type: 'cta', title: 'Learn by doing', primary: START_FREE, secondary: { label: 'Book a demo', to: '/demo' } },
    ],
    faqs: [
      { q: 'Does the Academy offer certifications?', a: 'Not yet. No courses or certifications have been published.' },
      { q: 'How should a new user learn the product?', a: 'Follow the basics path: the introduction, your first audit, then modules, severity levels and the health score.' },
      { q: 'Is there training for team onboarding?', a: 'Formal training has not been published. The inviting your team guide and a demo are good places to start.' },
      { q: 'Are learning materials free?', a: 'Yes. All the documentation linked here is free to read without an account.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Technology ecosystem
  // ---------------------------------------------------------------------------
  '/developers': {
    eyebrow: 'Developers',
    title: 'Build with Website Tester',
    subtitle: 'The REST API, scoped API keys and signed webhooks for putting audits into your own pipeline.',
    primaryCta: { label: 'API docs', to: '/docs/api/overview' },
    secondaryCta: { label: 'REST API', to: '/api' },
    blocks: [
      { type: 'features', items: [
        { icon: 'terminal', title: 'Trigger audits', text: 'Start an audit with POST /api/v1/audits, passing the project ID and the modules to run.' },
        { icon: 'lock', title: 'Scoped API keys', text: 'Bearer-token keys that belong to your company workspace and only do what you allow.' },
        { icon: 'bell', title: 'Signed webhooks', text: 'HMAC-SHA256 signed events when new regressions are detected.' },
        { icon: 'search', title: 'Projects and issues', text: 'Query projects and issues over REST from your own tools.' },
      ] },
      { type: 'h2', text: 'Developer documentation' },
      { type: 'links', items: [
        { label: 'Authentication', to: '/docs/api/authentication' },
        { label: 'API keys', to: '/docs/api/api-keys' },
        { label: 'Audits endpoint', to: '/docs/api/audits' },
        { label: 'Webhooks', to: '/docs/api/webhooks' },
        { label: 'Rate limits', to: '/docs/api/rate-limits' },
        { label: 'Errors', to: '/docs/api/errors' },
        { label: 'Audits in CI/CD', to: '/docs/guides/ci-cd' },
      ] },
      { type: 'callout', tone: 'pending', text: 'Official SDKs and the full endpoint reference have not been published. Use the REST API directly with any HTTP client.' },
      { type: 'callout', tone: 'info', text: 'REST API keys and HMAC webhooks are included in the Enterprise plan.' },
      { type: 'cta', title: 'Put audits in your pipeline', primary: { label: 'Contact sales', to: '/contact/sales' }, secondary: { label: 'Check service status', to: '/status' } },
    ],
    faqs: [
      { q: 'Is there an official SDK?', a: 'No SDK has been published. The API is plain REST with JSON, so any HTTP client works.' },
      { q: 'How do I authenticate API requests?', a: 'Send a company API key in the Authorization header as a bearer token, over HTTPS only.' },
      { q: 'Which plan includes API access?', a: 'REST API keys and HMAC webhooks are included in the Enterprise plan.' },
      { q: 'Do API-triggered audits use my audit quota?', a: 'Yes. Audits triggered through the API count towards your plan’s audit quota.' },
      { q: 'How do I verify that a webhook really came from Website Tester?', a: 'Compute the HMAC-SHA256 of the request with your signing secret and compare it with the signature sent, using a constant-time comparison.' },
    ],
  },

  '/sandbox': {
    eyebrow: 'Sandbox',
    title: 'Sandbox',
    subtitle: 'Isolated environments for testing API calls and integrations before they touch real data.',
    primaryCta: { label: 'API docs', to: '/docs/api/overview' },
    secondaryCta: { label: 'Developers', to: '/developers' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'There is no separate sandbox environment yet. API calls run against your real workspace and count towards your audit quota.' },
      { type: 'h2', text: 'Testing safely today' },
      { type: 'steps', items: [
        { title: 'Use a dedicated test project', text: 'Create a project for a staging or test site, so integration runs stay apart from production results.' },
        { title: 'Create a separate key', text: 'Give your test integration its own API key with only the scopes it needs, and revoke it when you are done.' },
        { title: 'Run a small set of modules', text: 'Pass only the modules you need in the audit request to keep test runs quick.' },
        { title: 'Point webhooks at a test endpoint', text: 'Check your signature verification against a test URL before switching to production.' },
      ] },
      { type: 'h2', text: 'Keep an eye on usage' },
      { type: 'p', text: 'Test audits count like any other audit. Check usage under Billing, and trigger audits once per deploy rather than on every commit.' },
      { type: 'links', items: [
        { label: 'API keys', to: '/docs/api/api-keys' },
        { label: 'Rate limits', to: '/docs/api/rate-limits' },
        { label: 'Webhooks', to: '/docs/api/webhooks' },
      ] },
      { type: 'cta', title: 'Need a test environment for a larger rollout?', primary: { label: 'Contact sales', to: '/contact/sales' }, secondary: { label: 'Read the docs', to: '/docs' } },
    ],
    faqs: [
      { q: 'Is there a sandbox API with fake data?', a: 'No. There is no separate sandbox environment yet, and API calls use your real workspace.' },
      { q: 'Do test audits count towards my quota?', a: 'Yes. Every audit triggered through the API counts towards your plan’s audit quota.' },
      { q: 'How do I keep test results separate from production?', a: 'Create a dedicated project for your staging or test site and run integration tests against that.' },
      { q: 'Should I use my production API key for testing?', a: 'No. Create a separate key for testing with only the scopes it needs, then revoke it when you are finished.' },
    ],
  },

  '/labs': {
    eyebrow: 'Labs',
    title: 'Website Tester Labs',
    subtitle: 'Where experimental features and early access will be announced.',
    primaryCta: { label: 'See the roadmap', to: '/roadmap' },
    secondaryCta: { label: 'Changelog', to: '/changelog' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'There is no beta or early access programme at the moment. Experimental features will be listed here once one opens.' },
      { type: 'h2', text: 'Optional features you can turn on today' },
      { type: 'features', items: [
        { icon: 'gauge', title: 'Live Browser', text: 'Loads pages in headless Chromium via Playwright for JavaScript errors, Core Web Vitals and mobile tap targets. It is off by default.' },
        { icon: 'file', title: 'AI summaries', text: 'Turn a long audit into a short summary for stakeholders, using your own AI provider key.' },
        { icon: 'code', title: 'AI code patches', text: 'Generate a suggested fix for a single finding. Review AI output before applying it.' },
        { icon: 'eye', title: 'AI Visual Review', text: 'Checks the rendered page for visual density, hierarchy and icon legibility. Its findings are labelled AI-generated.' },
      ] },
      { type: 'links', items: [
        { label: 'Using the Live Browser', to: '/docs/guides/live-browser' },
        { label: 'AI summaries', to: '/docs/guides/ai-summaries' },
        { label: 'Bring your own AI key', to: '/docs/guides/bring-your-own-ai-key' },
        { label: 'AI', to: '/ai' },
      ] },
      { type: 'cta', title: 'Have an idea for an experiment?', primary: { label: 'Share feedback', to: '/feedback' }, secondary: { label: 'See the roadmap', to: '/roadmap' } },
    ],
    faqs: [
      { q: 'How do I join the beta programme?', a: 'There is no beta or early access programme at the moment. This page will explain how to join if one opens.' },
      { q: 'Is the Live Browser module experimental?', a: 'No. It is a standard module that is off by default because it runs a real browser and takes longer than static checks.' },
      { q: 'Are the AI features required to run an audit?', a: 'No. Every check is rule-based, and AI summaries and code patches are optional features that use your own provider key.' },
      { q: 'Where can I see what has shipped recently?', a: 'The changelog lists what has shipped, and the roadmap shows what is planned.' },
    ],
  },
};
