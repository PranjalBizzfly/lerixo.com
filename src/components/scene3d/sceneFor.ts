// Which 3D scene each page shows: a model that acts out the page's subject, plus an icon for its angle on it.
// Every page has its own pair; The offer pages, /lerixo and /login have their own
// 3D artwork and are not listed. scripts/route-smoke.tsx fails if a page is missing here or two pages match.
import {
  Accessibility, Activity, AlertTriangle, Archive, ArrowRightLeft, Award, BadgeCheck, Banknote, BarChart3, Bookmark, BookOpen, Bot, Briefcase, Bug,
  Building2, Calendar, CalendarClock, Camera, Check, CheckCheck, CircleDot, CircleHelp, ClipboardCheck, ClipboardList, Clock, Code2, Coins, Contact,
  Copy, CreditCard, Database, Download, Eye, EyeOff, Factory, FileCheck, FileSearch, FileText, Fingerprint, Flame, FolderOpen, Gauge, Gift, GitBranch,
  GitCompare, Globe, Handshake, Heart, HeartHandshake, History, Hourglass, Image, Inbox, Info, KeyRound, Landmark, Laptop, Layers, LayoutDashboard,
  LayoutTemplate, Leaf, Lightbulb, LineChart, Link2, List, ListChecks, ListFilter, Lock, LogIn, Mail, MailCheck, Map, MapPin, Megaphone, MessageCircle,
  MessageSquare, Mic, Monitor, Moon, MousePointerClick, Package, PenLine, Percent, PieChart, Play, Plug, Plus, Power, Printer, Puzzle, Quote, Radio,
  Receipt, RefreshCw, Rocket, RotateCcw, Rss, Scale, Search, Send, Server, Settings, Share2, Shield, ShieldAlert, ShieldCheck, ShoppingBag,
  ShoppingCart, SlidersHorizontal, Smartphone, Smile, Sparkles, Star, Store, Tag, Target, Terminal, ThumbsUp, Timer, TrendingUp, User, UserCheck,
  UserCog, UserPlus, Users, Wand2, Webhook, Wifi, WifiOff, Wrench, X, Zap, type LucideIcon,
} from 'lucide-react';
import { MODULES, TOOLS } from '../../content/catalog';
import type { ModelName } from './models';

type Entry = [ModelName, LucideIcon];

const MODULE_MODELS: Record<string, ModelName> = {
  performance: 'gauge', seo: 'lens', accessibility: 'eye', grammar: 'pencil', content: 'book', functional: 'click', visual: 'layout', tracking: 'pulse', customSearch: 'terminal', technical: 'gears',
  security: 'shield', brand: 'swatches', browser: 'video', dns: 'server', gtmetrix: 'bars', pagespeed: 'rocket', wordpress: 'blocks', nextjs: 'chip', hostedPlatform: 'store', visualReview: 'compare',
};
const TOOL_MODELS: Record<string, ModelName> = {
  'quick-check': 'clock', 'pixel-verifier': 'modules', 'headers-inspector': 'wall', 'schema-validator': 'checklist', 'sitemap-robots': 'tree', 'link-checker': 'chain', 'ssl-tls': 'lock', 'dns-records': 'globe',
};

