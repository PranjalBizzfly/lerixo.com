import { useMemo, useState, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowUp, Check, ChevronLeft, ChevronRight, Copy, Search } from 'lucide-react';
import { SEVERITY_META, type Severity } from '../../content/catalog';
import { cn, fillPath } from '../../lib/cn';
import { Badge, Input, Select, type Tone } from './core';
import { EmptyState } from './feedback';

export const SeverityPill = ({ severity, count }: { severity: string; count?: number }) => {
  const meta = SEVERITY_META[severity as Severity] ?? SEVERITY_META.notice;
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap', meta.bg, meta.color, meta.border)}>
      <span className={cn('w-1.5 h-1.5 rounded-full', meta.dot)} />
      {meta.label}
      {typeof count === 'number' && <span className="font-mono font-semibold ml-0.5">{count}</span>}
    </span>
  );
};

const statusTone = (s: string): Tone => {
  const v = s.toLowerCase();
  if (/(active|up|resolved|completed|ready|paid|valid|connected|delivered|yes|enabled|key saved)/.test(v)) return 'good';
  if (/(progress|degraded|paused|invited|pending|running|queued)/.test(v)) return 'warn';
  if (/(fail|down|open|error|expired|revoked|overdue)/.test(v)) return 'bad';
  if (/(ignored|archived|not connected|no)/.test(v)) return 'neutral';
  return 'info';
};
export const StatusBadge = ({ status }: { status: string }) => <Badge tone={statusTone(status)}>{status}</Badge>;

export const HealthRing = ({ score, size = 48 }: { score: number | null | undefined; size?: number }) => {
  const s = typeof score === 'number' ? score : 0;
  const radius = (size - 6) / 2;
  const c = 2 * Math.PI * radius;
  const stroke = s >= 85 ? '#10B981' : s >= 70 ? '#D97706' : '#E11D48';
  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }} role="img" aria-label={typeof score === 'number' ? `Health score ${score} of 100` : 'No score'}>
      <svg className="-rotate-90" width={size} height={size} aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={radius} className="stroke-line" strokeWidth="4" fill="transparent" />
        {typeof score === 'number' && <circle cx={size / 2} cy={size / 2} r={radius} stroke={stroke} strokeWidth="4" strokeDasharray={c} strokeDashoffset={c - (s / 100) * c} strokeLinecap="round" fill="transparent" />}
      </svg>
      <span className="absolute text-xs font-mono font-bold text-ink">{typeof score === 'number' ? score : '—'}</span>
    </div>
  );
};

export const Stat = ({ label, value, hint, tone }: { label: ReactNode; value: ReactNode; hint?: ReactNode; tone?: 'good' | 'bad' }) => (
  <div className="p-4 rounded-2xl bg-surface border border-line">
    <div className="text-xs text-muted">{label}</div>
    <div className="text-2xl font-mono font-bold text-ink mt-1 truncate">{value}</div>
    {hint && <div className={cn('text-[11px] font-mono mt-1', tone === 'bad' ? 'text-rose-600 dark:text-rose-300' : tone === 'good' ? 'text-emerald-700 dark:text-emerald-300' : 'text-brand-ink')}>{hint}</div>}
  </div>
);

export const KeyValue = ({ items }: { items: { label: ReactNode; value: ReactNode }[] }) => (
  <dl className="divide-y divide-line">
    {items.map((it, i) => (
      <div key={i} className="grid grid-cols-[minmax(120px,1fr)_2fr] gap-4 px-5 py-3 text-sm">
        <dt className="text-muted">{it.label}</dt>
        <dd className="text-ink min-w-0 break-words">{it.value ?? '—'}</dd>
      </div>
    ))}
  </dl>
);

export const CodeBlock = ({ code, lang }: { code: string; lang?: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* clipboard blocked */ }
  };
  return (
    <div className="relative group rounded-xl bg-footer border border-white/10 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/10 text-[10px] font-mono uppercase tracking-wider text-slate-400">
        <span>{lang ?? 'code'}</span>
        <button type="button" onClick={copy} aria-label="Copy code" className="flex items-center gap-1 text-slate-400 hover:text-white">
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}{copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed"><code>{code}</code></pre>
    </div>
  );
};

/** Horizontal bar chart (accessible: rendered as a list with values). */
export const BarList = ({ data, max }: { data: { label: string; value: number }[]; max?: number }) => {
  const top = max ?? Math.max(1, ...data.map((d) => d.value));
  return (
    <ul className="space-y-2.5">
      {data.map((d) => (
        <li key={d.label} className="grid grid-cols-[minmax(90px,140px)_1fr_auto] items-center gap-3 text-xs">
          <span className="text-body truncate" title={d.label}>{d.label}</span>
          <span className="h-2 rounded-full bg-line overflow-hidden"><span className="block h-full rounded-full bg-brand" style={{ width: `${(d.value / top) * 100}%` }} /></span>
          <span className="font-mono text-ink w-8 text-right">{d.value}</span>
        </li>
      ))}
    </ul>
  );
};

