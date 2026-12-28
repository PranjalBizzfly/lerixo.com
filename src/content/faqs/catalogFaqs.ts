// FAQs for module, tool, solution and documentation pages.
// Every answer is drawn from content already in the codebase: catalog.ts, plans.ts,
// moduleDetails.ts, docs.ts, marketing.ts and technologies.ts. Nothing here adds new facts.
import type { FaqItem } from './types';
import { MODULES, SEVERITY_META, TOOLS, type AuditModule, type Tool } from '../catalog';
import { MODULE_DETAILS } from '../moduleDetails';

// ------------------------------------------------------------------ helpers
const PROPER = new Set(['Google', 'Microsoft', 'Tawk', 'Hotjar', 'WordPress', 'JavaScript', 'Lighthouse', 'Microdata', 'Shopify']);

/** Lower-cases the first letter of a list item unless it starts with a name or acronym. */
function lowerFirst(item: string): string {
  const [first, second] = item.split(' ');
  const nextIsName = /^[A-Z][a-z]/.test(second ?? '');
  if (first.length === 1 || /[A-Z]/.test(first[1] ?? '') || PROPER.has(first) || nextIsName) return item;
  return first[0].toLowerCase() + item.slice(1);
}

/** Lower-cases the first letter of a sentence so it can follow other words. */
function lowerSentence(text: string): string {
  const first = text.split(' ')[0];
  if (/[A-Z]/.test(first[1] ?? '') || PROPER.has(first)) return text;
  return first[0].toLowerCase() + text.slice(1);
}

/** "a, b and c" */
function joinList(items: string[]): string {
  const xs = items.map(lowerFirst);
  return xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
}

const withArticle = (who: string) => `${/^([aeio]|IT |SEO )/i.test(who) ? 'an' : 'a'} ${who}`;

const sev = (s: keyof typeof SEVERITY_META) => SEVERITY_META[s].label;

// ------------------------------------------------------------------ modules
const CHECKS_OVERRIDE: Record<string, string> = {
  customSearch: 'that your contact email, phone number, postal address and social profile links are present, that the footer copyright year is current, and any custom regex rules you add',
  hostedPlatform: 'whether the platform default address is still reachable, whether the canonical points at your domain and whether a password wall was left switched on',
  pagespeed: 'Core Web Vitals and improvement opportunities from a Lighthouse run by Google',
  tracking: 'whether Google Tag Manager, Google Analytics 4, Meta Pixel, Microsoft Clarity, Tawk and Hotjar are installed, and whether their IDs match your expected configuration',
};

const MODULE_PLAN_DEFAULT = 'The Pro plan lists all 20 audit modules plus Live Browser, and the plans table in the docs shows the same for Enterprise. The Free plan lists the 8 standalone tools rather than the audit modules.';
const MODULE_PLAN: Record<string, string> = {
  browser: 'Live Browser is included in the Pro and Enterprise plans. The Free plan lists the 8 standalone tools rather than the audit modules.',
  gtmetrix: `${MODULE_PLAN_DEFAULT} GTmetrix also needs your own GTmetrix API key.`,
};

function defaultAnswer(m: AuditModule): string {
  const base = m.defaultEnabled ? `Yes, ${m.name} is on by default.` : `No, ${m.name} is off by default, so you turn it on when you need it.`;
  if (!m.note) return base;
  const note = m.note.replace(/\s*Off by default\.$/, '');
  return `${base} ${/^(Only|Runs|Requires)\b/.test(note) ? `It ${lowerSentence(note)}` : note}`;
}

export const moduleFaqs = (slug: string): FaqItem[] => {
  const m = MODULES.find((x) => x.slug === slug);
  const d = MODULE_DETAILS[slug];
  if (!m || !d) return [];
  return [
    { q: `What does the ${m.name} module check?`, a: `It checks ${CHECKS_OVERRIDE[slug] ?? joinList(m.checks)}. It belongs to the ${m.category} group of modules.` },
    { q: `Why does the ${m.name} module matter?`, a: `It helps you ${lowerSentence(d.benefits[0])} It also helps you ${lowerSentence(d.benefits[1])}` },
    { q: `Who is the ${m.name} module useful for?`, a: `It suits ${withArticle(lowerSentence(d.useCase.who))}, for example. ${d.useCase.scenario}` },
    { q: `Is the ${m.name} module on by default?`, a: defaultAnswer(m) },
    { q: `Which plan includes the ${m.name} module?`, a: MODULE_PLAN[slug] ?? MODULE_PLAN_DEFAULT },
  ];
};

/** Module reference extras, taken from the matching docs articles. */
const MODULE_DOC_EXTRA: Record<string, FaqItem> = {
  performance: { q: 'What if pages time out during a Performance audit?', a: 'Run Quick Check on the slow page to see its response time and weight, then follow the Performance findings on TTFB, page weight and compression. The Timeouts article (/docs/troubleshooting/timeouts) has more steps.' },
  browser: { q: 'When should I turn on Live browser?', a: 'Turn it on for JavaScript-heavy sites and single-page apps, or when you need field-like Web Vitals. Expect browser-based audits to take longer than static ones. See the Live Browser guide (/docs/guides/live-browser).' },
  dns: { q: 'How do I fix a missing SPF, DKIM or DMARC record?', a: 'Follow the email authentication guide (/docs/guides/email-auth-setup), which explains each record and shows an example DMARC record. After DNS changes propagate, check them with the DNS Records tool and re-run an audit.' },
  customSearch: { q: 'How do I add my own Custom search rules?', a: 'Custom regex rules let you look for anything else, such as a discontinued product name or a required disclaimer. The Custom search rules guide (/docs/guides/custom-search-rules) explains the built-in checks and the regex rules.' },
  brand: { q: 'What values does the Brand consistency module need?', a: 'Your primary colour (hex), secondary colour (hex) and brand font. Use the exact hex values from your design system and the font family name as it appears in your CSS. See the Brand rules guide (/docs/guides/brand-rules).' },
  visualReview: { q: 'Can I trust AI Visual Review findings?', a: 'Its findings are always labelled AI-generated. Treat them as suggestions and verify them visually before acting.' },
  wordpress: { q: 'Why does the WordPress module show no findings?', a: 'It only runs when WordPress is detected, so it is normal to see no findings from it on other sites.' },
  nextjs: { q: 'Why does the Next.js module show no findings?', a: 'It only runs when Next.js is detected, so it is normal to see no findings from it on other sites.' },
  hostedPlatform: { q: 'Why does the Hosted site builders module show no findings?', a: 'It only runs on Shopify, Wix, Squarespace and Webflow sites, so it is normal to see no findings from it elsewhere.' },
  gtmetrix: { q: 'Where do the GTmetrix results come from?', a: 'The page is submitted to GTmetrix via its API using your own GTmetrix API key. The Lighthouse performance score and Web Vitals are returned and shown in the audit alongside other findings.' },
  pagespeed: { q: 'Where do the PageSpeed Insights results come from?', a: 'The page is sent to Google PageSpeed Insights, and Google runs Lighthouse against it. Core Web Vitals and improvement opportunities appear in the audit alongside other findings.' },
};

