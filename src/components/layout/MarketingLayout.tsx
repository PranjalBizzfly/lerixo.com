import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Activity, ArrowRight, Award, Bell, Bot, ChevronDown, Code2, CreditCard, FileText, Globe, LogIn, Mail, Menu, Plug, Search, ShieldCheck, Sparkles, Tag, Zap, type LucideIcon } from 'lucide-react';
import { MODULES, TOOLS } from '../../content/catalog';
import { LerixoLogo, SocialIconButtons, ThemeToggle } from '../brand';
import { ButtonLink } from '../ui/core';
import { FOOTER_COLUMNS, FOOTER_LEGAL, type SitemapGroup } from '../../content/footerSitemap';
import { ARCH_SECTIONS } from '../../content/architecture';
import { Drawer } from '../ui/overlay';
import { CommandPalette, useCommandShortcut } from './CommandPalette';
import { cn } from '../../lib/cn';
import { PageFaq } from '../content/PageFaq';
import { NavHighlight } from './NavHighlight';
import { FooterDeals } from '../deals/FooterDeals';
import { DEALS_PATH, DEALS_TITLE } from '../../content/deals';
import './footer-recognition.css';

type MenuItem = { to: string; label: string; text?: string; icon?: LucideIcon };
type MenuSection = { title?: string; items: MenuItem[] };
type MenuDef = {
  name: string;
  /** Mega menus span the header width (centred); small menus drop from their trigger. */
  mega?: boolean;
  cols: 1 | 2 | 3 | 4;
  width?: string;
  align?: 'left' | 'right';
  sections: MenuSection[];
  /** Compact chip rows under the columns (used for Solutions in the Platform menu). */
  band?: MenuSection[];
  footer?: { to: string; label: string };
};
type NavEntry = { kind: 'link'; to: string; label: string; end?: boolean } | { kind: 'menu'; menu: MenuDef };

const MODULE_CATEGORIES = Array.from(new Set(MODULES.map((m) => m.category)));

const PRODUCT_ITEMS: MenuItem[] = [
  { to: '/features', label: 'Features', text: 'Everything in one workspace', icon: Sparkles },
  { to: '/monitoring', label: 'Domain Monitoring', text: 'Uptime, SSL and DNS', icon: Activity },
  { to: '/reports', label: 'Reports', text: 'PDF, JSON, CSV and share links', icon: FileText },
  { to: '/alerts', label: 'Alerts', text: 'Severity alerts and digests', icon: Bell },
  { to: '/ai', label: 'AI Summaries', text: 'Optional, bring your own key', icon: Bot },
  { to: '/api', label: 'REST API', text: 'Audits from CI/CD', icon: Code2 },
  { to: '/integrations', label: 'Integrations', text: 'Slack, webhooks and more', icon: Plug },
  { to: '/security', label: 'Security', text: 'How we handle your data', icon: ShieldCheck },
];

