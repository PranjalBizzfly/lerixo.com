import {
  Activity, Accessibility, AudioLines, Braces, Bug, ChartNoAxesCombined,
  Cloud, Code2, Compass, Eye, FileSearch, Gauge, Globe2, Link2, LockKeyhole,
  Monitor, Palette, ScanEye, Search, ShieldCheck, SpellCheck, type LucideIcon,
} from 'lucide-react'

export type AuditModule = { slug: string; name: string; description: string; category: 'Core & UX' | 'Tech & Security' | 'Integrations & AI'; icon: LucideIcon }

export const auditModules: AuditModule[] = [
  { slug: 'performance', name: 'Performance', description: 'Find slow pages, oversized assets, and Core Web Vitals regressions.', category: 'Core & UX', icon: Gauge },
  { slug: 'seo', name: 'SEO', description: 'Catch missing metadata, broken canonical tags, and search visibility issues.', category: 'Core & UX', icon: Search },
  { slug: 'accessibility', name: 'Accessibility', description: 'Surface WCAG barriers, missing labels, and keyboard navigation gaps.', category: 'Core & UX', icon: Accessibility },
  { slug: 'grammar', name: 'Grammar', description: 'Spot spelling, grammar, and punctuation mistakes across your pages.', category: 'Core & UX', icon: SpellCheck },
  { slug: 'content', name: 'Content', description: 'Identify thin, duplicated, stale, and incomplete page content.', category: 'Core & UX', icon: FileSearch },
  { slug: 'functional', name: 'Functional', description: 'Exercise interactive elements, forms, and key user journeys.', category: 'Core & UX', icon: Bug },
  { slug: 'visual', name: 'Visual', description: 'Detect layout shifts, rendering defects, and visual inconsistencies.', category: 'Core & UX', icon: Eye },
  { slug: 'tracking', name: 'Tracking', description: 'Verify analytics and marketing tags are present and firing correctly.', category: 'Integrations & AI', icon: Activity },
  { slug: 'customSearch', name: 'Custom Search', description: 'Search every page for your own regex patterns and required content.', category: 'Integrations & AI', icon: Compass },
  { slug: 'technical', name: 'Technical', description: 'Check HTTP health, redirects, broken links, and crawlability.', category: 'Tech & Security', icon: Braces },
  { slug: 'security', name: 'Security', description: 'Review transport security, exposed risks, and protective headers.', category: 'Tech & Security', icon: ShieldCheck },
  { slug: 'brand', name: 'Brand', description: 'Keep logos, brand colors, and tone consistent across your website.', category: 'Core & UX', icon: Palette },
  { slug: 'browser', name: 'Live Browser', description: 'Run real-browser Playwright checks on critical journeys.', category: 'Tech & Security', icon: Monitor },
  { slug: 'dns', name: 'DNS', description: 'Validate DNS propagation, domain configuration, and email authentication.', category: 'Tech & Security', icon: Globe2 },
  { slug: 'gtmetrix', name: 'GTmetrix', description: 'Bring GTmetrix speed grades and waterfall insights into each audit.', category: 'Integrations & AI', icon: ChartNoAxesCombined },
  { slug: 'pagespeed', name: 'PageSpeed', description: 'Enrich your report with Google PageSpeed Insights data.', category: 'Integrations & AI', icon: AudioLines },
  { slug: 'wordpress', name: 'WordPress', description: 'Check WordPress core, plugin exposure, and common configuration risks.', category: 'Integrations & AI', icon: Braces },
  { slug: 'nextjs', name: 'Next.js', description: 'Inspect Next.js rendering, metadata, assets, and deployment output.', category: 'Integrations & AI', icon: Code2 },
  { slug: 'hostedPlatform', name: 'Hosted Platform', description: 'Detect hosted platforms and flag platform-specific configuration issues.', category: 'Integrations & AI', icon: Cloud },
  { slug: 'visualReview', name: 'Visual Review', description: 'Get an AI-assisted review of screenshots against your visual standards.', category: 'Integrations & AI', icon: ScanEye },
]

export const tools = [
  { slug: 'quick-check', name: 'Quick check', desc: 'A quick pulse-check of any website’s health.', icon: Activity, color: 'indigo', result: 'Overall health score' },
  { slug: 'pixel-verifier', name: 'Pixel verifier', desc: 'See which tracking pixels are installed and firing.', icon: ScanEye, color: 'violet', result: 'Installed pixels' },
  { slug: 'headers-inspector', name: 'Headers inspector', desc: 'Inspect HTTP headers, security posture, and cookies.', icon: ShieldCheck, color: 'emerald', result: 'Security headers' },
  { slug: 'schema-validator', name: 'Schema validator', desc: 'Preview structured data and social sharing cards.', icon: Braces, color: 'blue', result: 'Structured data' },
  { slug: 'sitemap-robots', name: 'Sitemap & robots', desc: 'Check crawl directives, sitemaps, and index blockers.', icon: FileSearch, color: 'amber', result: 'Crawl configuration' },
  { slug: 'link-checker', name: 'Link checker', desc: 'Find broken, redirected, and slow links across a site.', icon: Link2, color: 'rose', result: 'Links checked' },
  { slug: 'ssl-tls', name: 'SSL / TLS checker', desc: 'Review certificate health and modern TLS configuration.', icon: LockKeyhole, color: 'teal', result: 'Certificate status' },
  { slug: 'dns-records', name: 'DNS records', desc: 'Look up DNS records and email authentication status.', icon: Globe2, color: 'cyan', result: 'DNS records' },
]

