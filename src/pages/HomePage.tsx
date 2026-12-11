import { useState, useEffect, useRef, useCallback, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  Activity, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BarChart3,
  Bell, BookOpen, Box, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  Clock, Code2, Copy, Cpu, CreditCard, Download, Eye, EyeOff, FileCode, Github,
  FileText, Flame, FolderKanban, Globe, HelpCircle, LayoutDashboard,
  Link2, Lock, Mail, Menu, Monitor, MousePointerClick, Play, Plus,
  RefreshCw, Search, Server, Share2, Shield, ShieldAlert, ShieldCheck,
  Sparkles, Sun, Moon, Terminal, Users, X, Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { WebsiteTesterLogo, SocialIconButtons, ThemeToggle } from '../components/brand';
import { MarketingFooter, MarketingHeader } from '../components/layout/MarketingLayout';
import { Workflow } from '../components/marketing/Workflow';
import { CountUp } from '../components/ui/reveal';
import { WebsiteXRay } from '../components/marketing/XRay';
import { HomeBackdrop } from '../components/marketing/HomeBackdrop';
import { LaserPortal } from '../components/marketing/LaserPortal';
import { normaliseUrl } from '../lib/validation';

// ============================================================================
// MOCK DATA & CONSTANTS
// ============================================================================

const AUDIT_MODULES = [
  { id: 'performance', name: 'Performance', category: 'Core & UX', desc: 'TTFB, page weight, render-blocking, image bytes, compression.', icon: Zap, enabled: true },
  { id: 'seo', name: 'SEO', category: 'Core & UX', desc: 'Titles, meta, canonical, OG, sitemap, alt-text.', icon: Search, enabled: true },
  { id: 'accessibility', name: 'Accessibility', category: 'Core & UX', desc: 'WCAG basics: alt text, labels, language, structure.', icon: Eye, enabled: true },
  { id: 'grammar', name: 'Grammar', category: 'Core & UX', desc: 'Typos, double spaces, weak CTAs, lorem ipsum.', icon: FileText, enabled: true },
  { id: 'content', name: 'Content', category: 'Core & UX', desc: 'UK/US mixing, duplicate titles, brand casing, date formats.', icon: BookOpen, enabled: true },
  { id: 'functional', name: 'Functional & UX', category: 'Core & UX', desc: 'Broken CTAs, missing legal links, email fields without type=email.', icon: MousePointerClick, enabled: true },
  { id: 'visual', name: 'Visual & design', category: 'Core & UX', desc: 'Clickable non-buttons, favicon sizes, sticky header, dark-mode.', icon: LayoutDashboard, enabled: true },
  { id: 'tracking', name: 'Tracking', category: 'Integrations & AI', desc: 'GTM, GA4, Pixel, Clarity, Tawk, Hotjar: installed and matching.', icon: Activity, enabled: true },
  { id: 'customSearch', name: 'Custom search', category: 'Technical & Security', desc: 'Checks your real email, phone, address and social links, plus custom patterns and the footer year.', icon: Terminal, enabled: true },
  { id: 'technical', name: 'Technical hygiene', category: 'Technical & Security', desc: 'target=_blank, deprecated tags, mixed content, headers.', icon: Code2, enabled: true },
  { id: 'security', name: 'Security', category: 'Technical & Security', desc: 'SSL, headers, sensitive paths, leaked secrets.', icon: ShieldCheck, enabled: true },
  { id: 'brand', name: 'Brand consistency', category: 'Core & UX', desc: 'Checks your primary and secondary colors and font on every audited page.', icon: Sparkles, enabled: true },
  { id: 'browser', name: 'Live browser', category: 'Technical & Security', desc: 'Optional Playwright engine: JS errors, Web Vitals, mobile tap targets.', icon: Monitor, enabled: false },
  { id: 'dns', name: 'DNS & email-auth', category: 'Technical & Security', desc: 'A / MX / NS records, SPF, DMARC, DKIM.', icon: Server, enabled: true },
  { id: 'gtmetrix', name: 'GTmetrix', category: 'Integrations & AI', desc: 'Real Lighthouse Performance + Web Vitals (LCP, FCP, TBT, CLS) via the GTmetrix API.', icon: BarChart3, enabled: false },
  { id: 'pagespeed', name: 'PageSpeed Insights', category: 'Integrations & AI', desc: "Google's own Lighthouse run: Core Web Vitals and improvement opportunities.", icon: Flame, enabled: true },
  { id: 'wordpress', name: 'WordPress', category: 'Integrations & AI', desc: 'Fires on WP sites: exposed wp-config backups, version disclosure, xmlrpc, REST user enumeration.', icon: Globe, enabled: true },
  { id: 'nextjs', name: 'Next.js', category: 'Integrations & AI', desc: 'Fires on Next.js sites: dev build in production, exposed source maps, images bypassing next/image.', icon: Cpu, enabled: true },
  { id: 'hostedPlatform', name: 'Hosted site builders', category: 'Integrations & AI', desc: 'Shopify, Wix, Squarespace, Webflow: platform address check, canonical, password wall.', icon: Box, enabled: true },
  { id: 'visualReview', name: 'AI Visual Review', category: 'Integrations & AI', desc: 'AI reviews the rendered page: icon readability over photos, visual density and hierarchy (labelled AI-generated).', icon: Sparkles, enabled: true },
];

const STANDALONE_TOOLS = [
  { id: 'quick-check', name: 'Quick Check', desc: 'Audit any URL in under 30 seconds.', icon: Zap, badge: 'Popular' },
  { id: 'pixel-verifier', name: 'Pixel Verifier', desc: 'Detect 24 analytics & ad pixels.', icon: Activity, badge: '24 Trackers' },
  { id: 'headers-inspector', name: 'Headers Inspector', desc: 'Security and CORS headers, cookie flags.', icon: Shield, badge: 'Security' },
  { id: 'schema-validator', name: 'Schema Validator', desc: 'JSON-LD, Microdata, OG, X Card.', icon: FileCode, badge: 'Rich Snippets' },
  { id: 'sitemap-robots', name: 'Sitemap & Robots', desc: 'Robots groups, sitemap freshness and indexing blockers.', icon: Globe, badge: 'Crawlability' },
  { id: 'link-checker', name: 'Link Checker', desc: 'Checks 60 links: OK, redirected, slow or broken.', icon: Link2, badge: '60 Links' },
  { id: 'ssl-tls', name: 'SSL / TLS', desc: 'Cert chain, expiry, protocol, cipher, SAN.', icon: Lock, badge: 'Cert Chain' },
  { id: 'dns-records', name: 'DNS Records', desc: 'A/AAAA/MX/TXT/NS/CNAME + SPF/DMARC checks.', icon: Server, badge: 'Email Auth' },
];

const SEVERITY_META = {
  critical: { label: 'Critical', desc: 'Breaks user flow, availability or SEO ranking. Fix today.', color: 'text-rose-700 dark:text-rose-300', bg: 'bg-rose-50 dark:bg-rose-500/15', border: 'border-rose-200 dark:border-rose-400/30', dot: 'bg-rose-600' },
  major: { label: 'Major', desc: 'Significant impact. Fix this sprint.', color: 'text-orange-700 dark:text-orange-300', bg: 'bg-orange-50 dark:bg-orange-500/15', border: 'border-orange-200 dark:border-orange-400/30', dot: 'bg-orange-600' },
  warning: { label: 'Warning', desc: 'Should fix soon. Not blocking.', color: 'text-amber-800 dark:text-amber-300', bg: 'bg-amber-50 dark:bg-amber-500/15', border: 'border-amber-200 dark:border-amber-400/30', dot: 'bg-amber-500' },
  notice: { label: 'Notice', desc: 'A best-practice reminder.', color: 'text-sky-700 dark:text-sky-300', bg: 'bg-sky-50 dark:bg-sky-500/15', border: 'border-sky-200 dark:border-sky-400/30', dot: 'bg-sky-600' },
  suggestion: { label: 'Suggestion', desc: 'Optional polish.', color: 'text-emerald-800 dark:text-emerald-300', bg: 'bg-emerald-50 dark:bg-emerald-500/15', border: 'border-emerald-200 dark:border-emerald-400/30', dot: 'bg-emerald-600' },
};

const FAQS = [
  {
    q: 'Does this run in a real browser?',
    a: 'By default, 19 of our 20 audit modules read the page HTML and network responses directly, so audits finish in seconds. When you need JavaScript to actually run, Core Web Vitals, or mobile tap-target checks, turn on the optional Live Browser module. It uses a real Chromium browser (via Playwright).'
  },
  {
    q: 'Where is my data stored?',
    a: 'All workspace data is kept separate for each company account. Frequent uptime checks are deleted automatically after 90 days, while your audit history and resolved issues are kept for the lifetime of your project.'
  },
  {
    q: 'Can I share a report with non-users?',
    a: 'Yes. For any project audit you can create a signed public share link with an expiry date you choose. It is ideal for sending to clients or outside contractors, and they do not need to log in. You can also export reports as PDF, JSON, or CSV.'
  },
  {
    q: 'Is the AI summary required?',
    a: 'Not at all. Every check gives consistent, rule-based results out of the box. AI executive summaries and per-issue code fixes are completely optional, and you can use your own API key from OpenAI, Anthropic, Google Gemini, xAI Grok, Mistral, DeepSeek, Groq, or OpenRouter.'
  },
  {
    q: 'Is there a REST API?',
    a: 'Yes. Create company API keys with limited permissions in your workspace. Use them to start audits when you deploy (CI/CD), fetch projects and issues through REST endpoints, and get signed webhooks (HMAC-SHA256) in real time when a new regression is found.'
  }
];

const INITIAL_PROJECTS = [
  {
    id: 'proj-ullaa',
    company: 'Ullaa Digital',
    name: 'Ullaa Main Marketing',
    url: 'https://ullaa.com',
    score: 88,
    lastRun: '14 mins ago',
    pagesCrawled: 42,
    stack: ['Next.js', 'GA4', 'GTM'],
    counts: { critical: 1, major: 3, warning: 7, notice: 12, suggestion: 5 }
  },
  {
    id: 'proj-1xl',
    company: '1XL Storefront',
    name: '1XL E-Commerce Store',
    url: 'https://shop.1xl.com',
    score: 74,
    lastRun: '2 hours ago',
    pagesCrawled: 128,
    stack: ['Shopify', 'Meta Pixel', 'Clarity'],
    counts: { critical: 3, major: 6, warning: 14, notice: 9, suggestion: 8 }
  },
  {
    id: 'proj-saas',
    company: 'Ullaa Digital',
    name: 'SaaS Demo Portal',
    url: 'https://app.saasdemo.io',
    score: 94,
    lastRun: '1 day ago',
    pagesCrawled: 19,
    stack: ['React', 'PostHog', 'Stripe'],
    counts: { critical: 0, major: 1, warning: 4, notice: 8, suggestion: 6 }
  }
];

const INITIAL_ISSUES = [
  {
    id: 'iss-101',
    severity: 'critical',
    module: 'dns',
    title: 'DMARC policy missing or set to p=none on apex domain',
    page: 'https://ullaa.com',
    otherPagesCount: 0,
    status: 'Open',
    detectedAt: 'Today, 15:42 IST',
    evidence: `_dmarc.ullaa.com TXT record returned NXDOMAIN.\nWithout DMARC enforcement, outbound alert emails risk spoofing and spam folder placement.`,
    aiFix: `# Add this TXT record to your DNS provider:\nHost: _dmarc\nType: TXT\nValue: v=DMARC1; p=quarantine; rua=mailto:dmarc@ullaa.com; pct=100; adkim=s; aspf=s`,
    history: ['Detected first on Dec 09, 2026', 'Confirmed across 3 authoritative NS servers']
  },
  {
    id: 'iss-102',
    severity: 'major',
    module: 'nextjs',
    title: 'Hero banner bypasses next/image optimization (1.84 MB raw PNG)',
    page: 'https://ullaa.com/features',
    otherPagesCount: 4,
    status: 'Open',
    detectedAt: 'Today, 15:42 IST',
    evidence: `<img src="/assets/hero-dashboard-raw.png" alt="Dashboard preview" class="w-full rounded-xl" />\nPayload: 1,842 KB (uncompressed PNG, no srcset or WebP/AVIF negotiation).`,
    aiFix: `import Image from 'next/image';\n\n<Image\n  src="/assets/hero-dashboard-raw.png"\n  alt="Dashboard preview"\n  width={1200}\n  height={720}\n  priority\n  className="w-full rounded-xl"\n/>`,
    history: ['Introduced in deploy #418 (Dec 08)', 'Same rule triggered on /features, /pricing, /enterprise, /about']
  },
  {
    id: 'iss-103',
    severity: 'major',
    module: 'security',
    title: 'Content-Security-Policy header missing frame-ancestors directive',
    page: 'https://ullaa.com/login',
    otherPagesCount: 11,
    status: 'In Progress',
    detectedAt: 'Yesterday, 18:10 IST',
    evidence: `HTTP/2 200 OK\nstrict-transport-security: max-age=63072000; includeSubDomains\nx-content-type-options: nosniff\ncontent-security-policy: <missing>`,
    aiFix: `// next.config.js headers()\n{\n  key: 'Content-Security-Policy',\n  value: "default-src 'self'; frame-ancestors 'none'; upgrade-insecure-requests;"\n}`,
    history: ['Persisted across last 3 audits', 'Assigned to @dipak']
  },
  {
    id: 'iss-104',
    severity: 'warning',
    module: 'accessibility',
    title: 'Newsletter input field missing associated <label> or aria-label',
    page: 'https://ullaa.com/blog',
    otherPagesCount: 18,
    status: 'Open',
    detectedAt: '2 days ago',
    evidence: `<input type="email" placeholder="Enter your work email" class="px-4 py-2" />`,
    aiFix: `<label htmlFor="footer-email" className="sr-only">Work email address</label>\n<input id="footer-email" type="email" placeholder="Enter your work email" />`,
    history: ['Detected across all 18 blog post templates']
  },
  {
    id: 'iss-105',
    severity: 'notice',
    module: 'customSearch',
    title: 'Footer copyright year matches 2026, but secondary legal modal still references 2024',
    page: 'https://ullaa.com/privacy',
    otherPagesCount: 1,
    status: 'Resolved',
    detectedAt: '3 days ago',
    evidence: `Regex match /©\\s*20(2[0-5])/ matched "© 2024 Ullaa Inc." at line 214.`,
    aiFix: `<span>© {new Date().getFullYear()} Website Tester. All rights reserved.</span>`,
    history: ['Marked Resolved on Dec 08, 2026']
  }
];

const CRAWLED_PAGES = [
  { url: 'https://ullaa.com/', status: 200, ttfb: '68ms', lcp: '1.1s', size: '412 KB', issues: 2 },
  { url: 'https://ullaa.com/features', status: 200, ttfb: '74ms', lcp: '2.9s', size: '2.1 MB', issues: 4 },
  { url: 'https://ullaa.com/pricing', status: 200, ttfb: '62ms', lcp: '1.3s', size: '490 KB', issues: 1 },
  { url: 'https://ullaa.com/login', status: 200, ttfb: '81ms', lcp: '0.9s', size: '310 KB', issues: 2 },
  { url: 'https://ullaa.com/blog/core-web-vitals', status: 200, ttfb: '95ms', lcp: '1.6s', size: '640 KB', issues: 3 },
  { url: 'https://ullaa.com/old-promo', status: 301, ttfb: '41ms', lcp: '—', size: '0 KB', issues: 0 },
];

// ============================================================================
// FLOATING DOUBLE-RING SCROLL BUTTON (DOWN AT TOP -> UP WHEN SCROLLED)
// ============================================================================

// ============================================================================
// HORIZONTAL CARD TRACK (SNAP CAROUSEL + ARROW CONTROLS)
// ============================================================================

const useScrollTrack = (resetKey: unknown = null) => {
  const ref = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [update, resetKey]);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' });
  };

  return { ref, canLeft, canRight, scroll };
};

