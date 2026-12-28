// Shared highlight pill and scan bar that slide between the main nav items. Decorative: aria-hidden, no pointer events.
// Nav items opt in with a data-nav-key attribute; `target` is the key to highlight.
import { useCallback, useEffect, useLayoutEffect, useState, type RefObject } from 'react';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

type Box = { left: number; top: number; width: number; height: number };

export function NavHighlight({ navRef, target }: { navRef: RefObject<HTMLElement | null>; target: string | null }) {
  const [box, setBox] = useState<Box | null>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  const sync = useCallback(() => {
    const nav = navRef.current;
    const el = target ? nav?.querySelector<HTMLElement>(`[data-nav-key="${CSS.escape(target)}"]`) : null;
    const n = nav?.getBoundingClientRect(), r = el?.getBoundingClientRect();
    // No target (a page outside the main nav) or a hidden nav (narrow screen): fade out and stay put.
    if (!n?.width || !r?.width) { setVisible(false); return; }
    setBox({ left: r.left - n.left, top: r.top - n.top, width: r.width, height: r.height });
    setVisible(true);
  }, [navRef, target]);

  useIsoLayoutEffect(() => { sync(); }, [sync]);

  // Enable transitions only after the first placement, so nothing slides in from the left edge.
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Re-measure when the nav or its items change size: resize, fonts loading, etc.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(sync);
    ro.observe(nav);
    nav.querySelectorAll('[data-nav-key]').forEach((el) => ro.observe(el));
    window.addEventListener('resize', sync);
    document.fonts?.ready.then(sync).catch(() => {});
    return () => { ro.disconnect(); window.removeEventListener('resize', sync); };
  }, [navRef, sync]);

  if (!box) return null;
  return (
    <>
      <span aria-hidden className="wt-nav-pill" data-ready={ready} data-on={visible} style={{ transform: `translateX(${box.left}px)`, top: box.top, width: box.width, height: box.height }} />
      <span aria-hidden className="wt-nav-bar" data-ready={ready} data-on={visible} style={{ transform: `translateX(${box.left + 12}px)`, top: box.top + box.height - 4, width: Math.max(box.width - 24, 8) }} />
    </>
  );
}
