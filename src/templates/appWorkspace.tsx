import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, Bell, BookOpen, Check, CheckCircle2, Circle, CreditCard, FileText, KeyRound, LifeBuoy, Lock, Palette, Search, Settings, Sparkles, User, Users, Webhook, Building2, Plug, History, Download, Monitor } from 'lucide-react';
import type { PageDef } from '../routes/types';
import { MODULES, PLANS, SEVERITIES, TOOLS, moduleBySlug, toolBySlug, type ModuleCategory } from '../content/catalog';
import { useApiMutation, useApiQuery } from '../lib/api/hooks';
import { isApiConfigured, API_BASE_URL } from '../lib/api/config';
import { ALL_ENDPOINTS } from '../lib/api/endpoints';
import { useSampleMode } from '../lib/sample';
import { Badge, Button, ButtonLink, Card, CardHeader, Input, Switch, Textarea, Field, Select } from '../components/ui/core';
import { Callout, EmptyState, LoadingBlock, MutationResult, QueryView } from '../components/ui/feedback';
import { DataTable, HealthRing, LineChart, SeverityPill, Stat, StatusBadge, asRows } from '../components/ui/data';
import { SampleBadge } from '../components/ui/page';
import { ThemeToggle } from '../components/brand';
import { ToolRunner } from '../components/ToolRunner';
import { cn } from '../lib/cn';
import { balancedGrid } from '../lib/grid';

type Row = Record<string, unknown>;

// ------------------------------------------------------------------ Dashboard
type Summary = { kpis: { label: string; value: string; hint?: string; tone?: 'good' | 'bad' }[]; trend: { label: string; value: number }[]; severity: Record<string, number> };
type Project = { id: string; name: string; url: string; score: number; lastRun: string; critical: number; major: number; warning: number };