const TrackArrows = ({ track, label }) => (
  <div className="flex items-center gap-2 shrink-0">
    {[
      { dir: -1, Icon: ArrowLeft, enabled: track.canLeft, text: `Scroll ${label} left` },
      { dir: 1, Icon: ArrowRight, enabled: track.canRight, text: `Scroll ${label} right` },
    ].map(({ dir, Icon, enabled, text }) => (
      <button
        key={dir}
        type="button"
        onClick={() => track.scroll(dir)}
        disabled={!enabled}
        aria-label={text}
        title={text}
        className="w-11 h-11 rounded-full bg-surface border border-line text-brand-ink shadow-sm flex items-center justify-center transition duration-200 hover:bg-brand hover:text-white hover:border-brand disabled:opacity-35 disabled:hover:bg-surface disabled:hover:text-brand-ink disabled:hover:border-line disabled:cursor-not-allowed"
      >
        <Icon className="w-4 h-4 stroke-[2.25]" />
      </button>
    ))}
  </div>
);

const TRACK_CLASS =
  'flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 scroll-px-4 sm:scroll-px-6 pt-2 pb-6';
const TRACK_CARD_CLASS =
  'wt-card shrink-0 w-[290px] min-w-[290px] sm:w-[320px] sm:min-w-[320px] snap-start p-5 rounded-2xl bg-surface border border-line shadow-[0_4px_16px_rgba(15,23,42,0.05)] flex flex-col justify-between';

