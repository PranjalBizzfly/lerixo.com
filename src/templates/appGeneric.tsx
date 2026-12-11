import { useState, type FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import type { CreateAction, DetailProps, FormProps, ListProps, PageDef } from '../routes/types';
import { useApiMutation, useApiQuery } from '../lib/api/hooks';
import { Button, Card, CardHeader } from '../components/ui/core';
import { Callout, EmptyState, LoadingBlock, MutationResult, QueryView, UnavailableState, ErrorState } from '../components/ui/feedback';
import { BarList, DataTable, KeyValue, LineChart, Stat, asRows, renderCell } from '../components/ui/data';
import { Modal } from '../components/ui/overlay';
import { SampleBadge } from '../components/ui/page';
import { FormFields, useFormState } from '../components/forms/FormFields';

type Row = Record<string, unknown>;
const useMergedParams = (extra?: Record<string, string>) => {
  const route = useParams();
  return { ...route, ...extra } as Record<string, string>;
};

// ------------------------------------------------------------------ create-in-modal
function CreateDialog({ action, params }: { action: CreateAction; params: Record<string, string> }) {
  const [open, setOpen] = useState(false);
  const mutation = useApiMutation(action.endpoint);
  const form = useFormState(action.fields);
  const close = () => { setOpen(false); mutation.reset(); form.reset(); };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.check()) return;
    await mutation.run({ ...form.values }, params);
  };
  return (
    <>
      <Button size="sm" icon={<Plus className="w-3.5 h-3.5" />} onClick={() => setOpen(true)}>{action.label}</Button>
      <Modal open={open} onClose={close} title={action.label}
        footer={mutation.status === 'success'
          ? <Button onClick={close}>Done</Button>
          : <><Button variant="secondary" onClick={close}>Cancel</Button><Button type="submit" form={`create-${action.endpoint}`} loading={mutation.status === 'pending'}>{action.label}</Button></>}>
        <form id={`create-${action.endpoint}`} onSubmit={submit} noValidate className="space-y-4">
          {action.note && <Callout tone="info">{action.note}</Callout>}
          {mutation.status !== 'success' && <FormFields fields={action.fields} values={form.values} errors={form.errors} set={form.set} idPrefix={`create-${action.endpoint}`} />}
          <MutationResult status={mutation.status} error={mutation.error} successText={action.successText} />
        </form>
      </Modal>
    </>
  );
}

// ------------------------------------------------------------------ List
export function ListPage({ def }: { def: PageDef }) {
  const props = def.props as ListProps;
  const params = useMergedParams(props.params);
  const query = useApiQuery<unknown>(props.endpoint, params);
  return (
    <Card>
      <CardHeader
        title={<span className="flex items-center gap-2">{def.title}{query.isSample && <SampleBadge />}</span>}
        description={query.status === 'success' ? `${asRows(query.data).length} total` : undefined}
        actions={props.create && <CreateDialog action={props.create} params={params} />}
      />
      <QueryView query={query} isEmpty={(d) => asRows(d).length === 0}
        empty={<EmptyState title={props.emptyTitle ?? `No ${def.title.toLowerCase()} yet`} description={props.emptyText} />}>
        {(data) => <DataTable rows={asRows(data)} columns={props.columns} rowTo={props.rowTo} filters={props.filters} caption={def.title} />}
      </QueryView>
    </Card>
  );
}

// ------------------------------------------------------------------ Detail
function DetailMutation({ m, params }: { m: NonNullable<DetailProps['mutations']>[number]; params: Record<string, string> }) {
  const mutation = useApiMutation(m.endpoint);
  const [confirming, setConfirming] = useState(false);
  return (
    <div className="space-y-2">
      <Button variant={m.danger ? 'danger' : 'secondary'} size="sm" loading={mutation.status === 'pending'}
        onClick={() => (m.confirm ? setConfirming(true) : mutation.run(params, params))}>{m.label}</Button>
      <MutationResult status={mutation.status} error={mutation.error} successText="Done." />
      <Modal open={confirming} onClose={() => setConfirming(false)} title={m.label} size="sm"
        footer={<><Button variant="secondary" onClick={() => setConfirming(false)}>Cancel</Button><Button variant="danger" onClick={() => { setConfirming(false); mutation.run(params, params); }}>{m.label}</Button></>}>
        <p className="text-sm text-body">{m.confirm}</p>
      </Modal>
    </div>
  );
}