function turnOnAnswer(m: AuditModule): string {
  const only = m.note && /^Only runs/.test(m.note) ? ` and ${lowerFirst(m.note.replace(/\.$/, ''))}` : '';
  const state = m.slug === 'gtmetrix'
    ? 'It is off by default and needs your own GTmetrix API key, so add the key and switch it on first.'
    : m.defaultEnabled ? `It is on by default${only}.` : 'It is off by default, so switch it on first.';
  return `${state} Set the company default under Modules in the workspace sidebar, override it on a project's Modules tab, or pick it when you start an audit. Through the API, add "${m.slug}" to the modules array.`;
}

function moduleDocsFaqs(slug: string): FaqItem[] {
  const m = MODULES.find((x) => x.slug === slug);
  const d = MODULE_DETAILS[slug];
  if (!m || !d) return [];
  const ex = d.output.example;
  return [
    { q: `How do I turn the ${m.name} module on or off?`, a: turnOnAnswer(m) },
    { q: `What do ${m.name} results look like?`, a: `${d.output.summary} Each finding is graded Critical, Major, Warning, Notice or Suggestion so you know what to fix first.` },
    { q: `What is an example of a ${m.name} finding?`, a: `One illustrative example: ${ex.title} (graded ${sev(ex.severity)}), reported for ${ex.where}.` },
    { q: `How do I fix a ${m.name} finding?`, a: `Each finding comes with the evidence that triggered it and a suggested fix. For the example above, the suggested fix is to ${lowerSentence(ex.fix)}` },
    MODULE_DOC_EXTRA[slug] ?? { q: `What if a ${m.name} finding does not apply to my site?`, a: 'Read the evidence on the issue first. If it genuinely does not apply, set its status to Ignored, and if a check is consistently wrong, contact support at /contact.' },
  ];
}

// ------------------------------------------------------------------ tools
/** The audit module that covers the same ground site-wide (from technologies.ts). */
const TOOL_MODULE: Record<string, string> = {
  'quick-check': 'performance', 'pixel-verifier': 'tracking', 'headers-inspector': 'security', 'schema-validator': 'seo',
  'sitemap-robots': 'seo', 'link-checker': 'functional', 'ssl-tls': 'security', 'dns-records': 'dns',
};

const TOOL_PAGE_EXTRA: Record<string, FaqItem> = {
  'quick-check': { q: 'How long does a Quick Check take?', a: 'It audits any URL in under 30 seconds. Use it for a quick look at a single page before you set up a project.' },
  'pixel-verifier': { q: 'How many trackers can Pixel Verifier detect?', a: 'It detects 24 analytics and ad pixels. For each one it shows the pixel or container ID and whether the pixel fired.' },
  'headers-inspector': { q: 'When is Headers Inspector useful?', a: 'Use it to check the security headers, CORS settings and cookie flags your server sends back. The docs also suggest running it on the start URL when an audit cannot reach your pages.' },
  'schema-validator': { q: 'Who is Schema Validator useful for?', a: 'It is listed as a useful free tool for publishers and SEO teams, next to Sitemap & Robots and Link Checker. It reads JSON-LD, Microdata, Open Graph and X card tags on a page.' },
  'sitemap-robots': { q: 'When should I run Sitemap & Robots?', a: 'Run it when pages are missing from an audit, to find robots.txt blockers and stale sitemaps. Then re-run the audit after making changes.' },
  'link-checker': { q: 'How many links does Link Checker test?', a: 'It checks up to 60 links on a page with HEAD requests. Each link is listed as OK, redirect, slow or broken.' },
  'ssl-tls': { q: 'How does the SSL / TLS tool work?', a: 'It connects over HTTPS and reads the certificate the site presents. This helps you catch expiring certificates early and spot weak protocols.' },
  'dns-records': { q: 'Can DNS Records help with email authentication?', a: 'Yes. Alongside A, AAAA, MX, TXT, NS and CNAME records, it checks SPF and DMARC. The email authentication guide uses it to verify DNS changes.' },
};

export const toolFaqs = (slug: string): FaqItem[] => {
  const t = TOOLS.find((x) => x.slug === slug);
  if (!t) return [];
  const mod = MODULES.find((x) => x.slug === TOOL_MODULE[slug]);
  return [
    { q: `What does ${t.name} check?`, a: `It reports ${joinList(t.checks)} for a single URL.` },
    TOOL_PAGE_EXTRA[slug],
    { q: `Do I need a project or a paid plan to use ${t.name}?`, a: 'No. You can paste any public URL without creating a project, and all 8 standalone tools are listed on the Free plan.' },
    { q: `How is ${t.name} different from an audit?`, a: `${t.name} checks one URL in seconds. An audit runs the audit modules across every crawled page of a project${mod ? `, and the ${mod.name} module covers similar ground site-wide` : ''}.` },
    { q: `Where can I read more about ${t.name}?`, a: `The tool reference at /docs/tools/${t.slug} explains how to run it and what it reports.` },
  ].filter(Boolean) as FaqItem[];
};

const TOOL_DOC_EXTRA: Record<string, FaqItem> = {
  'quick-check': { q: 'How can Quick Check help with slow pages or timeouts?', a: 'Run it on a slow page to see its response time and weight. Then follow the Performance module findings on TTFB, page weight and compression.' },
  'pixel-verifier': { q: 'What can Pixel Verifier help me catch?', a: 'It helps you confirm analytics is installed after a release and catch wrong container IDs. To check expected IDs on every page of a project, use the Tracking module in an audit.' },
  'headers-inspector': { q: 'How can Headers Inspector help when the crawler is blocked?', a: 'Run it (or Quick Check) on the start URL to see the response the server returns. If a firewall or bot-protection service is challenging requests, add an allow rule and re-run the audit.' },
  'schema-validator': { q: 'How does Schema Validator relate to the SEO module?', a: 'Schema Validator checks a single URL, while the SEO module checks every audited page of a project, including its Open Graph tags.' },
  'sitemap-robots': { q: 'How can Sitemap & Robots help with missing pages?', a: 'If pages are missing from an audit, run it to find robots.txt blockers and stale sitemaps. Fix them, make sure the page is linked with a normal link, then re-run the audit.' },
  'link-checker': { q: 'What can Link Checker help me catch?', a: 'Dead links, before visitors find them. Redirects and slow links are listed separately from broken ones, and the Functional & UX module also flags broken calls to action across a project.' },
  'ssl-tls': { q: 'What should I look for in the SSL / TLS result?', a: 'Check the expiry date so the certificate does not lapse, and look for weak protocols. The Security module also checks the SSL certificate during an audit.' },
  'dns-records': { q: 'How do I use DNS Records after changing SPF, DKIM or DMARC?', a: 'After your DNS changes propagate, check them with DNS Records, then re-run an audit to clear the DNS & email-auth findings. See the email authentication guide (/docs/guides/email-auth-setup).' },
};

function toolDocsFaqs(slug: string): FaqItem[] {
  const t: Tool | undefined = TOOLS.find((x) => x.slug === slug);
  if (!t) return [];
  return [
    { q: `How do I run ${t.name}?`, a: `Go to Tools, then ${t.name}, in the workspace, or use the public tool page at /tools/${t.slug}. Paste any public URL; you do not need a project.` },
    { q: `What does the ${t.name} result include?`, a: `It lists ${joinList(t.checks)}. Results appear on the page.` },
    { q: `Where can I see my earlier ${t.name} runs?`, a: 'In the workspace, recent runs are listed under the form.' },
    { q: `Is ${t.name} available on the Free plan?`, a: 'Yes. Standalone tools are available on every plan, including Free.' },
    TOOL_DOC_EXTRA[slug],
  ].filter(Boolean) as FaqItem[];
}

