// "Laser Inspection Portal": a 3-stage illustration for the home page.
// Left: a website with issue badges streams into the centre. Centre: a tilted 3D glass scan gate with a
// sweeping laser, sparks and a sonar ring. Right: a sample Audit Report card with a score ring.
// Sample data only, and labelled as such. Native React state/refs + CSS keyframes (styles: the
// "Laser inspection portal" block in styles.css). Static under prefers-reduced-motion.
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { MODULES } from '../../content/catalog';
import { cn } from '../../lib/cn';

const SCORE = 99;
const R = 42;
const CIRC = 2 * Math.PI * R;

const ISSUES = [
  { label: '404 Broken Link', tone: 'coral', cls: 'lp-badge-1' },
  { label: 'Slow LCP 3.2 s', tone: 'amber', cls: 'lp-badge-2' },
  { label: 'Leaked API Key', tone: 'coral', cls: 'lp-badge-3' },
];

const reducedMotion = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Score that counts up to 99, holds, and starts again (one loop every 7 s) via direct DOM refs (no React re-renders). */
function useLoopingScore(run: boolean, numRef: React.RefObject<HTMLElement | null>, ringRef: React.RefObject<SVGCircleElement | null>) {
  useEffect(() => {
    const apply = (val: number) => {
      if (numRef.current) numRef.current.textContent = String(val);
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(CIRC * (1 - val / 100));
    };
    if (!run || reducedMotion()) { apply(SCORE); return; }
    let frame = 0;
    let last = -1;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) % 7000;
      const p = Math.min(1, t / 1800);
      const next = Math.round(SCORE * (1 - Math.pow(1 - p, 3)));
      if (next !== last) { last = next; apply(next); }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, numRef, ringRef]);
}

export function LaserPortal() {
  const navigate = useNavigate();
  const rootRef = useRef<HTMLDivElement>(null);
  const gateRef = useRef<HTMLDivElement>(null);
  const scoreNumRef = useRef<HTMLElement>(null);
  const scoreRingRef = useRef<SVGCircleElement>(null);
  const [visible, setVisible] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const burstTimer = useRef(0);
  useLoopingScore(visible, scoreNumRef, scoreRingRef);

  // Only animate the score while the section is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => () => window.clearTimeout(burstTimer.current), []);

  const burst = useCallback(() => {
    setBurstKey((k) => k + 1);
    const el = rootRef.current;
    if (!el) return;
    el.dataset.burst = 'on';
    window.clearTimeout(burstTimer.current);
    burstTimer.current = window.setTimeout(() => { el.dataset.burst = 'off'; }, 900);
  }, []);

  // Tilt the gate toward the cursor (CSS variables, eased by a CSS transition).
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || reducedMotion()) return;
    const g = gateRef.current;
    if (!g) return;
    const r = g.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / r.width;
    const y = (e.clientY - (r.top + r.height / 2)) / r.height;
    g.style.setProperty('--tilt-y', `${(-18 + x * 16).toFixed(1)}deg`);
    g.style.setProperty('--tilt-x', `${(-y * 12).toFixed(1)}deg`);
  };
  const onLeave = () => { gateRef.current?.style.removeProperty('--tilt-y'); gateRef.current?.style.removeProperty('--tilt-x'); };

  const tryQuickCheck = () => {
    burst();
    if (reducedMotion()) navigate('/tools/quick-check');
    else window.setTimeout(() => navigate('/tools/quick-check'), 650);
  };

  return (
    <div ref={rootRef} className={cn('lp', !visible && 'is-paused')} data-burst="off">
      <div className="lp-aura" aria-hidden />
      <div className="lp-stage" aria-hidden>
        {/* ---------------- Left: incoming website and issue stream */}
        <div className="lp-site">
          <div className="lp-card lp-browser">
            <div className="lp-browser-bar"><i /><i /><i /><span>https://your-site.com</span></div>
            <div className="lp-skel">
              <b className="w-3/5" /><b className="w-full lp-skel-hero" /><b className="w-4/5" /><b className="w-2/3" />
              <div className="lp-skel-row"><b /><b /><b /></div>
            </div>
          </div>
          {ISSUES.map((i) => <span key={i.label} className={cn('lp-badge', `lp-badge-${i.tone}`, i.cls)}>{i.label}</span>)}
        </div>

        <div className="lp-lane lp-lane-in">
          <span className="lp-lane-line" />
          {[0, 1, 2].map((n) => <span key={n} className={cn('lp-packet lp-packet-bad', n === 1 && 'is-amber')} style={{ animationDelay: `${n * 0.8}s` }} />)}
          {[0, 1].map((n) => <span key={`a${n}`} className="lp-chevron" style={{ animationDelay: `${n * 1.2}s` }}>›</span>)}
        </div>

        {/* ---------------- Centre: 3D laser scan gate */}
        <div className="lp-gate-wrap" onPointerMove={onMove} onPointerLeave={onLeave}>
          <div ref={gateRef} className="lp-gate" onClick={burst}>
            <div className="lp-gate-back" />
            <div className="lp-gate-face">
              <div className="lp-gate-grid" />
              <div className="lp-laser" />
              <span className="lp-gate-tag">Scan Gate</span>
              <ShieldCheck className="lp-gate-icon" />
            </div>
            <div className="lp-sparks">{Array.from({ length: 10 }, (_, n) => <i key={n} style={{ ['--a' as string]: `${n * 36}deg`, animationDelay: `${(n % 5) * 0.32}s` }} />)}</div>
          </div>
          <span className="lp-sonar" />
          <span key={burstKey} className={cn('lp-burst', burstKey > 0 && 'is-on')} />
        </div>

        <div className="lp-lane lp-lane-out">
          <span className="lp-lane-line" />
          {[0, 1, 2].map((n) => <span key={n} className="lp-packet lp-packet-good" style={{ animationDelay: `${0.4 + n * 0.8}s` }}>✓</span>)}
          {[0, 1].map((n) => <span key={`a${n}`} className="lp-chevron" style={{ animationDelay: `${0.6 + n * 1.2}s` }}>›</span>)}
        </div>

        {/* ---------------- Right: verified audit report */}
        <div className="lp-card lp-report">
          <div className="lp-report-head"><span>Audit Report</span><em>Sample</em></div>
          <div className="lp-ring">
            <svg viewBox="0 0 100 100">
              <defs>
                <linearGradient id="lp-ring-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#34d399" /><stop offset="1" stopColor="#059669" /></linearGradient>
              </defs>
              <circle cx="50" cy="50" r={R} className="lp-ring-track" />
              <circle ref={scoreRingRef} cx="50" cy="50" r={R} className="lp-ring-fill" strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - SCORE / 100)} />
            </svg>
            <div className="lp-ring-num"><b ref={scoreNumRef}>{SCORE}</b><small>/ 100</small></div>
          </div>
          <ul className="lp-report-rows">
            <li><CheckCircle2 /><b>0</b> Critical Issues</li>
            <li><CheckCircle2 /><b>{MODULES.length}</b> Audit Modules OK</li>
          </ul>
        </div>
      </div>

      <div className="lp-foot">
        <button type="button" onClick={tryQuickCheck} className="lp-cta">Try Quick Check <ArrowRight className="w-4 h-4" /></button>
        <p>Illustration with sample data. A real audit lists the issues found on your own pages.</p>
      </div>
    </div>
  );
}
