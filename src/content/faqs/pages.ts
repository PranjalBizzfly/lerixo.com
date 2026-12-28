// Page-specific FAQs for public marketing pages, keyed by exact path (4 to 6 questions each).
// Every answer is limited to facts already published in src/content (marketing, catalog, plans, docs).
import type { FaqItem } from './types';

export const PAGE_FAQS: Record<string, FaqItem[]> = {
  // ---------------------------------------------------------------------------
  // Product
  // ---------------------------------------------------------------------------
  '/features': [
    { q: 'What do I get in one Lerixo workspace?', a: '20 audit modules, 8 one-URL tools, findings ranked by severity, monitoring with alerts, and reports you can share. You turn on only the modules you need.' },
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
    { q: 'What is Lerixo?', a: 'A workspace that audits, monitors and reports on the websites you run, so you find problems before your visitors do.' },
    { q: 'Who is behind Lerixo?', a: 'Lerixo is part of Ullaa.' },
    { q: 'What principles guide the product?', a: 'Checks are rule-based, so the same page gives the same findings. AI is optional and its findings are labelled, and the site uses one first-party session cookie with no third-party tracking.' },
    { q: 'How is customer data kept apart?', a: 'Workspace data is isolated per company account.' },
    { q: 'How can I reach the team?', a: 'Use the contact page and we will reply by email.' },
  ],

  '/security': [
    { q: 'Can other companies see my workspace data?', a: 'No. Workspace data is strictly isolated per company account, even for people who belong to several companies.' },
    { q: 'How do I control what teammates can do?', a: 'Role-based access lets you decide who in your company can view, run and manage audits.' },
    { q: 'Does Lerixo support two-factor authentication?', a: 'Yes. You manage it under Settings, then Security.' },
    { q: 'How do I know a webhook really came from Lerixo?', a: 'Each webhook is signed with HMAC-SHA256. Check the signature with your signing secret and reject any request that does not match.' },
    { q: 'How do I get answers for a security review?', a: 'We answer these questions on request. Send your security questionnaire through the contact page.' },
    { q: 'How do I report a security vulnerability?', a: 'Use the contact form and mark your message as a security report. The responsible disclosure page explains what to include.' },
  ],

  '/enterprise': [
    { q: 'What does the Enterprise plan include?', a: 'Up to 100 projects, unlimited or custom audit volume, REST API keys with HMAC webhooks, multi-company role-based access and a priority SLA.' },
    { q: 'How much does Enterprise cost?', a: 'Enterprise is $200 per month. See the pricing page for everything it includes.' },
    { q: 'Can I run audits from my release pipeline?', a: 'Yes. Trigger an audit from CI/CD on each deploy, query projects and issues over REST, and get a signed webhook when a regression appears.' },
    { q: 'What are the Enterprise SLA terms?', a: 'Enterprise includes a priority SLA. Ask sales for the terms in writing before you subscribe.' },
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
    { q: 'Where can I ask questions or share ideas?', a: 'Use the contact form for questions, and the feedback page to suggest new checks.' },
    { q: 'What will the community cover?', a: 'Audit workflows for agencies, in-house teams and developers, questions about modules and findings, requests for new checks, and tips for automating audits in CI/CD.' },
    { q: 'How can I ask a question today?', a: 'Use the contact form for now. The docs and FAQ also answer many common questions.' },
    { q: 'How do I suggest a new check or platform?', a: 'Send your feature request or feedback through the contact form.' },
  ],

  '/api': [
    { q: 'Which plan includes the REST API?', a: 'REST API keys and HMAC webhooks are included in the Enterprise plan.' },
    { q: 'How do I authenticate API requests?', a: 'Send a company API key in the Authorization header as a bearer token. Keys are scoped, so give each integration only the access it needs.' },
    { q: 'How do I start an audit through the API?', a: 'Send a POST request to /api/v1/audits with the project ID and the module slugs you want to run, such as performance and seo.' },
    { q: 'What are the API rate limits?', a: 'API usage is rate limited to keep the service reliable. Audits started through the API also count towards your plan’s audit quota. Contact us before you send a high volume of requests.' },
    { q: 'Is there a full endpoint reference?', a: 'The API guides in the docs cover authentication, audits, webhooks and errors. Contact us for help with other endpoints.' },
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
    { q: 'How often are sites checked?', a: 'Open a monitor in your workspace to see its latest checks. Contact us if you need a specific frequency.' },
    { q: 'How long is monitoring data kept?', a: 'Uptime pings are removed after 90 days. Audit history and resolved-issue trails are kept for the lifetime of the project.' },
    { q: 'Can I see whether a site is getting better over time?', a: 'Yes. Each project has a health score from 0 to 100, so you can follow its trend.' },
  ],

  '/reports': [
    { q: 'Which export formats are available?', a: 'PDF, JSON and CSV. PDF suits clients and managers, JSON suits your own tools, and CSV suits spreadsheets.' },
    { q: 'Do people need an account to open a share link?', a: 'No. Share links are signed public links that anyone with the link can view without logging in, until the link expires.' },
    { q: 'How long does a share link last?', a: 'You choose the expiry when you create it. On the Free plan, links last 7 days.' },
    { q: 'How do I keep share links safe?', a: 'Choose the shortest expiry that works, and share links only with the people who should see the report. Contact support if you shared one by mistake.' },
    { q: 'What does every report include?', a: 'Findings grouped by severity, the project’s health score and rule-based diagnostics for each issue. Any AI-generated findings are clearly labelled.' },
    { q: 'Can I send just one issue to a developer?', a: 'Yes. Per-issue PDF reports let you hand a single finding to the person who will fix it.' },
  ],

  '/alerts': [
    { q: 'How are alerts delivered?', a: 'By email. Enterprise accounts can also receive signed webhooks for new regressions.' },
    { q: 'Which findings send an alert straight away?', a: 'You choose the severity levels that should send an immediate email. Everything below that goes into a digest.' },
    { q: 'What is the digest?', a: 'A bundle of lower-severity findings sent together, instead of one email per finding.' },
    { q: 'What is a good starting setup?', a: 'Send Critical and Major issues straight away, and leave Warning, Notice and Suggestion for the digest.' },
    { q: 'Which plan includes severity alerts?', a: 'Severity alerts and the daily digest are listed on the Pro plan.' },
    { q: 'What if alert emails are not arriving?', a: 'See the docs page on alert emails not arriving for troubleshooting steps.' },
  ],

  '/team-collaboration': [
    { q: 'Can I give teammates different levels of access?', a: 'Yes. Role-based access lets you give each teammate the access their role needs.' },
    { q: 'How many team members can I add?', a: 'The plans do not list a number. Contact sales to confirm what fits your team.' },
    { q: 'Can clients see reports without an account?', a: 'Yes. Signed public share links let clients and stakeholders view a report without logging in.' },
    { q: 'Can an agency manage several client companies?', a: 'Yes. Multi-company role-based access is included in the Enterprise plan, and each company’s data stays isolated.' },
    { q: 'How do marketing, SEO and engineering share the work?', a: 'They work from one issue list in one workspace, and per-issue PDFs go straight to whoever owns the fix.' },
  ],

  '/partners': [
    { q: 'Who can become a partner?', a: 'Agencies, consultants and platforms that audit and maintain websites for clients, as well as creators, educators, hosting providers and resellers.' },
    { q: 'What partnership models are there?', a: 'Service partner, technology partner, referral (affiliate) and reseller.' },
    { q: 'How do I apply?', a: 'Fill in the form on the partners page. We read every application and reply by email.' },
    { q: 'What are the partner tiers and benefits?', a: 'There are no public tiers. Ask about terms when you apply and we will answer by email.' },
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
    { q: 'How many team members does each plan include?', a: 'The plans do not list a number. Multi-company role-based access is part of Enterprise. Contact sales to confirm what fits your team.' },
    { q: 'How does the plan recommender work?', a: 'It estimates your audits per month as websites times how often you test, then picks the cheapest plan whose published limits cover that. It runs in your browser and sends nothing.' },
    { q: 'Do scheduled audits count towards my monthly quota?', a: 'Yes. Every scheduled run counts towards your monthly audit quota.' },
  ],

  '/pricing/deals_and_offers': [
    { q: 'What is the difference between live and upcoming?', a: 'A live offer is inside its published dates today. An upcoming offer has a start date in the future. The page updates by itself from those dates.' },
    { q: 'Where do I find the terms of an offer?', a: 'On the page of that offer. It lists the discount if one is confirmed, the billing terms, the exact dates and how to check that an offer is genuine.' },
    { q: 'What does "Discount not confirmed" mean?', a: 'No price reduction has been approved for that offer yet, so the published plan prices apply. The offer page will show the reduction if one is confirmed.' },
    { q: 'Can I combine a seasonal offer with a country discount?', a: 'No. Country discounts cannot be combined with seasonal campaigns. Where several apply, the single largest reduction is used.' },
  ],

  '/pricing/fair-price-guarantee': [
    { q: 'What is the Fair Price Guarantee?', a: 'A country-based pricing policy for paid plans. Each country is placed in a pricing tier using its GDP per capita from the World Bank.' },
    { q: 'What discount does my country get?', a: 'Find your country in the table on this page to see its tier. For a discounted tier, contact us and we will confirm the rate for your country.' },
    { q: 'Where does the GDP data come from?', a: 'From the World Bank indicator NY.GDP.PCAP.CD (GDP per capita, current US$), using the latest year available for each country. A dated copy is kept with the site.' },
    { q: 'What if my country has no GDP data?', a: 'Countries without current data are not excluded. They are placed in Individual Review and assessed case by case.' },
    { q: 'Does the Free plan change?', a: 'No. The Free plan is already $0 forever, so the country tiers apply only to paid plans.' },
  ],

  '/recognition': [
    { q: 'Has Lerixo won any awards?', a: 'No awards are listed. We only add an award once it can be verified.' },
    { q: 'How do you decide what to list here?', a: 'We list only recognition we can verify, with the awarding body named. Unverified mentions are left out.' },
    { q: 'Why are review platforms shown without ratings?', a: 'They are public platforms where customers may review Lerixo in future. No ratings are shown because none have been verified.' },
    { q: 'I want to nominate Lerixo for an award. Who do I contact?', a: 'Please send the details through the media enquiries page. We will reply by email.' },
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
    { q: 'What will I find on the customers page?', a: 'The kinds of teams Lerixo is built for. Customer names and stories are only shown with permission.' },
    { q: 'Why are there no customer names here?', a: 'We only show customers who have given permission. You can judge the product yourself with the Free plan.' },
    { q: 'What kinds of teams is Lerixo built for?', a: 'There are dedicated pages for e-commerce, SaaS, agencies, publishers, marketing teams, developers, QA teams and SEO teams.' },
    { q: 'Can I try Lerixo before reading more?', a: 'Yes. The Free plan costs $0 and includes 1 project, 10 audits a month and all 8 standalone tools.' },
  ],

  '/careers': [
    { q: 'Where are the open roles?', a: 'Any open roles are listed on the careers page. You can also introduce yourself at any time.' },
    { q: 'How do I apply for a role?', a: 'Use the contact form, choose "Other", and start the subject with "Job application" followed by the role.' },
    { q: 'Will I hear back?', a: 'Yes. We reply to every application by email, using the address you give us.' },
    { q: 'What are the benefits, working arrangements and locations?', a: 'Ask in your application and we will answer by email.' },
    { q: 'Can I apply if no role fits?', a: 'Yes. You can introduce yourself through the contact form.' },
  ],

  '/press': [
    { q: 'How do journalists contact Lerixo?', a: 'Use the contact form and choose the "Press" category. We reply by email.' },
    { q: 'Is there a media kit?', a: 'There is no download. Ask for the logo, screenshots or a quote through the contact form with the "Press" category, and tell us the format and your deadline.' },
    { q: 'Which company owns Lerixo?', a: 'Lerixo is part of Ullaa.' },
    { q: 'What are the key product facts?', a: '20 audit modules, 8 standalone tools and three plans: Free ($0), Pro ($19 a month) and Enterprise ($200 a month). AI features are optional and use the customer’s own provider key.' },
    { q: 'Where can I follow product news?', a: 'The changelog lists releases, the roadmap covers planned work, and the blog has articles on website quality.' },
  ],

  '/changelog': [
    { q: 'Are the changelog entries real releases?', a: 'Not yet. Release history has not been published, so the entries shown are samples. Their versions and dates are placeholders.' },
    { q: 'How are updates ordered?', a: 'Updates are listed newest first, so the latest changes are always at the top.' },
    { q: 'Can I filter the changelog?', a: 'Yes. Search the updates, or filter by type: new feature, improvement, bug fix, security, announcement or deprecated.' },
    { q: 'Where can I see upcoming updates?', a: 'No upcoming updates are announced. See the roadmap page, or send us your ideas through the feedback page.' },
  ],

  '/roadmap': [
    { q: 'What is the roadmap for?', a: 'It sums up what you can use today and explains how to suggest what comes next.' },
    { q: 'Do you publish release dates?', a: 'No. We do not list dates or make promises about future features here.' },
    { q: 'How is the roadmap different from the changelog?', a: 'The roadmap page is about ideas and what is available today. The changelog is for product updates.' },
    { q: 'How can I request a feature?', a: 'Send your request through the contact form.' },
  ],

  '/blog': [
    { q: 'What does the blog cover?', a: 'Guides and notes on website quality, performance, SEO, security, accessibility and testing practices.' },
    { q: 'Are the articles published?', a: 'Not yet. The current articles are sample drafts written for this site, and their dates are draft dates.' },
    { q: 'How do I find an article on a topic?', a: 'Use the search box, or filter the list by category.' },
    { q: 'Can I run the checks mentioned in an article?', a: 'The 8 standalone tools run single checks on any URL, and all of them are included on the Free plan.' },
  ],

  '/status': [
    { q: 'What is this page for?', a: 'It explains what to do if something in Lerixo is not working and how to report it.' },
    { q: 'Does this page show my own website’s uptime?', a: 'No. To watch your own sites, set up domain monitors in your workspace.' },
    { q: 'How do I report a problem I am seeing?', a: 'Use the contact page and describe what you see. Include your website and company name if relevant.' },
    { q: 'What uptime does Lerixo commit to?', a: 'No uptime figure is stated on this website. Enterprise includes a priority SLA, and sales can give you the terms.' },
  ],

  // ---------------------------------------------------------------------------
  // Legal (plain-language summaries)
  // ---------------------------------------------------------------------------
  '/legal/privacy': [
    { q: 'Is this page a legal agreement?', a: 'No. It is a plain-language summary of how Lerixo works today. Contact us if you need formal wording.' },
    { q: 'What data does Lerixo work with?', a: 'Account details, workspace content and audit results. They are used to run audits, monitoring, alerts and reports.' },
    { q: 'Which cookies does Lerixo set?', a: 'First-party cookies only: a single session cookie, with no third-party tracking.' },
    { q: 'How long is my data kept?', a: 'Uptime pings are removed after 90 days, and audit history is kept for the lifetime of the project.' },
    { q: 'How do I ask about my privacy rights?', a: 'Use the contact page and describe your request.' },
  ],

  '/legal/terms': [
    { q: 'Is this page a legal agreement?', a: 'No. It is a plain-language summary of how Lerixo works today. Contact us if you need formal wording.' },
    { q: 'What does this summary cover?', a: 'Accounts, plans and payments, cancellation, permission to audit a website, and optional AI features.' },
    { q: 'Can I cancel my plan?', a: 'Yes, you can cancel at any time.' },
    { q: 'Where are the rules on how I may use audits?', a: 'See the acceptable use page. In short, only audit websites you own or have permission to test.' },
    { q: 'Who do I ask about the terms?', a: 'Use the contact page.' },
  ],

  '/legal/cookies': [
    { q: 'What is the cookie for?', a: 'To keep you signed in. Lerixo does not use cookies to track you across other websites.' },
    { q: 'How many cookies does Lerixo use?', a: 'One: a first-party session cookie that keeps you signed in.' },
    { q: 'Is there any third-party tracking?', a: 'No. Lerixo uses zero third-party tracking.' },
    { q: 'How do I manage cookies?', a: 'Delete them in your browser’s privacy settings. You will need to sign in again afterwards.' },
  ],

  '/legal/dpa': [
    { q: 'Is the data processing agreement available?', a: 'It is not available to download. Contact us and tell us which company it is for.' },
    { q: 'How do I get a signed DPA?', a: 'Please ask through the contact page.' },
    { q: 'What does this page summarise?', a: 'The data involved, how it is separated and kept, who processes payments, and how optional AI features work.' },
    { q: 'How is my company’s data kept separate?', a: 'Per-company workspace isolation, so each company’s data is kept separate.' },
  ],

  '/legal/sla': [
    { q: 'Is the SLA published?', a: 'No. Ask sales for the terms in writing before you subscribe to Enterprise.' },
    { q: 'Which plans does the SLA apply to?', a: 'A priority SLA is part of the Enterprise plan.' },
    { q: 'What uptime figure is guaranteed?', a: 'No figure is stated on this website. Ask sales what is committed to and how it is measured.' },
    { q: 'Are there service credits?', a: 'None are stated on this website. Ask sales before you subscribe.' },
    { q: 'Who can I ask about Enterprise terms now?', a: 'Contact sales through the contact page.' },
  ],

  '/legal/acceptable-use': [
    { q: 'Is this page a legal agreement?', a: 'No. It is a plain-language summary of how Lerixo works today. Contact us if you need formal wording.' },
    { q: 'Can I audit websites I do not own?', a: 'Only if the owner has given you permission.' },
    { q: 'Are there limits on audit volume and API use?', a: 'Yes. Your plan sets a monthly audit quota, and API usage is rate limited.' },
    { q: 'How do I report misuse?', a: 'Contact us with the details, including the website and the time it happened.' },
  ],

  '/legal/subprocessors': [
    { q: 'Where is the list of subprocessors?', a: 'This page describes the third parties named on our website. Contact us if you need a complete list for your records.' },
    { q: 'Who processes payments?', a: 'Stripe and Razorpay.' },
    { q: 'Is my content sent to an AI company?', a: 'Optional AI features send content only to the AI provider whose API key you configure.' },
    { q: 'How do I ask about changes to subprocessors?', a: 'Ask through the contact page if you need to be told about changes for compliance reasons.' },
  ],

  '/legal/gdpr': [
    { q: 'Is this page a statement of compliance?', a: 'No. It lists facts for your own assessment. Contact us if you need formal wording.' },
    { q: 'What does this page explain?', a: 'How workspace data is separated, how long it is kept, which cookie is used and how to make a data request.' },
    { q: 'How do I make a data request?', a: 'Use the contact page.' },
    { q: 'Can I export my workspace data?', a: 'Yes. Use Settings, then Data export, or export reports as PDF, JSON or CSV.' },
  ],

  '/legal/responsible-disclosure': [
    { q: 'How do I report a vulnerability?', a: 'Use the contact form and mark your message as a security report.' },
    { q: 'Which systems are in scope?', a: 'Report any security problem you find in the Lerixo website, app or API. If you are unsure, ask first.' },
    { q: 'What testing rules should I follow?', a: 'Do not access data beyond what you need to show the problem, and do not disrupt the service.' },
    { q: 'Is there safe harbour or a bug bounty?', a: 'There is no bug bounty, and this page does not give legal protection. Contact us before testing if you need permission in writing.' },
  ],
};