export function DetailPage({ def }: { def: PageDef }) {
  const props = def.props as DetailProps;
  const params = useMergedParams();
  const query = useApiQuery<Row>(props.endpoint, params);
  return (
    <div className="grid lg:grid-cols-3 gap-6 items-start">
      <Card className="lg:col-span-2">
        <CardHeader title={<span className="flex items-center gap-2">Details{query.isSample && <SampleBadge />}</span>} />
        <QueryView query={query}>
          {(data) => (
            <div>
              <KeyValue items={props.fields.map((f) => ({ label: f.label, value: renderCell(f.kind, data[f.key]) }))} />
              {props.chartKey && Array.isArray(data[props.chartKey]) && (
                <div className="px-5 py-4 border-t border-line">
                  <div className="text-xs font-semibold text-ink mb-2">{props.chartLabel}</div>
                  <LineChart data={data[props.chartKey] as { label: string; value: number }[]} label={props.chartLabel ?? 'History'} />
                </div>
              )}
            </div>
          )}
        </QueryView>
      </Card>
      {props.mutations && (
        <Card className="p-5 space-y-3">
          <div className="text-sm font-bold text-ink">Actions</div>
          {props.mutations.map((m) => <DetailMutation key={m.label} m={m} params={params} />)}
        </Card>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ Form
function FormBody({ props, prefill, params, def }: { props: FormProps; prefill: Row | null; params: Record<string, string>; def: PageDef }) {
  const fields = props.sections.flatMap((s) => s.fields);
  const form = useFormState(fields, prefill);
  const mutation = useApiMutation(props.endpoint);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.check()) return;
    await mutation.run({ ...props.params, ...form.values }, params);
  };
  return (
    <form onSubmit={submit} noValidate className="space-y-6 max-w-3xl">
      {props.note && <Callout tone="pending">{props.note}</Callout>}
      {props.sections.map((s) => (
        <Card key={s.title} as="section">
          <CardHeader title={s.title} description={s.description} />
          <div className="px-5 pb-5"><FormFields fields={s.fields} values={form.values} errors={form.errors} set={form.set} idPrefix={`${def.path}-${s.title}`} /></div>
        </Card>
      ))}
      <MutationResult status={mutation.status} error={mutation.error} successText={props.successText} />
      <div className="flex justify-end gap-2">
        <Button type="submit" loading={mutation.status === 'pending'}>{props.submitLabel}</Button>
      </div>
    </form>
  );
}

export function FormPage({ def }: { def: PageDef }) {
  const props = def.props as FormProps;
  const params = useMergedParams(props.params);
  const prefill = useApiQuery<Row>(props.prefill ?? '', params, { enabled: Boolean(props.prefill) });
  if (props.prefill) {
    if (prefill.status === 'loading') return <Card><LoadingBlock rows={6} /></Card>;
    if (prefill.status === 'error') return <Card><ErrorState error={prefill.error} onRetry={prefill.reload} /></Card>;
    return (
      <div className="space-y-4">
        {prefill.status === 'unavailable' && (
          <Card><UnavailableState error={prefill.error} compact /><p className="px-6 pb-5 -mt-2 text-xs text-center text-muted">Current values could not be loaded, so the form starts empty.</p></Card>
        )}
        {prefill.isSample && <SampleBadge />}
        <FormBody props={props} prefill={prefill.status === 'success' ? prefill.data : null} params={params} def={def} />
      </div>
    );
  }
  return <FormBody props={props} prefill={null} params={params} def={def} />;
}

// ------------------------------------------------------------------ Analytics
type Analytics = { kpis?: { label: string; value: string; hint?: string }[]; trend?: { label: string; value: number }[]; score?: { label: string; value: number }[]; issues?: { label: string; value: number }[]; byModule?: { label: string; value: number }[] };

export function AnalyticsPage({ def }: { def: PageDef }) {
  const props = def.props as { endpoint: string; params?: Record<string, string> };
  const params = useMergedParams(props.params);
  const query = useApiQuery<Analytics>(props.endpoint, params);
  return (
    <QueryView query={query} isEmpty={(d) => !d || Object.keys(d).length === 0} loading={<Card><LoadingBlock rows={8} /></Card>}>
      {(d, isSample) => (
        <div className="space-y-6">
          {isSample && <SampleBadge />}
          {d.kpis && <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{d.kpis.map((k) => <Stat key={k.label} label={k.label} value={k.value} hint={k.hint} />)}</div>}
          <div className="grid lg:grid-cols-2 gap-6">
            {(d.trend ?? d.score) && <Card className="p-5"><div className="text-sm font-bold text-ink mb-3">{d.score ? 'Health Score' : 'Trend'}</div><LineChart data={(d.trend ?? d.score)!} label="Trend" /></Card>}
            {d.issues && <Card className="p-5"><div className="text-sm font-bold text-ink mb-3">Open Issues</div><LineChart data={d.issues} label="Open issues" /></Card>}
            {d.byModule && <Card className="p-5"><div className="text-sm font-bold text-ink mb-4">Breakdown</div><BarList data={d.byModule} /></Card>}
          </div>
        </div>
      )}
    </QueryView>
  );
}
