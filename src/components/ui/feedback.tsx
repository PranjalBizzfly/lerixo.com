import type { ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, CircleSlash, Info, Inbox, PlugZap, RefreshCw } from 'lucide-react';
import { ApiUnavailableError } from '../../lib/api/client';
import type { QueryResult } from '../../lib/api/hooks';
import { getEndpoint } from '../../lib/api/endpoints';
import { useSampleMode } from '../../lib/sample';
import { cn } from '../../lib/cn';
import { Button, Skeleton } from './core';

export const Callout = ({ tone = 'info', title, children, className }: { tone?: 'info' | 'warning' | 'pending' | 'error' | 'success'; title?: ReactNode; children?: ReactNode; className?: string }) => {
  const map = {
    info: { Icon: Info, cls: 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-400/30 dark:bg-sky-500/10 dark:text-sky-100' },
    warning: { Icon: AlertTriangle, cls: 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-100' },
    pending: { Icon: PlugZap, cls: 'border-dashed border-line-strong bg-subtle text-body' },
    error: { Icon: CircleSlash, cls: 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-400/30 dark:bg-rose-500/10 dark:text-rose-100' },
    success: { Icon: CheckCircle2, cls: 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-100' },
  }[tone];
  return (
    <div role={tone === 'error' ? 'alert' : 'note'} className={cn('flex gap-3 rounded-xl border px-4 py-3 text-sm', map.cls, className)}>
      <map.Icon className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
      <div className="min-w-0 space-y-0.5">
        {title && <div className="font-semibold">{title}</div>}
        {children && <div className="text-[13px] leading-relaxed opacity-90">{children}</div>}
      </div>
    </div>
  );
};

export const EmptyState = ({ title = 'Nothing here yet', description, action, icon }: { title?: ReactNode; description?: ReactNode; action?: ReactNode; icon?: ReactNode }) => (
  <div className="flex flex-col items-center justify-center text-center px-6 py-12">
    <div className="w-12 h-12 rounded-2xl bg-brand-soft text-brand-ink flex items-center justify-center mb-3">{icon ?? <Inbox className="w-5 h-5" />}</div>
    <div className="text-sm font-bold text-ink">{title}</div>
    {description && <p className="text-xs text-muted mt-1 max-w-sm">{description}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const ErrorState = ({ error, onRetry }: { error: Error; onRetry?: () => void }) => (
  <div className="flex flex-col items-center justify-center text-center px-6 py-12">
    <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-300 flex items-center justify-center mb-3"><AlertTriangle className="w-5 h-5" /></div>
    <div className="text-sm font-bold text-ink">Couldn’t load this data</div>
    <p className="text-xs text-muted mt-1 max-w-sm">{error.message}</p>
    {onRetry && <Button variant="secondary" size="sm" className="mt-4" onClick={onRetry} icon={<RefreshCw className="w-3.5 h-3.5" />}>Try again</Button>}
  </div>
);

/** Shown when an integration point cannot be called (backend not configured, or contract unknown). */
export const UnavailableState = ({ error, compact = false }: { error: ApiUnavailableError; compact?: boolean }) => {
  const { enabled, setEnabled } = useSampleMode();
  const ep = getEndpoint(error.key);
  return (
    <div className={cn('flex flex-col items-center justify-center text-center px-6', compact ? 'py-6' : 'py-12')}>
      <div className="w-12 h-12 rounded-2xl bg-subtle border border-dashed border-line-strong text-muted flex items-center justify-center mb-3"><PlugZap className="w-5 h-5" /></div>
      <div className="text-sm font-bold text-ink">{error.reason === 'no-base-url' ? 'Backend not connected' : 'Integration pending'}</div>
      <p className="text-xs text-muted mt-1 max-w-md">
        {ep.description}. {error.reason === 'no-base-url'
          ? 'Set VITE_API_BASE_URL to load live data.'
          : 'The API contract for this data has not been defined in the frontend yet.'}
      </p>
      <code className="mt-2 text-[11px] font-mono px-2 py-0.5 rounded-md bg-subtle border border-line text-brand-ink">{error.key}</code>
      {!enabled && !compact && (
        <button type="button" onClick={() => setEnabled(true)} className="mt-4 text-xs font-semibold text-brand-ink hover:underline">
          Preview this screen with sample data
        </button>
      )}
    </div>
  );
};

export const LoadingBlock = ({ rows = 4 }: { rows?: number }) => (
  <div className="p-5 space-y-3" aria-busy="true" aria-label="Loading">
    {Array.from({ length: rows }, (_, i) => <Skeleton key={i} className={cn('h-4', i % 3 === 2 ? 'w-2/3' : 'w-full')} />)}
  </div>
);

/** Renders the right state for a query; calls children only with real (or labelled sample) data. */
export function QueryView<T>({ query, children, loading, isEmpty, empty, compact }: {
  query: QueryResult<T>;
  children: (data: T, isSample: boolean) => ReactNode;
  loading?: ReactNode;
  isEmpty?: (data: T) => boolean;
  empty?: ReactNode;
  compact?: boolean;
}) {
  if (query.status === 'loading') return <>{loading ?? <LoadingBlock />}</>;
  if (query.status === 'unavailable') return <UnavailableState error={query.error} compact={compact} />;
  if (query.status === 'error') return <ErrorState error={query.error} onRetry={query.reload} />;
  const data = query.data as T;
  const emptyNow = isEmpty ? isEmpty(data) : data == null || (Array.isArray(data) && data.length === 0);
  if (emptyNow) return <>{empty ?? <EmptyState />}</>;
  return <>{children(data, query.isSample)}</>;
}

/** Inline result of a form submission. Success is only shown after a real 2xx response. */
export const MutationResult = ({ status, error, successText }: { status: string; error?: Error; successText: ReactNode }) => {
  if (status === 'success') return <Callout tone="success" title="Saved">{successText}</Callout>;
  if (status === 'error' && error) {
    if (error instanceof ApiUnavailableError) {
      return (
        <Callout tone="pending" title="Not sent: backend integration pending">
          Nothing was saved. {error.message} Integration point: <code className="font-mono text-brand-ink">{error.key}</code>
        </Callout>
      );
    }
    return <Callout tone="error" title="Request failed">{error.message}</Callout>;
  }
  return null;
};

export { useToast, ToastProvider } from './toast';