/** Header navigation, in display order. Every entry links to a real route in the registry. */
const NAV: NavEntry[] = [
  { kind: 'link', to: '/', label: 'Home', end: true },
  { kind: 'menu', menu: {
    name: 'Platform', mega: true, cols: 4,
    sections: [
      { title: 'Product', items: PRODUCT_ITEMS },
      ...MODULE_CATEGORIES.map((c) => ({
        title: `${c} modules`,
        items: MODULES.filter((m) => m.category === c).map((m) => ({ to: `/modules/${m.slug}`, label: m.name, icon: m.icon })),
      })),
    ],
    band: [
      { title: 'Solutions by team', items: [
        { to: '/solutions/agencies', label: 'Agencies' }, { to: '/solutions/ecommerce', label: 'E-commerce' },
        { to: '/solutions/saas', label: 'SaaS' }, { to: '/solutions/publishers', label: 'Publishers' },
        { to: '/solutions/marketing-teams', label: 'Marketing Teams' }, { to: '/solutions/developers', label: 'Developers' },
        { to: '/solutions/qa-teams', label: 'QA Teams' }, { to: '/solutions/seo-teams', label: 'SEO Teams' },
      ] },
      { title: 'Solutions by platform', items: [
        { to: '/solutions/wordpress', label: 'WordPress' }, { to: '/solutions/nextjs', label: 'Next.js' },
        { to: '/solutions/shopify', label: 'Shopify' }, { to: '/solutions/webflow', label: 'Webflow' },
      ] },
    ],
    footer: { to: '/modules', label: `Explore all ${MODULES.length} audit modules` },
  } },
  { kind: 'menu', menu: {
    name: 'Tools', cols: 2, width: 'w-[500px]',
    sections: [{ items: TOOLS.map((t) => ({ to: `/tools/${t.slug}`, label: t.name, text: t.desc, icon: t.icon })) }],
    footer: { to: '/tools', label: `See all ${TOOLS.length} standalone tools` },
  } },
  { kind: 'menu', menu: {
    name: 'Resources', cols: 2, width: 'w-[420px]',
    sections: [
      { title: 'Learn', items: [
        { to: '/docs', label: 'Documentation' }, { to: '/blog', label: 'Blog' }, { to: '/resources', label: 'Resources' },
        { to: '/faq', label: 'FAQ' }, { to: '/community', label: 'Community' },
      ] },
      { title: 'Product updates', items: [
        { to: '/changelog', label: 'Changelog' }, { to: '/roadmap', label: 'Roadmap' }, { to: '/status', label: 'System Status' },
      ] },
    ],
  } },
  { kind: 'menu', menu: {
    name: 'Company', cols: 1, width: 'w-[260px]', align: 'left',
    sections: [{ items: [
      { to: '/about', label: 'About' }, { to: '/customers', label: 'Customers' }, { to: '/enterprise', label: 'Enterprise' },
      { to: '/careers', label: 'Careers' }, { to: '/press', label: 'Press' }, { to: '/partners', label: 'Partners' },
      { to: '/recognition', label: 'Recognition' },
    ] }],
  } },
  { kind: 'link', to: '/how-it-works', label: 'How It Works' },
  { kind: 'menu', menu: {
    name: 'Pricing', cols: 1, width: 'w-[280px]',
    sections: [{ items: [
      { to: '/pricing', label: 'Plans & Pricing', text: 'Free, Pro and Enterprise', icon: CreditCard },
      { to: DEALS_PATH, label: DEALS_TITLE, text: 'Live and upcoming offers', icon: Tag },
      { to: '/pricing/fair-price-guarantee', label: 'Fair Price Guarantee', text: 'Pricing by country', icon: Globe },
    ] }],
  } },
  { kind: 'link', to: '/about', label: 'About' },
  { kind: 'link', to: '/contact', label: 'Contact' },
];

/** A top-level link (e.g. About) wins over a menu that also contains the page, so only one item shows as active. */
const directLinkActive = (path: string) => NAV.some((n) => n.kind === 'link' && n.to !== '/' && (path === n.to || path.startsWith(`${n.to}/`)));

const menuLinks = (m: MenuDef) => [...m.sections, ...(m.band ?? [])].flatMap((s) => s.items);

/** True when the current page belongs to this menu (drives the active indicator). */
const menuActive = (m: MenuDef, path: string) =>
  menuLinks(m).some((it) => path === it.to || path.startsWith(`${it.to}/`)) || (m.footer ? path === m.footer.to : false);

/** The menu entry for the current page: the longest match, so /pricing/deals_and_offers/* marks Deals & Offers, not Plans. */
const currentItem = (m: MenuDef, path: string) =>
  menuLinks(m).filter((it) => path === it.to || path.startsWith(`${it.to}/`)).sort((a, b) => b.to.length - a.to.length)[0]?.to;

