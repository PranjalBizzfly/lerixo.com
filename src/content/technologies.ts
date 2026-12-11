// Tools & technologies behind Website Tester, and how each testing area is covered.
// Every entry is limited to what the product copy (catalog.ts and the original landing page) already states.
// Nothing here is a third-party endorsement: no logos are shown, only names.
import {
  Activity, BarChart3, Bot, Code2, Eye, FileDown, Flame, Gauge, Globe, Link2, Lock, Monitor, Search, Server,
  Share2, Shield, Smartphone, Webhook, type LucideIcon,
} from 'lucide-react';

/** integrated = on by default, optional = off by default, you switch it on · requires-key = needs your own API key */
export type TechStatus = 'integrated' | 'optional' | 'requires-key';

export const TECH_STATUS_META: Record<TechStatus, { label: string; tone: 'good' | 'info' | 'warn'; text: string }> = {
  integrated: { label: 'Integrated', tone: 'good', text: 'Built in and on by default.' },
  optional: { label: 'Optional', tone: 'info', text: 'Built in, off by default. Switch it on per project.' },
  'requires-key': { label: 'Needs your key', tone: 'warn', text: 'Works once you add your own API key.' },
};

export type TechCategory =
  | 'Performance & speed' | 'SEO analysis' | 'Security inspection' | 'Accessibility'
  | 'Browser automation' | 'Visual review' | 'Reporting & analytics';

export type Technology = {
  name: string;
  icon: LucideIcon;
  category: TechCategory;
  usedFor: string;
  howWeUseIt: string;
  modules: string[]; // module slugs (see catalog.ts)
  tools?: string[];  // standalone tool slugs
  advantages: string[];
  status: TechStatus;
};

export const TECH_CATEGORIES: TechCategory[] = [
  'Performance & speed', 'SEO analysis', 'Security inspection', 'Accessibility', 'Browser automation', 'Visual review', 'Reporting & analytics',
];

