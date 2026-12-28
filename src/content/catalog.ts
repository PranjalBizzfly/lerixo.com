// Product catalogue: the 20 audit modules, 8 standalone tools, severities and plans.
// Copy is taken from the existing landing page so every surface describes the product the same way.
import {
  Activity, BarChart3, BookOpen, Box, Code2, Cpu, Eye, FileCode, FileText, Flame, Globe,
  LayoutDashboard, Link2, Lock, Monitor, MousePointerClick, Search, Server, Shield, ShieldCheck,
  Sparkles, Terminal, Zap, type LucideIcon,
} from 'lucide-react';

export type ModuleCategory = 'Core & UX' | 'Technical & Security' | 'Integrations & AI';

export type AuditModule = {
  slug: string;
  name: string;
  category: ModuleCategory;
  desc: string;
  checks: string[];
  icon: LucideIcon;
  defaultEnabled: boolean;
  note?: string;
};

export const MODULES: AuditModule[] = [
  { slug: 'performance', name: 'Performance', category: 'Core & UX', icon: Zap, defaultEnabled: true,
    desc: 'TTFB, page weight, render-blocking, image bytes, compression.',
    checks: ['Time to first byte (TTFB)', 'Total page weight', 'Render-blocking resources', 'Image bytes per page', 'Text compression'] },
  { slug: 'seo', name: 'SEO', category: 'Core & UX', icon: Search, defaultEnabled: true,
    desc: 'Titles, meta, canonical, Open Graph, sitemap, alt text.',
    checks: ['Page titles', 'Meta descriptions', 'Canonical tags', 'Open Graph tags', 'Sitemap presence', 'Image alt text'] },
  { slug: 'accessibility', name: 'Accessibility', category: 'Core & UX', icon: Eye, defaultEnabled: true,
    desc: 'WCAG basics: alt text, labels, language, structure.',
    checks: ['Image alternative text', 'Form field labels', 'Document language', 'Heading structure'] },
  { slug: 'grammar', name: 'Grammar', category: 'Core & UX', icon: FileText, defaultEnabled: true,
    desc: 'Typos, double spaces, weak CTAs, lorem ipsum.',
    checks: ['Spelling mistakes', 'Double spaces', 'Weak calls to action', 'Leftover lorem ipsum'] },
  { slug: 'content', name: 'Content', category: 'Core & UX', icon: BookOpen, defaultEnabled: true,
    desc: 'UK/US spelling mixes, duplicate titles, brand casing, date formats.',
    checks: ['UK / US spelling mixed on one site', 'Duplicate page titles', 'Brand name casing', 'Inconsistent date formats'] },
  { slug: 'functional', name: 'Functional & UX', category: 'Core & UX', icon: MousePointerClick, defaultEnabled: true,
    desc: 'Broken CTAs, missing legal links, email fields without type="email".',
    checks: ['Broken calls to action', 'Missing legal links', 'Email fields without type="email"'] },
  { slug: 'visual', name: 'Visual & design', category: 'Core & UX', icon: LayoutDashboard, defaultEnabled: true,
    desc: 'Clickable non-buttons, favicon sizes, sticky header, dark mode.',
    checks: ['Clickable elements that are not buttons or links', 'Favicon sizes', 'Sticky header behaviour', 'Dark-mode support'] },
  { slug: 'tracking', name: 'Tracking', category: 'Integrations & AI', icon: Activity, defaultEnabled: true,
    desc: 'GTM, GA4, Meta Pixel, Clarity, Tawk, Hotjar: installed and matching.',
    checks: ['Google Tag Manager', 'Google Analytics 4', 'Meta Pixel', 'Microsoft Clarity', 'Tawk', 'Hotjar', 'IDs match your expected configuration'] },
  { slug: 'customSearch', name: 'Custom search', category: 'Technical & Security', icon: Terminal, defaultEnabled: true,
    desc: 'Checks your real email, phone, address and social links, plus custom regex rules and the footer year.',
    checks: ['Contact email present', 'Phone number present', 'Postal address present', 'Social profile links', 'Custom regex rules', 'Footer copyright year'] },
  { slug: 'technical', name: 'Technical hygiene', category: 'Technical & Security', icon: Code2, defaultEnabled: true,
    desc: 'target=_blank, deprecated tags, mixed content, headers.',
    checks: ['Unsafe target="_blank" links', 'Deprecated HTML tags', 'Mixed content', 'Response headers'] },
  { slug: 'security', name: 'Security', category: 'Technical & Security', icon: ShieldCheck, defaultEnabled: true,
    desc: 'SSL, headers, sensitive paths, leaked secrets.',
    checks: ['SSL certificate', 'Security headers', 'Exposed sensitive paths', 'Leaked secrets in page source'] },
  { slug: 'brand', name: 'Brand consistency', category: 'Core & UX', icon: Sparkles, defaultEnabled: true,
    desc: 'Primary and secondary hex colours and font on every audited page.',
    checks: ['Primary brand colour', 'Secondary brand colour', 'Brand font on every audited page'] },
  { slug: 'browser', name: 'Live browser', category: 'Technical & Security', icon: Monitor, defaultEnabled: false,
    desc: 'Optional Playwright engine: JS errors, Web Vitals, mobile tap targets.',
    checks: ['JavaScript console errors', 'Core Web Vitals in a real browser', 'Mobile tap-target sizes'],
    note: 'Runs headless Chromium via Playwright. Off by default.' },
  { slug: 'dns', name: 'DNS & email-auth', category: 'Technical & Security', icon: Server, defaultEnabled: true,
    desc: 'A, MX and NS records, SPF, DMARC, DKIM.',
    checks: ['A records', 'MX records', 'NS records', 'SPF', 'DMARC', 'DKIM'] },
  { slug: 'gtmetrix', name: 'GTmetrix', category: 'Integrations & AI', icon: BarChart3, defaultEnabled: false,
    desc: 'Real Lighthouse performance and Web Vitals (LCP, FCP, TBT, CLS) via the GTmetrix API.',
    checks: ['Lighthouse performance score', 'Largest Contentful Paint (LCP)', 'First Contentful Paint (FCP)', 'Total Blocking Time (TBT)', 'Cumulative Layout Shift (CLS)'],
    note: 'Requires a GTmetrix API key. Off by default.' },
  { slug: 'pagespeed', name: 'PageSpeed Insights', category: 'Integrations & AI', icon: Flame, defaultEnabled: true,
    desc: "Google's own Lighthouse run: Core Web Vitals and improvement opportunities.",
    checks: ['Lighthouse run by Google', 'Core Web Vitals', 'Improvement opportunities'] },
  { slug: 'wordpress', name: 'WordPress', category: 'Integrations & AI', icon: Globe, defaultEnabled: true,
    desc: 'Runs on WordPress sites: exposed wp-config backups, version disclosure, xmlrpc.php, REST API user enumeration.',
    checks: ['Exposed wp-config backups', 'WordPress version disclosure', 'xmlrpc.php exposure', 'REST API user enumeration'],
    note: 'Only runs when WordPress is detected.' },
  { slug: 'nextjs', name: 'Next.js', category: 'Integrations & AI', icon: Cpu, defaultEnabled: true,
    desc: 'Runs on Next.js sites: dev build in production, exposed source maps, images bypassing next/image.',
    checks: ['Development build served in production', 'Exposed source maps', 'Images bypassing next/image'],
    note: 'Only runs when Next.js is detected.' },
  { slug: 'hostedPlatform', name: 'Hosted site builders', category: 'Integrations & AI', icon: Box, defaultEnabled: true,
    desc: 'Shopify, Wix, Squarespace and Webflow: platform address, canonical and password wall checks.',
    checks: ['Platform default address still reachable', 'Canonical points at your domain', 'Password wall left switched on'],
    note: 'Only runs on Shopify, Wix, Squarespace and Webflow sites.' },
  { slug: 'visualReview', name: 'AI Visual Review', category: 'Integrations & AI', icon: Sparkles, defaultEnabled: true,
    desc: 'AI inspects the rendered page: icon legibility over photos, visual density and hierarchy (labelled AI-generated).',
    checks: ['Icon legibility over photos', 'Visual density', 'Visual hierarchy'],
    note: 'Findings are labelled as AI-generated.' },
];