// ============================================================================
// HEADER QUICK SEARCH (CENTERED PILL + FLOATING POPOVER)
// ============================================================================

const HeaderQuickSearch = ({ onSelectTool, onSelectModule }) => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // "/" focuses the search from anywhere on the page
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (document.activeElement as HTMLElement)?.tagName;
      const visible = inputRef.current?.offsetParent != null; // skip the hidden (mobile/desktop) twin
      if (e.key === '/' && visible && !['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const q = query.trim().toLowerCase();
  const matches = (...fields: string[]) => !q || fields.some((f) => f.toLowerCase().includes(q));
  const results = [
    ...STANDALONE_TOOLS.filter((t) => matches(t.name, t.desc, t.badge)).map((t) => ({ kind: 'tool', item: t })),
    ...AUDIT_MODULES.filter((m) => matches(m.name, m.id, m.desc, m.category)).map((m) => ({ kind: 'module', item: m })),
  ];
  const shown = q ? results.slice(0, 10) : results.slice(0, 8);

  const choose = (r) => {
    setOpen(false);
    setQuery('');
    inputRef.current?.blur();
    if (r.kind === 'tool') onSelectTool(r.item.id);
    else onSelectModule(r.item.id);
  };

  const onInputKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === 'Escape') {
      setOpen(false);
      inputRef.current?.blur();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, shown.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && shown[activeIdx]) {
      e.preventDefault();
      choose(shown[activeIdx]);
    }
  };

  return (
    <div ref={wrapRef} className="relative w-full max-w-sm">
      <label className="group h-10 w-full pl-4 pr-2 rounded-full bg-subtle border border-line hover:border-line focus-within:border-brand focus-within:bg-surface focus-within:shadow-[0_0_0_4px_rgba(16,185,129,0.10)] flex items-center gap-2.5 transition">
        <Search className="w-4 h-4 text-brand-ink shrink-0" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls="header-quick-search-results"
          aria-label="Search audit modules and tools"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIdx(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onInputKeyDown}
          placeholder="Search 20 audit modules or 8 tools..."
          className="w-full min-w-0 bg-transparent text-[13px] text-ink placeholder:text-muted focus:outline-none focus-visible:outline-none"
        />
        <kbd className="hidden sm:inline-flex items-center justify-center w-6 h-6 text-[11px] font-mono font-semibold bg-surface rounded-md border border-line text-muted shrink-0">
          /
        </kbd>
      </label>

      <AnimatePresence>
        {open && (
          <motion.div
            id="header-quick-search-results"
            role="listbox"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full mt-2 rounded-2xl bg-surface border border-line shadow-[0_20px_50px_rgba(15,23,42,0.14)] overflow-hidden z-50"
          >
            <div className="max-h-80 overflow-y-auto p-1.5">
              {shown.length === 0 && (
                <div className="px-3 py-6 text-center text-xs text-muted">
                  No modules or tools match “{query}”.
                </div>
              )}
              {shown.map((r, idx) => {
                const Icon = r.item.icon;
                const active = idx === activeIdx;
                return (
                  <button
                    key={`${r.kind}-${r.item.id}`}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => choose(r)}
                    className={`w-full px-2.5 py-2 rounded-xl flex items-center gap-3 text-left transition ${active ? 'bg-brand-soft' : 'hover:bg-subtle'}`}
                  >
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${r.kind === 'tool' ? 'bg-brand text-white' : 'bg-brand-soft text-brand-ink'}`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-ink truncate">{r.item.name}</span>
                      <span className="block text-[11px] text-body truncate">{r.item.desc}</span>
                    </span>
                    <span className="text-[10px] font-mono font-semibold text-brand-ink uppercase shrink-0">
                      {r.kind === 'tool' ? 'Tool' : 'Module'}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="px-3 py-2 border-t border-line bg-subtle flex items-center justify-between text-[10px] font-mono text-muted">
              <span>↑↓ navigate · ↵ open</span>
              <span>esc close</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ============================================================================
// REUSABLE PILLS & HEALTH RING
// ============================================================================

const SeverityPill = ({ severity, count = undefined }) => {
  const meta = SEVERITY_META[severity] || SEVERITY_META.notice;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${meta.bg} ${meta.color} ${meta.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
      <span className="capitalize">{meta.label}</span>
      {typeof count === 'number' && <span className="font-mono font-semibold ml-0.5">{count}</span>}
    </span>
  );
};

const HealthRing = ({ score, size = 48 }) => {
  const radius = (size - 6) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const strokeColor = score >= 85 ? '#10B981' : score >= 70 ? '#D97706' : '#E11D48';

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="-rotate-90" width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={radius} className="stroke-line" strokeWidth="4" fill="transparent" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={strokeColor}
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="transparent"
        />
      </svg>
      <span className="absolute text-xs font-mono font-bold text-ink">{score}</span>
    </div>
  );
};

export default function HomePage() {
  const navigate = useNavigate();
  // Legacy view names now map to real routes.
  const setView = (v: string) => navigate(v === 'auth' ? '/signup' : v === 'dashboard' ? '/app' : '/');
  const [heroUrl, setHeroUrl] = useState('');
  const [heroUrlError, setHeroUrlError] = useState('');
  const [moduleCategory, setModuleCategory] = useState('All 20');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [cookieDismissed, setCookieDismissed] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'modules' | 'tools' | 'resources' | null
  const [workflowExpanded, setWorkflowExpanded] = useState(false);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredModules =
    moduleCategory === 'All 20'
      ? AUDIT_MODULES
      : AUDIT_MODULES.filter((m) => m.category === moduleCategory);

  // Keyed on view so listeners re-bind when returning to the landing page.
  const modulesTrack = useScrollTrack(moduleCategory);
  const toolsTrack = useScrollTrack(null);

  const openTool = (toolId) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    navigate(`/tools/${toolId}`);
  };

  // Jump to a module card from the header search: show all, then bring the card into view.
  const focusModule = (moduleId) => {
    setOpenDropdown(null);
    setModuleCategory('All 20');
    window.setTimeout(() => {
      const card = document.getElementById(`module-${moduleId}`);
      const track = modulesTrack.ref.current;
      document.getElementById('modules')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (card && track) {
        track.scrollTo({ left: card.offsetLeft - track.offsetLeft - 24, behavior: 'smooth' });
        card.animate(
          [{ boxShadow: '0 0 0 0 rgba(16,185,129,0.55)' }, { boxShadow: '0 0 0 6px rgba(16,185,129,0)' }],
          { duration: 1100, delay: 450, iterations: 2 }
        );
      }
    }, 60);
  };

  const handleHeroQuickCheck = (e) => {
    e.preventDefault();
    const target = normaliseUrl(heroUrl);
    if (!target) {
      setHeroUrlError('Enter a valid website address, e.g. https://example.com');
      return;
    }
    setHeroUrlError('');
    navigate(`/tools/quick-check?url=${encodeURIComponent(target)}`);
  };

  return (
    <div
      id="top"
      onClick={() => openDropdown && setOpenDropdown(null)}
      className="relative isolate min-h-screen bg-canvas text-body overflow-x-clip"
    >
      {/* Moving background (aurora, grid, particles) behind everything */}
      <HomeBackdrop />
      {/* Green hero atmosphere */}
      <div aria-hidden className="wt-hero-glow pointer-events-none absolute inset-x-0 top-0 h-[1050px] -z-10" />
      {/* Shared site header: logo, Modules / Tools / Product / Solutions / Resources dropdowns */}
      <MarketingHeader />

      {/* =====================================================================
          HERO SECTION (SPLIT 2-COLUMN WITH ORBITAL AUDIT RADAR)
      ===================================================================== */}
      <section className="relative wt-container pt-10 sm:pt-14 pb-16">
        <div className="grid lg:grid-cols-2 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-10 xl:gap-14 items-center">
          {/* Left Column */}
          <div className="min-w-0 space-y-6">
            <div
              data-reveal="fade"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-line shadow-xs text-xs font-medium text-body"
            >
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              Live · 20 audit modules · 8 standalone tools
            </div>

            {/* Word-by-word reveal (global scroll-reveal system, src/lib/reveal.ts) */}
            <h1
              data-reveal="words"
              aria-label="Catch Website Issues Before Users Do."
              className="text-4xl sm:text-6xl xl:text-[4rem] font-extrabold tracking-tight text-ink leading-[1.06]"
            >
              {['Catch', 'Website', 'Issues'].map((w, i) => (
                <span key={w} aria-hidden className="wt-word" style={{ ['--i' as string]: i }}>{w}&nbsp;</span>
              ))}
              <span aria-hidden className="text-brand-ink block sm:inline">
                {['Before', 'Users', 'Do.'].map((w, i) => (
                  <span key={w} className="wt-word" style={{ ['--i' as string]: i + 3 }}>{w}{i < 2 ? '\u00a0' : ''}</span>
                ))}
              </span>
            </h1>

            <p
              data-reveal="up"
              data-delay="200"
              className="text-base text-body leading-relaxed max-w-xl"
            >
              20 audit modules. 8 standalone inspection tools. Domain monitoring that watches every site you run.
              Email alerts that fire on the severity you choose, with a digest for the rest. AI-written executive
              summaries. Per-issue PDF reports.
            </p>

            {/* Primary CTA Buttons (Matching Jupiter Hero Style) */}
            <div
              data-reveal="up"
              data-delay="300"
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                onClick={() => setView('auth')}
                className="px-6 py-3.5 rounded-full bg-brand hover:bg-brand-strong text-white text-sm font-semibold shadow-lg shadow-brand/20 flex items-center gap-2 transition"
              >
                Start Free <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#how-it-works"
                className="px-6 py-3.5 rounded-full bg-surface hover:bg-brand-soft/70 border border-line text-sm font-semibold text-ink shadow-xs transition"
              >
                See What's Inside
              </a>
            </div>

            {/* Embedded Instant URL Quick-Check Input */}
            <div className="max-w-lg">
              <form
                onSubmit={handleHeroQuickCheck}
                noValidate
                aria-label="Quick website check"
                className={`p-1.5 rounded-full bg-surface border shadow-md shadow-shade/5 flex items-center gap-2 transition-colors ${heroUrlError ? 'border-rose-500/70' : 'border-line'}`}
              >
                <Globe className="w-4 h-4 text-brand-ink ml-3 shrink-0" />
                <input
                  type="url"
                  inputMode="url"
                  value={heroUrl}
                  onChange={(e) => { setHeroUrl(e.target.value); if (heroUrlError) setHeroUrlError(''); }}
                  placeholder="Paste a URL for a Quick Check in under 30 seconds..."
                  aria-label="Website URL"
                  aria-invalid={Boolean(heroUrlError) || undefined}
                  aria-describedby={heroUrlError ? 'hero-url-error' : undefined}
                  className="w-full bg-transparent text-xs sm:text-sm font-mono text-ink placeholder:text-muted focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-brand-soft hover:bg-brand text-brand-ink hover:text-white text-xs font-bold transition shrink-0"
                >
                  Quick Check →
                </button>
              </form>
              {heroUrlError && (
                <p id="hero-url-error" role="alert" className="text-xs text-rose-600 dark:text-rose-300 mt-2 ml-4">
                  {heroUrlError}
                </p>
              )}
            </div>

            {/* Trust Checkmarks (Matching Reference) */}
            <div data-reveal-stagger="fade" data-delay="450" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-body pt-1">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-ink" /> 20 audit modules
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-ink" /> Per-issue PDF & JSON reports
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-ink" /> Role-based company access
              </span>
            </div>
          </div>

          {/* Right Column: Website X-Ray illustration (sample data, labelled) */}
          <div className="min-w-0 flex justify-center" data-reveal="scale" data-delay="200">
            <div className="relative w-full max-w-[640px]">
              <WebsiteXRay />
            </div>
          </div>
        </div>
      </section>

      {/* Laser inspection portal: issues in, scan gate, clean report out (illustration, sample data) */}
      <section aria-labelledby="portal-title" className="wt-container pb-16">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-brand-ink" data-reveal="fade">How an audit works</span>
          <h2 id="portal-title" data-reveal="up" className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">Issues In, Clean Report Out</h2>
          <p data-reveal="fade" className="mt-2 text-sm text-body">Your pages pass through the scan gate. Every problem is found and ranked, so you can fix it and watch the score climb.</p>
        </div>
        <div data-reveal="up"><LaserPortal /></div>
      </section>

      {/* Scroll-triggered product facts (all numbers come from the product catalogue) */}
      <section aria-label="Website Tester in numbers" className="wt-container pb-16">
        <div data-reveal-stagger="up" className="grid grid-cols-2 md:grid-cols-5 gap-3 [&>*:last-child]:col-span-2 md:[&>*:last-child]:col-span-1">
          {[
            { v: 20, l: 'Audit modules', to: '/modules' },
            { v: 8, l: 'Standalone tools', to: '/tools' },
            { v: 24, l: 'Pixels the Pixel Verifier detects', to: '/tools/pixel-verifier' },
            { v: 5, l: 'Severity levels', to: '/docs' },
            { v: 8, l: 'AI providers you can bring', to: '/ai' },
          ].map((s) => (
            <Link key={s.l} to={s.to} className="wt-card group p-5 rounded-2xl bg-surface border border-line text-left">
              <CountUp value={s.v} className="block text-3xl sm:text-4xl font-extrabold text-ink tracking-tight" />
              <span className="mt-1 block text-xs text-body group-hover:text-ink transition-colors">{s.l}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================================
          HOW IT WORKS (3-COLUMN WHITE CARDS + EXPANDABLE INTERACTIVE WORKFLOW)
      ===================================================================== */}
      <section
        id="how-it-works"
        className="relative py-14 sm:py-16 bg-subtle/90 border-y border-line"
      >
        {/* Subtle Architectural Grid Overlay */}
        <div
          className="absolute inset-0 opacity-35 pointer-events-none wt-grid-lines"
          style={{ backgroundSize: '56px 56px' }}
        />

        <div className="relative wt-container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span data-reveal="fade" className="inline-block px-3.5 py-1 rounded-full bg-brand-soft border border-brand/15 text-brand-ink text-[11px] font-bold tracking-wider uppercase mb-3">
              HOW IT WORKS
            </span>
            {/* Headline effects differ per section: zoom · rise · wipe · track · mask · underline */}
            <h2 data-reveal="zoom" className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight">
              From URL to Report{' '}
              <span data-reveal="highlight" data-delay="200" className="block">in Seven Steps</span>
            </h2>
            <p data-reveal="fade" data-delay="100" className="text-sm sm:text-base text-body mt-3">
              Click a step or let it play. The preview on the right is an illustration of each stage.
            </p>
          </div>
          <div data-reveal="up" data-delay="200"><Workflow /></div>
          <div className="mt-8 text-center">
            <Link to="/how-it-works" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:underline">
              Read the full walkthrough <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          20 AUDIT MODULES — HORIZONTAL SNAP TRACK
      ===================================================================== */}
      <section id="modules" className="bg-canvas/40 border-b border-line">
        <div className="wt-container py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
            <div className="max-w-2xl">
              <span data-reveal="fade" className="inline-block px-3 py-1 rounded-full bg-brand-soft text-brand-ink text-[11px] font-bold uppercase tracking-wider mb-2">
                20 Audit Engines
              </span>
              <h2 data-reveal="rise" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
                20 Modules That Look at Your Site Like a Senior Reviewer Would.
              </h2>
              <p data-reveal="fade" data-delay="100" className="text-sm text-body mt-2">
                Every module reports issues tagged by severity that you can filter, export, and assign. Turn any combination on or off for each project.
              </p>
            </div>
            <TrackArrows track={modulesTrack} label="audit modules" />
          </div>

          <div data-reveal="fade" data-delay="200" className="flex flex-wrap items-center gap-2 mb-2" role="tablist" aria-label="Filter audit modules">
            {['All 20', 'Core & UX', 'Technical & Security', 'Integrations & AI'].map((cat) => {
              const count = cat === 'All 20' ? null : AUDIT_MODULES.filter((m) => m.category === cat).length;
              const active = moduleCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setModuleCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition border ${
                    active
                      ? 'bg-brand text-white border-brand shadow-sm'
                      : 'bg-surface text-body border-line hover:border-brand/40 hover:text-brand-ink'
                  }`}
                >
                  {cat}
                  {count !== null && <span className={`ml-1.5 font-mono ${active ? 'text-white/75' : 'text-muted'}`}>{count}</span>}
                </button>
              );
            })}
          </div>

          <div ref={modulesTrack.ref} className={TRACK_CLASS} data-drag-scroll data-reveal-stagger="up">
            {filteredModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <article key={mod.id} id={`module-${mod.id}`} className={`group ${TRACK_CARD_CLASS}`}>
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-brand-soft group-hover:bg-brand text-brand-ink group-hover:text-white flex items-center justify-center transition-colors duration-300">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <span className="text-[11px] font-mono text-muted group-hover:text-brand-ink transition-colors">
                        {mod.id}
                      </span>
                    </div>
                    <h3 className="text-[15px] font-bold text-ink mb-1.5">{mod.name}</h3>
                    <p className="text-[13px] text-body leading-relaxed">{mod.desc}</p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-line flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-muted">{mod.category}</span>
                    <span className={`inline-flex items-center gap-1.5 font-semibold ${mod.enabled ? 'text-brand-ink' : 'text-muted'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${mod.enabled ? 'bg-brand' : 'bg-line-strong'}`} />
                      {mod.enabled ? 'On by default' : 'Optional'}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8 STANDALONE TOOLS — HORIZONTAL SNAP TRACK
      ===================================================================== */}
      <section id="tools" className="bg-subtle/90">
        <div className="wt-container py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
            <div className="max-w-2xl">
              <span data-reveal="fade" className="inline-block px-3 py-1 rounded-full bg-brand-soft text-brand-ink text-[11px] font-bold uppercase tracking-wider mb-2">
                8 Free One-URL Tools
              </span>
              <h2 data-reveal="wipe" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
                One-URL Checks for When You Don't Need a Full Project.
              </h2>
              <p data-reveal="fade" data-delay="100" className="text-sm text-body mt-2">
                No login. No project. Paste a URL, get an answer. Available to every plan, including free.
              </p>
            </div>
            <TrackArrows track={toolsTrack} label="standalone tools" />
          </div>

          <div ref={toolsTrack.ref} className={TRACK_CLASS} data-drag-scroll data-reveal-stagger="up">
            {STANDALONE_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  onClick={() => openTool(tool.id)}
                  className={`group text-left ${TRACK_CARD_CLASS}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shadow-sm shadow-brand/20">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-brand-soft text-brand-ink font-semibold">
                        {tool.badge}
                      </span>
                    </div>
                    <h3 className="text-[15px] font-bold text-ink mb-1.5">{tool.name}</h3>
                    <p className="text-[13px] text-body leading-relaxed">{tool.desc}</p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-line text-xs font-bold text-brand-ink flex items-center gap-1.5">
                    Try it free <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEVERITY VOCABULARY + PRICING + FAQ
      ===================================================================== */}
      <section className="wt-container py-12">
        <div data-reveal="up" className="p-6 sm:p-8 rounded-3xl bg-surface border border-line shadow-xs">
          <div className="text-xs font-mono uppercase tracking-wider text-muted mb-4">
            5 Standard Severity Levels
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:col-span-1" data-reveal-stagger="up" data-delay="150">
            {Object.entries(SEVERITY_META).map(([key, meta]) => (
              <div key={key} className="wt-card wt-card-soft p-3.5 rounded-2xl bg-subtle border border-line space-y-2">
                <SeverityPill severity={key} />
                <p className="text-xs text-body leading-relaxed">{meta.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="wt-container py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span data-reveal="fade" className="inline-block px-3 py-1 rounded-full bg-brand-soft text-brand-ink text-[11px] font-bold uppercase tracking-wider mb-2">
            Plans & Pricing
          </span>
          <h2 data-reveal="track" className="text-3xl sm:text-4xl font-extrabold text-ink">Plans for Every <span data-reveal="highlight" data-delay="200">Team.</span></h2>
          <p data-reveal="fade" data-delay="100" className="text-sm text-body mt-2">
            Start on the free plan. Upgrade for higher quotas, more modules, longer retention, and priority support.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto" data-reveal-stagger="up">
          {[
            {
              name: 'Free',
              price: '$0',
              period: '/ forever',
              features: ['1 project', '10 audits / month', 'All 8 standalone tools', '7-day report share links'],
              cta: 'Start Free',
              highlight: false,
            },
            {
              name: 'Pro',
              price: '$19',
              period: '/ month',
              badge: 'Most popular',
              features: [
                '20 projects',
                '1,000 audits / month',
                'All 20 audit modules + Live Browser',
                'Severity alerts + daily digest',
                'AI summaries & PDF/JSON/CSV exports',
              ],
              cta: 'Start Pro',
              highlight: true,
            },
            {
              name: 'Enterprise',
              price: '$200',
              period: '/ month',
              features: [
                '100 projects',
                'Unlimited / custom audits',
                'REST API keys & signed (HMAC) webhooks',
                'Multi-company role-based access & priority SLA',
              ],
              cta: 'Start Enterprise',
              highlight: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`wt-card wt-card-strong p-7 rounded-3xl border flex flex-col justify-between ${
                plan.highlight
                  ? 'bg-surface border-2 border-brand shadow-xl shadow-shade/10'
                  : 'bg-surface border-line shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-ink">{plan.name}</span>
                  {plan.badge && (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-brand-soft text-brand-ink">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-ink">{plan.price}</span>
                  <span className="text-xs font-mono text-muted">{plan.period}</span>
                </div>
                <ul className="mt-6 space-y-2.5 text-xs text-body">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-ink shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => navigate(plan.name === 'Enterprise' ? '/contact' : '/signup')}
                className={`mt-8 w-full py-3 rounded-full text-xs font-semibold transition ${
                  plan.highlight
                    ? 'bg-brand hover:bg-brand-strong text-white shadow-md shadow-brand/15'
                    : 'bg-subtle hover:bg-brand-soft text-ink border border-line'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-xs font-mono text-muted mt-6">
          Cancel anytime. Stripe and Razorpay supported. Prices are shown for your country automatically.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/pricing#compare" className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-line bg-surface text-sm font-semibold text-ink hover:border-brand/50">
            Compare every plan feature <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/pricing#recommender" className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-brand-soft text-sm font-semibold text-brand-ink hover:brightness-110">
            Which plan is right for me?
          </Link>
        </div>
      </section>

      <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h2 data-reveal="mask" className="text-2xl sm:text-3xl font-extrabold text-ink text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4" data-reveal-stagger="up">
          {FAQS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={item.q} className="rounded-2xl bg-surface border border-line overflow-hidden shadow-xs">
                <button
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 sm:py-6 text-left flex items-center justify-between gap-4 text-sm sm:text-[15px] font-bold text-ink"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`w-4 h-4 text-brand-ink transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 -mt-1 text-xs sm:text-sm text-body leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          PRE-FOOTER MINT GRID CTA CARD (MATCHING image_d0491f.jpg)
      ===================================================================== */}
      <section className="wt-container pt-8 pb-24">
        <div
          data-reveal="scale"
          className="relative rounded-[28px] p-8 sm:p-12 text-center overflow-hidden border border-line shadow-sm wt-cta-panel"
        >
          {/* Grid Lines */}
          <div
            className="absolute inset-0 opacity-45 pointer-events-none wt-grid-lines"
            style={{ backgroundSize: '48px 48px' }}
          />
          {/* Floating Geometric Shapes like Reference */}
          <div className="hidden sm:block absolute top-8 left-14 w-11 h-11 rounded-2xl bg-surface/60 dark:bg-white/[0.06] shadow-sm rotate-6 pointer-events-none" />
          <div className="hidden sm:block absolute bottom-8 right-16 w-14 h-14 rounded-full bg-surface/65 dark:bg-white/[0.06] shadow-sm pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 data-reveal="underline" data-delay="150" className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight">
              <span className="wt-hl-line">Ready to Catch Every Website Issue?</span>
            </h2>
            <p className="text-sm sm:text-base text-body">
              No card, no project, no setup. Paste a URL into Quick Check and see what we find.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  navigate('/tools/quick-check');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-xl bg-brand hover:bg-brand-strong text-white text-xs sm:text-sm font-semibold shadow-md shadow-brand/20 flex items-center gap-2 transition"
              >
                Try Quick Check <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="mailto:dipak@1xl.com"
                className="px-6 py-3 rounded-xl bg-surface hover:bg-subtle text-ink text-xs sm:text-sm font-semibold shadow-xs transition"
              >
                Contact Us
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-body pt-2">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-brand-ink" /> Works with any URL or framework
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-brand-ink" /> First-party cookies only
              </span>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />

      {/* =====================================================================
          FLOATING DOUBLE-RING SCROLL BUTTON (DOWN AT TOP -> UP WHEN SCROLLED)
      ===================================================================== */}

      {/* =====================================================================
          DISMISSIBLE FIRST-PARTY COOKIE NOTICE (BOTTOM LEFT)
      ===================================================================== */}
      <AnimatePresence>
        {!cookieDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 left-5 z-40 max-w-xs p-3.5 rounded-2xl bg-surface/98 border border-line shadow-xl flex items-start justify-between gap-3"
          >
            <p className="text-[11px] text-body leading-relaxed">
              First-party cookies only (1 session cookie). Zero third-party tracking.
            </p>
            <button
              onClick={() => setCookieDismissed(true)}
              className="text-muted hover:text-ink p-1"
              aria-label="Dismiss cookie notice"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
