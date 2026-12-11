import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CornerDownLeft, Search } from 'lucide-react';
import { PAGES } from '../../routes/registry';
import { Modal } from '../ui/overlay';
import { Kbd } from '../ui/core';
import { cn } from '../../lib/cn';

const SECTION: Record<string, string> = { home: 'Website', marketing: 'Website', auth: 'Account', docs: 'Docs', app: 'App', bare: 'System' };

const ENTRIES = PAGES.filter((p) => !p.path.includes(':') && p.path !== '*').map((p) => ({
  path: p.path,
  title: p.title,
  section: p.layout === 'app' ? `App · ${p.group ?? 'Workspace'}` : p.layout === 'docs' ? `Docs · ${p.group}` : SECTION[p.layout],
  haystack: `${p.title} ${p.group ?? ''} ${p.path}`.toLowerCase(),
}));

/** ⌘K / Ctrl+K navigator over every static route in the registry. */
export function CommandPalette({ open, onClose, scope }: { open: boolean; onClose: () => void; scope?: 'app' | 'docs' | 'all' }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => { if (open) { setQ(''); setIdx(0); } }, [open]);

  const results = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const pool = scope === 'app' ? ENTRIES.filter((e) => e.path.startsWith('/app') || e.path.startsWith('/docs'))
      : scope === 'docs' ? ENTRIES.filter((e) => e.path.startsWith('/docs')) : ENTRIES;
    const hits = terms.length ? pool.filter((e) => terms.every((t) => e.haystack.includes(t))) : pool;
    // Inside the app, app screens rank above docs articles with the same name.
    const ranked = scope === 'app' ? [...hits].sort((a, b) => Number(b.path.startsWith('/app')) - Number(a.path.startsWith('/app'))) : hits;
    return ranked.slice(0, 40);
  }, [q, scope]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-idx="${idx}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [idx]);

  const go = (path: string) => { onClose(); navigate(path); };

  return (
    <Modal open={open} onClose={onClose} title="Go to Page" size="lg">
      <div className="space-y-3">
        <label className="flex items-center gap-2.5 h-11 px-3 rounded-xl bg-subtle border border-line focus-within:border-brand">
          <Search className="w-4 h-4 text-brand-ink" />
          <input
            data-autofocus value={q} onChange={(e) => { setQ(e.target.value); setIdx(0); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(i + 1, results.length - 1)); }
              else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
              else if (e.key === 'Enter' && results[idx]) { e.preventDefault(); go(results[idx].path); }
            }}
            placeholder="Search pages, settings, docs…" aria-label="Search pages" role="combobox" aria-expanded="true" aria-controls="cmdk-results"
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
          />
        </label>
        <ul id="cmdk-results" ref={listRef} role="listbox" className="max-h-[50vh] overflow-y-auto -mx-1 px-1">
          {results.length === 0 && <li className="py-8 text-center text-xs text-muted">No pages match “{q}”.</li>}
          {results.map((r, i) => (
            <li key={r.path} data-idx={i} role="option" aria-selected={i === idx}>
              <button type="button" onMouseEnter={() => setIdx(i)} onClick={() => go(r.path)}
                className={cn('w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left', i === idx ? 'bg-brand-soft' : 'hover:bg-subtle')}>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink truncate">{r.title}</span>
                  <span className="block text-[11px] font-mono text-muted truncate">{r.path}</span>
                </span>
                <span className="text-[10px] font-mono uppercase text-brand-ink shrink-0">{r.section}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between text-[11px] text-muted">
          <span className="flex items-center gap-1.5"><Kbd>↑</Kbd><Kbd>↓</Kbd> navigate <Kbd><CornerDownLeft className="w-3 h-3" /></Kbd> open</span>
          <span><Kbd>esc</Kbd> close</span>
        </div>
      </div>
    </Modal>
  );
}

/** Opens the palette with ⌘K / Ctrl+K. */
export function useCommandShortcut(setOpen: (v: boolean) => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(true); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);
}