export type Tool = { slug: string; name: string; desc: string; badge: string; icon: LucideIcon; checks: string[] };

export const TOOLS: Tool[] = [
  { slug: 'quick-check', name: 'Quick Check', desc: 'An audit of any URL in under 30 seconds.', badge: 'Popular', icon: Zap,
    checks: ['Response time', 'Page weight', 'Trackers found', 'Top findings by severity'] },
  { slug: 'pixel-verifier', name: 'Pixel Verifier', desc: 'Detect 24 analytics and ad pixels.', badge: '24 Trackers', icon: Activity,
    checks: ['Installed analytics and ad pixels', 'Pixel / container IDs', 'Whether each pixel fired'] },
  { slug: 'headers-inspector', name: 'Headers Inspector', desc: 'Security headers, CORS settings and cookie flags.', badge: 'Security', icon: Shield,
    checks: ['Security headers', 'CORS settings', 'Cookie flags'] },
  { slug: 'schema-validator', name: 'Schema Validator', desc: 'JSON-LD, Microdata, Open Graph and X card tags.', badge: 'Rich Snippets', icon: FileCode,
    checks: ['JSON-LD', 'Microdata', 'Open Graph tags', 'X (Twitter) card tags'] },
  { slug: 'sitemap-robots', name: 'Sitemap & Robots', desc: 'Robots groups, sitemap freshness and indexing blockers.', badge: 'Crawlability', icon: Globe,
    checks: ['robots.txt groups', 'Sitemap freshness', 'Indexing blockers'] },
  { slug: 'link-checker', name: 'Link Checker', desc: 'Check 60 links and sort them into OK, redirect, slow or broken.', badge: '60 Links', icon: Link2,
    checks: ['OK links', 'Redirects', 'Slow links', 'Broken links'] },
  { slug: 'ssl-tls', name: 'SSL / TLS', desc: 'Certificate chain, expiry, protocol, cipher and SAN.', badge: 'Cert Chain', icon: Lock,
    checks: ['Certificate chain', 'Expiry date', 'Protocol version', 'Cipher', 'Subject alternative names'] },
  { slug: 'dns-records', name: 'DNS Records', desc: 'A, AAAA, MX, TXT, NS and CNAME records, plus SPF and DMARC checks.', badge: 'Email Auth', icon: Server,
    checks: ['A / AAAA records', 'MX records', 'TXT records', 'NS records', 'CNAME records', 'SPF and DMARC'] },
];

