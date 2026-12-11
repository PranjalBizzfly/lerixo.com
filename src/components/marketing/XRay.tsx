// Website X-Ray: an animated ILLUSTRATION of how an inspection works.
// Rendered ONCE on the site — the home page (/) — as its signature centrepiece. Do not reuse it on other pages.
// Everything shown (page, markers, findings, score) is sample data and is labelled as such.
// It never reads or displays real scan results.
//
// Performance: plain CSS/SVG animations, autoplay only while on screen and the tab is visible,
// no 3D or particles on small / low-power devices, static under prefers-reduced-motion.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { FileText, Globe, Lock, Pause, Play, ScanLine } from 'lucide-react';
import { cn } from '../../lib/cn';

type XRayFocus = 'all' | 'links' | 'images' | 'structure' | 'meta' | 'security' | 'performance' | 'tracking' | 'dns' | 'a11y';
type Sev = 'critical' | 'major' | 'warning' | 'notice' | 'suggestion' | 'passed';

export const XRAY_STAGES = [
  { id: 'load', label: 'Load page', ms: 2000, text: 'Website Tester fetches the page. Most modules read the page’s HTML directly. The optional Live Browser module opens it in a real Chromium browser.' },
  { id: 'scan', label: 'Scan', ms: 2300, text: 'The page is parsed into its parts: headings, links, images, scripts, metadata and response headers.' },
  { id: 'mark', label: 'Inspect elements', ms: 2900, text: 'Each module checks the parts it owns: links for broken targets, images for alt text and weight, headings and tags for SEO.' },
  { id: 'xray', label: 'X-ray view', ms: 2900, text: 'What sits behind the visible page: its structure, security headers, the TLS certificate and DNS email records.' },
  { id: 'find', label: 'Findings', ms: 3000, text: 'Every problem becomes an issue tagged with one of five severity levels: critical, major, warning, notice or suggestion.' },
  { id: 'report', label: 'Report', ms: 3400, text: 'Issues roll up into a health score and a report you can share, or export as PDF, JSON or CSV.' },
] as const;

const SEV: Record<Sev, { label: string; dot: string; text: string; ring: string }> = {
  critical: { label: 'Critical', dot: 'bg-rose-500', text: 'text-rose-300', ring: 'border-rose-400/50' },
  major: { label: 'Major', dot: 'bg-orange-500', text: 'text-orange-300', ring: 'border-orange-400/50' },
  warning: { label: 'Warning', dot: 'bg-amber-400', text: 'text-amber-200', ring: 'border-amber-300/50' },
  notice: { label: 'Notice', dot: 'bg-sky-400', text: 'text-sky-200', ring: 'border-sky-300/50' },
  suggestion: { label: 'Suggestion', dot: 'bg-emerald-300', text: 'text-emerald-200', ring: 'border-emerald-300/40' },
  passed: { label: 'Passed', dot: 'bg-brand', text: 'text-emerald-300', ring: 'border-brand/50' },
};
const SEV_ORDER: Sev[] = ['critical', 'major', 'warning', 'notice', 'suggestion', 'passed'];
const PENALTY: Record<Sev, number> = { critical: 15, major: 8, warning: 4, notice: 2, suggestion: 1, passed: 0 };

// Sample page layout, in % of the page area (16:10).
type Box = { x: number; y: number; w: number; h: number };
const EL: Record<string, Box> = {
  nav: { x: 3, y: 3, w: 94, h: 8 },
  h1: { x: 6, y: 17, w: 48, h: 9 },
  p1: { x: 6, y: 29, w: 44, h: 3 },
  p2: { x: 6, y: 34, w: 36, h: 3 },
  cta: { x: 6, y: 42, w: 15, h: 7 },
  img: { x: 60, y: 16, w: 34, h: 33 },
  c1: { x: 6, y: 56, w: 27, h: 24 },
  c2: { x: 36.5, y: 56, w: 27, h: 24 },
  c3: { x: 67, y: 56, w: 27, h: 24 },
  foot: { x: 3, y: 86, w: 94, h: 10 },
};

