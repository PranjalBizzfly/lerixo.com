// Login page right panel: a CSS 3D "diagnostic core" cube with example issues that flip to passed.
// Everything here is an ILLUSTRATION with sample findings; it never shows real scan data.
// Motion is CSS-driven, the timers pause while the tab is hidden, and everything is static under
// prefers-reduced-motion.
import { useCallback, useEffect, useRef, useState } from 'react';
import { Zap } from 'lucide-react';

type Pill = { tone: 'critical' | 'warning'; issue: [string, string]; pass: [string, string]; beam: [number, number] };

const PILLS: Pill[] = [
  { tone: 'critical', issue: ['Missing CSP Header', 'Security headers · Critical'], pass: ['CSP Header Present', 'Passed · Security headers'], beam: [115, 48] },
  { tone: 'warning', issue: ['SSL Cert Expiring', 'TLS certificate · Warning'], pass: ['Certificate Valid', 'Passed · SSL / TLS'], beam: [405, 48] },
  { tone: 'critical', issue: ['404 Broken Link', '/checkout · Broken link'], pass: ['All Links Healthy', 'Passed · 200 OK'], beam: [120, 275] },
  { tone: 'warning', issue: ['Slow LCP 3.4 s', 'Core Web Vitals · Major'], pass: ['LCP 0.9 s', 'Passed · Core Web Vitals'], beam: [400, 275] },
];

const FACES = [
  { cls: 'front', tag: 'Module', tone: '', title: 'SEO', sub: 'Meta and crawl checks' },
  { cls: 'back', tag: 'Security', tone: 'cyan', title: 'TLS', sub: 'Certificate and protocol' },
  { cls: 'right', tag: 'Network', tone: '', title: 'DNS', sub: 'SPF and DMARC records' },
  { cls: 'left', tag: 'WCAG basics', tone: 'cyan', title: 'A11Y', sub: 'Alt text and labels' },
  { cls: 'top', tag: 'Speed', tone: 'amber', title: 'VITALS', sub: 'LCP · INP · CLS' },
  { cls: 'bottom', tag: 'Security', tone: '', title: 'HEADERS', sub: 'CSP, HSTS, cookies' },
];

const FINDINGS = [
  { dot: 'critical', name: 'DMARC policy missing', meta: 'Security · Email authentication', sev: 'Critical' },
  { dot: 'major', name: 'Largest Contentful Paint over 2.5 s', meta: 'Performance · Core Web Vitals', sev: 'Major' },
  { dot: 'pass', name: 'TLS 1.3 certificate valid', meta: 'Security · SSL / TLS', sev: 'Passed' },
];

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function LoginShowcase() {
  const [resolved, setResolved] = useState<boolean[]>(() => PILLS.map(() => false));
  const [active, setActive] = useState(0);
  const [burst, setBurst] = useState(false);
  const [sonarKey, setSonarKey] = useState(0);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
  const setOne = (i: number, v: boolean) => setResolved((r) => r.map((x, j) => (j === i ? v : x)));

  // Background loops: one pill resolves at a time; the findings highlight walks down the list.
  useEffect(() => {
    if (reducedMotion()) return;
    let cycle = 0;
    const tick = () => {
      if (document.hidden) return;
      const i = cycle;
      setOne(i, true);
      later(() => setOne(i, false), 2600);
      cycle = (cycle + 1) % PILLS.length;
    };
    const walk = () => { if (!document.hidden) setActive((a) => (a + 1) % FINDINGS.length); };
    const a = window.setInterval(tick, 3200);
    const b = window.setInterval(walk, 2400);
    const pending = timers.current;
    return () => { window.clearInterval(a); window.clearInterval(b); pending.forEach(clearTimeout); };
  }, []);

  const runSample = useCallback(() => {
    setSonarKey((k) => k + 1);
    setBurst(true);
    PILLS.forEach((_, i) => later(() => setOne(i, true), i * 120));
    later(() => { setBurst(false); setResolved(PILLS.map(() => false)); }, 2800);
  }, []);

  return (
    <aside className="lc-panel" aria-label="Illustration: example issues an audit finds">
      <div className="lc-floor" aria-hidden />
      <div className="lc-top">
        <span className="lc-badge"><i /> 20 Audit Modules</span>
        <button type="button" className="lc-trigger" onClick={runSample}><Zap size={13} /> Run Sample Scan</button>
        <span className="lc-badge"><i /> Example Findings</span>
      </div>

      <div className="lc-center">
        <div className="lc-arena">
          <svg className="lc-beams" viewBox="0 0 520 330" preserveAspectRatio="none" aria-hidden>
            {PILLS.map((p, i) => (
              <line key={i} x1={p.beam[0]} y1={p.beam[1]} x2={260} y2={155} strokeWidth={1.6} strokeOpacity={0.65}
                stroke={resolved[i] ? '#10b981' : p.tone === 'critical' ? '#f43f5e' : '#fbbf24'} />
            ))}
          </svg>

          {PILLS.map((p, i) => {
            const [title, sub] = resolved[i] ? p.pass : p.issue;
            return (
              <div key={i} className={`lc-pill lc-pos-${i + 1} ${p.tone === 'warning' ? 'is-warning' : ''} ${resolved[i] ? 'is-resolved' : ''}`} aria-hidden>
                <span className="lc-pill-icon">{resolved[i] ? '✓' : i === 2 ? '×' : '!'}</span>
                <span><b>{title}</b><small>{sub}</small></span>
              </div>
            );
          })}

          <span key={sonarKey} className={`lc-sonar ${sonarKey ? 'is-firing' : ''}`} aria-hidden />

          <button type="button" className={`lc-cube-stage ${burst ? 'is-burst' : ''}`} onClick={runSample} aria-label="Run a sample scan animation">
            <span className="lc-cube" aria-hidden>
              <span className="lc-core" />
              {FACES.map((f) => (
                <span key={f.cls} className={`lc-face lc-face-${f.cls}`}>
                  <span className={`lc-face-tag ${f.tone}`}>{f.tag}</span>
                  <span className="lc-face-title">{f.title}</span>
                  <span className="lc-face-sub">{f.sub}</span>
                </span>
              ))}
            </span>
          </button>

          <div className="lc-pad" aria-hidden />
        </div>

        <div className="lc-findings">
          <div className="lc-findings-head"><span><i /> What an Audit Finds</span><small>Illustration</small></div>
          <ul>
            {FINDINGS.map((f, i) => (
              <li key={f.name} className={i === active ? 'is-active' : ''}>
                <span className={`lc-dot lc-dot-${f.dot}`} />
                <span className="lc-finding-text"><b>{f.name}</b><small>{f.meta}</small></span>
                <em className={`lc-sev lc-sev-${f.dot}`}>{f.sev}</em>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="lc-caption"><span>Every site. Every signal.</span><b>One Clear Picture.</b></div>
    </aside>
  );
}
