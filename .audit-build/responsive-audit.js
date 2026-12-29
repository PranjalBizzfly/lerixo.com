import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Zap, Search, Eye, FileText, BookOpen, MousePointerClick, LayoutDashboard, Activity, Terminal, Code2, ShieldCheck, Sparkles, Monitor, Server, BarChart3, Flame, Globe, Cpu, Box, Shield, FileCode, Link2, Lock } from "lucide-react";
const MODULES = [
  {
    slug: "performance",
    name: "Performance",
    category: "Core & UX",
    icon: Zap,
    defaultEnabled: true,
    desc: "TTFB, page weight, render-blocking, image bytes, compression.",
    checks: ["Time to first byte (TTFB)", "Total page weight", "Render-blocking resources", "Image bytes per page", "Text compression"]
  },
  {
    slug: "seo",
    name: "SEO",
    category: "Core & UX",
    icon: Search,
    defaultEnabled: true,
    desc: "Titles, meta, canonical, Open Graph, sitemap, alt text.",
    checks: ["Page titles", "Meta descriptions", "Canonical tags", "Open Graph tags", "Sitemap presence", "Image alt text"]
  },
  {
    slug: "accessibility",
    name: "Accessibility",
    category: "Core & UX",
    icon: Eye,
    defaultEnabled: true,
    desc: "WCAG basics: alt text, labels, language, structure.",
    checks: ["Image alternative text", "Form field labels", "Document language", "Heading structure"]
  },
  {
    slug: "grammar",
    name: "Grammar",
    category: "Core & UX",
    icon: FileText,
    defaultEnabled: true,
    desc: "Typos, double spaces, weak CTAs, lorem ipsum.",
    checks: ["Spelling mistakes", "Double spaces", "Weak calls to action", "Leftover lorem ipsum"]
  },
  {
    slug: "content",
    name: "Content",
    category: "Core & UX",
    icon: BookOpen,
    defaultEnabled: true,
    desc: "UK/US spelling mixes, duplicate titles, brand casing, date formats.",
    checks: ["UK / US spelling mixed on one site", "Duplicate page titles", "Brand name casing", "Inconsistent date formats"]
  },
  {
    slug: "functional",
    name: "Functional & UX",
    category: "Core & UX",
    icon: MousePointerClick,
    defaultEnabled: true,
    desc: 'Broken CTAs, missing legal links, email fields without type="email".',
    checks: ["Broken calls to action", "Missing legal links", 'Email fields without type="email"']
  },
  {
    slug: "visual",
    name: "Visual & design",
    category: "Core & UX",
    icon: LayoutDashboard,
    defaultEnabled: true,
    desc: "Clickable non-buttons, favicon sizes, sticky header, dark mode.",
    checks: ["Clickable elements that are not buttons or links", "Favicon sizes", "Sticky header behaviour", "Dark-mode support"]
  },
  {
    slug: "tracking",
    name: "Tracking",
    category: "Integrations & AI",
    icon: Activity,
    defaultEnabled: true,
    desc: "GTM, GA4, Meta Pixel, Clarity, Tawk, Hotjar: installed and matching.",
    checks: ["Google Tag Manager", "Google Analytics 4", "Meta Pixel", "Microsoft Clarity", "Tawk", "Hotjar", "IDs match your expected configuration"]
  },
  {
    slug: "customSearch",
    name: "Custom search",
    category: "Technical & Security",
    icon: Terminal,
    defaultEnabled: true,
    desc: "Checks your real email, phone, address and social links, plus custom regex rules and the footer year.",
    checks: ["Contact email present", "Phone number present", "Postal address present", "Social profile links", "Custom regex rules", "Footer copyright year"]
  },
  {
    slug: "technical",
    name: "Technical hygiene",
    category: "Technical & Security",
    icon: Code2,
    defaultEnabled: true,
    desc: "target=_blank, deprecated tags, mixed content, headers.",
    checks: ['Unsafe target="_blank" links', "Deprecated HTML tags", "Mixed content", "Response headers"]
  },
  {
    slug: "security",
    name: "Security",
    category: "Technical & Security",
    icon: ShieldCheck,
    defaultEnabled: true,
    desc: "SSL, headers, sensitive paths, leaked secrets.",
    checks: ["SSL certificate", "Security headers", "Exposed sensitive paths", "Leaked secrets in page source"]
  },
  {
    slug: "brand",
    name: "Brand consistency",
    category: "Core & UX",
    icon: Sparkles,
    defaultEnabled: true,
    desc: "Primary and secondary hex colours and font on every audited page.",
    checks: ["Primary brand colour", "Secondary brand colour", "Brand font on every audited page"]
  },
  {
    slug: "browser",
    name: "Live browser",
    category: "Technical & Security",
    icon: Monitor,
    defaultEnabled: false,
    desc: "Optional Playwright engine: JS errors, Web Vitals, mobile tap targets.",
    checks: ["JavaScript console errors", "Core Web Vitals in a real browser", "Mobile tap-target sizes"],
    note: "Runs headless Chromium via Playwright. Off by default."
  },
  {
    slug: "dns",
    name: "DNS & email-auth",
    category: "Technical & Security",
    icon: Server,
    defaultEnabled: true,
    desc: "A, MX and NS records, SPF, DMARC, DKIM.",
    checks: ["A records", "MX records", "NS records", "SPF", "DMARC", "DKIM"]
  },
  {
    slug: "gtmetrix",
    name: "GTmetrix",
    category: "Integrations & AI",
    icon: BarChart3,
    defaultEnabled: false,
    desc: "Real Lighthouse performance and Web Vitals (LCP, FCP, TBT, CLS) via the GTmetrix API.",
    checks: ["Lighthouse performance score", "Largest Contentful Paint (LCP)", "First Contentful Paint (FCP)", "Total Blocking Time (TBT)", "Cumulative Layout Shift (CLS)"],
    note: "Requires a GTmetrix API key. Off by default."
  },
  {
    slug: "pagespeed",
    name: "PageSpeed Insights",
    category: "Integrations & AI",
    icon: Flame,
    defaultEnabled: true,
    desc: "Google's own Lighthouse run: Core Web Vitals and improvement opportunities.",
    checks: ["Lighthouse run by Google", "Core Web Vitals", "Improvement opportunities"]
  },
  {
    slug: "wordpress",
    name: "WordPress",
    category: "Integrations & AI",
    icon: Globe,
    defaultEnabled: true,
    desc: "Runs on WordPress sites: exposed wp-config backups, version disclosure, xmlrpc.php, REST API user enumeration.",
    checks: ["Exposed wp-config backups", "WordPress version disclosure", "xmlrpc.php exposure", "REST API user enumeration"],
    note: "Only runs when WordPress is detected."
  },
  {
    slug: "nextjs",
    name: "Next.js",
    category: "Integrations & AI",
    icon: Cpu,
    defaultEnabled: true,
    desc: "Runs on Next.js sites: dev build in production, exposed source maps, images bypassing next/image.",
    checks: ["Development build served in production", "Exposed source maps", "Images bypassing next/image"],
    note: "Only runs when Next.js is detected."
  },
  {
    slug: "hostedPlatform",
    name: "Hosted site builders",
    category: "Integrations & AI",
    icon: Box,
    defaultEnabled: true,
    desc: "Shopify, Wix, Squarespace and Webflow: platform address, canonical and password wall checks.",
    checks: ["Platform default address still reachable", "Canonical points at your domain", "Password wall left switched on"],
    note: "Only runs on Shopify, Wix, Squarespace and Webflow sites."
  },
  {
    slug: "visualReview",
    name: "AI Visual Review",
    category: "Integrations & AI",
    icon: Sparkles,
    defaultEnabled: true,
    desc: "AI inspects the rendered page: icon legibility over photos, visual density and hierarchy (labelled AI-generated).",
    checks: ["Icon legibility over photos", "Visual density", "Visual hierarchy"],
    note: "Findings are labelled as AI-generated."
  }
];
const TOOLS = [
  {
    slug: "quick-check",
    name: "Quick Check",
    desc: "An audit of any URL in under 30 seconds.",
    badge: "Popular",
    icon: Zap,
    checks: ["Response time", "Page weight", "Trackers found", "Top findings by severity"]
  },
  {
    slug: "pixel-verifier",
    name: "Pixel Verifier",
    desc: "Detect 24 analytics and ad pixels.",
    badge: "24 Trackers",
    icon: Activity,
    checks: ["Installed analytics and ad pixels", "Pixel / container IDs", "Whether each pixel fired"]
  },
  {
    slug: "headers-inspector",
    name: "Headers Inspector",
    desc: "Security headers, CORS settings and cookie flags.",
    badge: "Security",
    icon: Shield,
    checks: ["Security headers", "CORS settings", "Cookie flags"]
  },
  {
    slug: "schema-validator",
    name: "Schema Validator",
    desc: "JSON-LD, Microdata, Open Graph and X card tags.",
    badge: "Rich Snippets",
    icon: FileCode,
    checks: ["JSON-LD", "Microdata", "Open Graph tags", "X (Twitter) card tags"]
  },
  {
    slug: "sitemap-robots",
    name: "Sitemap & Robots",
    desc: "Robots groups, sitemap freshness and indexing blockers.",
    badge: "Crawlability",
    icon: Globe,
    checks: ["robots.txt groups", "Sitemap freshness", "Indexing blockers"]
  },
  {
    slug: "link-checker",
    name: "Link Checker",
    desc: "Check 60 links and sort them into OK, redirect, slow or broken.",
    badge: "60 Links",
    icon: Link2,
    checks: ["OK links", "Redirects", "Slow links", "Broken links"]
  },
  {
    slug: "ssl-tls",
    name: "SSL / TLS",
    desc: "Certificate chain, expiry, protocol, cipher and SAN.",
    badge: "Cert Chain",
    icon: Lock,
    checks: ["Certificate chain", "Expiry date", "Protocol version", "Cipher", "Subject alternative names"]
  },
  {
    slug: "dns-records",
    name: "DNS Records",
    desc: "A, AAAA, MX, TXT, NS and CNAME records, plus SPF and DMARC checks.",
    badge: "Email Auth",
    icon: Server,
    checks: ["A / AAAA records", "MX records", "TXT records", "NS records", "CNAME records", "SPF and DMARC"]
  }
];
const SEVERITIES = ["critical", "major", "warning", "notice", "suggestion"];
const SEVERITY_META = {
  critical: { label: "Critical", desc: "Breaks user flow, availability or SEO ranking. Fix today.", color: "text-rose-700 dark:text-rose-300", bg: "bg-rose-50 dark:bg-rose-500/15", border: "border-rose-200 dark:border-rose-400/30", dot: "bg-rose-600" },
  major: { label: "Major", desc: "Significant impact. Fix this sprint.", color: "text-orange-700 dark:text-orange-300", bg: "bg-orange-50 dark:bg-orange-500/15", border: "border-orange-200 dark:border-orange-400/30", dot: "bg-orange-600" },
  warning: { label: "Warning", desc: "Should fix soon. Not blocking.", color: "text-amber-800 dark:text-amber-300", bg: "bg-amber-50 dark:bg-amber-500/15", border: "border-amber-200 dark:border-amber-400/30", dot: "bg-amber-500" },
  notice: { label: "Notice", desc: "Best-practice nudge.", color: "text-sky-700 dark:text-sky-300", bg: "bg-sky-50 dark:bg-sky-500/15", border: "border-sky-200 dark:border-sky-400/30", dot: "bg-sky-600" },
  suggestion: { label: "Suggestion", desc: "Optional polish.", color: "text-emerald-800 dark:text-emerald-300", bg: "bg-emerald-50 dark:bg-emerald-500/15", border: "border-emerald-200 dark:border-emerald-400/30", dot: "bg-emerald-600" }
};
const AI_PROVIDERS = ["OpenAI", "Anthropic", "Google Gemini", "xAI Grok", "Mistral", "DeepSeek", "Groq", "OpenRouter"];
const ARCH_NEW_PAGES = [
  // About us
  ["/about/our-story", "Our story", "Company"],
  ["/about/mission-vision", "Mission and vision", "Company"],
  ["/about/values", "Our values", "Company"],
  ["/about/leadership", "Leadership", "Company"],
  ["/about/team", "Our team", "Company"],
  ["/about/locations", "Locations", "Company"],
  // Offerings
  ["/products", "Products", "Product"],
  ["/services", "Services", "Product"],
  ["/solutions", "Solutions", "Solutions"],
  ["/industries", "Industries", "Solutions"],
  // Customers
  ["/case-studies", "Case studies", "Company"],
  ["/testimonials", "Testimonials", "Company"],
  ["/success-stories", "Success stories", "Company"],
  // Resources
  ["/insights", "Insights", "Resources"],
  ["/guides", "Guides", "Resources"],
  ["/research-reports", "Research reports", "Resources"],
  ["/whitepapers", "Whitepapers", "Resources"],
  ["/webinars", "Webinars", "Resources"],
  ["/events", "Events", "Resources"],
  // Business
  ["/partners/become-a-partner", "Become a partner", "Business"],
  ["/partners/find-a-partner", "Find a partner", "Business"],
  ["/vendors", "Vendors", "Business"],
  ["/vendors/become-a-vendor", "Become a vendor", "Business"],
  ["/vendors/requirements", "Vendor requirements", "Business"],
  ["/vendors/policies", "Vendor policies", "Business"],
  ["/affiliates", "Affiliate programme", "Business"],
  ["/affiliates/join", "Join the affiliate programme", "Business"],
  ["/affiliates/terms", "Affiliate terms", "Business"],
  // Corporate
  ["/news", "News", "Company"],
  ["/media", "Media", "Company"],
  ["/investors", "Investors", "Company"],
  ["/sustainability", "Sustainability", "Company"],
  ["/esg", "ESG", "Company"],
  ["/csr", "Corporate social responsibility", "Company"],
  ["/governance", "Governance", "Company"],
  // Trust and security
  ["/trust", "Trust centre", "Trust"],
  ["/trust/security", "Security practices", "Trust"],
  ["/trust/privacy", "Privacy practices", "Trust"],
  ["/trust/compliance", "Compliance", "Trust"],
  ["/trust/certifications", "Certifications", "Trust"],
  // Engagement and reporting
  ["/feedback", "Feedback", "Support"],
  ["/feedback/complaints", "Complaints", "Support"],
  ["/speak-up", "Speak up", "Support"],
  ["/speak-up/anonymous-report", "Anonymous report", "Support"],
  ["/speak-up/ethics", "Ethics concerns", "Support"],
  ["/speak-up/workplace", "Workplace concerns", "Support"],
  ["/speak-up/whistleblower", "Whistleblower reporting", "Support"],
  // Support and contact
  ["/support", "Support", "Support"],
  ["/support/help-centre", "Help centre", "Support"],
  ["/support/contact", "Contact support", "Support"],
  ["/contact/sales", "Contact sales", "Support"],
  ["/contact/media", "Media enquiries", "Support"],
  ["/contact/partners", "Partnership enquiries", "Support"],
  ["/contact/locations", "Office locations", "Support"],
  // Legal
  ["/legal", "Legal", "Legal"],
  ["/legal/accessibility", "Accessibility statement", "Legal"],
  ["/legal/notices", "Legal notices", "Legal"],
  ["/legal/disclaimer", "Disclaimer", "Legal"],
  ["/legal/licenses", "Licences", "Legal"],
  // Ecosystem pages (stand-ins for the subdomains in sections 2 to 4)
  ["/academy", "Academy", "Ecosystem"],
  ["/resellers", "Resellers", "Ecosystem"],
  ["/marketplace", "Marketplace", "Ecosystem"],
  ["/procurement", "Procurement", "Ecosystem"],
  ["/developers", "Developers", "Ecosystem"],
  ["/sandbox", "Sandbox", "Ecosystem"],
  ["/labs", "Labs", "Ecosystem"]
];
const DEALS_PATH = "/pricing/deals_and_offers";
const DEALS_TITLE = "Deals & Offers";
const DEALS = [
  {
    slug: "christmas_offer",
    title: "Christmas Offer",
    name: "Christmas",
    badge: "Christmas",
    scene: "gift",
    startsAt: "2026-12-01T00:00:00Z",
    endsAt: "2026-12-31T00:00:00Z",
    discount: null,
    plan: "Pro",
    headline: "A website that works while you are on holiday.",
    summary: "December brings more visitors, more last-minute edits and fewer people at their desks. Check the pages that matter, then let alerts watch the rest.",
    deliverables: [
      { title: "Gift guide links", text: "Link Checker sorts up to 60 links into OK, redirect, slow or broken.", icon: "link", to: "/tools/link-checker", plan: "Free" },
      { title: "Certificate expiry", text: "The SSL / TLS tool shows when your certificate runs out, before visitors see a warning.", icon: "lock", to: "/tools/ssl-tls", plan: "Free" },
      { title: "Alerts while you are away", text: "Severity alerts and a daily digest bring problems to you.", icon: "bell", to: "/alerts", plan: "Pro" },
      { title: "Quick page check", text: "Response time, page weight and the top findings for any URL.", icon: "zap", to: "/tools/quick-check", plan: "Free" }
    ],
    faqs: [
      { q: "How can I find out about problems while the office is closed?", a: "Severity alerts and a daily digest, listed on the Pro plan, send problems to you instead of waiting for someone to look." },
      { q: "What happens if my certificate expires over Christmas?", a: "Visitors would see a browser warning and many would leave. Check the expiry date now with the free SSL / TLS tool." },
      { q: "Can I give Lerixo as a gift?", a: "Gift subscriptions are not a published option. You can share a report with someone using a share link instead." }
    ],
    cta: { label: "Start free", to: "/signup" },
    closing: { title: "Check your site before you switch off", text: "The Free plan includes 1 project, 10 audits a month and all 8 standalone tools." }
  },
  {
    slug: "new_year_offer",
    title: "New Year Offer",
    name: "New Year",
    badge: "New Year",
    scene: "calendar",
    startsAt: "2026-12-31T00:00:00Z",
    endsAt: "2027-01-08T00:00:00Z",
    discount: null,
    plan: "Pro",
    headline: "A website resolution you can keep.",
    summary: "Most website resolutions fail because someone has to remember to check. Set a baseline in January, then let scheduled audits do the remembering.",
    deliverables: [
      { title: "Set a baseline", text: "Run your first audit and compare every later audit against it.", icon: "chart", to: "/docs/getting-started/first-audit" },
      { title: "Make it regular", text: "Scheduled audits run on their own, so the habit does not depend on memory.", icon: "repeat", to: "/docs/guides/scheduled-audits" },
      { title: "Update the footer year", text: "The Custom search module checks your copyright year, which is easy to forget in January.", icon: "clock", to: "/modules/customSearch", plan: "Pro" }
    ],
    faqs: [
      { q: "What is a good first check for the new year?", a: "Run a full audit to set a baseline, then fix the critical issues first. Do not forget the copyright year in your footer." },
      { q: "How do I make website checks a regular habit?", a: "Use scheduled audits so checks run on their own. The scheduled audits guide in the docs explains how to set one up." },
      { q: "Can I start free and upgrade later in the year?", a: "Yes. You can move from Free to Pro or Enterprise whenever you need more projects, audits or features." }
    ],
    cta: { label: "Create your account", to: "/signup" },
    closing: { title: "Start the year with a baseline audit", text: "Free includes 1 project and 10 audits a month at no cost." }
  },
  {
    slug: "valentines_day_offer",
    title: "Valentine’s Day Offer",
    name: "Valentine’s Day",
    badge: "Valentine’s Day",
    scene: "envelope",
    startsAt: "2027-02-08T00:00:00Z",
    endsAt: "2027-02-15T00:00:00Z",
    discount: null,
    plan: "Pro",
    headline: "Show your website some love.",
    summary: "Gift shops, florists and restaurants get a short, sharp rush around 14 February. Booking forms, order buttons and contact details have to be right first time.",
    deliverables: [
      { title: "Contact details", text: "The Custom search module checks for your real email, phone, address and social links.", icon: "phone", to: "/modules/customSearch", plan: "Pro" },
      { title: "Booking and order buttons", text: "The Functional & UX module finds broken calls to action.", icon: "cursor", to: "/modules/functional", plan: "Pro" },
      { title: "Gift and menu pages", text: "Quick Check shows how heavy a page is and how fast it responds.", icon: "zap", to: "/tools/quick-check", plan: "Free" }
    ],
    faqs: [
      { q: "My business is busiest in February. What matters most?", a: "Booking and order buttons that work, contact details that are correct and pages that load quickly on mobile. Fix those before anything else." },
      { q: "Can Lerixo check my contact details are correct?", a: "The Custom search module, part of the 20 audit modules listed on Pro, checks for your real email, phone, address and social links." },
      { q: "Is the Free plan enough for one small shop?", a: "For occasional checks on one site, often yes. Free covers 1 project and 10 audits a month, and Pro adds the full set of audit modules." }
    ],
    cta: { label: "Create a free account", to: "/signup" },
    closing: { title: "Make sure customers can reach you", text: "Start free with 1 project and 10 audits a month." }
  },
  {
    slug: "easter_offer",
    title: "Easter Offer",
    name: "Easter",
    badge: "Easter",
    scene: "tickets",
    startsAt: "2027-03-22T00:00:00Z",
    endsAt: "2027-03-30T00:00:00Z",
    discount: null,
    plan: "Pro",
    headline: "Launch the campaign, then enjoy the long weekend.",
    summary: "Easter often means a landing page, a newsletter and a four-day weekend. Check all three before the break.",
    deliverables: [
      { title: "Campaign landing pages", text: "Link Checker confirms every link on the page goes somewhere.", icon: "link", to: "/tools/link-checker", plan: "Free" },
      { title: "Newsletter deliverability", text: "DNS Records checks SPF and DMARC before the Easter email goes out.", icon: "server", to: "/tools/dns-records", plan: "Free" },
      { title: "Social previews", text: "Schema Validator shows your Open Graph and X card tags, so shared links look right.", icon: "share", to: "/tools/schema-validator", plan: "Free" }
    ],
    faqs: [
      { q: "How can I check how my Easter page looks when shared?", a: "Run Schema Validator on the page. It reports your Open Graph and X card tags, which control the preview on social networks." },
      { q: "Can a marketing team share results without everyone signing up?", a: "Yes. Reports can be shared with a link, and on the Free plan share links last 7 days." },
      { q: "Do I need a paid plan to check one landing page?", a: "No. The standalone tools are included on the Free plan and work on any public URL." }
    ],
    cta: { label: "Sign up free", to: "/signup" },
    closing: { title: "Check your Easter campaign", text: "The Free plan costs nothing and includes all 8 standalone tools." }
  }
];
const dealPath = (d) => `${DEALS_PATH}/${d.slug}`;
const col = (key, label, kind, hideOnMobile) => ({ key, label, kind, hideOnMobile });
const projectCols = [col("name", "Project", "strong"), col("url", "URL", "url"), col("score", "Score", "score"), col("critical", "Critical", "number", true), col("major", "Major", "number", true), col("lastRun", "Last audit", "text", true)];
const issueCols = [col("title", "Issue", "strong"), col("severity", "Severity", "severity"), col("module", "Module", "module", true), col("page", "Page", "url", true), col("status", "Status", "status"), col("assignee", "Assignee", "text", true)];
const auditCols = [col("id", "Audit", "mono"), col("project", "Project", "strong"), col("status", "Status", "status"), col("score", "Score", "score"), col("issues", "Issues", "number", true), col("started", "Started", "text", true), col("trigger", "Trigger", "text", true)];
const pageCols = [col("url", "URL", "url"), col("status", "HTTP", "mono"), col("ttfb", "TTFB", "mono", true), col("lcp", "LCP", "mono", true), col("size", "Size", "mono", true), col("issues", "Issues", "number")];
const monitorCols = [col("domain", "Domain", "strong"), col("type", "Checks", "text", true), col("status", "Status", "status"), col("uptime", "Uptime", "mono"), col("response", "Response", "mono", true), col("lastCheck", "Last check", "text", true)];
const reportCols = [col("name", "Report", "strong"), col("project", "Project", "text", true), col("format", "Format", "mono"), col("created", "Created", "text", true), col("status", "Status", "status")];
const scheduleCols = [col("name", "Schedule", "strong"), col("project", "Project", "text", true), col("cadence", "Cadence"), col("next", "Next run", "text", true), col("status", "Status", "status")];
const issueFilters = [
  { key: "severity", label: "Severities", options: [...SEVERITIES] },
  { key: "status", label: "Statuses", options: ["Open", "In Progress", "Resolved", "Ignored"] }
];
const moduleNames = MODULES.map((m) => m.name);
const severityOptions = SEVERITIES.map((s) => SEVERITY_META[s].label);
const app = (path, title, kind, extra = {}) => ({ path, title, kind, layout: "app", ...extra });
const list = (path, title, description, props, extra = {}) => app(path, title, "list", { description, props, ...extra });
const detail = (path, title, description, props, extra = {}) => app(path, title, "detail", { description, props, ...extra });
const form = (path, title, description, props, extra = {}) => app(path, title, "form", { description, props, ...extra });
const f = (name, label, type = "text", extra = {}) => ({ name, label, type, ...extra });
const MARKETING_COPY_PAGES = [
  ["/features", "Features"],
  ["/how-it-works", "How it works"],
  ["/about", "About"],
  ["/security", "Security"],
  ["/enterprise", "Enterprise"],
  ["/integrations", "Integrations"],
  ["/resources", "Resources"],
  ["/community", "Community"],
  ["/faq", "FAQ"],
  ["/api", "REST API"],
  ["/ai", "AI summaries"],
  ["/monitoring", "Domain monitoring"],
  ["/reports", "Reports"],
  ["/alerts", "Alerts"],
  ["/team-collaboration", "Team collaboration"],
  ["/partners", "Partners"],
  ["/demo", "Book a demo"],
  ["/contact", "Contact"],
  ["/solutions/ecommerce", "For e-commerce"],
  ["/solutions/saas", "For SaaS"],
  ["/solutions/agencies", "For agencies"],
  ["/solutions/publishers", "For publishers"],
  ["/solutions/marketing-teams", "For marketing teams"],
  ["/solutions/developers", "For developers"],
  ["/solutions/qa-teams", "For QA teams"],
  ["/solutions/seo-teams", "For SEO teams"],
  ["/solutions/wordpress", "For WordPress"],
  ["/solutions/nextjs", "For Next.js"],
  ["/solutions/shopify", "For Shopify"],
  ["/solutions/webflow", "For Webflow"],
  ["/legal/privacy", "Privacy policy"],
  ["/legal/terms", "Terms of service"],
  ["/legal/cookies", "Cookie policy"],
  ["/legal/dpa", "Data processing addendum"],
  ["/legal/sla", "Service level agreement"],
  ["/legal/acceptable-use", "Acceptable use policy"],
  ["/legal/subprocessors", "Subprocessors"],
  ["/legal/gdpr", "GDPR"],
  ["/legal/responsible-disclosure", "Responsible disclosure"]
];
const FORMS = { "/demo": "demo", "/partners": "partners" };
const FEEDS = [
  ["/customers", "Customers", "customers", "Stories from teams that use Lerixo to keep their sites healthy."],
  ["/careers", "Careers", "careers", "Open roles at Lerixo."],
  ["/press", "Press", "press", "News, announcements and media resources."],
  ["/changelog", "Changelog", "changelog", "Everything we ship, newest first."],
  ["/roadmap", "Roadmap", "roadmap", "What we are working on next."],
  ["/blog", "Blog", "blog", "Guides and notes on website quality, performance, SEO and accessibility."],
  ["/status", "System status", "status", "Live status of the Lerixo platform."]
];
const marketing = [
  { path: "/", title: "Catch website issues before users do", layout: "home", kind: "home" },
  ...MARKETING_COPY_PAGES.map(([path, title]) => ({ path, title, layout: "marketing", kind: path === "/contact" ? "contact" : "marketing", group: path.split("/")[1] === "legal" ? "Legal" : path.startsWith("/solutions") ? "Solutions" : "Product", props: { key: path, form: FORMS[path] } })),
  { path: "/pricing", title: "Pricing", layout: "marketing", kind: "pricing", group: "Product" },
  { path: "/modules", title: "Audit modules", layout: "marketing", kind: "modulesIndex", group: "Product" },
  ...MODULES.map((m) => ({ path: `/modules/${m.slug}`, title: `${m.name} module`, layout: "marketing", kind: "module", group: "Modules", props: { slug: m.slug } })),
  { path: "/tools", title: "Standalone tools", layout: "marketing", kind: "toolsIndex", group: "Product" },
  ...TOOLS.map((t) => ({ path: `/tools/${t.slug}`, title: t.name, layout: "marketing", kind: "tool", group: "Tools", props: { slug: t.slug } })),
  ...FEEDS.map(([path, title, feed, intro]) => ({ path, title, layout: "marketing", kind: path === "/blog" ? "blogIndex" : path === "/changelog" ? "changelog" : "feed", group: "Company", props: { feed, intro } })),
  { path: "/blog/:slug", title: "Blog post", layout: "marketing", kind: "blogPost" },
  { path: "/share/:token", title: "Shared report", layout: "marketing", kind: "sharedReport" },
  // Pages from the site-architecture PDF, linked from the footer's architecture section.
  ...ARCH_NEW_PAGES.map(([path, title, group]) => ({ path, title, layout: "marketing", kind: "marketing", group, props: { key: path } })),
  // Premium product landing page (own header use, own footer) and the two policy pages linked from it.
  { path: "/lerixo", title: "Lerixo overview", layout: "home", kind: "lerixo", group: "Product" },
  { path: "/recognition", title: "Recognition", layout: "marketing", kind: "recognition", group: "Company" },
  { path: "/pricing/fair-price-guarantee", title: "Fair Price Guarantee", layout: "marketing", kind: "fairPrice", group: "Product" },
  // Deals & Offers: one hub and one page per entry in src/content/deals.ts.
  { path: DEALS_PATH, title: DEALS_TITLE, layout: "marketing", kind: "dealsHub", group: "Product" },
  ...DEALS.map((d) => ({ path: dealPath(d), title: d.title, layout: "marketing", kind: "deal", group: "Deals", props: { slug: d.slug } })),
  // Old address: the awards page moved to /recognition.
  { path: "/about/awards", title: "Awards and recognition", layout: "bare", kind: "redirect", props: { to: "/recognition", label: "Recognition" } }
];
const auth = [
  ["/login", "Sign in", "login"],
  ["/signup", "Create your workspace", "signup"],
  ["/forgot-password", "Reset your password", "forgot"],
  ["/reset-password", "Choose a new password", "reset"],
  ["/verify-email", "Verify your email", "verify"],
  ["/magic-link", "Sign in with a link", "magic"],
  ["/sso", "Single sign-on", "sso"],
  ["/two-factor", "Two-factor verification", "twoFactor"],
  ["/invite/accept", "Accept invitation", "invite"]
].map(([path, title, screen]) => ({ path, title, layout: "auth", kind: "auth", props: { screen } }));
const ONBOARDING = [["company", "Your company"], ["website", "Your website"], ["modules", "Audit modules"], ["team", "Invite your team"], ["alerts", "Alerts"], ["complete", "All set"]];
const onboarding = ONBOARDING.map(([step, title], i) => ({ path: `/onboarding/${step}`, title, layout: "auth", kind: "onboarding", props: { step, index: i, steps: ONBOARDING } }));
const DOC_GROUPS = [
  ["getting-started", "Getting started", [["introduction", "Introduction"], ["quickstart", "Quickstart"], ["first-audit", "Your first audit"], ["projects", "Projects"], ["inviting-team", "Inviting your team"], ["plans-and-limits", "Plans and limits"]]],
  ["concepts", "Concepts", [["audits", "Audits"], ["modules", "Modules"], ["severity-levels", "Severity levels"], ["health-score", "Health score"], ["crawling", "Crawling"], ["monitors", "Monitors"], ["alerts", "Alerts"], ["reports", "Reports"]]],
  ["guides", "Guides", [["ci-cd", "Audits in CI/CD"], ["scheduled-audits", "Scheduled audits"], ["sharing-reports", "Sharing reports"], ["exporting-data", "Exporting data"], ["ai-summaries", "AI summaries"], ["bring-your-own-ai-key", "Bring your own AI key"], ["custom-search-rules", "Custom search rules"], ["brand-rules", "Brand rules"], ["live-browser", "Live browser"], ["email-auth-setup", "Email authentication setup"]]],
  ["api", "REST API", [["overview", "Overview"], ["authentication", "Authentication"], ["api-keys", "API keys"], ["audits", "Audits endpoint"], ["webhooks", "Webhooks"], ["rate-limits", "Rate limits"], ["errors", "Errors"]]],
  ["account", "Account", [["billing", "Billing"], ["security", "Security"], ["sso", "Single sign-on"], ["two-factor", "Two-factor authentication"], ["data-retention", "Data retention"], ["privacy", "Privacy"]]],
  ["troubleshooting", "Troubleshooting", [["blocked-crawler", "Crawler is blocked"], ["timeouts", "Audit timeouts"], ["false-positives", "False positives"], ["missing-pages", "Missing pages"], ["email-delivery", "Alert emails not arriving"]]]
];
const docs = [
  { path: "/docs", title: "Documentation", layout: "docs", kind: "docsHome", group: "Overview" },
  ...DOC_GROUPS.flatMap(([dir, group, items]) => items.map(([slug, title]) => ({ path: `/docs/${dir}/${slug}`, title, layout: "docs", kind: "doc", group, props: { key: `${dir}/${slug}` } }))),
  ...MODULES.map((m) => ({ path: `/docs/modules/${m.slug}`, title: m.name, layout: "docs", kind: "docModule", group: "Module reference", props: { slug: m.slug } })),
  ...TOOLS.map((t) => ({ path: `/docs/tools/${t.slug}`, title: t.name, layout: "docs", kind: "docTool", group: "Tool reference", props: { slug: t.slug } }))
];
const errors = [
  { path: "/403", title: "Access denied", layout: "bare", kind: "error", props: { code: 403 } },
  { path: "/500", title: "Something went wrong", layout: "bare", kind: "error", props: { code: 500 } },
  { path: "/maintenance", title: "Scheduled maintenance", layout: "bare", kind: "error", props: { code: 503 } },
  { path: "/offline", title: "You are offline", layout: "bare", kind: "error", props: { code: 0 } },
  { path: "*", title: "Page not found", layout: "bare", kind: "error", props: { code: 404 } }
];
const P = "/app/projects/:projectId";
const projectTab = (sub, title, kind, extra = {}) => app(sub ? `${P}/${sub}` : P, title, kind, { tabs: "project", group: "Projects", ...extra });
const projectSettingsForm = (sub, title, description, fields, section) => projectTab(`settings${sub ? `/${sub}` : ""}`, title, "form", {
  tabs: "projectSettings",
  description,
  props: { endpoint: "projects.update", prefill: "project.settings", params: { section }, sections: [{ title, fields }], submitLabel: "Save changes", successText: "Project settings saved." }
});
const A = "/app/audits/:auditId";
const auditTab = (sub, title, kind, extra = {}) => app(sub ? `${A}/${sub}` : A, title, kind, { tabs: "audit", group: "Audits", ...extra });
const settingsPage = (p) => ({ ...p, tabs: "settings", group: "Settings" });
const billingPage = (p) => ({ ...p, tabs: "billing", group: "Billing" });
const monitorsPage = (p) => ({ ...p, tabs: "monitors", group: "Monitors" });
const alertsPage = (p) => ({ ...p, tabs: "alerts", group: "Alerts" });
const reportsPage = (p) => ({ ...p, tabs: "reports", group: "Reports" });
const analyticsPage = (p) => ({ ...p, tabs: "analytics", group: "Analytics" });
const issuesPage = (p) => ({ ...p, tabs: "issues", group: "Issues" });
const appPages = [
  // ---- Workspace (6)
  app("/app", "Dashboard", "dashboard", { group: "Workspace", description: "Health of every site in your company at a glance." }),
  list("/app/activity", "Activity", "Everything that happened in your workspace.", { endpoint: "activity.list", columns: [col("what", "Event", "strong"), col("who", "By"), col("when", "When", "text")] }, { group: "Workspace" }),
  app("/app/notifications", "Notifications", "notifications", { group: "Workspace", description: "Alerts and updates addressed to you." }),
  app("/app/search", "Search", "search", { group: "Workspace", description: "Find projects, issues and pages." }),
  app("/app/getting-started", "Getting started", "checklist", { group: "Workspace", description: "Finish setting up your workspace." }),
  app("/app/help", "Help & support", "help", { group: "Workspace", description: "Documentation, guides and support." }),
  // ---- Projects (3 + 19)
  list("/app/projects", "Projects", "Every website your company monitors.", { endpoint: "projects.list", columns: projectCols, rowTo: "/app/projects/:id", emptyTitle: "No projects yet", emptyText: "Add your first website to start auditing." }, { group: "Projects", actions: [{ label: "New project", to: "/app/projects/new" }, { label: "Archived", to: "/app/projects/archived", variant: "secondary" }] }),
  app("/app/projects/new", "New project", "newProject", { group: "Projects", description: "Add a website and choose what to audit." }),
  list("/app/projects/archived", "Archived projects", "Projects you archived. History is kept for the lifetime of the project.", { endpoint: "projects.archived", columns: projectCols, rowTo: "/app/projects/:id" }, { group: "Projects" }),
  projectTab("", "Overview", "projectOverview"),
  projectTab("audits", "Audits", "list", { props: { endpoint: "project.audits", columns: auditCols, rowTo: "/app/audits/:id" }, actions: [{ label: "Run audit", to: "/app/audits/new" }] }),
  projectTab("issues", "Issues", "list", { props: { endpoint: "project.issues", columns: issueCols, rowTo: "/app/issues/:id", filters: issueFilters } }),
  projectTab("pages", "Pages", "list", { props: { endpoint: "project.pages", columns: pageCols, rowTo: "/app/pages/:id" } }),
  projectTab("modules", "Modules", "modulesConfig", { props: { endpoint: "project.modules", save: "project.modules.update" } }),
  projectTab("monitors", "Monitors", "list", { props: { endpoint: "project.monitors", columns: monitorCols, rowTo: "/app/monitors/:id" }, actions: [{ label: "New monitor", to: "/app/monitors/new" }] }),
  projectTab("schedules", "Schedules", "list", { props: {
    endpoint: "project.schedules",
    columns: [col("name", "Schedule", "strong"), col("cadence", "Cadence"), col("modules", "Modules", "text", true), col("next", "Next run", "text", true), col("status", "Status", "status")],
    create: { label: "New schedule", endpoint: "audits.schedule", successText: "Schedule created.", fields: [f("name", "Name", "text", { required: true, placeholder: "Nightly full audit" }), f("cadence", "Cadence", "select", { options: ["Hourly", "Daily", "Weekly", "Monthly"] }), f("time", "Time", "time", { defaultValue: "22:00" })] }
  } }),
  projectTab("reports", "Reports", "list", { props: { endpoint: "project.reports", columns: [col("name", "Report", "strong"), col("format", "Format", "mono"), col("created", "Created", "text", true), col("author", "Author", "text", true), col("status", "Status", "status")], rowTo: "/app/reports/:id" }, actions: [{ label: "New report", to: "/app/reports/new" }] }),
  projectTab("history", "History", "list", { props: { endpoint: "project.history", columns: [col("event", "Event", "strong"), col("detail", "Detail"), col("when", "When")] } }),
  projectTab("trends", "Trends", "analytics", { props: { endpoint: "project.trends" } }),
  projectTab("share", "Share", "list", { props: {
    endpoint: "project.shareLinks",
    columns: [col("label", "Link", "strong"), col("created", "Created", "text", true), col("expires", "Expires"), col("views", "Views", "number", true), col("status", "Status", "status")],
    create: { label: "Create share link", endpoint: "project.shareLinks.create", successText: "Share link created.", note: "Anyone with a signed link can view the report without signing in until it expires.", fields: [f("label", "Label", "text", { required: true, placeholder: "Client review" }), f("expiry", "Expires after", "select", { options: ["1 day", "7 days", "30 days", "90 days"], defaultValue: "7 days" })] }
  } }),
  projectTab("integrations", "Integrations", "list", { props: { endpoint: "project.integrations", columns: [col("name", "Integration", "strong"), col("detail", "Detail"), col("status", "Status", "status")] } }),
  projectTab("alerts", "Alerts", "list", { props: { endpoint: "project.alerts", columns: [col("name", "Rule", "strong"), col("condition", "Condition"), col("channel", "Channel", "text", true), col("status", "Status", "status")] }, actions: [{ label: "New rule", to: "/app/alerts/rules/new" }] }),
  projectSettingsForm("", "General", "Name and address of this project.", [f("name", "Project name", "text", { required: true }), f("url", "Website URL", "url", { required: true, placeholder: "https://example.com" })], "general"),
  projectSettingsForm("crawl", "Crawl", "Control which pages audits visit.", [f("maxPages", "Maximum pages per audit", "number", { defaultValue: 50 }), f("startUrls", "Start URLs", "textarea", { placeholder: "One URL per line", hint: "Leave empty to start from the homepage." }), f("exclude", "Exclude patterns", "textarea", { placeholder: "/admin/*\n/cart" })], "crawl"),
  projectSettingsForm("brand", "Brand", "The Brand consistency module checks these on every audited page.", [f("primaryColor", "Primary colour", "color", { defaultValue: "#10B981" }), f("secondaryColor", "Secondary colour", "color", { defaultValue: "#5B7FFF" }), f("font", "Brand font", "text", { placeholder: "Inter" })], "brand"),
  projectSettingsForm("custom-search", "Custom search", "Values the Custom search module must find on your site.", [f("email", "Contact email", "email"), f("phone", "Phone number"), f("address", "Postal address", "textarea", { rows: 2 }), f("socials", "Social profile URLs", "textarea", { placeholder: "One URL per line" }), f("regex", "Custom regex rules", "textarea", { placeholder: "/©\\s*2026/" }), f("footerYear", "Check footer copyright year", "switch", { defaultValue: true })], "customSearch"),
  projectSettingsForm("tracking", "Tracking", "Expected IDs. The Tracking module flags missing or mismatched tags.", [f("gtm", "Google Tag Manager ID", "text", { placeholder: "GTM-XXXXXXX" }), f("ga4", "GA4 measurement ID", "text", { placeholder: "G-XXXXXXXXXX" }), f("metaPixel", "Meta Pixel ID"), f("clarity", "Microsoft Clarity ID")], "tracking"),
  projectTab("settings/danger", "Danger zone", "danger", { tabs: "projectSettings", description: "Archive or permanently delete this project." }),
  // ---- Audits (4 + 6)
  list("/app/audits", "Audits", "Every audit run across your projects.", { endpoint: "audits.list", columns: auditCols, rowTo: "/app/audits/:id", filters: [{ key: "status", label: "Statuses", options: ["Completed", "Running", "Failed"] }] }, { group: "Audits", actions: [{ label: "Run audit", to: "/app/audits/new" }, { label: "Compare", to: "/app/audits/compare", variant: "secondary" }] }),
  app("/app/audits/new", "Run an audit", "newAudit", { group: "Audits", description: "Choose a project and the modules to run." }),
  list("/app/audits/scheduled", "Scheduled audits", "Audits that run automatically.", { endpoint: "audits.scheduled", columns: scheduleCols }, { group: "Audits" }),
  app("/app/audits/compare", "Compare audits", "compare", { group: "Audits", description: "See what changed between two audits." }),
  auditTab("", "Overview", "auditOverview"),
  auditTab("issues", "Issues", "list", { props: { endpoint: "audit.issues", columns: issueCols, rowTo: "/app/issues/:id", filters: issueFilters } }),
  auditTab("pages", "Pages", "list", { props: { endpoint: "audit.pages", columns: pageCols, rowTo: "/app/pages/:id" } }),
  auditTab("modules", "Modules", "list", { props: { endpoint: "audit.modules", columns: [col("name", "Module", "strong"), col("category", "Category", "text", true), col("findings", "Findings", "number")], rowTo: "/app/modules/:id" } }),
  auditTab("summary", "AI summary", "auditSummary"),
  auditTab("log", "Log", "list", { props: { endpoint: "audit.log", columns: [col("line", "Log line", "mono")] } }),
  // ---- Issues (10 + detail)
  issuesPage(list("/app/issues", "All issues", "Every issue found across your projects.", { endpoint: "issues.list", columns: issueCols, rowTo: "/app/issues/:id", filters: issueFilters })),
  issuesPage(list("/app/issues/assigned", "Assigned", "Issues that have an owner.", { endpoint: "issues.list", params: { assignee: "any" }, columns: issueCols, rowTo: "/app/issues/:id" })),
  issuesPage(list("/app/issues/in-progress", "In progress", "Issues being worked on.", { endpoint: "issues.list", params: { status: "In Progress" }, columns: issueCols, rowTo: "/app/issues/:id" })),
  issuesPage(list("/app/issues/resolved", "Resolved", "Issues marked as fixed.", { endpoint: "issues.list", params: { status: "Resolved" }, columns: issueCols, rowTo: "/app/issues/:id" })),
  issuesPage(list("/app/issues/ignored", "Ignored", "Issues you chose not to fix.", { endpoint: "issues.list", params: { status: "Ignored" }, columns: issueCols, rowTo: "/app/issues/:id" })),
  ...SEVERITIES.map((s) => issuesPage(list(`/app/issues/severity/${s}`, SEVERITY_META[s].label, SEVERITY_META[s].desc, { endpoint: "issues.list", params: { severity: s }, columns: issueCols, rowTo: "/app/issues/:id" }))),
  app("/app/issues/:issueId", "Issue", "issueDetail", { group: "Issues" }),
  // ---- Pages (2)
  list("/app/pages", "Crawled pages", "Every page your latest audits visited.", { endpoint: "pages.list", columns: pageCols, rowTo: "/app/pages/:id" }, { group: "Pages" }),
  detail("/app/pages/:pageId", "Page", "Performance and issues for one page.", { endpoint: "pages.get", fields: [{ key: "url", label: "URL", kind: "url" }, { key: "title", label: "Title" }, { key: "status", label: "HTTP status", kind: "mono" }, { key: "ttfb", label: "TTFB", kind: "mono" }, { key: "lcp", label: "LCP", kind: "mono" }, { key: "size", label: "Page weight", kind: "mono" }, { key: "issues", label: "Issues", kind: "number" }] }, { group: "Pages" }),
  // ---- Modules (1 + 20)
  app("/app/modules", "Modules", "modulesConfig", { group: "Modules", description: "Company-wide defaults for the 20 audit modules. Projects can override them.", props: { endpoint: "modules.config", save: "modules.config.update" } }),
  ...MODULES.map((m) => app(`/app/modules/${m.slug}`, m.name, "moduleResults", { group: "Modules", description: m.desc, props: { slug: m.slug } })),
  // ---- Monitors (7)
  monitorsPage(list("/app/monitors", "Monitors", "Domains watched continuously.", { endpoint: "monitors.list", columns: monitorCols, rowTo: "/app/monitors/:id" }, { actions: [{ label: "New monitor", to: "/app/monitors/new" }] })),
  monitorsPage(list("/app/monitors/incidents", "Incidents", "Downtime and slow-response incidents.", { endpoint: "monitors.incidents", columns: [col("domain", "Domain", "strong"), col("kind", "Type"), col("started", "Started", "text", true), col("duration", "Duration", "mono"), col("status", "Status", "status")] })),
  monitorsPage(list("/app/monitors/uptime", "Uptime", "Availability over time. Pings are kept for 90 days.", { endpoint: "monitors.uptime", columns: [col("domain", "Domain", "strong"), col("d7", "7 days", "mono"), col("d30", "30 days", "mono"), col("d90", "90 days", "mono")] })),
  monitorsPage(list("/app/monitors/ssl-expiry", "SSL expiry", "Certificate expiry across monitored domains.", { endpoint: "monitors.sslExpiry", columns: [col("domain", "Domain", "strong"), col("issuer", "Issuer", "text", true), col("expires", "Expires"), col("days", "Days left", "number"), col("status", "Status", "status")] })),
  monitorsPage(list("/app/monitors/dns-changes", "DNS changes", "Changes detected in monitored DNS records.", { endpoint: "monitors.dnsChanges", columns: [col("domain", "Domain", "strong"), col("record", "Record", "mono"), col("change", "Change"), col("when", "Detected", "text", true)] })),
  form("/app/monitors/new", "New monitor", "Watch a domain for downtime, certificate and DNS problems.", { endpoint: "monitors.create", submitLabel: "Create monitor", successText: "Monitor created.", sections: [{ title: "Monitor", fields: [f("domain", "Domain or URL", "url", { required: true, placeholder: "https://example.com" }), f("checks", "Checks", "checkboxes", { options: ["Uptime", "SSL certificate", "DNS records"], defaultValue: ["Uptime", "SSL certificate"] }), f("interval", "Check interval", "select", { options: ["Every 5 minutes", "Every 10 minutes", "Every 30 minutes", "Hourly"] })] }] }, { group: "Monitors" }),
  detail("/app/monitors/:monitorId", "Monitor", "Status and response-time history.", { endpoint: "monitors.get", chartKey: "history", chartLabel: "Availability (%)", fields: [{ key: "domain", label: "Domain", kind: "strong" }, { key: "status", label: "Status", kind: "status" }, { key: "type", label: "Checks" }, { key: "uptime", label: "Uptime", kind: "mono" }, { key: "response", label: "Response time", kind: "mono" }, { key: "interval", label: "Interval" }, { key: "lastCheck", label: "Last check" }] }, { group: "Monitors" }),
  // ---- Tools (1 + 8)
  app("/app/tools", "Tools", "toolsIndex", { group: "Tools", description: "Eight one-URL inspection tools." }),
  ...TOOLS.map((t) => app(`/app/tools/${t.slug}`, t.name, "toolRun", { group: "Tools", description: t.desc, props: { slug: t.slug } })),
  // ---- Reports (6)
  reportsPage(list("/app/reports", "Reports", "Generated reports and exports.", { endpoint: "reports.list", columns: reportCols, rowTo: "/app/reports/:id" }, { actions: [{ label: "New report", to: "/app/reports/new" }] })),
  reportsPage(list("/app/reports/shared", "Shared links", "Signed public links. Viewers do not need an account.", { endpoint: "reports.shared", columns: [col("label", "Link", "strong"), col("project", "Project", "text", true), col("expires", "Expires"), col("views", "Views", "number", true), col("status", "Status", "status")] })),
  reportsPage(list("/app/reports/templates", "Templates", "Starting points for new reports.", { endpoint: "reports.templates", columns: [col("name", "Template", "strong"), col("sections", "Includes"), col("format", "Format", "mono")] })),
  reportsPage(list("/app/reports/scheduled", "Scheduled", "Reports delivered automatically.", { endpoint: "reports.scheduled", columns: [col("name", "Report", "strong"), col("project", "Project", "text", true), col("cadence", "Cadence"), col("recipients", "Recipients", "number", true), col("status", "Status", "status")] })),
  form("/app/reports/new", "New report", "Export an audit as PDF, JSON or CSV.", { endpoint: "reports.create", submitLabel: "Generate report", successText: "Report requested. It will appear under Reports when ready.", sections: [{ title: "Report", fields: [f("name", "Report name", "text", { required: true, placeholder: "December executive summary" }), f("projectId", "Project ID", "text", { required: true, hint: "The project to report on." }), f("template", "Template", "select", { options: ["Executive summary", "Developer hand-off", "Issue export"] }), f("format", "Format", "select", { options: ["PDF", "JSON", "CSV"] }), f("aiSummary", "Include AI executive summary", "switch", { defaultValue: false, description: "Uses your configured AI provider." })] }] }, { group: "Reports" }),
  detail("/app/reports/:reportId", "Report", "Report details and download.", { endpoint: "reports.get", fields: [{ key: "name", label: "Name", kind: "strong" }, { key: "project", label: "Project" }, { key: "format", label: "Format", kind: "mono" }, { key: "created", label: "Created" }, { key: "author", label: "Author" }, { key: "status", label: "Status", kind: "status" }], mutations: [{ label: "Create share link", endpoint: "project.shareLinks.create" }] }, { group: "Reports" }),
  // ---- Analytics (6)
  analyticsPage(app("/app/analytics", "Overview", "analytics", { description: "Trends across all projects.", props: { endpoint: "analytics.overview" } })),
  ...["performance", "seo", "accessibility", "security"].map((c) => analyticsPage(app(`/app/analytics/${c}`, c === "seo" ? "SEO" : c[0].toUpperCase() + c.slice(1), "analytics", { description: `How your ${c === "seo" ? "SEO" : c} findings change over time.`, props: { endpoint: "analytics.category", params: { category: c } } }))),
  analyticsPage(app("/app/analytics/trends", "Long-range trends", "analytics", { description: "Twelve-week view of health scores and regressions.", props: { endpoint: "analytics.trends" } })),
  // ---- Alerts (5)
  alertsPage(list("/app/alerts", "Alert history", "Alerts sent from your workspace.", { endpoint: "alerts.list", columns: [col("title", "Alert", "strong"), col("project", "Project", "text", true), col("channel", "Channel", "text", true), col("sent", "Sent"), col("status", "Status", "status")] })),
  alertsPage(list("/app/alerts/rules", "Rules", "Conditions that send an alert.", { endpoint: "alerts.rules", columns: [col("name", "Rule", "strong"), col("condition", "Condition"), col("scope", "Scope", "text", true), col("channel", "Channel", "text", true), col("status", "Status", "status")] }, { actions: [{ label: "New rule", to: "/app/alerts/rules/new" }] })),
  alertsPage(form("/app/alerts/channels", "Channels", "Where alerts are delivered.", { endpoint: "alerts.channels.update", prefill: "alerts.channels", submitLabel: "Save channels", successText: "Channels saved.", sections: [{ title: "Email", fields: [f("emailRecipients", "Recipients", "textarea", { placeholder: "name@company.com, other@company.com", hint: "Comma-separated email addresses." })] }, { title: "Webhook", description: "Signed with HMAC-SHA256. Manage endpoints under Settings → Webhooks.", fields: [f("webhookEnabled", "Send alerts to webhooks", "switch", { defaultValue: false })] }] })),
  alertsPage(form("/app/alerts/digest", "Digest", "Issues below your alert threshold are collected into a digest.", { endpoint: "alerts.digest.update", prefill: "alerts.digest", submitLabel: "Save digest", successText: "Digest settings saved.", sections: [{ title: "Digest", fields: [f("frequency", "Frequency", "select", { options: ["Daily", "Weekly", "Off"] }), f("time", "Send at", "time", { defaultValue: "08:00" }), f("minSeverity", "Include from severity", "select", { options: severityOptions })] }] })),
  form("/app/alerts/rules/new", "New alert rule", "Get an email the moment an issue of the chosen severity appears.", { endpoint: "alerts.rules.create", submitLabel: "Create rule", successText: "Alert rule created.", sections: [{ title: "Rule", fields: [f("name", "Rule name", "text", { required: true, placeholder: "Critical issues" }), f("minSeverity", "Minimum severity", "select", { options: severityOptions }), f("modules", "Only for modules", "select", { options: ["All modules", ...moduleNames] }), f("scope", "Projects", "select", { options: ["All projects", "Choose later"] }), f("recipients", "Email recipients", "textarea", { placeholder: "name@company.com" })] }] }, { group: "Alerts" }),
  // ---- Team (4)
  list("/app/team", "Team", "People with access to this company.", { endpoint: "team.members", columns: [col("name", "Name", "strong"), col("email", "Email", "text", true), col("role", "Role"), col("status", "Status", "status"), col("lastActive", "Last active", "text", true)], rowTo: "/app/team/:id" }, { group: "Team", tabs: "team", actions: [{ label: "Invite", to: "/app/team/invite" }] }),
  list("/app/team/roles", "Roles", "What each role can do.", { endpoint: "team.roles", columns: [col("role", "Role", "strong"), col("description", "Permissions"), col("members", "Members", "number")] }, { group: "Team", tabs: "team" }),
  form("/app/team/invite", "Invite teammates", "Invitations are sent by email.", { endpoint: "team.invite", submitLabel: "Send invitations", successText: "Invitations sent.", sections: [{ title: "Invite", fields: [f("emails", "Email addresses", "textarea", { required: true, placeholder: "one@company.com, two@company.com" }), f("role", "Role", "select", { options: ["Admin", "Member", "Viewer"], defaultValue: "Member" })] }] }, { group: "Team", tabs: "team" }),
  detail("/app/team/:memberId", "Team member", "Role and access for one person.", { endpoint: "team.member", fields: [{ key: "name", label: "Name", kind: "strong" }, { key: "email", label: "Email" }, { key: "role", label: "Role" }, { key: "status", label: "Status", kind: "status" }, { key: "projects", label: "Projects" }, { key: "lastActive", label: "Last active" }], mutations: [{ label: "Remove from company", endpoint: "team.remove", danger: true, confirm: "Remove this person from the company? They will lose access immediately." }] }, { group: "Team" }),
  // ---- Settings (15)
  settingsPage(app("/app/settings", "Settings", "settingsHub", { description: "Manage your account, company and integrations." })),
  settingsPage(form("/app/settings/profile", "Profile", "Your personal details.", { endpoint: "settings.profile.update", prefill: "settings.profile", submitLabel: "Save profile", successText: "Profile saved.", sections: [{ title: "Profile", fields: [f("name", "Full name", "text", { required: true }), f("email", "Email", "email", { required: true }), f("timezone", "Time zone", "select", { options: ["UTC", "Asia/Kolkata", "Europe/London", "America/New_York", "America/Los_Angeles", "Asia/Singapore", "Australia/Sydney"] })] }] })),
  settingsPage(form("/app/settings/security", "Security", "Password and two-factor authentication.", { endpoint: "settings.password.update", submitLabel: "Change password", successText: "Password changed.", note: "Two-factor authentication methods will be listed here once the backend contract is available.", sections: [{ title: "Change password", fields: [f("current", "Current password", "password", { required: true }), f("next", "New password", "password", { required: true, hint: "At least 12 characters." }), f("confirm", "Confirm new password", "password", { required: true })] }] })),
  settingsPage(list("/app/settings/sessions", "Sessions", "Devices signed in to your account.", { endpoint: "settings.sessions", columns: [col("device", "Device", "strong"), col("location", "Location", "text", true), col("lastActive", "Last active"), col("current", "This device", "status")] })),
  settingsPage(form("/app/settings/notifications", "Notifications", "Choose what we email you about.", { endpoint: "settings.notifications.update", prefill: "settings.notifications", submitLabel: "Save preferences", successText: "Preferences saved.", sections: [{ title: "Email", fields: [f("emailCritical", "Critical issue alerts", "switch", { defaultValue: true, description: "Sent the moment a critical issue is found." }), f("emailDigest", "Digest", "switch", { defaultValue: true, description: "Summary of lower-severity issues." }), f("productUpdates", "Product updates", "switch", { defaultValue: false })] }] })),
  settingsPage(app("/app/settings/appearance", "Appearance", "appearance", { description: "Theme and preview options for this browser." })),
  settingsPage(form("/app/settings/company", "Company", "Company profile and billing contact.", { endpoint: "settings.company.update", prefill: "settings.company", submitLabel: "Save company", successText: "Company saved.", sections: [{ title: "Company", fields: [f("name", "Company name", "text", { required: true }), f("website", "Website", "url"), f("country", "Country", "text", { hint: "Used to choose your billing currency." }), f("billingEmail", "Billing email", "email")] }] })),
  settingsPage(list("/app/settings/companies", "Companies", "Companies you belong to. Data is fully isolated between companies.", { endpoint: "companies.list", columns: [col("name", "Company", "strong"), col("role", "Your role")] })),
  settingsPage(list("/app/settings/api-keys", "API keys", "Scoped keys for the REST API. Use them to trigger audits from CI/CD.", {
    endpoint: "apiKeys.list",
    columns: [col("name", "Name", "strong"), col("prefix", "Key", "mono"), col("scopes", "Scopes", "mono", true), col("created", "Created", "text", true), col("lastUsed", "Last used")],
    create: { label: "Create API key", endpoint: "apiKeys.create", successText: "API key created. Copy it now, because it will not be shown again.", fields: [f("name", "Key name", "text", { required: true, placeholder: "ci-deploy" }), f("scope", "Scope", "select", { options: ["audits:write", "read-only"] })] }
  })),
  settingsPage(list("/app/settings/webhooks", "Webhooks", "Signed notifications (HMAC-SHA256) sent when a regression is detected.", {
    endpoint: "webhooks.list",
    columns: [col("url", "Endpoint", "url"), col("events", "Events", "mono", true), col("lastDelivery", "Last delivery", "text", true), col("status", "Status", "status")],
    create: { label: "Add endpoint", endpoint: "webhooks.create", successText: "Webhook endpoint added.", fields: [f("url", "Endpoint URL", "url", { required: true, placeholder: "https://hooks.example.com/lerixo" }), f("events", "Events", "select", { options: ["regression.detected"] })] }
  })),
  settingsPage(list("/app/settings/ai-providers", "AI providers", "Bring your own key for AI summaries and code patches. AI is optional.", {
    endpoint: "aiProviders.list",
    columns: [col("provider", "Provider", "strong"), col("usedFor", "Used for", "text", true), col("status", "Status", "status")],
    create: { label: "Add provider key", endpoint: "aiProviders.update", successText: "Provider key saved.", fields: [f("provider", "Provider", "select", { options: AI_PROVIDERS }), f("apiKey", "API key", "password", { required: true })] }
  })),
  settingsPage(list("/app/settings/integrations", "Integrations", "Services connected to your workspace.", { endpoint: "integrations.list", columns: [col("name", "Integration", "strong"), col("detail", "Detail"), col("status", "Status", "status")] })),
  settingsPage(form("/app/settings/sso", "Single sign-on", "Let your team sign in with your identity provider.", { endpoint: "sso.update", prefill: "sso.config", submitLabel: "Save SSO settings", successText: "SSO settings saved.", note: "Supported protocols and identity providers will be listed here once the backend contract is available.", sections: [{ title: "SSO", fields: [f("enabled", "Require SSO for this company", "switch", { defaultValue: false }), f("domain", "Email domain", "text", { placeholder: "company.com" })] }] })),
  settingsPage(list("/app/settings/audit-log", "Audit log", "Security-related actions in your workspace.", { endpoint: "auditLog.list", columns: [col("action", "Action", "mono"), col("target", "Target", "strong"), col("actor", "By"), col("when", "When", "text", true)] })),
  settingsPage(list("/app/settings/data-export", "Data export", "Download everything in your company workspace.", {
    endpoint: "dataExports.list",
    columns: [col("requested", "Requested", "strong"), col("by", "By", "text", true), col("format", "Format", "mono"), col("status", "Status", "status")],
    create: { label: "Request export", endpoint: "dataExports.create", successText: "Export requested. We will email you when it is ready.", fields: [f("format", "Format", "select", { options: ["JSON", "CSV"] })] }
  })),
  // ---- Billing (5)
  billingPage(detail("/app/billing", "Billing", "Your plan and renewal.", { endpoint: "billing.subscription", fields: [{ key: "plan", label: "Plan", kind: "strong" }, { key: "price", label: "Price", kind: "mono" }, { key: "renews", label: "Renews" }, { key: "provider", label: "Payment provider" }, { key: "status", label: "Status", kind: "status" }] }, { actions: [{ label: "Change plan", to: "/app/billing/plans" }] })),
  billingPage(app("/app/billing/plans", "Plans", "plans", { description: "Prices are set automatically for your country. Cancel anytime." })),
  billingPage(app("/app/billing/usage", "Usage", "analytics", { description: "How much of your quota you have used this billing period.", props: { endpoint: "billing.usage" } })),
  billingPage(list("/app/billing/invoices", "Invoices", "Past invoices.", { endpoint: "billing.invoices", columns: [col("id", "Invoice", "mono"), col("date", "Date"), col("amount", "Amount", "mono"), col("status", "Status", "status")] })),
  billingPage(list("/app/billing/payment-methods", "Payment methods", "Cards and accounts on file. Payments are processed by Stripe or Razorpay.", {
    endpoint: "billing.paymentMethods",
    columns: [col("brand", "Method", "strong"), col("last4", "Ending", "mono"), col("expires", "Expires", "mono"), col("default", "Default", "status")],
    create: { label: "Add payment method", endpoint: "billing.paymentMethods.add", successText: "Continue in the secure checkout window.", note: "Card details are entered on the payment provider’s page, never in this form.", fields: [f("provider", "Provider", "select", { options: ["Stripe", "Razorpay"] })] }
  }))
];
const PAGES = [...marketing, ...auth, ...onboarding, ...docs, ...appPages, ...errors];
["Overview", ...DOC_GROUPS.map((g) => g[1]), "Module reference", "Tool reference"];
const WIDTHS = process.env.AUDIT_WIDTHS?.split(",").map(Number) ?? [375, 768, 1280];
const PORT = Number(process.env.AUDIT_PORT ?? 4179);
const DEBUG_PORT = PORT + 5160;
const BASE = `http://127.0.0.1:${PORT}`;
const BROWSERS = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
].filter(Boolean);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PROBE = `(() => {
  const vw = document.documentElement.clientWidth;
  const out = [];
  const clips = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o !== 'visible') return true; } return false; };
  const label = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\\s+/).slice(0, 3).join('.') : '');
  const docW = document.documentElement.scrollWidth;
  if (docW > vw + 1) {
    const culprits = [];
    for (const el of document.body.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if ((r.right > vw + 1 || r.left < -1) && !clips(el)) culprits.push(label(el) + ' [' + Math.round(r.left) + '..' + Math.round(r.right) + ']');
      if (culprits.length >= 4) break;
    }
    out.push('page is ' + docW + 'px wide (viewport ' + vw + '): ' + culprits.join(' | '));
  }
  const header = document.querySelector('header');
  if (header) {
    const items = [...header.querySelectorAll('a, button')].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[id^="menu-"]'); });
    // Header items pushed past the screen edge (even when a parent clips them, they are cut off).
    for (const el of items) { const r = el.getBoundingClientRect(); if (r.right > vw + 1 || r.left < -1) out.push('header item off-screen: ' + label(el) + ' [' + Math.round(r.left) + '..' + Math.round(r.right) + ']'); }
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      if (items[i].contains(items[j]) || items[j].contains(items[i])) continue;
      const a = items[i].getBoundingClientRect(), b = items[j].getBoundingClientRect();
      const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > 2 && oy > 2) out.push('header overlap: ' + label(items[i]) + ' / ' + label(items[j]));
    }
  }
  return out;
})()`;
class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.waiters = /* @__PURE__ */ new Map();
    this.listeners = [];
    ws.addEventListener("message", (e) => {
      const m = JSON.parse(String(e.data));
      if (m.id && this.waiters.has(m.id)) {
        this.waiters.get(m.id)(m);
        this.waiters.delete(m.id);
      } else this.listeners.forEach((l) => l(m));
    });
  }
  send(method, params = {}, sessionId) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    return new Promise((res, rej) => this.waiters.set(id, (m) => m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result)));
  }
  once(method, sessionId, timeout = 15e3) {
    return new Promise((res) => {
      const t = setTimeout(() => {
        this.listeners = this.listeners.filter((l) => l !== fn);
        res();
      }, timeout);
      const fn = (m) => {
        if (m.method === method && m.sessionId === sessionId) {
          clearTimeout(t);
          this.listeners = this.listeners.filter((l) => l !== fn);
          res();
        }
      };
      this.listeners.push(fn);
    });
  }
}
async function waitFor(url, tries = 60) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return r;
    } catch {
    }
    await sleep(250);
  }
  throw new Error(`Timed out waiting for ${url}`);
}
async function main() {
  const browser = BROWSERS.find((b) => existsSync(b));
  if (!browser) throw new Error("No Chrome or Edge found; set CHROME_PATH.");
  if (!existsSync("dist/index.html")) throw new Error("Run `npm run build` first.");
  const only = process.env.AUDIT_PATHS?.split(",").map((s) => s.trim()).filter(Boolean);
  const [shard, shards] = (process.env.AUDIT_SHARD ?? "1/1").split("/").map(Number);
  const paths = (only ?? PAGES.filter((p) => !p.path.includes(":") && p.path !== "*").map((p) => p.path)).filter((_, i) => i % shards === shard - 1);
  const procs = [];
  const profile = mkdtempSync(join(tmpdir(), "wt-audit-"));
  const cleanup = () => {
    procs.forEach((p) => p.kill());
    try {
      rmSync(profile, { recursive: true, force: true });
    } catch {
    }
  };
  process.on("exit", cleanup);
  procs.push(spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--port", String(PORT), "--strictPort", "--host", "127.0.0.1"], { stdio: "ignore" }));
  await waitFor(`${BASE}/`);
  procs.push(spawn(browser, ["--headless=new", `--remote-debugging-port=${DEBUG_PORT}`, `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "about:blank"], { stdio: "ignore" }));
  const version = await (await waitFor(`http://127.0.0.1:${DEBUG_PORT}/json/version`)).json();
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  const cdp = new Cdp(ws);
  const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
  await cdp.send("Page.enable", {}, sessionId);
  await cdp.send("Runtime.enable", {}, sessionId);
  await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] }, sessionId);
  const problems = [];
  let checked = 0;
  const started = Date.now();
  for (const width of WIDTHS) {
    await cdp.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 }, sessionId);
    for (const path of paths) {
      const loaded = cdp.once("Page.loadEventFired", sessionId);
      await cdp.send("Page.navigate", { url: BASE + path }, sessionId);
      await loaded;
      await sleep(450);
      const { result } = await cdp.send("Runtime.evaluate", { expression: PROBE, returnByValue: true }, sessionId);
      for (const p of result.value ?? []) problems.push(`${width}px ${path}: ${p}`);
      checked++;
    }
    console.log(`${width}px: ${paths.length} routes checked`);
  }
  ws.close();
  cleanup();
  console.log(`
Checked ${checked} route/width combinations in ${Math.round((Date.now() - started) / 1e3)}s.`);
  if (problems.length) {
    console.log(`
${problems.length} problem(s):`);
    problems.forEach((p) => console.log(" - " + p));
    process.exit(1);
  }
  console.log("No horizontal overflow or header overlaps found.");
  process.exit(0);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
