import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Download, ExternalLink, Sparkles } from 'lucide-react';
import { MODULES, SEVERITIES, moduleBySlug } from '../content/catalog';
import { useApiMutation, useApiQuery } from '../lib/api/hooks';
import { Badge, Button, ButtonLink, Card, CardHeader, Checkbox, Field, Input, Select, Switch } from '../components/ui/core';
import { Callout, LoadingBlock, MutationResult, QueryView } from '../components/ui/feedback';
import { CodeBlock, HealthRing, KeyValue, LineChart, SeverityPill, Stat, StatusBadge } from '../components/ui/data';
import { Modal } from '../components/ui/overlay';
import { SampleBadge } from '../components/ui/page';
import { cn } from '../lib/cn';
import { normaliseUrl } from '../lib/validation';

type Row = Record<string, unknown>;
const CATS = ['Core & UX', 'Technical & Security', 'Integrations & AI'] as const;
const DEFAULT_MODULES = MODULES.filter((m) => m.defaultEnabled).map((m) => m.slug);

function ModulePicker({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 text-xs">
        <button type="button" className="font-semibold text-brand-ink hover:underline" onClick={() => onChange(MODULES.map((m) => m.slug))}>Select all</button>
        <span className="text-muted">·</span>
        <button type="button" className="font-semibold text-brand-ink hover:underline" onClick={() => onChange(DEFAULT_MODULES)}>Defaults</button>
        <span className="text-muted">·</span>
        <button type="button" className="font-semibold text-brand-ink hover:underline" onClick={() => onChange([])}>None</button>
        <span className="ml-auto font-mono text-muted">{value.length} / {MODULES.length}</span>
      </div>
      {CATS.map((cat) => (
        <fieldset key={cat}>
          <legend className="text-[11px] font-bold uppercase tracking-wider text-muted mb-2">{cat}</legend>
          <div className="grid sm:grid-cols-2 gap-2">
            {MODULES.filter((m) => m.category === cat).map((m) => (
              <div key={m.slug} className={cn('px-3 py-2 rounded-xl border transition', value.includes(m.slug) ? 'border-brand/50 bg-brand-soft/40' : 'border-line')}>
                <Checkbox label={<span className="font-semibold text-ink">{m.name}</span>} checked={value.includes(m.slug)} onChange={(c) => onChange(c ? [...value, m.slug] : value.filter((x) => x !== m.slug))} />
              </div>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}

// ------------------------------------------------------------------ New project
export function NewProject() {
  const navigate = useNavigate();
  const create = useApiMutation<{ id?: string }>('projects.create');
  const audit = useApiMutation<{ id?: string }>('audits.create');
  const [url, setUrl] = useState('');
  const [name, setName] = useState('');
  const [modules, setModules] = useState<string[]>(DEFAULT_MODULES);
  const [runNow, setRunNow] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const normalised = normaliseUrl(url);
  const host = (() => { try { return normalised ? new URL(normalised).hostname : ''; } catch { return ''; } })();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!normalised) errs.url = 'Enter a valid website URL, e.g. https://example.com';
    if (modules.length === 0) errs.modules = 'Choose at least one module.';
    setErrors(errs);
    if (Object.keys(errs).length || !normalised) return;
    const r = await create.run({ url: normalised, name: name.trim() || host, modules });
    if (!r.ok) return;
    if (runNow && r.data?.id) {
      const a = await audit.run({ projectId: r.data.id, modules });
      if (a.ok && a.data?.id) { navigate(`/app/audits/${a.data.id}`); return; }
    }
    if (r.data?.id) navigate(`/app/projects/${r.data.id}`);
  };

  return (
    <form onSubmit={submit} noValidate className="grid lg:grid-cols-3 gap-6 items-start">
      <div className="lg:col-span-2 space-y-6">
        <Card as="section">
          <CardHeader title="Website" />
          <div className="px-5 pb-5 space-y-4">
            <Field label="Website URL" htmlFor="np-url" required error={errors.url}><Input id="np-url" value={url} onChange={(e) => { setUrl(e.target.value); if (errors.url) setErrors((p) => ({ ...p, url: '' })); }} placeholder="https://example.com" inputMode="url" aria-invalid={Boolean(errors.url) || undefined} className="font-mono" /></Field>
            <Field label="Project name" htmlFor="np-name" hint={host ? `Defaults to ${host}` : 'Defaults to the domain name.'}><Input id="np-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={host || 'Marketing site'} /></Field>
          </div>
        </Card>
        <Card as="section">
          <CardHeader title="Modules" description="You can change these later in project settings." />
          <div className="px-5 pb-5"><ModulePicker value={modules} onChange={(m) => { setModules(m); if (errors.modules && m.length > 0) setErrors((p) => ({ ...p, modules: '' })); }} />{errors.modules && <p role="alert" className="text-xs text-rose-600 dark:text-rose-300 mt-2">{errors.modules}</p>}</div>
        </Card>
      </div>
      <Card className="p-5 space-y-4 lg:sticky lg:top-24">
        <Switch checked={runNow} onChange={setRunNow} label="Run the first audit now" description="Starts an audit with the selected modules as soon as the project is created." />
        <MutationResult status={create.status} error={create.error} successText="Project created." />
        {audit.status === 'error' && <MutationResult status="error" error={audit.error} successText="" />}
        <Button type="submit" className="w-full" size="lg" loading={create.status === 'pending' || audit.status === 'pending'}>Create project <ArrowRight className="w-4 h-4" /></Button>
      </Card>
    </form>
  );
}

// ------------------------------------------------------------------ Project overview
type Project = { id: string; name: string; url: string; score: number; lastRun: string; pages: number; stack?: string; critical?: number; major?: number; warning?: number };
export function ProjectOverview() {
  const { projectId } = useParams();
  const p = useApiQuery<Project>('projects.get', { projectId });
  const trends = useApiQuery<{ score?: { label: string; value: number }[] }>('project.trends', { projectId });
  return (
    <div className="space-y-6">
      <QueryView query={p} loading={<Card><LoadingBlock rows={3} /></Card>}>
        {(d, isSample) => (
          <Card className="p-5 flex flex-wrap items-center gap-6">
            <HealthRing score={d.score} size={72} />
            <div className="flex-1 min-w-[200px]">
              <div className="flex items-center gap-2"><span className="text-lg font-bold text-ink">{d.name}</span>{isSample && <SampleBadge />}</div>
              <a href={d.url} target="_blank" rel="noreferrer noopener" className="text-sm font-mono text-brand-ink inline-flex items-center gap-1 hover:underline">{d.url}<ExternalLink className="w-3 h-3" /></a>
              <div className="text-xs text-muted mt-1">{d.pages} pages · last audit {d.lastRun}{d.stack ? ` · ${d.stack}` : ''}</div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {typeof d.critical === 'number' && <SeverityPill severity="critical" count={d.critical} />}
              {typeof d.major === 'number' && <SeverityPill severity="major" count={d.major} />}
              {typeof d.warning === 'number' && <SeverityPill severity="warning" count={d.warning} />}
            </div>
            <ButtonLink to="/app/audits/new">Run audit</ButtonLink>
          </Card>
        )}
      </QueryView>
      <Card className="p-5">
        <div className="text-sm font-bold text-ink mb-3">Health Score Trend</div>
        <QueryView query={trends} compact isEmpty={(d) => !d?.score?.length}>{(d) => <LineChart data={d.score!} label="Health score" />}</QueryView>
      </Card>
    </div>
  );
}

export function DangerZone() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const archive = useApiMutation('projects.archive');
  const del = useApiMutation('projects.delete');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [typed, setTyped] = useState('');
  return (
    <div className="space-y-4 max-w-3xl">
      <Card className="p-5 flex flex-wrap items-center justify-between gap-4">
        <div><div className="text-sm font-bold text-ink">Archive Project</div><p className="text-xs text-muted mt-0.5">Stops audits and monitors. History is kept and you can restore it later.</p></div>
        <Button variant="secondary" loading={archive.status === 'pending'} onClick={() => archive.run({ projectId }, { projectId: projectId! })}>Archive</Button>
      </Card>
      <MutationResult status={archive.status} error={archive.error} successText="Project archived." />
      <Card className="p-5 flex flex-wrap items-center justify-between gap-4 border-rose-300 dark:border-rose-400/40">
        <div><div className="text-sm font-bold text-rose-600 dark:text-rose-300">Delete Project</div><p className="text-xs text-muted mt-0.5">Permanently deletes audits, issues and history. This cannot be undone.</p></div>
        <Button variant="danger" onClick={() => setConfirmOpen(true)}>Delete…</Button>
      </Card>
      <MutationResult status={del.status} error={del.error} successText="Project deleted." />
      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Delete this project?" size="sm"
        footer={<><Button variant="secondary" onClick={() => setConfirmOpen(false)}>Cancel</Button><Button variant="danger" disabled={typed !== projectId} loading={del.status === 'pending'}
          onClick={async () => { const r = await del.run({ projectId }, { projectId: projectId! }); setConfirmOpen(false); if (r.ok) navigate('/app/projects'); }}>Delete permanently</Button></>}>
        <Field label={<>Type <code className="font-mono text-brand-ink">{projectId}</code> to confirm</>} htmlFor="del-confirm"><Input id="del-confirm" value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" /></Field>
      </Modal>
    </div>
  );
}

// ------------------------------------------------------------------ New audit (known contract: POST /api/v1/audits)
export function NewAudit() {
  const navigate = useNavigate();
  const projects = useApiQuery<{ id: string; name: string; url: string }[]>('projects.list');
  const create = useApiMutation<{ id?: string; auditId?: string }>('audits.create');
  const [projectId, setProjectId] = useState('');
  const [modules, setModules] = useState<string[]>(DEFAULT_MODULES);
  const [error, setError] = useState('');
  useEffect(() => { if (projects.status === 'success' && !projectId && projects.data[0]) setProjectId(projects.data[0].id); }, [projects.status, projects.data, projectId]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!projectId.trim()) { setError('Choose or enter a project.'); return; }
    if (!modules.length) { setError('Choose at least one module.'); return; }
    setError('');
    const r = await create.run({ projectId: projectId.trim(), modules });
    const id = r.ok ? r.data?.id ?? r.data?.auditId : undefined;
    if (id) navigate(`/app/audits/${id}`);
  };

  return (
    <form onSubmit={submit} noValidate className="grid lg:grid-cols-3 gap-6 items-start">
      <div className="lg:col-span-2 space-y-6">
        <Card as="section">
          <CardHeader title="Project" />
          <div className="px-5 pb-5">
            {projects.status === 'success' && projects.data.length > 0 ? (
              <Field label="Project" htmlFor="na-project" required><Select id="na-project" value={projectId} onChange={(e) => { setProjectId(e.target.value); if (error) setError(''); }} aria-invalid={Boolean(error && !projectId.trim()) || undefined}>{projects.data.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.url})</option>)}</Select></Field>
            ) : projects.status === 'loading' ? <LoadingBlock rows={1} /> : (
              <Field label="Project ID" htmlFor="na-project-id" required hint="The project list could not be loaded, so enter the project ID directly."><Input id="na-project-id" value={projectId} onChange={(e) => { setProjectId(e.target.value); if (error) setError(''); }} placeholder="proj-…" aria-invalid={Boolean(error && !projectId.trim()) || undefined} className="font-mono" /></Field>
            )}
          </div>
        </Card>
        <Card as="section"><CardHeader title="Modules to run" /><div className="px-5 pb-5"><ModulePicker value={modules} onChange={(m) => { setModules(m); if (error && m.length > 0) setError(''); }} /></div></Card>
      </div>
      <Card className="p-5 space-y-4 lg:sticky lg:top-24">
        <div className="text-sm font-bold text-ink">Request</div>
        <CodeBlock lang="http" code={`POST /api/v1/audits\n${JSON.stringify({ projectId: projectId || '…', modules }, null, 2)}`} />
        {error && <p role="alert" className="text-xs text-rose-600 dark:text-rose-300">{error}</p>}
        <MutationResult status={create.status} error={create.error} successText="Audit started. It will appear under Audits." />
        <Button type="submit" size="lg" className="w-full" loading={create.status === 'pending'}>Start audit <ArrowRight className="w-4 h-4" /></Button>
      </Card>
    </form>
  );
}