export const TECHNOLOGIES: Technology[] = [
  {
    name: 'Google PageSpeed Insights (Lighthouse)', icon: Flame, category: 'Performance & speed', status: 'integrated',
    usedFor: "Google's own Lighthouse run of a page.",
    howWeUseIt: 'Runs Lighthouse through Google and brings the Core Web Vitals and improvement opportunities into your audit.',
    modules: ['pagespeed'],
    advantages: ['Same engine Google uses', 'Core Web Vitals in the same report as every other finding'],
  },
  {
    name: 'GTmetrix API', icon: BarChart3, category: 'Performance & speed', status: 'requires-key',
    usedFor: 'A Lighthouse performance score plus LCP, FCP, TBT and CLS.',
    howWeUseIt: 'When you add your GTmetrix API key, each audit requests a GTmetrix test and records the scores.',
    modules: ['gtmetrix'],
    advantages: ['A second, independent performance measurement', 'Uses your own GTmetrix account'],
  },
  {
    name: 'Static HTML parser', icon: Gauge, category: 'Performance & speed', status: 'integrated',
    usedFor: 'Fast checks on the HTML and response of each page, without a browser.',
    howWeUseIt: '19 of the 20 modules read the fetched page with a fast static parser, so audits finish in seconds.',
    modules: ['performance', 'seo', 'accessibility', 'grammar', 'content', 'functional', 'visual', 'tracking', 'customSearch', 'technical', 'brand', 'wordpress', 'nextjs', 'hostedPlatform'],
    advantages: ['Audits finish in seconds', 'No browser needed for most checks'],
  },
  {
    name: 'Website Tester SEO checks', icon: Search, category: 'SEO analysis', status: 'integrated',
    usedFor: 'Titles, meta descriptions, canonical tags, Open Graph, sitemap and image alt text.',
    howWeUseIt: 'The SEO module checks every audited page. The Schema Validator and Sitemap & Robots tools check a single URL.',
    modules: ['seo', 'content'], tools: ['schema-validator', 'sitemap-robots'],
    advantages: ['Runs on every audited page', 'Findings grouped by severity'],
  },
  {
    name: 'HTTP response headers', icon: Shield, category: 'Security inspection', status: 'integrated',
    usedFor: 'Security headers, CORS settings and cookie flags.',
    howWeUseIt: 'Reads the headers your server sends back and reports the ones that are missing or weak.',
    modules: ['security', 'technical'], tools: ['headers-inspector'],
    advantages: ['No setup on your side', 'Plain-language fix for each header'],
  },
  {
    name: 'TLS certificate inspection', icon: Lock, category: 'Security inspection', status: 'integrated',
    usedFor: 'Certificate chain, expiry date, protocol, cipher and subject alternative names.',
    howWeUseIt: 'Connects over HTTPS and reads the certificate the site presents.',
    modules: ['security'], tools: ['ssl-tls'],
    advantages: ['Catch expiring certificates early', 'Spot weak protocols'],
  },
  {
    name: 'DNS lookups', icon: Server, category: 'Security inspection', status: 'integrated',
    usedFor: 'A, AAAA, MX, NS, TXT and CNAME records, plus SPF, DMARC and DKIM.',
    howWeUseIt: 'Queries public DNS for your domain and checks the email-authentication records.',
    modules: ['dns'], tools: ['dns-records'],
    advantages: ['Find email-spoofing gaps', 'See every record in one place'],
  },
  {
    name: 'Accessibility checks (WCAG basics)', icon: Eye, category: 'Accessibility', status: 'integrated',
    usedFor: 'Image alternative text, form field labels, document language and heading structure.',
    howWeUseIt: 'Reads the page markup and flags the elements that are missing what assistive technology needs.',
    modules: ['accessibility'],
    advantages: ['Covers common WCAG basics', 'Points at the exact element'],
  },
  {
    name: 'Playwright (headless Chromium)', icon: Monitor, category: 'Browser automation', status: 'optional',
    usedFor: 'A real browser run: JavaScript console errors, Core Web Vitals and mobile tap-target sizes.',
    howWeUseIt: 'The Live browser module loads the page in headless Chromium. It is off by default.',
    modules: ['browser'],
    advantages: ['Sees what JavaScript renders', 'Catches console errors a parser cannot'],
  },
  {
    name: 'HTTP link checks', icon: Link2, category: 'Browser automation', status: 'integrated',
    usedFor: 'Checking that links work: OK, redirect, slow or broken.',
    howWeUseIt: 'The Link Checker tool checks up to 60 links on a page with HEAD requests, and the Functional & UX module flags broken calls to action.',
    modules: ['functional'], tools: ['link-checker'],
    advantages: ['Find dead links before visitors do', 'Redirects and slow links listed separately'],
  },
  {
    name: 'Tracking pixel detection', icon: Activity, category: 'Reporting & analytics', status: 'integrated',
    usedFor: 'GTM, GA4, Meta Pixel, Clarity, Tawk and Hotjar, installed and matching your IDs.',
    howWeUseIt: 'The Tracking module and the Pixel Verifier tool (24 pixels) look for analytics and ad tags on the page.',
    modules: ['tracking'], tools: ['pixel-verifier'],
    advantages: ['Confirm analytics is installed after a release', 'Catch wrong container IDs'],
  },
  {
    name: 'AI Visual Review', icon: Eye, category: 'Visual review', status: 'integrated',
    usedFor: 'An AI look at the rendered page: icon legibility over photos, visual density and hierarchy.',
    howWeUseIt: 'Runs as an audit module, on by default. Its findings are labelled as AI-generated.',
    modules: ['visualReview'],
    advantages: ['Spots visual problems that fixed rules cannot', 'Clearly labelled, so you know what to double-check'],
  },
  {
    name: 'AI summaries & code patches (your provider)', icon: Bot, category: 'Reporting & analytics', status: 'requires-key',
    usedFor: 'AI-written executive summaries and per-issue code patches.',
    howWeUseIt: 'Optional. Bring your own API key for OpenAI, Anthropic, Google Gemini, xAI Grok, Mistral, DeepSeek, Groq or OpenRouter. Every check works without it.',
    modules: [],
    advantages: ['Summaries for non-technical readers', 'A suggested patch next to each issue'],
  },
  {
    name: 'Report exports', icon: FileDown, category: 'Reporting & analytics', status: 'integrated',
    usedFor: 'PDF, JSON and CSV exports of an audit.',
    howWeUseIt: 'Export any audit from the workspace. Plan limits apply (see pricing).',
    modules: [],
    advantages: ['Hand a PDF to a client', 'Feed JSON or CSV into your own tools'],
  },
  {
    name: 'Signed share links', icon: Share2, category: 'Reporting & analytics', status: 'integrated',
    usedFor: 'Public read-only report links with an expiry date.',
    howWeUseIt: 'Generate a signed link for any audit. People can open it without an account.',
    modules: [],
    advantages: ['No login needed for clients', 'Links expire automatically'],
  },
  {
    name: 'REST API & HMAC webhooks', icon: Webhook, category: 'Reporting & analytics', status: 'integrated',
    usedFor: 'Starting audits from CI/CD and receiving signed events.',
    howWeUseIt: 'Scoped company API keys start audits, and HMAC-SHA256 signed webhooks report new regressions.',
    modules: [],
    advantages: ['Audit on every deploy', 'Verify every webhook signature'],
  },
];

