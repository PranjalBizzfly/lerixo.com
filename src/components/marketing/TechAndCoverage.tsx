import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Info, Search, X } from 'lucide-react';
import { MODULES, TOOLS } from '../../content/catalog';
import {
  COVERAGE_STATUS_META, TECHNOLOGIES, TECH_CATEGORIES, TECH_STATUS_META, TESTING_AREAS, type Technology,
} from '../../content/technologies';
import { Badge } from '../ui/core';
import { Tabs } from '../ui/data';
import { cn } from '../../lib/cn';
import { balancedGrid } from '../../lib/grid';

const moduleName = (slug: string) => MODULES.find((m) => m.slug === slug)?.name ?? slug;
const toolName = (slug: string) => TOOLS.find((t) => t.slug === slug)?.name ?? slug;

/** Small linked chips for the modules and tools an item relates to. */
export function UsedBy({ modules = [], tools = [] }: { modules?: string[]; tools?: string[] }) {
  if (!modules.length && !tools.length) return <span className="text-[11px] text-muted">Workspace feature</span>;
  return (
    <div className="flex flex-wrap gap-1.5">
      {modules.map((s) => <Link key={s} to={`/modules/${s}`} className="px-2 py-0.5 rounded-full bg-subtle border border-line text-[11px] text-body hover:text-brand-ink hover:border-brand/40">{moduleName(s)}</Link>)}
      {tools.map((s) => <Link key={s} to={`/tools/${s}`} className="px-2 py-0.5 rounded-full bg-brand-soft border border-brand/25 text-[11px] text-brand-ink hover:brightness-110">{toolName(s)}</Link>)}
    </div>
  );
}