/** Sample markers. `hidden` ones live beneath the page and appear in the X-ray view. */
const MARKERS: { id: string; el?: string; at: [number, number]; text: string; sev: Sev; focus: XRayFocus[]; hidden?: boolean }[] = [
  { id: 'links', el: 'nav', at: [74, 7], text: '14 links checked', sev: 'passed', focus: ['links', 'structure'] },
  { id: 'cta', el: 'cta', at: [23, 45.5], text: 'Link returns 404', sev: 'critical', focus: ['links'] },
  { id: 'h1', el: 'h1', at: [40, 15], text: 'One H1 found', sev: 'passed', focus: ['meta', 'structure'] },
  { id: 'alt', el: 'img', at: [64, 22], text: 'Image has no alt text', sev: 'warning', focus: ['images', 'a11y'] },
  { id: 'lcp', el: 'img', at: [76, 46], text: 'LCP 3.4 s', sev: 'warning', focus: ['performance'] },
  { id: 'weight', el: 'c2', at: [50, 60], text: '1.8 MB image', sev: 'major', focus: ['images', 'performance'] },
  { id: 'label', el: 'c3', at: [80, 76], text: 'Field has no label', sev: 'suggestion', focus: ['a11y'] },
  { id: 'pixel', el: 'foot', at: [30, 91], text: 'GA4 tag detected', sev: 'passed', focus: ['tracking'] },
  { id: 'meta', at: [3, 22], text: 'No meta description', sev: 'notice', focus: ['meta'], hidden: true },
  { id: 'csp', at: [97, 22], text: 'No Content-Security-Policy', sev: 'warning', focus: ['security'], hidden: true },
  { id: 'tls', at: [97, 86], text: 'TLS 1.3 · cert valid 212 days', sev: 'passed', focus: ['security'], hidden: true },
  { id: 'dmarc', at: [3, 86], text: 'DMARC record missing', sev: 'major', focus: ['dns'], hidden: true },
];

// DOM tree drawn in the X-ray view (viewBox 160 x 100).
const NODES: { id: string; x: number; y: number; label: string; parent?: string }[] = [
  { id: 'html', x: 80, y: 12, label: 'html' },
  { id: 'head', x: 46, y: 32, label: 'head', parent: 'html' },
  { id: 'body', x: 114, y: 32, label: 'body', parent: 'html' },
  { id: 'title', x: 30, y: 52, label: 'title', parent: 'head' },
  { id: 'meta', x: 56, y: 52, label: 'meta', parent: 'head' },
  { id: 'nav', x: 88, y: 52, label: 'nav', parent: 'body' },
  { id: 'main', x: 114, y: 52, label: 'main', parent: 'body' },
  { id: 'footer', x: 140, y: 52, label: 'footer', parent: 'body' },
  { id: 'a', x: 80, y: 72, label: 'a ×14', parent: 'nav' },
  { id: 'h1', x: 102, y: 72, label: 'h1', parent: 'main' },
  { id: 'img', x: 122, y: 72, label: 'img ×4', parent: 'main' },
  { id: 'script', x: 144, y: 72, label: 'script', parent: 'footer' },
];
const PARTICLES = [[12, 80], [28, 60], [44, 88], [62, 70], [78, 84], [96, 66], [118, 90], [136, 74], [150, 58]];

const matches = (focus: XRayFocus, f: XRayFocus[]) => focus === 'all' || f.includes(focus);

function useLowPower() {
  const [low, setLow] = useState(false);
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const small = window.matchMedia('(max-width: 767px)').matches;
    setLow(small || !!nav.connection?.saveData || (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4);
  }, []);
  return low;
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduce(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduce;
}

