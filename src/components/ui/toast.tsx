import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { cn } from '../../lib/cn';

// Kept free of framer-motion so it can live in the entry bundle.
type Toast = { id: number; tone: 'success' | 'error' | 'info'; text: ReactNode };
const ToastCtx = createContext<(t: Omit<Toast, 'id'>) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const dismiss = useCallback((id: number) => setToasts((all) => all.filter((x) => x.id !== id)), []);
  const push = useCallback((t: Omit<Toast, 'id'>) => {
    const id = Date.now() + Math.random();
    setToasts((all) => [...all.slice(-2), { ...t, id }]);
    setTimeout(() => dismiss(id), 5000);
  }, [dismiss]);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div aria-live="polite" className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[70] flex flex-col items-center gap-2 w-[min(92vw,420px)] pointer-events-none">
        {toasts.map((t) => (
          <div key={t.id} role={t.tone === 'error' ? 'alert' : 'status'}
            className={cn('wt-toast pointer-events-auto w-full px-4 py-3 rounded-2xl shadow-xl border text-[13px] flex items-start gap-2.5 bg-surface text-ink',
              t.tone === 'error' ? 'border-rose-300 dark:border-rose-400/40' : t.tone === 'success' ? 'border-emerald-300 dark:border-emerald-400/40' : 'border-line')}>
            {t.tone === 'error' ? <AlertTriangle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" /> : t.tone === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> : <Info className="w-4 h-4 text-brand-ink mt-0.5 shrink-0" />}
            <div className="flex-1 min-w-0">{t.text}</div>
            <button type="button" aria-label="Dismiss" onClick={() => dismiss(t.id)} className="text-muted hover:text-ink"><X className="w-3.5 h-3.5" /></button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
