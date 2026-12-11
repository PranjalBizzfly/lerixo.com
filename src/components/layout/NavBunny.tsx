// Chibi emerald bunny that hops between the main nav items, plus the shared highlight pill and scan bar.
// Zero dependencies: React refs/state for measuring and phases, CSS keyframes/transitions for all motion
// (see the "Nav bunny companion" block in styles.css). Purely decorative: aria-hidden, pointer-events none.
// Nav items opt in with a data-nav-key attribute; `target` is the key the bunny should sit on.
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const BUNNY_W = 48;
const BUNNY_H = 32;
/** How far the bunny's feet sink onto the top edge of the nav pill (the pill's top padding is empty). */
const PERCH = 3;
// Keep in sync with the durations in the "Nav bunny companion" CSS block.
const HOP_MS = 300;
const LAND_MS = 180;

type Box = { left: number; top: number; width: number; height: number };
type Phase = 'idle' | 'hop' | 'land';

/** Side-view mint rabbit (faces right; the parent flips it). Two poses: sitting, and the stretched leap. */
function BunnySvg() {
  const fur = { fill: 'url(#wt-bunny-fur)', stroke: '#10b981', strokeWidth: 0.9 };
  const inner = { fill: '#ecfdf5', opacity: 0.85 };
  const eye = (cx: number, cy: number) => (
    <g className="wt-bunny-eyes"><circle cx={cx} cy={cy} r="1.35" fill="#064e3b" /><circle cx={cx + 0.45} cy={cy - 0.45} r="0.45" fill="#fff" /></g>
  );
  return (
    <svg width={BUNNY_W} height={BUNNY_H} viewBox="0 0 48 32" fill="none" className="wt-bunny-svg">
      <defs>
        <linearGradient id="wt-bunny-fur" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#a7f3d0" /><stop offset="0.55" stopColor="#6ee7b7" /><stop offset="1" stopColor="#34d399" /></linearGradient>
      </defs>
      {/* sitting pose */}
      <g className="wt-bunny-pose wt-bunny-pose-sit">
        <g className="wt-bunny-ear wt-bunny-ear-back"><ellipse cx="25.4" cy="6" rx="2.5" ry="6.6" transform="rotate(-18 25.4 6)" {...fur} /><ellipse cx="25.4" cy="6.5" rx="1" ry="4.6" transform="rotate(-18 25.4 6.5)" {...inner} /></g>
        <ellipse cx="13.6" cy="23" rx="2.8" ry="2.8" fill="#ecfdf5" stroke="#10b981" strokeWidth="0.8" />
        <ellipse cx="21.5" cy="24" rx="9.2" ry="7" {...fur} />
        <ellipse cx="17.5" cy="30.3" rx="5.2" ry="1.7" {...fur} />
        <g className="wt-bunny-ear wt-bunny-ear-front"><ellipse cx="29.6" cy="5.4" rx="2.6" ry="6.8" transform="rotate(-6 29.6 5.4)" {...fur} /><ellipse cx="29.6" cy="6" rx="1.1" ry="4.8" transform="rotate(-6 29.6 6)" {...inner} /></g>
        <ellipse cx="29.6" cy="15.6" rx="6.4" ry="5.5" {...fur} />
        <ellipse cx="29.4" cy="29.9" rx="3" ry="1.6" {...fur} />
        {eye(32, 14.4)}
        <ellipse cx="31" cy="17.4" rx="1.4" ry="0.8" fill="#fda4af" opacity="0.8" />
        <circle cx="35.8" cy="15.8" r="0.8" fill="#fb7185" />
      </g>
      {/* leaping pose */}
      <g className="wt-bunny-pose wt-bunny-pose-leap">
        <g className="wt-bunny-ear wt-bunny-ear-back"><ellipse cx="26" cy="5.6" rx="2.4" ry="7" transform="rotate(-62 30 9)" {...fur} /></g>
        <path d="M12 20.5c-4.6 1.6-8.4 4-11 6.6 3.4.9 8.6-.3 13.4-3.4z" {...fur} />
        <path d="M8.2 17.4c1.4-6.4 12.6-9.4 22.4-6.6 5.4 1.6 6.6 7.6 1.8 10.6-7.6 4.6-20.6 3.6-24.2-4z" {...fur} />
        <circle cx="7.6" cy="14.6" r="2.7" fill="#ecfdf5" stroke="#10b981" strokeWidth="0.8" />
        <g className="wt-bunny-ear wt-bunny-ear-front"><ellipse cx="29" cy="4.8" rx="2.6" ry="7.4" transform="rotate(-52 32 9)" {...fur} /><ellipse cx="29" cy="5.4" rx="1.1" ry="5.2" transform="rotate(-52 32 9.6)" {...inner} /></g>
        <ellipse cx="36.4" cy="12.2" rx="6.6" ry="5.4" transform="rotate(-8 36.4 12.2)" {...fur} />
        <ellipse cx="42.6" cy="19.6" rx="3.4" ry="1.6" transform="rotate(28 42.6 19.6)" {...fur} />
        {eye(38.8, 10.8)}
        <ellipse cx="38.4" cy="14.2" rx="1.4" ry="0.8" fill="#fda4af" opacity="0.8" />
        <circle cx="42.6" cy="11.8" r="0.8" fill="#fb7185" />
      </g>
    </svg>
  );
}

