import { useEffect, type ReactNode } from 'react';
import { headingCaseNode } from '../../lib/headingCase';
import { Link } from 'react-router-dom';
import { ChevronRight, FlaskConical } from 'lucide-react';
import { cn } from '../../lib/cn';

export const useDocumentTitle = (title?: string) => {
  useEffect(() => {
    if (title) document.title = `${title} · Lerixo`;
  }, [title]);
};

/**
 * Title, meta description and canonical URL for one page. The previous description and canonical are
 * restored on leave, so pages that do not call this keep the site defaults from index.html.
 */
export const usePageMeta = ({ title, description, path }: { title: string; description: string; path: string }) => {
  useDocumentTitle(title);
  useEffect(() => {
    const head = document.head;
    let desc = head.querySelector<HTMLMetaElement>('meta[name="description"]');
    const createdDesc = !desc;
    if (!desc) { desc = document.createElement('meta'); desc.name = 'description'; head.appendChild(desc); }
    const prevDesc = desc.content;
    desc.content = description;
    let canon = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const createdCanon = !canon;
    if (!canon) { canon = document.createElement('link'); canon.rel = 'canonical'; head.appendChild(canon); }
    const prevCanon = canon.href;
    canon.href = new URL(path, window.location.origin).href;
    return () => {
      if (createdDesc) desc!.remove(); else desc!.content = prevDesc;
      if (createdCanon) canon!.remove(); else canon!.href = prevCanon;
    };
  }, [description, path]);
};

export const Breadcrumbs =({ items }: { items: { label: string; to?: string }[] }) => (
  <nav aria-label="Breadcrumb" className="text-xs text-muted">
    <ol className="flex flex-wrap items-center gap-1">
      {items.map((it, i) => (
        <li key={i} className="flex items-center gap-1 min-w-0">
          {i > 0 && <ChevronRight className="w-3 h-3 shrink-0" aria-hidden />}
          {it.to && i < items.length - 1
            ? <Link to={it.to} className="hover:text-ink truncate">{it.label}</Link>
            : <span aria-current={i === items.length - 1 ? 'page' : undefined} className="text-body truncate">{it.label}</span>}
        </li>
      ))}
    </ol>
  </nav>
);

export const PageHeader = ({ title, description, breadcrumbs, actions, meta }: {
  title: ReactNode; description?: ReactNode; breadcrumbs?: { label: string; to?: string }[]; actions?: ReactNode; meta?: ReactNode;
}) => (
  <header className="space-y-2">
    {breadcrumbs && breadcrumbs.length > 1 && <Breadcrumbs items={breadcrumbs} />}
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0 max-w-3xl">
        <h1 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">{headingCaseNode(title)}</h1>
        {description && <p className="text-sm text-body mt-1">{description}</p>}
        {meta && <div className="mt-2 flex flex-wrap items-center gap-2">{meta}</div>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  </header>
);

export const SampleBadge = ({ className }: { className?: string }) => (
  <span title="Illustrative sample data, not from your backend" className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-dashed border-amber-400/70 bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 text-[10px] font-mono font-semibold uppercase tracking-wider', className)}>
    <FlaskConical className="w-3 h-3" aria-hidden /> Sample data
  </span>
);