// ------------------------------------------------------------------ solutions
const SOLUTION_FAQS: Record<string, FaqItem[]> = {
  agencies: [
    { q: 'Can I manage several client companies in one account?', a: 'Yes. Multi-company workspaces keep each company\'s data isolated with role-based access. Multi-company RBAC is part of the Enterprise plan.' },
    { q: 'How do I share results with clients?', a: 'Export PDF, JSON or CSV reports, or send a signed share link that clients can open without logging in. Optional AI executive summaries use your own provider key.' },
    { q: 'How many client sites can I audit?', a: 'Pro covers 20 projects for $19 a month. Enterprise covers 100 projects for $200 a month, with multi-company RBAC.' },
    { q: 'Does it work on every platform my clients use?', a: 'Platform modules cover WordPress, Next.js, Shopify, Wix, Squarespace and Webflow. The other modules run on any site.' },
    { q: 'How can I use Lerixo to win new clients?', a: 'Run the free standalone tools on a prospect\'s site to start the conversation. Then run a full audit, share a prioritised report, and monitor the site over time.' },
  ],
  ecommerce: [
    { q: 'What does Lerixo check on an online store?', a: 'It flags broken calls to action, missing legal links and email fields with the wrong input type, plus page speed, tracking and security gaps. These are the issues that can cost you orders.' },
    { q: 'Can it confirm my tracking pixels are working?', a: 'The Tracking module verifies GTM, GA4, Meta Pixel, Clarity, Tawk and Hotjar are installed with the right IDs. For a quick one-page check, try the free Pixel Verifier tool.' },
    { q: 'Can I test checkout pages in a real browser?', a: 'Yes. Turn on Live Browser for JavaScript errors, Core Web Vitals and mobile tap targets on product and checkout pages. It is off by default.' },
    { q: 'Does it support Shopify and other hosted platforms?', a: 'On Shopify, Wix, Squarespace and Webflow, the Hosted site builders module checks the default address, canonical and password wall. See the Shopify page for more.' },
    { q: 'What security checks run on my store?', a: 'The Security module checks your SSL certificate, security headers, exposed sensitive paths and leaked secrets in page source.' },
  ],
  saas: [
    { q: 'Can I audit my marketing site on every deploy?', a: 'Yes. Trigger audits from your deploy pipeline with scoped API keys through the REST API, which is part of the Enterprise plan. The CI/CD guide shows the setup.' },
    { q: 'How do I hear about regressions?', a: 'HMAC-SHA256 signed webhooks are sent when new regressions are detected. Webhooks are part of the Enterprise plan.' },
    { q: 'Does it have checks for Next.js sites?', a: 'Yes. When Next.js is detected, it flags dev builds in production, exposed source maps and images bypassing next/image.' },
    { q: 'Can it keep our copy on-brand?', a: 'The Grammar, Content and Brand consistency modules catch typos, UK/US spelling mixes, brand-name casing and off-brand colours or fonts.' },
    { q: 'Which other modules suit a SaaS site?', a: 'Performance, Security, Live Browser, Functional & UX and DNS & email-auth are highlighted for SaaS, alongside SEO and tracking checks.' },
  ],
  publishers: [
    { q: 'What content problems can it catch?', a: 'The Grammar module flags spelling mistakes, double spaces, weak CTAs and leftover lorem ipsum. The Content module catches UK/US spelling mixes, duplicate page titles, brand casing and date formats.' },
    { q: 'Does it check SEO on every article?', a: 'The SEO module checks titles, meta descriptions, canonical tags, Open Graph, sitemap and alt text on every audited page.' },
    { q: 'Can it find slow, heavy pages?', a: 'Yes. The Performance module looks at image bytes, render-blocking resources and compression, along with response time and page weight.' },
    { q: 'Which free tools help publishers?', a: 'Schema Validator checks JSON-LD, Microdata, Open Graph and X card tags. Link Checker tests up to 60 links, and Sitemap & Robots finds indexing blockers.' },
    { q: 'Does it check accessibility?', a: 'The Accessibility module checks the basics: alt text, form labels, document language and heading structure.' },
  ],
  'marketing-teams': [
    { q: 'Can I check tracking without asking engineering?', a: 'Yes. The Tracking module checks GTM, GA4, Meta Pixel, Microsoft Clarity, Tawk and Hotjar are installed and match your IDs. You can also run the free Pixel Verifier on any page.' },
    { q: 'Will it catch broken calls to action?', a: 'Broken calls to action and weak CTA copy are flagged automatically by the Functional & UX and Grammar modules.' },
    { q: 'Can it keep campaign pages on-brand?', a: 'The Brand consistency module checks your primary and secondary colours and brand font on every audited page.' },
    { q: 'Can it check our contact details are correct?', a: 'Yes. The Custom search module verifies your real email, phone, address and social links are present.' },
    { q: 'How do I know which issues to escalate?', a: 'Every finding has a severity, from Critical (fix today) to Suggestion (optional polish). Share a signed link or export a PDF for stakeholders and engineers.' },
  ],
  developers: [
    { q: 'How do I start an audit from my pipeline?', a: 'Send POST /api/v1/audits with a scoped company API key, a project ID and the modules to run. The REST API is part of the Enterprise plan.' },
    { q: 'Are the results deterministic?', a: 'Yes. Diagnostics are rule-based, so the same page produces the same findings. AI patches are optional.' },
    { q: 'How do I verify webhooks?', a: 'Each regression event is HMAC-SHA256 signed. Verify the signature with your signing secret before trusting the delivery.' },
    { q: 'What technical checks run?', a: 'Technical hygiene covers mixed content, unsafe target="_blank" links, deprecated tags and response headers. DNS & email-auth checks your DNS and email records.' },
    { q: 'Can it run a real browser?', a: 'Live Browser runs headless Chromium via Playwright for JavaScript errors and Core Web Vitals. It is off by default.' },
    { q: 'Can it suggest code fixes?', a: 'You can generate per-issue code patches with your own AI provider key. Always review AI output before applying it.' },
  ],
  'qa-teams': [
    { q: 'How does it fit with our existing testing?', a: 'It adds repeatable, rule-based checks that complement your manual and end-to-end testing. You can compare results release to release.' },
    { q: 'Which functional problems does it catch?', a: 'The Functional & UX module flags broken CTAs, missing legal links and email fields without type="email".' },
    { q: 'Can it catch JavaScript runtime errors?', a: 'Yes. Live Browser captures JavaScript console errors and mobile tap-target sizes. It is off by default, so turn it on when you need it.' },
    { q: 'What visual and accessibility checks run?', a: 'Visual & design checks clickable non-buttons, favicon sizes, sticky headers and dark-mode support. Accessibility checks alt text, form labels, document language and heading structure.' },
    { q: 'Can we track what was fixed and when?', a: 'Findings are ranked Critical, Major, Warning, Notice or Suggestion. Resolved-issue trails are kept for the lifetime of the project.' },
  ],
  'seo-teams': [
    { q: 'What on-page SEO does it check?', a: 'Titles, meta descriptions, canonical tags, Open Graph, sitemap and image alt text on every audited page.' },
    { q: 'Can I see Core Web Vitals?', a: 'Yes, through PageSpeed Insights, optional GTmetrix (with your own API key) and Live Browser runs.' },
    { q: 'Does it find duplicate titles?', a: 'Yes. The Content module flags duplicate page titles across the site.' },
    { q: 'Which free SEO tools are there?', a: 'Sitemap & Robots checks robots groups, sitemap freshness and indexing blockers. Schema Validator reads structured data, and Link Checker finds redirects, slow and broken links.' },
    { q: 'How do I make sure ranking issues are not missed?', a: 'Critical findings include issues that affect SEO ranking. Set alerts to fire on Critical so they never sit unnoticed.' },
  ],
  wordpress: [
    { q: 'What WordPress-specific checks run?', a: 'The WordPress module looks for exposed wp-config backups, WordPress version disclosure, xmlrpc.php exposure and REST API user enumeration.' },
    { q: 'Do I need to turn the WordPress module on?', a: 'No. It is on by default and fires automatically when WordPress is detected, so it adds no noise to other sites.' },
    { q: 'Does the rest of the audit still run?', a: 'Yes. Performance, SEO, accessibility, security headers, mixed content, tracking and content checks run on every WordPress site too.' },
    { q: 'What does a WordPress finding look like?', a: 'An example is "REST API exposes user list" at /wp-json/wp/v2/users, graded Warning. The suggested fix is to restrict the users endpoint to authenticated requests.' },
  ],
  nextjs: [
    { q: 'What Next.js checks run?', a: 'When Next.js is detected, the Next.js module flags a development build served in production, exposed source maps and images that skip next/image.' },
    { q: 'Do I need to turn the Next.js module on?', a: 'No. It is on by default and only runs when Next.js is detected.' },
    { q: 'Can I run audits from my deploy pipeline?', a: 'Yes. Trigger audits on each deploy through the REST API and get HMAC-SHA256 signed webhooks when regressions appear. Both are part of the Enterprise plan.' },
    { q: 'Can it catch JavaScript runtime errors?', a: 'Add Live Browser for JavaScript runtime errors and Core Web Vitals measured in a real browser. It is off by default.' },
  ],
  shopify: [
    { q: 'What Shopify-specific checks run?', a: 'The Hosted site builders module checks whether the default platform address is still reachable, whether canonical tags point at your own domain and whether a password wall was left on.' },
    { q: 'Does the platform module run on every site?', a: 'No. It only runs on Shopify, Wix, Squarespace and Webflow sites.' },
    { q: 'Can it verify my pixels and analytics?', a: 'Yes. The Tracking module verifies Meta Pixel, GA4, GTM and more are installed with the right IDs. The free Pixel Verifier tool checks a single page.' },
    { q: 'What else does it check on my storefront?', a: 'Broken CTAs, page weight and image bytes on product pages, plus SEO checks such as titles and meta descriptions.' },
    { q: 'Can I try it on my store for free?', a: 'Yes. Run Quick Check on any URL, or start on the Free plan, which covers 1 project and 10 audits a month.' },
  ],
  webflow: [
    { q: 'What Webflow-specific checks run?', a: 'The Hosted site builders module checks whether the default platform address is still reachable, whether canonical tags point at your custom domain and whether a site password was left on after launch.' },
    { q: 'Can it check my site matches the brand?', a: 'Yes. The Brand consistency module checks your primary and secondary colours and brand font on every audited page.' },
    { q: 'Does it check copy as well?', a: 'The Grammar module catches typos, leftover lorem ipsum and weak CTAs.' },
    { q: 'How do I hand the results to a client?', a: 'Share a signed link or a PDF with your client after launch, and keep monitoring for regressions.' },
  ],
};

