import type { FigureArt } from '../../content/types';
import { cn } from '../../lib/cn';

/**
 * Illustrations drawn with CSS/SVG so articles need no image files.
 * They are diagrams, not screenshots, and always carry a caption.
 */
function Art({ art }: { art: FigureArt }) {
  switch (art) {
    case 'browser':
      return (
        <div className="w-full max-w-md rounded-xl border border-line bg-surface overflow-hidden shadow-lg">
          <div className="h-7 px-3 flex items-center gap-1.5 border-b border-line bg-subtle"><i className="w-2 h-2 rounded-full bg-rose-400/70" /><i className="w-2 h-2 rounded-full bg-amber-400/70" /><i className="w-2 h-2 rounded-full bg-emerald-400/70" /><span className="ml-2 h-4 flex-1 rounded bg-surface border border-line" /></div>
          <div className="p-4 space-y-2"><div className="h-16 rounded-lg bg-brand-soft" /><div className="h-2 w-3/4 rounded bg-line" /><div className="h-2 w-1/2 rounded bg-line" /><div className="grid grid-cols-3 gap-2 pt-1">{[0, 1, 2].map((i) => <div key={i} className="h-10 rounded-md bg-subtle border border-line" />)}</div></div>
        </div>
      );
    case 'waterfall':
      return (
        <div className="w-full max-w-md space-y-1.5 font-mono text-[10px] text-muted">
          {[['document', 0, 22], ['styles.css', 18, 30], ['app.js', 20, 55], ['hero.jpg', 28, 48], ['font.woff2', 35, 25], ['analytics.js', 60, 30]].map(([n, s, w]) => (
            <div key={n as string} className="flex items-center gap-2"><span className="w-20 truncate">{n}</span><span className="flex-1 h-3 rounded bg-subtle relative"><span className={cn('absolute inset-y-0 rounded', (w as number) > 40 ? 'bg-amber-500/70' : 'bg-brand/70')} style={{ left: `${s}%`, width: `${w}%` }} /></span></div>
          ))}
        </div>
      );
    case 'checklist':
      return (
        <ul className="w-full max-w-xs space-y-2">
          {['Content proofread', 'Forms submit', 'Titles & meta set', 'HTTPS everywhere', 'Analytics firing'].map((t, i) => (
            <li key={t} className="flex items-center gap-2.5 rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink"><span className={cn('w-4 h-4 rounded border flex items-center justify-center text-[10px]', i < 3 ? 'bg-brand border-brand text-white' : 'border-line-strong')}>{i < 3 ? '✓' : ''}</span>{t}</li>
          ))}
        </ul>
      );
    case 'devices':
      return (
        <div className="flex items-end gap-4">
          <div className="w-44 h-28 rounded-lg border-2 border-line-strong bg-surface p-2 space-y-1.5"><div className="h-3 rounded bg-brand-soft" /><div className="grid grid-cols-3 gap-1">{[0, 1, 2].map((i) => <div key={i} className="h-8 rounded bg-subtle" />)}</div></div>
          <div className="w-24 h-32 rounded-lg border-2 border-line-strong bg-surface p-1.5 space-y-1"><div className="h-3 rounded bg-brand-soft" /><div className="grid grid-cols-2 gap-1">{[0, 1, 2, 3].map((i) => <div key={i} className="h-6 rounded bg-subtle" />)}</div></div>
          <div className="w-14 h-24 rounded-xl border-2 border-line-strong bg-surface p-1 space-y-1"><div className="h-2 rounded bg-brand-soft" />{[0, 1, 2].map((i) => <div key={i} className="h-4 rounded bg-subtle" />)}</div>
        </div>
      );
    case 'diff':
      return (
        <div className="grid grid-cols-3 gap-3 w-full max-w-lg text-[10px] font-mono text-muted text-center">
          {['Baseline', 'Current', 'Difference'].map((l, i) => (
            <div key={l} className="space-y-1.5"><div className="relative h-24 rounded-lg border border-line bg-surface p-2 space-y-1.5"><div className="h-3 rounded bg-brand-soft" /><div className={cn('h-8 rounded bg-subtle', i === 1 && 'translate-x-2')} />{i === 2 && <div className="absolute left-3 right-3 top-8 h-9 rounded border-2 border-rose-500/80 bg-rose-500/15" />}</div>{l}</div>
          ))}
        </div>
      );
    case 'links':
      return (
        <div className="w-full max-w-sm space-y-2 font-mono text-[11px]">
          {[['/pricing', '200', 'text-emerald-500'], ['/old-page', '301 → /new', 'text-slate-600'], ['/blog/draft', '404', 'text-rose-500'], ['partner.example', 'slow', 'text-amber-500']].map(([u, s, c]) => (
            <div key={u} className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2"><span className="text-ink">{u}</span><span className={c}>{s}</span></div>
          ))}
        </div>
      );
    case 'shield':
      return (
        <div className="flex items-center gap-6">
          <svg viewBox="0 0 24 24" className="w-20 h-20 text-brand-ink" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden><path d="M12 2.8 4.5 5.6v6.1c0 4.6 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.9 7.5-9.5V5.6L12 2.8z" /><path d="m8.9 12 2.2 2.2 4.1-4.3" strokeLinecap="round" /></svg>
          <ul className="space-y-1.5 font-mono text-[11px] text-body">{['Strict-Transport-Security', 'Content-Security-Policy', 'X-Content-Type-Options', 'Referrer-Policy'].map((h) => <li key={h} className="flex items-center gap-2"><i className="w-1.5 h-1.5 rounded-full bg-brand" />{h}</li>)}</ul>
        </div>
      );
    case 'a11y':
      return (
        <div className="w-full max-w-sm space-y-2 text-xs">
          <div className="rounded-lg border border-line bg-surface p-3 flex items-center gap-3"><div className="w-12 h-9 rounded bg-brand-soft" /><code className="text-[10px] text-brand-ink">alt="Team reviewing an audit"</code></div>
          <div className="rounded-lg border border-line bg-surface p-3"><label className="block text-[10px] text-muted mb-1">Email address</label><div className="h-6 rounded border border-line-strong" /></div>
          <div className="rounded-lg border border-line bg-surface p-3 font-mono text-[10px] text-body">h1 → h2 → h3</div>
        </div>
      );
    case 'search':
      return (
        <div className="w-full max-w-md rounded-xl border border-line bg-surface p-4 space-y-1">
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-mono truncate">https://example.com › guides</div>
          <div className="text-sm font-semibold text-slate-600 dark:text-slate-300">Page title shown in search results</div>
          <div className="text-xs text-body">The meta description gives searchers a short, accurate summary of the page.</div>
        </div>
      );
    case 'pipeline':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
          {['Commit', 'Build', 'Test', 'Audit', 'Deploy'].map((s, i, a) => (
            <span key={s} className="flex items-center gap-2"><span className={cn('px-3 py-2 rounded-lg border', s === 'Audit' ? 'border-brand bg-brand-soft text-brand-ink' : 'border-line bg-surface text-ink')}>{s}</span>{i < a.length - 1 && <span className="text-muted">→</span>}</span>
          ))}
        </div>
      );
  }
}

export function Figure({ art, caption }: { art: FigureArt; caption: string }) {
  return (
    <figure className="my-2 rounded-2xl border border-line bg-gradient-to-br from-brand-soft/40 via-subtle to-subtle overflow-hidden">
      <div className="px-5 py-8 flex items-center justify-center min-h-[180px]" aria-hidden><Art art={art} /></div>
      <figcaption className="px-5 py-3 border-t border-line text-xs text-muted flex items-center justify-between gap-3"><span>{caption}</span><span className="font-mono uppercase tracking-wider text-[10px] shrink-0">Illustration</span></figcaption>
    </figure>
  );
}