// ------------------------------------------------------------------ testing coverage
/** available = covered by an existing module or tool · partial = some of it is covered · not-offered = no module does this today */
export type CoverageStatus = 'available' | 'partial' | 'not-offered';

export const COVERAGE_STATUS_META: Record<CoverageStatus, { label: string; tone: 'good' | 'warn' | 'neutral' }> = {
  available: { label: 'Available', tone: 'good' },
  partial: { label: 'Partly covered', tone: 'warn' },
  'not-offered': { label: 'Not offered', tone: 'neutral' },
};

export type TestingArea = {
  id: string;
  name: string;
  icon: LucideIcon;
  status: CoverageStatus;
  summary: string;
  points: { q: string; a: string }[];
  modules: string[];
  tools: string[];
  limits?: string;
};

export const TESTING_AREAS: TestingArea[] = [
  {
    id: 'performance', name: 'Performance testing', icon: Gauge, status: 'available',
    summary: 'How fast pages respond and load, and what is slowing them down.',
    points: [
      { q: 'How is loading performance evaluated?', a: 'The Performance module measures time to first byte, total page weight and image bytes from the fetched page. PageSpeed Insights adds Google\'s Lighthouse run, and GTmetrix (with your key) adds a second measurement.' },
      { q: 'Which metrics are checked?', a: 'TTFB, page weight, render-blocking resources, image bytes, text compression, and the Core Web Vitals reported by Lighthouse: LCP, FCP, TBT and CLS.' },
      { q: 'How are slow elements identified?', a: 'Render-blocking resources and heavy images are listed individually, and Lighthouse opportunities name the resources to fix.' },
      { q: 'How do I improve the results?', a: 'Each finding has a severity and a suggested fix. Start with Critical and Major, re-run the audit, and compare the two runs.' },
    ],
    modules: ['performance', 'pagespeed', 'gtmetrix', 'browser'], tools: ['quick-check'],
  },
  {
    id: 'seo', name: 'SEO testing', icon: Search, status: 'available',
    summary: 'Whether search engines can read, understand and show your pages well.',
    points: [
      { q: 'How are titles and meta descriptions checked?', a: 'The SEO module reads each page\'s <title> and meta description and reports missing ones. The Content module reports duplicate titles across the site.' },
      { q: 'How are headings and image alt text inspected?', a: 'Image alt text is checked by the SEO and Accessibility modules, and heading structure by the Accessibility module.' },
      { q: 'How are SEO issues identified?', a: 'Canonical tags, Open Graph tags and sitemap presence are checked too. The Sitemap & Robots tool finds indexing blockers, and the Schema Validator checks structured data.' },
      { q: 'How can I improve visibility?', a: 'Fix missing titles and descriptions first, then canonical and indexing problems. The fix text on each finding says what to change.' },
    ],
    modules: ['seo', 'content', 'accessibility'], tools: ['schema-validator', 'sitemap-robots'],
  },
  {
    id: 'security', name: 'Security checks', icon: Shield, status: 'available',
    summary: 'Configuration checks on HTTPS, headers, exposed paths and email authentication.',
    points: [
      { q: 'What security checks are performed?', a: 'SSL certificate, security headers, exposed sensitive paths, secrets leaked in page source, mixed content and unsafe target="_blank" links. Platform modules add WordPress-specific and Next.js-specific checks.' },
      { q: 'How are HTTPS and headers inspected?', a: 'The certificate is read over HTTPS (chain, expiry, protocol, cipher) and the response headers are compared with recommended security headers.' },
      { q: 'How are findings categorised?', a: 'Every finding gets one of five severities: Critical, Major, Warning, Notice or Suggestion.' },
      { q: 'What should I do after a finding?', a: 'Follow the fix on the finding, assign it to a teammate, then re-run the audit to confirm it is resolved.' },
    ],
    modules: ['security', 'technical', 'dns', 'wordpress', 'nextjs'], tools: ['headers-inspector', 'ssl-tls', 'dns-records'],
    limits: 'These are configuration checks. Website Tester does not perform penetration testing or in-depth vulnerability scanning.',
  },
  {
    id: 'accessibility', name: 'Accessibility testing', icon: Eye, status: 'partial',
    summary: 'Common WCAG basics that block people using assistive technology.',
    points: [
      { q: 'How are issues identified?', a: 'The Accessibility module reads the page markup and flags missing alternative text, missing form labels, a missing document language and broken heading structure.' },
      { q: 'Is colour contrast checked?', a: 'Not by the current modules. Contrast is not in the published list of checks.' },
      { q: 'How do the findings help?', a: 'Each one points at the element to fix, so screen-reader and keyboard users get a usable page.' },
    ],
    modules: ['accessibility', 'visual'], tools: [],
    limits: 'Covers WCAG basics only. It is not a full WCAG conformance audit, and there is no colour-contrast check.',
  },
  {
    id: 'responsive', name: 'Responsive testing', icon: Smartphone, status: 'partial',
    summary: 'How pages behave on small screens.',
    points: [
      { q: 'How are screen sizes evaluated?', a: 'With Live browser switched on, mobile tap-target sizes are measured in headless Chromium. Sticky header behaviour is checked by the Visual & design module.' },
      { q: 'Are mobile, tablet and desktop layouts compared?', a: 'No. There is no multi-viewport layout comparison or screenshot set today.' },
      { q: 'Are overflow and layout issues highlighted?', a: 'Horizontal overflow detection is not in the published list of checks.' },
    ],
    modules: ['browser', 'visual'], tools: [],
    limits: 'Only tap-target sizes and sticky-header behaviour are checked. Full multi-device layout testing is not offered.',
  },
  {
    id: 'links', name: 'Broken link testing', icon: Link2, status: 'available',
    summary: 'Links and calls to action that lead nowhere.',
    points: [
      { q: 'How are links checked?', a: 'The Link Checker tool checks up to 60 links on a page (internal and external) and sorts them into OK, redirect, slow and broken.' },
      { q: 'How are broken links identified?', a: 'A link that fails or returns an error status is reported as broken. The Functional & UX module also flags broken calls to action during an audit.' },
      { q: 'How do I find and fix them?', a: 'Each broken link is listed with its URL, so you can update or remove it and re-check.' },
    ],
    modules: ['functional'], tools: ['link-checker'],
    limits: 'The Link Checker covers up to 60 links per run.',
  },
  {
    id: 'browsers', name: 'Browser compatibility', icon: Globe, status: 'not-offered',
    summary: 'Rendering differences between browsers.',
    points: [
      { q: 'Which browsers are supported?', a: 'Real-browser checks run in headless Chromium only (Live browser, via Playwright). Firefox and Safari are not tested.' },
      { q: 'Are browser-specific rendering problems identified?', a: 'No. Cross-browser comparison is not part of the product today.' },
    ],
    modules: ['browser'], tools: [],
    limits: 'No cross-browser testing. Chromium is the only browser engine used.',
  },
  {
    id: 'visual', name: 'Visual testing', icon: Code2, status: 'partial',
    summary: 'Design problems on the rendered page.',
    points: [
      { q: 'How are visual problems detected?', a: 'Visual & design checks clickable elements that are not buttons, favicon sizes, sticky headers and dark mode. AI Visual Review inspects the rendered page for icon legibility, density and hierarchy.' },
      { q: 'Are screenshots compared between runs?', a: 'No. Screenshot comparison (visual regression) is not offered today.' },
      { q: 'How can I spot unexpected UI changes?', a: 'Compare two audits of the same project to see which findings are new.' },
    ],
    modules: ['visual', 'visualReview', 'brand'], tools: [],
    limits: 'No pixel or screenshot diffing. AI findings are labelled as AI-generated.',
  },
];

export const techForModule = (slug: string) => TECHNOLOGIES.filter((t) => t.modules.includes(slug));
