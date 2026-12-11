import { useState, type FormEvent } from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import { useApiMutation } from '../lib/api/hooks';
import type { Tool } from '../content/catalog';
import { Button, Card, Input } from './ui/core';
import { MutationResult } from './ui/feedback';
import { CodeBlock, KeyValue } from './ui/data';
import { normaliseUrl } from '../lib/validation';

/** Renders whatever the backend returns: primitives as a key/value list, the rest as JSON. */
function ToolResult({ data }: { data: unknown }) {
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    const entries = Object.entries(data as Record<string, unknown>);
    const simple = entries.filter(([, v]) => v === null || ['string', 'number', 'boolean'].includes(typeof v));
    const complex = entries.filter(([, v]) => v !== null && typeof v === 'object');
    return (
      <div className="space-y-4">
        {simple.length > 0 && <Card><KeyValue items={simple.map(([k, v]) => ({ label: k, value: String(v) }))} /></Card>}
        {complex.map(([k, v]) => <div key={k}><div className="text-xs font-mono text-muted mb-1.5">{k}</div><CodeBlock lang="json" code={JSON.stringify(v, null, 2)} /></div>)}
      </div>
    );
  }
  return <CodeBlock lang="json" code={JSON.stringify(data, null, 2)} />;
}

export function ToolRunner({ tool, initialUrl = '' }: { tool: Tool; initialUrl?: string }) {
  const [url, setUrl] = useState(initialUrl);
  const [urlError, setUrlError] = useState('');
  const run = useApiMutation('tools.run');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const target = normaliseUrl(url);
    if (!target) { setUrlError('Enter a valid website address, e.g. https://example.com'); return; }
    setUrlError('');
    run.run({ tool: tool.slug, url: target }, { tool: tool.slug });
  };

  return (
    <div className="space-y-4">
      <Card className="p-5 sm:p-6">
        <form onSubmit={submit} noValidate className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor={`tool-url-${tool.slug}`} className="sr-only">Website URL</label>
            <Input id={`tool-url-${tool.slug}`} leading={<Globe className="w-4 h-4 text-brand-ink" />} value={url} onChange={(e) => { setUrl(e.target.value); if (urlError) setUrlError(''); }}
              placeholder="https://example.com" inputMode="url" autoComplete="url" aria-invalid={Boolean(urlError) || undefined} aria-describedby={urlError ? `tool-url-err-${tool.slug}` : undefined} className="h-12 font-mono" />
            {urlError && <p id={`tool-url-err-${tool.slug}`} role="alert" className="text-xs text-rose-600 dark:text-rose-300 mt-1.5">{urlError}</p>}
          </div>
          <Button type="submit" size="lg" loading={run.status === 'pending'}>Run {tool.name} {run.status !== 'pending' && <ArrowRight className="w-4 h-4" />}</Button>
        </form>
      </Card>
      {run.status === 'pending' && <Card className="p-8 text-center text-sm text-body" aria-live="polite">Inspecting {normaliseUrl(url)}…</Card>}
      {run.status === 'error' && <MutationResult status="error" error={run.error} successText="" />}
      {run.status === 'success' && (
        <div className="space-y-3" aria-live="polite">
          <div className="text-xs font-mono text-brand-ink">Result for {normaliseUrl(url)}</div>
          <ToolResult data={run.data} />
        </div>
      )}
    </div>
  );
}