const NAV_ITEM = 'relative isolate h-9 px-2 2xl:px-3 rounded-full inline-flex items-center gap-1 whitespace-nowrap transition-colors duration-200 hover:text-brand-ink';

/** Key of the nav item for the current page: direct links win over the dropdown that also lists the page. */
const activeNavKey = (path: string): string | null => {
  for (const n of NAV) if (n.kind === 'link' && (n.end ? path === n.to : path === n.to || path.startsWith(`${n.to}/`))) return n.to;
  for (const n of NAV) if (n.kind === 'menu' && menuActive(n.menu, path)) return n.menu.name;
  return null;
};

type HoverControl = { enter: (name: string) => void; leave: () => void; skipFocusOpen: React.MutableRefObject<boolean> };

function NavMenu({ menu, open, setOpen, active, hover, highlighted }: { menu: MenuDef; open: boolean; setOpen: (v: string | null) => void; active: boolean; hover: HoverControl; highlighted: boolean }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointerType = useRef<string>('');
  const id = `menu-${menu.name.toLowerCase()}`;
  // Arrow keys move between links inside an open dropdown.
  const onPanelKey = (e: React.KeyboardEvent) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    const links = Array.from(panelRef.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []);
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? links.length - 1
      : (i + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1) + links.length) % links.length;
    e.preventDefault();
    links[n]?.focus();
  };
  const close = () => setOpen(null);
  const current = currentItem(menu, useLocation().pathname);
  // A mouse click on an already hover-opened menu keeps it open; touch and keyboard toggle.
  const onTriggerClick = () => setOpen(pointerType.current === 'mouse' ? menu.name : open ? null : menu.name);
  const gridCols = { 1: '', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-[1.25fr_1fr_1fr_1fr]' }[menu.cols];
  let itemIndex = 0;
  return (
    // Mega menus are positioned against the sticky <header>, so they centre under the whole bar.
    // Hover and focus anywhere inside (trigger or panel) keep the menu open.
    <div ref={wrapRef} className={menu.mega ? undefined : 'relative'}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') hover.enter(menu.name); }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') hover.leave(); }}
      onFocus={() => { if (hover.skipFocusOpen.current) { hover.skipFocusOpen.current = false; return; } if (!open) setOpen(menu.name); }}
      onBlur={(e) => { if (open && !wrapRef.current?.contains(e.relatedTarget as Node)) close(); }}>
      <button type="button" aria-expanded={open} aria-controls={id} aria-haspopup="true"
        onPointerDown={(e) => { pointerType.current = e.pointerType; }}
        onClick={onTriggerClick}
        onKeyDown={(e) => { pointerType.current = 'keyboard'; if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(menu.name); requestAnimationFrame(() => panelRef.current?.querySelector('a')?.focus()); } }}
        data-active={active} aria-current={active ? 'page' : undefined} data-nav-key={menu.name}
        className={cn(NAV_ITEM, open || highlighted ? 'text-brand-ink' : active && 'text-ink')}>
        {menu.name}<ChevronDown className={cn('w-3.5 h-3.5 opacity-70 transition-transform duration-300 ease-out', open && 'rotate-180 opacity-100')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div id={id} ref={panelRef} onKeyDown={onPanelKey}
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }} transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={cn('absolute top-full z-50', menu.mega ? 'inset-x-0 pt-2 flex justify-center wt-container pointer-events-none' : cn('pt-2', menu.align === 'right' ? 'right-0' : 'left-0', menu.width))}>
            <div className={cn('relative overflow-hidden rounded-2xl bg-surface/95 backdrop-blur-xl border border-brand/20 shadow-[0_28px_60px_-24px_rgb(0_0_0/0.55),0_0_0_1px_rgb(16_185_129/0.05)]', menu.mega ? 'pointer-events-auto w-full max-w-[1120px] p-5' : 'p-3')}>
              <span aria-hidden className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand/70 to-transparent" />
              <div className={cn('grid gap-x-4 gap-y-1', menu.sections.length > 1 && gridCols)}>
                {menu.sections.map((sec, si) => (
                  <div key={sec.title ?? si} className={cn(menu.mega && si > 0 && 'border-l border-line pl-4')}>
                    {sec.title && <div className="px-3 pt-1 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-muted">{sec.title}</div>}
                    <div className={cn('grid gap-0.5', menu.sections.length === 1 && menu.cols > 1 && 'grid-cols-2')}>
                      {sec.items.map((it) => {
                        const Icon = it.icon;
                        return (
                          <Link key={it.to} to={it.to} onClick={close} aria-current={current === it.to ? 'page' : undefined} style={{ ['--i' as string]: itemIndex++ }}
                            className={cn(current === it.to && 'bg-brand-soft', 'wt-dd-item group rounded-xl hover:bg-brand-soft focus:bg-brand-soft flex items-start gap-2.5 outline-none transition-colors duration-150', menu.mega ? 'px-3 py-1.5' : 'px-3 py-2')}>
                            {Icon && <Icon className="w-4 h-4 text-brand-ink mt-0.5 shrink-0 transition-transform duration-200 group-hover:scale-110" />}
                            <span className="min-w-0">
                              <span className="block text-xs font-bold text-ink transition-colors group-hover:text-brand-ink group-focus:text-brand-ink">{it.label}</span>
                              {it.text && <span className="block text-[11px] text-muted line-clamp-1">{it.text}</span>}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              {menu.band && (
                <div className="mt-4 pt-4 border-t border-line grid lg:grid-cols-[1fr_auto] gap-x-8 gap-y-3">
                  {menu.band.map((b) => (
                    <div key={b.title} className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted mr-1">{b.title}</span>
                      {b.items.map((it) => <Link key={it.to} to={it.to} onClick={close} style={{ ['--i' as string]: itemIndex++ }} className="wt-dd-item px-2.5 py-1 rounded-full border border-line text-[11px] font-semibold text-body hover:text-brand-ink hover:border-brand/50 hover:bg-brand-soft focus:border-brand outline-none transition-colors">{it.label}</Link>)}
                    </div>
                  ))}
                </div>
              )}
              {menu.footer && (
                <Link to={menu.footer.to} onClick={close} className="mt-3 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-brand-soft text-xs font-semibold text-brand-ink hover:brightness-110">
                  {menu.footer.label} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MarketingHeader() {
  const [menu, setMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [palette, setPalette] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>(0);
  const skipFocusOpen = useRef(false);
  const { pathname } = useLocation();
  useCommandShortcut(setPalette);
  // Hover: open at once; close after a short grace period so the cursor can cross into the panel.
  const hover: HoverControl = {
    enter: (name) => { window.clearTimeout(closeTimer.current); setMenu(name); },
    leave: () => { window.clearTimeout(closeTimer.current); closeTimer.current = window.setTimeout(() => setMenu(null), 160); },
    skipFocusOpen,
  };
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => { setMenu(null); setMobile(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    const onDown = (e: PointerEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !navRef.current) return;
      const btn = navRef.current.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');
      setMenu(null);
      // Returning focus to the trigger must not re-open the menu Escape just closed.
      if (btn && document.activeElement !== btn) { skipFocusOpen.current = true; btn.focus(); }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, []);

  return (
    <header data-scrolled={scrolled} className={cn('sticky top-0 z-40 bg-header backdrop-blur-md border-b transition-[box-shadow,border-color] duration-300', scrolled ? 'border-line shadow-[0_8px_30px_-12px_rgb(0_0_0/0.45)]' : 'border-line/60')}>
      <span aria-hidden className="wt-header-line" />
      <div className="wt-container h-16 xl:h-20 flex items-center gap-3 2xl:gap-4">
        <Link to="/" aria-label="Lerixo home" className="shrink-0"><LerixoLogo /></Link>
        <MotionConfig reducedMotion="user">
        <nav ref={navRef} aria-label="Main" onPointerLeave={() => setHovered(null)} onBlur={(e) => { if (!navRef.current?.contains(e.relatedTarget as Node)) setHovered(null); }}
          className="relative hidden xl:flex flex-1 self-stretch justify-center items-end pb-1.5 gap-0.5 text-[13px] font-medium text-body">
          {/* Highlight pill and scan bar: hovered item, else the open dropdown, else the current page. */}
          <NavHighlight navRef={navRef} target={hovered ?? menu ?? activeNavKey(pathname)} />
          {NAV.map((n) => {
            const key = n.kind === 'menu' ? n.menu.name : n.to;
            const track = { onPointerEnter: () => setHovered(key), onFocus: () => setHovered(key) };
            return n.kind === 'menu'
              ? <div key={key} {...track} className="contents"><NavMenu menu={n.menu} open={menu === n.menu.name} setOpen={setMenu} active={menuActive(n.menu, pathname) && !directLinkActive(pathname)} hover={hover} highlighted={hovered === key} /></div>
              : (
                <NavLink key={key} to={n.to} end={n.end} {...track} data-nav-key={key} className={({ isActive }) => cn(NAV_ITEM, hovered === key ? 'text-brand-ink' : isActive && 'text-ink')}>
                  {n.label}
                </NavLink>
              );
          })}
        </nav>
        </MotionConfig>
        <div className="ml-auto xl:ml-0 flex items-center gap-2 shrink-0">
          <button type="button" onClick={() => setPalette(true)} aria-label="Search pages" title="Search pages (Ctrl+K)" className="hidden md:inline-flex items-center gap-2 h-9 px-2.5 2xl:px-3.5 rounded-full border border-line text-xs text-muted hover:text-ink hover:border-line-strong transition-colors">
            <Search className="w-4 h-4" /><span className="hidden 2xl:inline">Search</span>
          </button>
          <ThemeToggle />
          <Link to="/login" className="wt-btn hidden sm:inline-flex h-10 px-4 items-center gap-1.5 rounded-full border border-line-strong bg-surface text-[13px] font-semibold text-ink shadow-xs hover:border-brand/60 hover:bg-brand-soft hover:text-brand-ink hover:shadow-md hover:shadow-brand/15">
            <LogIn className="w-3.5 h-3.5 text-brand-ink" />Sign In
          </Link>
          <span className="hidden sm:inline-flex"><ButtonLink to="/signup" size="md" className="wt-cta-lift">Get Started <ArrowRight className="w-4 h-4" /></ButtonLink></span>
          <button type="button" onClick={() => setMobile(true)} aria-label="Open menu" className="xl:hidden p-2 rounded-xl text-ink hover:bg-subtle"><Menu className="w-5 h-5" /></button>
        </div>
      </div>
      <Drawer open={mobile} onClose={() => setMobile(false)} title="Menu">
        <div className="p-4 space-y-1">
          <button type="button" onClick={() => { setMobile(false); setPalette(true); }} className="mb-3 w-full flex items-center gap-2 h-10 px-3 rounded-xl bg-subtle border border-line text-sm text-muted"><Search className="w-4 h-4" /> Search pages</button>
          {NAV.map((n) => n.kind === 'link' ? (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => cn('block px-2 py-2.5 text-sm font-bold rounded-lg hover:bg-subtle border-b border-line', isActive ? 'text-brand-ink' : 'text-ink')}>{n.label}</NavLink>
          ) : (
            <details key={n.menu.name} className="group border-b border-line pb-1" open={n.menu.name === 'Platform'}>
              <summary className={cn('list-none cursor-pointer flex items-center justify-between px-2 py-2.5 text-sm font-bold', menuActive(n.menu, pathname) ? 'text-brand-ink' : 'text-ink')}>
                {n.menu.name}<ChevronDown className="w-4 h-4 text-muted transition-transform group-open:rotate-180" />
              </summary>
              {[...n.menu.sections, ...(n.menu.band ?? [])].map((sec, si) => (
                <div key={sec.title ?? si} className="pb-2">
                  {sec.title && <div className="px-2 pt-1 pb-1 text-[10px] font-bold uppercase tracking-wider text-muted">{sec.title}</div>}
                  <div className="grid grid-cols-2 gap-0.5">
                    {sec.items.map((it) => <Link key={it.to} to={it.to} aria-current={currentItem(n.menu, pathname) === it.to ? 'page' : undefined} className="px-2 py-2 rounded-lg text-sm text-body hover:bg-subtle hover:text-ink aria-[current=page]:bg-brand-soft aria-[current=page]:text-brand-ink">{it.label}</Link>)}
                  </div>
                </div>
              ))}
              {n.menu.footer && <Link to={n.menu.footer.to} className="block px-2 py-2 rounded-lg text-sm font-semibold text-brand-ink hover:bg-subtle">{n.menu.footer.label} →</Link>}
            </details>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-4">
            <ButtonLink to="/login" variant="secondary">Sign In</ButtonLink>
            <ButtonLink to="/signup">Get Started</ButtonLink>
          </div>
        </div>
      </Drawer>
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </header>
  );
}

/** One sitemap group: emerald-dot header and its page links. */
function SitemapGroupNav({ group, idPrefix = 'fs' }: { group: SitemapGroup; idPrefix?: string }) {
  const id = `${idPrefix}-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}`;
  return (
    <nav aria-labelledby={id}>
      <h3 id={id} className="wt-footer-head">{group.title}</h3>
      <ul className="text-[13px] text-left space-y-2.5">
        {group.links.map((l) => <li key={l.to}><Link to={l.to} className="wt-sitemap-link wt-focus rounded-sm">{l.label}</Link></li>)}
      </ul>
    </nav>
  );
}

export function MarketingFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-footer text-slate-300 border-t border-brand/20" style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 1100px' }}>
      <div aria-hidden className="wt-footer-glow" />
      <div className="relative wt-container pt-14 pb-16">
        {/* ---- 1. Brand, contact, social and the quick-check call to action */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 items-start">
          <div className="space-y-4" data-reveal="fade">
            <LerixoLogo darkText={false} />
            <p className="text-sm font-semibold text-white">Catch website issues before your users do.</p>
            <p className="text-[13px] text-slate-400 leading-relaxed max-w-md">20 audit modules and 8 inspection tools in one dashboard for every site you run, with monitoring, severity alerts and shareable reports.</p>
            <div className="flex flex-wrap items-center gap-4">
              <div className="wt-socials"><SocialIconButtons /></div>
              <a href="mailto:dipak@1xl.com" className="inline-flex items-center gap-2 text-xs font-mono text-brand-bright hover:underline underline-offset-4"><Mail className="w-3.5 h-3.5" /> dipak@1xl.com</a>
            </div>
            {/* Recognition badge: opens /recognition. */}
            <Link to="/recognition" className="fx-recog">
              <span className="fx-recog-ico" aria-hidden="true"><Award className="w-[18px] h-[18px]" strokeWidth={2.2} /></span>
              <span className="fx-recog-txt"><small>Recognition</small><b>View Our Recognition</b></span>
            </Link>
          </div>
          <div data-reveal="up" data-delay="100" className="wt-card wt-card-soft p-5 rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 shadow-[0_20px_50px_-30px_rgb(16_185_129/0.45)] flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-sm font-bold text-white"><Zap className="wt-card-icon w-4 h-4 text-brand-bright" /> Run a Free 30s Check</div>
              <p className="text-xs text-slate-400 mt-1">No card, no project. Paste a URL and see what we find.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to="/tools/quick-check" className="wt-btn wt-shimmer-btn whitespace-nowrap px-4 py-2 rounded-full bg-brand hover:bg-brand-strong text-white text-xs font-semibold inline-flex items-center gap-1.5">Try Quick Check <ArrowRight className="w-3.5 h-3.5" /></Link>
              <Link to="/login" className="wt-btn whitespace-nowrap px-4 py-2 rounded-full border border-white/15 hover:bg-white/[0.08] text-white text-xs font-semibold">Sign In</Link>
            </div>
          </div>
        </div>

        {/* ---- 2. Sitemap of every public page. Resources and Company lead on the left. */}
        <section aria-labelledby="footer-sitemap-title" className="mt-12">
          <h2 id="footer-sitemap-title" className="mb-8" data-reveal="fade">
            <span className="wt-footer-pill"><Sparkles className="w-3.5 h-3.5 text-brand-bright" aria-hidden /><span className="wt-footer-pill-text text-sm font-bold tracking-wide">Explore Lerixo</span></span>
          </h2>
          {/* 2 columns on phones, 3 on tablets, 6 on desktop; columns fade up one after another.
              Right padding keeps the last column clear of the floating scroll arrows. */}
          <div data-reveal-stagger="up" className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-x-6 sm:gap-x-8 xl:gap-x-10 gap-y-10 xl:pr-16">
            {FOOTER_COLUMNS.map((col, ci) => (
              <div key={ci} className="space-y-9 min-w-0">
                {col.map((g) => <SitemapGroupNav key={g.title} group={g} />)}
              </div>
            ))}
          </div>
        </section>

        {/* ---- 3. Copyright and legal links, below the divider */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs text-slate-500">
          <div className="font-mono">First-party cookies only</div>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {FOOTER_LEGAL.map((l) => <li key={l.to}><Link to={l.to} className="wt-footer-link wt-focus rounded-sm text-xs">{l.label}</Link></li>)}
            </ul>
          </nav>
        </div>

        {/* ---- 4. Site architecture (from the architecture PDF, section 6 left out), after a divider line */}
        <div className="mt-8 pt-10 border-t border-white/10 space-y-10">
          {ARCH_SECTIONS.map((sec) => (
            <section key={sec.title} aria-labelledby={`arch-${sec.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
              <h2 id={`arch-${sec.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="mb-6 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-400/90 flex items-center gap-3">
                {sec.title}<span aria-hidden className="h-px flex-1 bg-gradient-to-r from-emerald-500/30 to-transparent" />
              </h2>
              <div data-reveal-stagger="up" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-9 xl:pr-16">
                {sec.groups.map((g) => <SitemapGroupNav key={g.title} group={g} idPrefix={`arch-${sec.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} />)}
                {sec.title === 'Ecosystem' && <FooterDeals />}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* ---- 5. Credit strip, like the other Ullaa products */}
      <div className="relative border-t border-white/10 bg-black/25">
        <p className="wt-container py-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-xs text-slate-400">
          <span>© {new Date().getFullYear()} Lerixo · Part of Ullaa. All Rights Reserved.</span>
          <span className="font-semibold text-white">Made With{' '}
            <a href="https://mengo.si" target="_blank" rel="noopener noreferrer" className="wt-focus rounded-sm text-brand-bright underline underline-offset-4 decoration-brand/60 hover:decoration-brand-bright transition-colors">mengo.si</a>
          </span>
        </p>
      </div>
    </footer>
  );
}

export default function MarketingLayout() {
  return (
    <div className="relative isolate min-h-screen bg-canvas text-body overflow-x-clip flex flex-col">
      <div aria-hidden className="wt-hero-glow pointer-events-none absolute inset-x-0 top-0 h-[700px] -z-10 opacity-70" />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-full focus:bg-brand focus:text-white">Skip to content</a>
      <MarketingHeader />
      <main id="main" className="flex-1"><Outlet /><PageFaq className="wt-container" /></main>
      <MarketingFooter />
    </div>
  );
}