/** Simple responsive area/line chart. */
export const LineChart = ({ data, height = 160, label }: { data: { label: string; value: number }[]; height?: number; label: string }) => {
  if (!data.length) return null;
  const w = 600, h = height, pad = 8;
  const vals = data.map((d) => d.value);
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = max - min || 1;
  const pts = data.map((d, i) => [pad + (i / Math.max(1, data.length - 1)) * (w - pad * 2), h - pad - ((d.value - min) / span) * (h - pad * 2)]);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  return (
    <figure>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label={`${label}: from ${vals[0]} to ${vals[vals.length - 1]}`}>
        <defs><linearGradient id="wt-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--wt-brand)" stopOpacity="0.28" /><stop offset="100%" stopColor="var(--wt-brand)" stopOpacity="0" /></linearGradient></defs>
        <path d={`${line} L${pts[pts.length - 1][0]},${h} L${pts[0][0]},${h} Z`} fill="url(#wt-area)" />
        <path d={line} fill="none" stroke="var(--wt-brand)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3" fill="var(--wt-surface)" stroke="var(--wt-brand)" strokeWidth="2"><title>{`${data[i].label}: ${data[i].value}`}</title></circle>)}
      </svg>
      <figcaption className="flex justify-between text-[10px] font-mono text-muted mt-1"><span>{data[0].label}</span><span>{data[data.length - 1].label}</span></figcaption>
    </figure>
  );
};

// ------------------------------------------------------------------ DataTable
export type ColumnKind = 'text' | 'strong' | 'mono' | 'severity' | 'status' | 'score' | 'url' | 'number' | 'module';
export type Column = { key: string; label: string; kind?: ColumnKind; hideOnMobile?: boolean; sortable?: boolean };
export type Filter = { key: string; label: string; options: string[] };

const asRows = (data: unknown): Record<string, unknown>[] => {
  if (Array.isArray(data)) return data as Record<string, unknown>[];
  if (data && typeof data === 'object') {
    for (const k of ['items', 'data', 'results', 'rows']) {
      const v = (data as Record<string, unknown>)[k];
      if (Array.isArray(v)) return v as Record<string, unknown>[];
    }
  }
  return [];
};
export { asRows };

export const renderCell = (kind: ColumnKind | undefined, v: unknown): ReactNode => {
  if (v === null || v === undefined || v === '') return <span className="text-muted">—</span>;
  switch (kind) {
    case 'severity': return <SeverityPill severity={String(v)} />;
    case 'status': return <StatusBadge status={String(v)} />;
    case 'score': return <HealthRing score={Number(v)} size={36} />;
    case 'mono': return <span className="font-mono text-xs">{String(v)}</span>;
    case 'url': return <span className="font-mono text-xs text-brand-ink break-all">{String(v)}</span>;
    case 'number': return <span className="font-mono">{String(v)}</span>;
    case 'strong': return <span className="font-semibold text-ink">{String(v)}</span>;
    case 'module': return <Badge tone="brand">{String(v)}</Badge>;
    case 'text': default: return String(v);
  }
};

