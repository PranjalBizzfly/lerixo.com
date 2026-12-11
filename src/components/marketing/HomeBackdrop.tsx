// Moving background for the home page only. Layers, back to front:
// rotating conic aurora, drifting glow blobs, panning grid, a pulsing "site map" constellation,
// floating outlined shapes, rising particles, shooting stars, a scan sweep and a spotlight that
// follows the cursor. CSS animations on transform/opacity only; fixed behind the content and
// decorative. Static (no motion, no spotlight) under prefers-reduced-motion.
// Styles: the "Home moving background" block in styles.css.
import { useEffect, useRef } from 'react';

// Deterministic layouts (no Math.random, so server and client render the same markup).
const PARTICLES = Array.from({ length: 6 }, (_, i) => ({
  left: (i * 19 + 11) % 92,
  size: 2 + (i % 2),
  delay: -((i * 2.7) % 16),
  duration: 18 + (i % 3) * 4,
  drift: ((i % 3) - 1) * 14,
}));

const SHAPES = [
  { kind: 'ring', left: '8%', top: '22%', size: 64, dur: 24, delay: 0 },
  { kind: 'square', left: '84%', top: '16%', size: 42, dur: 28, delay: -6 },
  { kind: 'hex', left: '74%', top: '64%', size: 58, dur: 30, delay: -12 },
  { kind: 'ring', left: '18%', top: '74%', size: 38, dur: 22, delay: -4 },
];

// Constellation: nodes (in a 1000×600 box) and the links between them.
const NODES = [[90, 120], [260, 70], [400, 180], [560, 90], [720, 160], [880, 80], [160, 330], [340, 400], [520, 300], [690, 390], [860, 320], [250, 540], [600, 520], [930, 500]];
const LINKS = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 6], [2, 7], [6, 7], [7, 8], [3, 8], [8, 9], [4, 9], [9, 10], [5, 10], [7, 11], [9, 12], [10, 13], [11, 12]];

function Shape({ kind, size }: { kind: string; size: number }) {
  if (kind === 'ring') return <svg width={size} height={size} viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" /><circle cx="20" cy="20" r="10" className="wt-bd-shape-inner" /></svg>;
  if (kind === 'square') return <svg width={size} height={size} viewBox="0 0 40 40"><rect x="5" y="5" width="30" height="30" rx="8" /></svg>;
  return <svg width={size} height={size} viewBox="0 0 40 40"><path d="M20 3 35 11.5v17L20 37 5 28.5v-17z" /></svg>;
}

export function HomeBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  // Spotlight that eases toward the cursor (compositor-only transform on a single leaf layer).
  useEffect(() => {
    const el = ref.current;
    const spot = spotRef.current;
    if (!el || !spot || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || !window.matchMedia?.('(pointer: fine)').matches) return;
    let tx = window.innerWidth / 2, ty = window.innerHeight / 3, x = tx, y = ty, frame = 0;
    const loop = () => {
      x += (tx - x) * 0.14; y += (ty - y) * 0.14;
      spot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      if (spot.dataset.spot !== 'on') spot.dataset.spot = 'on';
      if (!frame) frame = requestAnimationFrame(loop);
    };
    const onLeave = () => { spot.dataset.spot = 'off'; };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="wt-bd pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="wt-bd-blob wt-bd-blob-a" />
      <div className="wt-bd-blob wt-bd-blob-b" />
      <div className="wt-bd-grid" />

      <svg className="wt-bd-net" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
        {LINKS.map(([a, b], i) => (
          <line key={i} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} className="wt-bd-link" />
        ))}
        {NODES.map(([cx, cy], i) => (
          <g key={i} className="wt-bd-node">
            <circle cx={cx} cy={cy} r="9" className="wt-bd-node-halo" />
            <circle cx={cx} cy={cy} r="3" className="wt-bd-node-core" />
          </g>
        ))}
      </svg>

      {SHAPES.map((s, i) => (
        <span key={i} className="wt-bd-shape" style={{ left: s.left, top: s.top, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }}>
          <Shape kind={s.kind} size={s.size} />
        </span>
      ))}

      {PARTICLES.map((p, i) => (
        <span key={i} className="wt-bd-dot"
          style={{ left: `${p.left}%`, width: p.size, height: p.size, animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`, ['--drift' as string]: `${p.drift}px` }} />
      ))}

      <div ref={spotRef} className="wt-bd-spot" />
      <div className="wt-bd-vignette" />
    </div>
  );
}