export const solutionFaqs = (slug: string): FaqItem[] => SOLUTION_FAQS[slug] ?? [];

// ------------------------------------------------------------------ docs
const DOCS_HOME: FaqItem[] = [
  { q: 'What is in the Lerixo docs?', a: 'Guides to set up projects, understand every audit module, automate audits from CI/CD and connect the REST API. Articles are grouped into Getting started, Concepts, Guides, REST API, Account and Troubleshooting, plus a reference page for every module and tool.' },
  { q: 'Where should I start?', a: 'Read the Introduction, then follow the Quickstart (/docs/getting-started/quickstart) to run your first audit in a few minutes.' },
  { q: 'Where can I see exactly what a module checks?', a: 'Every module has its own reference page under Module reference, for example /docs/modules/performance. Each one lists its checks and how to turn it on.' },
  { q: 'Is there documentation for the REST API?', a: 'Yes. The REST API section covers authentication, API keys, the audits endpoint, webhooks, rate limits and errors. REST API keys and HMAC webhooks are part of the Enterprise plan.' },
  { q: 'What if I cannot find an answer in the docs?', a: 'Contact us at /contact and describe what you are trying to do.' },
];

const GROUP_FAQ: Record<string, FaqItem> = {
  'getting-started': { q: 'What should I read after getting started?', a: 'Read Concepts to learn how audits, modules, severity levels and the health score work. Then use the Guides for tasks such as scheduled audits and sharing reports.' },
  concepts: { q: 'Where can I see what each module checks?', a: 'Every module has its own reference page under Module reference, for example /docs/modules/seo.' },
  guides: { q: 'What if a guide does not solve my problem?', a: 'Check the Troubleshooting articles, or contact support at /contact.' },
  api: { q: 'What should I do if an API request fails?', a: 'Log the response body and check the common causes in API errors (/docs/api/errors). Contact support at /contact if you are still stuck.' },
  account: { q: 'Who can I ask about my account?', a: 'Contact us at /contact if your question is not answered in these articles.' },
  troubleshooting: { q: 'What if none of these steps fixes the problem?', a: 'Contact support at /contact with the details of the audit or issue.' },
};

