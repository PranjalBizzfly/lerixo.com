import { useEffect, useMemo, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';
import { DOC_GROUP_ORDER, PAGES } from '../../routes/registry';
import { MarketingFooter, MarketingHeader } from './MarketingLayout';
import { PageFaq } from '../content/PageFaq';
import { Drawer } from '../ui/overlay';
import { cn } from '../../lib/cn';

const DOC_PAGES = PAGES.filter((p) => p.layout === 'docs');

function DocsNav({ filter }: { filter: string }) {
  const term = filter.trim().toLowerCase();
  const groups = useMemo(() => DOC_GROUP_ORDER.map((g) => ({
    group: g,
    pages: DOC_PAGES.filter((p) => p.group === g && (!term || p.title.toLowerCase().includes(term))),
  })).filter((g) => g.pages.length), [term]);
  return (
    <nav aria-label="Documentation" className="space-y-5">
      {groups.length === 0 && <p className="px-3 text-xs text-muted">No docs match “{filter}”.</p>}
      {groups.map((g) => (
        <div key={g.group}>
          <div className="px-3 mb-1 text-[10px] font-bold uppercase tracking-wider text-muted">{g.group}</div>
          <ul className="space-y-0.5">
            {g.pages.map((p) => (
              <li key={p.path}>
                <NavLink to={p.path} end className={({ isActive }) => cn('block px-3 py-1.5 rounded-lg text-[13px] transition', isActive ? 'bg-brand-soft text-brand-ink font-semibold' : 'text-body hover:text-ink hover:bg-subtle')}>{p.title}</NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export default function DocsLayout() {
  const [filter, setFilter] = useState('');
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo?.({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior }); }, [pathname]);

  const search = (
    <label className="flex items-center gap-2 h-9 px-3 rounded-xl bg-subtle border border-line focus-within:border-brand mb-4">
      <Search className="w-3.5 h-3.5 text-brand-ink" />
      <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter docs…" aria-label="Filter documentation" className="w-full bg-transparent text-xs text-ink focus:outline-none" />
    </label>
  );

  return (
    <div className="min-h-screen bg-canvas text-body flex flex-col">
      <MarketingHeader />
      <div className="flex-1 wt-container lg:grid lg:grid-cols-[250px_1fr] lg:gap-10">
        <aside className="hidden lg:block sticky top-16 xl:top-20 self-start max-h-[calc(100vh-4rem)] xl:max-h-[calc(100vh-5rem)] overflow-y-auto py-8 pr-2">{search}<DocsNav filter={filter} /></aside>
        <div className="min-w-0 py-6 lg:py-10">
          <button type="button" onClick={() => setOpen(true)} className="lg:hidden mb-5 inline-flex items-center gap-2 h-9 px-3 rounded-full border border-line bg-surface text-xs font-semibold text-ink"><Menu className="w-4 h-4" /> Browse docs</button>
          <Outlet />
          <PageFaq className="mt-12 pt-10 border-t border-line" />
        </div>
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} title="Documentation" side="left"><div className="p-4">{search}<DocsNav filter={filter} /></div></Drawer>
      <MarketingFooter />
    </div>
  );
}
