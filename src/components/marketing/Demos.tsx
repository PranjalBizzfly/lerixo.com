// Interactive product demonstrations for the public product pages.
// Everything here runs in the browser on fixed illustrative data and is labelled "Demonstration".
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Check, ChevronDown, Clock, FileJson, FileSpreadsheet, FileText, Inbox, Lock, Search, Server } from 'lucide-react';
import { MODULES, SEVERITIES, SEVERITY_META, type Severity } from '../../content/catalog';
import { MODULE_DETAILS } from '../../content/moduleDetails';
import { SeverityPill } from '../ui/data';
import { Badge } from '../ui/core';
import { cn } from '../../lib/cn';

const DemoFrame = ({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) => (
  <div data-reveal="up" data-kb-skip className="rounded-3xl border border-line bg-surface overflow-hidden">
    <div className="px-5 py-3 border-b border-line bg-subtle flex flex-wrap items-center justify-between gap-2">
      <div className="text-sm font-bold text-ink">{title}</div>
      <div className="flex items-center gap-2 text-[11px] text-muted"><span>{hint}</span><Badge>Demonstration</Badge></div>
    </div>
    <div className="p-5 sm:p-6">{children}</div>
  </div>
);

const FINDINGS: { title: string; sev: Severity; module: string; page: string }[] = [
  { title: 'DMARC policy missing', sev: 'critical', module: 'DNS & email-auth', page: 'example.com' },
  { title: 'Checkout button links to a 404', sev: 'critical', module: 'Functional & UX', page: '/cart' },
  { title: 'Render-blocking script in <head>', sev: 'major', module: 'Performance', page: '/' },
  { title: 'Strict-Transport-Security header missing', sev: 'major', module: 'Security', page: '/' },
  { title: '3 images without alt text', sev: 'warning', module: 'Accessibility', page: '/about' },
  { title: 'Duplicate page title', sev: 'warning', module: 'Content', page: '/blog' },
  { title: 'Meta description over 160 characters', sev: 'notice', module: 'SEO', page: '/pricing' },
  { title: 'Footer copyright year is out of date', sev: 'suggestion', module: 'Custom search', page: '/' },
];

/** Findings triage: filter by severity and search, as in the workspace. */
export function SeverityDemo() {
  const [sev, setSev] = useState<Severity | 'all'>('all');
  const [q, setQ] = useState('');
  const list = FINDINGS.filter((f) => (sev === 'all' || f.sev === sev) && `${f.title} ${f.module} ${f.page}`.toLowerCase().includes(q.toLowerCase()));
  const counts = Object.fromEntries(SEVERITIES.map((s) => [s, FINDINGS.filter((f) => f.sev === s).length]));
  return (
    <DemoFrame title="Triage Findings by Severity" hint="Click a severity or search">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <div role="group" aria-label="Severity filter" className="flex flex-wrap gap-1.5">
          {(['all', ...SEVERITIES] as const).map((s) => (
            <button key={s} type="button" aria-pressed={sev === s} onClick={() => setSev(s)}
              className={cn('wt-btn h-8 px-3 rounded-full text-xs font-semibold border inline-flex items-center gap-1.5', sev === s ? 'bg-brand text-white border-brand' : 'bg-subtle text-body border-line hover:text-ink')}>
              {s !== 'all' && <i className={cn('w-2 h-2 rounded-full', SEVERITY_META[s].dot)} />}
              {s === 'all' ? 'All' : SEVERITY_META[s].label}<span className="font-mono opacity-70">{s === 'all' ? FINDINGS.length : counts[s]}</span>
            </button>
          ))}
        </div>
        <label className="relative sm:ml-auto">
          <span className="sr-only">Search findings</span>
          <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="h-8 w-full sm:w-48 pl-8 pr-3 rounded-full bg-subtle border border-line text-xs text-ink focus:outline-none focus:border-brand" />
        </label>
      </div>
      <ul className="mt-4 divide-y divide-line rounded-2xl border border-line" aria-live="polite">
        {list.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted">No findings match this filter.</li>}
        {list.map((f) => (
          <li key={f.title} className="px-4 py-3 flex flex-wrap items-center gap-3 hover:bg-subtle/60 transition-colors">
            <SeverityPill severity={f.sev} />
            <span className="flex-1 min-w-[12rem] text-sm font-semibold text-ink">{f.title}</span>
            <span className="text-xs text-muted">{f.module}</span>
            <span className="text-xs font-mono text-muted">{f.page}</span>
          </li>
        ))}
      </ul>
    </DemoFrame>
  );
}

/** Export previewer: the same audit as PDF, JSON or CSV. */
export function ExportDemo() {
  const [fmt, setFmt] = useState<'pdf' | 'json' | 'csv'>('pdf');
  const tabs = [{ id: 'pdf', label: 'PDF', icon: FileText }, { id: 'json', label: 'JSON', icon: FileJson }, { id: 'csv', label: 'CSV', icon: FileSpreadsheet }] as const;
  const top = FINDINGS.slice(0, 4);
  return (
    <DemoFrame title="One Audit, Three Export Formats" hint="Switch format to preview">
      <div role="tablist" aria-label="Export format" className="inline-flex p-1 rounded-full bg-subtle border border-line gap-1">
        {tabs.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={fmt === t.id} onClick={() => setFmt(t.id)}
            className={cn('h-8 px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition', fmt === t.id ? 'bg-surface text-brand-ink shadow-sm' : 'text-muted hover:text-ink')}>
            <t.icon className="w-3.5 h-3.5" />{t.label}
          </button>
        ))}
      </div>
      <div key={fmt} className="wt-page-enter mt-4" role="tabpanel">
        {fmt === 'pdf' && (
          <div className="mx-auto max-w-md rounded-xl bg-white text-slate-800 shadow-2xl p-6 space-y-3">
            <div className="flex items-center justify-between"><b className="text-sm">Website audit · example.com</b><span className="text-[10px] text-slate-500">Page 1 of 4</span></div>
            <div className="h-px bg-slate-200" />
            {top.map((f) => <div key={f.title} className="flex items-center gap-2 text-xs"><i className={cn('w-2 h-2 rounded-full', SEVERITY_META[f.sev].dot)} /><span className="flex-1">{f.title}</span><span className="text-slate-500">{f.module}</span></div>)}
          </div>
        )}
        {fmt === 'json' && (
          <pre className="rounded-xl bg-footer text-emerald-300 text-[11px] leading-relaxed p-4 overflow-x-auto font-mono">{JSON.stringify({ site: 'example.com', findings: top.map((f) => ({ title: f.title, severity: f.sev, module: f.module, page: f.page })) }, null, 2)}</pre>
        )}
        {fmt === 'csv' && (
          <pre className="rounded-xl bg-footer text-slate-200 text-[11px] leading-relaxed p-4 overflow-x-auto font-mono">{['severity,module,page,title', ...top.map((f) => `${f.sev},${f.module},${f.page},"${f.title}"`)].join('\n')}</pre>
        )}
      </div>
    </DemoFrame>
  );
}

