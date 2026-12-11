// Site-wide swipe support, mounted once in AppRoutes (no dependencies):
// Drag to swipe: any horizontal scroller marked data-drag-scroll can be dragged with the mouse,
// with a little momentum, then snaps as usual. Touch swiping and page scrolling stay native on the
// compositor thread (no non-passive wheel listener blocking scroll performance).
import { useEffect } from 'react';

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function useDragScroll() {
  useEffect(() => {
    let el: HTMLElement | null = null;
    let glidingEl: HTMLElement | null = null;
    let startX = 0, startLeft = 0, lastX = 0, lastT = 0, velocity = 0, moved = false, glide = 0, clearMoved = 0;

    const stopGlide = () => {
      cancelAnimationFrame(glide);
      glide = 0;
      if (glidingEl) {
        delete glidingEl.dataset.dragging;
        glidingEl = null;
      }
    };

    const onDown = (e: PointerEvent) => {
      window.clearTimeout(clearMoved);
      moved = false;
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      const target = e.target instanceof Element ? e.target : null;
      const t = target?.closest<HTMLElement>('[data-drag-scroll]');
      if (!t || t.scrollWidth <= t.clientWidth || target?.closest('input, textarea, select')) return;
      stopGlide();
      el = t;
      startX = lastX = e.clientX; startLeft = t.scrollLeft; lastT = performance.now(); velocity = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!el) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) { moved = true; el.dataset.dragging = 'true'; }
      const now = performance.now();
      velocity = (e.clientX - lastX) / Math.max(1, now - lastT);
      lastX = e.clientX; lastT = now;
      el.scrollLeft = startLeft - dx;
      e.preventDefault();
    };
    const onUp = () => {
      if (!el) return;
      const t = el;
      el = null;
      if (!moved) return;
      // Reset moved after the synchronous post-mouseup click check so releasing outside never leaves it stuck.
      clearMoved = window.setTimeout(() => { moved = false; }, 0);
      // A short glide in the swipe direction, then let CSS snapping settle it.
      let v = -velocity * 16;
      glidingEl = t;
      const tick = () => {
        t.scrollLeft += v;
        v *= 0.92;
        if (Math.abs(v) > 0.5 && !reduced()) glide = requestAnimationFrame(tick);
        else stopGlide();
      };
      glide = requestAnimationFrame(tick);
    };
    // Prevent native link/image dragging inside horizontal swipe tracks from aborting pointermove.
    const onDragStart = (e: DragEvent) => {
      if (e.target instanceof Element && e.target.closest('[data-drag-scroll]')) e.preventDefault();
    };
    // A drag must not also click the card or tab underneath.
    const onClick = (e: MouseEvent) => {
      if (moved && e.target instanceof Element && e.target.closest('[data-drag-scroll]')) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };

    document.addEventListener('pointerdown', onDown);
    document.addEventListener('dragstart', onDragStart);
    window.addEventListener('pointermove', onMove, { passive: false });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('dragstart', onDragStart);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.removeEventListener('click', onClick, true);
      window.clearTimeout(clearMoved);
      stopGlide();
      if (el) delete el.dataset.dragging;
    };
  }, []);
}

export function SmoothInteractions() {
  useDragScroll();
  return null;
}
