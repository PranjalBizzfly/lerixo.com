// Marketing page copy. Facts here must match src/content/catalog.ts.
// Never invent legal text, company history or figures: state what is known and how to ask.
import type { MarketingPage } from './types';
import { ARCH_MARKETING } from './arch';

const START_FREE = { label: 'Start free', to: '/signup' };


export const MARKETING: Record<string, MarketingPage> = {
  // ---------------------------------------------------------------------------
  // Product
  // ---------------------------------------------------------------------------
  '/features': {
    eyebrow: 'Features',
    title: 'Everything you need to catch website issues before users do',
    subtitle: '20 audit modules, 8 one-URL tools, severity-ranked findings and monitoring, all in one workspace.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Browse modules', to: '/modules' },
    blocks: [
      { type: 'features', items: [
        { icon: 'layers', title: '20 audit modules', text: 'Performance, SEO, accessibility, content, security, DNS, tracking, brand consistency and more. Turn on only what you need.' },
        { icon: 'zap', title: 'Results in seconds', text: '19 of 20 modules run on a fast static HTML and network parser, so most audits finish in seconds.' },
        { icon: 'gauge', title: 'Optional Live Browser', text: 'A real headless Chromium browser (via Playwright) for JavaScript runtime errors, Core Web Vitals and mobile tap targets.' },
        { icon: 'chart', title: 'Severity and health score', text: 'Five severity levels from Critical to Suggestion, plus a health score from 0 to 100 for each project.' },
        { icon: 'bell', title: 'Monitoring and alerts', text: 'Watch every site you run. Email alerts fire on the severity you choose, with a digest for the rest.' },
        { icon: 'file', title: 'Reports you can share', text: 'Per-issue PDF reports, PDF/JSON/CSV exports and signed public share links with an expiry you set.' },
      ] },
      { type: 'h2', text: 'Rule-based first, AI optional' },
      { type: 'p', text: 'Every check gives consistent, rule-based results. AI executive summaries and per-issue code patches are optional and use your own API key.' },
      { type: 'h2', text: '8 standalone tools' },
      { type: 'p', text: 'Run a single check on any URL without setting up a project: Quick Check, Pixel Verifier, Headers Inspector, Schema Validator, Sitemap & Robots, Link Checker, SSL / TLS and DNS Records. All 8 are included on the Free plan.' },
      { type: 'links', items: [
        { label: 'All modules', to: '/modules', text: 'What each of the 20 modules checks.' },
        { label: 'All tools', to: '/tools', text: 'One-URL checks you can run right now.' },
        { label: 'Pricing', to: '/pricing', text: 'Free, Pro and Enterprise plans.' },
      ] },
      { type: 'cta', title: 'Run your first audit', text: 'Under 5 minutes to your first triaged audit.', primary: START_FREE, secondary: { label: 'How it works', to: '/how-it-works' } },
    ],
  },

  '/how-it-works': {
    eyebrow: 'How it works',
    title: 'From URL to triaged issue list in minutes',
    subtitle: 'Add a site, pick your modules, and get findings ranked by severity. Then keep watching for regressions.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Read the quickstart', to: '/docs/getting-started/quickstart' },
    blocks: [
      { type: 'steps', items: [
        { title: 'Create a project', text: 'Add the site you want to audit. Sign in with email and password, Google, GitHub, magic link or SSO.' },
        { title: 'Choose modules', text: 'Enable any of the 20 modules. Platform modules for WordPress, Next.js and hosted builders only fire when that platform is detected.' },
        { title: 'Run the audit', text: '19 modules use a fast static HTML and network parser, so results arrive in seconds. Turn on Live Browser for a real Chromium run.' },
        { title: 'Triage by severity', text: 'Findings are ranked Critical, Major, Warning, Notice or Suggestion, and add up to a health score from 0 to 100.' },
        { title: 'Share and fix', text: 'Export PDF, JSON or CSV, send a signed share link, or generate an optional AI code patch per issue.' },
        { title: 'Monitor', text: 'Keep watching your domains and get email alerts at the severity you choose, with a digest for the rest.' },
      ] },
      { type: 'h2', text: 'Two engines, one report' },
      { type: 'table', head: ['Engine', 'Used by', 'Best for'], rows: [
        ['Static HTML & network parser', '19 of 20 modules', 'Fast, repeatable checks on markup, headers, DNS, content and links'],
        ['Headless Chromium (Playwright)', 'Live Browser module (optional)', 'JavaScript runtime errors, Core Web Vitals, mobile tap targets'],
      ] },
      { type: 'callout', tone: 'info', title: 'Severity levels', text: 'Critical: fix today. Major: fix this sprint. Warning: should fix soon. Notice: best-practice nudge. Suggestion: optional polish.' },
      { type: 'cta', title: 'See it on your own site', primary: START_FREE, secondary: { label: 'Try Quick Check', to: '/tools/quick-check' } },
    ],
  },

  '/about': {
    eyebrow: 'About',
    title: 'Catch website issues before users do',
    subtitle: 'Lerixo audits, monitors and reports on the websites you run, so problems are found by you rather than your visitors.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Contact us', to: '/contact' },
    blocks: [
      { type: 'h2', text: 'What we build' },
      { type: 'p', text: 'A website auditing workspace with 20 audit modules, 8 standalone tools, severity-ranked findings, domain monitoring and shareable reports.' },
      { type: 'features', items: [
        { icon: 'check', title: 'Consistent by default', text: 'Every check is rule-based, so the same page produces the same findings.' },
        { icon: 'sparkles', title: 'AI where it helps', text: 'Optional AI summaries and code patches with your own provider key. AI Visual Review findings are clearly labelled.' },
        { icon: 'lock', title: 'Privacy-minded', text: 'One first-party session cookie, no third-party tracking, and workspace data isolated per company account.' },
      ] },
      { type: 'h2', text: 'Our story' },
      { type: 'p', text: 'Websites change all the time, and visitors are often the first to notice when something breaks. Lerixo exists so that you notice first. It brings audits, monitoring and reports into one workspace, with 20 audit modules and 8 inspection tools.' },
      { type: 'p', text: 'Lerixo is part of Ullaa. It is built for people who look after websites: developers, marketers, QA and SEO teams, and agencies that report to clients.' },
      { type: 'h2', text: 'Get in touch' },
      { type: 'links', items: [
        { label: 'General questions', to: '/contact', text: 'Plans, Enterprise, security reviews or the product.' },
        { label: 'Press', to: '/press', text: 'For media enquiries, choose the "Press" category in the contact form.' },
        { label: 'Support', to: '/support', text: 'Help with your workspace, audits and reports.' },
      ] },
      { type: 'cta', title: 'Questions about Lerixo?', primary: { label: 'Contact us', to: '/contact' }, secondary: { label: 'See features', to: '/features' } },
    ],
  },

  '/security': {
    eyebrow: 'Security',
    title: 'How we handle your data',
    subtitle: 'Isolated workspaces, minimal cookies, scoped API keys and signed webhooks.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Report a vulnerability', to: '/legal/responsible-disclosure' },
    blocks: [
      { type: 'features', items: [
        { icon: 'building', title: 'Per-company isolation', text: 'Workspace data is strictly isolated per company account.' },
        { icon: 'users', title: 'Role-based access', text: 'Control who in your company can view, run and manage audits.' },
        { icon: 'lock', title: 'Flexible sign-in', text: 'Email and password, Google, GitHub, magic link or SSO.' },
        { icon: 'code', title: 'Scoped API keys', text: 'Company API keys are scoped, and webhooks are signed with HMAC-SHA256 so you can verify the sender.' },
        { icon: 'eye', title: 'No third-party tracking', text: 'First-party cookies only: a single session cookie.' },
        { icon: 'clock', title: 'Defined retention', text: 'Uptime pings are deleted after 90 days. Audit history and resolved-issue trails are kept for the lifetime of the project.' },
      ] },
      { type: 'h2', text: 'Your own API keys for AI' },
      { type: 'p', text: 'AI features are optional. When you enable them, you bring your own key for your chosen provider, so you control which provider processes that content.' },
      { type: 'h2', text: 'Further documentation' },
      { type: 'p', text: 'Working on a security review? Send your questions about hosting, encryption or internal controls through the contact form. These pages summarise each topic.' },
      { type: 'links', items: [
        { label: 'Privacy policy', to: '/legal/privacy' },
        { label: 'Subprocessors', to: '/legal/subprocessors' },
        { label: 'Data processing agreement', to: '/legal/dpa' },
        { label: 'Responsible disclosure', to: '/legal/responsible-disclosure' },
      ] },
      { type: 'cta', title: 'Need a security review for procurement?', primary: { label: 'Contact us', to: '/contact' }, secondary: { label: 'Enterprise', to: '/enterprise' } },
    ],
  },

  '/enterprise': {
    eyebrow: 'Enterprise',
    title: 'Website quality at portfolio scale',
    subtitle: 'Up to 100 projects, unlimited or custom audit volume, API access and multi-company roles for $200/month.',
    primaryCta: { label: 'Contact sales', to: '/contact' },
    secondaryCta: { label: 'Compare plans', to: '/pricing' },
    blocks: [
      { type: 'features', items: [
        { icon: 'layers', title: '100 projects', text: 'Audit and monitor a large portfolio of sites from one workspace.' },
        { icon: 'gauge', title: 'Unlimited / custom audits', text: 'Audit volume sized to how often you deploy.' },
        { icon: 'code', title: 'REST API & webhooks', text: 'Scoped company API keys, plus HMAC-SHA256 signed webhooks for new regressions.' },
        { icon: 'building', title: 'Multi-company RBAC', text: 'Manage several companies with role-based access in each.' },
        { icon: 'shield', title: 'Priority SLA', text: 'Priority support terms for Enterprise accounts.' },
        { icon: 'lock', title: 'SSO sign-in', text: 'Sign in with SSO alongside email, Google, GitHub and magic link.' },
      ] },
      { type: 'h2', text: 'Built into your release process' },
      { type: 'p', text: 'Trigger audits from CI/CD on every deploy, query projects and issues over REST, and receive a signed webhook when a regression appears.' },
      { type: 'callout', tone: 'info', title: 'Priority SLA', text: 'Enterprise includes a priority SLA. Ask sales for the terms before you subscribe.' },
      { type: 'links', items: [
        { label: 'API overview', to: '/api' },
        { label: 'Team collaboration', to: '/team-collaboration' },
        { label: 'Security', to: '/security' },
        { label: 'SLA', to: '/legal/sla' },
      ] },
      { type: 'cta', title: 'Talk to us about Enterprise', primary: { label: 'Contact sales', to: '/contact' }, secondary: { label: 'Book a demo', to: '/demo' } },
    ],
  },

  '/integrations': {
    eyebrow: 'Integrations',
    title: 'Works with the stack you already run',
    subtitle: 'Platform-aware checks, performance data from Google and GTmetrix, your choice of AI provider, and an API for your pipeline.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'API docs', to: '/docs/api/overview' },
    blocks: [
      { type: 'features', items: [
        { icon: 'globe', title: 'Platform detection', text: 'Dedicated checks fire automatically on WordPress, Next.js, Shopify, Wix, Squarespace and Webflow sites.' },
        { icon: 'gauge', title: 'PageSpeed Insights', text: 'Google’s own Lighthouse run, with Core Web Vitals and improvement opportunities.' },
        { icon: 'chart', title: 'GTmetrix', text: 'Lighthouse performance and Web Vitals (LCP, FCP, TBT, CLS) via the GTmetrix API. Requires your GTmetrix API key.' },
        { icon: 'search', title: 'Tracking verification', text: 'Detects GTM, GA4, Meta Pixel, Microsoft Clarity, Tawk and Hotjar, and checks IDs match your expected setup.' },
        { icon: 'sparkles', title: 'Bring your own AI', text: 'OpenAI, Anthropic, Google Gemini, xAI Grok, Mistral, DeepSeek, Groq or OpenRouter.' },
        { icon: 'terminal', title: 'CI/CD and webhooks', text: 'Trigger audits on deploy with a REST call and receive HMAC-SHA256 signed webhooks for regressions.' },
      ] },
      { type: 'h2', text: 'Sign-in options' },
      { type: 'list', items: ['Email and password', 'Google', 'GitHub', 'Magic link', 'SSO'] },
      { type: 'links', items: [
        { label: 'WordPress', to: '/solutions/wordpress' },
        { label: 'Next.js', to: '/solutions/nextjs' },
        { label: 'Shopify', to: '/solutions/shopify' },
        { label: 'Webflow', to: '/solutions/webflow' },
        { label: 'CI/CD guide', to: '/docs/guides/ci-cd' },
        { label: 'Bring your own AI key', to: '/docs/guides/bring-your-own-ai-key' },
      ] },
      { type: 'cta', title: 'Connect your first site', primary: START_FREE, secondary: { label: 'See the API', to: '/api' } },
    ],
  },

  '/resources': {
    eyebrow: 'Resources',
    title: 'Guides, docs and free tools',
    subtitle: 'Everything you need to get set up, understand findings and automate audits.',
    primaryCta: { label: 'Open the docs', to: '/docs' },
    secondaryCta: { label: 'Free tools', to: '/tools' },
    blocks: [
      { type: 'h2', text: 'Get started' },
      { type: 'links', items: [
        { label: 'Quickstart', to: '/docs/getting-started/quickstart', text: 'Create a project and run your first audit.' },
        { label: 'Severity levels', to: '/docs/concepts/severity-levels', text: 'How findings are ranked and what to fix first.' },
        { label: 'FAQ', to: '/faq', text: 'Answers to common questions about plans, data and AI.' },
      ] },
      { type: 'h2', text: 'Automate' },
      { type: 'links', items: [
        { label: 'API overview', to: '/docs/api/overview', text: 'Authentication and scoped company API keys.' },
        { label: 'Audits API', to: '/docs/api/audits', text: 'Trigger an audit with a single POST request.' },
        { label: 'Webhooks', to: '/docs/api/webhooks', text: 'Verify HMAC-SHA256 signed regression events.' },
        { label: 'CI/CD guide', to: '/docs/guides/ci-cd', text: 'Run audits on every deploy.' },
        { label: 'Bring your own AI key', to: '/docs/guides/bring-your-own-ai-key', text: 'Enable AI summaries and code patches.' },
      ] },
      { type: 'h2', text: 'Explore' },
      { type: 'links', items: [
        { label: 'Audit modules', to: '/modules', text: 'All 20 modules and what they check.' },
        { label: 'Standalone tools', to: '/tools', text: '8 one-URL checks, free to use.' },
      ] },
      { type: 'cta', title: 'Ready to try it?', primary: START_FREE, secondary: { label: 'Try Quick Check', to: '/tools/quick-check' } },
    ],
  },

  '/community': {
    eyebrow: 'Community',
    title: 'Learn more and share ideas',
    subtitle: 'Guides to help you get more from Lerixo, and ways to ask questions or suggest checks.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Contact us', to: '/contact' },
    blocks: [
      { type: 'h2', text: 'What you can share with us' },
      { type: 'list', items: [
        'Audit workflows for agencies, in-house teams and developers',
        'Questions about modules, severity levels and findings',
        'Requests for new checks and platform support',
        'Tips for automating audits in CI/CD',
      ] },
      { type: 'p', text: 'Use the contact form for questions and ideas, or the feedback page to suggest a new check.' },
      { type: 'links', items: [
        { label: 'Documentation', to: '/docs' },
        { label: 'FAQ', to: '/faq' },
      ] },
      { type: 'cta', title: 'Have feedback or a feature request?', primary: { label: 'Contact us', to: '/contact' }, secondary: { label: 'Read the docs', to: '/docs' } },
    ],
  },

  '/faq': {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    subtitle: 'Plans, audits, AI, data and billing.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Contact us', to: '/contact' },
    blocks: [
      { type: 'h2', text: 'Product' },
      { type: 'faq', items: [
        { q: 'What does Lerixo check?', a: '20 audit modules cover performance, SEO, accessibility, grammar, content, functional UX, visual design, tracking, custom search, technical hygiene, security, brand consistency, live browser, DNS and email-auth, GTmetrix, PageSpeed Insights, WordPress, Next.js, hosted site builders and AI Visual Review.' },
        { q: 'How fast is an audit?', a: '19 of the 20 modules run on a fast static HTML and network parser, so audits finish in seconds. The optional Live Browser module runs real headless Chromium and takes longer.' },
        { q: 'Why did a module not run on my site?', a: 'The WordPress, Next.js and hosted site builder modules only fire when that platform is detected. GTmetrix requires a GTmetrix API key, and Live Browser is off by default.' },
        { q: 'How are findings prioritised?', a: 'Each finding gets one of five severities (Critical, Major, Warning, Notice or Suggestion), and each project gets a health score from 0 to 100.' },
      ] },
      { type: 'h2', text: 'AI' },
      { type: 'faq', items: [
        { q: 'Do I need AI to use Lerixo?', a: 'No. Every check gives consistent, rule-based results. AI summaries and code patches are optional.' },
        { q: 'Which AI providers are supported?', a: 'Bring your own key for OpenAI, Anthropic, Google Gemini, xAI Grok, Mistral, DeepSeek, Groq or OpenRouter.' },
        { q: 'How do I know which findings are AI-generated?', a: 'AI Visual Review findings are labelled as AI-generated.' },
      ] },
      { type: 'h2', text: 'Data and billing' },
      { type: 'faq', items: [
        { q: 'How long is data kept?', a: 'Uptime pings are deleted after 90 days. Audit history and resolved-issue trails are kept for the lifetime of the project.' },
        { q: 'What cookies do you use?', a: 'First-party cookies only (one session cookie) and no third-party tracking.' },
        { q: 'How do I pay?', a: 'Payments are processed by Stripe and Razorpay. Pricing auto-detects your country, and you can cancel anytime.' },
        { q: 'Is there a free plan?', a: 'Yes. Free includes 1 project, 10 audits per month, all 8 standalone tools and 7-day report share links.' },
      ] },
      { type: 'cta', title: 'Still have a question?', primary: { label: 'Contact us', to: '/contact' }, secondary: { label: 'See pricing', to: '/pricing' } },
    ],
  },

  '/api': {
    eyebrow: 'REST API',
    title: 'Audit on every deploy',
    subtitle: 'Scoped company API keys, a REST API for projects and issues, and HMAC-SHA256 signed webhooks for new regressions.',
    primaryCta: { label: 'Read the API docs', to: '/docs/api/overview' },
    secondaryCta: { label: 'Enterprise', to: '/enterprise' },
    blocks: [
      { type: 'features', items: [
        { icon: 'lock', title: 'Scoped API keys', text: 'Create company API keys with only the access each integration needs.' },
        { icon: 'terminal', title: 'Trigger from CI/CD', text: 'Start an audit from your deploy pipeline with a single request.' },
        { icon: 'search', title: 'Query projects and issues', text: 'Pull audit results into your own dashboards and tooling over REST.' },
        { icon: 'bell', title: 'Signed webhooks', text: 'Receive an HMAC-SHA256 signed webhook when new regressions are detected.' },
      ] },
      { type: 'h2', text: 'Start an audit' },
      { type: 'code', lang: 'http', code: 'POST /api/v1/audits\nAuthorization: Bearer <key>\nContent-Type: application/json\n\n{"projectId": "...", "modules": ["performance", "seo"]}' },
      { type: 'p', text: 'Pass the project ID and the modules you want to run.' },
      { type: 'callout', tone: 'info', text: 'REST API keys and HMAC webhooks are included in the Enterprise plan.' },
      { type: 'links', items: [
        { label: 'API overview', to: '/docs/api/overview' },
        { label: 'Audits endpoint', to: '/docs/api/audits' },
        { label: 'Webhooks', to: '/docs/api/webhooks' },
        { label: 'CI/CD guide', to: '/docs/guides/ci-cd' },
      ] },
      { type: 'cta', title: 'Connect audits to your pipeline', primary: { label: 'Contact sales', to: '/contact' }, secondary: { label: 'CI/CD guide', to: '/docs/guides/ci-cd' } },
    ],
  },

  '/ai': {
    eyebrow: 'AI',
    title: 'AI that explains and fixes, on your terms',
    subtitle: 'Rule-based findings first. Optional AI summaries and per-issue code patches with your own provider key.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Bring your own key', to: '/docs/guides/bring-your-own-ai-key' },
    blocks: [
      { type: 'features', items: [
        { icon: 'check', title: 'Rule-based diagnostics', text: 'Every check is rule-based. AI is never required to find an issue.' },
        { icon: 'file', title: 'Executive summaries', text: 'Turn a long audit into a short summary for stakeholders.' },
        { icon: 'code', title: 'Per-issue code patches', text: 'Generate a suggested fix for an individual finding.' },
        { icon: 'eye', title: 'AI Visual Review', text: 'Inspects the rendered page for icon legibility over photos, visual density and hierarchy. Findings are labelled AI-generated.' },
      ] },
      { type: 'h2', text: 'Bring your own key' },
      { type: 'p', text: 'Use your own API key with any supported provider:' },
      { type: 'list', items: ['OpenAI', 'Anthropic', 'Google Gemini', 'xAI Grok', 'Mistral', 'DeepSeek', 'Groq', 'OpenRouter'] },
      { type: 'callout', tone: 'info', text: 'AI summaries are included in the Pro plan. Review AI output before applying it to production.' },
      { type: 'cta', title: 'Try AI summaries on your next audit', primary: START_FREE, secondary: { label: 'See pricing', to: '/pricing' } },
    ],
  },

  '/monitoring': {
    eyebrow: 'Monitoring',
    title: 'Watch every site you run',
    subtitle: 'Domain monitoring that spots regressions before your users report them.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Alerts', to: '/alerts' },
    blocks: [
      { type: 'features', items: [
        { icon: 'globe', title: 'Domain monitoring', text: 'Keep an eye on every domain in your workspace from one place.' },
        { icon: 'chart', title: 'Health score over time', text: 'Each project has a health score from 0 to 100, so you can see whether quality is improving.' },
        { icon: 'bell', title: 'Severity-based alerts', text: 'Email alerts fire on the severity you choose, with a digest for the rest.' },
        { icon: 'clock', title: 'Full history', text: 'Audit history and resolved-issue trails are kept for the lifetime of the project.' },
      ] },
      { type: 'h2', text: 'Catch regressions from deploys' },
      { type: 'p', text: 'Trigger audits from CI/CD and receive HMAC-SHA256 signed webhooks when new regressions are detected (Enterprise).' },
      { type: 'callout', tone: 'info', text: 'Uptime pings are deleted after 90 days to keep monitoring data small.' },
      { type: 'cta', title: 'Start monitoring your sites', primary: START_FREE, secondary: { label: 'Compare plans', to: '/pricing' } },
    ],
  },

  '/reports': {
    eyebrow: 'Reports',
    title: 'Reports your clients and stakeholders can read',
    subtitle: 'Per-issue PDFs, PDF/JSON/CSV exports and signed share links that open without a login.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'features', items: [
        { icon: 'file', title: 'Per-issue PDF reports', text: 'Hand a single finding to the person who needs to fix it.' },
        { icon: 'layers', title: 'PDF, JSON and CSV', text: 'Export full audits for clients, spreadsheets or your own tooling.' },
        { icon: 'share', title: 'Signed share links', text: 'Public links with an expiry you set, viewable without logging in.' },
        { icon: 'sparkles', title: 'AI executive summaries', text: 'Optional summaries for non-technical readers, using your own AI key.' },
      ] },
      { type: 'h2', text: 'What every report includes' },
      { type: 'list', items: [
        'Findings grouped by severity: Critical, Major, Warning, Notice, Suggestion',
        'The project’s health score (0 to 100)',
        'Rule-based diagnostics for each issue',
        'AI-generated findings clearly labelled',
      ] },
      { type: 'table', head: ['Plan', 'Reporting'], rows: [
        ['Free', '7-day share links'],
        ['Pro', 'AI summaries and PDF/JSON/CSV exports'],
        ['Enterprise', 'Everything in Pro, plus REST API access to projects and issues'],
      ] },
      { type: 'cta', title: 'Share your first report', primary: START_FREE, secondary: { label: 'For agencies', to: '/solutions/agencies' } },
    ],
  },

  '/alerts': {
    eyebrow: 'Alerts',
    title: 'Alerts for what matters, a digest for the rest',
    subtitle: 'Choose the severity that should interrupt you. Everything else arrives in a digest.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Severity levels', to: '/docs/concepts/severity-levels' },
    blocks: [
      { type: 'features', items: [
        { icon: 'bell', title: 'Severity thresholds', text: 'Email alerts fire on the severity you choose.' },
        { icon: 'clock', title: 'Daily digest', text: 'Lower-severity findings are bundled into a digest instead of individual emails.' },
        { icon: 'code', title: 'Signed webhooks', text: 'Enterprise accounts can receive HMAC-SHA256 signed webhooks for new regressions.' },
      ] },
      { type: 'h2', text: 'Five severity levels' },
      { type: 'table', head: ['Severity', 'Meaning'], rows: [
        ['Critical', 'Breaks user flow, availability or SEO ranking. Fix today.'],
        ['Major', 'Significant impact. Fix this sprint.'],
        ['Warning', 'Should fix soon. Not blocking.'],
        ['Notice', 'Best-practice nudge.'],
        ['Suggestion', 'Optional polish.'],
      ] },
      { type: 'callout', tone: 'info', text: 'Severity alerts and the daily digest are included in the Pro plan.' },
      { type: 'cta', title: 'Set up alerts in minutes', primary: START_FREE, secondary: { label: 'Monitoring', to: '/monitoring' } },
    ],
  },

  '/team-collaboration': {
    eyebrow: 'Team collaboration',
    title: 'One workspace for everyone who touches the website',
    subtitle: 'Role-based access, multi-company workspaces and shareable reports for developers, marketers and clients.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Enterprise', to: '/enterprise' },
    blocks: [
      { type: 'features', items: [
        { icon: 'users', title: 'Role-based access', text: 'Give each teammate the access their role needs.' },
        { icon: 'building', title: 'Multi-company workspaces', text: 'Agencies can manage several companies, each with isolated data.' },
        { icon: 'share', title: 'Share without seats', text: 'Signed public share links let clients and stakeholders view reports without logging in.' },
        { icon: 'file', title: 'Per-issue handoff', text: 'Send a per-issue PDF straight to whoever owns the fix.' },
      ] },
      { type: 'h2', text: 'Common setups' },
      { type: 'list', items: [
        'Agencies: one company per client, with reports shared by link',
        'In-house teams: marketing, SEO and engineering working from one issue list',
        'Developers: audits triggered from CI/CD with results queried over REST',
      ] },
      { type: 'callout', tone: 'info', text: 'Multi-company RBAC is included in the Enterprise plan.' },
      { type: 'cta', title: 'Bring your team in', primary: START_FREE, secondary: { label: 'Contact sales', to: '/contact' } },
    ],
  },

  '/partners': {
    eyebrow: 'Partners',
    title: 'Partner with Lerixo',
    subtitle: 'For agencies, consultants and platforms that audit and maintain websites for clients.',
    primaryCta: { label: 'Apply below', to: '/partners' },
    secondaryCta: { label: 'For agencies', to: '/solutions/agencies' },
    blocks: [
      { type: 'h2', text: 'Who this is for' },
      { type: 'features', items: [
        { icon: 'building', title: 'Agencies', text: 'Manage several client companies from one workspace with role-based access.' },
        { icon: 'users', title: 'Consultants', text: 'Deliver audits with shareable reports and per-issue PDFs.' },
        { icon: 'code', title: 'Platforms', text: 'Teams interested in building on the REST API and signed webhooks.' },
      ] },
      { type: 'h2', text: 'Ways to work together' },
      { type: 'table', head: ['Model', 'Suited to', 'Where to start'], rows: [
        ['Service partner', 'Agencies and consultants who audit, fix and report on client sites', 'Apply with the form on this page'],
        ['Technology partner', 'Platforms that want to connect through the REST API and webhooks', 'Read the API overview, then apply'],
        ['Referral (affiliate)', 'Creators and educators who recommend tools to their audience', 'Apply with the form on this page'],
        ['Reseller', 'Hosting providers and agencies that want to resell Lerixo', 'Apply with the form on this page'],
      ] },
      { type: 'links', items: [
        { label: 'API overview', to: '/docs/api/overview', text: 'Scoped company API keys and the audits endpoint.' },
      ] },
      { type: 'h2', text: 'What you can use with clients today' },
      { type: 'p', text: 'These are product features available now, described on the plan and feature pages. They are not partner-only benefits.' },
      { type: 'list', items: [
        'Multi-company role-based access on the Enterprise plan, so each client stays a separate company with its own data.',
        'Signed public share links, so clients can view a report without an account.',
        'PDF, JSON and CSV exports and per-issue PDF reports for client hand-offs.',
        'Scheduled audits and severity alerts that notify you before your client notices a problem.',
      ] },
      { type: 'h2', text: 'How applying works' },
      { type: 'steps', items: [
        { title: 'Apply', text: 'Tell us about your business and the sites you manage using the form below.' },
        { title: 'Review', text: 'We read every application and reply by email.' },
        { title: 'Get started', text: 'Set up your workspace and start auditing client sites.' },
      ] },
      { type: 'callout', tone: 'info', title: 'What to ask about', text: 'Terms and benefits depend on how you want to work with us. Put your questions in the form and we will answer by email.' },
      { type: 'h2', text: 'Get in touch' },
      { type: 'p', text: 'Tell us about your business, the sites you manage and how you would like to work with us. We will review your submission and follow up by email.' },
    ],
  },

  // Careers and Press keep their CMS feed (open roles / press items); this copy frames it.
  '/careers': {
    eyebrow: 'Careers',
    title: 'Careers at Lerixo',
    subtitle: 'Help teams catch website issues before their users do.',
    primaryCta: { label: 'See open roles', to: '#feed' },
    secondaryCta: { label: 'About us', to: '/about' },
    blocks: [
      { type: 'h2', text: 'What we build' },
      { type: 'p', text: 'Lerixo is a website auditing workspace: 20 audit modules, 8 standalone tools, domain monitoring, severity alerts, shareable reports and a REST API. It is part of Ullaa.' },
      { type: 'features', items: [
        { icon: 'search', title: 'Auditing', text: 'Rule-based checks across performance, SEO, accessibility, content, security, DNS and more.' },
        { icon: 'gauge', title: 'Monitoring', text: 'Uptime, SSL and DNS monitoring with incident history.' },
        { icon: 'file', title: 'Reporting', text: 'Exports, share links and optional AI summaries.' },
        { icon: 'code', title: 'Platform', text: 'The REST API, scoped API keys and signed webhooks.' },
      ] },
      { type: 'h2', text: 'How we work' },
      { type: 'list', items: [
        'Deterministic first: every check should give the same result on the same page.',
        'Honest product: we describe what works today, and AI output is labelled as AI.',
        'Privacy-minded: one first-party session cookie and no third-party tracking on our own site.',
      ] },
      { type: 'h2', text: 'How to apply' },
      { type: 'steps', items: [
        { title: 'Find a role', text: 'Open roles are listed on this page as they are published.' },
        { title: 'Send your application', text: 'Use the contact form, choose "Other", and start the subject with "Job application" followed by the role.' },
        { title: 'Hear back by email', text: 'We reply to every application from the email address you give us.' },
      ] },
      { type: 'callout', tone: 'info', title: 'Benefits and working arrangements', text: 'Ask about benefits, working arrangements and location in your application, and we will answer by email.' },
      { type: 'cta', title: 'No role that fits?', text: 'You can still introduce yourself through the contact form.', primary: { label: 'Contact us', to: '/contact' }, secondary: { label: 'About us', to: '/about' } },
    ],
  },

  '/press': {
    eyebrow: 'Press',
    title: 'Press and media',
    subtitle: 'Announcements, company facts and how to reach us for media enquiries.',
    primaryCta: { label: 'Media enquiry', to: '/contact' },
    secondaryCta: { label: 'Product changelog', to: '/changelog' },
    blocks: [
      { type: 'h2', text: 'About Lerixo' },
      { type: 'p', text: 'Lerixo audits, monitors and reports on the websites a team runs, so problems are found by the team rather than its visitors. It combines 20 audit modules, 8 standalone tools, severity-ranked findings, domain monitoring and shareable reports in one workspace. Lerixo is part of Ullaa.' },
      { type: 'h2', text: 'Key facts' },
      { type: 'table', head: ['', ''], rows: [
        ['Product', 'Website auditing, monitoring and reporting'],
        ['Audit modules', '20, from performance and SEO to DNS & email-auth and brand consistency'],
        ['Standalone tools', '8 one-URL checks, all included on the Free plan'],
        ['Plans', 'Free ($0), Pro ($19 / month), Enterprise ($200 / month)'],
        ['AI', 'Optional summaries and code patches using the customer’s own provider key'],
        ['Company', 'Part of Ullaa'],
      ] },
      { type: 'h2', text: 'Product news' },
      { type: 'links', items: [
        { label: 'Changelog', to: '/changelog', text: 'Product updates, newest first.' },
        { label: 'Roadmap', to: '/roadmap', text: 'What you can use today, and how to suggest what comes next.' },
        { label: 'Blog', to: '/blog', text: 'Articles on website quality.' },
      ] },
      { type: 'h2', text: 'Media kit' },
      { type: 'p', text: 'You can ask for the Lerixo logo, product screenshots or a quote. Tell us which format you need, where it will appear and your deadline.' },
      { type: 'h2', text: 'Facts you can use' },
      { type: 'list', items: [
        'Lerixo audits, monitors and reports on websites',
        '20 audit modules and 8 standalone inspection tools in one workspace',
        'Findings use five severity levels, and each project has a health score from 0 to 100',
        'Lerixo is part of Ullaa',
      ] },
      { type: 'h2', text: 'Media enquiries' },
      { type: 'p', text: 'Journalists and publishers can reach us through the contact form: choose the "Press" category. We reply by email.' },
      { type: 'cta', title: 'Writing about Lerixo?', primary: { label: 'Media enquiry', to: '/contact' }, secondary: { label: 'See features', to: '/features' } },
    ],
  },

  '/demo': {
    eyebrow: 'Demo',
    title: 'See Lerixo on your own site',
    subtitle: 'A guided walkthrough of audits, severity triage, monitoring and reporting.',
    primaryCta: { label: 'Request a demo', to: '/demo' },
    secondaryCta: { label: 'Start free instead', to: '/signup' },
    blocks: [
      { type: 'h2', text: 'What we can show you' },
      { type: 'list', items: [
        'Running an audit across the 20 modules',
        'Triage by severity and the health score (0 to 100)',
        'Monitoring and severity-based email alerts',
        'Reports, exports and signed share links',
        'REST API, CI/CD triggers and webhooks (for Enterprise evaluations)',
      ] },
      { type: 'p', text: 'Useful for teams evaluating Pro or Enterprise, agencies managing several clients, and anyone who wants a walkthrough before signing up.' },
      { type: 'callout', tone: 'info', text: 'Prefer to explore yourself? The Free plan is $0 and includes all 8 standalone tools.' },
      { type: 'h2', text: 'Request a demo' },
      { type: 'p', text: 'Share the site you would like to see audited and what you want to evaluate. We will follow up by email to arrange a time.' },
    ],
  },

  '/contact': {
    eyebrow: 'Contact',
    title: 'Get in touch',
    subtitle: 'Questions about plans, Enterprise, security reviews or the product? Send us a message.',
    primaryCta: { label: 'Send a message', to: '/contact' },
    secondaryCta: { label: 'Read the FAQ', to: '/faq' },
    blocks: [
      { type: 'features', items: [
        { icon: 'building', title: 'Sales and Enterprise', text: 'Project limits, custom audit volume, API access and multi-company RBAC.' },
        { icon: 'shield', title: 'Security and procurement', text: 'Questions about data isolation, retention and subprocessors.' },
        { icon: 'users', title: 'Product questions', text: 'Help with modules, findings, alerts or reports.' },
      ] },
      { type: 'callout', tone: 'info', title: 'Found a vulnerability?', text: 'Please follow our responsible disclosure process instead of the contact form.' },
      { type: 'links', items: [
        { label: 'FAQ', to: '/faq' },
        { label: 'Documentation', to: '/docs' },
        { label: 'Responsible disclosure', to: '/legal/responsible-disclosure' },
      ] },
      { type: 'p', text: 'Use the form below. Include your website and company name if relevant, and we will reply by email.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Solutions
  // ---------------------------------------------------------------------------
  '/solutions/ecommerce': {
    eyebrow: 'For ecommerce',
    title: 'Protect the pages that make you money',
    subtitle: 'Find broken CTAs, slow pages, missing pixels and security gaps before they cost you orders.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Shopify sites', to: '/solutions/shopify' },
    blocks: [
      { type: 'features', items: [
        { icon: 'cart', title: 'Broken calls to action', text: 'Functional & UX checks flag broken CTAs, missing legal links and email fields with the wrong input type.' },
        { icon: 'zap', title: 'Performance', text: 'TTFB, page weight, render-blocking resources, image bytes and compression.' },
        { icon: 'chart', title: 'Tracking that fires', text: 'Verify GTM, GA4, Meta Pixel, Clarity, Tawk and Hotjar are installed with the right IDs.' },
        { icon: 'shield', title: 'Security', text: 'SSL, security headers, exposed sensitive paths and leaked secrets in page source.' },
        { icon: 'globe', title: 'Hosted platforms', text: 'On Shopify, Wix, Squarespace and Webflow: default address, canonical and password-wall checks.' },
      ] },
      { type: 'h2', text: 'Real-browser checks when you need them' },
      { type: 'p', text: 'Turn on Live Browser for JavaScript errors, Core Web Vitals and mobile tap targets on product and checkout pages.' },
      { type: 'links', items: [
        { label: 'Tracking module', to: '/modules/tracking' },
        { label: 'Pixel Verifier', to: '/tools/pixel-verifier' },
        { label: 'Live Browser', to: '/modules/browser' },
      ] },
      { type: 'cta', title: 'Audit your store', primary: START_FREE, secondary: { label: 'Try Pixel Verifier', to: '/tools/pixel-verifier' } },
    ],
  },

  '/solutions/saas': {
    eyebrow: 'For SaaS',
    title: 'Keep your marketing site as reliable as your product',
    subtitle: 'Audit on every deploy and catch SEO, performance and tracking regressions automatically.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'REST API', to: '/api' },
    blocks: [
      { type: 'features', items: [
        { icon: 'terminal', title: 'CI/CD audits', text: 'Trigger audits from your deploy pipeline with scoped API keys.' },
        { icon: 'bell', title: 'Regression webhooks', text: 'HMAC-SHA256 signed webhooks when new regressions are detected.' },
        { icon: 'search', title: 'SEO hygiene', text: 'Titles, meta descriptions, canonical, Open Graph, sitemap and alt text.' },
        { icon: 'chart', title: 'Conversion tracking', text: 'Confirm your analytics and ad pixels are installed and matching.' },
        { icon: 'code', title: 'Next.js checks', text: 'Dev builds in production, exposed source maps and images bypassing next/image.' },
      ] },
      { type: 'h2', text: 'Content that matches your brand' },
      { type: 'p', text: 'Grammar, content and brand consistency modules catch typos, UK/US spelling mixes, brand-name casing and off-brand colours or fonts.' },
      { type: 'links', items: [
        { label: 'CI/CD guide', to: '/docs/guides/ci-cd' },
        { label: 'Next.js', to: '/solutions/nextjs' },
        { label: 'Brand consistency module', to: '/modules/brand' },
      ] },
      { type: 'cta', title: 'Add audits to your release process', primary: START_FREE, secondary: { label: 'Enterprise', to: '/enterprise' } },
    ],
  },

  '/solutions/agencies': {
    eyebrow: 'For agencies',
    title: 'Audit, monitor and report across every client',
    subtitle: 'Multi-company workspaces, shareable reports and alerts that tell you which client site needs attention.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Partner with us', to: '/partners' },
    blocks: [
      { type: 'features', items: [
        { icon: 'building', title: 'Multi-company workspaces', text: 'Manage several companies with isolated data and role-based access.' },
        { icon: 'share', title: 'Client-ready reports', text: 'PDF/JSON/CSV exports and signed share links clients can open without logging in.' },
        { icon: 'sparkles', title: 'Executive summaries', text: 'Optional AI summaries for client stakeholders, using your own provider key.' },
        { icon: 'bell', title: 'Portfolio alerts', text: 'Email alerts on the severity you choose, with a digest for the rest.' },
        { icon: 'globe', title: 'Any platform', text: 'Platform modules for WordPress, Next.js, Shopify, Wix, Squarespace and Webflow.' },
      ] },
      { type: 'h2', text: 'From pitch to retainer' },
      { type: 'steps', items: [
        { title: 'Pitch', text: 'Run the free standalone tools on a prospect’s site to start the conversation.' },
        { title: 'Onboard', text: 'Run a full audit and share a prioritised report.' },
        { title: 'Retain', text: 'Monitor the site and report health score changes over time.' },
      ] },
      { type: 'table', head: ['Plan', 'Projects'], rows: [['Pro ($19/mo)', '20'], ['Enterprise ($200/mo)', '100, with multi-company RBAC']] },
      { type: 'cta', title: 'Bring your client sites into one workspace', primary: START_FREE, secondary: { label: 'See pricing', to: '/pricing' } },
    ],
  },

  '/solutions/publishers': {
    eyebrow: 'For publishers',
    title: 'Clean, fast, findable content at scale',
    subtitle: 'Catch typos, duplicate titles, slow pages and broken links across your editorial site.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'SEO teams', to: '/solutions/seo-teams' },
    blocks: [
      { type: 'features', items: [
        { icon: 'file', title: 'Grammar', text: 'Spelling mistakes, double spaces, weak CTAs and leftover lorem ipsum.' },
        { icon: 'layers', title: 'Content consistency', text: 'UK/US spelling mixes, duplicate page titles, brand casing and date formats.' },
        { icon: 'search', title: 'SEO', text: 'Titles, meta descriptions, canonical tags, Open Graph, sitemap and alt text.' },
        { icon: 'zap', title: 'Page weight', text: 'Image bytes, render-blocking resources and compression.' },
        { icon: 'eye', title: 'Accessibility basics', text: 'Alt text, form labels, document language and heading structure.' },
      ] },
      { type: 'h2', text: 'Useful standalone tools' },
      { type: 'links', items: [
        { label: 'Schema Validator', to: '/tools/schema-validator', text: 'JSON-LD, Microdata, Open Graph and X card tags.' },
        { label: 'Link Checker', to: '/tools/link-checker', text: 'Check up to 60 links for redirects, slow responses and breaks.' },
        { label: 'Sitemap & Robots', to: '/tools/sitemap-robots', text: 'Robots groups, sitemap freshness and indexing blockers.' },
      ] },
      { type: 'cta', title: 'Audit your publication', primary: START_FREE, secondary: { label: 'Content module', to: '/modules/content' } },
    ],
  },

  '/solutions/marketing-teams': {
    eyebrow: 'For marketing teams',
    title: 'Ship campaigns without breaking the site',
    subtitle: 'Verify tracking, catch broken CTAs and keep copy on-brand without waiting on engineering.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Reports', to: '/reports' },
    blocks: [
      { type: 'features', items: [
        { icon: 'chart', title: 'Tracking verification', text: 'GTM, GA4, Meta Pixel, Microsoft Clarity, Tawk and Hotjar, installed and matching your IDs.' },
        { icon: 'cart', title: 'Working CTAs', text: 'Broken calls to action and weak CTA copy are flagged automatically.' },
        { icon: 'brush', title: 'Brand consistency', text: 'Primary and secondary colours plus your brand font, checked on every audited page.' },
        { icon: 'search', title: 'Contact details', text: 'Custom search verifies your real email, phone, address and social links are present.' },
        { icon: 'share', title: 'Shareable reports', text: 'Send a signed link or export a PDF for stakeholders and engineers.' },
      ] },
      { type: 'h2', text: 'Plain-language priorities' },
      { type: 'p', text: 'Every finding has a severity, from Critical (fix today) to Suggestion (optional polish), so you know what to escalate.' },
      { type: 'cta', title: 'Check your site before the next launch', primary: START_FREE, secondary: { label: 'Try Pixel Verifier', to: '/tools/pixel-verifier' } },
    ],
  },

  '/solutions/developers': {
    eyebrow: 'For developers',
    title: 'Website audits that fit your pipeline',
    subtitle: 'Deterministic checks, a REST API and signed webhooks, triggered from your deploys.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'API docs', to: '/docs/api/overview' },
    blocks: [
      { type: 'features', items: [
        { icon: 'terminal', title: 'CI/CD triggers', text: 'Start audits from deploys with a scoped company API key.' },
        { icon: 'code', title: 'Signed webhooks', text: 'Verify HMAC-SHA256 signatures on regression events.' },
        { icon: 'check', title: 'Deterministic results', text: 'Rule-based checks, so the same page always gives the same findings.' },
        { icon: 'server', title: 'Technical hygiene', text: 'Mixed content, unsafe target="_blank", deprecated tags, response headers and DNS/email-auth records.' },
        { icon: 'gauge', title: 'Real browser when needed', text: 'Live Browser runs headless Chromium via Playwright for JS errors and Core Web Vitals.' },
        { icon: 'sparkles', title: 'Optional code patches', text: 'Generate per-issue patches with your own AI provider key.' },
      ] },
      { type: 'h2', text: 'One request to start an audit' },
      { type: 'code', lang: 'http', code: 'POST /api/v1/audits\nAuthorization: Bearer <key>\nContent-Type: application/json\n\n{"projectId": "...", "modules": ["performance", "seo"]}' },
      { type: 'cta', title: 'Add audits to your next deploy', primary: START_FREE, secondary: { label: 'CI/CD guide', to: '/docs/guides/ci-cd' } },
    ],
  },

  '/solutions/qa-teams': {
    eyebrow: 'For QA teams',
    title: 'Automated website QA on every release',
    subtitle: 'Repeatable, rule-based checks that add to your manual and end-to-end testing.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'How it works', to: '/how-it-works' },
    blocks: [
      { type: 'features', items: [
        { icon: 'check', title: 'Repeatable checks', text: 'Consistent results you can compare from one release to the next.' },
        { icon: 'cart', title: 'Functional & UX', text: 'Broken CTAs, missing legal links and email fields without type="email".' },
        { icon: 'gauge', title: 'Runtime errors', text: 'Live Browser captures JavaScript console errors and mobile tap-target sizes.' },
        { icon: 'eye', title: 'Accessibility basics', text: 'Alt text, form labels, document language and heading structure.' },
        { icon: 'layers', title: 'Visual & design', text: 'Clickable non-buttons, favicon sizes, sticky headers and dark-mode support.' },
      ] },
      { type: 'h2', text: 'Triage like a bug tracker' },
      { type: 'p', text: 'Findings are ranked Critical, Major, Warning, Notice or Suggestion. Resolved-issue trails are kept for the lifetime of the project, so you can see what was fixed and when.' },
      { type: 'links', items: [
        { label: 'Severity levels', to: '/docs/concepts/severity-levels' },
        { label: 'Functional & UX module', to: '/modules/functional' },
        { label: 'Link Checker', to: '/tools/link-checker' },
      ] },
      { type: 'cta', title: 'Add website QA to your release checklist', primary: START_FREE, secondary: { label: 'For developers', to: '/solutions/developers' } },
    ],
  },

  '/solutions/seo-teams': {
    eyebrow: 'For SEO teams',
    title: 'Technical SEO checks you can run every day',
    subtitle: 'On-page SEO, crawlability, structured data and Core Web Vitals in one audit.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'SEO module', to: '/modules/seo' },
    blocks: [
      { type: 'features', items: [
        { icon: 'search', title: 'On-page SEO', text: 'Titles, meta descriptions, canonical tags, Open Graph, sitemap and image alt text.' },
        { icon: 'gauge', title: 'Core Web Vitals', text: 'PageSpeed Insights, optional GTmetrix and Live Browser runs.' },
        { icon: 'layers', title: 'Duplicate titles', text: 'The content module flags duplicate page titles across the site.' },
        { icon: 'globe', title: 'Platform canonicals', text: 'On hosted builders, checks the canonical points at your domain, not the platform address.' },
      ] },
      { type: 'h2', text: 'Free SEO tools' },
      { type: 'links', items: [
        { label: 'Sitemap & Robots', to: '/tools/sitemap-robots', text: 'Robots groups, sitemap freshness and indexing blockers.' },
        { label: 'Schema Validator', to: '/tools/schema-validator', text: 'JSON-LD, Microdata, Open Graph and X card tags.' },
        { label: 'Link Checker', to: '/tools/link-checker', text: 'Find redirects, slow and broken links.' },
      ] },
      { type: 'callout', tone: 'info', text: 'Critical findings include issues that affect SEO ranking. Set alerts to fire on Critical so they never sit unnoticed.' },
      { type: 'cta', title: 'Run an SEO audit', primary: START_FREE, secondary: { label: 'Alerts', to: '/alerts' } },
    ],
  },

  '/solutions/wordpress': {
    eyebrow: 'For WordPress',
    title: 'WordPress-aware website audits',
    subtitle: 'Dedicated checks fire automatically when WordPress is detected, alongside all the standard modules.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'WordPress module', to: '/modules/wordpress' },
    blocks: [
      { type: 'features', items: [
        { icon: 'lock', title: 'Exposed wp-config backups', text: 'Find configuration backups that can still be downloaded from the server.' },
        { icon: 'eye', title: 'Version disclosure', text: 'Flag pages that reveal your WordPress version.' },
        { icon: 'server', title: 'xmlrpc.php exposure', text: 'Check whether xmlrpc.php is publicly accessible.' },
        { icon: 'users', title: 'REST user enumeration', text: 'Detect user lists exposed through the REST API.' },
      ] },
      { type: 'h2', text: 'Plus the full audit' },
      { type: 'p', text: 'Performance, SEO, accessibility, security headers, mixed content, tracking and content checks run on every WordPress site too.' },
      { type: 'callout', tone: 'info', text: 'The WordPress module only runs when WordPress is detected, so it adds no noise to other sites.' },
      { type: 'cta', title: 'Audit your WordPress site', primary: START_FREE, secondary: { label: 'Security module', to: '/modules/security' } },
    ],
  },

  '/solutions/nextjs': {
    eyebrow: 'For Next.js',
    title: 'Catch Next.js production mistakes',
    subtitle: 'Dedicated checks fire automatically when Next.js is detected.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Next.js module', to: '/modules/nextjs' },
    blocks: [
      { type: 'features', items: [
        { icon: 'code', title: 'Dev build in production', text: 'Detect a development build served to real users.' },
        { icon: 'eye', title: 'Exposed source maps', text: 'Find source maps that reveal your original code.' },
        { icon: 'zap', title: 'Images bypassing next/image', text: 'Spot images that skip Next.js image optimisation.' },
      ] },
      { type: 'h2', text: 'Run in your pipeline' },
      { type: 'p', text: 'Trigger audits on each deploy through the REST API and get HMAC-SHA256 signed webhooks when regressions appear. Add Live Browser for JavaScript runtime errors and Core Web Vitals.' },
      { type: 'links', items: [
        { label: 'CI/CD guide', to: '/docs/guides/ci-cd' },
        { label: 'Live Browser module', to: '/modules/browser' },
        { label: 'For developers', to: '/solutions/developers' },
      ] },
      { type: 'cta', title: 'Audit your Next.js site', primary: START_FREE, secondary: { label: 'REST API', to: '/api' } },
    ],
  },

  '/solutions/shopify': {
    eyebrow: 'For Shopify',
    title: 'Shopify store audits that understand the platform',
    subtitle: 'Hosted-platform checks plus performance, tracking, SEO and content audits for your storefront.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Hosted builders module', to: '/modules/hostedPlatform' },
    blocks: [
      { type: 'features', items: [
        { icon: 'globe', title: 'Platform address', text: 'Check whether the default platform address is still reachable.' },
        { icon: 'search', title: 'Canonical', text: 'Confirm canonical tags point at your own domain.' },
        { icon: 'lock', title: 'Password wall', text: 'Catch a storefront password wall left switched on.' },
        { icon: 'chart', title: 'Pixels and analytics', text: 'Verify Meta Pixel, GA4, GTM and more are installed with the right IDs.' },
        { icon: 'cart', title: 'Storefront UX', text: 'Broken CTAs, page weight and image bytes on product pages.' },
      ] },
      { type: 'callout', tone: 'info', text: 'The hosted site builder module only runs on Shopify, Wix, Squarespace and Webflow sites.' },
      { type: 'links', items: [
        { label: 'Ecommerce', to: '/solutions/ecommerce' },
        { label: 'Pixel Verifier', to: '/tools/pixel-verifier' },
      ] },
      { type: 'cta', title: 'Audit your store', primary: START_FREE, secondary: { label: 'Try Quick Check', to: '/tools/quick-check' } },
    ],
  },

  '/solutions/webflow': {
    eyebrow: 'For Webflow',
    title: 'Launch-ready checks for Webflow sites',
    subtitle: 'Platform-aware checks and a full audit before and after you publish.',
    primaryCta: START_FREE,
    secondaryCta: { label: 'Hosted builders module', to: '/modules/hostedPlatform' },
    blocks: [
      { type: 'features', items: [
        { icon: 'globe', title: 'Platform address', text: 'Check whether the default platform address is still reachable.' },
        { icon: 'search', title: 'Canonical', text: 'Make sure canonical tags point at your custom domain.' },
        { icon: 'lock', title: 'Password wall', text: 'Catch a site password left on after launch.' },
        { icon: 'brush', title: 'Brand consistency', text: 'Primary and secondary colours and your brand font on every audited page.' },
        { icon: 'file', title: 'Copy checks', text: 'Typos, leftover lorem ipsum and weak CTAs.' },
      ] },
      { type: 'h2', text: 'Hand off with a report' },
      { type: 'p', text: 'Share a signed link or a PDF with your client after launch, and keep monitoring for regressions.' },
      { type: 'cta', title: 'Audit your Webflow site', primary: START_FREE, secondary: { label: 'For agencies', to: '/solutions/agencies' } },
    ],
  },

  // ---------------------------------------------------------------------------
  // Legal: plain-language summaries of known facts, not agreements. Replace with the final texts when approved.
  // ---------------------------------------------------------------------------
  '/legal/privacy': {
    eyebrow: 'Legal',
    title: 'Privacy summary',
    subtitle: 'How Lerixo collects, uses and protects personal data.',
    blocks: [
      { type: 'callout', tone: 'info', title: 'About this page', text: 'This is a plain-language summary, not a legal agreement. If you need formal wording for a contract or review, contact us.' },
      { type: 'h2', text: 'How Lerixo handles data' },
      { type: 'list', items: [
        'Data we work with: account details, workspace content and audit results',
        'What it is used for: running audits, monitoring, alerts and reports',
        'Cookies: one first-party session cookie and no third-party tracking',
        'Retention: uptime pings are deleted after 90 days, and audit history is kept for the lifetime of the project',
        'AI features: optional, and content goes only to the AI provider you configure',
        'Payments: processed by Stripe and Razorpay',
        'Your data: export it under Settings, then Data export',
      ] },
      { type: 'h2', text: 'Privacy questions and requests' },
      { type: 'p', text: 'Send your request through the contact form and describe what you need. We reply by email.' },
      { type: 'links', items: [
        { label: 'Cookie policy', to: '/legal/cookies' },
        { label: 'Subprocessors', to: '/legal/subprocessors' },
        { label: 'GDPR', to: '/legal/gdpr' },
      ] },
      { type: 'cta', title: 'Questions about privacy?', primary: { label: 'Contact us', to: '/contact' } },
    ],
  },

  '/legal/terms': {
    eyebrow: 'Legal',
    title: 'Terms of service summary',
    subtitle: 'The main points about accounts, plans and using Lerixo.',
    blocks: [
      { type: 'callout', tone: 'info', title: 'About this page', text: 'This is a plain-language summary, not a legal agreement. If you need formal wording for a contract or review, contact us.' },
      { type: 'h2', text: 'How the service works' },
      { type: 'list', items: [
        'Accounts: your team shares a company workspace, and each member has a role',
        'Plans: Free, Pro and Enterprise, billed monthly for the paid plans',
        'Payments: processed by Stripe and Razorpay',
        'Cancellation: you can cancel at any time',
        'Audits: only test websites you own or have permission to test',
        'AI: optional, using the provider key you supply',
      ] },
      { type: 'links', items: [
        { label: 'Acceptable use policy', to: '/legal/acceptable-use' },
        { label: 'Privacy policy', to: '/legal/privacy' },
      ] },
      { type: 'cta', title: 'Questions about these terms?', primary: { label: 'Contact us', to: '/contact' } },
    ],
  },

  '/legal/cookies': {
    eyebrow: 'Legal',
    title: 'Cookie policy',
    subtitle: 'The cookies Lerixo sets and why.',
    blocks: [
      { type: 'callout', tone: 'info', title: 'About this page', text: 'This is a plain-language summary, not a legal agreement. If you need formal wording for a contract or review, contact us.' },
      { type: 'h2', text: 'The cookie we use' },
      { type: 'list', items: [
        'One first-party session cookie keeps you signed in',
        'There are no third-party tracking cookies',
      ] },
      { type: 'h2', text: 'How to clear it' },
      { type: 'p', text: 'You can delete cookies in your browser’s privacy settings. If you clear the session cookie, you will need to sign in again.' },
      { type: 'links', items: [{ label: 'Privacy policy', to: '/legal/privacy' }] },
      { type: 'cta', title: 'Questions about cookies?', primary: { label: 'Contact us', to: '/contact' } },
    ],
  },

  '/legal/dpa': {
    eyebrow: 'Legal',
    title: 'Data processing agreement',
    subtitle: 'What to know, and how to ask for an agreement.',
    blocks: [
      { type: 'p', text: 'This page is a summary, not a signed agreement. If your company needs a data processing agreement, contact us before you start using Lerixo for that data.' },
      { type: 'h2', text: 'Facts for your assessment' },
      { type: 'list', items: [
        'Data processed: account details, workspace content and audit results',
        'Separation: workspace data is isolated per company account',
        'Retention: uptime pings for 90 days, audit history for the lifetime of the project',
        'Payments: Stripe and Razorpay',
        'AI features: optional, using the provider you configure',
        'Export: Settings, then Data export',
      ] },
      { type: 'links', items: [
        { label: 'Subprocessors', to: '/legal/subprocessors' },
        { label: 'GDPR', to: '/legal/gdpr' },
      ] },
      { type: 'cta', title: 'Need a signed DPA?', primary: { label: 'Contact us', to: '/contact' } },
    ],
  },

  '/legal/sla': {
    eyebrow: 'Legal',
    title: 'Service level agreement',
    subtitle: 'What the Enterprise plan includes, and what to ask before you subscribe.',
    blocks: [
      { type: 'p', text: 'The Enterprise plan includes a priority SLA. No uptime figure is stated on this website, so ask sales for the terms in writing before you subscribe.' },
      { type: 'h2', text: 'Questions to ask sales' },
      { type: 'list', items: [
        'What availability is committed to, and how is it measured?',
        'How quickly are support requests answered?',
        'What is excluded, such as scheduled maintenance?',
        'Are there service credits, and how do you claim them?',
      ] },
      { type: 'links', items: [{ label: 'Enterprise', to: '/enterprise' }] },
      { type: 'cta', title: 'Questions about Enterprise terms?', primary: { label: 'Contact sales', to: '/contact' } },
    ],
  },

  '/legal/acceptable-use': {
    eyebrow: 'Legal',
    title: 'Acceptable use policy',
    subtitle: 'What you may and may not use Lerixo for.',
    blocks: [
      { type: 'callout', tone: 'info', title: 'About this page', text: 'This is a plain-language summary, not a legal agreement. If you need formal wording for a contract or review, contact us.' },
      { type: 'h2', text: 'Use Lerixo responsibly' },
      { type: 'list', items: [
        'Audit only websites you own or are authorised to test',
        'Do not use audits or tools to disrupt someone else’s website',
        'Stay within the audit quota of your plan',
        'Report security problems in Lerixo through responsible disclosure',
      ] },
      { type: 'links', items: [
        { label: 'Terms of service', to: '/legal/terms' },
        { label: 'Responsible disclosure', to: '/legal/responsible-disclosure' },
      ] },
      { type: 'cta', title: 'Questions about acceptable use?', primary: { label: 'Contact us', to: '/contact' } },
    ],
  },

  '/legal/subprocessors': {
    eyebrow: 'Legal',
    title: 'Subprocessors',
    subtitle: 'Third parties that process customer data on our behalf.',
    blocks: [
      { type: 'p', text: 'This page describes the third parties named on our website. For a complete list for your records, contact us.' },
      { type: 'h2', text: 'Third parties we name' },
      { type: 'list', items: [
        'Stripe and Razorpay process payments',
        'The AI provider you configure processes content for optional AI features',
        'GTmetrix and Google PageSpeed Insights are used by the modules of the same name',
      ] },
      { type: 'p', text: 'Optional AI features send content only to the AI provider whose API key you configure. Payments are processed by Stripe and Razorpay.' },
      { type: 'links', items: [
        { label: 'Data processing agreement', to: '/legal/dpa' },
        { label: 'Privacy policy', to: '/legal/privacy' },
      ] },
      { type: 'cta', title: 'Questions about subprocessors?', primary: { label: 'Contact us', to: '/contact' } },
    ],
  },

  '/legal/gdpr': {
    eyebrow: 'Legal',
    title: 'GDPR',
    subtitle: 'How Lerixo approaches the EU General Data Protection Regulation.',
    blocks: [
      { type: 'callout', tone: 'info', title: 'About this page', text: 'This is a plain-language summary, not a legal agreement. If you need formal wording for a contract or review, contact us.' },
      { type: 'h2', text: 'Facts for your GDPR assessment' },
      { type: 'list', items: [
        'Workspace data is isolated per company account',
        'One first-party session cookie and no third-party tracking',
        'Uptime pings are deleted after 90 days',
        'Audit history is kept for the lifetime of the project',
        'You can export workspace data under Settings, then Data export',
      ] },
      { type: 'h2', text: 'Make a data request' },
      { type: 'p', text: 'Use the contact form to ask about access, correction or deletion of your personal data. Tell us which account it is about.' },
      { type: 'links', items: [
        { label: 'Privacy policy', to: '/legal/privacy' },
        { label: 'Data processing agreement', to: '/legal/dpa' },
        { label: 'Subprocessors', to: '/legal/subprocessors' },
      ] },
      { type: 'cta', title: 'Have a data request?', primary: { label: 'Contact us', to: '/contact' } },
    ],
  },

  '/legal/responsible-disclosure': {
    eyebrow: 'Legal',
    title: 'Responsible disclosure',
    subtitle: 'How to report a security vulnerability in Lerixo.',
    blocks: [
      { type: 'p', text: 'Found a security problem in Lerixo? Please tell us before you share it with anyone else.' },
      { type: 'h2', text: 'How to report it' },
      { type: 'steps', items: [
        { title: 'Write to us', text: 'Use the contact form and mark your message as a security report.' },
        { title: 'Describe the problem', text: 'Include the page or endpoint, the steps to reproduce it and what an attacker could do.' },
        { title: 'Test with care', text: 'Do not access data beyond what you need to show the problem, and do not disrupt the service.' },
        { title: 'Work with us', text: 'We reply by email and may ask for more detail.' },
      ] },
      { type: 'links', items: [
        { label: 'Security', to: '/security' },
        { label: 'Acceptable use policy', to: '/legal/acceptable-use' },
      ] },
      { type: 'cta', title: 'Need to reach us now?', text: 'Use the contact form and mark your message as a security report.', primary: { label: 'Contact us', to: '/contact' } },
    ],
  },
  // Pages from the site-architecture PDF (copy lives in src/content/arch/*).
  ...ARCH_MARKETING,
};
