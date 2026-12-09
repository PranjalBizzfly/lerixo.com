import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Activity, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, BarChart3,
  Bell, BookOpen, Box, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  Clock, Code2, Copy, Cpu, CreditCard, Download, Eye, EyeOff, FileCode, Github,
  FileText, Flame, FolderKanban, Globe, HelpCircle, Key, LayoutDashboard,
  Link2, Lock, Mail, Menu, Monitor, MousePointerClick, Play, Plus,
  RefreshCw, Search, Server, Share2, Shield, ShieldAlert, ShieldCheck,
  Sliders, Sparkles, Sun, Moon, Terminal, Users, X, Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ============================================================================
// MOCK DATA & CONSTANTS
// ============================================================================

const AUDIT_MODULES = [
  { id: 'performance', name: 'Performance', category: 'Core & UX', desc: 'TTFB, page weight, render-blocking, image bytes, compression.', icon: Zap, enabled: true },
  { id: 'seo', name: 'SEO', category: 'Core & UX', desc: 'Titles, meta, canonical, OG, sitemap, alt-text.', icon: Search, enabled: true },
  { id: 'accessibility', name: 'Accessibility', category: 'Core & UX', desc: 'WCAG basics — alt, labels, language, structure.', icon: Eye, enabled: true },
  { id: 'grammar', name: 'Grammar', category: 'Core & UX', desc: 'Typos, double spaces, weak CTAs, lorem ipsum.', icon: FileText, enabled: true },
  { id: 'content', name: 'Content', category: 'Core & UX', desc: 'UK/US mixing, duplicate titles, brand casing, date formats.', icon: BookOpen, enabled: true },
  { id: 'functional', name: 'Functional & UX', category: 'Core & UX', desc: 'Broken CTAs, missing legal links, form-without-type=email.', icon: MousePointerClick, enabled: true },
  { id: 'visual', name: 'Visual & design', category: 'Core & UX', desc: 'Clickable non-buttons, favicon sizes, sticky header, dark-mode.', icon: LayoutDashboard, enabled: true },
  { id: 'tracking', name: 'Tracking', category: 'Integrations & AI', desc: 'GTM, GA4, Pixel, Clarity, Tawk, Hotjar — installed & matching.', icon: Activity, enabled: true },
  { id: 'customSearch', name: 'Custom search', category: 'Technical & Security', desc: 'Verify real email, phone, address, socials + custom regex & footer year.', icon: Terminal, enabled: true },
  { id: 'technical', name: 'Technical hygiene', category: 'Technical & Security', desc: 'target=_blank, deprecated tags, mixed content, headers.', icon: Code2, enabled: true },
  { id: 'security', name: 'Security', category: 'Technical & Security', desc: 'SSL, headers, sensitive paths, leaked secrets.', icon: ShieldCheck, enabled: true },
  { id: 'brand', name: 'Brand consistency', category: 'Core & UX', desc: 'Primary/secondary hex + font on every audited page.', icon: Sparkles, enabled: true },
  { id: 'browser', name: 'Live browser', category: 'Technical & Security', desc: 'Optional Playwright engine — JS errors, Web Vitals, mobile tap targets.', icon: Monitor, enabled: false },
  { id: 'dns', name: 'DNS & email-auth', category: 'Technical & Security', desc: 'A / MX / NS records, SPF, DMARC, DKIM.', icon: Server, enabled: true },
  { id: 'gtmetrix', name: 'GTmetrix', category: 'Integrations & AI', desc: 'Real Lighthouse Performance + Web Vitals (LCP, FCP, TBT, CLS) via GTmetrix API.', icon: BarChart3, enabled: false },
  { id: 'pagespeed', name: 'PageSpeed Insights', category: 'Integrations & AI', desc: "Google's own Lighthouse run — Core Web Vitals and opportunities.", icon: Flame, enabled: true },
  { id: 'wordpress', name: 'WordPress', category: 'Integrations & AI', desc: 'Fires on WP sites: exposed wp-config backups, version disclosure, xmlrpc, REST user enumeration.', icon: Globe, enabled: true },
  { id: 'nextjs', name: 'Next.js', category: 'Integrations & AI', desc: 'Fires on Next.js sites: dev build in production, exposed source maps, images bypassing next/image.', icon: Cpu, enabled: true },
  { id: 'hostedPlatform', name: 'Hosted site builders', category: 'Integrations & AI', desc: 'Shopify, Wix, Squarespace, Webflow: platform address check, canonical, password wall.', icon: Box, enabled: true },
  { id: 'visualReview', name: 'AI Visual Review', category: 'Integrations & AI', desc: 'AI inspects rendered page: icon legibility over photos, visual density & hierarchy (labelled AI-generated).', icon: Sparkles, enabled: true },
];

const STANDALONE_TOOLS = [
  { id: 'quick-check', name: 'Quick Check', desc: 'Sub-30s audit on any URL.', icon: Zap, badge: 'Popular' },
  { id: 'pixel-verifier', name: 'Pixel Verifier', desc: 'Detect 24 analytics & ad pixels.', icon: Activity, badge: '24 Trackers' },
  { id: 'headers-inspector', name: 'Headers Inspector', desc: 'Security & CORS posture, cookie flags.', icon: Shield, badge: 'Security' },
  { id: 'schema-validator', name: 'Schema Validator', desc: 'JSON-LD, Microdata, OG, X Card.', icon: FileCode, badge: 'Rich Snippets' },
  { id: 'sitemap-robots', name: 'Sitemap & Robots', desc: 'Robots groups, sitemap recency, SEO blockers.', icon: Globe, badge: 'Crawlability' },
  { id: 'link-checker', name: 'Link Checker', desc: 'HEAD-check 60 links — ok/redirect/slow/broken.', icon: Link2, badge: '60 Links' },
  { id: 'ssl-tls', name: 'SSL / TLS', desc: 'Cert chain, expiry, protocol, cipher, SAN.', icon: Lock, badge: 'Cert Chain' },
  { id: 'dns-records', name: 'DNS Records', desc: 'A/AAAA/MX/TXT/NS/CNAME + SPF/DMARC checks.', icon: Server, badge: 'Email Auth' },
];

const SEVERITY_META = {
  critical: { label: 'Critical', desc: 'Breaks user flow, availability or SEO ranking. Fix today.', color: 'text-rose-700 dark:text-rose-300', bg: 'bg-rose-50 dark:bg-rose-500/15', border: 'border-rose-200 dark:border-rose-400/30', dot: 'bg-rose-600' },
  major: { label: 'Major', desc: 'Significant impact. Fix this sprint.', color: 'text-orange-700 dark:text-orange-300', bg: 'bg-orange-50 dark:bg-orange-500/15', border: 'border-orange-200 dark:border-orange-400/30', dot: 'bg-orange-600' },
  warning: { label: 'Warning', desc: 'Should fix soon. Not blocking.', color: 'text-amber-800 dark:text-amber-300', bg: 'bg-amber-50 dark:bg-amber-500/15', border: 'border-amber-200 dark:border-amber-400/30', dot: 'bg-amber-500' },
  notice: { label: 'Notice', desc: 'Best-practice nudge.', color: 'text-sky-700 dark:text-sky-300', bg: 'bg-sky-50 dark:bg-sky-500/15', border: 'border-sky-200 dark:border-sky-400/30', dot: 'bg-sky-600' },
  suggestion: { label: 'Suggestion', desc: 'Optional polish.', color: 'text-emerald-800 dark:text-emerald-300', bg: 'bg-emerald-50 dark:bg-emerald-500/15', border: 'border-emerald-200 dark:border-emerald-400/30', dot: 'bg-emerald-600' },
};

