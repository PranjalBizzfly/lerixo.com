import { useEffect, useRef, useState, type ComponentType } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity, BarChart3, Bell, BookOpen, Boxes, ChevronDown, CreditCard, FileText, FolderKanban, Globe, HelpCircle,
  LayoutDashboard, LogOut, Menu, Search, Settings, ShieldAlert, Siren, PlugZap, FlaskConical, Users, Wrench, ScanSearch,
} from 'lucide-react';
import { WebsiteTesterLogo, ThemeToggle } from '../brand';
import { Avatar } from '../ui/core';
import { Drawer } from '../ui/overlay';
import { useToast } from '../ui/feedback';
import { CommandPalette, useCommandShortcut } from './CommandPalette';
import { useApiMutation, useApiQuery } from '../../lib/api/hooks';
import { isApiConfigured } from '../../lib/api/config';
import { useSampleMode } from '../../lib/sample';
import { cn } from '../../lib/cn';

type NavItem = { to: string; label: string; icon: ComponentType<{ className?: string }>; end?: boolean };
const NAV: { title: string; items: NavItem[] }[] = [
  { title: 'Workspace', items: [
    { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/app/projects', label: 'Projects', icon: FolderKanban },
    { to: '/app/audits', label: 'Audits', icon: ScanSearch },
    { to: '/app/issues', label: 'Issues', icon: ShieldAlert },
    { to: '/app/pages', label: 'Pages', icon: Globe },
    { to: '/app/modules', label: 'Modules', icon: Boxes },
    { to: '/app/monitors', label: 'Monitors', icon: Activity },
    { to: '/app/tools', label: 'Tools', icon: Wrench },
  ] },
  { title: 'Insights', items: [
    { to: '/app/reports', label: 'Reports', icon: FileText },
    { to: '/app/analytics', label: 'Analytics', icon: BarChart3 },
    { to: '/app/alerts', label: 'Alerts', icon: Siren },
  ] },
  { title: 'Company', items: [
    { to: '/app/team', label: 'Team', icon: Users },
    { to: '/app/settings', label: 'Settings', icon: Settings },
    { to: '/app/billing', label: 'Billing', icon: CreditCard },
  ] },
];

type Company = { id: string; name: string; role?: string };
type Session = { name?: string; email?: string; company?: string; role?: string; plan?: string };

function CompanySwitcher() {
  const q = useApiQuery<Company[]>('companies.list');
  const sw = useApiMutation('companies.switch');
  const toast = useToast();
  if (q.status !== 'success') {
    return (
      <div className="h-10 px-3 rounded-xl bg-subtle border border-dashed border-line-strong flex items-center gap-2 text-xs text-muted" title="companies.list">
        <PlugZap className="w-3.5 h-3.5" /> {q.status === 'loading' ? 'Loading company…' : 'Company not loaded'}
      </div>
    );
  }
  return (
    <div className="relative">
      <select aria-label="Active company" defaultValue={q.data[0]?.id}
        onChange={async (e) => {
          const r = await sw.run({ companyId: e.target.value });
          if (!r.ok) toast({ tone: 'error', text: `Could not switch company: ${r.error.message}` });
        }}
        className="w-full h-10 appearance-none bg-subtle border border-line rounded-xl pl-3 pr-8 text-xs font-semibold text-ink focus:outline-none focus:border-brand">
        {q.data.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <ChevronDown className="w-3.5 h-3.5 text-muted absolute right-3 top-3 pointer-events-none" />
    </div>
  );
}

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="App" className="px-3 py-2 space-y-5">
      {NAV.map((sec) => (
        <div key={sec.title}>
          <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-muted">{sec.title}</div>
          <ul className="space-y-0.5">
            {sec.items.map((it) => (
              <li key={it.to}>
                <NavLink to={it.to} end={it.end} onClick={onNavigate}
                  className={({ isActive }) => cn('flex items-center gap-2.5 px-3 h-9 rounded-xl text-[13px] font-semibold transition', isActive ? 'bg-brand text-white shadow-sm' : 'text-body hover:text-ink hover:bg-subtle')}>
                  {({ isActive }) => <><it.icon className={cn('w-4 h-4', isActive ? 'text-white/85' : 'text-brand-ink')} />{it.label}</>}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="border-t border-line pt-3 space-y-0.5">
        <NavLink to="/app/help" onClick={onNavigate} className={({ isActive }) => cn('flex items-center gap-2.5 px-3 h-9 rounded-xl text-[13px] font-semibold', isActive ? 'bg-brand text-white' : 'text-body hover:bg-subtle')}><HelpCircle className="w-4 h-4" /> Help</NavLink>
        <Link to="/docs" onClick={onNavigate} className="flex items-center gap-2.5 px-3 h-9 rounded-xl text-[13px] font-semibold text-body hover:bg-subtle"><BookOpen className="w-4 h-4" /> Docs</Link>
      </div>
    </nav>
  );
}

function UserMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const session = useApiQuery<Session>('session.current');
  const logout = useApiMutation('auth.logout');
  const toast = useToast();
  const navigate = useNavigate();
  useEffect(() => {
    const onDown = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);
  const name = session.status === 'success' ? session.data.name ?? 'Account' : 'Account';
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="menu" aria-label="Account menu" className="flex items-center gap-2 rounded-full p-0.5 hover:ring-2 hover:ring-brand/30">
        <Avatar name={name} size={32} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 mt-2 w-60 rounded-2xl bg-surface border border-line shadow-2xl p-1.5 z-50">
          <div className="px-3 py-2.5 border-b border-line mb-1">
            {session.status === 'success'
              ? <><div className="text-sm font-bold text-ink truncate">{session.data.name}</div><div className="text-xs text-muted truncate">{session.data.email}</div></>
              : <div className="text-xs text-muted flex items-center gap-1.5"><PlugZap className="w-3.5 h-3.5" /> Session not loaded</div>}
          </div>
          {[['/app/settings/profile', 'Profile'], ['/app/settings/security', 'Security'], ['/app/settings/appearance', 'Appearance'], ['/app/billing', 'Billing']].map(([to, label]) => (
            <Link key={to} role="menuitem" to={to} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-xl text-sm text-body hover:bg-subtle hover:text-ink">{label}</Link>
          ))}
          <button type="button" role="menuitem" disabled={logout.status === 'pending'}
            onClick={async () => {
              const r = await logout.run();
              if (r.ok) navigate('/login');
              else toast({ tone: 'error', text: `Sign-out failed: ${r.error.message}` });
            }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-rose-600 dark:text-rose-300 hover:bg-subtle">
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}

function BackendBanner() {
  const { enabled, setEnabled } = useSampleMode();
  if (isApiConfigured && !enabled) return null;
  return (
    <div className={cn('px-4 sm:px-6 py-2 text-xs flex flex-wrap items-center gap-x-3 gap-y-1 border-b', enabled ? 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-400/30 text-amber-900 dark:text-amber-200' : 'bg-subtle border-line text-body')}>
      {enabled ? <FlaskConical className="w-3.5 h-3.5" /> : <PlugZap className="w-3.5 h-3.5 text-brand-ink" />}
      <span className="font-semibold">{enabled ? 'Sample data preview' : 'Backend not connected'}</span>
      <span className="opacity-80">{enabled
        ? 'Screens without a live connection show illustrative data. Nothing you submit is saved.'
        : 'Data views show where each backend integration plugs in.'}</span>
      <button type="button" onClick={() => setEnabled(!enabled)} className="ml-auto font-semibold underline-offset-2 hover:underline">
        {enabled ? 'Turn off preview' : 'Preview with sample data'}
      </button>
    </div>
  );
}

export default function AppLayout() {
  const [mobileNav, setMobileNav] = useState(false);
  const [palette, setPalette] = useState(false);
  const { pathname } = useLocation();
  useCommandShortcut(setPalette);
  useEffect(() => { setMobileNav(false); window.scrollTo?.({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior }); }, [pathname]);

  return (
    <div className="min-h-screen bg-canvas text-body lg:pl-64">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-full focus:bg-brand focus:text-white">Skip to content</a>
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col bg-surface border-r border-line">
        <div className="h-16 px-5 flex items-center border-b border-line shrink-0"><Link to="/app" aria-label="Dashboard"><WebsiteTesterLogo /></Link></div>
        <div className="p-3 border-b border-line"><CompanySwitcher /></div>
        <div className="flex-1 overflow-y-auto"><SidebarNav /></div>
      </aside>

      <Drawer open={mobileNav} onClose={() => setMobileNav(false)} title={<WebsiteTesterLogo />} side="left">
        <div className="p-3 border-b border-line"><CompanySwitcher /></div>
        <SidebarNav onNavigate={() => setMobileNav(false)} />
      </Drawer>

      <div className="sticky top-0 z-30 bg-header backdrop-blur-xl border-b border-line">
        <div className="h-16 px-4 sm:px-6 flex items-center gap-2 sm:gap-3">
          <button type="button" onClick={() => setMobileNav(true)} aria-label="Open navigation" className="lg:hidden p-2 -ml-2 rounded-xl hover:bg-subtle text-ink"><Menu className="w-5 h-5" /></button>
          <Link to="/app" className="lg:hidden shrink-0" aria-label="Dashboard"><span className="hidden min-[380px]:inline-flex"><WebsiteTesterLogo /></span><span className="min-[380px]:hidden"><WebsiteTesterLogo compact /></span></Link>
          <button type="button" onClick={() => setPalette(true)} aria-label="Go to any page" className="ml-auto sm:ml-0 shrink-0 sm:shrink sm:flex-1 min-w-0 max-w-md flex items-center justify-center sm:justify-start gap-2 h-10 w-10 sm:w-auto sm:px-3 rounded-full bg-subtle border border-line text-sm text-muted hover:border-line-strong">
            <Search className="w-4 h-4 text-brand-ink shrink-0" /><span className="hidden sm:inline truncate">Go to any page…</span>
          </button>
          <div className="sm:ml-auto flex items-center gap-1 sm:gap-2 shrink-0">
            <Link to="/app/notifications" aria-label="Notifications" className="w-10 h-10 rounded-full flex items-center justify-center text-body hover:bg-subtle hover:text-ink"><Bell className="w-[18px] h-[18px]" /></Link>
            <ThemeToggle className="hidden sm:flex" />
            <UserMenu />
          </div>
        </div>
        <BackendBanner />
      </div>

      <main id="main" className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-[1400px] mx-auto"><Outlet /></main>
      <CommandPalette open={palette} onClose={() => setPalette(false)} scope="app" />
    </div>
  );
}