export function DataTable({ rows, columns, rowTo, filters = [], pageSize = 10, searchable = true, caption }: {
  rows: Record<string, unknown>[];
  columns: Column[];
  rowTo?: string;
  filters?: Filter[];
  pageSize?: number;
  searchable?: boolean;
  caption: string;
}) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 } | null>(null);
  const [page, setPage] = useState(0);
  const [active, setActive] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    let out = rows.filter((r) =>
      (!term || columns.some((c) => String(r[c.key] ?? '').toLowerCase().includes(term))) &&
      Object.entries(active).every(([k, v]) => !v || String(r[k] ?? '').toLowerCase() === v.toLowerCase()));
    if (sort) {
      out = [...out].sort((a, b) => {
        const x = a[sort.key], y = b[sort.key];
        const n = typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''), undefined, { numeric: true });
        return n * sort.dir;
      });
    }
    return out;
  }, [rows, columns, q, sort, active]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages - 1);
  const slice = filtered.slice(current * pageSize, current * pageSize + pageSize);
  const go = (r: Record<string, unknown>) => rowTo && navigate(fillPath(rowTo, r));

  return (
    <div>
      {(searchable || filters.length > 0) && (
        <div className="flex flex-wrap items-center gap-2 px-5 py-3 border-b border-line">
          {searchable && (
            <div className="flex-1 min-w-[180px] max-w-xs">
              <Input leading={<Search className="w-4 h-4" />} value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder="Search…" aria-label={`Search ${caption}`} className="h-9" />
            </div>
          )}
          {filters.map((f) => (
            <div key={f.key} className="w-40">
              <Select aria-label={f.label} value={active[f.key] ?? ''} onChange={(e) => { setActive((a) => ({ ...a, [f.key]: e.target.value })); setPage(0); }} className="h-9 text-xs">
                <option value="">All {f.label.toLowerCase()}</option>
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </Select>
            </div>
          ))}
          <span className="ml-auto text-xs font-mono text-muted">{filtered.length} result{filtered.length === 1 ? '' : 's'}</span>
        </div>
      )}

      {slice.length === 0 ? (
        <EmptyState title="No matching results" description="Try a different search or clear the filters." />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">{caption}</caption>
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-muted border-b border-line">
                  {columns.map((c) => (
                    <th key={c.key} scope="col" className="px-5 py-2.5 font-semibold" aria-sort={sort?.key === c.key ? (sort.dir === 1 ? 'ascending' : 'descending') : undefined}>
                      {c.sortable === false ? c.label : (
                        <button type="button" className="inline-flex items-center gap-1 hover:text-ink" onClick={() => setSort((s) => (s?.key === c.key ? (s.dir === 1 ? { key: c.key, dir: -1 } : null) : { key: c.key, dir: 1 }))}>
                          {c.label}{sort?.key === c.key && (sort.dir === 1 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
                        </button>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {slice.map((r, i) => (
                  <tr key={String(r.id ?? i)} onClick={() => go(r)} className={cn('text-body', rowTo && 'cursor-pointer hover:bg-subtle transition-colors')}>
                    {columns.map((c, ci) => (
                      <td key={c.key} className="px-5 py-3 align-middle">
                        {ci === 0 && rowTo ? <Link to={fillPath(rowTo, r)} onClick={(e) => e.stopPropagation()} className="hover:text-brand-ink">{renderCell(c.kind, r[c.key])}</Link> : renderCell(c.kind, r[c.key])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Mobile cards */}
          <ul className="md:hidden divide-y divide-line">
            {slice.map((r, i) => {
              const body = (
                <div className="space-y-1.5">
                  <div className="text-sm">{renderCell(columns[0].kind ?? 'strong', r[columns[0].key])}</div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-muted items-center">
                    {columns.slice(1).filter((c) => !c.hideOnMobile).map((c) => (
                      <span key={c.key} className="inline-flex items-center gap-1"><span className="sr-only">{c.label}:</span>{renderCell(c.kind, r[c.key])}</span>
                    ))}
                  </div>
                </div>
              );
              return <li key={String(r.id ?? i)} className="px-5 py-3">{rowTo ? <Link to={fillPath(rowTo, r)} className="block">{body}</Link> : body}</li>;
            })}
          </ul>
        </>
      )}

      {pages > 1 && (
        <nav aria-label="Pagination" className="flex items-center justify-between px-5 py-3 border-t border-line text-xs">
          <span className="text-muted font-mono">Page {current + 1} of {pages}</span>
          <div className="flex gap-1.5">
            <button type="button" disabled={current === 0} onClick={() => setPage(current - 1)} aria-label="Previous page" className="w-8 h-8 rounded-full border border-line flex items-center justify-center disabled:opacity-40 hover:bg-subtle"><ChevronLeft className="w-4 h-4" /></button>
            <button type="button" disabled={current >= pages - 1} onClick={() => setPage(current + 1)} aria-label="Next page" className="w-8 h-8 rounded-full border border-line flex items-center justify-center disabled:opacity-40 hover:bg-subtle"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </nav>
      )}
    </div>
  );
}

/** Route-driven tabs (each tab is its own page / URL). */
export const LinkTabs = ({ tabs, label }: { tabs: { to: string; label: string; end?: boolean }[]; label: string }) => (
  <nav aria-label={label} data-drag-scroll className="-mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto no-scrollbar border-b border-line">
    <ul className="flex gap-1 min-w-max">
      {tabs.map((t) => (
        <li key={t.to}>
          <NavLink to={t.to} end={t.end ?? true}
            className={({ isActive }) => cn('block px-3 py-2.5 text-[13px] font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap', isActive ? 'border-brand text-brand-ink' : 'border-transparent text-muted hover:text-ink')}>
            {t.label}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);

/** In-page tabs (state only). */
export function Tabs({ tabs, value, onChange, label }: { tabs: { id: string; label: string }[]; value: string; onChange: (id: string) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} data-drag-scroll className="inline-flex p-1 rounded-full bg-subtle border border-line gap-1 max-w-full overflow-x-auto no-scrollbar">
      {tabs.map((t) => (
        <button key={t.id} type="button" role="tab" aria-selected={value === t.id} onClick={() => onChange(t.id)}
          className={cn('px-3.5 h-8 rounded-full text-xs font-semibold whitespace-nowrap transition', value === t.id ? 'bg-surface text-brand-ink shadow-sm' : 'text-muted hover:text-ink')}>
          {t.label}
        </button>
      ))}
    </div>
  );
}