const FAQS = [
  {
    q: 'Does this run in a real browser?',
    a: 'By default, 19 of our 20 audit modules run against a high-speed static HTML & network parser so audits finish in seconds. Whenever you need JS runtime execution, Core Web Vitals, or mobile tap-target checks, toggle on the optional Live Browser module powered by real headless Chromium via Playwright.'
  },
  {
    q: 'Where is my data stored?',
    a: 'All workspace data is strictly isolated per company account. High-frequency uptime pings are automatically pruned after 90 days, while your structured project audit history and resolved issue trails remain stored for the lifetime of your project.'
  },
  {
    q: 'Can I share a report with non-users?',
    a: 'Yes. Every project audit supports generating a cryptographically signed public share link with configurable expiration dates—perfect for sending to clients or external contractors without requiring a login. You can also export reports as PDF, JSON, or CSV.'
  },
  {
    q: 'Is the AI summary required?',
    a: 'Not at all. Every check produces deterministic, rule-based diagnostics out of the box. AI executive summaries and per-issue code patches are completely optional, and you can bring your own API key across OpenAI, Anthropic, Google Gemini, xAI Grok, Mistral, DeepSeek, Groq, or OpenRouter.'
  },
  {
    q: 'Is there a REST API?',
    a: 'Yes. Generate scoped company API keys from your workspace to trigger audits on CI/CD deploys, query projects and issues via REST endpoints, and receive real-time HMAC-SHA256 signed webhooks when new regressions are detected.'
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
// CUSTOM BRAND & SOCIAL SVG ICONS
// ============================================================================

const WebsiteTesterLogo = ({ darkText = true }) => (
  <div className="flex items-center gap-2.5 select-none">
    <div className="website-tester-logo-mark relative w-8 h-8 rounded-full bg-gradient-to-br from-brand to-accent flex items-center justify-center shadow-md shadow-brand/20 overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_30%,#86EFAC,transparent)]" />
      <svg className="website-tester-logo-symbol w-5 h-5 text-white" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.75" strokeDasharray="3 2" />
        <circle cx="12" cy="12" r="4" fill="#FFB3CF" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="17.5" cy="6.5" r="2" fill="#7DA2FF" />
      </svg>
    </div>
    <span className={`website-tester-wordmark font-bold text-lg tracking-tight ${darkText ? 'text-ink' : 'text-white'}`}>
      Website Tester
    </span>
  </div>
);

const SocialIconButtons = () => {
  const socials = [
    {
      name: 'Facebook',
      href: '#facebook',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: '#instagram',
      svg: (
        <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: '#linkedin',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M6.5 8.5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM5 10h3v9H5v-9zm5 0h2.9v1.2h.1c.4-.8 1.4-1.5 2.9-1.5 3.1 0 3.6 2 3.6 4.7V19h-3v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1V19h-3v-9z" />
        </svg>
      ),
    },
    {
      name: 'X (Twitter)',
      href: '#x',
      svg: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: '#youtube',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.2 5 12 5 12 5s-4.2 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.8.8 2.2.9 1.6.1 6.8.2 6.8.2s4.2 0 7-.1c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5c0-1.6-.2-3.2-.2-3.2zM10 14.5v-5l5 2.5-5 2.5z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex items-center gap-2.5">
      {socials.map((s) => (
        <a
          key={s.name}
          href={s.href}
          aria-label={s.name}
          title={s.name}
          onClick={(e) => e.preventDefault()}
          className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-brand border border-white/10 hover:border-brand/50 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
        >
          {s.svg}
        </a>
      ))}
    </div>
  );
};

// ============================================================================
// FLOATING DOUBLE-RING SCROLL BUTTON (DOWN AT TOP -> UP WHEN SCROLLED)
// ============================================================================

const FloatingDoubleRingScrollButton = () => {
  const [isScrolledDown, setIsScrolledDown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolledDown(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    if (isScrolledDown) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      aria-label={isScrolledDown ? 'Scroll to top' : 'Scroll down'}
      title={isScrolledDown ? 'Back to top' : 'Scroll down'}
      className="fixed bottom-6 right-6 z-50 w-13 h-13 p-1 rounded-full border-2 border-brand bg-surface/95 backdrop-blur-md shadow-xl shadow-shade/15 flex items-center justify-center group cursor-pointer"
    >
      <span className="w-10 h-10 rounded-full border border-brand/40 bg-brand-soft group-hover:bg-brand text-brand-ink group-hover:text-white flex items-center justify-center transition-colors duration-200">
        {isScrolledDown ? (
          <ArrowUp className="w-4 h-4 stroke-[2.5]" />
        ) : (
          <ArrowDown className="w-4 h-4 stroke-[2.5]" />
        )}
      </span>
    </motion.button>
  );
};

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
  'shrink-0 w-[290px] min-w-[290px] sm:w-[320px] sm:min-w-[320px] snap-start p-5 rounded-2xl bg-surface border border-line shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_32px_rgba(15,23,42,0.10)] hover:border-brand/40 hover:-translate-y-1 transition duration-300 ease-out will-change-transform flex flex-col justify-between';

// ============================================================================
// THEME (DARK / LIGHT) — stored on <html data-theme> + localStorage
// ============================================================================

const getTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

const ThemeToggle = ({ className = '' }) => {
  const [theme, setTheme] = useState(getTheme);
  const next = theme === 'dark' ? 'light' : 'dark';

  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('wt-theme', next); } catch {}
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={`relative h-9 w-[68px] shrink-0 rounded-full border border-line-strong bg-subtle p-1 flex items-center transition-colors hover:border-brand/50 ${className}`}
    >
      <span
        className={`absolute top-1 left-1 h-7 w-7 rounded-full bg-gradient-to-br from-brand to-accent shadow-md shadow-brand/30 transition-transform duration-300 ease-out ${theme === 'dark' ? 'translate-x-[30px]' : 'translate-x-0'}`}
      />
      <span className={`relative z-10 w-7 h-7 flex items-center justify-center transition-colors ${theme === 'light' ? 'text-white' : 'text-muted'}`}>
        <Sun className="w-3.5 h-3.5" />
      </span>
      <span className={`relative z-10 w-7 h-7 ml-[2px] flex items-center justify-center transition-colors ${theme === 'dark' ? 'text-white' : 'text-muted'}`}>
        <Moon className="w-3.5 h-3.5" />
      </span>
    </button>
  );
};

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

  const onInputKeyDown = (e: React.KeyboardEvent) => {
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
      <label className="group h-10 w-full pl-4 pr-2 rounded-full bg-subtle border border-line hover:border-line focus-within:border-brand focus-within:bg-surface focus-within:shadow-[0_0_0_4px_rgba(230,46,115,0.10)] flex items-center gap-2.5 transition">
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

// ============================================================================
// ANIMATED HERO ORBITAL AUDIT RADAR (INSPIRED BY JUPITER REFERENCE)
// ============================================================================

const OrbitalAuditRadar = () => {
  const innerNodes = [
    { label: 'Performance', angle: -55, status: 'ok' },
    { label: 'SEO & Meta', angle: 25, status: 'ok' },
    { label: 'Playwright', angle: 145, status: 'ok' },
  ];

  const outerNodes = [
    { label: 'DNS & DMARC', angle: -95, status: 'alert' },
    { label: 'SSL / TLS', angle: -30, status: 'ok' },
    { label: 'AI Visual', angle: 35, status: 'ok' },
    { label: 'PageSpeed', angle: 95, status: 'alert' },
    { label: 'Security', angle: 160, status: 'ok' },
    { label: 'Brand Hex', angle: 215, status: 'ok' },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center py-4">
      {/* Floating Top-Left Metric Pill */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="z-20 self-start sm:ml-6 mb-[-18px] px-4 py-2.5 rounded-2xl bg-surface shadow-lg shadow-shade/8 border border-line"
      >
        <div className="text-lg font-extrabold text-brand-ink leading-none">20 Engines</div>
        <div className="text-[11px] text-muted mt-0.5">watching every deploy</div>
      </motion.div>

      {/* Concentric Orbital Stage */}
      <div className="relative w-[320px] h-[320px] sm:w-[390px] sm:h-[390px] flex items-center justify-center">
        {/* Ambient Soft Radial Glow */}
        <div className="absolute w-64 h-64 rounded-full bg-brand/15 blur-3xl pointer-events-none" />

        {/* Outer Dashed Orbit */}
        <div className="absolute inset-2 rounded-full border border-dashed border-brand/20" />
        {/* Middle Dashed Orbit */}
        <div className="absolute inset-12 sm:inset-14 rounded-full border border-dashed border-brand/25" />
        {/* Inner Soft Ring */}
        <div className="absolute inset-24 sm:inset-28 rounded-full border border-brand/20 bg-brand-soft/40" />

        {/* Orbit Ring Labels */}
        <span className="absolute top-0 text-[9px] font-mono tracking-widest uppercase text-muted bg-subtle px-2">
          CONTINUOUS MONITORING
        </span>
        <span className="absolute top-10 sm:top-12 text-[9px] font-mono tracking-widest uppercase text-muted bg-subtle px-2">
          20 AUDIT MODULES
        </span>

        {/* Center Core Planet */}
        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-brand via-brand to-accent shadow-xl shadow-brand/30 flex flex-col items-center justify-center text-white border-4 border-surface"
        >
          <div className="w-16 h-1.5 rounded-full bg-white/30 mb-1" />
          <span className="text-xs font-bold tracking-tight">Website</span>
          <span className="text-[10px] font-mono text-white/80">Tester</span>
          <div className="w-12 h-1 rounded-full bg-white/25 mt-1" />
        </motion.div>

        {/* Inner Ring Nodes */}
        {innerNodes.map((node) => {
          const rad = (node.angle * Math.PI) / 180;
          const r = 92;
          const x = Math.cos(rad) * r;
          const y = Math.sin(rad) * r;
          return (
            <div
              key={node.label}
              style={{ transform: `translate(${x}px, ${y}px)` }}
              className="absolute z-20 flex flex-col items-center"
            >
              <span className="w-4 h-4 rounded-full bg-surface border-2 border-brand shadow-sm flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-brand" />
              </span>
              <span className="mt-1 text-[10px] font-semibold text-body bg-surface/90 px-1.5 py-0.5 rounded shadow-xs whitespace-nowrap">
                {node.label}
              </span>
            </div>
          );
        })}

        {/* Outer Ring Nodes */}
        {outerNodes.map((node) => {
          const rad = (node.angle * Math.PI) / 180;
          const r = 152;
          const x = Math.cos(rad) * r;
          const y = Math.sin(rad) * r;
          const isAlert = node.status === 'alert';
          return (
            <div
              key={node.label}
              style={{ transform: `translate(${x}px, ${y}px)` }}
              className="absolute z-20 flex flex-col items-center"
            >
              <span
                className={`w-4 h-4 rounded-full bg-surface border-2 shadow-sm flex items-center justify-center ${
                  isAlert ? 'border-rose-500 animate-pulse' : 'border-brand'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isAlert ? 'bg-rose-500' : 'bg-brand'}`} />
              </span>
              <span className="mt-1 text-[10px] font-semibold text-body bg-surface/90 px-1.5 py-0.5 rounded shadow-xs whitespace-nowrap">
                {node.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Floating Bottom-Right Metric Pill */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="z-20 self-end sm:mr-6 mt-[-22px] mb-3 px-4 py-2.5 rounded-2xl bg-surface shadow-lg shadow-shade/8 border border-line"
      >
        <div className="text-lg font-extrabold text-amber-700 dark:text-amber-300 leading-none">&lt; 5 min</div>
        <div className="text-[11px] text-muted mt-0.5">to first triaged audit</div>
      </motion.div>

      {/* Live Execution Feed Cards (Matching Reference) */}
      <div className="w-full max-w-md space-y-2 mt-1">
        <div className="px-3.5 py-2.5 rounded-xl bg-surface border border-rose-200 dark:border-rose-400/30 shadow-xs flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 truncate">
            <span className="text-rose-600 font-bold">⚠</span>
            <span className="font-semibold text-ink">DNS & DMARC</span>
            <span className="text-muted">ullaa.com</span>
            <span className="text-rose-600 font-medium truncate">missing _dmarc TXT record</span>
          </div>
          <span className="font-mono text-[10px] text-rose-600 bg-rose-50 dark:bg-rose-500/15 px-2 py-0.5 rounded">Critical</span>
        </div>

        <div className="px-3.5 py-2.5 rounded-xl bg-surface border border-line shadow-xs flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 truncate">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-ink shrink-0" />
            <span className="font-semibold text-ink">Playwright Live</span>
            <span className="text-muted">app.saasdemo.io</span>
            <span className="text-muted truncate">0 console errors in 2.1s</span>
          </div>
          <span className="font-mono text-[10px] text-brand-ink bg-brand-soft px-2 py-0.5 rounded">Passed</span>
        </div>

        <div className="px-3.5 py-2.5 rounded-xl bg-surface border border-line shadow-xs flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 truncate">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-ink shrink-0" />
            <span className="font-semibold text-ink">SSL / TLS Chain</span>
            <span className="text-muted">shop.1xl.com</span>
            <span className="text-muted truncate">TLS 1.3 valid · 340d left</span>
          </div>
          <span className="font-mono text-[10px] text-brand-ink bg-brand-soft px-2 py-0.5 rounded">Passed</span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STANDALONE TOOLS HUB (ALL 8 TOOLS INTERACTIVE UI - LIGHT MINT THEME)
// ============================================================================

const StandaloneToolsHub = ({ activeToolId, setActiveToolId, initialUrl, onBackHome }) => {
  const [urlInput, setUrlInput] = useState(initialUrl || 'https://ullaa.com');
  const [scanning, setScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(true);

  const currentTool = STANDALONE_TOOLS.find((t) => t.id === activeToolId) || STANDALONE_TOOLS[0];

  const triggerScan = (e = undefined) => {
    if (e) e.preventDefault();
    if (!urlInput.trim()) return;
    setScanning(true);
    setScanComplete(false);
    setTimeout(() => {
      setScanning(false);
      setScanComplete(true);
    }, 850);
  };

  useEffect(() => {
    if (initialUrl) {
      setUrlInput(initialUrl);
      triggerScan();
    }
  }, [initialUrl]);

  return (
    <div className="min-h-screen bg-subtle text-ink">
      {/* Top Bar */}
      <div className="border-b border-line bg-header backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBackHome} className="hover:opacity-80 transition">
              <WebsiteTesterLogo />
            </button>
            <ChevronRight className="w-4 h-4 text-muted" />
            <span className="text-sm font-semibold text-brand-ink">Standalone Inspection Tools</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <span className="hidden sm:inline-flex text-xs font-mono text-brand-ink bg-brand-soft border border-brand/30 px-3 py-1 rounded-full">
              Free · No Login Required
            </span>
            <button
              onClick={onBackHome}
              className="px-3.5 py-1.5 rounded-full bg-subtle hover:bg-line text-xs font-semibold text-body"
            >
              ← Back Home
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-8">
        {/* Left Tool Selector */}
        <div className="lg:col-span-3 space-y-1.5">
          <div className="text-xs font-mono uppercase tracking-wider text-muted px-3 mb-2">
            8 One-URL Utilities
          </div>
          {STANDALONE_TOOLS.map((tool) => {
            const Icon = tool.icon;
            const active = tool.id === currentTool.id;
            return (
              <button
                key={tool.id}
                onClick={() => {
                  setActiveToolId(tool.id);
                  triggerScan();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm transition ${
                  active
                    ? 'bg-brand text-white shadow-md shadow-brand/15'
                    : 'bg-surface text-body hover:bg-brand-soft/70 border border-line'
                }`}
              >
                <span className="flex items-center gap-2.5 font-medium">
                  <Icon className={`w-4 h-4 ${active ? 'text-white/80' : 'text-brand-ink'}`} />
                  {tool.name}
                </span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    active ? 'bg-white/15 text-white' : 'bg-brand-soft text-brand-ink'
                  }`}
                >
                  {tool.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Interactive Inspector */}
        <div className="lg:col-span-9 space-y-6">
          <div className="p-6 rounded-2xl bg-surface border border-line shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h1 className="text-2xl font-bold text-ink flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-brand text-white">
                  <currentTool.icon className="w-5 h-5" />
                </span>
                {currentTool.name}
              </h1>
              <span className="text-xs font-mono text-muted">Available on all plans (incl. Free)</span>
            </div>
            <p className="text-sm text-body mb-5">{currentTool.desc}</p>

            <form onSubmit={triggerScan} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-subtle border border-line focus-within:border-brand">
                <Globe className="w-4 h-4 text-brand-ink" />
                <input
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://example.com"
                  className="bg-transparent text-sm font-mono text-ink w-full focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={scanning}
                className="px-6 py-3 rounded-full bg-brand hover:bg-brand-strong text-white text-sm font-semibold transition flex items-center justify-center gap-2 shrink-0 shadow-md shadow-brand/15"
              >
                {scanning ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" /> Inspecting...
                  </>
                ) : (
                  <>
                    Run {currentTool.name} <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {scanning && (
            <div className="p-12 rounded-2xl bg-surface border border-line flex flex-col items-center justify-center text-center">
              <RefreshCw className="w-8 h-8 text-brand-ink animate-spin mb-3" />
              <div className="text-sm font-semibold text-ink">Probing {urlInput}...</div>
              <div className="text-xs font-mono text-muted mt-1">Running live edge checks & parsing response</div>
            </div>
          )}

          {!scanning && scanComplete && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl bg-surface border border-line shadow-sm space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
                <div>
                  <div className="text-xs font-mono text-brand-ink font-semibold">HTTP 200 OK · Inspected in 0.84s</div>
                  <div className="text-base font-mono font-bold text-ink mt-0.5">{urlInput}</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-brand-soft text-brand-ink border border-brand/30 text-xs font-mono font-semibold">
                  Grade: A- (89/100)
                </span>
              </div>

              {currentTool.id === 'quick-check' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { k: 'TTFB', v: '72 ms', s: 'Fast' },
                      { k: 'Page Weight', v: '518 KB', s: 'Optimal' },
                      { k: 'Trackers', v: '3 Active', s: 'GA4, GTM, Clarity' },
                      { k: 'Issues Found', v: '4 Total', s: '1 Major, 3 Notice' },
                    ].map((stat) => (
                      <div key={stat.k} className="p-3.5 rounded-xl bg-subtle border border-line">
                        <div className="text-xs text-muted">{stat.k}</div>
                        <div className="text-lg font-mono font-bold text-ink mt-1">{stat.v}</div>
                        <div className="text-[11px] font-mono text-brand-ink mt-0.5">{stat.s}</div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-mono uppercase text-muted">Top Findings</div>
                    {[
                      { sev: 'major', msg: 'Missing Content-Security-Policy header on document response' },
                      { sev: 'warning', msg: '2 images below fold lack loading="lazy" attribute' },
                      { sev: 'notice', msg: 'OpenGraph og:image dimensions not explicitly declared' },
                    ].map((item, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-subtle border border-line flex items-center justify-between gap-3">
                        <span className="text-sm text-ink">{item.msg}</span>
                        <SeverityPill severity={item.sev} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentTool.id === 'pixel-verifier' && (
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { name: 'Google Tag Manager', id: 'GTM-K4L9P2', status: 'Fired (200)', active: true },
                    { name: 'Google Analytics 4', id: 'G-98X2B10Q', status: 'Pageview Sent', active: true },
                    { name: 'Microsoft Clarity', id: 'cl_994810a', status: 'Recording Active', active: true },
                    { name: 'Meta (Facebook) Pixel', id: 'Not Detected', status: 'Absent', active: false },
                    { name: 'LinkedIn Insight Tag', id: 'Not Detected', status: 'Absent', active: false },
                    { name: 'Hotjar / Tawk.to', id: 'Not Detected', status: 'Absent', active: false },
                  ].map((px) => (
                    <div key={px.name} className="p-3.5 rounded-xl bg-subtle border border-line flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-ink">{px.name}</div>
                        <div className="text-xs font-mono text-muted mt-0.5">{px.id}</div>
                      </div>
                      <span className={`text-xs font-mono px-2.5 py-1 rounded-full ${px.active ? 'bg-brand-soft text-brand-ink font-semibold' : 'bg-line/70 text-muted'}`}>
                        {px.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {currentTool.id !== 'quick-check' && currentTool.id !== 'pixel-verifier' && (
                <div className="p-4 rounded-xl bg-footer text-slate-200 font-mono text-xs space-y-2">
                  <div className="text-brand-bright">✓ Inspection completed for {urlInput} via {currentTool.name}</div>
                  {currentTool.id === 'headers-inspector' && (
                    <>
                      <div>strict-transport-security: max-age=63072000; includeSubDomains; preload [PASS]</div>
                      <div>x-frame-options: DENY [PASS]</div>
                      <div className="text-amber-300">content-security-policy: &lt;missing&gt; [RECOMMENDED]</div>
                    </>
                  )}
                  {currentTool.id === 'schema-validator' && (
                    <>
                      <div>✓ JSON-LD Organization & SoftwareApplication detected</div>
                      <div>✓ OpenGraph og:title, og:description, og:image valid</div>
                    </>
                  )}
                  {currentTool.id === 'sitemap-robots' && (
                    <>
                      <div>✓ robots.txt reachable (User-agent: * allowed)</div>
                      <div>✓ Sitemap declared: {urlInput}/sitemap.xml (42 URLs indexed)</div>
                    </>
                  )}
                  {currentTool.id === 'link-checker' && (
                    <>
                      <div>✓ 56 / 60 links returned HTTP 200 OK (&lt;300ms)</div>
                      <div className="text-amber-300">→ 3 links returned HTTP 301 Redirect</div>
                      <div className="text-rose-400">✕ 1 slow external link (&gt;1.8s)</div>
                    </>
                  )}
                  {currentTool.id === 'ssl-tls' && (
                    <>
                      <div>✓ Certificate Valid · Issuer: Let's Encrypt E6 (ECDSA P-256)</div>
                      <div>✓ Protocol: TLS 1.3 · Expires in 74 days</div>
                    </>
                  )}
                  {currentTool.id === 'dns-records' && (
                    <>
                      <div>A      76.76.21.21 (TTL 300s)</div>
                      <div>SPF    v=spf1 include:_spf.google.com ~all (PASS)</div>
                      <div className="text-rose-400">DMARC  _dmarc record missing (Recommended: p=quarantine)</div>
                    </>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
      <FloatingDoubleRingScrollButton />
    </div>
  );
};

// ============================================================================
// SAAS APP WORKSPACE (LIGHT-MINT EXECUTIVE DASHBOARD + TRIAGE DRAWER)
// ============================================================================

const SaaSWorkspace = ({ onExitToLanding, initialTab = 'projects' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedCompany, setSelectedCompany] = useState('Ullaa Digital');
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState('proj-ullaa');
  const [issues, setIssues] = useState(INITIAL_ISSUES);
  const [severityFilter, setSeverityFilter] = useState('all');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [activeIssueDrawer, setActiveIssueDrawer] = useState(null);
  const [modulesConfig, setModulesConfig] = useState(AUDIT_MODULES);
  const [currentPlan, setCurrentPlan] = useState('Pro');
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [newProjectModal, setNewProjectModal] = useState(false);
  const [newSiteUrl, setNewSiteUrl] = useState('');
  const [toastMsg, setToastMsg] = useState(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const currentProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  const filteredIssues = issues.filter((iss) => {
    const matchSev = severityFilter === 'all' || iss.severity === severityFilter;
    const matchMod = moduleFilter === 'all' || iss.module === moduleFilter;
    return matchSev && matchMod;
  });

  const updateIssueStatus = (issueId, newStatus) => {
    setIssues((prev) => prev.map((i) => (i.id === issueId ? { ...i, status: newStatus } : i)));
    if (activeIssueDrawer?.id === issueId) {
      setActiveIssueDrawer((prev) => ({ ...prev, status: newStatus }));
    }
    showToast(`Issue marked as ${newStatus}`);
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newSiteUrl.trim()) return;
    const cleanHost = newSiteUrl.replace(/^https?:\/\//, '').split('/')[0];
    const newProj = {
      id: `proj-${Date.now()}`,
      company: selectedCompany,
      name: cleanHost,
      url: newSiteUrl.startsWith('http') ? newSiteUrl : `https://${newSiteUrl}`,
      score: 91,
      lastRun: 'Just now',
      pagesCrawled: 18,
      stack: ['Auto-Detected', 'GA4'],
      counts: { critical: 0, major: 1, warning: 3, notice: 5, suggestion: 2 },
    };
    setProjects([newProj, ...projects]);
    setSelectedProjectId(newProj.id);
    setNewProjectModal(false);
    setNewSiteUrl('');
    setActiveTab('report');
    showToast(`Detected & audited ${cleanHost} in 2.1s`);
  };

  const navItems = [
    { id: 'projects', label: 'Projects Overview', icon: FolderKanban },
    { id: 'report', label: 'Audit Report & Triage', icon: ShieldAlert },
    { id: 'pages', label: 'Crawled Pages', icon: Globe },
    { id: 'settings', label: '20-Module Settings', icon: Sliders },
    { id: 'monitors', label: 'Live Monitors', icon: Activity },
    { id: 'docs', label: 'Docs & REST API', icon: Terminal },
    { id: 'billing', label: 'Billing & Plan', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-subtle text-ink flex flex-col lg:flex-row">
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-full bg-brand text-white text-xs font-semibold shadow-xl flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" /> {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Left Sidebar */}
      <aside className="lg:w-64 bg-surface border-b lg:border-b-0 lg:border-r border-line flex flex-col justify-between shrink-0">
        <div>
          <div className="p-4 border-b border-line space-y-3">
            <div className="flex items-center justify-between">
              <button onClick={onExitToLanding}>
                <WebsiteTesterLogo />
              </button>
              <button
                onClick={onExitToLanding}
                className="text-[11px] font-mono text-brand-ink bg-brand-soft px-2 py-1 rounded-md hover:bg-brand-soft"
              >
                ← Site
              </button>
            </div>

            <div className="relative">
              <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="w-full appearance-none bg-subtle border border-line rounded-xl px-3 py-2 text-xs font-semibold text-ink focus:outline-none focus:border-brand"
              >
                <option value="Ullaa Digital">Company: Ullaa Digital</option>
                <option value="1XL Storefront">Company: 1XL Storefront</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-muted absolute right-3 top-2.5 pointer-events-none" />
            </div>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                    active
                      ? 'bg-brand text-white shadow-sm'
                      : 'text-body hover:text-ink hover:bg-brand-soft/70'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-white/80' : 'text-brand-ink'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-4 m-3 rounded-2xl bg-subtle border border-line">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-body">Plan: <strong className="text-ink">{currentPlan}</strong></span>
            <span className="font-mono text-brand-ink font-semibold">142 / 1,000</span>
          </div>
          <div className="h-1.5 rounded-full bg-brand/10 overflow-hidden mb-2">
            <div className="h-full w-[14%] bg-brand rounded-full" />
          </div>
          <div className="text-[11px] text-muted">Monthly audits quota resets Jan 1</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-8 max-w-6xl mx-auto w-full space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line">
          <div>
            <div className="text-xs font-mono text-muted">
              {selectedCompany} / <span className="text-brand-ink font-semibold">{currentProject.name}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-ink mt-0.5">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <button
              onClick={() => setShareModalOpen(true)}
              className="px-4 py-2 rounded-full bg-surface hover:bg-brand-soft border border-line text-xs font-semibold text-ink flex items-center gap-1.5 shadow-xs"
            >
              <Share2 className="w-3.5 h-3.5 text-brand-ink" /> Share Report
            </button>
            <button
              onClick={() => setNewProjectModal(true)}
              className="px-4 py-2 rounded-full bg-brand hover:bg-brand-strong text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-brand/15"
            >
              <Plus className="w-3.5 h-3.5" /> New Project
            </button>
          </div>
        </div>

        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Active Projects', val: `${projects.length} / 20`, sub: 'Pro Workspace' },
                { label: 'Audits This Month', val: '142', sub: '858 remaining' },
                { label: 'Open Critical Issues', val: '4', sub: 'Across 2 domains' },
                { label: 'Avg Health Score', val: '85 / 100', sub: '+4 pts vs last week' },
              ].map((kpi) => (
                <div key={kpi.label} className="p-4 rounded-2xl bg-surface border border-line shadow-xs">
                  <div className="text-xs text-muted">{kpi.label}</div>
                  <div className="text-2xl font-mono font-bold text-ink mt-1">{kpi.val}</div>
                  <div className="text-[11px] font-mono text-brand-ink mt-1">{kpi.sub}</div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-5 rounded-2xl bg-surface border border-line hover:border-brand/40 transition shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <HealthRing score={proj.score} />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-ink">{proj.name}</h3>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-brand-soft text-brand-ink">
                          {proj.company}
                        </span>
                      </div>
                      <div className="text-xs font-mono text-muted mt-0.5">
                        {proj.url} · {proj.pagesCrawled} pages · Audited {proj.lastRun}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {proj.counts.critical > 0 && <SeverityPill severity="critical" count={proj.counts.critical} />}
                        <SeverityPill severity="major" count={proj.counts.major} />
                        <SeverityPill severity="warning" count={proj.counts.warning} />
                        <SeverityPill severity="notice" count={proj.counts.notice} />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-center">
                    <button
                      onClick={() => {
                        setSelectedProjectId(proj.id);
                        showToast(`Running 20-module audit on ${proj.url}...`);
                      }}
                      className="px-3.5 py-2 rounded-full bg-subtle hover:bg-brand-soft border border-line text-xs font-semibold text-body flex items-center gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5 text-brand-ink" /> Run Audit
                    </button>
                    <button
                      onClick={() => {
                        setSelectedProjectId(proj.id);
                        setActiveTab('report');
                      }}
                      className="px-4 py-2 rounded-full bg-brand hover:bg-brand-strong text-white text-xs font-semibold flex items-center gap-1.5"
                    >
                      Triage Report <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'report' && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-gradient-to-r from-brand-soft to-surface border border-line p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-ink">
                  <Sparkles className="w-4 h-4 text-brand-ink" />
                  AI-Written Executive Summary
                </div>
                <button
                  onClick={() => showToast('Exported PDF & JSON audit bundle')}
                  className="text-xs font-mono text-brand-ink bg-surface px-3 py-1 rounded-full border border-brand/30 flex items-center gap-1"
                >
                  <Download className="w-3 h-3" /> PDF / JSON
                </button>
              </div>
              <p className="text-xs sm:text-sm text-body mt-2.5 leading-relaxed">
                Overall health score is <strong className="text-brand-ink">{currentProject.score}/100</strong> across {currentProject.pagesCrawled} pages.
                Fix <strong>1 Critical DNS issue</strong> (missing DMARC record) and <strong>1 Major Next.js image optimization</strong> on <code className="text-brand-ink font-semibold">/features</code>.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {['all', 'critical', 'major', 'warning', 'notice', 'suggestion'].map((sev) => (
                  <button
                    key={sev}
                    onClick={() => setSeverityFilter(sev)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition border ${
                      severityFilter === sev
                        ? 'bg-brand text-white border-brand'
                        : 'bg-surface text-body border-line hover:border-brand/30'
                    }`}
                  >
                    {sev}
                  </button>
                ))}
              </div>

              <select
                value={moduleFilter}
                onChange={(e) => setModuleFilter(e.target.value)}
                className="bg-surface border border-line rounded-full px-3.5 py-1.5 text-xs font-mono text-body"
              >
                <option value="all">All 20 Modules</option>
                {AUDIT_MODULES.map((m) => (
                  <option key={m.id} value={m.id}>module: {m.id}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2.5">
              {filteredIssues.map((issue) => (
                <div
                  key={issue.id}
                  onClick={() => setActiveIssueDrawer(issue)}
                  className="p-4 rounded-2xl bg-surface hover:bg-brand-soft/40 border border-line hover:border-brand/40 transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <SeverityPill severity={issue.severity} />
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-brand-soft text-brand-ink">
                        {issue.module}
                      </span>
                      {issue.otherPagesCount > 0 && (
                        <span className="text-[11px] font-mono text-muted">
                          · Same rule on {issue.otherPagesCount} other pages
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-bold text-ink">{issue.title}</div>
                    <div className="text-xs font-mono text-muted">{issue.page}</div>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-subtle text-body self-end sm:self-center">
                    {issue.status} →
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'pages' && (
          <div className="rounded-2xl bg-surface border border-line overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-subtle border-b border-line text-body font-mono">
                  <tr>
                    <th className="py-3.5 px-4">Audited URL</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4">TTFB</th>
                    <th className="py-3.5 px-4">LCP</th>
                    <th className="py-3.5 px-4">Weight</th>
                    <th className="py-3.5 px-4">Issues</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line font-mono">
                  {CRAWLED_PAGES.map((pg) => (
                    <tr key={pg.url} className="hover:bg-brand-soft/40">
                      <td className="py-3.5 px-4 text-ink font-medium">{pg.url}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-full ${pg.status === 200 ? 'bg-brand-soft text-brand-ink' : 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'}`}>
                          {pg.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-body">{pg.ttfb}</td>
                      <td className="py-3.5 px-4 text-body">{pg.lcp}</td>
                      <td className="py-3.5 px-4 text-muted">{pg.size}</td>
                      <td className="py-3.5 px-4">
                        <button onClick={() => setActiveTab('report')} className="text-brand-ink font-semibold hover:underline">
                          {pg.issues} issues →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {modulesConfig.map((mod) => (
              <div
                key={mod.id}
                onClick={() =>
                  setModulesConfig((prev) =>
                    prev.map((m) => (m.id === mod.id ? { ...m, enabled: !m.enabled } : m))
                  )
                }
                className={`p-4 rounded-2xl border cursor-pointer transition flex items-start justify-between gap-3 ${
                  mod.enabled ? 'bg-surface border-brand/40 shadow-xs' : 'bg-subtle border-line opacity-60'
                }`}
              >
                <div>
                  <div className="text-xs font-bold text-ink">{mod.name} <span className="font-mono text-muted">({mod.id})</span></div>
                  <p className="text-[11px] text-muted mt-1">{mod.desc}</p>
                </div>
                <div className={`w-9 h-5 rounded-full p-0.5 transition shrink-0 ${mod.enabled ? 'bg-brand' : 'bg-line-strong'}`}>
                  <div className={`w-4 h-4 rounded-full bg-surface transition-transform ${mod.enabled ? 'translate-x-4' : 'translate-x-0'}`} />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'monitors' && (
          <div className="space-y-3">
            {projects.map((p) => (
              <div key={p.id} className="p-5 rounded-2xl bg-surface border border-line space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-ink">{p.url}</div>
                    <div className="text-xs font-mono text-muted">99.98% Uptime · SSL valid (340d) · Avg TTFB 71ms</div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-brand-soft text-brand-ink border border-brand/30">
                    200 OK · Healthy
                  </span>
                </div>
                <div className="flex gap-1 h-6 items-end">
                  {Array.from({ length: 45 }).map((_, idx) => (
                    <div key={idx} className={`flex-1 rounded-sm ${idx === 31 ? 'h-4 bg-amber-400' : 'h-full bg-brand'}`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'docs' && (
          <div className="p-6 rounded-2xl bg-surface border border-line space-y-4 shadow-xs">
            <h3 className="text-base font-bold text-ink">REST API & HMAC-SHA256 Webhooks</h3>
            <pre className="p-4 rounded-xl bg-footer text-brand-bright text-xs font-mono overflow-x-auto">
{`curl -X POST https://websitetester.ullaa.com/api/v1/audits \\
  -H "Authorization: Bearer wt_live_98a4...f12c" \\
  -d '{"projectId": "proj-ullaa", "modules": ["performance", "seo", "security", "dns"]}'`}
            </pre>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: 'Free', price: '$0', desc: '1 project, 10 audits / month' },
              { name: 'Pro', price: '$19/mo', desc: '20 projects, 1,000 audits / month' },
              { name: 'Enterprise', price: '$200/mo', desc: '100 projects, Unlimited / custom audits' },
            ].map((plan) => (
              <div key={plan.name} className={`p-5 rounded-2xl border bg-surface ${currentPlan === plan.name ? 'border-brand ring-2 ring-brand/20' : 'border-line'}`}>
                <div className="text-base font-bold text-ink">{plan.name}</div>
                <div className="text-2xl font-mono font-bold text-brand-ink mt-1">{plan.price}</div>
                <div className="text-xs text-muted mt-1 mb-4">{plan.desc}</div>
                <button
                  onClick={() => {
                    setCurrentPlan(plan.name);
                    showToast(`Switched to ${plan.name}`);
                  }}
                  className="w-full py-2 rounded-full bg-brand text-white text-xs font-semibold"
                >
                  {currentPlan === plan.name ? 'Active Plan' : `Select ${plan.name}`}
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Slide-Over Issue Drawer */}
      <AnimatePresence>
        {activeIssueDrawer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveIssueDrawer(null)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-xl bg-surface border-l border-line z-50 p-6 overflow-y-auto space-y-5 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <SeverityPill severity={activeIssueDrawer.severity} />
                  <h2 className="text-lg font-bold text-ink">{activeIssueDrawer.title}</h2>
                  <div className="text-xs font-mono text-muted">{activeIssueDrawer.page}</div>
                </div>
                <button onClick={() => setActiveIssueDrawer(null)} className="p-2 rounded-full bg-subtle text-body">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex gap-2">
                {['Open', 'In Progress', 'Resolved'].map((st) => (
                  <button
                    key={st}
                    onClick={() => updateIssueStatus(activeIssueDrawer.id, st)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${
                      activeIssueDrawer.status === st ? 'bg-brand text-white' : 'bg-subtle text-body'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div>
                <div className="text-xs font-mono uppercase text-muted mb-1.5">DOM / Network Evidence</div>
                <pre className="p-4 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-400/30 text-xs font-mono text-rose-900 dark:text-rose-300 whitespace-pre-wrap">
                  {activeIssueDrawer.evidence}
                </pre>
              </div>

              <div>
                <div className="text-xs font-mono uppercase text-brand-ink mb-1.5">AI-Written Fix Patch</div>
                <pre className="p-4 rounded-xl bg-footer text-brand-bright text-xs font-mono whitespace-pre-wrap">
                  {activeIssueDrawer.aiFix}
                </pre>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Share & New Project Modals */}
      <AnimatePresence>
        {shareModalOpen && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-2xl bg-surface p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-ink">Share Signed Public Report</h3>
                <button onClick={() => setShareModalOpen(false)}><X className="w-4 h-4" /></button>
              </div>
              <div className="p-3 rounded-xl bg-subtle border border-line font-mono text-xs text-brand-ink truncate">
                https://websitetester.ullaa.com/s/rep_99x8a2f7?exp=7d
              </div>
              <button
                onClick={() => {
                  setShareModalOpen(false);
                  showToast('Public share link copied!');
                }}
                className="w-full py-2.5 rounded-full bg-brand text-white text-xs font-semibold"
              >
                Copy Signed Link
              </button>
            </div>
          </div>
        )}

        {newProjectModal && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <form onSubmit={handleAddProject} className="w-full max-w-md rounded-2xl bg-surface p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-ink">Add Website & Auto-Detect</h3>
                <button type="button" onClick={() => setNewProjectModal(false)}><X className="w-4 h-4" /></button>
              </div>
              <input
                type="text"
                required
                value={newSiteUrl}
                onChange={(e) => setNewSiteUrl(e.target.value)}
                placeholder="https://your-site.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-subtle border border-line text-sm font-mono"
              />
              <button type="submit" className="w-full py-2.5 rounded-full bg-brand text-white text-xs font-semibold">
                Detect & Run Audit
              </button>
            </form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ============================================================================
// MAIN LANDING PAGE + HEADER + ENTERPRISE MEGA-FOOTER
// ============================================================================

function AuthExperience({ onBackHome, onOpenDashboard }) {
  const [mode,setMode]=useState('signin');
  const [step,setStep]=useState(1);
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [name,setName]=useState('');
  const [company,setCompany]=useState('');
  const [website,setWebsite]=useState('');
  const [showPassword,setShowPassword]=useState(false);
  const [remember,setRemember]=useState(true);
  const [busy,setBusy]=useState('');
  const [notice,setNotice]=useState('');
  const [detected,setDetected]=useState(false);
  const [signedIn,setSignedIn]=useState(false);
  const [copied,setCopied]=useState(false);
  const strength=password.length===0?0:password.length<8?1:password.length<12?2:/[A-Z]/.test(password)&&/\d/.test(password)&&/[^A-Za-z0-9]/.test(password)?4:3;
  const strengthLabel=['Too weak','Getting there','Good','Strong','Enterprise-grade'][strength];
  const simulate=(kind,message,done=undefined)=>{setBusy(kind);setNotice('');window.setTimeout(()=>{setBusy('');if(done)done();else setNotice(message)},850)};
  const finishSignIn=()=>{if(!email.trim()||!password.trim()){setNotice('Enter your work email and password to continue.');return}simulate('signin','',()=>setSignedIn(true))};
  const finishOAuth=(provider)=>simulate(provider,`${provider} sign-in is ready to connect.`,()=>setSignedIn(true));
  const submitMagic=()=>{if(!email.trim()){setNotice('Add your work email to receive a secure sign-in link.');return}simulate('magic',`Secure sign-in link sent to ${email}.`)};
  const detectSite=()=>{if(!website.trim()){setNotice('Enter your primary website URL first.');return}simulate('detect','',()=>setDetected(true))};
  const copyKey=async()=>{try{await navigator.clipboard.writeText('wt_live_7f3a9d2c••••••••');setCopied(true);window.setTimeout(()=>setCopied(false),1800)}catch{setNotice('Clipboard access is unavailable in this browser.')}};

  return <main className="auth-experience">
    <section className="auth-left-panel"><div className="auth-topbar"><button className="auth-brand" onClick={onBackHome}><span className="auth-brand-mark"><Activity size={19}/></span><b>Website Tester</b></button><span className="auth-system-badge"><i/> All systems normal <span>·</span> 20 audit modules</span><button className="auth-back" onClick={onBackHome}><ArrowLeft size={15}/> Back to Home</button></div>
      {signedIn?<motion.div className="auth-card auth-session-card" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}}><div className="auth-success-mark"><Check size={22}/></div><div className="auth-eyebrow">SESSION READY</div><h1>Welcome to your workspace.</h1><p className="auth-subtitle">Your company is signed in and your monitored domains are ready.</p><div className="auth-domain-list"><span>MONITORED DOMAINS</span><code><i/> ullaa.com</code><code><i/> shop.1xl.com</code></div><div className="auth-api-key"><div><span>COMPANY REST API KEY</span><code>wt_live_7f3a9d2c••••••••</code></div><button onClick={copyKey} aria-label="Copy API key">{copied?<Check size={16}/>:<Copy size={16}/>}</button></div><button className="auth-primary" onClick={onOpenDashboard}>Open Full Audit Dashboard <ArrowRight size={17}/></button><button className="auth-back-dashboard" onClick={()=>setSignedIn(false)}>Back to account</button></motion.div>
      :<motion.div className="auth-card" key={mode+step} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.25}}>
        <div className="auth-tabs" role="tablist"><button className={mode==='signin'?'selected':''} onClick={()=>{setMode('signin');setNotice('')}}>Sign In</button><button className={mode==='create'?'selected':''} onClick={()=>{setMode('create');setStep(1);setNotice('')}}>Create Company</button><button className={mode==='magic'?'selected':''} onClick={()=>{setMode('magic');setNotice('')}}>Magic Link / SSO</button></div>
        <div className="auth-heading-row"><div><div className="auth-eyebrow">{mode==='signin'?'YOUR WEBSITES, IN GOOD HANDS':mode==='create'?'SET UP YOUR WORKSPACE':'PASSWORDLESS ACCESS'}</div><h1>{mode==='signin'?'Welcome back':mode==='create'?step===1?'Create your workspace':'Connect your website':'Sign in with a secure link'}</h1><p className="auth-subtitle">{mode==='signin'?'Sign in to monitor domains, run audits, and triage issues.':mode==='create'?step===1?'A few details to get your company started.':'We’ll detect your stack and prepare your first audit.':'We’ll email you a one-time sign-in link. No password needed.'}</p></div>{mode==='signin'&&<button className="auth-demo-fill" onClick={()=>{setEmail('dipak@1xl.com');setPassword('WebsiteTester2026!');setNotice('Demo credentials filled in.')}}><Sparkles size={14}/> Demo Fill</button>}</div>
        {mode==='signin'&&<><div className="auth-oauth-row"><button onClick={()=>finishOAuth('Google')} disabled={!!busy}>{busy==='Google'?<span className="auth-spinner"/>:<b className="google-g">G</b>} Continue with Google</button><button onClick={()=>finishOAuth('GitHub')} disabled={!!busy}>{busy==='GitHub'?<span className="auth-spinner"/>:<Github size={17}/>} Continue with GitHub</button></div><div className="auth-divider"><span>OR WORK EMAIL</span></div><label className="auth-field">Work Email<div><Mail size={16}/><input type="email" placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)}/></div></label><label className="auth-field">Password <button className="auth-forgot" onClick={()=>{setMode('magic');setNotice('Enter your email and we’ll send a recovery link.')}}>Forgot password?</button><div><Lock size={16}/><input type={showPassword?'text':'password'} placeholder="Enter your password" value={password} onChange={e=>setPassword(e.target.value)}/><button className="auth-eye" type="button" onClick={()=>setShowPassword(!showPassword)} aria-label={showPassword?'Hide password':'Show password'}>{showPassword?<EyeOff size={16}/>:<Eye size={16}/>}</button></div></label><label className="auth-remember"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/> Remember session <span>(first-party cookie only)</span></label><button className="auth-primary" onClick={finishSignIn} disabled={!!busy}>{busy==='signin'?<span className="auth-spinner"/>:<>Sign In to Workspace <ArrowRight size={17}/></>}</button></>}
        {mode==='create'&&step===1&&<><label className="auth-field">Full Name<div><Users size={16}/><input placeholder="Your name" value={name} onChange={e=>setName(e.target.value)}/></div></label><label className="auth-field">Work Email<div><Mail size={16}/><input type="email" placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)}/></div></label><label className="auth-field">Company / Agency Name<div><Globe size={16}/><input placeholder="Company name" value={company} onChange={e=>setCompany(e.target.value)}/></div></label><label className="auth-field">Password<div><Lock size={16}/><input type={showPassword?'text':'password'} placeholder="Create a strong password" value={password} onChange={e=>setPassword(e.target.value)}/><button className="auth-eye" type="button" onClick={()=>setShowPassword(!showPassword)}>{showPassword?<EyeOff size={16}/>:<Eye size={16}/>}</button></div></label><div className="password-meter"><div>{[1,2,3,4].map(n=><i key={n} className={n<=strength?'filled':''}/>)}</div><span>{strengthLabel}</span></div><button className="auth-primary" onClick={()=>{if(!name||!email||!company||strength<2){setNotice('Fill in each field and choose a stronger password.');return}setNotice('');setStep(2)}}>Continue <ArrowRight size={17}/></button></>}
        {mode==='create'&&step===2&&<><label className="auth-field">Primary Website URL<div><Globe size={16}/><input placeholder="https://yourcompany.com" value={website} onChange={e=>setWebsite(e.target.value)}/></div></label><button className="auth-detect-button" onClick={detectSite} disabled={!!busy}>{busy==='detect'?<><span className="auth-spinner"/> Probing your website…</>:<> <Activity size={16}/> Live Site Auto-Detect</>}</button>{detected&&<motion.div className="auth-detected" initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}><b><Check size={15}/> Website profile detected</b><span>Stack <strong>Next.js 15</strong></span><span>Pixels <strong>GA4 + GTM</strong></span><span>Brand <strong className="brand-hex">#107C53</strong></span><span>SSL <strong>TLS 1.3 Valid</strong></span></motion.div>}<div className="auth-step-actions"><button className="auth-secondary" onClick={()=>setStep(1)}><ArrowLeft size={15}/> Back</button><button className="auth-primary" onClick={()=>{if(!website.trim()){setNotice('Add your primary website URL.');return}if(!detected){setNotice('Run Live Site Auto-Detect to continue.');return}setSignedIn(true)}}>Create Company <ArrowRight size={17}/></button></div></>}
        {mode==='magic'&&<><p className="auth-magic-note">Enter your work email and we’ll send a secure one-time link. You can also use this flow to recover account access.</p><label className="auth-field">Work Email<div><Mail size={16}/><input type="email" placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)}/></div></label><button className="auth-primary" onClick={submitMagic} disabled={!!busy}>{busy==='magic'?<span className="auth-spinner"/>:<>Send Secure Sign-In Link <ArrowRight size={17}/></>}</button></>}
        {notice&&<motion.div className="auth-notice" initial={{opacity:0,y:4}} animate={{opacity:1,y:0}}>{notice}</motion.div>}
        <div className="auth-cookie-note"><ShieldCheck size={16}/><span><b>First-party cookies only</b> — 1 session cookie, no tracking cookies. Zero third-party tracking.</span></div>
      </motion.div>}
      <div className="auth-left-footer"><span>© 2026 Website Tester</span><span>Privacy · Terms · Help Centre</span></div>
    </section>
    <aside className="auth-showcase"><div className="auth-showcase-grid"/><div className="auth-showcase-glow"/><div className="auth-showcase-head"><span className="auth-system-badge"><i/> ALL SYSTEMS NORMAL <b>· 20 MODULES</b></span><span className="auth-live-tag"><i/> LIVE AUDIT TELEMETRY</span></div><div className="auth-orbit-scene"><motion.div className="auth-orbit-ring ring-a" animate={{rotate:360}} transition={{duration:32,repeat:Infinity,ease:'linear'}}/><motion.div className="auth-orbit-ring ring-b" animate={{rotate:-360}} transition={{duration:24,repeat:Infinity,ease:'linear'}}/><motion.div className="auth-orbit-ring ring-c" animate={{rotate:360}} transition={{duration:18,repeat:Infinity,ease:'linear'}}/><div className="auth-engine-core"><div className="auth-core-glow"/><Activity size={25}/><b>20</b><span>ENGINES</span></div>{[['SEO',0],['A11Y',1],['DNS',2],['TLS',3],['VITALS',4],['PIXELS',5]].map(([label,i])=><motion.span key={label} className={`auth-orbit-node node-${i}`} animate={{y:[0,-5,0]}} transition={{duration:2.4+Number(i)*.25,repeat:Infinity,ease:'easeInOut'}}>{label}</motion.span>)}</div><div className="auth-telemetry"><div className="auth-telemetry-title"><span><i/> AUDIT ACTIVITY</span><small>ullaa.com · just now</small></div><motion.div className="auth-telemetry-row" initial={{opacity:0,x:14}} animate={{opacity:1,x:0}} transition={{delay:.25}}><span className="telemetry-dot critical-dot"/><div><b>DMARC policy missing</b><small>Security · Email authentication</small></div><em>CRITICAL</em></motion.div><motion.div className="auth-telemetry-row" initial={{opacity:0,x:14}} animate={{opacity:1,x:0}} transition={{delay:.45}}><span className="telemetry-dot major-dot"/><div><b>Largest Contentful Paint 3.8s</b><small>Performance · Core Web Vitals</small></div><em>MAJOR</em></motion.div><motion.div className="auth-telemetry-row" initial={{opacity:0,x:14}} animate={{opacity:1,x:0}} transition={{delay:.65}}><span className="telemetry-dot pass-dot"/><div><b>20 audit engines online</b><small>Next scan ready to run</small></div><em>LIVE</em></motion.div></div><div className="auth-showcase-caption"><span>Every site. Every signal.</span><b>One clear picture.</b></div></aside>
  </main>
}

export default function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'tools' | 'dashboard'
  const [selectedToolId, setSelectedToolId] = useState('quick-check');
  const [heroUrl, setHeroUrl] = useState('');
  const [moduleCategory, setModuleCategory] = useState('All 20');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [cookieDismissed, setCookieDismissed] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'modules' | 'tools' | 'resources' | null
  const [workflowExpanded, setWorkflowExpanded] = useState(false);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredModules =
    moduleCategory === 'All 20'
      ? AUDIT_MODULES
      : AUDIT_MODULES.filter((m) => m.category === moduleCategory);

  // Keyed on view so listeners re-bind when returning to the landing page.
  const modulesTrack = useScrollTrack(`${view}:${moduleCategory}`);
  const toolsTrack = useScrollTrack(view);

  const openTool = (toolId) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setSelectedToolId(toolId);
    setView('tools');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
          [{ boxShadow: '0 0 0 0 rgba(230,46,115,0.55)' }, { boxShadow: '0 0 0 6px rgba(230,46,115,0)' }],
          { duration: 1100, delay: 450, iterations: 2 }
        );
      }
    }, 60);
  };

  const handleHeroQuickCheck = (e) => {
    e.preventDefault();
    const target = heroUrl.trim() || 'https://ullaa.com';
    setHeroUrl(target);
    setSelectedToolId('quick-check');
    setView('tools');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'tools') {
    return (
      <StandaloneToolsHub
        activeToolId={selectedToolId}
        setActiveToolId={setSelectedToolId}
        initialUrl={heroUrl}
        onBackHome={() => setView('landing')}
      />
    );
  }

  if (view === 'auth') {
    return <AuthExperience onBackHome={() => setView('landing')} onOpenDashboard={() => setView('dashboard')} />;
  }

  if (view === 'dashboard') {
    return <SaaSWorkspace onExitToLanding={() => setView('landing')} />;
  }

  return (
    <div
      id="top"
      onClick={() => openDropdown && setOpenDropdown(null)}
      className="relative isolate min-h-screen bg-canvas text-body overflow-x-clip"
    >
      {/* Pink / ember / blue hero atmosphere */}
      <div aria-hidden className="wt-hero-glow pointer-events-none absolute inset-x-0 top-0 h-[1050px] -z-10" />
      {/* =====================================================================
          HEADER NAVIGATION (INSPIRED BY JUPITER CLEAN WHITE/MINT HEADER)
      ===================================================================== */}
      <header className="sticky top-0 z-40 bg-header backdrop-blur-xl border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4 lg:gap-6">
          {/* LEFT ZONE: brand + nav */}
          <div className="flex items-center gap-5 shrink-0">
            <a href="#top" className="shrink-0" aria-label="Website Tester home">
              <WebsiteTesterLogo />
            </a>

            <nav
              onClick={(e) => e.stopPropagation()}
              className="hidden xl:flex items-center gap-0.5 text-[13px] font-medium text-body"
            >
              {/* Modules Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setOpenDropdown(openDropdown === 'modules' ? null : 'modules')}
                  aria-expanded={openDropdown === 'modules'}
                  className={`px-3 py-1.5 rounded-full flex items-center gap-1 transition hover:text-ink hover:bg-subtle ${openDropdown === 'modules' ? 'bg-brand-soft text-brand-ink' : ''}`}
                >
                  Modules <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'modules' ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openDropdown === 'modules' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute left-0 mt-2 w-[480px] p-4 rounded-2xl bg-surface border border-line shadow-2xl grid grid-cols-2 gap-2 z-50"
                    >
                      {AUDIT_MODULES.slice(0, 8).map((m) => (
                        <button
                          key={m.id}
                          onClick={() => focusModule(m.id)}
                          className="p-2.5 rounded-xl hover:bg-subtle text-left flex items-start gap-2.5 transition"
                        >
                          <m.icon className="w-4 h-4 text-brand-ink mt-0.5 shrink-0" />
                          <div>
                            <div className="text-xs font-bold text-ink">{m.name}</div>
                            <div className="text-[11px] text-body line-clamp-1">{m.desc}</div>
                          </div>
                        </button>
                      ))}
                      <a
                        href="#modules"
                        onClick={() => setOpenDropdown(null)}
                        className="col-span-2 text-center py-2 rounded-xl bg-brand-soft text-xs font-semibold text-brand-ink hover:bg-brand-soft"
                      >
                        Explore All 20 Audit Modules →
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Tools Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setOpenDropdown(openDropdown === 'tools' ? null : 'tools')}
                  aria-expanded={openDropdown === 'tools'}
                  className={`px-3 py-1.5 rounded-full flex items-center gap-1 transition hover:text-ink hover:bg-subtle ${openDropdown === 'tools' ? 'bg-brand-soft text-brand-ink' : ''}`}
                >
                  Tools <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'tools' ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openDropdown === 'tools' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute left-0 mt-2 w-[420px] p-4 rounded-2xl bg-surface border border-line shadow-2xl grid grid-cols-2 gap-2 z-50"
                    >
                      {STANDALONE_TOOLS.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => openTool(t.id)}
                          className="p-2.5 rounded-xl hover:bg-subtle text-left flex items-start gap-2.5 transition"
                        >
                          <t.icon className="w-4 h-4 text-brand-ink mt-0.5 shrink-0" />
                          <div>
                            <div className="text-xs font-bold text-ink">{t.name}</div>
                            <div className="text-[10px] font-mono text-brand-ink">{t.badge}</div>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a href="#how-it-works" className="px-3 py-1.5 rounded-full hover:text-ink hover:bg-subtle transition whitespace-nowrap">
                How It Works
              </a>
              <a href="#pricing" className="px-3 py-1.5 rounded-full hover:text-ink hover:bg-subtle transition">
                Pricing
              </a>
            </nav>
          </div>

          {/* CENTER ZONE: quick search */}
          <div className="hidden md:flex flex-1 justify-center min-w-0">
            <HeaderQuickSearch onSelectTool={openTool} onSelectModule={focusModule} />
          </div>

          {/* RIGHT ZONE: auth actions */}
          <div className="ml-auto md:ml-0 flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <button
              onClick={() => setView('auth')}
              className="hidden sm:inline-flex h-9 px-4 items-center rounded-full border border-transparent hover:border-line hover:bg-subtle text-[13px] font-semibold text-ink transition"
            >
              Sign In
            </button>
            <button
              onClick={() => setView('auth')}
              className="hidden sm:inline-flex h-9 pl-4 pr-1.5 items-center gap-2 rounded-full bg-brand hover:bg-brand-strong text-white text-[13px] font-semibold shadow-md shadow-brand/20 transition"
            >
              Start Free
              <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden p-2 rounded-xl text-ink hover:bg-subtle"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / tablet drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden px-4 sm:px-6 pb-4 pt-3 bg-surface border-t border-line space-y-3">
            <div className="md:hidden">
              <HeaderQuickSearch onSelectTool={openTool} onSelectModule={(id) => { setMobileMenuOpen(false); focusModule(id); }} />
            </div>
            <div className="grid grid-cols-2 gap-1 text-sm font-medium text-body">
              {[
                ['#modules', '20 Audit Modules'],
                ['#tools', '8 Standalone Tools'],
                ['#how-it-works', 'How It Works'],
                ['#pricing', 'Pricing'],
                ['#faq', 'FAQ'],
              ].map(([href, label]) => (
                <a key={href} href={href} onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-subtle hover:text-ink">
                  {label}
                </a>
              ))}
            </div>
            <div className="flex gap-2 pt-1 sm:hidden">
              <button onClick={() => setView('auth')} className="flex-1 py-2.5 rounded-full border border-line text-xs font-semibold text-ink">
                Sign In
              </button>
              <button onClick={() => setView('auth')} className="flex-1 py-2.5 rounded-full bg-brand text-white text-xs font-semibold">
                Start Free →
              </button>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          HERO SECTION (SPLIT 2-COLUMN WITH ORBITAL AUDIT RADAR)
      ===================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-20">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-line shadow-xs text-xs font-medium text-body"
            >
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              Live · 20 audit modules · 8 standalone tools
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight text-ink leading-[1.08]"
            >
              Catch Website Issues{' '}
              <span className="text-brand-ink block sm:inline">Before Users Do.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="text-base text-body leading-relaxed max-w-xl"
            >
              20 audit modules. 8 standalone inspection tools. Domain monitoring that watches every site you run.
              Email alerts that fire on the severity you choose, with a digest for the rest. AI-written executive
              summaries. Per-issue PDF reports.
            </motion.p>

            {/* Primary CTA Buttons (Matching Jupiter Hero Style) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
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
            </motion.div>

            {/* Embedded Instant URL Quick-Check Input */}
            <form
              onSubmit={handleHeroQuickCheck}
              className="p-1.5 rounded-full bg-surface border border-line shadow-md shadow-shade/5 flex items-center gap-2 max-w-lg"
            >
              <Globe className="w-4 h-4 text-brand-ink ml-3 shrink-0" />
              <input
                type="text"
                value={heroUrl}
                onChange={(e) => setHeroUrl(e.target.value)}
                placeholder="Paste URL for instant sub-30s Quick Check..."
                className="w-full bg-transparent text-xs sm:text-sm font-mono text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-brand-soft hover:bg-brand text-brand-ink hover:text-white text-xs font-bold transition shrink-0"
              >
                Quick Check →
              </button>
            </form>

            {/* Trust Checkmarks (Matching Reference) */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-body pt-1">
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

          {/* Right Column: Orbital Audit Radar */}
          <div className="lg:col-span-6">
            <OrbitalAuditRadar />
          </div>
        </div>
      </section>

      {/* =====================================================================
          HOW IT WORKS (3-COLUMN WHITE CARDS + EXPANDABLE INTERACTIVE WORKFLOW)
      ===================================================================== */}
      <section
        id="how-it-works"
        className="relative py-20 px-4 sm:px-6 bg-subtle border-y border-line"
      >
        {/* Subtle Architectural Grid Overlay */}
        <div
          className="absolute inset-0 opacity-35 pointer-events-none wt-grid-lines"
          style={{ backgroundSize: '56px 56px' }}
        />

        <div className="relative max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-brand-soft border border-brand/15 text-brand-ink text-[11px] font-bold tracking-wider uppercase mb-3">
              HOW IT WORKS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight">
              From URL To Insight{' '}
              <span className="text-brand-ink block">In Three Steps</span>
            </h2>
            <p className="text-sm sm:text-base text-body mt-3">
              From URL to a triaged report in under five minutes. Website Tester watches every deploy automatically.
            </p>
          </div>

          {/* 3 Elevated White Cards (Matching Reference image_d04136.jpg) */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                stepIdx: 0,
                icon: Globe,
                title: 'Connect & Detect',
                desc: 'Paste your URL and hit Detect. We probe the live page, auto-fill project settings, find trackers, and sniff brand colors & fonts.',
              },
              {
                stepIdx: 1,
                icon: Eye,
                title: 'Monitor & Audit',
                desc: 'Pick modules and page groups from the kickoff modal. Parallel execution runs 19 static engines + optional Playwright Chromium in seconds.',
              },
              {
                stepIdx: 2,
                icon: Share2,
                title: 'Triage & Share',
                desc: 'Click any severity-tagged issue for DOM evidence, per-page history, AI-written code fixes, and signed public share links.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  whileHover={{ y: -6, rotate: card.stepIdx === 2 ? -0.6 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="p-8 rounded-3xl bg-surface shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_rgba(15,23,42,0.07)] border border-line flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center shadow-md shadow-brand/20">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-brand-ink/70">0{card.stepIdx + 1}</span>
                    </div>
                    <h3 className="text-lg font-bold text-ink mb-2.5">{card.title}</h3>
                    <p className="text-sm text-body leading-relaxed">{card.desc}</p>
                  </div>

                  <button
                    onClick={() => {
                      setActiveWorkflowStep(card.stepIdx);
                      setWorkflowExpanded(true);
                    }}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-brand-ink hover:text-brand-ink group"
                  >
                    Details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Center Pill CTA Button ("The Full Workflow ->") */}
          <div className="mt-10 text-center">
            <button
              onClick={() => setWorkflowExpanded(!workflowExpanded)}
              className="px-6 py-3 rounded-full bg-brand hover:bg-brand-strong text-white text-xs sm:text-sm font-semibold shadow-lg shadow-shade/20 inline-flex items-center gap-2 transition"
            >
              <span>{workflowExpanded ? 'Hide Interactive Workflow' : 'The Full Workflow'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Expandable Interactive Live Workflow Stage */}
          <AnimatePresence>
            {workflowExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-8 p-6 rounded-3xl bg-surface border border-line shadow-xl space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                    <div className="flex gap-2">
                      {['01. Auto-Detect URL', '02. Parallel 20-Module Run', '03. Severity Triage & AI Fix'].map(
                        (label, idx) => (
                          <button
                            key={label}
                            onClick={() => setActiveWorkflowStep(idx)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                              activeWorkflowStep === idx
                                ? 'bg-brand text-white'
                                : 'bg-subtle text-body hover:bg-brand-soft'
                            }`}
                          >
                            {label}
                          </button>
                        )
                      )}
                    </div>
                    <button onClick={() => setWorkflowExpanded(false)} className="text-xs text-muted hover:text-body">
                      Close ✕
                    </button>
                  </div>

                  {activeWorkflowStep === 0 && (
                    <div className="grid sm:grid-cols-3 gap-4 text-xs">
                      <div className="p-4 rounded-2xl bg-subtle border border-line">
                        <div className="font-mono text-brand-ink font-bold">DETECTED IDENTITY</div>
                        <div className="text-sm font-bold text-ink mt-1">Ullaa Digital (ullaa.com)</div>
                        <div className="text-muted mt-1">Primary #E62E73 · Font: Inter</div>
                      </div>
                      <div className="p-4 rounded-2xl bg-subtle border border-line">
                        <div className="font-mono text-brand-ink font-bold">TRACKERS & PIXELS</div>
                        <div className="text-sm font-bold text-ink mt-1">GA4, GTM, Clarity</div>
                        <div className="text-muted mt-1">All 3 verified firing</div>
                      </div>
                      <div className="p-4 rounded-2xl bg-subtle border border-line">
                        <div className="font-mono text-brand-ink font-bold">SURFACED CONTACTS</div>
                        <div className="text-sm font-bold text-ink mt-1">dipak@1xl.com</div>
                        <div className="text-muted mt-1">/privacy & /terms verified</div>
                      </div>
                    </div>
                  )}

                  {activeWorkflowStep === 1 && (
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {AUDIT_MODULES.slice(0, 10).map((m) => (
                        <div key={m.id} className="p-2.5 rounded-xl bg-subtle border border-brand/30 flex items-center justify-between text-xs font-mono">
                          <span className="truncate text-ink">{m.id}</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-ink shrink-0" />
                        </div>
                      ))}
                    </div>
                  )}

                  {activeWorkflowStep === 2 && (
                    <div className="p-4 rounded-2xl bg-footer text-slate-200 font-mono text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-rose-400 font-bold">● CRITICAL · module: dns</span>
                        <span className="text-brand-bright">AI Fix Generated</span>
                      </div>
                      <div>Missing DMARC record on ullaa.com → Add TXT: v=DMARC1; p=quarantine; rua=mailto:dmarc@ullaa.com;</div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* =====================================================================
          20 AUDIT MODULES — HORIZONTAL SNAP TRACK
      ===================================================================== */}
      <section id="modules" className="bg-canvas border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-brand-soft text-brand-ink text-[11px] font-bold uppercase tracking-wider mb-2">
                20 Audit Engines
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
                20 modules that look at your site like a senior reviewer would.
              </h2>
              <p className="text-sm text-body mt-2">
                Every module produces severity-tagged issues you can filter, export, and assign. Toggle any combination per project.
              </p>
            </div>
            <TrackArrows track={modulesTrack} label="audit modules" />
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-2" role="tablist" aria-label="Filter audit modules">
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

          <div ref={modulesTrack.ref} className={TRACK_CLASS}>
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
      <section id="tools" className="bg-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-brand-soft text-brand-ink text-[11px] font-bold uppercase tracking-wider mb-2">
                8 Free One-URL Tools
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
                One-URL inspections for the moments you don't need a full project.
              </h2>
              <p className="text-sm text-body mt-2">
                No login. No project. Paste a URL, get an answer. Available to every plan, including free.
              </p>
            </div>
            <TrackArrows track={toolsTrack} label="standalone tools" />
          </div>

          <div ref={toolsTrack.ref} className={TRACK_CLASS}>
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="p-6 sm:p-8 rounded-3xl bg-surface border border-line shadow-xs">
          <div className="text-xs font-mono uppercase tracking-wider text-muted mb-4">
            Standardized 5-Tier Severity Vocabulary
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {Object.entries(SEVERITY_META).map(([key, meta]) => (
              <div key={key} className="p-3.5 rounded-2xl bg-subtle border border-line space-y-2">
                <SeverityPill severity={key} />
                <p className="text-xs text-body leading-relaxed">{meta.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-soft text-brand-ink text-[11px] font-bold uppercase tracking-wider mb-2">
            Plans & Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink">Plans for every team.</h2>
          <p className="text-sm text-body mt-2">
            Start on the free plan. Upgrade for higher quotas, more modules, longer retention, and priority support.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              name: 'Free',
              price: '$0',
              period: '/ forever',
              features: ['1 project', '10 audits / month', 'All 8 standalone tools', '7-day report share links'],
              cta: 'Start free',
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
                'REST API keys & HMAC webhooks',
                'Multi-company RBAC & priority SLA',
              ],
              cta: 'Start Enterprise',
              highlight: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`p-7 rounded-3xl border flex flex-col justify-between ${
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
                onClick={() => setView('dashboard')}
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
          Cancel anytime. Stripe + Razorpay supported. Pricing auto-detects your country.
        </p>
      </section>

      <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-ink text-center mb-8">
          Frequently asked questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={item.q} className="rounded-2xl bg-surface border border-line overflow-hidden shadow-xs">
                <button
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm font-bold text-ink"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`w-4 h-4 text-brand-ink transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-body leading-relaxed">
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
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-24">
        <div
          className="relative rounded-[28px] p-10 sm:p-16 text-center overflow-hidden border border-line shadow-sm wt-cta-panel"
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
            <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight">
              Ready To Catch Every Website Issue Clearly?
            </h2>
            <p className="text-sm sm:text-base text-body">
              No card, no project, no setup — paste a URL into Quick Check and see what we find.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  setSelectedToolId('quick-check');
                  setView('tools');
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

      {/* =====================================================================
          COMPACT DARK-FOREST FOOTER (4 COLUMNS)
      ===================================================================== */}
      <footer className="bg-footer text-slate-300 border-t border-brand/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.25fr] lg:gap-10">
            {/* Column 1: Brand */}
            <div className="space-y-4">
              <WebsiteTesterLogo darkText={false} />
              <p className="text-[13px] text-slate-400 leading-relaxed max-w-xs">
                20 audit modules and 8 inspection tools, one dashboard for every site you run.
              </p>
              <SocialIconButtons />
              <a
                href="mailto:dipak@1xl.com"
                className="inline-flex items-center gap-2 text-xs font-mono text-brand-bright hover:text-brand-bright transition"
              >
                <Mail className="w-3.5 h-3.5" /> dipak@1xl.com
              </a>
            </div>

            {/* Column 2: Product */}
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-white mb-3.5">Product</div>
              <ul className="space-y-2.5 text-[13px] text-slate-400">
                <li><a href="#modules" className="hover:text-white transition">Audit Modules <span className="font-mono text-brand-bright/80">(20)</span></a></li>
                <li><a href="#tools" className="hover:text-white transition">Standalone Tools <span className="font-mono text-brand-bright/80">(8)</span></a></li>
                <li><button onClick={() => focusModule('browser')} className="hover:text-white transition text-left">Live Browser <span className="text-slate-500">(Playwright)</span></button></li>
                <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
              </ul>
            </div>

            {/* Column 3: Developers & Trust */}
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-white mb-3.5">Developers &amp; Trust</div>
              <ul className="space-y-2.5 text-[13px] text-slate-400">
                <li><button onClick={() => setView('dashboard')} className="hover:text-white transition text-left">REST API &amp; Webhooks</button></li>
                <li>
                  <span className="inline-flex items-center gap-2">
                    System Status
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-brand/10 border border-brand/25 text-[10px] font-mono text-brand-bright">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-bright animate-pulse" />
                      All systems normal
                    </span>
                  </span>
                </li>
                <li><a href="#faq" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#faq" className="hover:text-white transition">Terms of Service</a></li>
              </ul>
            </div>

            {/* Column 4: Quick action */}
            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 self-start">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Zap className="w-4 h-4 text-brand-bright" /> Run a Free 30s Check
              </div>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">No card, no project. Paste a URL and see what we find.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={() => openTool('quick-check')}
                  className="flex-1 whitespace-nowrap px-4 py-2 rounded-full bg-brand hover:bg-brand text-white text-xs font-semibold shadow-lg shadow-shade/40 inline-flex items-center justify-center gap-1.5 transition"
                >
                  Try Quick Check <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setView('auth')}
                  className="whitespace-nowrap px-4 py-2 rounded-full border border-white/15 hover:bg-white/[0.08] text-white text-xs font-semibold transition"
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>

          {/* Bottom bar — right padding keeps text clear of the floating scroll button */}
          <div className="mt-8 pt-5 pb-14 sm:pb-0 sm:pr-20 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <div>© 2026 Website Tester · Part of Ullaa. All rights reserved.</div>
            <div className="font-mono">Built for teams who ship websites.</div>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          FLOATING DOUBLE-RING SCROLL BUTTON (DOWN AT TOP -> UP WHEN SCROLLED)
      ===================================================================== */}
      <FloatingDoubleRingScrollButton />

      {/* =====================================================================
          DISMISSIBLE FIRST-PARTY COOKIE NOTICE (BOTTOM LEFT)
      ===================================================================== */}
      <AnimatePresence>
        {!cookieDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 left-5 z-40 max-w-xs p-3.5 rounded-2xl bg-surface/95 backdrop-blur-xl border border-line shadow-xl flex items-start justify-between gap-3"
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

      {/* =====================================================================
          SIGN IN MODAL
      ===================================================================== */}
      <AnimatePresence>
        {authModalOpen && (
          <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md rounded-3xl bg-surface border border-line p-7 space-y-5 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-ink">Sign in to Website Tester</h3>
                  <p className="text-xs text-muted">Access your company workspaces & live monitors</p>
                </div>
                <button onClick={() => setAuthModalOpen(false)} className="text-muted hover:text-ink">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <input
                  type="email"
                  defaultValue="dipak@1xl.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-subtle border border-line text-sm text-ink"
                />
                <input
                  type="password"
                  defaultValue="••••••••••••"
                  className="w-full px-4 py-2.5 rounded-xl bg-subtle border border-line text-sm text-ink"
                />
                <button
                  onClick={() => {
                    setAuthModalOpen(false);
                    setView('dashboard');
                  }}
                  className="w-full py-3 rounded-full bg-brand hover:bg-brand-strong text-white text-xs font-semibold shadow-md"
                >
                  Continue to Dashboard →
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