const DOC_ARTICLE_FAQS: Record<string, FaqItem[]> = {
  // ---- Getting started
  'getting-started/introduction': [
    { q: 'What does Lerixo do?', a: 'It audits your websites for performance, SEO, accessibility, security, content quality, tracking and more. You add a site as a project, run audits and work through a prioritised list of issues, each with evidence and a suggested fix.' },
    { q: 'What is the difference between audit modules and standalone tools?', a: 'The 20 audit modules run across every crawled page of a project. The 8 standalone tools check a single URL in seconds, with no project required.' },
    { q: 'Does every audit use a real browser?', a: 'No. 19 of the 20 modules use a fast static HTML and network parser. Only the optional Live Browser module, off by default, runs headless Chromium via Playwright.' },
    { q: 'How is my data organised?', a: 'Everything lives inside a company workspace. Workspaces are isolated from each other, team members get role-based access, and agencies can belong to several companies.' },
  ],
  'getting-started/quickstart': [
    { q: 'What do I need before I start?', a: 'You need a website URL you are allowed to test.' },
    { q: 'How can I sign in?', a: 'With email and password, Google, GitHub, a magic link or SSO. You land on the Dashboard at /app.' },
    { q: 'What are the steps to run my first audit?', a: 'Create a project under Projects (/app/projects) with your site URL and a name. Open New audit (/app/audits/new), pick the project and keep the default modules. When it completes, open Issues (/app/issues) and start with anything marked Critical.' },
    { q: 'Can I try it without creating a project?', a: 'Yes. Run a standalone tool such as Quick Check. Tools do not need a project and are available on every plan.' },
    { q: 'Does each audit count towards my quota?', a: 'Yes. Each audit counts towards your monthly audit quota. Check usage under Billing, then Usage (/app/billing/usage).' },
  ],
  'getting-started/first-audit': [
    { q: 'Which modules run by default?', a: 'Most modules are enabled by default. Live Browser and GTmetrix are off by default, and GTmetrix also needs a GTmetrix API key.' },
    { q: 'What does each issue show?', a: 'Its title, severity, module, page, evidence, suggested fix and status (Open, In Progress, Resolved or Ignored).' },
    { q: 'What do I see for each crawled page?', a: 'The URL, HTTP status, TTFB, LCP, page size and the number of issues found on the page.' },
    { q: 'Why are there no WordPress, Next.js or hosted builder findings?', a: 'Those modules only fire when that platform is detected, so it is normal to see no findings from them on other sites.' },
    { q: 'How should I treat AI Visual Review findings?', a: 'They are always labelled AI-generated. Treat them as suggestions to verify.' },
  ],
  'getting-started/projects': [
    { q: 'What is a project?', a: 'A project is a single website. Audits, issues, monitors, reports and the health score all belong to a project.' },
    { q: 'How do I create a project?', a: 'Go to /app/projects and select New project. Enter the site URL and a recognisable name, then start an audit to populate issues and the health score.' },
    { q: 'How many projects can I have?', a: 'Free includes 1 project, Pro 20 and Enterprise 100.' },
    { q: 'How long is project history kept?', a: 'Audit history and resolved-issue trails are kept for the lifetime of the project, so you can see how the site has improved.' },
  ],
  'getting-started/inviting-team': [
    { q: 'How do I invite a teammate?', a: 'Open Team (/app/team) and select Invite (/app/team/invite). Enter their email address and choose a role; they then sign in and join your workspace.' },
    { q: 'How do roles work?', a: 'You choose a role when you invite someone. It controls what they can see and change, so start with the least access they need.' },
    { q: 'Can one person belong to several companies?', a: 'Yes. This is how agencies manage client sites. Workspaces stay isolated, so data in one company is never visible from another.' },
    { q: 'Which plan includes multi-company RBAC?', a: 'Multi-company RBAC is part of the Enterprise plan.' },
  ],
  'getting-started/plans-and-limits': [
    { q: 'How much does each plan cost?', a: 'Free is $0 forever, Pro is $19 a month and Enterprise is $200 a month.' },
    { q: 'How many audits can I run each month?', a: 'Free includes 10 audits a month, Pro 1,000 and Enterprise unlimited or custom volumes.' },
    { q: 'Which plans include the audit modules?', a: 'Pro and Enterprise include all 20 audit modules plus Live Browser. All 8 standalone tools are available on every plan, including Free.' },
    { q: 'What happens when I reach my audit quota?', a: 'Track your usage under Billing, then Usage (/app/billing/usage). If you need more audits, compare the plans or contact us at /contact.' },
    { q: 'How do payments work?', a: 'Payments are handled by Stripe or Razorpay, and pricing automatically detects your country. You can cancel at any time.' },
  ],
  // ---- Concepts
  'concepts/audits': [
    { q: 'What is an audit?', a: 'A single run against a project. It crawls the site\'s pages and runs each enabled module on them, producing a list of issues and a list of crawled pages.' },
    { q: 'How can I start an audit?', a: 'Manually from New audit (/app/audits/new), on a schedule from Scheduled audits (/app/audits/scheduled), or from your CI/CD pipeline via the REST API on Enterprise.' },
    { q: 'What statuses can an issue have?', a: 'Open, In Progress, Resolved or Ignored. Move issues through them as your team works on them.' },
    { q: 'Are audit results produced by AI?', a: 'No. Rule-based diagnostics are always produced deterministically. AI summaries and patches are optional extras on top.' },
  ],
  'concepts/modules': [
    { q: 'What is an audit module?', a: 'A module is a family of related checks. You choose which modules run for each audit.' },
    { q: 'How are the 20 modules grouped?', a: 'Into three categories: Core & UX, Technical & Security, and Integrations & AI.' },
    { q: 'Which modules are off by default?', a: 'Live browser and GTmetrix. GTmetrix also needs a GTmetrix API key.' },
    { q: 'Which modules only run on certain platforms?', a: 'WordPress and Next.js run only when that platform is detected. Hosted site builders runs only on Shopify, Wix, Squarespace and Webflow sites.' },
    { q: 'Where can I see exactly what a module checks?', a: 'Every module has its own reference page listing exactly what it checks, for example /docs/modules/security.' },
  ],
  'concepts/severity-levels': [
    { q: 'What are the five severity levels?', a: 'Critical, Major, Warning, Notice and Suggestion. Every issue gets one, so you can prioritise work consistently across modules.' },
    { q: 'When should I fix each level?', a: 'Critical today, Major this sprint and Warning soon. Notice is a best-practice nudge to fix when convenient, and Suggestion is optional polish.' },
    { q: 'How can I use severity in my workflow?', a: 'Filter Issues (/app/issues) by severity to build a fix list. Set alert rules to email you immediately for the severities you care about; everything else goes into the digest.' },
    { q: 'What should I do with an issue that does not apply?', a: 'Mark it Ignored so it stops distracting the team.' },
  ],
  'concepts/health-score': [
    { q: 'What is the health score?', a: 'A number from 0 to 100 for each project. Higher is better, and it helps you compare projects and track improvement.' },
    { q: 'How do I raise my health score?', a: 'The score reflects issues found by your latest audits. Fix issues, especially Critical and Major ones, then re-run an audit.' },
    { q: 'How is the score calculated?', a: 'It reflects the issues found by your latest audits. Fixing Critical and Major issues first is the best way to raise it.' },
    { q: 'How do I compare scores fairly?', a: 'Compare audits run with the same modules, because enabling extra modules can surface new issues. Use scheduled audits so the score stays current.' },
  ],
  'concepts/crawling': [
    { q: 'What happens when an audit crawls my site?', a: 'Each page is recorded with its URL, HTTP status, TTFB, LCP, size and issue count. Enabled modules then run against those pages.' },
    { q: 'Is content loaded by JavaScript analysed?', a: 'Only when you enable the Live Browser module. By default pages are analysed with a fast static HTML and network parser.' },
    { q: 'How many pages does an audit crawl?', a: 'The crawled pages list in each audit shows exactly which pages were covered. Contact us at /contact if you need details for a large site.' },
    { q: 'How can I make my site easier to crawl?', a: 'Make sure it is publicly reachable and not behind a login or password wall. Allow the crawler through any firewall or bot protection, and keep your sitemap and internal links up to date.' },
  ],
  'concepts/monitors': [
    { q: 'What do domain monitors do?', a: 'They watch your sites continuously, so you hear about problems between audits instead of at the next scheduled run.' },
    { q: 'How do I set up a monitor?', a: 'Go to Monitors (/app/monitors), choose the project or domain to watch, then configure alert rules and channels so you are notified.' },
    { q: 'How long is uptime data kept?', a: 'Uptime pings are pruned after 90 days. Audit history and resolved-issue trails are kept for the lifetime of the project.' },
    { q: 'How often do monitors check my site?', a: 'Open a monitor to see its latest checks. Contact us at /contact if you need a specific frequency.' },
  ],
  'concepts/alerts': [
    { q: 'How do alerts work?', a: 'You choose which severities trigger an immediate email. Everything else is collected into a digest.' },
    { q: 'Where do I configure alerts?', a: 'Use Rules (/app/alerts/rules) to choose severities, Channels (/app/alerts/channels) for where alerts go, and Digest (/app/alerts/digest) for lower-severity findings.' },
    { q: 'What is a sensible starting point?', a: 'Send Critical and Major issues immediately and leave Warning, Notice and Suggestion for the digest. Review the digest weekly in a team triage session.' },
    { q: 'Which plans include alerts?', a: 'Severity alerts and the daily digest are included in the Pro and Enterprise plans.' },
    { q: 'Can alerts go anywhere other than email?', a: 'Alerts are sent by email. The Enterprise plan also includes signed webhooks for new regressions.' },
  ],
  'concepts/reports': [
    { q: 'Which report formats are there?', a: 'PDF for clients and stakeholders, JSON for your own tooling, and CSV for spreadsheets and issue trackers.' },
    { q: 'Can people without an account view a report?', a: 'Yes. Create a signed public share link with a configurable expiry; viewers do not need to log in. On the Free plan, share links last 7 days.' },
    { q: 'Can I add an AI summary to a report?', a: 'Optionally, using your own AI provider key. The rule-based diagnostics are always included either way.' },
    { q: 'Where do I find reports?', a: 'Under Reports (/app/reports) in the workspace.' },
  ],
  // ---- Guides
  'guides/ci-cd': [
    { q: 'Which plan do I need to run audits from CI/CD?', a: 'This uses the REST API, which is available on the Enterprise plan.' },
    { q: 'How do I set it up?', a: 'Create an API key scoped for triggering audits under Settings, then API keys (/app/settings/api-keys). Store it in your CI provider\'s secret store, then add a step after a successful deploy that calls the API.' },
    { q: 'What does the request look like?', a: 'A POST to /api/v1/audits with an Authorization: Bearer header and a JSON body containing projectId and a modules list.' },
    { q: 'How do I hear about regressions?', a: 'Configure a webhook under Settings, then Webhooks, to be notified of new regressions.' },
    { q: 'How do I use audit results in my pipeline?', a: 'You can receive a signed webhook when a regression appears, or query issues over REST and act on them in your pipeline.' },
  ],
  'guides/scheduled-audits': [
    { q: 'What is a scheduled audit?', a: 'An audit that re-runs automatically, so new issues are found without anyone remembering to click Run.' },
    { q: 'How do I create a schedule?', a: 'Go to /app/audits/scheduled, choose the project and the modules to run, set how often it should run and save.' },
    { q: 'Do scheduled runs count towards my quota?', a: 'Yes. Every scheduled run counts towards your monthly audit quota, so check Billing, then Usage, before adding frequent schedules.' },
    { q: 'How do I get told about new issues from a schedule?', a: 'Combine schedules with alert rules so new Critical or Major issues reach you by email as soon as a scheduled audit finds them.' },
  ],
  'guides/sharing-reports': [
    { q: 'How do I share a report?', a: 'Go to Reports (/app/reports), select the report and create a share link with an expiry. Copy the link and send it.' },
    { q: 'Do viewers need an account?', a: 'No. Viewers can open a share link without logging in.' },
    { q: 'Are share links secure?', a: 'Links are signed, so they cannot be guessed or modified. Anyone with the link can view the report until it expires, so share it only with intended recipients.' },
    { q: 'How long does a share link last?', a: 'Each link has a configurable expiry. On the Free plan, links last 7 days.' },
    { q: 'What if I shared a link by mistake?', a: 'Choose the shortest expiry that works for the recipient. If you shared a link by mistake, contact us at /contact.' },
  ],
  'guides/exporting-data': [
    { q: 'Which export formats are there?', a: 'PDF (a formatted report for clients), JSON (structured results for scripts and integrations) and CSV (tabular results for spreadsheets).' },
    { q: 'Which plans include exports?', a: 'PDF, JSON and CSV exports are included in the Pro and Enterprise plans.' },
    { q: 'How do I export a report?', a: 'Go to /app/reports, choose a project\'s report, select PDF, JSON or CSV and download the file.' },
    { q: 'How do I export all my workspace data?', a: 'Use Settings, then Data export (/app/settings/data-export).' },
    { q: 'Which fields are in the JSON and CSV exports?', a: 'Export a small report and check its fields before you build an import around it.' },
  ],
  'guides/ai-summaries': [
    { q: 'What do the AI features add?', a: 'A plain-language executive summary of an audit for non-technical readers, and suggested code patches for individual issues.' },
    { q: 'Do I need AI to use Lerixo?', a: 'No. AI features are optional, and rule-based diagnostics are always produced without AI.' },
    { q: 'How do I turn AI summaries on?', a: 'Add a key for your provider under Settings, then AI providers (/app/settings/ai-providers). Then request a summary from an audit or report, or open an issue to request a patch.' },
    { q: 'Can I apply AI code patches directly?', a: 'Always review suggested patches before applying them, because AI output can be wrong.' },
  ],
  'guides/bring-your-own-ai-key': [
    { q: 'Which AI providers are supported?', a: 'OpenAI, Anthropic, Google Gemini, xAI Grok, Mistral, DeepSeek, Groq and OpenRouter.' },
    { q: 'How do I add my key?', a: 'Create an API key in your provider\'s console. Then open Settings, then AI providers (/app/settings/ai-providers), choose the provider and paste the key.' },
    { q: 'Who pays for AI usage?', a: 'AI usage is billed by your provider, because it runs on your own account.' },
    { q: 'What works without a key?', a: 'Everything else still works. Rule-based diagnostics never depend on AI.' },
    { q: 'What can I choose for AI features?', a: 'You choose the provider and supply the key. Provider settings are in the app, next to your key.' },
  ],
  'guides/custom-search-rules': [
    { q: 'What does Custom search check out of the box?', a: 'That your real contact email, phone number, postal address and social profile links are present, and that the footer copyright year is current.' },
    { q: 'What are custom regex rules for?', a: 'They look for anything else, for example a discontinued product name you want gone, or a required disclaimer.' },
    { q: 'How do I test a custom pattern?', a: 'Test each pattern on one project first and check the findings. Contact us at /contact if a pattern does not behave as you expect.' },
    { q: 'Why might a rule cause false positives?', a: 'Rules that are too strict or out of date are a common source of false positives. Review and update them when your site changes.' },
  ],
  'guides/brand-rules': [
    { q: 'What does the Brand consistency module check?', a: 'That your primary colour, secondary colour and brand font appear on every audited page, so off-brand landing pages and stale templates get caught.' },
    { q: 'What do I need to provide?', a: 'A primary colour hex (for example #4F46E5), a secondary colour hex (for example #0EA5E9) and a brand font (for example Inter).' },
    { q: 'How do I avoid wrong matches?', a: 'Use the exact hex values from your design system, and the font family name as it appears in your CSS.' },
    { q: 'Which module pairs well with brand rules?', a: 'The Content module, which checks brand-name casing and date formats.' },
  ],
  'guides/live-browser': [
    { q: 'What does the Live Browser check?', a: 'JavaScript console errors, Core Web Vitals measured in a real browser and mobile tap-target sizes.' },
    { q: 'How do I enable it?', a: 'Go to New audit (/app/audits/new) and turn on Live browser in the module list. It is off by default.' },
    { q: 'Will browser audits take longer?', a: 'Yes. Expect browser-based audits to take longer than static ones.' },
    { q: 'Which plans include Live Browser?', a: 'Live Browser is included in the Pro and Enterprise plans.' },
    { q: 'When should I use it?', a: 'For JavaScript-heavy sites and single-page apps, or when you need field-like Web Vitals. For lab Lighthouse scores, PageSpeed Insights and GTmetrix are alternatives.' },
  ],
  'guides/email-auth-setup': [
    { q: 'What does the DNS & email-auth module check?', a: 'Your A, MX and NS records plus SPF, DMARC and DKIM. Missing or weak email authentication makes spoofing easier and hurts deliverability.' },
    { q: 'What do SPF, DKIM and DMARC do?', a: 'SPF lists the servers allowed to send email for your domain. DKIM signs outgoing mail so it can be verified, and DMARC tells receivers what to do when SPF or DKIM fail.' },
    { q: 'Where do I publish a DMARC record?', a: 'As a TXT record on _dmarc.yourdomain.com, with your own report address. The guide shows an example record.' },
    { q: 'What should I check before enforcing a quarantine policy?', a: 'Make sure every service that sends mail for your domain passes SPF or DKIM, or legitimate mail may be quarantined.' },
    { q: 'How do I confirm the fix worked?', a: 'After DNS changes propagate, check them with the DNS Records tool, then re-run an audit to clear the findings.' },
  ],
  // ---- REST API
  'api/overview': [
    { q: 'What can I do with the REST API?', a: 'Trigger an audit for a project (POST /api/v1/audits), query projects and issues, and receive HMAC-SHA256 signed webhooks when new regressions are detected.' },
    { q: 'Which plan includes the REST API?', a: 'REST API keys and HMAC webhooks are part of the Enterprise plan.' },
    { q: 'What are the basics of a request?', a: 'Requests go to https://<your-api-host> with the /api/v1 prefix. Authenticate with Authorization: Bearer <api-key> and send JSON bodies.' },
    { q: 'Is there a full endpoint reference?', a: 'The API guides cover authentication, audits, webhooks and errors. Contact us at /contact for help with other endpoints.' },
  ],
  'api/authentication': [
    { q: 'How are API requests authenticated?', a: 'With a company API key sent in the Authorization header as a bearer token: Authorization: Bearer <api-key>.' },
    { q: 'Where should I store API keys?', a: 'In a secret manager or CI secret store, never in source control. Only send keys over HTTPS.' },
    { q: 'Should integrations share a key?', a: 'No. Give each integration its own key with the narrowest scope it needs.' },
    { q: 'When should I rotate a key?', a: 'When people leave or a key may have been exposed.' },
    { q: 'What happens if a key is missing or invalid?', a: 'The request is refused. Check that the key is present, active and has the scope it needs.' },
  ],
  'api/api-keys': [
    { q: 'Who owns API keys?', a: 'Keys belong to your company workspace and are scoped, so each key can only do what you allow. They are available on the Enterprise plan.' },
    { q: 'How do I create an API key?', a: 'Go to Settings, then API keys (/app/settings/api-keys). Create a key with a descriptive name, choose its scopes and store it in your secret manager right away.' },
    { q: 'What are the best practices for keys?', a: 'Use one key per integration, grant only the scopes it needs and revoke keys that are no longer used.' },
    { q: 'How do I choose scopes?', a: 'The form shows the scopes when you create a key. Copy each key as soon as you create it.' },
  ],
  'api/audits': [
    { q: 'How do I trigger an audit through the API?', a: 'Send a POST request to /api/v1/audits with the project ID and the modules you want to run.' },
    { q: 'What goes in the request body?', a: 'projectId, a string such as proj-ullaa, and modules, a list of module slugs such as performance, seo, security and dns.' },
    { q: 'Where do I find module slugs?', a: 'They match the module reference pages, for example performance, seo, accessibility, security, dns, customSearch, brand and browser.' },
    { q: 'Should I send the modules field?', a: 'Send it with every request, so each audit runs the checks you expect.' },
  ],
  'api/webhooks': [
    { q: 'What are webhooks for?', a: 'They send an HTTP request to your endpoint when new regressions are detected, so you can post to chat, open tickets or block a release.' },
    { q: 'How do I add a webhook?', a: 'Go to Settings, then Webhooks (/app/settings/webhooks), enter the HTTPS URL that should receive events and save.' },
    { q: 'How do I verify a delivery?', a: 'Every delivery is HMAC-SHA256 signed. Compute the HMAC of the request with your signing secret, compare it with the sent signature using a constant-time comparison, and reject requests that do not match.' },
    { q: 'Which plan includes webhooks?', a: 'Webhooks are part of the Enterprise plan.' },
    { q: 'What does the payload look like?', a: 'It is sent as an HTTP request to your endpoint. Log your first deliveries to see the fields and headers before you build on them.' },
  ],
  'api/rate-limits': [
    { q: 'Is API usage rate limited?', a: 'Yes, to keep the service reliable for everyone. Contact us at /contact before you send a high volume of requests.' },
    { q: 'Do API audits count towards my quota?', a: 'Yes. Audits triggered through the API count towards your plan\'s audit quota.' },
    { q: 'How do I stay within the limits?', a: 'Trigger audits once per deploy rather than on every commit, retry failed requests with exponential backoff and jitter, and use webhooks instead of polling.' },
    { q: 'How much audit volume does Enterprise include?', a: 'Enterprise includes unlimited or custom audit volumes. Check usage under Billing, then Usage (/app/billing/usage).' },
  ],
  'api/errors': [
    { q: 'What should I do when a request fails?', a: 'Treat any non-successful response as a failure and log the response body so you can diagnose it.' },
    { q: 'What are the common causes of errors?', a: 'A missing or invalid API key, a key without the right scope, an unknown projectId, invalid JSON or unknown module slugs, or exceeding a rate limit or audit quota.' },
    { q: 'Should I retry failed requests?', a: 'Retry transient failures with exponential backoff. Do not retry authentication or validation failures until you have fixed the request.' },
    { q: 'What should I log when a request fails?', a: 'Log the status and body of each failed request, and include both if you contact support.' },
    { q: 'Where can I get help with an API error?', a: 'Contact support at /contact with the request and the response body you logged.' },
  ],
  // ---- Account
  'account/billing': [
    { q: 'Where do I manage my subscription?', a: 'Under Billing (/app/billing). Track audit usage under Billing, then Usage (/app/billing/usage).' },
    { q: 'How much do the plans cost?', a: 'Free is $0 forever, Pro is $19 a month and Enterprise is $200 a month.' },
    { q: 'How are payments processed?', a: 'Payments are processed by Stripe or Razorpay, and pricing automatically detects your country.' },
    { q: 'Can I cancel at any time?', a: 'Yes. You can cancel at any time.' },
    { q: 'What happens to my data if I downgrade?', a: 'Export anything you need to keep before you downgrade. Contact us at /contact if you are above the limits of the new plan.' },
  ],
  'account/security': [
    { q: 'How can I sign in?', a: 'With email and password, Google, GitHub, a magic link or single sign-on (SSO).' },
    { q: 'How is my data protected?', a: 'Company workspaces are isolated from each other and team members get role-based access. API keys are scoped, and webhooks are HMAC-SHA256 signed.' },
    { q: 'What cookies does Lerixo use?', a: 'Only first-party cookies: a single session cookie.' },
    { q: 'Where are my security settings?', a: 'Under Settings, then Security (/app/settings/security), including two-factor authentication.' },
  ],
  'account/sso': [
    { q: 'What does single sign-on do?', a: 'It lets your team sign in with your company identity provider, so access is managed in one place.' },
    { q: 'Where do I configure SSO?', a: 'Open Settings, then SSO (/app/settings/sso), in your company workspace.' },
    { q: 'Will SSO work with my identity provider?', a: 'Contact sales at /contact to confirm that your identity provider is supported and which plan you need.' },
    { q: 'What should I do before switching on SSO?', a: 'Make sure you have admin access to both Lerixo and your identity provider, and keep another sign-in method working while you test. Tell your team before you switch.' },
  ],
  'account/two-factor': [
    { q: 'What is two-factor authentication?', a: 'A second step at sign-in that protects your account even if your password is compromised.' },
    { q: 'Where do I manage two-factor authentication?', a: 'Under Settings, then Security (/app/settings/security).' },
    { q: 'Which 2FA methods are supported?', a: 'Open Settings, then Security to see the methods available to you.' },
    { q: 'Who should turn on 2FA?', a: 'Every account with admin access. Store any recovery information somewhere safe and offline, and if your team uses SSO, enforce 2FA in your identity provider too.' },
  ],
  'account/data-retention': [
    { q: 'How long are uptime pings kept?', a: 'Uptime pings from monitors are kept for 90 days, then pruned.' },
    { q: 'How long is audit history kept?', a: 'Audit history and resolved-issue trails are kept for the lifetime of the project.' },
    { q: 'When do share links stop working?', a: 'When they expire. You choose the expiry when you create a link; on the Free plan links last 7 days.' },
    { q: 'What happens to data when I delete a project?', a: 'Its audits, issues and history are permanently deleted. This cannot be undone, so export what you need first.' },
    { q: 'How can I keep my own copy?', a: 'Export reports as PDF, JSON or CSV, or use Settings, then Data export (/app/settings/data-export).' },
  ],
  'account/privacy': [
    { q: 'What cookies does Lerixo use?', a: 'First-party cookies only: a single session cookie that keeps you signed in.' },
    { q: 'Can other companies see my data?', a: 'No. Each company workspace is isolated, even for people who belong to several companies.' },
    { q: 'Is my audit data sent to an AI provider?', a: 'Only if you add an AI provider key for summaries or patches. The AI Visual Review module is a separate AI-based module, and its findings are labelled AI-generated.' },
    { q: 'How do I export my data?', a: 'Use Settings, then Data export (/app/settings/data-export).' },
    { q: 'Where are sub-processors listed?', a: 'See the subprocessors page at /legal/subprocessors, or contact us at /contact.' },
  ],
  // ---- Troubleshooting
  'troubleshooting/blocked-crawler': [
    { q: 'How can I tell the crawler is blocked?', a: 'An audit returns few or no crawled pages, or pages show error HTTP statuses.' },
    { q: 'What usually blocks the crawler?', a: 'A firewall or bot-protection service, a login or password wall, geographic or IP restrictions, or the site being down.' },
    { q: 'How do I fix a blocked crawler?', a: 'Check the HTTP status of each crawled page, then run Quick Check or Headers Inspector on the start URL. Add an allow rule in your firewall or bot protection and re-run the audit.' },
    { q: 'How do I identify the crawler?', a: 'Run an audit and look at the requests in your logs from that time. Contact us at /contact if you need details for an allow rule.' },
  ],
  'troubleshooting/timeouts': [
    { q: 'Why do pages time out during an audit?', a: 'Pages that respond very slowly can time out. This is most common on slow servers, very large pages and audits that use Live Browser.' },
    { q: 'What should I check first?', a: 'TTFB on the crawled pages list, page size, and whether Live Browser is enabled.' },
    { q: 'How do I fix timeouts?', a: 'Run Quick Check on the slow page and follow the Performance findings on TTFB, page weight and compression. If only browser runs time out, re-run with Live Browser disabled to confirm.' },
    { q: 'What should I check first when a page times out?', a: 'If the same page keeps timing out, open it in a browser and check how long the server takes to respond.' },
  ],
  'troubleshooting/false-positives': [
    { q: 'Why does an issue flag something intentional?', a: 'Automated checks sometimes flag something that is intentional or does not apply. Every issue includes the evidence that triggered it, so start there.' },
    { q: 'How do I handle a false positive?', a: 'Read the evidence in Issues (/app/issues) and re-check the page with the matching standalone tool. If it genuinely does not apply, set the status to Ignored.' },
    { q: 'What commonly causes false positives?', a: 'Content rendered by JavaScript, which static parsing cannot see (enable Live Browser), and custom search or brand rules that are too strict or out of date.' },
    { q: 'Should I trust AI Visual Review findings?', a: 'They are labelled AI-generated and should be verified before you act on them.' },
  ],
  'troubleshooting/missing-pages': [
    { q: 'Why are some pages missing from an audit?', a: 'The crawler probably could not discover or reach them.' },
    { q: 'What are the common causes?', a: 'The page is not linked or in your sitemap, links are only created by JavaScript, robots.txt or noindex blocks it, or it needs a login or redirects to another domain.' },
    { q: 'How do I get missing pages crawled?', a: 'Run the Sitemap & Robots tool to find blockers and stale sitemaps. Link the page with a normal <a href> link from a crawled page, then re-run the audit.' },
    { q: 'How do I see which pages were covered?', a: 'The crawled pages list shows what each audit covered. If a linked page is still missing, contact us at /contact with its address.' },
  ],
  'troubleshooting/email-delivery': [
    { q: 'Which emails does this article cover?', a: 'Alert emails, digests, team invites and magic links.' },
    { q: 'What should I check first?', a: 'Look in spam, junk and any company quarantine folder, and make sure the email address on your account or invite is correct.' },
    { q: 'How do I check my alert settings?', a: 'Confirm the severities you expect are enabled under Alerts, then Rules (/app/alerts/rules), and review Channels and Digest.' },
    { q: 'What if my company mail filter blocks the emails?', a: 'Find an earlier Lerixo email and ask IT to allow its sender. If you have never received one, contact us at /contact.' },
    { q: 'What if the problem is email from my own domain?', a: 'Run the DNS & email-auth module or the DNS Records tool to check SPF, DKIM and DMARC.' },
  ],
};

/** Every page under /docs (home, articles, module and tool reference). */
export const docsFaqs = (path: string): FaqItem[] => {
  const p = path.length > 1 ? path.replace(/\/+$/, '') : path;
  if (p === '/docs') return DOCS_HOME;
  const [, , group, slug] = p.split('/');
  if (!group || !slug || p.split('/').length !== 4) return [];
  if (group === 'modules') return moduleDocsFaqs(slug);
  if (group === 'tools') return toolDocsFaqs(slug);
  const article = DOC_ARTICLE_FAQS[`${group}/${slug}`];
  if (!article) return [];
  const extra = GROUP_FAQ[group];
  return article.length < 5 && extra ? [...article, extra] : article;
};