export const severityStyles: Record<string, string> = {
  Critical: 'critical', Major: 'major', Warning: 'warning', Notice: 'notice', Suggestion: 'suggestion',
}

export const issues = [
  { id: 1, severity: 'Critical', module: 'security', title: 'Content Security Policy header is missing', page: 'https://ullaa.com/', count: 12, status: 'Open', assignee: 'Unassigned', evidence: "HTTP/1.1 200 OK\\nX-Content-Type-Options: nosniff\\n// Missing: Content-Security-Policy", fix: "Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https:;" },
  { id: 2, severity: 'Critical', module: 'performance', title: 'Largest Contentful Paint exceeds 4.0 seconds', page: 'https://ullaa.com/collections/all', count: 8, status: 'In Progress', assignee: 'Priya S.', evidence: '<img src="/hero-large.jpg" width="2400" height="1600">\\n// Image is 2.8 MB and not preloaded', fix: '<link rel="preload" as="image" href="/hero.webp" fetchpriority="high">\\n<img src="/hero.webp" width="1200" height="800" loading="eager" fetchPriority="high" />' },
  { id: 3, severity: 'Major', module: 'seo', title: '12 pages have duplicate meta descriptions', page: 'https://ullaa.com/products/*', count: 12, status: 'Open', assignee: 'Unassigned', evidence: '<meta name="description" content="Shop our collection.">\\n// Same description found on 12 URLs', fix: '<meta name="description" content="Discover [product name] at Ullaa. Free shipping on orders over $50.">' },
  { id: 4, severity: 'Major', module: 'accessibility', title: 'Product images are missing alternative text', page: 'https://ullaa.com/collections/summer', count: 23, status: 'Open', assignee: 'Rahul K.', evidence: '<img src="/products/summer-dress.webp" alt="">\\n// Informative image has empty alt text', fix: '<img src="/products/summer-dress.webp" alt="Blue floral summer dress, front view" />' },
  { id: 5, severity: 'Warning', module: 'technical', title: 'Three internal links return 404', page: 'https://ullaa.com/pages/about', count: 3, status: 'Open', assignee: 'Unassigned', evidence: 'GET /pages/our-story → 404\\nGET /pages/returns-old → 404', fix: 'Update internal links to the current page URL, or add a permanent 301 redirect for retired pages.' },
  { id: 6, severity: 'Warning', module: 'tracking', title: 'Analytics event fires twice on checkout', page: 'https://ullaa.com/checkout', count: 1, status: 'In Progress', assignee: 'Priya S.', evidence: 'purchase event: fired 2×\\nsource: GTM container GTM-K8R4LX2', fix: 'Remove the duplicate purchase event trigger in Google Tag Manager and verify transaction_id deduplication.' },
  { id: 7, severity: 'Notice', module: 'grammar', title: 'Typo found in the shipping policy', page: 'https://ullaa.com/pages/shipping', count: 1, status: 'Open', assignee: 'Unassigned', evidence: 'We aim to dispatch your order with 2 business day.', fix: 'We aim to dispatch your order within 2 business days.' },
  { id: 8, severity: 'Suggestion', module: 'content', title: 'Add a descriptive heading to the contact page', page: 'https://ullaa.com/pages/contact', count: 1, status: 'Open', assignee: 'Unassigned', evidence: '<main>\\n  <h1>Contact</h1>\\n  <p>Get in touch...</p>', fix: '<h1>How can we help?</h1>\\n<p>Our team is here to answer your questions about orders, shipping, and returns.</p>' },
]

export const projects = [
  { id: 'ullaa', name: 'Ullaa Digital', url: 'ullaa.com', score: 84, color: '#818cf8', issues: '2 critical · 5 major · 11 warning', time: '12 min ago', company: 'Ullaa Digital', icon: 'U' },
  { id: '1xl', name: '1XL Commerce', url: 'shop.1xl.com', score: 92, color: '#34d399', issues: '0 critical · 2 major · 6 warning', time: '2 hours ago', company: 'Ullaa Digital', icon: '1' },
  { id: 'saas', name: 'SaaS Demo', url: 'app.saasdemo.io', score: 71, color: '#fbbf24', issues: '1 critical · 8 major · 14 warning', time: 'Yesterday', company: 'Ullaa Digital', icon: 'S' },
]