export function TechCard({ t, compact }: { t: Technology; compact?: boolean }) {
  const st = TECH_STATUS_META[t.status];
  return (
    <article
      data-tech-card className="wt-card h-full p-5 rounded-2xl bg-surface border border-line flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <span className="wt-card-icon w-10 h-10 rounded-xl bg-brand-soft text-brand-ink flex items-center justify-center shrink-0"><t.icon className="w-5 h-5" /></span>
        <Badge tone={st.tone} className="mt-1">{st.label}</Badge>
      </div>
      <h3 className="mt-3 text-sm font-bold text-ink">{t.name}</h3>
      <p className="mt-1 text-[13px] text-body leading-relaxed"><span className="font-semibold text-ink">Used for: </span>{t.usedFor}</p>
      {!compact && <p className="mt-2 text-[13px] text-body leading-relaxed"><span className="font-semibold text-ink">How we use it: </span>{t.howWeUseIt}</p>}
      {!compact && (
        <ul className="mt-3 space-y-1">
          {t.advantages.map((a) => <li key={a} className="text-[12px] text-body flex gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />{a}</li>)}
        </ul>
      )}
      <div className="mt-auto pt-4"><div className="text-[10px] font-bold uppercase tracking-wider text-muted mb-1.5">Supports</div><UsedBy modules={t.modules} tools={t.tools} /></div>
    </article>
  );
}

/** "Tools & Technologies" section with category filter and status legend. */
export function TechSection({ heading = true }: { heading?: boolean }) {
  const [cat, setCat] = useState<string>('All');
  const [status, setStatus] = useState<string>('all');
  const [q, setQ] = useState('');
  const needle = q.trim().toLowerCase();
  const list = TECHNOLOGIES.filter((t) =>
    (cat === 'All' || t.category === cat) && (status === 'all' || t.status === status) &&
    (!needle || [t.name, t.usedFor, t.howWeUseIt, ...t.modules.map(moduleName), ...(t.tools ?? []).map(toolName)].join(' ').toLowerCase().includes(needle)));
  const techGrid = balancedGrid(list.length, { max: 3 });
  return (
    <section aria-labelledby={heading ? 'tech-heading' : undefined} className="space-y-6">
      {heading && (
        <div className="max-w-3xl">
          <div data-reveal="fade" className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-ink mb-2">Tools & technologies</div>
          <h2 id="tech-heading" data-reveal="up" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">What Runs Your <span data-reveal="highlight">Audits</span></h2>
          <p data-reveal="up" data-delay="100" className="mt-2 text-body">The engines, services and methods behind each module and tool, and whether each one is on by default.</p>
        </div>
      )}
      <div data-reveal="fade" className="flex flex-col md:flex-row md:items-center gap-3">
        <label className="relative flex-1 max-w-md">
          <span className="sr-only">Search technologies</span>
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, module or tool"
            className="w-full h-10 rounded-xl bg-subtle border border-line pl-9 pr-9 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/10" />
          {q && <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted hover:text-ink"><X className="w-4 h-4" /></button>}
        </label>
        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-1.5">
          {[['all', 'Any status'], ...Object.entries(TECH_STATUS_META).map(([k, s]) => [k, s.label])].map(([k, label]) => (
            <button key={k} type="button" aria-pressed={status === k} onClick={() => setStatus(k)} title={k === 'all' ? undefined : TECH_STATUS_META[k as keyof typeof TECH_STATUS_META].text}
              className={cn('px-3 h-8 rounded-full border text-xs font-semibold transition', status === k ? 'border-brand bg-brand-soft text-brand-ink' : 'border-line bg-surface text-body hover:text-ink hover:border-line-strong')}>{label}</button>
          ))}
        </div>
      </div>
      <div data-reveal="fade" className="overflow-x-auto -mx-1 px-1"><Tabs label="Technology category" tabs={['All', ...TECH_CATEGORIES].map((c) => ({ id: c, label: c }))} value={cat} onChange={setCat} /></div>
      <p className="text-xs text-muted" aria-live="polite">{list.length} of {TECHNOLOGIES.length} technologies</p>
      {list.length ? (
        <div data-reveal-stagger="up" className={techGrid.container}>
          {list.map((t, i) => <div key={t.name} className={techGrid.item(i)}><TechCard t={t} /></div>)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-body">
          No technology matches these filters. <button type="button" className="font-semibold text-brand-ink hover:underline" onClick={() => { setQ(''); setCat('All'); setStatus('all'); }}>Clear filters</button>
        </div>
      )}
      <TechConnections />
      <p className="text-xs text-muted flex items-start gap-1.5"><Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />Third-party names identify the services we connect to. They do not imply endorsement.</p>
    </section>
  );
}

/** The body of one testing area: how it works, limits, and which modules/tools cover it. */
function AreaDetail({ a, wide }: { a: (typeof TESTING_AREAS)[number]; wide?: boolean }) {
  return (
    <div className="space-y-4">
      <dl className={cn('gap-x-6 gap-y-3', wide ? 'grid xl:grid-cols-2' : 'space-y-3')}>
        {a.points.map((p) => (
          <div key={p.q}><dt className="text-[13px] font-semibold text-ink">{p.q}</dt><dd className="text-[13px] text-body mt-0.5 leading-relaxed">{p.a}</dd></div>
        ))}
      </dl>
      {a.limits && <p className="text-[12px] rounded-xl bg-subtle border border-line px-3 py-2 text-body"><span className="font-semibold text-ink">Limits: </span>{a.limits}</p>}
      <div><div className="text-[10px] font-bold uppercase tracking-wider text-muted mb-1.5">Covered by</div><UsedBy modules={a.modules} tools={a.tools} /></div>
    </div>
  );
}

/** Phones and tablets: expandable card; the details stay inside the card. */
function AreaCard({ a, defaultOpen }: { a: (typeof TESTING_AREAS)[number]; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const st = COVERAGE_STATUS_META[a.status];
  const id = `area-${a.id}`;
  return (
    <article className={cn('rounded-2xl bg-surface border transition-colors', open ? 'border-brand/40' : 'border-line')}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className="w-full text-left p-5 flex items-start gap-4">
        <span className="w-10 h-10 rounded-xl bg-brand-soft text-brand-ink flex items-center justify-center shrink-0"><a.icon className="w-5 h-5" /></span>
        <span className="flex-1 min-w-0">
          <span className="flex flex-wrap items-center gap-2"><span className="text-sm font-bold text-ink">{a.name}</span><Badge tone={st.tone}>{st.label}</Badge></span>
          <span className="block text-[13px] text-body mt-1">{a.summary}</span>
        </span>
        <ChevronDown className={cn('w-4 h-4 text-muted mt-1 transition-transform shrink-0', open && 'rotate-180')} />
      </button>
      <div id={id} className="wt-collapse" data-open={open}><div><div className="px-5 pb-5 pt-4 border-t border-line"><AreaDetail a={a} /></div></div></div>
    </article>
  );
}

/**
 * Testing coverage: which kinds of testing the product does, partly does, or does not do.
 * Desktop: a 2-column list of areas beside one details card (no uneven rows when an area opens).
 * Below 1024px: an accordion with the details inside each card.
 */
export function CoverageSection({ heading = true }: { heading?: boolean }) {
  const [sel, setSel] = useState(TESTING_AREAS[0]?.id);
  const area = TESTING_AREAS.find((x) => x.id === sel) ?? TESTING_AREAS[0];
  const st = COVERAGE_STATUS_META[area.status];
  return (
    <section aria-labelledby={heading ? 'coverage-heading' : undefined} className="space-y-6">
      {heading && (
        <div className="max-w-3xl">
          <div data-reveal="fade" className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-ink mb-2">Testing coverage</div>
          <h2 id="coverage-heading" data-reveal="up" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">What Each Kind of Testing <span data-reveal="highlight">Covers</span></h2>
          <p data-reveal="up" data-delay="100" className="mt-2 text-body">Choose a testing area to see how it works, which modules and tools cover it, and its limits. Areas the product does not cover are marked as not offered.</p>
        </div>
      )}
      <div className="flex flex-wrap gap-3 text-[11px] text-muted">
        {Object.entries(COVERAGE_STATUS_META).map(([k, s]) => <span key={k} className="flex items-center gap-1.5"><Badge tone={s.tone}>{s.label}</Badge></span>)}
      </div>

      <div data-reveal="up" className="hidden lg:grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-6 items-stretch">
        <div role="group" aria-label="Testing areas" className="grid grid-cols-2 auto-rows-fr gap-3">
          {TESTING_AREAS.map((a) => {
            const on = a.id === area.id;
            const s = COVERAGE_STATUS_META[a.status];
            return (
              <button key={a.id} type="button" aria-pressed={on} aria-controls="coverage-detail" onClick={() => setSel(a.id)}
                className={cn('wt-card wt-card-soft text-left p-4 rounded-2xl border flex flex-col gap-2', on ? 'bg-brand-soft border-brand/50' : 'bg-surface border-line')}>
                <span className="flex items-center gap-2.5">
                  <span className={cn('wt-card-icon w-8 h-8 rounded-lg flex items-center justify-center shrink-0', on ? 'bg-brand text-white' : 'bg-brand-soft text-brand-ink')}><a.icon className="w-4 h-4" /></span>
                  <span className="text-sm font-bold text-ink leading-tight">{a.name}</span>
                </span>
                <span className="text-[12px] text-body leading-snug line-clamp-2">{a.summary}</span>
                <span className="mt-auto"><Badge tone={s.tone}>{s.label}</Badge></span>
              </button>
            );
          })}
        </div>
        <article id="coverage-detail" aria-live="polite" className="rounded-2xl border border-brand/30 bg-surface p-6">
          <div key={area.id} className="wt-page-enter">
            <div className="flex items-start gap-4 mb-5 pb-5 border-b border-line">
              <span className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center shrink-0"><area.icon className="w-5 h-5" /></span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2"><h3 className="text-lg font-bold text-ink">{area.name}</h3><Badge tone={st.tone}>{st.label}</Badge></div>
                <p className="text-[13px] text-body mt-1">{area.summary}</p>
              </div>
            </div>
            <AreaDetail a={area} wide />
          </div>
        </article>
      </div>

      <div className="lg:hidden space-y-3">
        {TESTING_AREAS.map((a, i) => <AreaCard key={a.id} a={a} defaultOpen={i === 0} />)}
      </div>
    </section>
  );
}

/**
 * Connection view: pick a technology and see which modules and tools it powers.
 * Built only from the `modules` / `tools` fields in content/technologies.ts.
 */
export function TechConnections() {
  const items = TECHNOLOGIES.filter((t) => t.modules.length || (t.tools ?? []).length);
  const [sel, setSel] = useState(items[0]?.name ?? '');
  const t = items.find((x) => x.name === sel) ?? items[0];
  if (!t) return null;
  const mods = new Set(t.modules);
  const tools = new Set(t.tools ?? []);
  return (
    <div data-reveal="up" className="rounded-3xl border border-line bg-surface p-5 sm:p-6" aria-labelledby="tech-conn-heading">
      <h3 id="tech-conn-heading" className="text-sm font-bold text-ink">How the Technologies Connect</h3>
      <p className="text-[13px] text-body mt-1">Choose a technology to see the modules and tools that use it.</p>
      <div className="mt-5 grid lg:grid-cols-[minmax(0,15rem)_auto_minmax(0,1fr)] gap-5 items-start">
        <div role="listbox" aria-label="Technology" data-drag-scroll className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0 lg:max-h-[420px] lg:overflow-y-auto no-scrollbar">
          {items.map((x) => (
            <button key={x.name} type="button" role="option" aria-selected={x.name === t.name} onClick={() => setSel(x.name)} data-tech-option={x.name}
              className={cn('wt-focus shrink-0 text-left px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition', x.name === t.name ? 'border-brand bg-brand-soft text-brand-ink' : 'border-line bg-subtle text-body hover:text-ink')}>
              <x.icon className="w-4 h-4 shrink-0" /><span className="truncate">{x.name}</span>
            </button>
          ))}
        </div>
        <div aria-hidden className="hidden lg:flex flex-col items-center self-stretch py-4">
          <span key={t.name} className="wt-flow w-px flex-1 bg-gradient-to-b from-brand via-brand/40 to-transparent" />
        </div>
        <div key={t.name} className="wt-page-enter space-y-4" aria-live="polite">
          <div className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center"><t.icon className="w-5 h-5" /></span>
            <div><div className="text-sm font-bold text-ink">{t.name}</div><div className="text-[12px] text-body">{t.usedFor}</div></div></div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-muted mb-2">Modules ({mods.size} of {MODULES.length})</div>
            <div className="flex flex-wrap gap-1.5">
              {MODULES.map((m) => (
                <Link key={m.slug} to={`/modules/${m.slug}`} data-linked={mods.has(m.slug) || undefined}
                  className={cn('px-2 py-1 rounded-lg border text-[11px] transition-all duration-300', mods.has(m.slug) ? 'border-brand bg-brand-soft text-brand-ink font-semibold' : 'border-line text-muted opacity-50 hover:opacity-100')}>{m.name}</Link>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-muted mb-2">Tools ({tools.size} of {TOOLS.length})</div>
            <div className="flex flex-wrap gap-1.5">
              {TOOLS.map((x) => (
                <Link key={x.slug} to={`/tools/${x.slug}`} data-linked={tools.has(x.slug) || undefined}
                  className={cn('px-2 py-1 rounded-lg border text-[11px] transition-all duration-300', tools.has(x.slug) ? 'border-brand bg-brand-soft text-brand-ink font-semibold' : 'border-line text-muted opacity-50 hover:opacity-100')}>{x.name}</Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
