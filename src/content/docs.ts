// Hand-written product documentation articles (non-module, non-tool docs).
// Only facts confirmed by the product catalogue are stated; anything that depends on the
// backend contract (limits, payloads, error formats, protocols) is flagged with a 'pending' callout.
import type { DocArticle } from './types';

const AUDIT_CURL = `curl -X POST "https://<your-api-host>/api/v1/audits" \\
  -H "Authorization: Bearer <api-key>" \\
  -H "Content-Type: application/json" \\
  -d '{"projectId": "proj-ullaa", "modules": ["performance", "seo", "security", "dns"]}'`;

export const DOCS: Record<string, DocArticle> = {
  // ---------------------------------------------------------------------------
  // Getting started
  // ---------------------------------------------------------------------------
  'getting-started/introduction': {
    title: 'Introduction to Website Tester',
    summary: 'What Website Tester does, how it is organised, and where to go next.',
    blocks: [
      { type: 'p', text: "Website Tester audits your websites for performance, SEO, accessibility, security, content quality, tracking and more. You add a site as a project, run audits against it, and work through a prioritised list of issues. Each issue comes with the evidence that triggered it and a suggested fix." },
      { type: 'h2', text: 'What you get' },
      { type: 'list', items: [
        '20 audit modules that run across every crawled page of a project, from Performance and SEO to DNS & email-auth and Brand consistency.',
        '8 standalone tools that check a single URL in seconds, with no project needed.',
        'Five severity levels (Critical, Major, Warning, Notice, Suggestion) so you always know what to fix first.',
        'A health score from 0 to 100 for each project, domain monitors, severity-based email alerts and shareable reports.',
        'Optional AI executive summaries and per-issue code patches using your own AI provider key.',
      ] },
      { type: 'h2', text: 'How audits work' },
      { type: 'p', text: "19 of the 20 modules use a fast static HTML and network parser, so most audits finish quickly and never need a real browser. The optional Live Browser module (off by default) runs headless Chromium (using Playwright) to catch JavaScript errors, measure Core Web Vitals and check mobile tap targets." },
      { type: 'h2', text: 'How your data is organised' },
      { type: 'p', text: "Everything lives inside a company workspace. Workspaces are isolated from each other, team members get role-based access, and agencies can belong to several companies and switch between them." },
      { type: 'links', items: [
        { label: 'Quickstart', to: '/docs/getting-started/quickstart', text: 'Run your first audit in a few minutes.' },
        { label: 'Audit modules', to: '/docs/concepts/modules', text: 'What each module family checks.' },
        { label: 'Plans and limits', to: '/docs/getting-started/plans-and-limits' },
      ] },
    ],
  },

  'getting-started/quickstart': {
    title: 'Quickstart',
    summary: 'Create a project, run an audit and read your first results.',
    blocks: [
      { type: 'p', text: "This quickstart takes you from a new account to a finished audit. You need a website URL you are allowed to test." },
      { type: 'h2', text: 'Run your first audit' },
      { type: 'steps', items: [
        { title: 'Sign in', text: 'Sign in with email and password, Google, GitHub, a magic link or SSO. You land on the Dashboard at /app.' },
        { title: 'Create a project', text: 'Open Projects (/app/projects) and select New project. Enter your site URL and a name.' },
        { title: 'Start an audit', text: 'Open Audits → New audit (/app/audits/new), pick the project and keep the default modules enabled.' },
        { title: 'Review issues', text: 'When the audit completes, open Issues (/app/issues) and start with anything marked Critical.' },
      ] },
      { type: 'h2', text: 'Try a tool first' },
      { type: 'p', text: "If you just want a quick look at a single page, run a standalone tool such as Quick Check. Tools do not need a project and are available on every plan." },
      { type: 'callout', tone: 'info', title: 'Audit quota', text: 'Each audit counts towards your monthly audit quota. Check usage at any time under Billing → Usage (/app/billing/usage).' },
      { type: 'links', items: [
        { label: 'Your first audit in detail', to: '/docs/getting-started/first-audit' },
        { label: 'Quick Check tool', to: '/docs/tools/quick-check' },
        { label: 'Severity levels', to: '/docs/concepts/severity-levels' },
      ] },
    ],
  },

  'getting-started/first-audit': {
    title: 'Your first audit',
    summary: 'Configure modules, run an audit and understand what comes back.',
    blocks: [
      { type: 'h2', text: 'Start the audit' },
      { type: 'steps', items: [
        { title: 'Open New audit', text: 'Go to /app/audits/new and choose the project you want to audit.' },
        { title: 'Choose modules', text: 'Most modules are enabled by default. Live Browser and GTmetrix are off by default; GTmetrix also needs a GTmetrix API key.' },
        { title: 'Run it', text: 'Start the audit. It crawls the pages of your site and runs every enabled module on them.' },
        { title: 'Open the results', text: 'Find the finished audit under Audits (/app/audits) to see its issues and crawled pages.' },
      ] },
      { type: 'h2', text: 'What the results contain' },
      { type: 'table', head: ['Result', 'What you see'], rows: [
        ['Issues', 'Title, severity, module, page, evidence, suggested fix and status (Open, In Progress, Resolved, Ignored).'],
        ['Crawled pages', 'URL, HTTP status, TTFB, LCP, page size and the number of issues found on the page.'],
      ] },
      { type: 'h2', text: 'Platform-specific modules' },
      { type: 'p', text: "The WordPress, Next.js and Hosted site builders modules only fire when that platform is detected, so it is normal to see no findings from them on other sites." },
      { type: 'callout', tone: 'info', text: 'Findings from the AI Visual Review module are always labelled AI-generated. Treat them as suggestions to verify.' },
      { type: 'links', items: [
        { label: 'Audits', to: '/docs/concepts/audits' },
        { label: 'Crawling', to: '/docs/concepts/crawling' },
        { label: 'Live Browser guide', to: '/docs/guides/live-browser' },
      ] },
    ],
  },

  'getting-started/projects': {
    title: 'Projects',
    summary: 'A project is one website you audit, monitor and report on.',
    blocks: [
      { type: 'p', text: "A project represents a single website. Audits, issues, monitors, reports and the health score all belong to a project." },
      { type: 'h2', text: 'Create a project' },
      { type: 'steps', items: [
        { title: 'Open Projects', text: 'Go to /app/projects and select New project (/app/projects/new).' },
        { title: 'Add your site', text: 'Enter the site URL and a recognisable name.' },
        { title: 'Run an audit', text: 'Start an audit to populate issues and the health score.' },
      ] },
      { type: 'h2', text: 'Project limits by plan' },
      { type: 'table', head: ['Plan', 'Projects'], rows: [
        ['Free', '1'],
        ['Pro', '20'],
        ['Enterprise', '100'],
      ] },
      { type: 'h2', text: 'Project history' },
      { type: 'p', text: "Audit history and resolved-issue trails are kept for the lifetime of the project, so you can see how the site has improved over time." },
      { type: 'links', items: [
        { label: 'Health score', to: '/docs/concepts/health-score' },
        { label: 'Monitors', to: '/docs/concepts/monitors' },
        { label: 'Plans and limits', to: '/docs/getting-started/plans-and-limits' },
      ] },
    ],
  },

  'getting-started/inviting-team': {
    title: 'Inviting your team',
    summary: 'Add teammates to your company workspace with role-based access.',
    blocks: [
      { type: 'p', text: "Your company workspace is shared by your team. Each member gets a role that controls what they can see and change." },
      { type: 'h2', text: 'Invite a teammate' },
      { type: 'steps', items: [
        { title: 'Open Team', text: 'Go to Team (/app/team) to see current members.' },
        { title: 'Send an invite', text: 'Select Invite (/app/team/invite), enter the teammate’s email address and choose a role.' },
        { title: 'Teammate accepts', text: 'They sign in with any supported method and join your workspace.' },
      ] },
      { type: 'callout', tone: 'pending', text: 'The full list of roles and their permissions will be published here.' },
      { type: 'h2', text: 'Agencies and multiple companies' },
      { type: 'p', text: "One person can belong to several company workspaces, which is how agencies manage client sites. Workspaces stay isolated: data in one company is never visible from another. Multi-company role-based access control (RBAC) is part of the Enterprise plan." },
      { type: 'links', items: [
        { label: 'Single sign-on', to: '/docs/account/sso' },
        { label: 'Account security', to: '/docs/account/security' },
        { label: 'Team settings', to: '/app/team' },
      ] },
    ],
  },

  'getting-started/plans-and-limits': {
    title: 'Plans and limits',
    summary: 'What each plan includes and how the monthly audit quota works.',
    blocks: [
      { type: 'h2', text: 'Plan comparison' },
      { type: 'table', head: ['', 'Free', 'Pro', 'Enterprise'], rows: [
        ['Price', '$0 forever', '$19 / month', '$200 / month'],
        ['Projects', '1', '20', '100'],
        ['Audits per month', '10', '1,000', 'Unlimited / custom'],
        ['Standalone tools', 'All 8', 'All 8', 'All 8'],
        ['Audit modules', 'Not included', 'All 20 + Live Browser', 'All 20 + Live Browser'],
        ['Alerts', 'Not included', 'Severity alerts + daily digest', 'Severity alerts + daily digest'],
        ['AI summaries & PDF/JSON/CSV exports', 'Not included', 'Yes', 'Yes'],
        ['Report share links', '7-day links', 'Configurable expiry', 'Configurable expiry'],
        ['REST API keys & HMAC webhooks', 'Not included', 'Not included', 'Yes'],
        ['Multi-company RBAC & priority SLA', 'Not included', 'Not included', 'Yes'],
      ] },
      { type: 'h2', text: 'Audit quota' },
      { type: 'p', text: "Audits count against a monthly quota. Track your usage under Billing → Usage (/app/billing/usage)." },
      { type: 'callout', tone: 'pending', text: 'Details of when the quota resets and what happens when you reach it will be published here.' },
      { type: 'h2', text: 'Payments' },
      { type: 'p', text: "Payments are handled by Stripe or Razorpay, and pricing is set automatically for your country. You can cancel at any time." },
      { type: 'links', items: [
        { label: 'Pricing', to: '/pricing' },
        { label: 'Billing', to: '/docs/account/billing' },
        { label: 'Usage', to: '/app/billing/usage' },
      ] },
    ],
  },

  // ---------------------------------------------------------------------------
  // Concepts
  // ---------------------------------------------------------------------------
  'concepts/audits': {
    title: 'Audits',
    summary: 'An audit crawls a project’s site and runs every enabled module.',
    blocks: [
      { type: 'p', text: "An audit is a single run against a project. It crawls the pages of the project’s site and runs each enabled module on them, producing a list of issues and a list of crawled pages." },
      { type: 'h2', text: 'Ways to start an audit' },
      { type: 'list', items: [
        'Manually from New audit (/app/audits/new).',
        'On a schedule from Scheduled audits (/app/audits/scheduled).',
        'From your CI/CD pipeline via the REST API (Enterprise).',
      ] },
      { type: 'h2', text: 'Issues' },
      { type: 'p', text: "Every issue records a title, severity, module, page, evidence, a suggested fix and a status. Move issues through Open, In Progress, Resolved or Ignored as your team works on them." },
      { type: 'h2', text: 'Crawled pages' },
      { type: 'p', text: "For each crawled page you see the URL, HTTP status, TTFB, LCP, page size and how many issues were found there. This helps you spot the slowest or most problematic pages." },
      { type: 'callout', tone: 'info', text: 'Rule-based diagnostics are always produced and give the same result every time. AI summaries and patches are optional extras on top.' },
      { type: 'links', items: [
        { label: 'Modules', to: '/docs/concepts/modules' },
        { label: 'Crawling', to: '/docs/concepts/crawling' },
        { label: 'Scheduled audits', to: '/docs/guides/scheduled-audits' },
      ] },
    ],
  },

  'concepts/modules': {
    title: 'Audit modules',
    summary: 'The 20 modules that make up an audit, grouped by category.',
    blocks: [
      { type: 'p', text: "A module is a family of related checks. You choose which modules run for each audit. 19 modules use a fast static HTML and network parser; Live Browser runs headless Chromium (using Playwright)." },
      { type: 'h2', text: 'Core & UX' },
      { type: 'list', items: ['Performance', 'SEO', 'Accessibility', 'Grammar', 'Content', 'Functional & UX', 'Visual & design', 'Brand consistency'] },
      { type: 'h2', text: 'Technical & Security' },
      { type: 'list', items: ['Custom search', 'Technical hygiene', 'Security', 'Live browser (off by default)', 'DNS & email-auth'] },
      { type: 'h2', text: 'Integrations & AI' },
      { type: 'list', items: ['Tracking', 'GTmetrix (off by default, needs a GTmetrix API key)', 'PageSpeed Insights', 'WordPress (only when detected)', 'Next.js (only when detected)', 'Hosted site builders (Shopify, Wix, Squarespace, Webflow only)', 'AI Visual Review (findings labelled AI-generated)'] },
      { type: 'callout', tone: 'info', text: 'Every module has its own reference page listing exactly what it checks.' },
      { type: 'links', items: [
        { label: 'Performance module', to: '/docs/modules/performance' },
        { label: 'Security module', to: '/docs/modules/security' },
        { label: 'Live browser module', to: '/docs/modules/browser' },
        { label: 'Severity levels', to: '/docs/concepts/severity-levels' },
      ] },
    ],
  },

  'concepts/severity-levels': {
    title: 'Severity levels',
    summary: 'How Website Tester ranks issues from Critical to Suggestion.',
    blocks: [
      { type: 'p', text: "Every issue is assigned one of five severity levels so you can prioritise work consistently across modules." },
      { type: 'h2', text: 'The five levels' },
      { type: 'table', head: ['Severity', 'Meaning', 'When to fix'], rows: [
        ['Critical', 'Breaks user flow, availability or SEO ranking.', 'Today'],
        ['Major', 'Significant impact.', 'This sprint'],
        ['Warning', 'Should be fixed, but is not blocking.', 'Soon'],
        ['Notice', 'A best-practice reminder.', 'When convenient'],
        ['Suggestion', 'Optional polish.', 'Optional'],
      ] },
      { type: 'h2', text: 'Using severity in your workflow' },
      { type: 'list', items: [
        'Filter Issues (/app/issues) by severity to build a fix list.',
        'Set alert rules to email you immediately for the severities you care about; everything else goes into the digest.',
        'Mark issues Ignored if they do not apply to your site, so they stop distracting the team.',
      ] },
      { type: 'links', items: [
        { label: 'Alerts', to: '/docs/concepts/alerts' },
        { label: 'Health score', to: '/docs/concepts/health-score' },
        { label: 'False positives', to: '/docs/troubleshooting/false-positives' },
      ] },
    ],
  },

  'concepts/health-score': {
    title: 'Health score',
    summary: 'A single number from 0 to 100 that summarises a project’s state.',
    blocks: [
      { type: 'p', text: "Each project has a health score from 0 to 100. Higher is better. It gives you a quick way to compare projects and to see whether a site is improving over time." },
      { type: 'h2', text: 'What moves the score' },
      { type: 'p', text: "The score reflects the issues found by your latest audits. To raise it, fix issues (especially Critical and Major ones) and re-run an audit." },
      { type: 'callout', tone: 'pending', text: 'The exact health score formula and severity weightings have not been published yet.' },
      { type: 'h2', text: 'Tips' },
      { type: 'list', items: [
        'Compare scores between audits run with the same modules; enabling extra modules can reveal new issues.',
        'Use scheduled audits so the score stays current.',
        'Share a report with stakeholders rather than quoting the score on its own.',
      ] },
      { type: 'links', items: [
        { label: 'Severity levels', to: '/docs/concepts/severity-levels' },
        { label: 'Scheduled audits', to: '/docs/guides/scheduled-audits' },
        { label: 'Reports', to: '/docs/concepts/reports' },
      ] },
    ],
  },

  'concepts/crawling': {
    title: 'Crawling',
    summary: 'How an audit discovers and fetches the pages of your site.',
    blocks: [
      { type: 'p', text: "When an audit starts, it crawls the pages of the project’s site and records each one as a crawled page with its URL, HTTP status, TTFB, LCP, size and issue count. Enabled modules then run against those pages." },
      { type: 'h2', text: 'Static parsing vs. a real browser' },
      { type: 'p', text: "By default pages are analysed with a fast static HTML and network parser. Content that only appears after JavaScript runs is analysed only when you enable the Live Browser module, which uses headless Chromium (using Playwright)." },
      { type: 'callout', tone: 'pending', text: 'Crawl depth, page limits per audit and how pages are discovered will be documented here.' },
      { type: 'h2', text: 'Make your site crawlable' },
      { type: 'list', items: [
        'Make sure the site is publicly reachable and not behind a login or password wall.',
        'Allow the crawler through any firewall, WAF or bot-protection service.',
        'Keep your sitemap and internal links up to date.',
      ] },
      { type: 'links', items: [
        { label: 'Blocked crawler', to: '/docs/troubleshooting/blocked-crawler' },
        { label: 'Missing pages', to: '/docs/troubleshooting/missing-pages' },
        { label: 'Sitemap & Robots tool', to: '/docs/tools/sitemap-robots' },
      ] },
    ],
  },

  'concepts/monitors': {
    title: 'Domain monitors',
    summary: 'Continuous monitoring of your sites between audits.',
    blocks: [
      { type: 'p', text: "Domain monitors watch your sites continuously, so you hear about problems between audits instead of at the next scheduled run." },
      { type: 'h2', text: 'Set up a monitor' },
      { type: 'steps', items: [
        { title: 'Open Monitors', text: 'Go to Monitors (/app/monitors).' },
        { title: 'Add a domain', text: 'Choose the project or domain you want to watch.' },
        { title: 'Connect alerts', text: 'Configure alert rules and channels so you are notified when something changes.' },
      ] },
      { type: 'h2', text: 'Data retention' },
      { type: 'p', text: "Uptime pings are deleted after 90 days. Audit history and resolved-issue trails are kept for the lifetime of the project." },
      { type: 'callout', tone: 'pending', text: 'Check frequency and the full list of monitored signals will be published here.' },
      { type: 'links', items: [
        { label: 'Alerts', to: '/docs/concepts/alerts' },
        { label: 'Data retention', to: '/docs/account/data-retention' },
        { label: 'Monitors', to: '/app/monitors' },
      ] },
    ],
  },

  'concepts/alerts': {
    title: 'Alerts',
    summary: 'Email alerts on the severities you choose, with a digest for the rest.',
    blocks: [
      { type: 'p', text: "Alerts tell you when audits or monitors find something that needs attention. You choose which severities trigger an immediate email; everything else is collected into a digest." },
      { type: 'h2', text: 'Where to configure alerts' },
      { type: 'table', head: ['Page', 'Use it to'], rows: [
        ['Rules (/app/alerts/rules)', 'Choose which severities send an immediate alert.'],
        ['Channels (/app/alerts/channels)', 'Manage where alerts are delivered.'],
        ['Digest (/app/alerts/digest)', 'Configure the digest of lower-severity findings.'],
      ] },
      { type: 'h2', text: 'A sensible starting point' },
      { type: 'list', items: [
        'Send Critical and Major issues immediately.',
        'Leave Warning, Notice and Suggestion for the digest.',
        'Review the digest weekly in a team triage session.',
      ] },
      { type: 'callout', tone: 'info', text: 'Severity alerts and the daily digest are included in the Pro and Enterprise plans.' },
      { type: 'callout', tone: 'pending', text: 'Supported channels beyond email will be listed here.' },
      { type: 'links', items: [
        { label: 'Severity levels', to: '/docs/concepts/severity-levels' },
        { label: 'Email delivery issues', to: '/docs/troubleshooting/email-delivery' },
        { label: 'Webhooks', to: '/docs/api/webhooks' },
      ] },
    ],
  },

  'concepts/reports': {
    title: 'Reports',
    summary: 'Export and share audit results with your team and clients.',
    blocks: [
      { type: 'p', text: "A report packages a project’s audit results for people outside the app. Find them under Reports (/app/reports)." },
      { type: 'h2', text: 'Formats' },
      { type: 'table', head: ['Format', 'Best for'], rows: [
        ['PDF', 'Clients, managers and stakeholders.'],
        ['JSON', 'Feeding results into your own tooling.'],
        ['CSV', 'Spreadsheets and issue trackers.'],
      ] },
      { type: 'h2', text: 'Share links' },
      { type: 'p', text: "Create a signed public share link with a configurable expiry. Viewers do not need to log in. On the Free plan, share links last 7 days." },
      { type: 'h2', text: 'AI executive summary' },
      { type: 'p', text: "Optionally add an AI-generated executive summary using your own AI provider key. The rule-based diagnostics are always included, with or without it." },
      { type: 'links', items: [
        { label: 'Sharing reports', to: '/docs/guides/sharing-reports' },
        { label: 'Exporting data', to: '/docs/guides/exporting-data' },
        { label: 'AI summaries', to: '/docs/guides/ai-summaries' },
      ] },
    ],
  },

  // ---------------------------------------------------------------------------
  // Guides
  // ---------------------------------------------------------------------------
  'guides/ci-cd': {
    title: 'Run audits from CI/CD',
    summary: 'Trigger an audit on every deploy using the REST API.',
    blocks: [
      { type: 'p', text: "Trigger an audit from your deployment pipeline so regressions are caught as soon as new code ships. This uses the REST API, which is available on the Enterprise plan." },
      { type: 'h2', text: 'Set up' },
      { type: 'steps', items: [
        { title: 'Create an API key', text: 'Open Settings → API keys (/app/settings/api-keys) and create a key scoped for triggering audits.' },
        { title: 'Store it as a secret', text: 'Add the key to your CI provider’s secret store. Never commit it to your repository.' },
        { title: 'Call the API after deploy', text: 'Add a step that runs after a successful deploy and sends the request below.' },
        { title: 'Get notified', text: 'Configure a webhook under Settings → Webhooks to hear about new regressions.' },
      ] },
      { type: 'h2', text: 'Example request' },
      { type: 'code', lang: 'bash', code: AUDIT_CURL },
      { type: 'callout', tone: 'pending', text: 'The response format, and whether a pipeline can wait for results or fail a build on them, will be documented with the API reference.' },
      { type: 'links', items: [
        { label: 'Audits API', to: '/docs/api/audits' },
        { label: 'API keys', to: '/docs/api/api-keys' },
        { label: 'Webhooks', to: '/docs/api/webhooks' },
      ] },
    ],
  },

  'guides/scheduled-audits': {
    title: 'Scheduled audits',
    summary: 'Run audits automatically so your health score stays current.',
    blocks: [
      { type: 'p', text: "Scheduled audits re-run a project’s audit automatically, so new issues are found without anyone remembering to click Run." },
      { type: 'h2', text: 'Create a schedule' },
      { type: 'steps', items: [
        { title: 'Open Scheduled audits', text: 'Go to /app/audits/scheduled.' },
        { title: 'Pick a project', text: 'Choose the project and the modules to run.' },
        { title: 'Set the cadence', text: 'Choose how often the audit should run and save the schedule.' },
      ] },
      { type: 'callout', tone: 'info', title: 'Watch your quota', text: 'Every scheduled run counts towards your monthly audit quota. Check Billing → Usage before adding frequent schedules.' },
      { type: 'callout', tone: 'pending', text: 'Available schedule frequencies will be listed here.' },
      { type: 'h2', text: 'Pair with alerts' },
      { type: 'p', text: "Combine schedules with alert rules so new Critical or Major issues reach you by email as soon as a scheduled audit finds them." },
      { type: 'links', items: [
        { label: 'Alerts', to: '/docs/concepts/alerts' },
        { label: 'Plans and limits', to: '/docs/getting-started/plans-and-limits' },
        { label: 'CI/CD audits', to: '/docs/guides/ci-cd' },
      ] },
    ],
  },

  'guides/sharing-reports': {
    title: 'Sharing reports',
    summary: 'Send audit results to people without a Website Tester account.',
    blocks: [
      { type: 'h2', text: 'Create a share link' },
      { type: 'steps', items: [
        { title: 'Open Reports', text: 'Go to Reports (/app/reports) and select the report you want to share.' },
        { title: 'Create a link', text: 'Create a share link and choose when it should expire.' },
        { title: 'Send it', text: 'Copy the link and send it. Viewers can open it without logging in.' },
      ] },
      { type: 'h2', text: 'How share links work' },
      { type: 'list', items: [
        'Links are signed, so they cannot be guessed or modified.',
        'Each link has a configurable expiry; on the Free plan links last 7 days.',
        'Anyone with the link can view the report until it expires, so share it only with intended recipients.',
      ] },
      { type: 'callout', tone: 'pending', text: 'Whether a link can be revoked before it expires will be documented here.' },
      { type: 'links', items: [
        { label: 'Reports', to: '/docs/concepts/reports' },
        { label: 'Exporting data', to: '/docs/guides/exporting-data' },
        { label: 'AI summaries', to: '/docs/guides/ai-summaries' },
      ] },
    ],
  },

  'guides/exporting-data': {
    title: 'Exporting data',
    summary: 'Export audit results as PDF, JSON or CSV.',
    blocks: [
      { type: 'p', text: "Exports let you take audit results out of Website Tester, for example for a client report, an issue tracker or your own analysis. PDF, JSON and CSV exports are included in the Pro and Enterprise plans." },
      { type: 'h2', text: 'Export formats' },
      { type: 'table', head: ['Format', 'Contains', 'Use it for'], rows: [
        ['PDF', 'A formatted report', 'Sending to clients and stakeholders'],
        ['JSON', 'Structured results', 'Scripts, dashboards and integrations'],
        ['CSV', 'Tabular results', 'Spreadsheets and bulk imports'],
      ] },
      { type: 'h2', text: 'Export a report' },
      { type: 'steps', items: [
        { title: 'Open Reports', text: 'Go to /app/reports and choose a project’s report.' },
        { title: 'Choose a format', text: 'Select PDF, JSON or CSV and download the file.' },
      ] },
      { type: 'h2', text: 'Workspace data export' },
      { type: 'p', text: "To export your workspace’s data more broadly, use Settings → Data export (/app/settings/data-export)." },
      { type: 'callout', tone: 'pending', text: 'The JSON and CSV field schemas will be published here.' },
      { type: 'links', items: [
        { label: 'Reports', to: '/docs/concepts/reports' },
        { label: 'Privacy', to: '/docs/account/privacy' },
        { label: 'REST API overview', to: '/docs/api/overview' },
      ] },
    ],
  },

  'guides/ai-summaries': {
    title: 'AI summaries and code patches',
    summary: 'Add AI executive summaries and per-issue code patches to your audits.',
    blocks: [
      { type: 'p', text: "AI features are optional. When enabled, Website Tester can write an executive summary of an audit and suggest a code patch for individual issues. Rule-based diagnostics are always produced without AI." },
      { type: 'h2', text: 'What AI adds' },
      { type: 'list', items: [
        'Executive summary: a plain-language overview of an audit for non-technical readers.',
        'Per-issue code patches: a suggested change that addresses a specific finding.',
      ] },
      { type: 'h2', text: 'Turn it on' },
      { type: 'steps', items: [
        { title: 'Add a provider key', text: 'Open Settings → AI providers (/app/settings/ai-providers) and add a key for your chosen provider.' },
        { title: 'Generate', text: 'Open an audit or report and request a summary, or open an issue to request a patch.' },
      ] },
      { type: 'callout', tone: 'warning', title: 'Review before applying', text: 'AI output can be wrong. Always review suggested patches before applying them to your site.' },
      { type: 'links', items: [
        { label: 'Bring your own AI key', to: '/docs/guides/bring-your-own-ai-key' },
        { label: 'Reports', to: '/docs/concepts/reports' },
        { label: 'AI Visual Review module', to: '/docs/modules/visualReview' },
      ] },
    ],
  },

  'guides/bring-your-own-ai-key': {
    title: 'Bring your own AI key',
    summary: 'Connect your own AI provider account for summaries and patches.',
    blocks: [
      { type: 'p', text: "AI summaries and code patches run on your own AI provider account. You add the key once and Website Tester uses it whenever you request AI output." },
      { type: 'h2', text: 'Supported providers' },
      { type: 'list', items: ['OpenAI', 'Anthropic', 'Google Gemini', 'xAI Grok', 'Mistral', 'DeepSeek', 'Groq', 'OpenRouter'] },
      { type: 'h2', text: 'Add a key' },
      { type: 'steps', items: [
        { title: 'Create a key at your provider', text: 'In your provider’s console, create an API key for Website Tester.' },
        { title: 'Add it to Website Tester', text: 'Open Settings → AI providers (/app/settings/ai-providers), choose the provider and paste the key.' },
        { title: 'Use it', text: 'Request an executive summary or code patch; usage is billed by your provider.' },
      ] },
      { type: 'callout', tone: 'info', text: 'Without a key, everything else still works: rule-based diagnostics never depend on AI.' },
      { type: 'callout', tone: 'pending', text: 'Model selection per provider will be documented here.' },
      { type: 'links', items: [
        { label: 'AI summaries', to: '/docs/guides/ai-summaries' },
        { label: 'Security', to: '/docs/account/security' },
        { label: 'AI providers settings', to: '/app/settings/ai-providers' },
      ] },
    ],
  },

  'guides/custom-search-rules': {
    title: 'Custom search rules',
    summary: 'Verify contact details, socials, footer year and your own regex patterns on every page.',
    blocks: [
      { type: 'p', text: "The Custom search module checks that the details you expect actually appear on your site, and lets you add your own patterns." },
      { type: 'h2', text: 'Built-in checks' },
      { type: 'list', items: [
        'Your real contact email is present.',
        'Your phone number is present.',
        'Your postal address is present.',
        'Links to your social profiles are present.',
        'The footer copyright year is current.',
      ] },
      { type: 'h2', text: 'Custom regex rules' },
      { type: 'p', text: "Add regular expressions to look for anything else, for example a discontinued product name you want to make sure is gone, or a required disclaimer. A pattern like the one below matches an old phone number in several formats." },
      { type: 'code', lang: 'regex', code: '\\(?0?20\\)?[\\s-]?7946[\\s-]?0000' },
      { type: 'callout', tone: 'pending', text: 'Where rules are configured, which regex syntax is supported and whether a rule can require or forbid a match will be documented here.' },
      { type: 'links', items: [
        { label: 'Custom search module', to: '/docs/modules/customSearch' },
        { label: 'Brand rules', to: '/docs/guides/brand-rules' },
        { label: 'False positives', to: '/docs/troubleshooting/false-positives' },
      ] },
    ],
  },

  'guides/brand-rules': {
    title: 'Brand rules',
    summary: 'Check your brand colours and font on every audited page.',
    blocks: [
      { type: 'p', text: "The Brand consistency module checks that your primary colour, secondary colour and brand font appear on every audited page, so off-brand landing pages and stale templates get caught." },
      { type: 'h2', text: 'What you provide' },
      { type: 'table', head: ['Setting', 'Example'], rows: [
        ['Primary colour (hex)', '#4F46E5'],
        ['Secondary colour (hex)', '#0EA5E9'],
        ['Brand font', 'Inter'],
      ] },
      { type: 'h2', text: 'Tips' },
      { type: 'list', items: [
        'Use the exact hex values from your design system.',
        'Use the font family name as it appears in your CSS.',
        'Pair with the Content module, which checks brand-name casing and date formats.',
      ] },
      { type: 'callout', tone: 'pending', text: 'Where brand settings are configured in the app will be documented here.' },
      { type: 'links', items: [
        { label: 'Brand consistency module', to: '/docs/modules/brand' },
        { label: 'Content module', to: '/docs/modules/content' },
        { label: 'Custom search rules', to: '/docs/guides/custom-search-rules' },
      ] },
    ],
  },

  'guides/live-browser': {
    title: 'Using the Live Browser',
    summary: 'Run a real headless browser for JS errors, Core Web Vitals and tap targets.',
    blocks: [
      { type: 'p', text: "Most modules analyse static HTML and network responses, which is fast. The Live Browser module instead loads pages in headless Chromium (using Playwright), so it can see what a real visitor’s browser sees." },
      { type: 'h2', text: 'What it checks' },
      { type: 'list', items: [
        'JavaScript console errors.',
        'Core Web Vitals measured in a real browser.',
        'Mobile tap-target sizes.',
      ] },
      { type: 'h2', text: 'Enable it' },
      { type: 'steps', items: [
        { title: 'Start a new audit', text: 'Go to New audit (/app/audits/new).' },
        { title: 'Turn on Live browser', text: 'It is off by default. Enable it in the module list.' },
        { title: 'Run the audit', text: 'Expect browser-based audits to take longer than static ones.' },
      ] },
      { type: 'callout', tone: 'info', text: 'Live Browser is included in the Pro and Enterprise plans.' },
      { type: 'h2', text: 'When to use it' },
      { type: 'p', text: "Enable it for JavaScript-heavy sites and single-page apps, or when you need Web Vitals close to what real visitors experience. For lab-based Lighthouse scores, PageSpeed Insights and GTmetrix are alternatives." },
      { type: 'links', items: [
        { label: 'Live browser module', to: '/docs/modules/browser' },
        { label: 'PageSpeed Insights module', to: '/docs/modules/pagespeed' },
        { label: 'Timeouts', to: '/docs/troubleshooting/timeouts' },
      ] },
    ],
  },

  'guides/email-auth-setup': {
    title: 'Set up SPF, DKIM and DMARC',
    summary: 'Fix DNS & email-auth findings so your domain’s email is trusted.',
    blocks: [
      { type: 'p', text: "The DNS & email-auth module checks your A, MX and NS records plus SPF, DMARC and DKIM. Missing or weak email authentication makes spoofing easier and makes it harder for your email to reach inboxes." },
      { type: 'h2', text: 'The three records' },
      { type: 'table', head: ['Record', 'Purpose'], rows: [
        ['SPF', 'Lists the servers allowed to send email for your domain.'],
        ['DKIM', 'Signs outgoing mail so receivers can verify it was not altered.'],
        ['DMARC', 'Tells receivers what to do when SPF or DKIM fail, and where to send reports.'],
      ] },
      { type: 'h2', text: 'Example DMARC record' },
      { type: 'p', text: "Publish this as a TXT record on _dmarc.yourdomain.com, replacing the report address with your own:" },
      { type: 'code', lang: 'txt', code: 'v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com; pct=100; adkim=s; aspf=s' },
      { type: 'callout', tone: 'warning', text: 'Before enforcing a quarantine policy, make sure every service that sends mail for your domain passes SPF or DKIM, or legitimate mail may be quarantined.' },
      { type: 'h2', text: 'Verify' },
      { type: 'p', text: "After your DNS changes take effect, check them with the DNS Records tool, then re-run an audit to clear the findings." },
      { type: 'links', items: [
        { label: 'DNS & email-auth module', to: '/docs/modules/dns' },
        { label: 'DNS Records tool', to: '/docs/tools/dns-records' },
        { label: 'Email delivery', to: '/docs/troubleshooting/email-delivery' },
      ] },
    ],
  },

  // ---------------------------------------------------------------------------
  // API
  // ---------------------------------------------------------------------------
  'api/overview': {
    title: 'REST API overview',
    summary: 'Automate audits and read results with the Website Tester REST API.',
    blocks: [
      { type: 'p', text: "The REST API lets you trigger audits from CI/CD on every deploy and query projects and issues from your own tools. REST API keys and HMAC webhooks are part of the Enterprise plan." },
      { type: 'h2', text: 'What you can do' },
      { type: 'list', items: [
        'Trigger an audit for a project (POST /api/v1/audits).',
        'Query projects and issues via REST.',
        'Receive HMAC-SHA256 signed webhooks when new regressions are detected.',
      ] },
      { type: 'h2', text: 'Basics' },
      { type: 'table', head: ['Item', 'Value'], rows: [
        ['Base URL', 'https://<your-api-host>'],
        ['Version prefix', '/api/v1'],
        ['Authentication', 'Authorization: Bearer <api-key>'],
        ['Request body', 'JSON'],
      ] },
      { type: 'callout', tone: 'pending', text: 'The full endpoint reference, including endpoints for projects and issues and all response formats, will be published separately.' },
      { type: 'links', items: [
        { label: 'Authentication', to: '/docs/api/authentication' },
        { label: 'Audits endpoint', to: '/docs/api/audits' },
        { label: 'Webhooks', to: '/docs/api/webhooks' },
        { label: 'Rate limits', to: '/docs/api/rate-limits' },
      ] },
    ],
  },

  'api/authentication': {
    title: 'API authentication',
    summary: 'Authenticate API requests with a bearer API key.',
    blocks: [
      { type: 'p', text: "Every API request is authenticated with a company API key sent in the Authorization header as a bearer token." },
      { type: 'h2', text: 'Send your key' },
      { type: 'code', lang: 'http', code: 'Authorization: Bearer <api-key>' },
      { type: 'h2', text: 'Example' },
      { type: 'code', lang: 'bash', code: AUDIT_CURL },
      { type: 'h2', text: 'Keep keys safe' },
      { type: 'list', items: [
        'Only send keys over HTTPS.',
        'Store keys in a secret manager or CI secret store, never in source control.',
        'Give each integration its own key with the narrowest scope it needs.',
        'Rotate keys when people leave or a key may have been exposed.',
      ] },
      { type: 'callout', tone: 'pending', text: 'The response returned for missing or invalid keys will be documented with the API reference.' },
      { type: 'links', items: [
        { label: 'API keys', to: '/docs/api/api-keys' },
        { label: 'Errors', to: '/docs/api/errors' },
        { label: 'API overview', to: '/docs/api/overview' },
      ] },
    ],
  },

  'api/api-keys': {
    title: 'API keys',
    summary: 'Create, scope and revoke company API keys.',
    blocks: [
      { type: 'p', text: "API keys belong to your company workspace and are scoped, so each key can only do what you allow. They are available on the Enterprise plan." },
      { type: 'h2', text: 'Create a key' },
      { type: 'steps', items: [
        { title: 'Open API keys', text: 'Go to Settings → API keys (/app/settings/api-keys).' },
        { title: 'Create and scope it', text: 'Create a new key, give it a descriptive name and choose its scopes.' },
        { title: 'Copy it', text: 'Copy the key and store it in your secret manager right away.' },
      ] },
      { type: 'h2', text: 'Best practices' },
      { type: 'list', items: [
        'Use one key per integration (for example one per CI pipeline).',
        'Grant only the scopes the integration needs.',
        'Revoke keys that are no longer used.',
      ] },
      { type: 'callout', tone: 'pending', text: 'The list of available scopes and whether a key can be viewed again after creation will be documented here.' },
      { type: 'links', items: [
        { label: 'Authentication', to: '/docs/api/authentication' },
        { label: 'CI/CD audits', to: '/docs/guides/ci-cd' },
        { label: 'API keys settings', to: '/app/settings/api-keys' },
      ] },
    ],
  },

  'api/audits': {
    title: 'Audits API',
    summary: 'Trigger an audit for a project with POST /api/v1/audits.',
    blocks: [
      { type: 'h2', text: 'Trigger an audit' },
      { type: 'p', text: "Send a POST request to /api/v1/audits with the project ID and the modules you want to run." },
      { type: 'code', lang: 'bash', code: AUDIT_CURL },
      { type: 'h2', text: 'Request body' },
      { type: 'table', head: ['Field', 'Type', 'Description'], rows: [
        ['projectId', 'string', 'The ID of the project to audit, for example proj-ullaa.'],
        ['modules', 'string[]', 'Module slugs to run, for example performance, seo, security, dns.'],
      ] },
      { type: 'p', text: "Module slugs match the module reference pages, for example performance, seo, accessibility, security, dns, customSearch, brand and browser." },
      { type: 'callout', tone: 'pending', text: 'The response body, status codes, and whether modules is optional will be documented with the API reference.' },
      { type: 'links', items: [
        { label: 'CI/CD audits', to: '/docs/guides/ci-cd' },
        { label: 'Modules', to: '/docs/concepts/modules' },
        { label: 'Errors', to: '/docs/api/errors' },
      ] },
    ],
  },

  'api/webhooks': {
    title: 'Webhooks',
    summary: 'Receive signed notifications when new regressions are detected.',
    blocks: [
      { type: 'p', text: "Webhooks send an HTTP request to your endpoint when Website Tester detects new regressions, so you can post to chat, open tickets or block a release. Webhooks are part of the Enterprise plan." },
      { type: 'h2', text: 'Configure a webhook' },
      { type: 'steps', items: [
        { title: 'Open Webhooks', text: 'Go to Settings → Webhooks (/app/settings/webhooks).' },
        { title: 'Add your endpoint', text: 'Enter the HTTPS URL that should receive events and save.' },
        { title: 'Verify signatures', text: 'Use the signing secret to verify each delivery before trusting it.' },
      ] },
      { type: 'h2', text: 'Signatures' },
      { type: 'p', text: "Every delivery is HMAC-SHA256 signed. Compute the HMAC of the request with your signing secret and compare it with the signature sent by Website Tester using a constant-time comparison. Reject requests that do not match." },
      { type: 'callout', tone: 'pending', text: 'The payload schema, signature header and retry behaviour will be published with the API reference.' },
      { type: 'links', items: [
        { label: 'API overview', to: '/docs/api/overview' },
        { label: 'Alerts', to: '/docs/concepts/alerts' },
        { label: 'Webhooks settings', to: '/app/settings/webhooks' },
      ] },
    ],
  },

  'api/rate-limits': {
    title: 'Rate limits',
    summary: 'How API usage is limited and how to stay within limits.',
    blocks: [
      { type: 'p', text: "API usage is subject to rate limits to keep the service reliable for everyone. Audits triggered through the API also count towards your plan’s audit quota." },
      { type: 'callout', tone: 'pending', text: 'The exact rate limits and how they are signalled will be published with the API reference.' },
      { type: 'h2', text: 'Design for limits' },
      { type: 'list', items: [
        'Trigger audits once per deploy rather than on every commit.',
        'Retry failed requests with exponential backoff and jitter (wait longer after each failure, plus a small random delay).',
        'Use webhooks instead of polling for results.',
      ] },
      { type: 'h2', text: 'Audit quota' },
      { type: 'p', text: "Enterprise plans include unlimited or custom audit volumes. Check your current usage under Billing → Usage (/app/billing/usage)." },
      { type: 'links', items: [
        { label: 'Errors', to: '/docs/api/errors' },
        { label: 'Webhooks', to: '/docs/api/webhooks' },
        { label: 'Plans and limits', to: '/docs/getting-started/plans-and-limits' },
      ] },
    ],
  },

  'api/errors': {
    title: 'API errors',
    summary: 'Handling failed API requests.',
    blocks: [
      { type: 'p', text: "Treat any unsuccessful response as a failure and log the response body so you can diagnose it. Most failures fall into a few groups." },
      { type: 'h2', text: 'Common causes' },
      { type: 'list', items: [
        'Missing or invalid API key in the Authorization header.',
        'A key without the scope required for the request.',
        'An unknown projectId, or a project in a different company workspace.',
        'Invalid JSON or unknown module slugs in the request body.',
        'Exceeding a rate limit or your plan’s audit quota.',
      ] },
      { type: 'callout', tone: 'pending', text: 'The error response format, status codes and error codes will be published with the API reference.' },
      { type: 'h2', text: 'Retrying' },
      { type: 'p', text: "Retry temporary failures with exponential backoff (waiting longer after each attempt). Do not retry authentication or validation failures without fixing the request first." },
      { type: 'links', items: [
        { label: 'Authentication', to: '/docs/api/authentication' },
        { label: 'Rate limits', to: '/docs/api/rate-limits' },
        { label: 'Contact support', to: '/contact' },
      ] },
    ],
  },

  // ---------------------------------------------------------------------------
  // Account
  // ---------------------------------------------------------------------------
  'account/billing': {
    title: 'Billing',
    summary: 'Manage your plan, payments and usage.',
    blocks: [
      { type: 'p', text: "Manage your subscription under Billing (/app/billing) and track audit usage under Billing → Usage (/app/billing/usage)." },
      { type: 'h2', text: 'Plans' },
      { type: 'table', head: ['Plan', 'Price'], rows: [
        ['Free', '$0 forever'],
        ['Pro', '$19 / month'],
        ['Enterprise', '$200 / month'],
      ] },
      { type: 'h2', text: 'Payments' },
      { type: 'list', items: [
        'Payments are processed by Stripe or Razorpay.',
        'Pricing is set automatically for your country.',
        'You can cancel at any time.',
      ] },
      { type: 'callout', tone: 'pending', text: 'Details on proration, invoices and what happens to data above Free plan limits after downgrading will be published here.' },
      { type: 'links', items: [
        { label: 'Plans and limits', to: '/docs/getting-started/plans-and-limits' },
        { label: 'Pricing', to: '/pricing' },
        { label: 'Billing', to: '/app/billing' },
      ] },
    ],
  },

  'account/security': {
    title: 'Account security',
    summary: 'Sign-in methods, workspace isolation and security settings.',
    blocks: [
      { type: 'h2', text: 'Sign-in methods' },
      { type: 'list', items: ['Email and password', 'Google', 'GitHub', 'Magic link', 'Single sign-on (SSO)'] },
      { type: 'h2', text: 'How your data is protected' },
      { type: 'list', items: [
        'Company workspaces are isolated from each other.',
        'Team members get role-based access.',
        'Only first-party cookies are used: a single session cookie.',
        'API keys are scoped, and webhooks are HMAC-SHA256 signed.',
      ] },
      { type: 'h2', text: 'Security settings' },
      { type: 'p', text: "Manage your security options, including two-factor authentication, under Settings → Security (/app/settings/security)." },
      { type: 'links', items: [
        { label: 'Two-factor authentication', to: '/docs/account/two-factor' },
        { label: 'Single sign-on', to: '/docs/account/sso' },
        { label: 'Security overview', to: '/security' },
      ] },
    ],
  },

  'account/sso': {
    title: 'Single sign-on (SSO)',
    summary: 'Let your team sign in through your identity provider.',
    blocks: [
      { type: 'p', text: "Single sign-on lets your team sign in to Website Tester with your company identity provider, so access is managed in one place." },
      { type: 'h2', text: 'Where to configure SSO' },
      { type: 'p', text: "Open Settings → SSO (/app/settings/sso) in your company workspace." },
      { type: 'callout', tone: 'pending', text: 'Supported protocols, identity providers, setup steps and plan availability will be documented here.' },
      { type: 'h2', text: 'Before you start' },
      { type: 'list', items: [
        'Make sure you have admin access to both Website Tester and your identity provider.',
        'Keep at least one other sign-in method working while you test SSO.',
        'Tell your team before switching their sign-in method.',
      ] },
      { type: 'links', items: [
        { label: 'Account security', to: '/docs/account/security' },
        { label: 'Inviting your team', to: '/docs/getting-started/inviting-team' },
        { label: 'Contact sales', to: '/contact' },
      ] },
    ],
  },

  'account/two-factor': {
    title: 'Two-factor authentication',
    summary: 'Add a second step to signing in.',
    blocks: [
      { type: 'p', text: "Two-factor authentication (2FA) asks for a second step when you sign in, so your account stays protected even if someone gets your password." },
      { type: 'h2', text: 'Where to find it' },
      { type: 'p', text: "Open Settings → Security (/app/settings/security) to manage two-factor authentication." },
      { type: 'callout', tone: 'pending', text: 'Supported 2FA methods, recovery options and admin enforcement will be documented here.' },
      { type: 'h2', text: 'Good practice' },
      { type: 'list', items: [
        'Enable 2FA on every account with admin access.',
        'Store any recovery information somewhere safe and offline.',
        'If your team uses SSO, enforce 2FA in your identity provider as well.',
      ] },
      { type: 'links', items: [
        { label: 'Account security', to: '/docs/account/security' },
        { label: 'Single sign-on', to: '/docs/account/sso' },
        { label: 'Security settings', to: '/app/settings/security' },
      ] },
    ],
  },

  'account/data-retention': {
    title: 'Data retention',
    summary: 'How long Website Tester keeps your data.',
    blocks: [
      { type: 'h2', text: 'Retention periods' },
      { type: 'table', head: ['Data', 'Kept for'], rows: [
        ['Uptime pings from monitors', '90 days, then deleted'],
        ['Audit history', 'The lifetime of the project'],
        ['Resolved-issue trails', 'The lifetime of the project'],
      ] },
      { type: 'h2', text: 'Report share links' },
      { type: 'p', text: "Share links stop working when they expire. You choose the expiry when you create a link; on the Free plan links last 7 days." },
      { type: 'callout', tone: 'pending', text: 'What happens to data when a project or account is deleted will be documented here.' },
      { type: 'h2', text: 'Keeping your own copy' },
      { type: 'p', text: "Export reports as PDF, JSON or CSV, or use Settings → Data export (/app/settings/data-export), if you need to keep records outside Website Tester." },
      { type: 'links', items: [
        { label: 'Privacy', to: '/docs/account/privacy' },
        { label: 'Exporting data', to: '/docs/guides/exporting-data' },
        { label: 'Monitors', to: '/docs/concepts/monitors' },
      ] },
    ],
  },

  'account/privacy': {
    title: 'Privacy',
    summary: 'How Website Tester handles your data and cookies.',
    blocks: [
      { type: 'h2', text: 'Cookies' },
      { type: 'p', text: "Website Tester uses only first-party cookies: a single session cookie that keeps you signed in." },
      { type: 'h2', text: 'Workspace isolation' },
      { type: 'p', text: "Each company workspace is isolated. Data in one workspace is not visible from another, even for people who belong to several companies." },
      { type: 'h2', text: 'AI providers' },
      { type: 'p', text: "AI summaries and patches are optional and run on the AI provider key you supply. If you do not add a key, no audit data is sent to an AI provider for summaries or patches. Rule-based diagnostics never require AI. The AI Visual Review module is a separate, AI-based module; its findings are labelled AI-generated." },
      { type: 'h2', text: 'Exporting your data' },
      { type: 'p', text: "Use Settings → Data export (/app/settings/data-export) to export your workspace data." },
      { type: 'callout', tone: 'pending', text: 'Sub-processors and data-processing terms will be published here.' },
      { type: 'links', items: [
        { label: 'Data retention', to: '/docs/account/data-retention' },
        { label: 'Bring your own AI key', to: '/docs/guides/bring-your-own-ai-key' },
        { label: 'Security', to: '/security' },
      ] },
    ],
  },

  // ---------------------------------------------------------------------------
  // Troubleshooting
  // ---------------------------------------------------------------------------
  'troubleshooting/blocked-crawler': {
    title: 'The crawler is blocked',
    summary: 'What to do when an audit cannot reach your pages.',
    blocks: [
      { type: 'p', text: "If an audit returns few or no crawled pages, or pages show error HTTP statuses, something is probably blocking the crawler." },
      { type: 'h2', text: 'Common causes' },
      { type: 'list', items: [
        'A firewall, WAF or bot-protection service challenging automated requests.',
        'A login or password wall in front of the site (for example a store password page on a hosted platform).',
        'Geographic or IP-based restrictions.',
        'The site being down or the domain not resolving.',
      ] },
      { type: 'h2', text: 'How to fix it' },
      { type: 'steps', items: [
        { title: 'Check the crawled pages', text: 'Open the audit and look at the HTTP status of each crawled page.' },
        { title: 'Test the URL', text: 'Run Quick Check or Headers Inspector on the start URL to see the response.' },
        { title: 'Allow the crawler', text: 'Add an allow rule in your firewall or bot-protection service.' },
        { title: 'Re-run the audit', text: 'Start a new audit once the change is live.' },
      ] },
      { type: 'callout', tone: 'pending', text: 'The crawler’s user agent and IP ranges for allow-listing will be published here.' },
      { type: 'links', items: [
        { label: 'Crawling', to: '/docs/concepts/crawling' },
        { label: 'Headers Inspector', to: '/docs/tools/headers-inspector' },
        { label: 'Contact support', to: '/contact' },
      ] },
    ],
  },

  'troubleshooting/timeouts': {
    title: 'Timeouts',
    summary: 'Why audits or pages time out and how to reduce it.',
    blocks: [
      { type: 'p', text: "Pages that respond very slowly can time out during an audit. Timeouts are most common on slow servers, very large pages and audits that use the Live Browser module." },
      { type: 'callout', tone: 'pending', text: 'Page and audit timeout values will be documented here.' },
      { type: 'h2', text: 'What to check' },
      { type: 'list', items: [
        'TTFB on the crawled pages list: a high TTFB points to a slow server or backend.',
        'Page size: very heavy pages take longer to download and render.',
        'Whether Live Browser is enabled: real-browser runs take longer than static parsing.',
      ] },
      { type: 'h2', text: 'How to fix it' },
      { type: 'steps', items: [
        { title: 'Test the slow page', text: 'Run Quick Check on the page to see its response time and weight.' },
        { title: 'Improve performance', text: 'Follow the Performance module findings on TTFB, page weight and compression.' },
        { title: 'Retry without Live Browser', text: 'If only browser runs time out, re-run with Live Browser disabled to confirm.' },
      ] },
      { type: 'links', items: [
        { label: 'Performance module', to: '/docs/modules/performance' },
        { label: 'Live Browser guide', to: '/docs/guides/live-browser' },
        { label: 'Quick Check', to: '/docs/tools/quick-check' },
      ] },
    ],
  },

  'troubleshooting/false-positives': {
    title: 'False positives',
    summary: 'What to do when an issue does not apply to your site.',
    blocks: [
      { type: 'p', text: "Automated checks sometimes flag something that is intentional or not applicable. Every issue includes the evidence that triggered it, so start there." },
      { type: 'h2', text: 'Handle a false positive' },
      { type: 'steps', items: [
        { title: 'Read the evidence', text: 'Open the issue in Issues (/app/issues) and check the evidence and page it refers to.' },
        { title: 'Confirm with a tool', text: 'Re-check the page with the matching standalone tool, if there is one.' },
        { title: 'Mark it Ignored', text: 'If it genuinely does not apply, set the issue status to Ignored.' },
        { title: 'Tell us', text: 'If a check is consistently wrong, contact support with the issue details.' },
      ] },
      { type: 'h2', text: 'Common sources' },
      { type: 'list', items: [
        'Content rendered by JavaScript, which static parsing cannot see (enable Live Browser to check it).',
        'AI Visual Review findings, which are labelled AI-generated and should be verified.',
        'Custom search or brand rules that are too strict or out of date.',
      ] },
      { type: 'links', items: [
        { label: 'Severity levels', to: '/docs/concepts/severity-levels' },
        { label: 'Custom search rules', to: '/docs/guides/custom-search-rules' },
        { label: 'Contact support', to: '/contact' },
      ] },
    ],
  },

  'troubleshooting/missing-pages': {
    title: 'Pages are missing from an audit',
    summary: 'Why some pages do not appear in the crawled pages list.',
    blocks: [
      { type: 'p', text: "If pages you expect are not in an audit’s crawled pages list, the crawler probably could not discover or reach them." },
      { type: 'h2', text: 'Common causes' },
      { type: 'list', items: [
        'The page is not linked from other pages or listed in your sitemap.',
        'Links are only created by JavaScript, which static parsing does not execute.',
        'robots.txt or a noindex directive is blocking the page.',
        'The page requires a login, or redirects to another domain.',
      ] },
      { type: 'h2', text: 'How to fix it' },
      { type: 'steps', items: [
        { title: 'Check robots and sitemap', text: 'Run the Sitemap & Robots tool to find blockers and stale sitemaps.' },
        { title: 'Check links', text: 'Make sure the page is linked with a normal <a href> link from a crawled page.' },
        { title: 'Re-run the audit', text: 'Run a new audit after making changes.' },
      ] },
      { type: 'callout', tone: 'pending', text: 'Crawl depth and per-audit page limits will be documented here.' },
      { type: 'links', items: [
        { label: 'Crawling', to: '/docs/concepts/crawling' },
        { label: 'Sitemap & Robots tool', to: '/docs/tools/sitemap-robots' },
        { label: 'Blocked crawler', to: '/docs/troubleshooting/blocked-crawler' },
      ] },
    ],
  },

  'troubleshooting/email-delivery': {
    title: 'Not receiving emails',
    summary: 'Fix missing alerts, digests, invites and magic links.',
    blocks: [
      { type: 'p', text: "If alert emails, digests, team invites or magic links are not arriving, work through these checks." },
      { type: 'h2', text: 'Checklist' },
      { type: 'steps', items: [
        { title: 'Check spam and quarantine', text: 'Look in spam, junk and any company quarantine folder.' },
        { title: 'Check your alert settings', text: 'Confirm the severities you expect are enabled under Alerts → Rules (/app/alerts/rules) and review Alerts → Channels and Digest.' },
        { title: 'Check the address', text: 'Make sure the email address on your account or invite is correct.' },
        { title: 'Ask IT to allow the sender', text: 'Corporate mail filters sometimes block automated mail; ask for it to be allowed.' },
      ] },
      { type: 'callout', tone: 'pending', text: 'The sending domain and address to allow-list will be published here.' },
      { type: 'h2', text: 'Your own domain’s email' },
      { type: 'p', text: "If the problem is email from your own domain, run the DNS & email-auth module or the DNS Records tool to check SPF, DKIM and DMARC." },
      { type: 'links', items: [
        { label: 'Alerts', to: '/docs/concepts/alerts' },
        { label: 'Email-auth setup', to: '/docs/guides/email-auth-setup' },
        { label: 'Contact support', to: '/contact' },
      ] },
    ],
  },
};