/** Monitoring: 30 days of uptime with hover detail, certificate expiry and DNS record status. */
export function MonitorDemo() {
  const days = useMemo(() => Array.from({ length: 30 }, (_, i) => (i === 11 ? 'down' : i === 22 ? 'slow' : 'up')), []);
  const [hover, setHover] = useState<number | null>(null);
  const label = (s: string) => (s === 'down' ? 'Outage detected' : s === 'slow' ? 'Slow responses' : 'Operational');
  return (
    <DemoFrame title="Domain Monitoring at a Glance" hint="Hover or focus a day">
      <div className="flex items-end gap-[3px] h-14" role="list" aria-label="Last 30 days">
        {days.map((s, i) => (
          <button key={i} type="button" role="listitem" onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onMouseLeave={() => setHover(null)} onBlur={() => setHover(null)}
            aria-label={`Day ${i + 1}: ${label(s)}`}
            className={cn('flex-1 rounded-sm transition-all duration-200 hover:scale-y-110 origin-bottom wt-focus', s === 'down' ? 'bg-rose-500 h-full' : s === 'slow' ? 'bg-amber-500 h-4/5' : 'bg-brand h-3/5', hover === i && 'brightness-125')} />
        ))}
      </div>
      <div className="mt-2 h-5 text-xs text-body" aria-live="polite">{hover === null ? '30-day history. Hover over a bar for details.' : `Day ${hover + 1} · ${label(days[hover])}`}</div>
      <div className="mt-4 grid sm:grid-cols-3 gap-3">
        {[{ i: Clock, t: 'Uptime', v: 'Up on 29 of 30 days', tone: 'good' }, { i: Lock, t: 'SSL certificate', v: 'Expires in 41 days', tone: 'warn' }, { i: Server, t: 'DNS records', v: 'No changes', tone: 'good' }].map((c) => (
          <div key={c.t} className="wt-card rounded-2xl border border-line bg-subtle p-4"><c.i className="wt-card-icon w-8 h-8 p-1.5 rounded-lg bg-brand-soft text-brand-ink" /><div className="mt-2 text-xs text-muted">{c.t}</div><div className="text-sm font-bold text-ink">{c.v}</div></div>
        ))}
      </div>
    </DemoFrame>
  );
}

