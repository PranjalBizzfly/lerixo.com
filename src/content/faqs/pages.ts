// Page-specific FAQs for public marketing pages, keyed by exact path (4 to 6 questions each).
// Every answer is limited to facts already published in src/content (marketing, catalog, plans, docs).
import type { FaqItem } from './types';

export const PAGE_FAQS: Record<string, FaqItem[]> = {
  // ---------------------------------------------------------------------------
  // Product
  // ---------------------------------------------------------------------------
  '/features': [
    { q: 'What do I get in one Website Tester workspace?', a: '20 audit modules, 8 one-URL tools, findings ranked by severity, monitoring with alerts, and reports you can share. You turn on only the modules you need.' },
    { q: 'Why do most audits finish in seconds?', a: '19 of the 20 modules use a fast static HTML and network parser. Only the optional Live Browser module loads pages in a real browser, which takes longer.' },
    { q: 'What does the optional Live Browser add?', a: 'It runs real headless Chromium through Playwright. That lets it catch JavaScript runtime errors, measure Core Web Vitals and check mobile tap targets.' },
    { q: 'Are the findings produced by AI?', a: 'No. Every check gives rule-based results, so the same page gives the same findings. AI summaries and code patches are an optional extra that use your own API key.' },
    { q: 'How long does it take to get my first audit?', a: 'Under 5 minutes to your first triaged audit.' },
  ],

  '/how-it-works': [
    { q: 'What are the steps from adding a site to fixing issues?', a: 'Create a project, choose your modules and run the audit. Then triage findings by severity, share or fix them, and keep monitoring for regressions.' },
    { q: 'How can I sign in?', a: 'With email and password, Google, GitHub, a magic link or SSO (single sign-on).' },
    { q: 'What are the two engines?', a: 'A static HTML and network parser runs 19 of the 20 modules for fast, repeatable checks. Headless Chromium (Playwright) runs the optional Live Browser module for JavaScript errors, Core Web Vitals and tap targets.' },
    { q: 'Is content that loads with JavaScript checked?', a: 'Content that only appears after JavaScript runs is analysed when you turn on the Live Browser module. By default, pages are read with the static parser.' },
    { q: 'What does each severity level mean?', a: 'Critical: fix today. Major: fix this sprint. Warning: should fix soon. Notice: a best-practice nudge. Suggestion: optional polish.' },
    { q: 'What does my site need so the audit can reach it?', a: 'The site must be publicly reachable and not behind a login or password wall. Allow the crawler through any firewall or bot-protection service.' },
  ],

  '/about': [
    { q: 'What is Website Tester?', a: 'A workspace that audits, monitors and reports on the websites you run, so you find problems before your visitors do.' },
    { q: 'Who is behind Website Tester?', a: 'Website Tester is part of Ullaa. Company background and team information have not been published yet.' },
    { q: 'What principles guide the product?', a: 'Checks are rule-based, so the same page gives the same findings. AI is optional and its findings are labelled, and the site uses one first-party session cookie with no third-party tracking.' },
    { q: 'How is customer data kept apart?', a: 'Workspace data is isolated per company account.' },
    { q: 'How can I reach the team?', a: 'Use the contact page and we will reply by email.' },
  ],

  '/security': [
    { q: 'Can other companies see my workspace data?', a: 'No. Workspace data is strictly isolated per company account, even for people who belong to several companies.' },
    { q: 'How do I control what teammates can do?', a: 'Role-based access lets you decide who in your company can view, run and manage audits.' },
    { q: 'Does Website Tester support two-factor authentication?', a: 'Yes, you manage it under Settings, then Security. Supported methods and recovery options have not been documented yet.' },
    { q: 'How do I know a webhook really came from Website Tester?', a: 'Each webhook is signed with HMAC-SHA256. Check the signature with your signing secret and reject any request that does not match.' },
    { q: 'Where are your encryption and compliance details?', a: 'Detailed security documentation, including infrastructure, encryption and compliance, has not been published yet. For a procurement review, please use the contact page.' },
    { q: 'How do I report a security vulnerability?', a: 'See the responsible disclosure page. Until the final policy is published, use the contact form and mark your message as a security report.' },
  ],

  '/enterprise': [
    { q: 'What does the Enterprise plan include?', a: 'Up to 100 projects, unlimited or custom audit volume, REST API keys with HMAC webhooks, multi-company role-based access and a priority SLA.' },
    { q: 'How much does Enterprise cost?', a: 'Enterprise is $200 per month. See the pricing page for everything it includes.' },
    { q: 'Can I run audits from my release pipeline?', a: 'Yes. Trigger an audit from CI/CD on each deploy, query projects and issues over REST, and get a signed webhook when a regression appears.' },
    { q: 'What are the Enterprise SLA terms?', a: 'Enterprise includes a priority SLA, but the figures have not been published yet. They will appear on the SLA page, and sales can answer questions in the meantime.' },
    { q: 'What if I need more than 100 projects?', a: 'No published plan covers more than 100 projects. Contact sales to discuss what you need.' },
  ],

  '/integrations': [
    { q: 'Which website platforms get their own checks?', a: 'WordPress, Next.js, Shopify, Wix, Squarespace and Webflow. These checks run automatically when the platform is detected.' },
    { q: 'Do I need a GTmetrix account?', a: 'Only for the GTmetrix module, which needs your GTmetrix API key and is off by default. PageSpeed Insights, Google’s own Lighthouse run, is built in and on by default.' },
    { q: 'Which analytics and chat tags can be verified?', a: 'Google Tag Manager, GA4, Meta Pixel, Microsoft Clarity, Tawk and Hotjar. The Tracking module also checks that their IDs match your expected setup.' },
    { q: 'Can I connect Slack or an issue tracker?', a: 'No chat or issue tracker integrations are listed. Alerts arrive by email, and Enterprise webhooks can send regression events to your own endpoint, for example to post to chat or open tickets.' },
    { q: 'Which AI providers can I connect?', a: 'OpenAI, Anthropic, Google Gemini, xAI Grok, Mistral, DeepSeek, Groq or OpenRouter, using your own API key.' },
  ],

  '/resources': [
    { q: 'Where should a new user start?', a: 'Open the quickstart in the docs. It walks you through creating a project and running your first audit.' },
    { q: 'Where can I learn what to fix first?', a: 'The severity levels guide explains how findings are ranked, from Critical to Suggestion.' },
    { q: 'Where are the guides for automating audits?', a: 'The resources page links to the API overview, the audits endpoint, webhooks, the CI/CD guide and the guide to bringing your own AI key.' },
    { q: 'Can I try something without setting up a project?', a: 'Yes. The 8 standalone tools run a single check on any URL, and all 8 are included on the Free plan.' },
  ],

  '/community': [
    { q: 'Where are the community channels?', a: 'Community channels have not been announced yet. They will be listed on this page.' },
    { q: 'What will the community cover?', a: 'Audit workflows for agencies, in-house teams and developers, questions about modules and findings, requests for new checks, and tips for automating audits in CI/CD.' },
    { q: 'How can I ask a question today?', a: 'Use the contact form for now. The docs and FAQ also answer many common questions.' },
    { q: 'How do I suggest a new check or platform?', a: 'Send your feature request or feedback through the contact form.' },
  ],

  '/api': [
    { q: 'Which plan includes the REST API?', a: 'REST API keys and HMAC webhooks are included in the Enterprise plan.' },
    { q: 'How do I authenticate API requests?', a: 'Send a company API key in the Authorization header as a bearer token. Keys are scoped, so give each integration only the access it needs.' },
    { q: 'How do I start an audit through the API?', a: 'Send a POST request to /api/v1/audits with the project ID and the module slugs you want to run, such as performance and seo.' },
    { q: 'What are the API rate limits?', a: 'The exact rate limits have not been published yet. Audits started through the API also count towards your plan’s audit quota.' },
    { q: 'Is there a full endpoint reference?', a: 'Not yet. The full reference, including project and issue endpoints and response formats, will be published separately.' },
  ],

  '/ai': [
    { q: 'Will audits still work if I never add an AI key?', a: 'Yes. Every check is rule-based, and AI is never needed to find an issue.' },
    { q: 'What can the AI features do?', a: 'Write a short executive summary of an audit for stakeholders, and suggest a code patch for a single finding.' },
    { q: 'Who pays for AI usage?', a: 'AI runs on your own provider account, so usage is billed by your provider. You can use OpenAI, Anthropic, Google Gemini, xAI Grok, Mistral, DeepSeek, Groq or OpenRouter.' },
    { q: 'Is my audit data sent to an AI provider?', a: 'Only if you add a key. Without a key, no audit data is sent to an AI provider for summaries or patches.' },
    { q: 'What is AI Visual Review?', a: 'A module where AI inspects the rendered page for icon legibility over photos, visual density and hierarchy. Its findings are labelled AI-generated.' },
    { q: 'Can I apply AI code patches straight to my site?', a: 'Review them first. AI output can be wrong, so check every suggested patch before it goes to production.' },
  ],

  '/monitoring': [
    { q: 'How is monitoring different from an audit?', a: 'An audit checks your site when it runs. Domain monitors keep watching between audits, so you hear about problems sooner.' },
    { q: 'What does a monitor watch?', a: 'Uptime, SSL certificates and DNS, with a history of incidents.' },
    { q: 'How often are sites checked?', a: 'Check frequency and the full list of monitored signals have not been published yet.' },
    { q: 'How long is monitoring data kept?', a: 'Uptime pings are removed after 90 days. Audit history and resolved-issue trails are kept for the lifetime of the project.' },
    { q: 'Can I see whether a site is getting better over time?', a: 'Yes. Each project has a health score from 0 to 100, so you can follow its trend.' },
  ],

  '/reports': [
    { q: 'Which export formats are available?', a: 'PDF, JSON and CSV. PDF suits clients and managers, JSON suits your own tools, and CSV suits spreadsheets.' },
    { q: 'Do people need an account to open a share link?', a: 'No. Share links are signed public links that anyone with the link can view without logging in, until the link expires.' },
    { q: 'How long does a share link last?', a: 'You choose the expiry when you create it. On the Free plan, links last 7 days.' },
    { q: 'Can I cancel a share link before it expires?', a: 'This has not been documented yet. Share links only with the people who should see the report.' },
    { q: 'What does every report include?', a: 'Findings grouped by severity, the project’s health score and rule-based diagnostics for each issue. Any AI-generated findings are clearly labelled.' },
    { q: 'Can I send just one issue to a developer?', a: 'Yes. Per-issue PDF reports let you hand a single finding to the person who will fix it.' },
  ],

  '/alerts': [
    { q: 'How are alerts delivered?', a: 'By email. Other channels have not been published yet, and Enterprise accounts can also receive signed webhooks for new regressions.' },
    { q: 'Which findings send an alert straight away?', a: 'You choose the severity levels that should send an immediate email. Everything below that goes into a digest.' },
    { q: 'What is the digest?', a: 'A bundle of lower-severity findings sent together, instead of one email per finding.' },
    { q: 'What is a good starting setup?', a: 'Send Critical and Major issues straight away, and leave Warning, Notice and Suggestion for the digest.' },
    { q: 'Which plan includes severity alerts?', a: 'Severity alerts and the daily digest are listed on the Pro plan.' },
    { q: 'What if alert emails are not arriving?', a: 'See the docs page on alert emails not arriving for troubleshooting steps.' },
  ],

  '/team-collaboration': [
    { q: 'Can I give teammates different levels of access?', a: 'Yes. Role-based access lets you give each teammate the access their role needs.' },
    { q: 'How many team members can I add?', a: 'Seat counts have not been published for any plan. Contact sales to confirm what fits your team.' },
    { q: 'Can clients see reports without an account?', a: 'Yes. Signed public share links let clients and stakeholders view a report without logging in.' },
    { q: 'Can an agency manage several client companies?', a: 'Yes. Multi-company role-based access is included in the Enterprise plan, and each company’s data stays isolated.' },
    { q: 'How do marketing, SEO and engineering share the work?', a: 'They work from one issue list in one workspace, and per-issue PDFs go straight to whoever owns the fix.' },
  ],

  '/partners': [
    { q: 'Who can become a partner?', a: 'Agencies, consultants and platforms that audit and maintain websites for clients, as well as creators, educators, hosting providers and resellers.' },
    { q: 'What partnership models are there?', a: 'Service partner, technology partner, referral (affiliate) and reseller.' },
    { q: 'How do I apply?', a: 'Fill in the form on the partners page. We read every application and reply by email.' },
    { q: 'What are the partner tiers and benefits?', a: 'Partner tiers, benefits, a directory and a partner portal have not been published yet. They will appear on the partners page once confirmed.' },
    { q: 'Do partners get special product features?', a: 'No. Features such as multi-company access, share links and exports are standard product features, not partner-only benefits.' },
    { q: 'I run a platform. Where should I start?', a: 'Read the API overview first, then apply as a technology partner using the form.' },
  ],

  '/demo': [
    { q: 'What does the demo cover?', a: 'Running an audit, triage by severity and health score, monitoring and alerts, and reports and share links. Enterprise evaluations also cover the REST API, CI/CD triggers and webhooks.' },
    { q: 'Who is the demo for?', a: 'Teams evaluating Pro or Enterprise, agencies managing several clients, and anyone who wants a walkthrough before signing up.' },
    { q: 'What should I include in my request?', a: 'The site you would like to see audited and what you want to evaluate.' },
    { q: 'How is the demo arranged?', a: 'After you send the form, we follow up by email to arrange a time.' },
    { q: 'Can I explore on my own instead?', a: 'Yes. The Free plan costs $0 and includes all 8 standalone tools.' },
  ],

  '/pricing': [
    { q: 'Is there a yearly billing option?', a: 'No yearly option has been published. Paid plans are billed monthly, and you can cancel at any time.' },
    { q: 'Which payment providers are supported?', a: 'Stripe and Razorpay. Pricing automatically detects your country.' },
    { q: 'What does "not listed" mean in the comparison table?', a: 'It means that plan’s published features do not mention the item. Ask sales before you rely on it.' },
    { q: 'How many team members does each plan include?', a: 'Seat counts are not published for any plan. Multi-company role-based access is listed on Enterprise.' },
    { q: 'How does the plan recommender work?', a: 'It estimates your audits per month as websites times how often you test, then picks the cheapest plan whose published limits cover that. It runs in your browser and sends nothing.' },
    { q: 'Do scheduled audits count towards my monthly quota?', a: 'Yes. Every scheduled run counts towards your monthly audit quota.' },
  ],

  '/modules': [
    { q: 'How are the 20 modules grouped?', a: 'Into three categories: Core & UX, Technical & Security, and Integrations & AI. Use the tabs to filter by category.' },
    { q: 'Which modules are off by default?', a: 'Live Browser and GTmetrix. Live Browser runs a real Chromium browser, and GTmetrix needs your own GTmetrix API key.' },
    { q: 'Why might a module not appear in my results?', a: 'The WordPress, Next.js and hosted site builder modules only run when that platform is detected, so they add no noise on other sites.' },
    { q: 'Which plan includes all 20 modules?', a: 'All 20 audit modules plus Live Browser are listed on the Pro plan.' },
    { q: 'Where can I see exactly what a module checks?', a: 'Open “How it works” on a module card, or select Details for that module’s own page.' },
  ],

  '/tools': [
    { q: 'What is a standalone tool?', a: 'A one-URL check: paste a URL and get one focused answer, without setting up a project.' },
    { q: 'Which tools are available?', a: 'Quick Check, Pixel Verifier, Headers Inspector, Schema Validator, Sitemap & Robots, Link Checker, SSL / TLS and DNS Records.' },
    { q: 'Do the tools cost anything?', a: 'All 8 tools are included on the Free plan, which costs $0.' },
    { q: 'How is a tool different from an audit module?', a: 'A tool checks one URL on demand. Modules run inside a project audit, are ranked by severity and feed the project’s health score.' },
    { q: 'Which tool should I try first?', a: 'Quick Check gives a fast audit of any URL in under 30 seconds, with response time, page weight, trackers and top findings.' },
  ],

  // ---------------------------------------------------------------------------
  // Company and feeds
  // ---------------------------------------------------------------------------
  '/customers': [
    { q: 'What will I find on the customers page?', a: 'Stories from teams that use Website Tester to keep their sites healthy, listed as they are published.' },
    { q: 'Why is the customer list empty?', a: 'If no stories are shown, none have been published yet.' },
    { q: 'What kinds of teams is Website Tester built for?', a: 'There are dedicated pages for e-commerce, SaaS, agencies, publishers, marketing teams, developers, QA teams and SEO teams.' },
    { q: 'Can I try Website Tester before reading more?', a: 'Yes. The Free plan costs $0 and includes 1 project, 10 audits a month and all 8 standalone tools.' },
  ],

  '/careers': [
    { q: 'Where are the open roles?', a: 'Open roles are listed on the careers page as they are published.' },
    { q: 'How do I apply for a role?', a: 'Use the contact form, choose "Other", and start the subject with "Job application" followed by the role.' },
    { q: 'Will I hear back?', a: 'Yes. We reply to every application by email, using the address you give us.' },
    { q: 'What are the benefits, working arrangements and locations?', a: 'These have not been published yet. They will be listed with each role.' },
    { q: 'Can I apply if no role fits?', a: 'Yes. You can introduce yourself through the contact form.' },
  ],

  '/press': [
    { q: 'How do journalists contact Website Tester?', a: 'Use the contact form and choose the "Press" category. We reply by email.' },
    { q: 'Is there a media kit?', a: 'Not yet. Logos, screenshots and brand assets will be available on the press page, and you can request them through a media enquiry until then.' },
    { q: 'Which company owns Website Tester?', a: 'Website Tester is part of Ullaa.' },
    { q: 'What are the key product facts?', a: '20 audit modules, 8 standalone tools and three plans: Free ($0), Pro ($19 a month) and Enterprise ($200 a month). AI features are optional and use the customer’s own provider key.' },
    { q: 'Where can I follow product news?', a: 'The changelog lists releases, the roadmap covers planned work, and the blog has articles on website quality.' },
  ],

  '/changelog': [
    { q: 'Are the changelog entries real releases?', a: 'Not yet. Release history has not been published, so the entries shown are samples. Their versions and dates are placeholders.' },
    { q: 'How are updates ordered?', a: 'Updates are listed newest first, so the latest changes are always at the top.' },
    { q: 'Can I filter the changelog?', a: 'Yes. Search the updates, or filter by type: new feature, improvement, bug fix, security, announcement or deprecated.' },
    { q: 'Where can I see upcoming updates?', a: 'No upcoming updates have been announced. Planned work will be listed on the roadmap once it is published.' },
  ],

  '/roadmap': [
    { q: 'What is the roadmap for?', a: 'It shows what we are working on next.' },
    { q: 'Is the roadmap a promise?', a: 'No. Planned work shown there is not a commitment.' },
    { q: 'How is the roadmap different from the changelog?', a: 'The roadmap covers planned work. The changelog lists work that has already been released.' },
    { q: 'How can I request a feature?', a: 'Send your request through the contact form.' },
  ],

  '/blog': [
    { q: 'What does the blog cover?', a: 'Guides and notes on website quality, performance, SEO, security, accessibility and testing practices.' },
    { q: 'Are the articles published?', a: 'Not yet. The current articles are sample drafts written for this site, and their dates are draft dates.' },
    { q: 'How do I find an article on a topic?', a: 'Use the search box, or filter the list by category.' },
    { q: 'Can I run the checks mentioned in an article?', a: 'The 8 standalone tools run single checks on any URL, and all of them are included on the Free plan.' },
  ],

  '/status': [
    { q: 'What does the status page show?', a: 'The live status of the Website Tester platform.' },
    { q: 'Does this page show my own website’s uptime?', a: 'No. To watch your own sites, set up domain monitors in your workspace.' },
    { q: 'How do I report a problem I am seeing?', a: 'Use the contact page and describe what you see. Include your website and company name if relevant.' },
    { q: 'What uptime does Website Tester commit to?', a: 'SLA figures have not been published yet. They will appear on the SLA page.' },
  ],

  // ---------------------------------------------------------------------------
  // Legal (final texts pending legal review)
  // ---------------------------------------------------------------------------
  '/legal/privacy': [
    { q: 'Is the final privacy policy available?', a: 'Not yet. It is pending legal review, and the page outlines what it will cover.' },
    { q: 'What data will the policy describe?', a: 'Account details, workspace content and audit results, and how they are used to run audits, monitoring, alerts and reports.' },
    { q: 'Which cookies does Website Tester set?', a: 'First-party cookies only: a single session cookie, with no third-party tracking.' },
    { q: 'How long is my data kept?', a: 'Uptime pings are removed after 90 days, and audit history is kept for the lifetime of the project.' },
    { q: 'How do I ask about my privacy rights?', a: 'Use the contact page. The final policy will explain your rights and how to use them.' },
  ],

  '/legal/terms': [
    { q: 'Are the terms of service final?', a: 'Not yet. The final text is pending legal review, and the page outlines what it will cover.' },
    { q: 'What will the terms cover?', a: 'Accounts and workspaces, plans and billing, acceptable use, your content, third-party services such as AI providers, availability and support, and liability.' },
    { q: 'Can I cancel my plan?', a: 'Yes, you can cancel at any time. Full details on renewals and cancellation will be in the final terms.' },
    { q: 'Where are the rules on how I may use audits?', a: 'In the acceptable use policy, which is also pending legal review.' },
    { q: 'Who do I ask about the terms?', a: 'Use the contact page.' },
  ],

  '/legal/cookies': [
    { q: 'Is the cookie policy published?', a: 'The final text is pending legal review. The page outlines what it will cover.' },
    { q: 'How many cookies does Website Tester use?', a: 'One: a first-party session cookie that keeps you signed in.' },
    { q: 'Is there any third-party tracking?', a: 'No. Website Tester uses zero third-party tracking.' },
    { q: 'How do I manage cookies?', a: 'The final policy will explain how to manage or clear cookies in your browser.' },
  ],

  '/legal/dpa': [
    { q: 'Is the data processing agreement available?', a: 'The final DPA is pending legal review. The page outlines what it will cover.' },
    { q: 'How do I get a signed DPA?', a: 'Please ask through the contact page.' },
    { q: 'What will the DPA cover?', a: 'Roles and scope, data categories, security measures, subprocessors, international transfers, data subject requests, breach notification and deletion of data.' },
    { q: 'Which security measure is already confirmed?', a: 'Per-company workspace isolation, so each company’s data is kept separate.' },
  ],

  '/legal/sla': [
    { q: 'Is the SLA published?', a: 'Not yet. SLA terms and figures are pending legal review and will be published on this page.' },
    { q: 'Which plans does the SLA apply to?', a: 'A priority SLA is part of the Enterprise plan.' },
    { q: 'What uptime figure is guaranteed?', a: 'No availability figure has been published yet. The SLA will set out the commitment and how it is measured.' },
    { q: 'Are there service credits?', a: 'Service credits and how to claim them will be covered in the final SLA. They have not been published yet.' },
    { q: 'Who can I ask about Enterprise terms now?', a: 'Contact sales through the contact page.' },
  ],

  '/legal/acceptable-use': [
    { q: 'Is the acceptable use policy final?', a: 'Not yet. It is pending legal review, and the page outlines what it will cover.' },
    { q: 'Can I audit websites I do not own?', a: 'The policy will cover auditing only websites you own or are authorised to test.' },
    { q: 'Are there limits on audit volume and API use?', a: 'The policy will cover fair use of audit volumes and API access. Your plan also sets a monthly audit quota.' },
    { q: 'What happens if the policy is broken?', a: 'Enforcement and account suspension will be covered in the final policy.' },
  ],

  '/legal/subprocessors': [
    { q: 'Where is the list of subprocessors?', a: 'The list has not been published yet. It will appear on this page with each subprocessor’s purpose and location.' },
    { q: 'Who processes payments?', a: 'Stripe and Razorpay.' },
    { q: 'Is my content sent to an AI company?', a: 'Optional AI features send content only to the AI provider whose API key you configure.' },
    { q: 'Will I be told about changes to subprocessors?', a: 'How customers are notified of changes will be described on this page. Until then, please ask through the contact page.' },
  ],

  '/legal/gdpr': [
    { q: 'Is the GDPR page final?', a: 'Not yet. It is pending legal review, and the page outlines what it will cover.' },
    { q: 'What will this page explain?', a: 'Our role as controller and processor, lawful bases, your data rights, retention and deletion, international transfers, and the DPA and subprocessors.' },
    { q: 'How do I make a data request?', a: 'Use the contact page.' },
    { q: 'Can I export my workspace data?', a: 'Yes. Use Settings, then Data export, or export reports as PDF, JSON or CSV.' },
  ],

  '/legal/responsible-disclosure': [
    { q: 'How do I report a vulnerability today?', a: 'Use the contact form and mark your message as a security report. The final reporting channel will be published on this page.' },
    { q: 'Which systems are in scope?', a: 'The scope has not been published yet. The final policy will list in-scope and out-of-scope systems.' },
    { q: 'What testing rules should I follow?', a: 'The policy will cover them, including no data access beyond what is needed and no service disruption.' },
    { q: 'Is there safe harbour or a bug bounty?', a: 'Safe harbour for good-faith research will be covered in the final policy. No bug bounty has been published.' },
  ],
};