export function NavBunny({ navRef, target }: { navRef: RefObject<HTMLElement | null>; target: string | null }) {
  const [box, setBox] = useState<Box | null>(null);
  const [visible, setVisible] = useState(false);
  const [x, setX] = useState<number | null>(null);
  const [top, setTop] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [phase, setPhase] = useState<Phase>('idle');
  const [hopId, setHopId] = useState(0);
  const [ready, setReady] = useState(false);
  const xRef = useRef<number | null>(null);
  const timers = useRef<number[]>([]);
  // While airborne, new targets don't restart the arc (that would snap it to the ground mid-air);
  // the slide retargets smoothly and one more hop is chained when this one ends.
  const airborne = useRef(false);
  const pending = useRef(false);

  const measure = useCallback((key: string | null): Box | null => {
    const nav = navRef.current;
    if (!nav) return null;
    const el = key
      ? nav.querySelector<HTMLElement>(`[data-nav-key="${CSS.escape(key)}"]`)
      : nav.querySelector<HTMLElement>('[data-nav-key]');
    if (!el) return null;
    const n = nav.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    // Hidden nav (narrow screen, not laid out yet): don't place anything; a later re-measure will.
    if (r.width === 0 || n.width === 0) return null;
    return { left: r.left - n.left, top: r.top - n.top, width: r.width, height: r.height };
  }, [navRef]);

  /** Place everything on the target; hop there when `animate` and the bunny actually moves. */
  const sync = useCallback((animate: boolean) => {
    const b = measure(target);
    // No target (a page outside the main nav): keep the bunny where it is, fade the pill and bar out.
    const anchor = b ?? (xRef.current === null ? measure(null) : null);
    setVisible(Boolean(b));
    if (b) setBox(b);
    if (!anchor) return;
    const nextX = Math.round(anchor.left + anchor.width / 2 - BUNNY_W / 2);
    setTop(Math.round(anchor.top + PERCH - BUNNY_H));
    const prev = xRef.current;
    xRef.current = nextX;
    setX(nextX);
    if (!animate || prev === null || Math.abs(nextX - prev) < 2) return;
    setDir(nextX < prev ? -1 : 1);
    if (airborne.current) { pending.current = true; return; }
    const hop = () => {
      airborne.current = true;
      pending.current = false;
      timers.current.forEach(clearTimeout);
      setHopId((h) => h + 1);
      setPhase('hop');
      timers.current = [window.setTimeout(() => {
        if (pending.current) { hop(); return; }
        airborne.current = false;
        setPhase('land');
        timers.current = [window.setTimeout(() => setPhase('idle'), LAND_MS)];
      }, HOP_MS)];
    };
    hop();
  }, [measure, target]);

  useIsoLayoutEffect(() => { sync(true); }, [sync]);

  // Enable transitions only after the first placement, so the bunny doesn't slide in from the left edge.
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Re-measure (without hopping) when the nav or its items change size: resize, fonts loading, etc.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || typeof ResizeObserver === 'undefined') return;
    const resync = () => sync(false);
    const ro = new ResizeObserver(resync);
    ro.observe(nav);
    nav.querySelectorAll('[data-nav-key]').forEach((el) => ro.observe(el));
    window.addEventListener('resize', resync);
    document.fonts?.ready.then(resync).catch(() => {});
    return () => { ro.disconnect(); window.removeEventListener('resize', resync); };
  }, [navRef, sync]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const pill = box && { transform: `translateX(${box.left}px)`, top: box.top, width: box.width, height: box.height };
  const bar = box && { transform: `translateX(${box.left + 12}px)`, top: box.top + box.height - 4, width: Math.max(box.width - 24, 8) };

  return (
    <>
      <span aria-hidden className="wt-nav-pill" data-ready={ready} data-on={visible} style={pill ?? undefined} />
      <span aria-hidden className="wt-nav-bar" data-ready={ready} data-on={visible} style={bar ?? undefined} />
      {x !== null && (
        <span aria-hidden className="wt-bunny" data-ready={ready} style={{ transform: `translateX(${x}px)`, top }}>
          <span className="wt-bunny-dir" style={{ transform: `scaleX(${dir})` }}>
            {phase === 'hop' && (
              <svg key={`trail-${hopId}`} className="wt-bunny-trail" viewBox="0 0 34 22" aria-hidden>
                <path d="M2 21C6 9 15 4 30 9" /><path d="M9 21C12 13 18 10 28 13" />
              </svg>
            )}
            <span key={hopId} className="wt-bunny-body" data-phase={phase}><BunnySvg /></span>
          </span>
        </span>
      )}
    </>
  );
}
