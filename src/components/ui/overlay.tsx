import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../../lib/cn';

/** Locks body scroll, closes on Escape, keeps focus inside, and restores focus on close. */
function useDialog(open: boolean, onClose: () => void, ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => {
      const el = ref.current?.querySelector<HTMLElement>('[data-autofocus], input, select, textarea, button:not([data-close])');
      (el ?? ref.current)?.focus();
    }, 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && ref.current) {
        const items = ref.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [open, onClose, ref]);
}

export function Modal({ open, onClose, title, description, children, footer, size = 'md' }: {
  open: boolean; onClose: () => void; title: ReactNode; description?: ReactNode; children?: ReactNode; footer?: ReactNode; size?: 'sm' | 'md' | 'lg';
}) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(open, onClose, ref);
  if (typeof document === 'undefined') return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <motion.div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            ref={ref} role="dialog" aria-modal="true" aria-label={typeof title === 'string' ? title : undefined} tabIndex={-1}
            initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.98 }} transition={{ duration: 0.18 }}
            className={cn('relative w-full bg-surface border border-line shadow-2xl rounded-t-3xl sm:rounded-3xl max-h-[90vh] flex flex-col focus:outline-none',
              size === 'sm' ? 'sm:max-w-sm' : size === 'lg' ? 'sm:max-w-2xl' : 'sm:max-w-md')}
          >
            <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-3">
              <div>
                <h2 className="text-lg font-bold text-ink">{title}</h2>
                {description && <p className="text-xs text-muted mt-0.5">{description}</p>}
              </div>
              <button data-close type="button" onClick={onClose} aria-label="Close" className="p-1.5 rounded-full text-muted hover:text-ink hover:bg-subtle"><X className="w-4 h-4" /></button>
            </div>
            <div className="px-6 pb-4 overflow-y-auto">{children}</div>
            {footer && <div className="px-6 py-4 border-t border-line flex flex-wrap justify-end gap-2">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function Drawer({ open, onClose, title, children, side = 'right' }: { open: boolean; onClose: () => void; title: ReactNode; children: ReactNode; side?: 'left' | 'right' }) {
  const ref = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useDialog(open, onClose, ref);

  // Swipe toward the edge it came from to close (vertical scrolling inside stays native).
  useEffect(() => {
    if (!open) return;
    const el = panelRef.current;
    if (!el) return;
    const dir = side === 'right' ? 1 : -1;
    let active = false;
    let source: 'touch' | 'pointer' | null = null;
    let locked: 'x' | 'y' | null = null;
    let startX = 0, startY = 0, lastX = 0, lastT = 0, velocity = 0, offset = 0, suppressClick = false;
    let clearClick = 0;

    const resetTransform = (animate: boolean) => {
      el.style.transition = animate ? 'transform 200ms cubic-bezier(.22, 1, .36, 1)' : '';
      el.style.transform = '';
    };

    const begin = (x: number, y: number, kind: 'touch' | 'pointer') => {
      active = true;
      source = kind;
      locked = null;
      offset = 0;
      velocity = 0;
      startX = lastX = x;
      startY = y;
      lastT = performance.now();
    };

    const move = (x: number, y: number, cancelable: boolean, prevent: () => void) => {
      if (!active) return;
      const dx = x - startX;
      const dy = y - startY;
      if (!locked) {
        if (Math.hypot(dx, dy) < 8) return;
        locked = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        if (locked === 'y') { active = false; source = null; return; }
        el.style.transition = 'none';
      }
      const now = performance.now();
      velocity = (x - lastX) / Math.max(1, now - lastT);
      lastX = x;
      lastT = now;
      const along = dx * dir;
      offset = along >= 0 ? along : along * 0.08;
      el.style.transform = `translate3d(${offset * dir}px, 0, 0)`;
      if (cancelable) prevent();
    };

    const finish = () => {
      if (!active) return;
      active = false;
      source = null;
      if (locked !== 'x') return;
      suppressClick = true;
      window.clearTimeout(clearClick);
      clearClick = window.setTimeout(() => { suppressClick = false; }, 0);
      const flick = performance.now() - lastT < 80 && velocity * dir > 0.45;
      if (offset > 80 || flick) {
        onCloseRef.current();
      } else {
        resetTransform(true);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1 || !el.contains(e.target as Node)) return;
      begin(e.touches[0].clientX, e.touches[0].clientY, 'touch');
    };
    const onTouchMove = (e: TouchEvent) => {
      if (source !== 'touch' || e.touches.length !== 1) return;
      move(e.touches[0].clientX, e.touches[0].clientY, e.cancelable, () => e.preventDefault());
    };
    const onTouchEnd = () => { if (source === 'touch') finish(); };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (!el.contains(e.target as Node)) return;
      begin(e.clientX, e.clientY, 'pointer');
    };
    const onMove = (e: PointerEvent) => {
      if (source !== 'pointer' || e.pointerType === 'touch') return;
      move(e.clientX, e.clientY, e.cancelable, () => e.preventDefault());
    };
    const onUp = (e: PointerEvent) => {
      if (source === 'pointer' && e.pointerType !== 'touch') finish();
    };

    const onDragStart = (e: DragEvent) => {
      if (el.contains(e.target as Node)) e.preventDefault();
    };

    const onClick = (e: MouseEvent) => {
      if (suppressClick && el.contains(e.target as Node)) {
        e.preventDefault();
        e.stopPropagation();
        suppressClick = false;
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchcancel', onTouchEnd);
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('dragstart', onDragStart);
    window.addEventListener('pointermove', onMove, { passive: false });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    document.addEventListener('click', onClick, true);
    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('dragstart', onDragStart);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.removeEventListener('click', onClick, true);
      window.clearTimeout(clearClick);
    };
  }, [open, side]);

  if (typeof document === 'undefined') return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div key="drawer-root" className="fixed inset-0 z-[60]" exit={{ opacity: 0, transition: { duration: 0.22 } }}>
          <motion.div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            ref={ref} role="dialog" aria-modal="true" aria-label={typeof title === 'string' ? title : 'Panel'} tabIndex={-1}
            initial={{ x: side === 'right' ? '100%' : '-100%' }} animate={{ x: 0 }} exit={{ x: side === 'right' ? '100%' : '-100%' }} transition={{ type: 'tween', duration: 0.22 }}
            className={cn('absolute top-0 bottom-0 w-[min(88vw,340px)] focus:outline-none', side === 'right' ? 'right-0' : 'left-0')}
          >
            <aside
              ref={panelRef}
              className={cn('h-full w-full bg-surface border-line shadow-2xl flex flex-col touch-pan-y', side === 'right' ? 'border-l' : 'border-r')}
            >
              <div className="flex items-center justify-between px-4 h-16 border-b border-line shrink-0">
                <div className="font-bold text-ink">{title}</div>
                <button data-close type="button" onClick={onClose} aria-label="Close" className="p-1.5 rounded-full text-muted hover:text-ink hover:bg-subtle"><X className="w-4 h-4" /></button>
              </div>
              <div className="flex-1 overflow-y-auto">{children}</div>
            </aside>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