// ------------------------------------------------------------------ Compare
export function CompareAudits() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [errors, setErrors] = useState<{ a?: string; b?: string }>({});
  const [submitted, setSubmitted] = useState<{ a: string; b: string } | null>(null);
  const q = useApiQuery<{ rows: string[][] }>('audits.compare', submitted ?? {}, { enabled: Boolean(submitted) });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const ta = a.trim();
    const tb = b.trim();
    const errs: { a?: string; b?: string } = {};
    if (!ta) errs.a = 'Enter the first audit ID.';
    if (!tb) errs.b = 'Enter the second audit ID.';
    else if (ta && ta === tb) errs.b = 'Choose a different audit ID to compare.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitted({ a: ta, b: tb });
  };
  return (
    <div className="space-y-6 max-w-4xl">
      <Card className="p-5">
        <form onSubmit={submit} noValidate className="grid sm:grid-cols-[1fr_1fr_auto] gap-3 items-start">
          <Field label="Audit A (newer)" htmlFor="cmp-a" required error={errors.a}><Input id="cmp-a" value={a} onChange={(e) => { setA(e.target.value); if (errors.a) setErrors((p) => ({ ...p, a: '' })); }} placeholder="aud-418" aria-invalid={Boolean(errors.a) || undefined} className="font-mono" /></Field>
          <Field label="Audit B (older)" htmlFor="cmp-b" required error={errors.b}><Input id="cmp-b" value={b} onChange={(e) => { setB(e.target.value); if (errors.b) setErrors((p) => ({ ...p, b: '' })); }} placeholder="aud-415" aria-invalid={Boolean(errors.b) || undefined} className="font-mono" /></Field>
          <Button type="submit" className="sm:mt-6">Compare</Button>
        </form>
      </Card>
      {submitted && (
        <Card>
          <QueryView query={q} isEmpty={(d) => !d?.rows?.length}>
            {(d, isSample) => (
              <div>
                {isSample && <div className="px-5 pt-4"><SampleBadge /></div>}
                <table className="w-full text-sm"><caption className="sr-only">Audit comparison</caption>
                  <thead><tr className="text-left text-[11px] uppercase tracking-wider text-muted border-b border-line"><th className="px-5 py-2.5">Metric</th><th className="px-5 py-2.5 font-mono">{submitted.a}</th><th className="px-5 py-2.5 font-mono">{submitted.b}</th></tr></thead>
                  <tbody className="divide-y divide-line">{d.rows.map((r) => <tr key={r[0]}><td className="px-5 py-3 font-semibold text-ink">{r[0]}</td><td className="px-5 py-3 font-mono">{r[1]}</td><td className="px-5 py-3 font-mono text-muted">{r[2]}</td></tr>)}</tbody>
                </table>
              </div>
            )}
          </QueryView>
        </Card>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ Audit overview & summary
type Audit = Row & { id: string; project: string; status: string; score: number | null; pages: number; issues: number; started: string; duration: string; trigger: string };
export function AuditOverview() {
  const { auditId } = useParams();
  const q = useApiQuery<Audit>('audits.get', { auditId });
  const exp = useApiMutation<{ url?: string }>('audits.export');
  const [format, setFormat] = useState('');
  useEffect(() => { if (exp.status === 'success' && exp.data?.url) window.open(exp.data.url, '_blank', 'noopener'); }, [exp.status, exp.data]);
  return (
    <div className="space-y-6">
      <QueryView query={q}>
        {(d, isSample) => (
          <div className="space-y-6">
            <Card className="p-5 flex flex-wrap items-center gap-6">
              <HealthRing score={d.score} size={72} />
              <div className="flex-1 min-w-[200px] space-y-1">
                <div className="flex items-center gap-2"><StatusBadge status={d.status} />{isSample && <SampleBadge />}</div>
                <div className="text-sm text-body">{d.project} · started {d.started} · {d.duration} · via {d.trigger}</div>
              </div>
              <div className="flex flex-wrap gap-2">
                {['PDF', 'JSON', 'CSV'].map((f) => (
                  <Button key={f} variant="secondary" size="sm" icon={<Download className="w-3.5 h-3.5" />} loading={exp.status === 'pending' && format === f}
                    onClick={() => { setFormat(f); exp.run({ auditId, format: f }, { auditId: auditId! }); }}>{f}</Button>
                ))}
              </div>
            </Card>
            <MutationResult status={exp.status} error={exp.error} successText={`${format} export is ready.`} />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Stat label="Pages crawled" value={d.pages} /><Stat label="Issues" value={d.issues} />
              <Stat label="Modules run" value={String(d.modules ?? '—')} /><Stat label="Duration" value={d.duration} />
            </div>
            <Card className="p-5">
              <div className="text-sm font-bold text-ink mb-3">By Severity</div>
              <div className="flex flex-wrap gap-2">{SEVERITIES.map((s) => <Link key={s} to={`issues`}><SeverityPill severity={s} count={Number(d[s] ?? 0)} /></Link>)}</div>
            </Card>
          </div>
        )}
      </QueryView>
    </div>
  );
}

export function AuditSummary() {
  const { auditId } = useParams();
  const q = useApiQuery<{ text: string; provider?: string; generated?: string }>('audit.summary', { auditId });
  const gen = useApiMutation('audit.summary.generate');
  return (
    <Card className="max-w-3xl">
      <CardHeader title={<span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-brand-ink" /> Executive Summary <Badge tone="info">AI-generated</Badge>{q.isSample && <SampleBadge />}</span>}
        description="Optional. Uses the AI provider key configured in Settings → AI providers."
        actions={<Button size="sm" variant="secondary" loading={gen.status === 'pending'} onClick={async () => { const r = await gen.run({ auditId }, { auditId: auditId! }); if (r.ok) q.reload(); }}>Regenerate</Button>} />
      <div className="px-5 pb-5 space-y-3">
        <MutationResult status={gen.status} error={gen.error} successText="Summary regenerated." />
        <QueryView query={q} isEmpty={(d) => !d?.text}>
          {(d) => (<><p className="text-[15px] text-body leading-relaxed whitespace-pre-line">{d.text}</p>{d.provider && <p className="text-xs text-muted">Generated by {d.provider}{d.generated ? ` · ${d.generated}` : ''}. Review before sharing.</p>}</>)}
        </QueryView>
      </div>
    </Card>
  );
}

// ------------------------------------------------------------------ Issue detail / triage
type Issue = { id: string; title: string; severity: string; module: string; page: string; project?: string; status: string; assignee?: string; detected?: string; otherPages?: number; evidence?: string; fix?: string; history?: string[] };
const STATUSES = ['Open', 'In Progress', 'Resolved', 'Ignored'];

export function IssueDetail() {
  const { issueId } = useParams();
  const q = useApiQuery<Issue>('issues.get', { issueId });
  const status = useApiMutation('issues.updateStatus');
  const assign = useApiMutation('issues.assign');
  const aiFix = useApiMutation<{ patch?: string }>('issues.aiFix');
  const [nextStatus, setNextStatus] = useState('');
  const [assignee, setAssignee] = useState('');
  return (
    <QueryView query={q}>
      {(d, isSample) => {
        const m = moduleBySlug(d.module);
        return (
          <div className="grid lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-5 space-y-3">
                <div className="flex flex-wrap items-center gap-2"><SeverityPill severity={d.severity} /><StatusBadge status={d.status} />{m && <Badge tone="brand">{m.name}</Badge>}{isSample && <SampleBadge />}</div>
                <h2 className="text-lg font-bold text-ink">{d.title}</h2>
                <div className="text-sm font-mono text-brand-ink break-all">{d.page}{d.otherPages ? <span className="text-muted"> · +{d.otherPages} other pages</span> : null}</div>
              </Card>
              {d.evidence && <Card className="p-5 space-y-2"><div className="text-sm font-bold text-ink">Evidence</div><CodeBlock code={d.evidence} lang="evidence" /></Card>}
              {d.fix && <Card className="p-5 space-y-2"><div className="text-sm font-bold text-ink">Suggested Fix</div><CodeBlock code={d.fix} lang="fix" /></Card>}
              <Card className="p-5 space-y-3">
                <div className="flex items-center justify-between gap-3"><div className="text-sm font-bold text-ink flex items-center gap-2"><Sparkles className="w-4 h-4 text-brand-ink" /> AI Code Patch</div>
                  <Button size="sm" variant="secondary" loading={aiFix.status === 'pending'} onClick={() => aiFix.run({ issueId }, { issueId: issueId! })}>Generate patch</Button></div>
                <p className="text-xs text-muted">Optional. Uses your own AI provider key. Output is labelled AI-generated. Review it before applying.</p>
                {aiFix.status === 'success' && aiFix.data?.patch ? <CodeBlock code={aiFix.data.patch} lang="ai-generated patch" /> : <MutationResult status={aiFix.status} error={aiFix.error} successText="Patch generated." />}
              </Card>
            </div>
            <div className="space-y-6">
              <Card className="p-5 space-y-4">
                <div className="text-sm font-bold text-ink">Triage</div>
                <Field label="Status" htmlFor="iss-status"><Select id="iss-status" value={nextStatus || d.status} onChange={(e) => setNextStatus(e.target.value)}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</Select></Field>
                <Button size="sm" className="w-full" disabled={!nextStatus || nextStatus === d.status} loading={status.status === 'pending'}
                  onClick={async () => { const r = await status.run({ status: nextStatus }, { issueId: issueId! }); if (r.ok) q.reload(); }}>Update status</Button>
                <MutationResult status={status.status} error={status.error} successText={`Status changed to ${nextStatus}.`} />
                <Field label="Assignee" htmlFor="iss-assignee" hint={`Currently: ${d.assignee ?? 'Unassigned'}`}><Input id="iss-assignee" value={assignee} onChange={(e) => setAssignee(e.target.value)} placeholder="Name or email" /></Field>
                <Button size="sm" variant="secondary" className="w-full" disabled={!assignee.trim()} loading={assign.status === 'pending'}
                  onClick={async () => { const r = await assign.run({ assignee: assignee.trim() }, { issueId: issueId! }); if (r.ok) q.reload(); }}>Assign</Button>
                <MutationResult status={assign.status} error={assign.error} successText="Issue assigned." />
              </Card>
              <Card>
                <KeyValue items={[{ label: 'Project', value: d.project }, { label: 'Detected', value: d.detected }, { label: 'Module', value: m?.name ?? d.module }]} />
              </Card>
              {d.history && d.history.length > 0 && (
                <Card className="p-5"><div className="text-sm font-bold text-ink mb-3">History</div><ol className="space-y-2.5">{d.history.map((h) => <li key={h} className="flex gap-2.5 text-sm text-body"><span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 shrink-0" />{h}</li>)}</ol></Card>
              )}
              {m && <Callout tone="info" title={m.name}>{m.desc} <Link to={`/docs/modules/${m.slug}`} className="font-semibold underline">Module docs</Link></Callout>}
            </div>
          </div>
        );
      }}
    </QueryView>
  );
}