/** Alert threshold: findings at or above the chosen severity alert now, the rest go to the digest. */
export function AlertDemo() {
  const [min, setMin] = useState<Severity>('major');
  const rank = (s: Severity) => SEVERITIES.indexOf(s);
  const now = FINDINGS.filter((f) => rank(f.sev) <= rank(min));
  const digest = FINDINGS.filter((f) => rank(f.sev) > rank(min));
  return (
    <DemoFrame title="Choose When an Alert Fires" hint="Move the threshold">
      <label className="block">
        <span className="text-sm font-semibold text-ink">Send an immediate alert for <b className="text-brand-ink">{SEVERITY_META[min].label}</b> and above</span>
        <input type="range" min={0} max={SEVERITIES.length - 1} step={1} value={rank(min)} onChange={(e) => setMin(SEVERITIES[Number(e.target.value)])}
          className="mt-3 w-full accent-[var(--wt-brand)]" aria-valuetext={SEVERITY_META[min].label} />
        <div className="flex justify-between text-[10px] font-mono text-muted mt-1">{SEVERITIES.map((s) => <span key={s}>{SEVERITY_META[s].label}</span>)}</div>
      </label>
      <div className="mt-5 grid md:grid-cols-2 gap-4">
        {[{ title: 'Alert Now', icon: Bell, items: now }, { title: 'Daily Digest', icon: Inbox, items: digest }].map((col) => (
          <div key={col.title} className="rounded-2xl border border-line bg-subtle p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-ink"><col.icon className="w-4 h-4 text-brand-ink" />{col.title}<span className="ml-auto font-mono text-xs text-muted">{col.items.length}</span></div>
            <ul className="mt-3 space-y-1.5">
              {col.items.length === 0 && <li className="text-xs text-muted">Nothing here.</li>}
              {col.items.map((f) => <li key={f.title} className="wt-page-enter flex items-center gap-2 text-xs text-body"><i className={cn('w-2 h-2 rounded-full shrink-0', SEVERITY_META[f.sev].dot)} />{f.title}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </DemoFrame>
  );
}

// ------------------------------------------------------------------ solutions
/** Modules most relevant to each solution page (all real modules from the catalog). */
export const SOLUTION_MODULES: Record<string, string[]> = {
  agencies: ['performance', 'seo', 'brand', 'tracking', 'hostedPlatform', 'wordpress'],
  ecommerce: ['performance', 'functional', 'tracking', 'seo', 'hostedPlatform', 'security'],
  saas: ['performance', 'security', 'nextjs', 'browser', 'functional', 'dns'],
  publishers: ['grammar', 'content', 'seo', 'performance', 'accessibility'],
  'marketing-teams': ['tracking', 'seo', 'brand', 'content', 'functional'],
  developers: ['technical', 'security', 'browser', 'nextjs', 'performance', 'pagespeed'],
  'qa-teams': ['functional', 'accessibility', 'visual', 'browser', 'grammar'],
  'seo-teams': ['seo', 'content', 'pagespeed', 'technical', 'performance'],
  wordpress: ['wordpress', 'security', 'performance', 'seo'],
  nextjs: ['nextjs', 'performance', 'browser', 'technical'],
  shopify: ['hostedPlatform', 'seo', 'tracking', 'performance'],
  webflow: ['hostedPlatform', 'seo', 'brand', 'performance'],
};

export function SolutionModules({ slug }: { slug: string }) {
  const slugs = SOLUTION_MODULES[slug] ?? [];
  const [open, setOpen] = useState<string | null>(slugs[0] ?? null);
  if (!slugs.length) return null;
  return (
    <div className="space-y-3" data-reveal-stagger="up">
      {slugs.map((s) => {
        const m = MODULES.find((x) => x.slug === s);
        const d = MODULE_DETAILS[s];
        if (!m || !d) return null;
        const isOpen = open === s;
        return (
          <div key={s} className={cn('rounded-2xl border bg-surface transition-colors', isOpen ? 'border-brand/50' : 'border-line hover:border-line-strong')}>
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : s)} className="wt-focus w-full px-5 py-4 flex items-center gap-4 text-left">
              <span className="w-10 h-10 rounded-xl bg-brand-soft text-brand-ink flex items-center justify-center shrink-0"><m.icon className="w-5 h-5" /></span>
              <span className="flex-1 min-w-0"><span className="block text-sm font-bold text-ink">{m.name}</span><span className="block text-xs text-muted truncate">{m.desc}</span></span>
              {!m.defaultEnabled && <Badge>Optional</Badge>}
              <ChevronDown className={cn('w-4 h-4 text-muted transition-transform shrink-0', isOpen && 'rotate-180')} />
            </button>
            <div className="wt-collapse" data-open={isOpen}><div>
              <div className="px-5 pb-5 grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-[13px] text-body leading-relaxed">{d.whatItDoes}</p>
                  <ul className="mt-3 space-y-1.5">{d.benefits.map((b) => <li key={b} className="flex gap-2 text-[13px] text-body"><Check className="w-4 h-4 text-brand-ink mt-0.5 shrink-0" />{b}</li>)}</ul>
                  <Link to={`/modules/${m.slug}`} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-ink hover:underline">How the {m.name} module works <ArrowRight className="w-3.5 h-3.5" /></Link>
                </div>
                <div data-kb-skip className="rounded-xl border border-line bg-subtle p-4 space-y-2">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted">Example finding · illustration</div>
                  <div className="flex flex-wrap items-center gap-2"><SeverityPill severity={d.output.example.severity} /><span className="text-sm font-semibold text-ink">{d.output.example.title}</span></div>
                  <div className="text-xs text-body"><b className="text-ink">Fix: </b>{d.output.example.fix}</div>
                </div>
              </div>
            </div></div>
          </div>
        );
      })}
    </div>
  );
}