export const SEVERITIES = ['critical', 'major', 'warning', 'notice', 'suggestion'] as const;
export type Severity = (typeof SEVERITIES)[number];

export const SEVERITY_META: Record<Severity, { label: string; desc: string; color: string; bg: string; border: string; dot: string }> = {
  critical: { label: 'Critical', desc: 'Breaks user flow, availability or SEO ranking. Fix today.', color: 'text-rose-700 dark:text-rose-300', bg: 'bg-rose-50 dark:bg-rose-500/15', border: 'border-rose-200 dark:border-rose-400/30', dot: 'bg-rose-600' },
  major: { label: 'Major', desc: 'Significant impact. Fix this sprint.', color: 'text-orange-700 dark:text-orange-300', bg: 'bg-orange-50 dark:bg-orange-500/15', border: 'border-orange-200 dark:border-orange-400/30', dot: 'bg-orange-600' },
  warning: { label: 'Warning', desc: 'Should fix soon. Not blocking.', color: 'text-amber-800 dark:text-amber-300', bg: 'bg-amber-50 dark:bg-amber-500/15', border: 'border-amber-200 dark:border-amber-400/30', dot: 'bg-amber-500' },
  notice: { label: 'Notice', desc: 'Best-practice nudge.', color: 'text-slate-600 dark:text-slate-300', bg: 'bg-slate-100 dark:bg-slate-400/15', border: 'border-slate-300 dark:border-slate-400/30', dot: 'bg-slate-500' },
  suggestion: { label: 'Suggestion', desc: 'Optional polish.', color: 'text-emerald-800 dark:text-emerald-300', bg: 'bg-emerald-50 dark:bg-emerald-500/15', border: 'border-emerald-200 dark:border-emerald-400/30', dot: 'bg-emerald-600' },
};

export type Plan = { name: string; price: string; period: string; badge?: string; features: string[]; cta: string; highlight: boolean };

export const PLANS: Plan[] = [
  { name: 'Free', price: '$0', period: '/ forever', cta: 'Start free', highlight: false,
    features: ['1 project', '10 audits / month', 'All 8 standalone tools', '7-day report share links'] },
  { name: 'Pro', price: '$19', period: '/ month', badge: 'Most popular', cta: 'Start Pro', highlight: true,
    features: ['20 projects', '1,000 audits / month', 'All 20 audit modules + Live Browser', 'Severity alerts + daily digest', 'AI summaries & PDF/JSON/CSV exports'] },
  { name: 'Enterprise', price: '$200', period: '/ month', cta: 'Contact sales', highlight: false,
    features: ['100 projects', 'Unlimited / custom audits', 'REST API keys & HMAC webhooks', 'Multi-company RBAC & priority SLA'] },
];

export const AI_PROVIDERS = ['OpenAI', 'Anthropic', 'Google Gemini', 'xAI Grok', 'Mistral', 'DeepSeek', 'Groq', 'OpenRouter'];

export const moduleBySlug = (slug?: string) => MODULES.find((m) => m.slug === slug);
export const toolBySlug = (slug?: string) => TOOLS.find((t) => t.slug === slug);