const PAGES: Record<string, Entry> = {
  '/': ['compare', Globe],
  // ---- product
  '/features': ['modules', Sparkles], '/how-it-works': ['belt', Play], '/security': ['shield', Lock], '/enterprise': ['city', Building2], '/integrations': ['puzzle', Plug], '/api': ['terminal', Code2], '/ai': ['chip', Bot],
  '/monitoring': ['pulse', Globe], '/reports': ['report', PieChart], '/alerts': ['bell', Mail], '/team-collaboration': ['people', MessageSquare], '/demo': ['video', Calendar], '/pricing': ['coins', Tag], '/modules': ['modules', ListChecks],
  '/tools': ['wrench', Zap], '/pricing/fair-price-guarantee': ['scale', Globe], '/pricing/deals_and_offers': ['tag', Gift], '/products': ['cards', Package], '/services': ['gears', HeartHandshake],
  // ---- solutions
  '/solutions': ['puzzle', Lightbulb], '/industries': ['city', Factory], '/solutions/ecommerce': ['bag', ShoppingCart], '/solutions/saas': ['cloud', RefreshCw], '/solutions/agencies': ['folder', Briefcase], '/solutions/publishers': ['news', PenLine],
  '/solutions/marketing-teams': ['horn', Target], '/solutions/developers': ['terminal', GitBranch], '/solutions/qa-teams': ['checklist', Bug], '/solutions/seo-teams': ['lens', TrendingUp], '/solutions/wordpress': ['blocks', PenLine],
  '/solutions/nextjs': ['chip', Zap], '/solutions/shopify': ['store', ShoppingBag], '/solutions/webflow': ['layout', MousePointerClick],
  // ---- company
  '/about': ['people', Info], '/about/our-story': ['book', Heart], '/about/mission-vision': ['summit', Eye], '/about/values': ['compass', Heart], '/about/leadership': ['leader', Star], '/about/team': ['people', Smile], '/about/locations': ['globe', MapPin],
  '/recognition': ['trophy', Award], '/customers': ['stars', Users], '/case-studies': ['folder', FileSearch], '/testimonials': ['stars', Quote], '/success-stories': ['trophy', TrendingUp], '/careers': ['rocket', Briefcase], '/press': ['news', Camera],
  '/news': ['news', Rss], '/media': ['video', Image], '/investors': ['trend', Banknote], '/sustainability': ['plant', Leaf], '/esg': ['globe', Leaf], '/csr': ['heart', Users], '/governance': ['scale', Landmark],
  '/partners': ['puzzle', Handshake], '/partners/become-a-partner': ['puzzle', UserPlus], '/partners/find-a-partner': ['compass', Users],
  '/vendors': ['belt', Package], '/vendors/become-a-vendor': ['contract', Package], '/vendors/requirements': ['checklist', Package], '/vendors/policies': ['folder', Shield],
  '/affiliates': ['tag', Link2], '/affiliates/join': ['coins', UserPlus], '/affiliates/terms': ['contract', Percent],
  // ---- resources
  '/resources': ['book', Download], '/community': ['chat', Users], '/faq': ['chat', CircleHelp], '/insights': ['trend', Lightbulb], '/guides': ['sign', BookOpen], '/research-reports': ['flask', BarChart3], '/whitepapers': ['report', FileText],
  '/webinars': ['video', Mic], '/events': ['calendar', MapPin], '/changelog': ['history', Rocket], '/roadmap': ['summit', Map], '/blog': ['pencil', Rss], '/status': ['server', Activity], '/share/:token': ['report', Share2],
  '/blog/:slug': ['news', BookOpen],
  '/blog/how-to-test-a-website-before-launching': ['rocket', ClipboardCheck], '/blog/improve-website-loading-speed': ['gauge', Timer], '/blog/seo-testing-guide': ['lens', BookOpen], '/blog/website-security-testing-explained': ['lock', ShieldAlert],
  '/blog/responsive-website-testing': ['phone', Laptop], '/blog/manual-vs-automated-testing': ['scale', Bot], '/blog/find-and-fix-broken-links': ['chain', Wrench], '/blog/website-accessibility-testing-guide': ['eye', Accessibility],
  '/blog/how-visual-regression-testing-works': ['compare', Image], '/blog/website-testing-best-practices-for-developers': ['checklist', Code2],
  // ---- ecosystem
  '/academy': ['cap', Play], '/resellers': ['tree', Store], '/marketplace': ['store', Puzzle], '/procurement': ['belt', ClipboardList], '/developers': ['terminal', Webhook], '/sandbox': ['blocks', Code2], '/labs': ['flask', Lightbulb],
  // ---- trust, support and contact
  '/trust': ['shield', BadgeCheck], '/trust/security': ['wall', ShieldCheck], '/trust/privacy': ['lock', EyeOff], '/trust/compliance': ['checklist', Landmark], '/trust/certifications': ['contract', BadgeCheck],
  '/feedback': ['stars', MessageSquare], '/feedback/complaints': ['mail', AlertTriangle], '/speak-up': ['horn', Mic], '/speak-up/anonymous-report': ['mask', EyeOff], '/speak-up/ethics': ['scale', Heart], '/speak-up/workplace': ['people', AlertTriangle],
  '/speak-up/whistleblower': ['mask', Megaphone], '/support': ['headset', CircleHelp], '/support/help-centre': ['headset', BookOpen], '/support/contact': ['headset', Mail], '/contact': ['mail', MessageCircle], '/contact/sales': ['chat', Coins],
  '/contact/media': ['horn', Camera], '/contact/partners': ['mail', Handshake], '/contact/locations': ['city', MapPin],
  // ---- legal
  '/legal': ['scale', FileText], '/legal/privacy': ['lock', User], '/legal/terms': ['contract', Scale], '/legal/cookies': ['cookie', Settings], '/legal/dpa': ['contract', Database], '/legal/sla': ['clock', Server], '/legal/acceptable-use': ['barrier', ThumbsUp],
  '/legal/subprocessors': ['tree', Building2], '/legal/gdpr': ['globe', ShieldCheck], '/legal/responsible-disclosure': ['wall', Bug], '/legal/accessibility': ['eye', FileCheck], '/legal/notices': ['news', Scale], '/legal/disclaimer': ['sign', Info],
  '/legal/licenses': ['contract', Copy],
  // ---- sign-in and setup
  '/signup': ['rocket', UserPlus], '/forgot-password': ['key', CircleHelp], '/reset-password': ['key', RotateCcw], '/verify-email': ['mail', MailCheck], '/magic-link': ['mail', Wand2], '/sso': ['key', Building2],
  '/two-factor': ['phone', ShieldCheck], '/invite/accept': ['people', MailCheck], '/onboarding/company': ['city', Users], '/onboarding/website': ['globe', Plus], '/onboarding/modules': ['switches', Layers], '/onboarding/team': ['people', UserPlus],
  '/onboarding/alerts': ['bell', Settings], '/onboarding/complete': ['trophy', CheckCheck],
  // ---- errors
  '/403': ['barrier', Lock], '/500': ['gears', AlertTriangle], '/maintenance': ['wrench', Clock], '/offline': ['cloud', WifiOff], '*': ['compass', Search],
  // ---- docs
  '/docs': ['book', Search],
  '/docs/getting-started/introduction': ['sign', Rocket], '/docs/getting-started/quickstart': ['rocket', Timer], '/docs/getting-started/first-audit': ['belt', Rocket], '/docs/getting-started/projects': ['folder', Plus],
  '/docs/getting-started/inviting-team': ['people', Send], '/docs/getting-started/plans-and-limits': ['coins', Gauge],
  '/docs/concepts/audits': ['checklist', Search], '/docs/concepts/modules': ['modules', BookOpen], '/docs/concepts/severity-levels': ['bars', AlertTriangle], '/docs/concepts/health-score': ['gauge', Heart], '/docs/concepts/crawling': ['tree', Search],
  '/docs/concepts/monitors': ['pulse', Monitor], '/docs/concepts/alerts': ['bell', Info], '/docs/concepts/reports': ['report', BookOpen],
  '/docs/guides/ci-cd': ['belt', GitBranch], '/docs/guides/scheduled-audits': ['calendar', RefreshCw], '/docs/guides/sharing-reports': ['cards', Share2], '/docs/guides/exporting-data': ['folder', Download], '/docs/guides/ai-summaries': ['chip', FileText],
  '/docs/guides/bring-your-own-ai-key': ['key', Bot], '/docs/guides/custom-search-rules': ['funnel', Search], '/docs/guides/brand-rules': ['swatches', Check], '/docs/guides/live-browser': ['click', Play], '/docs/guides/email-auth-setup': ['mail', ShieldCheck],
  '/docs/api/overview': ['terminal', Info], '/docs/api/authentication': ['lock', KeyRound], '/docs/api/api-keys': ['key', Code2], '/docs/api/audits': ['terminal', ClipboardCheck], '/docs/api/webhooks': ['chain', Webhook], '/docs/api/rate-limits': ['barrier', Gauge],
  '/docs/api/errors': ['terminal', AlertTriangle],
  '/docs/account/billing': ['card', Receipt], '/docs/account/security': ['shield', User], '/docs/account/sso': ['key', Users], '/docs/account/two-factor': ['phone', KeyRound], '/docs/account/data-retention': ['clock', Database], '/docs/account/privacy': ['mask', Shield],
  '/docs/troubleshooting/blocked-crawler': ['barrier', Bug], '/docs/troubleshooting/timeouts': ['clock', AlertTriangle], '/docs/troubleshooting/false-positives': ['scale', X], '/docs/troubleshooting/missing-pages': ['lens', FileSearch],
  '/docs/troubleshooting/email-delivery': ['mail', X],
  // ---- workspace
  '/app': ['bars', LayoutDashboard], '/app/activity': ['pulse', List], '/app/notifications': ['bell', Inbox], '/app/search': ['lens', List], '/app/getting-started': ['checklist', Rocket], '/app/help': ['headset', Smile],
  '/app/projects': ['folder', Globe], '/app/projects/new': ['blocks', Plus], '/app/projects/archived': ['folder', Archive],
  '/app/projects/:projectId': ['gauge', LayoutDashboard], '/app/projects/:projectId/audits': ['checklist', History], '/app/projects/:projectId/issues': ['funnel', Bug], '/app/projects/:projectId/pages': ['tree', FileText],
  '/app/projects/:projectId/modules': ['switches', ListChecks], '/app/projects/:projectId/monitors': ['pulse', Radio], '/app/projects/:projectId/schedules': ['calendar', Clock], '/app/projects/:projectId/reports': ['report', FolderOpen],
  '/app/projects/:projectId/history': ['history', Clock], '/app/projects/:projectId/trends': ['trend', FolderOpen], '/app/projects/:projectId/share': ['cards', Link2], '/app/projects/:projectId/integrations': ['puzzle', FolderOpen],
  '/app/projects/:projectId/alerts': ['bell', FolderOpen], '/app/projects/:projectId/settings': ['gears', SlidersHorizontal], '/app/projects/:projectId/settings/crawl': ['tree', Settings], '/app/projects/:projectId/settings/brand': ['swatches', Settings],
  '/app/projects/:projectId/settings/custom-search': ['funnel', Terminal], '/app/projects/:projectId/settings/tracking': ['pulse', Settings], '/app/projects/:projectId/settings/danger': ['bin', AlertTriangle],
  '/app/audits': ['checklist', List], '/app/audits/new': ['belt', Zap], '/app/audits/scheduled': ['calendar', CalendarClock], '/app/audits/compare': ['compare', GitCompare], '/app/audits/:auditId': ['gauge', ClipboardCheck],
  '/app/audits/:auditId/issues': ['funnel', ClipboardList], '/app/audits/:auditId/pages': ['tree', FileSearch], '/app/audits/:auditId/modules': ['modules', ClipboardCheck], '/app/audits/:auditId/summary': ['chip', Quote], '/app/audits/:auditId/log': ['terminal', List],
  '/app/issues': ['funnel', ListFilter], '/app/issues/assigned': ['people', UserCheck], '/app/issues/in-progress': ['wrench', Hourglass], '/app/issues/resolved': ['checklist', CheckCheck], '/app/issues/ignored': ['bin', EyeOff], '/app/issues/:issueId': ['lens', Bug],
  '/app/issues/severity/critical': ['bell', Flame], '/app/issues/severity/major': ['bars', Bug], '/app/issues/severity/warning': ['sign', AlertTriangle], '/app/issues/severity/notice': ['horn', Info], '/app/issues/severity/suggestion': ['pencil', Lightbulb],
  '/app/pages': ['tree', List], '/app/pages/:pageId': ['lens', FileText], '/app/modules': ['switches', Power],
  '/app/monitors': ['pulse', Eye], '/app/monitors/incidents': ['bell', AlertTriangle], '/app/monitors/uptime': ['clock', TrendingUp], '/app/monitors/ssl-expiry': ['lock', Hourglass], '/app/monitors/dns-changes': ['server', ArrowRightLeft],
  '/app/monitors/new': ['pulse', Plus], '/app/monitors/:monitorId': ['server', Wifi], '/app/tools': ['wrench', LayoutDashboard],
  '/app/reports': ['report', Printer], '/app/reports/shared': ['chain', Share2], '/app/reports/templates': ['cards', LayoutTemplate], '/app/reports/scheduled': ['report', CalendarClock], '/app/reports/new': ['report', Plus], '/app/reports/:reportId': ['report', Eye],
  '/app/analytics': ['bars', PieChart], '/app/analytics/trends': ['trend', LineChart],
  '/app/analytics/performance': ['gauge', LineChart], '/app/analytics/seo': ['lens', LineChart], '/app/analytics/accessibility': ['eye', LineChart], '/app/analytics/security': ['shield', LineChart],
  '/app/alerts': ['bell', History], '/app/alerts/rules': ['bell', ListFilter], '/app/alerts/channels': ['horn', Radio], '/app/alerts/digest': ['mail', List], '/app/alerts/rules/new': ['bell', Plus],
  '/app/team': ['people', Contact], '/app/team/roles': ['leader', KeyRound], '/app/team/invite': ['mail', UserPlus], '/app/team/:memberId': ['leader', User],
  '/app/settings': ['gears', Settings], '/app/settings/profile': ['cards', User], '/app/settings/security': ['shield', Fingerprint], '/app/settings/sessions': ['phone', Monitor], '/app/settings/notifications': ['bell', Smartphone],
  '/app/settings/appearance': ['swatches', Moon], '/app/settings/company': ['city', Settings], '/app/settings/companies': ['city', Layers], '/app/settings/api-keys': ['key', Terminal], '/app/settings/webhooks': ['chain', Send],
  '/app/settings/ai-providers': ['chip', Plug], '/app/settings/integrations': ['puzzle', Settings], '/app/settings/sso': ['key', UserCog], '/app/settings/audit-log': ['history', ShieldCheck], '/app/settings/data-export': ['belt', Download],
  '/app/billing': ['card', Banknote], '/app/billing/plans': ['cards', Star], '/app/billing/usage': ['bars', Gauge], '/app/billing/invoices': ['contract', Receipt], '/app/billing/payment-methods': ['card', CreditCard],
};

// Modules and tools: the same model everywhere it appears, with an icon for the kind of page.
for (const m of MODULES) {
  const model = MODULE_MODELS[m.slug] ?? 'modules';
  PAGES[`/modules/${m.slug}`] = [model, m.icon];
  PAGES[`/docs/modules/${m.slug}`] = [model, Bookmark];
  PAGES[`/app/modules/${m.slug}`] = [model, CircleDot];
}
for (const t of TOOLS) {
  const model = TOOL_MODELS[t.slug] ?? 'wrench';
  PAGES[`/tools/${t.slug}`] = [model, t.icon];
  PAGES[`/docs/tools/${t.slug}`] = [model, Bookmark];
  PAGES[`/app/tools/${t.slug}`] = [model, Terminal];
}

const hash = (s: string) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };

/** `known` is false when the page has no entry of its own and borrows its parent's. */
export function sceneFor(path: string): { model: ModelName; icon: LucideIcon; seed: number; known: boolean } {
  let p = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const seed = hash(p), known = p in PAGES;
  while (p && !(p in PAGES)) p = p.slice(0, p.lastIndexOf('/'));
  const [model, icon] = PAGES[p || '*'];
  return { model, icon, seed, known };
}