const pct = (b: Box): CSSProperties => ({ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` });

export function WebsiteXRay({ className }: { className?: string }) {
  const focus: XRayFocus = 'all';
  const rootRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const lowPower = useLowPower();
  const [stage, setStage] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  // Reduced motion: no autoplay; start on the most informative frame.
  useEffect(() => { if (reduce) { setUserPaused(true); setStage(4); } }, [reduce]);

  // Only run while visible on screen and in a visible tab.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const vis = () => setTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', vis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, []);

  const isStatic = userPaused || reduce;
  const running = !isStatic && onScreen && tabVisible;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStage((s) => (s + 1) % XRAY_STAGES.length), XRAY_STAGES[stage].ms);
    return () => clearTimeout(t);
  }, [running, stage]);

  const xray = stage >= 3;
  const markers = useMemo(() => MARKERS.filter((m) => matches(focus, m.focus)), [focus]);
  const findings = useMemo(() => [...markers].sort((a, b) => SEV_ORDER.indexOf(a.sev) - SEV_ORDER.indexOf(b.sev)), [markers]);
  const score = Math.max(0, 100 - markers.reduce((n, m) => n + PENALTY[m.sev], 0));
  const counts = SEV_ORDER.slice(0, 5).map((s) => ({ s, n: markers.filter((m) => m.sev === s).length }));
  const visibleMarkers = markers.filter((m) => !m.hidden && stage === 2);
  const hiddenMarkers = markers.filter((m) => m.hidden && stage === 3);
  const highlighted = new Set(stage === 2 ? markers.filter((m) => m.el).map((m) => m.el!) : []);
  const fx = !lowPower && !reduce; // particles, tilt, layered ghost panel
  const select = (i: number) => { setStage(i); setUserPaused(true); };

  const browser = (
    <div className={cn('relative', fx && 'xr-tilt')}>
      {fx && <div aria-hidden className="absolute inset-0 translate-x-4 -translate-y-4 rounded-2xl border border-brand/15 bg-brand/[0.03]" />}
      <div className="relative rounded-2xl border border-line bg-[#0A0F0D] shadow-[0_30px_80px_-30px_rgb(16_185_129/0.35)] overflow-hidden">
        {/* chrome */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-white/10 bg-white/[0.03]">
          <span className="flex gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-white/15" /><i className="w-2.5 h-2.5 rounded-full bg-white/15" /><i className="w-2.5 h-2.5 rounded-full bg-white/15" /></span>
          <div className="flex-1 min-w-0 h-6 rounded-md bg-black/40 border border-white/10 flex items-center gap-1.5 px-2 text-[10px] sm:text-[11px] font-mono text-slate-400">
            <Lock className={cn('w-3 h-3 shrink-0', xray && matches(focus, ['security']) ? 'text-emerald-300' : 'text-slate-500')} />
            <span key={`url-${stage === 0}`} className={cn('truncate', stage === 0 && 'xr-type')}>https://www.example.com/</span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-emerald-300/80"><ScanLine className="w-3 h-3" />{XRAY_STAGES[stage].label}</span>
        </div>
        {/* page */}
        <div className={cn('xr-page relative aspect-[16/10] overflow-hidden', xray ? 'bg-[#04110C]' : 'bg-[#101614]')} data-xray={xray || undefined}>
          {xray && <div aria-hidden className="absolute inset-0 wt-grid-lines opacity-40" style={{ backgroundSize: '22px 22px' }} />}
          {Object.entries(EL).map(([k, b], i) => (
            <div key={`${k}-${stage === 0}`} className={cn('xr-block absolute rounded-[6px]', stage === 0 && 'xr-in', highlighted.has(k) && 'xr-hl')}
              style={{ ...pct(b), ['--d' as string]: `${i * 120}ms`, ['--sy' as string]: `${b.y * 20}ms` }}>
              {k === 'nav' && <div className="absolute inset-0 flex items-center justify-between px-[3%]"><span className="w-[14%] h-[38%] rounded bg-current opacity-60" /><span className="flex gap-[8%] w-[34%] justify-end">{[0, 1, 2].map((n) => <span key={n} className="w-[26%] h-[5px] sm:h-[6px] rounded-full bg-current opacity-50" />)}</span></div>}
              {k === 'img' && <Globe className="absolute inset-0 m-auto w-[22%] h-[22%] opacity-30" />}
              {(k === 'c1' || k === 'c2' || k === 'c3') && <div className="absolute inset-x-[10%] top-[12%] h-[38%] rounded bg-current opacity-25" />}
            </div>
          ))}

          {/* scan line */}
          {stage === 1 && <div key="scan" aria-hidden className="xr-scan absolute inset-x-0 h-24 -translate-y-full pointer-events-none"><div className="absolute inset-x-0 bottom-0 h-[2px] bg-emerald-300 shadow-[0_0_14px_2px_rgb(52_211_153/0.7)]" /></div>}

          {/* x-ray structure graph */}
          {xray && (
            <svg key={`graph-${stage === 3}`} aria-hidden viewBox="0 0 160 100" className={cn('absolute inset-0 w-full h-full', stage > 3 && 'opacity-40')}>
              {NODES.filter((n) => n.parent).map((n, i) => {
                const p = NODES.find((x) => x.id === n.parent)!;
                return <path key={n.id} d={`M${p.x} ${p.y + 3} C${p.x} ${(p.y + n.y) / 2}, ${n.x} ${(p.y + n.y) / 2}, ${n.x} ${n.y - 3}`} pathLength={1} className="xr-draw" style={{ ['--d' as string]: `${i * 70}ms` }} fill="none" stroke="rgb(52 211 153 / 0.55)" strokeWidth={0.5} />;
              })}
              {NODES.map((n, i) => (
                <g key={n.id} className="xr-pop" style={{ ['--d' as string]: `${200 + i * 60}ms` }}>
                  <circle cx={n.x} cy={n.y} r={2.1} fill="#04110C" stroke="rgb(52 211 153)" strokeWidth={0.5} />
                  <circle cx={n.x} cy={n.y} r={0.75} fill="rgb(110 231 183)" />
                  <text x={n.x} y={n.y + 5.6} textAnchor="middle" fontSize={3.1} fontFamily="ui-monospace, monospace" fill="rgb(167 243 208 / 0.85)">{n.label}</text>
                </g>
              ))}
              {fx && stage === 3 && PARTICLES.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={0.6} fill="rgb(110 231 183)" className="xr-particle" style={{ ['--d' as string]: `${i * 260}ms` }} />)}
            </svg>
          )}

          {/* inspection markers */}
          {[...visibleMarkers, ...hiddenMarkers].map((m, i) => {
            const right = m.at[0] > 62;
            return (
              <div key={`${m.id}-${stage}`} data-minor={m.sev === 'passed' || m.id === 'lcp' || undefined} className="xr-marker xr-pop absolute z-10" style={{ left: `${m.at[0]}%`, top: `${m.at[1]}%`, ['--d' as string]: `${150 + i * 160}ms`, transform: `translate(${right ? '-100%' : '0'}, -50%)` }}>
                <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-black/85 px-2 py-0.5 font-semibold', 'text-[10px] sm:text-[11px]', SEV[m.sev].ring, SEV[m.sev].text)}>
                  <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', SEV[m.sev].dot)} />{m.text}
                </span>
              </div>
            );
          })}

          {/* findings panel (layered over the page) */}
          {stage === 4 && (
            <div key="find" className={cn('xr-slide absolute z-20 rounded-xl border border-white/10 bg-[#0B1210]/95 backdrop-blur shadow-2xl p-3', 'right-3 top-3 bottom-3 w-[58%] sm:w-[52%]')}>
              <div className="flex items-center justify-between mb-2"><span className="text-[11px] font-bold text-white">Findings</span><span className="text-[9px] font-mono uppercase tracking-wider text-amber-200/90">Illustrative</span></div>
              <ul className="space-y-1.5">
                {findings.slice(0, 6).map((m, i) => (
                  <li key={m.id} className="xr-slide flex items-center gap-2 rounded-lg bg-white/[0.03] border border-white/5 px-2 py-1.5" style={{ ['--d' as string]: `${120 + i * 110}ms` }}>
                    <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', SEV[m.sev].dot)} />
                    <span className="flex-1 min-w-0 truncate text-[10px] sm:text-[11px] text-slate-200">{m.text}</span>
                    <span className={cn('text-[9px] font-mono shrink-0', SEV[m.sev].text)}>{SEV[m.sev].label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* sample report */}
          {stage === 5 && (
            <div key="report" className={cn('xr-slide absolute z-20 rounded-xl border border-brand/30 bg-[#0B1210]/95 backdrop-blur shadow-2xl p-3 sm:p-4 flex gap-4', 'inset-x-[12%] inset-y-[10%]')}>
              <div className="shrink-0 flex flex-col items-center justify-center">
                <svg viewBox="0 0 36 36" className={'w-16 h-16 sm:w-20 sm:h-20'} aria-hidden>
                  <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="3" />
                  <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgb(52 211 153)" strokeWidth="3" strokeLinecap="round" pathLength={100} strokeDasharray={`${score} 100`} transform="rotate(-90 18 18)" className="xr-ring" />
                  <text x="18" y="21" textAnchor="middle" fontSize="10" fontWeight="800" fill="white">{score}</text>
                </svg>
                <span className="mt-1 text-[9px] font-mono uppercase tracking-wider text-slate-400">Sample score</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-white"><FileText className="w-3.5 h-3.5 text-emerald-300" />Sample Report</div>
                <div className="mt-2 space-y-1">
                  {counts.map(({ s, n }, i) => (
                    <div key={s} className="flex items-center gap-2 text-[10px]">
                      <span className="w-16 text-slate-400">{SEV[s].label}</span>
                      <span className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden"><span className={cn('xr-bar block h-full rounded-full', SEV[s].dot)} style={{ width: `${Math.min(100, n * 34)}%`, ['--d' as string]: `${200 + i * 90}ms` }} /></span>
                      <span className="w-3 text-right font-mono text-slate-300">{n}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex gap-1.5">{['PDF', 'JSON', 'CSV'].map((f) => <span key={f} className="px-2 py-0.5 rounded border border-white/10 text-[9px] font-mono text-slate-300">{f}</span>)}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const controls = (
    <div className={cn('flex flex-wrap items-center gap-2', 'mt-4')}>
      <button type="button" onClick={() => setUserPaused((p) => !p)} disabled={reduce}
        aria-label={isStatic ? 'Play the X-ray illustration' : 'Pause the X-ray illustration'}
        className="wt-btn shrink-0 w-8 h-8 rounded-full border border-line bg-surface text-ink inline-flex items-center justify-center hover:border-brand/50 disabled:opacity-40">
        {isStatic ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>
      {(
        <div role="group" aria-label="X-ray stages" className="flex-1 min-w-0 flex flex-wrap gap-1">
          {XRAY_STAGES.map((s, i) => (
            <button key={s.id} type="button" aria-pressed={i === stage} onClick={() => select(i)} aria-label={s.label}
              className={cn('relative shrink-0 h-8 px-2.5 rounded-full text-[11px] font-semibold border overflow-hidden transition-colors', i === stage ? 'border-brand/50 text-brand-ink bg-brand-soft' : 'border-line text-muted hover:text-ink')}>
              {i === stage && running && <span key={`p-${stage}`} aria-hidden className="xr-progress absolute left-0 bottom-0 h-[2px] bg-brand" style={{ ['--ms' as string]: `${s.ms}ms` }} />}
              {i + 1}<span className="xr-chip-label">. {s.label}</span>
            </button>
          ))}
        </div>
      )}
      <span className={'text-[11px] text-muted basis-full'}>Illustration with a sample page and sample findings, <b className="font-semibold text-body">not a real scan</b>.</span>
    </div>
  );

  return (
    <div ref={rootRef} className={cn('xr', className)} data-running={running} data-static={isStatic || undefined}>
      <p className="sr-only">
        Animated illustration of a website inspection: a sample page loads, a scan line passes over it, elements such as links, images and headings are marked,
        an X-ray view shows the page structure and headers, findings are listed by severity, and a sample report with a score is shown. Sample data, not a real scan.
      </p>
      <>
        <div aria-hidden>{browser}</div>
        {controls}
      </>
    </div>
  );
}