export function Dashboard() {
  const summary = useApiQuery<Summary>('workspace.summary');
  const projects = useApiQuery<Project[]>('projects.list');
  const activity = useApiQuery<Row[]>('activity.list');
  return (
    <div className="space-y-6">
      <QueryView query={summary} loading={<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{[0, 1, 2, 3].map((i) => <Card key={i}><LoadingBlock rows={2} /></Card>)}</div>}
        isEmpty={(d) => !d?.kpis}>
        {(d, isSample) => (
          <div className="space-y-6">
            {isSample && <SampleBadge />}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{d.kpis.map((k) => <Stat key={k.label} {...k} />)}</div>
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2 p-5"><div className="text-sm font-bold text-ink mb-3">Average Health Score</div><LineChart data={d.trend} label="Average health score" /></Card>
              <Card className="p-5">
                <div className="text-sm font-bold text-ink mb-4">Open Issues by Severity</div>
                <ul className="space-y-3">
                  {SEVERITIES.map((s) => (
                    <li key={s}><Link to={`/app/issues/severity/${s}`} className="flex items-center justify-between hover:opacity-80"><SeverityPill severity={s} /><span className="font-mono text-sm text-ink">{d.severity?.[s] ?? 0}</span></Link></li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        )}
      </QueryView>
      <div className="grid lg:grid-cols-3 gap-6 items-start">
        <Card className="lg:col-span-2">
          <CardHeader title={<span className="flex items-center gap-2">Projects{projects.isSample && <SampleBadge />}</span>} actions={<ButtonLink to="/app/projects" variant="ghost" size="sm">View all <ArrowRight className="w-3.5 h-3.5" /></ButtonLink>} />
          <QueryView query={projects} empty={<EmptyState title="No projects yet" description="Add a website to run your first audit." action={<ButtonLink to="/app/projects/new">New project</ButtonLink>} />}>
            {(list) => (
              <ul className="divide-y divide-line">
                {list.slice(0, 6).map((p) => (
                  <li key={p.id}>
                    <Link to={`/app/projects/${p.id}`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-subtle transition">
                      <HealthRing score={p.score} size={42} />
                      <div className="min-w-0 flex-1"><div className="text-sm font-bold text-ink truncate">{p.name}</div><div className="text-xs font-mono text-muted truncate">{p.url} · {p.lastRun}</div></div>
                      <div className="hidden sm:flex gap-1.5">{p.critical > 0 && <SeverityPill severity="critical" count={p.critical} />}<SeverityPill severity="major" count={p.major} /></div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </QueryView>
        </Card>
        <Card>
          <CardHeader title="Recent activity" actions={<ButtonLink to="/app/activity" variant="ghost" size="sm">All</ButtonLink>} />
          <QueryView query={activity} compact>
            {(list) => (
              <ol className="px-5 pb-5 space-y-3">
                {list.slice(0, 6).map((a, i) => (
                  <li key={String(a.id ?? i)} className="flex gap-3 text-sm"><span className="w-2 h-2 rounded-full bg-brand mt-1.5 shrink-0" /><div><div className="text-ink">{String(a.what)}</div><div className="text-xs text-muted">{String(a.who)} · {String(a.when)}</div></div></li>
                ))}
              </ol>
            )}
          </QueryView>
        </Card>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ Notifications
export function Notifications() {
  const q = useApiQuery<Row[]>('notifications.list');
  const mark = useApiMutation('notifications.markRead');
  return (
    <Card>
      <CardHeader title={<span className="flex items-center gap-2">Inbox{q.isSample && <SampleBadge />}</span>} actions={<Button size="sm" variant="secondary" loading={mark.status === 'pending'} onClick={() => mark.run({ all: true })}>Mark all as read</Button>} />
      {mark.status !== 'idle' && mark.status !== 'pending' && <div className="px-5 pb-3"><MutationResult status={mark.status} error={mark.error} successText="All notifications marked as read." /></div>}
      <QueryView query={q} empty={<EmptyState icon={<Bell className="w-5 h-5" />} title="You’re all caught up" />}>
        {(list) => (
          <ul className="divide-y divide-line">
            {list.map((n, i) => (
              <li key={String(n.id ?? i)} className="flex gap-3 px-5 py-4">
                <span className={cn('w-2 h-2 rounded-full mt-2 shrink-0', n.unread ? 'bg-brand' : 'bg-line-strong')} aria-label={n.unread ? 'Unread' : 'Read'} />
                <div className="min-w-0 flex-1"><div className={cn('text-sm', n.unread ? 'font-bold text-ink' : 'text-body')}>{String(n.title)}</div><div className="text-xs text-muted mt-0.5">{String(n.body)}</div></div>
                <span className="text-xs text-muted shrink-0">{String(n.when)}</span>
              </li>
            ))}
          </ul>
        )}
      </QueryView>
    </Card>
  );
}

// ------------------------------------------------------------------ Search
export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const [term, setTerm] = useState(params.get('q') ?? '');
  const [err, setErr] = useState('');
  const q = params.get('q') ?? '';
  const results = useApiQuery<Row[]>('search.query', { q }, { enabled: q.length > 0 });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = term.trim();
    if (!cleaned) {
      setErr('Enter a keyword to search projects, issues, or pages.');
      if (q) setParams({});
      return;
    }
    setErr('');
    setParams({ q: cleaned });
  };
  return (
    <div className="space-y-5 max-w-3xl">
      <div>
        <form role="search" onSubmit={submit} noValidate className="flex gap-2">
          <Input leading={<Search className="w-4 h-4" />} value={term} onChange={(e) => { setTerm(e.target.value); if (err) setErr(''); }} placeholder="Search projects, issues and pages" aria-label="Search query" aria-invalid={Boolean(err) || undefined} aria-describedby={err ? 'search-query-err' : undefined} className="h-11" />
          <Button type="submit" size="lg">Search</Button>
        </form>
        {err && <p id="search-query-err" role="alert" className="text-xs text-rose-600 dark:text-rose-300 mt-1.5">{err}</p>}
      </div>
      {!q ? <Card><EmptyState icon={<Search className="w-5 h-5" />} title="Search your workspace" description="Tip: press ⌘K anywhere to jump to any page." /></Card> : (
        <Card>
          <QueryView query={results} empty={<EmptyState title={`No results for “${q}”`} />}>
            {(list, isSample) => (
              <div>
                {isSample && <div className="px-5 pt-4"><SampleBadge /></div>}
                <ul className="divide-y divide-line">
                  {list.map((r, i) => (
                    <li key={String(r.id ?? i)}><Link to={String(r.to ?? '#')} className="flex items-center gap-3 px-5 py-3 hover:bg-subtle"><Badge tone="brand">{String(r.type)}</Badge><div className="min-w-0"><div className="text-sm font-semibold text-ink truncate">{String(r.title)}</div><div className="text-xs text-muted truncate">{String(r.subtitle ?? '')}</div></div></Link></li>
                  ))}
                </ul>
              </div>
            )}
          </QueryView>
        </Card>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ Checklist
export function Checklist() {
  const q = useApiQuery<{ id: string; title: string; done: boolean; to?: string }[]>('onboarding.checklist');
  return (
    <Card className="max-w-2xl">
      <QueryView query={q}>
        {(items, isSample) => {
          const done = items.filter((i) => i.done).length;
          return (
            <div>
              <div className="px-5 pt-5 pb-3 flex items-center justify-between gap-3">
                <div><div className="text-sm font-bold text-ink">{done} of {items.length} complete</div>{isSample && <SampleBadge className="mt-1" />}</div>
                <div className="w-32 h-1.5 rounded-full bg-line overflow-hidden"><div className="h-full bg-brand" style={{ width: `${(done / Math.max(1, items.length)) * 100}%` }} /></div>
              </div>
              <ul className="divide-y divide-line">
                {items.map((it) => (
                  <li key={it.id} className="flex items-center gap-3 px-5 py-3.5">
                    {it.done ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Circle className="w-5 h-5 text-line-strong" />}
                    <span className={cn('flex-1 text-sm', it.done ? 'text-muted line-through' : 'text-ink font-semibold')}>{it.title}</span>
                    {!it.done && it.to && <ButtonLink to={it.to} size="sm" variant="soft">Start</ButtonLink>}
                  </li>
                ))}
              </ul>
            </div>
          );
        }}
      </QueryView>
    </Card>
  );
}

// ------------------------------------------------------------------ Help
export function Help() {
  const ticket = useApiMutation('support.ticket');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ subject?: string; message?: string }>({});
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: { subject?: string; message?: string } = {};
    if (!subject.trim()) errs.subject = 'Subject is required.';
    if (message.trim().length < 10) errs.message = 'Enter a message of at least 10 characters.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    ticket.run({ subject: subject.trim(), message: message.trim() });
  };
  const links = [
    { to: '/docs/getting-started/quickstart', label: 'Quickstart', icon: Sparkles },
    { to: '/docs/concepts/severity-levels', label: 'Severity Levels', icon: BookOpen },
    { to: '/docs/api/overview', label: 'REST API', icon: Webhook },
    { to: '/docs/troubleshooting/blocked-crawler', label: 'Crawler Is Blocked', icon: LifeBuoy },
  ];
  return (
    <div className="grid lg:grid-cols-2 gap-6 items-start">
      <Card className="p-5 space-y-3">
        <div className="text-sm font-bold text-ink">Popular Guides</div>
        {links.map((l) => <Link key={l.to} to={l.to} className="flex items-center gap-3 p-3 rounded-xl border border-line hover:border-brand/50 hover:bg-subtle"><l.icon className="w-4 h-4 text-brand-ink" /><span className="text-sm font-semibold text-ink flex-1">{l.label}</span><ArrowRight className="w-4 h-4 text-muted" /></Link>)}
        <ButtonLink to="/docs" variant="secondary" className="w-full">Browse all documentation</ButtonLink>
      </Card>
      <Card as="section">
        <CardHeader title="Contact support" description="Describe the problem and include the project or URL." />
        <form onSubmit={submit} noValidate className="px-5 pb-5 space-y-4">
          <Field label="Subject" htmlFor="help-subject" required error={errors.subject} errorId="help-subject-err"><Input id="help-subject" value={subject} onChange={(e) => { setSubject(e.target.value); if (errors.subject) setErrors((p) => ({ ...p, subject: '' })); }} aria-invalid={Boolean(errors.subject) || undefined} aria-describedby={errors.subject ? 'help-subject-err' : undefined} /></Field>
          <Field label="Message" htmlFor="help-message" required error={errors.message} errorId="help-message-err"><Textarea id="help-message" rows={5} value={message} onChange={(e) => { setMessage(e.target.value); if (errors.message) setErrors((p) => ({ ...p, message: '' })); }} aria-invalid={Boolean(errors.message) || undefined} aria-describedby={errors.message ? 'help-message-err' : undefined} /></Field>
          <MutationResult status={ticket.status} error={ticket.error} successText="Your ticket was sent. We will reply by email." />
          <Button type="submit" loading={ticket.status === 'pending'}>Send to support</Button>
        </form>
      </Card>
    </div>
  );
}

// ------------------------------------------------------------------ Settings hub
const SETTINGS_LINKS = [
  { to: '/app/settings/profile', label: 'Profile', text: 'Name, email and time zone', icon: User },
  { to: '/app/settings/security', label: 'Security', text: 'Password and two-factor', icon: Lock },
  { to: '/app/settings/sessions', label: 'Sessions', text: 'Signed-in devices', icon: Monitor },
  { to: '/app/settings/notifications', label: 'Notifications', text: 'What we email you', icon: Bell },
  { to: '/app/settings/appearance', label: 'Appearance', text: 'Theme and preview', icon: Palette },
  { to: '/app/settings/company', label: 'Company', text: 'Company profile', icon: Building2 },
  { to: '/app/settings/companies', label: 'Companies', text: 'Switch and manage companies', icon: Users },
  { to: '/app/settings/api-keys', label: 'API Keys', text: 'Scoped REST API keys', icon: KeyRound },
  { to: '/app/settings/webhooks', label: 'Webhooks', text: 'Signed regression webhooks', icon: Webhook },
  { to: '/app/settings/ai-providers', label: 'AI Providers', text: 'Bring your own AI key', icon: Sparkles },
  { to: '/app/settings/integrations', label: 'Integrations', text: 'Connected services', icon: Plug },
  { to: '/app/settings/sso', label: 'Single Sign-On', text: 'Identity provider', icon: Lock },
  { to: '/app/settings/audit-log', label: 'Audit Log', text: 'Security-relevant actions', icon: History },
  { to: '/app/settings/data-export', label: 'Data Export', text: 'Download your data', icon: Download },
  { to: '/app/billing', label: 'Billing', text: 'Plan, usage and invoices', icon: CreditCard },
];
export function SettingsHub() {
  const settingsGrid = balancedGrid(SETTINGS_LINKS.length, { max: 3 });
  return (
    <div className={settingsGrid.container}>
      {SETTINGS_LINKS.map((l, i) => (
        <Link key={l.to} to={l.to} className={`group p-5 rounded-2xl bg-surface border border-line hover:border-brand/50 transition flex gap-4 ${settingsGrid.item(i)}`}>
          <span className="w-10 h-10 rounded-xl bg-brand-soft text-brand-ink flex items-center justify-center shrink-0"><l.icon className="w-5 h-5" /></span>
          <span><span className="block text-sm font-bold text-ink">{l.label}</span><span className="block text-xs text-muted mt-0.5">{l.text}</span></span>
        </Link>
      ))}
    </div>
  );
}

// ------------------------------------------------------------------ Appearance (browser-local settings only)
export function Appearance() {
  const { enabled, setEnabled } = useSampleMode();
  const known = ALL_ENDPOINTS.filter((e) => e.path).length;
  return (
    <div className="space-y-6 max-w-3xl">
      <Card className="p-5 flex items-center justify-between gap-4">
        <div><div className="text-sm font-bold text-ink">Theme</div><p className="text-xs text-muted mt-0.5">Saved in this browser.</p></div>
        <ThemeToggle />
      </Card>
      <Card className="p-5">
        <Switch checked={enabled} onChange={setEnabled} label="Sample data preview"
          description="Show illustrative data on screens that are not connected to the backend. Always labelled; nothing you submit is saved." />
      </Card>
      <Card>
        <CardHeader title="Backend connection" description="Read-only diagnostics for developers." />
        <div className="px-5 pb-5 space-y-2 text-sm">
          <div className="flex justify-between gap-4"><span className="text-muted">API base URL</span><span className="font-mono text-xs text-ink break-all">{isApiConfigured ? API_BASE_URL : 'Not set (VITE_API_BASE_URL)'}</span></div>
          <div className="flex justify-between gap-4"><span className="text-muted">Integration points</span><span className="font-mono text-xs text-ink">{ALL_ENDPOINTS.length} registered · {known} with a known contract</span></div>
        </div>
      </Card>
    </div>
  );
}

// ------------------------------------------------------------------ Plans
export function Plans() {
  const sub = useApiQuery<{ plan?: string }>('billing.subscription');
  const change = useApiMutation<{ checkoutUrl?: string }>('billing.changePlan');
  const [chosen, setChosen] = useState<string | null>(null);
  const current = sub.status === 'success' ? sub.data.plan : undefined;
  useEffect(() => {
    if (change.status === 'success' && change.data?.checkoutUrl) window.location.assign(change.data.checkoutUrl);
  }, [change.status, change.data]);
  return (
    <div className="space-y-5">
      {sub.status === 'unavailable' && <Callout tone="pending" title="Current plan not loaded">Your current plan could not be loaded (<code className="font-mono">billing.subscription</code>).</Callout>}
      <div className="grid md:grid-cols-3 gap-5">
        {PLANS.map((p) => {
          const isCurrent = current === p.name;
          return (
            <Card key={p.name} className={cn('p-6 flex flex-col', p.highlight && 'border-2 border-brand')}>
              <div className="flex items-center justify-between"><span className="text-lg font-bold text-ink">{p.name}</span>{isCurrent ? <Badge tone="good">Current plan</Badge> : p.badge && <Badge tone="brand">{p.badge}</Badge>}</div>
              <div className="mt-3 flex items-baseline gap-1"><span className="text-3xl font-extrabold text-ink">{p.price}</span><span className="text-xs font-mono text-muted">{p.period}</span></div>
              <ul className="mt-5 space-y-2 text-sm text-body flex-1">{p.features.map((f) => <li key={f} className="flex gap-2"><Check className="w-4 h-4 text-brand-ink mt-0.5 shrink-0" />{f}</li>)}</ul>
              <Button className="mt-6 w-full" variant={p.highlight ? 'primary' : 'secondary'} disabled={isCurrent}
                loading={change.status === 'pending' && chosen === p.name}
                onClick={() => { setChosen(p.name); change.run({ plan: p.name }); }}>
                {isCurrent ? 'Current plan' : `Switch to ${p.name}`}
              </Button>
            </Card>
          );
        })}
      </div>
      <MutationResult status={change.status} error={change.error} successText={`Plan change to ${chosen} started. Complete it in the checkout window.`} />
      <p className="text-xs text-muted">Payments by Stripe and Razorpay. Prices are shown for your country automatically. Cancel anytime.</p>
    </div>
  );
}

// ------------------------------------------------------------------ Modules
type ModuleRow = { id: string; name: string; category: ModuleCategory; enabled: boolean; findings?: number };
const CATEGORIES: ModuleCategory[] = ['Core & UX', 'Technical & Security', 'Integrations & AI'];

export function ModulesConfig({ def }: { def: PageDef }) {
  const props = def.props as { endpoint: string; save: string };
  const params = useParams();
  const q = useApiQuery<ModuleRow[]>(props.endpoint, params);
  const save = useApiMutation(props.save);
  const [state, setState] = useState<Record<string, boolean>>({});
  useEffect(() => { if (q.status === 'success') setState(Object.fromEntries(q.data.map((m) => [m.id, m.enabled]))); }, [q.status, q.data]);
  const dirty = q.status === 'success' && q.data.some((m) => state[m.id] !== m.enabled);
  return (
    <QueryView query={q}>
      {(rows, isSample) => (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-body">{Object.values(state).filter(Boolean).length} of {rows.length} modules enabled {isSample && <SampleBadge className="ml-2" />}</div>
            <Button disabled={!dirty} loading={save.status === 'pending'} onClick={() => save.run({ modules: state }, params as Record<string, string>)}>Save changes</Button>
          </div>
          <MutationResult status={save.status} error={save.error} successText="Module settings saved." />
          {CATEGORIES.map((cat) => (
            <Card key={cat} as="section">
              <CardHeader title={cat} />
              <ul className="divide-y divide-line">
                {rows.filter((r) => (moduleBySlug(r.id)?.category ?? r.category) === cat).map((r) => {
                  const m = moduleBySlug(r.id);
                  return (
                    <li key={r.id} className="px-5 py-3.5">
                      <Switch checked={Boolean(state[r.id])} onChange={(v) => setState((s) => ({ ...s, [r.id]: v }))}
                        label={<span className="flex items-center gap-2">{m && <m.icon className="w-4 h-4 text-brand-ink" />}{r.name}{m?.note && <Badge>{m.note.split('.')[0]}</Badge>}</span>}
                        description={m?.desc} />
                    </li>
                  );
                })}
              </ul>
            </Card>
          ))}
        </div>
      )}
    </QueryView>
  );
}

export function ModuleResults({ def }: { def: PageDef }) {
  const slug = (def.props as { slug: string }).slug;
  const m = moduleBySlug(slug)!;
  const q = useApiQuery<Row[]>('modules.results', { module: slug });
  return (
    <div className="grid lg:grid-cols-3 gap-6 items-start">
      <Card className="lg:col-span-2">
        <CardHeader title={<span className="flex items-center gap-2">Latest Findings{q.isSample && <SampleBadge />}</span>} />
        <QueryView query={q} empty={<EmptyState title="No findings" description={`The latest audits found no ${m.name} issues.`} />}>
          {(rows) => <DataTable rows={asRows(rows)} rowTo="/app/issues/:id" caption={`${m.name} findings`} columns={[{ key: 'title', label: 'Issue', kind: 'strong' }, { key: 'severity', label: 'Severity', kind: 'severity' }, { key: 'page', label: 'Page', kind: 'url', hideOnMobile: true }, { key: 'status', label: 'Status', kind: 'status' }]} />}
        </QueryView>
      </Card>
      <Card className="p-5 space-y-4">
        <div className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-brand-soft text-brand-ink flex items-center justify-center"><m.icon className="w-5 h-5" /></span><div><div className="text-sm font-bold text-ink">{m.name}</div><div className="text-xs text-muted">{m.category}</div></div></div>
        <div><div className="text-xs font-semibold text-ink mb-2">What It Checks</div><ul className="space-y-1.5">{m.checks.map((c) => <li key={c} className="flex gap-2 text-sm text-body"><Check className="w-4 h-4 text-brand-ink mt-0.5 shrink-0" />{c}</li>)}</ul></div>
        {m.note && <Callout tone="info">{m.note}</Callout>}
        <div className="flex flex-wrap gap-2"><ButtonLink to="/app/modules" variant="secondary" size="sm"><Settings className="w-3.5 h-3.5" /> Configure</ButtonLink><ButtonLink to={`/docs/modules/${m.slug}`} variant="ghost" size="sm"><FileText className="w-3.5 h-3.5" /> Docs</ButtonLink></div>
      </Card>
    </div>
  );
}

// ------------------------------------------------------------------ Tools
export function AppToolsIndex() {
  return (
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {TOOLS.map((t) => (
        <Link key={t.slug} to={`/app/tools/${t.slug}`} className="group p-5 rounded-2xl bg-surface border border-line hover:border-brand/50 hover:-translate-y-0.5 transition">
          <div className="flex items-center justify-between"><span className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center"><t.icon className="w-5 h-5" /></span><Badge tone="brand">{t.badge}</Badge></div>
          <div className="mt-4 text-sm font-bold text-ink">{t.name}</div><p className="text-xs text-muted mt-1">{t.desc}</p>
        </Link>
      ))}
    </div>
  );
}

export function AppToolRun({ def }: { def: PageDef }) {
  const tool = toolBySlug((def.props as { slug: string }).slug)!;
  const history = useApiQuery<Row[]>('tools.history', { tool: tool.slug });
  const initial = useMemo(() => new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '').get('url') ?? '', []);
  return (
    <div className="space-y-6">
      <ToolRunner tool={tool} initialUrl={initial} />
      <Card>
        <CardHeader title={<span className="flex items-center gap-2">Recent Runs{history.isSample && <SampleBadge />}</span>} />
        <QueryView query={history} compact empty={<EmptyState title="No runs yet" />}>
          {(rows) => <DataTable rows={asRows(rows)} searchable={false} caption="Recent runs" columns={[{ key: 'url', label: 'URL', kind: 'url' }, { key: 'ran', label: 'Ran' }, { key: 'by', label: 'By', hideOnMobile: true }, { key: 'result', label: 'Result', kind: 'status' }]} />}
        </QueryView>
      </Card>
    </div>
  );
}
