import { AnimatePresence, MotionConfig, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { MarketingHeader } from '../../components/layout/MarketingLayout';
import { PlanCards } from '../../components/marketing/Pricing';
import { TypedText } from '../../components/TypedText';
import { usePageMeta } from '../../components/ui/page';
import { AI_PROVIDERS, MODULES, TOOLS, type ModuleCategory } from '../../content/catalog';
import { Dash, type DashKind } from './Dashboards';
import { LerixoFooter } from './LerixoFooter';
import { LxMark, LxPortal, PromoPopup } from './PromoPopup';
import { Scene } from './three/SceneHost';
import './lx-theme.css';
import './lerixo.css';

/* /lerixo: "The Website Quality Universe", a premium single page that explains the whole product.
   Ported from the Design Kit (Lead27Page.tsx). Every capability, plan and price comes from the site's own content
   (src/content/catalog.ts, plans and the FAQ page). Nothing here is invented: dashboards are vector recreations of the
   real app screens with sample data (example.com), and every illustration is labelled as such. */

export const LERIXO_TITLE = 'Lerixo: Website Audits, Monitoring & Reports';
export const LERIXO_DESCRIPTION = 'Lerixo runs 20 audit modules on any website, ranks every finding by severity, monitors uptime, SSL and DNS, and shares reports with your team or clients. Start on the Free plan.';

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className, style }: { children: ReactNode; delay?: number; className?: string; style?: CSSProperties }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y: reduced ? 0 : 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0.01 : 0.7, delay: reduced ? 0 : delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

const P = {
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5',
  spark: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z',
  chart: 'M3 3v18h18M7 15l4-4 3 3 6-6',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  key: 'M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zM15.5 7.5l3 3L22 7l-3-3',
  browser: 'M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
  download: 'M12 3v12M7 10l5 5 5-5M5 21h14',
  check: 'M20 6L9 17l-5-5',
  arrow: 'M5 12h14M12 5l7 7-7 7',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
  shield: 'M12 2.2 4.2 5.6v5.9c0 5.2 3.3 10 7.8 11.3 4.5-1.3 7.8-6.1 7.8-11.3V5.6zM8.4 12.3l2.4 2.4 4.8-4.9',
  bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  gauge: 'M12 14l4-4M3.3 17a9 9 0 1 1 17.4 0',
  code: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
  eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  tool: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
  layers: 'M12 2l10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5',
  rocket: 'M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M14 4c3-1 6 0 7 0 0 1 1 4 0 7l-6 6-5-5zM9 14l-3-1 2-4M15 8.5h.01',
  briefcase: 'M3 8h18v12H3zM8 8V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 13h18',
  store: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  plug: 'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4',
};
const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });

/* Click (or Enter) opens the screen larger so small dashboard text is always readable. Esc / click closes. */
function Zoom({ alt, big, children }: { alt: string; big: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const k = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const back = opener.current;
    return () => {
      document.removeEventListener('keydown', k);
      document.body.style.overflow = prev;
      back?.focus();
    };
  }, [open]);
  return (
    <>
      <div ref={opener} role="button" tabIndex={0} className="l3-zoom" aria-label={`Enlarge: ${alt}`} onClick={() => setOpen(true)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(true); } }}>
        {children}
        <span className="l3-zoom-hint" aria-hidden="true">Click to enlarge</span>
      </div>
      {open &&
        createPortal(
          <div className="l3-lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
            <button ref={closeRef} type="button" className="l3-lightbox-x" aria-label="Close">×</button>
            <div className="l3-lightbox-dash" onClick={(e) => e.stopPropagation()}>{big}</div>
          </div>,
          document.body,
        )}
    </>
  );
}

type Api = { signup: () => void; go: (url: string) => void; contact: () => void };

function Btn({ children, onClick, kind = 'primary', lg = false }: { children: ReactNode; onClick: () => void; kind?: 'primary' | 'ghost'; lg?: boolean }) {
  return (
    <button type="button" className={`l7-btn l7-btn-${kind}${lg ? ' l7-btn-lg' : ''} l3-btn`} onClick={onClick}>
      {children}
      {kind === 'primary' && <Icon d={P.arrow} size={16} />}
    </button>
  );
}

const Words = ({ text, accent }: { text: string; accent?: string }) => <TypedText text={text} accent={accent} accentClass="l3-accent" />;

function Head({ kicker, title, accent, lead, center = false }: { kicker: string; title: string; accent?: string; lead?: string; center?: boolean }) {
  return (
    <Reveal className={`l3-head${center ? ' l3-head-c' : ''}`}>
      <span className="l3-kicker"><i />{kicker}</span>
      <h2 className="l3-h2"><Words text={title} accent={accent} /></h2>
      {lead && <p className="l3-lead">{lead}</p>}
    </Reveal>
  );
}

const ScreenFrame = ({ kind, label }: { kind: DashKind; label: string }) => (
  <div className="l3-frame">
    <div className="l7-chrome"><i /><i /><i /><span>Lerixo · {label} (illustration)</span></div>
    <Zoom alt={`Lerixo ${label} screen, illustration with sample data`} big={<Dash kind={kind} />}>
      <Dash kind={kind} />
    </Zoom>
  </div>
);

/* ================================================================ 1. HERO */

function Hero({ api }: { api: Api }) {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', String(((e.clientX - r.left) / r.width - 0.5) * 2));
    ref.current.style.setProperty('--my', String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  return (
    <section className="l3-hero" data-section="home" id="top" ref={ref} onPointerMove={onMove}>
      <Scene kind="globe" className="l3-hero-scene" shiftDesktop={0.95} distance={6} />
      <div className="l3-hero-shade" aria-hidden="true" />
      <div className="lpx-container l3-hero-in">
        <div className="l3-hero-copy">
          <Reveal><span className="l3-badge"><span className="l7-dot" /> LERIXO · The Website Quality Universe</span></Reveal>
          <h1 className="l3-h1"><Words text="Catch Every Website Issue" accent="Before Your Users Do." /></h1>
          <Reveal delay={0.12}>
            <p className="l3-hero-lead">
              Lerixo is a website audit and monitoring workspace. It runs 20 audit modules across performance, SEO, accessibility,
              security, DNS and more, ranks every finding by severity and keeps your projects, monitors and reports in one place.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="l3-actions">
            <Btn lg onClick={api.signup}>Start Free</Btn>
            <Btn lg kind="ghost" onClick={() => scrollToId('showcase')}>Explore the Platform</Btn>
          </Reveal>
          <Reveal delay={0.24}>
            <ul className="l3-ticks">
              <li><Icon d={P.check} size={15} /> Free plan: $0 forever</li>
              <li><Icon d={P.check} size={15} /> 20 audit modules</li>
              <li><Icon d={P.check} size={15} /> Audits finish in seconds</li>
            </ul>
          </Reveal>
        </div>
      </div>

      {/* floating holographic panels (illustrative; no figures) */}
      <div className="l3-holo l3-holo-a" aria-hidden="true">
        <span className="l3-holo-ok"><Icon d={P.search} size={14} /></span>
        <span><b>Audit running</b><small>Pages · modules · findings</small></span>
      </div>
      <div className="l3-holo l3-holo-b" aria-hidden="true">
        <b>Findings by severity</b>
        <span className="l3-holo-sev">{['#fb7185', '#fb923c', '#f59e0b', '#94a69d', '#34d399'].map((c) => <i key={c} style={{ background: c }} />)}</span>
        {['Performance', 'SEO', 'Accessibility', 'Security'].map((s, i) => (
          <span key={s} className="l3-bar"><em>{s}</em><i style={{ ['--w' as string]: `${[82, 64, 74, 56][i]}%`, animationDelay: `${i * 0.25}s` }} /></span>
        ))}
      </div>
      <div className="l3-holo l3-holo-c" aria-hidden="true">
        <span className="l3-holo-ok"><Icon d={P.check} size={14} /></span>
        <span><b>Monitors on</b><small>Uptime · SSL certificate · DNS records</small></span>
      </div>
      <button type="button" className="l3-scrollcue" onClick={() => scrollToId('discover')} aria-label="Scroll to the audit demo"><i /></button>
    </section>
  );
}

/* ---- slim ticker under the hero: real modules and facts */
function Ticker() {
  const items = ['Performance', 'SEO', 'Accessibility', 'Security', 'DNS & email-auth', 'PageSpeed Insights', 'Live browser (Chromium)', '5 severity levels', 'Health score 0–100', 'Uptime · SSL · DNS monitors', 'PDF · JSON · CSV exports', 'REST API & HMAC webhooks', 'Bring your own AI key'];
  return (
    <div className="l3-ticker" aria-label="Lerixo capabilities">
      <ul className="l3-ticker-track">
        {[...items, ...items].map((t, i) => <li key={i} aria-hidden={i >= items.length || undefined}><span>{t}</span></li>)}
      </ul>
    </div>
  );
}

/* ====================================================== 2. INTERACTIVE AUDIT DEMO */

const GROUPS: ModuleCategory[] = ['Core & UX', 'Technical & Security', 'Integrations & AI'];
type Sev = 'critical' | 'major' | 'warning' | 'notice' | 'suggestion';
/** Sample findings per module group. Each one is a check the named module really runs (src/content/catalog.ts). */
const SAMPLE: Record<ModuleCategory, [string, Sev, string][]> = {
  'Core & UX': [
    ['Render-blocking script in <head>', 'major', 'Performance'],
    ['3 images without alt text', 'warning', 'Accessibility'],
    ['Form field without a label', 'warning', 'Accessibility'],
    ['Meta description over 160 characters', 'notice', 'SEO'],
    ['Double spaces in page copy', 'suggestion', 'Grammar'],
    ['Weak call to action', 'suggestion', 'Grammar'],
  ],
  'Technical & Security': [
    ['DMARC policy missing', 'critical', 'DNS & email-auth'],
    ['Missing security header', 'major', 'Security'],
    ['Mixed content on an HTTPS page', 'major', 'Technical hygiene'],
    ['SPF record not found', 'major', 'DNS & email-auth'],
    ['Unsafe target="_blank" link', 'notice', 'Technical hygiene'],
    ['Deprecated HTML tag', 'notice', 'Technical hygiene'],
  ],
  'Integrations & AI': [
    ['Expected GA4 ID does not match', 'major', 'Tracking'],
    ['WordPress version disclosed', 'warning', 'WordPress'],
    ['Exposed source maps', 'warning', 'Next.js'],
    ['Largest Contentful Paint is slow', 'warning', 'PageSpeed Insights'],
    ['Canonical not pointing at your domain', 'notice', 'Hosted site builders'],
    ['Low visual hierarchy on hero', 'suggestion', 'AI Visual Review'],
  ],
};

function Discovery({ api }: { api: Api }) {
  const focus = useRef(0);
  const discover = useRef(0);
  const [phase, setPhase] = useState<'idle' | 'zoom' | 'scan' | 'done'>('idle');
  const [rows, setRows] = useState(0);
  const [group, setGroup] = useState<ModuleCategory>('Core & UX');
  const timers = useRef<number[]>([]);
  const raf = useRef(0);
  const box = useRef<HTMLElement>(null);
  const seen = useInView(box, { once: true, amount: 0.45 });

  const clear = useCallback(() => {
    timers.current.forEach((t) => { clearTimeout(t); clearInterval(t); });
    timers.current = [];
    cancelAnimationFrame(raf.current);
  }, []);
  useEffect(() => clear, [clear]);

  const run = useCallback(() => {
    clear();
    discover.current = 0;
    setRows(0);
    setPhase('zoom');
    focus.current = 1;
    timers.current.push(
      window.setTimeout(() => {
        setPhase('scan');
        const t0 = performance.now();
        const step = (n: number) => {
          const k = Math.min(1, (n - t0) / 1800);
          discover.current = k;
          if (k < 1) raf.current = requestAnimationFrame(step);
          else {
            setPhase('done');
            let i = 0;
            const iv = window.setInterval(() => {
              i += 1;
              setRows(i);
              if (i >= 6) clearInterval(iv);
            }, 240);
            timers.current.push(iv);
          }
        };
        raf.current = requestAnimationFrame(step);
      }, 1900),
    );
  }, [clear]);
  const reset = () => {
    clear();
    focus.current = 0;
    discover.current = 0;
    setPhase('idle');
    setRows(0);
  };
  useEffect(() => {
    if (!seen) return;
    const t = window.setTimeout(run, 500);
    return () => clearTimeout(t);
  }, [seen, run]);

  const stepOf = { idle: 0, zoom: 1, scan: 2, done: 3 }[phase];
  const LABELS = ['Choose', 'Crawl', 'Audit', 'Report'];
  const mods = MODULES.filter((m) => m.category === group);
  return (
    <section className="l3-sec l3-discover" data-section="discover" id="discover" ref={box}>
      <span id="about" className="l3-anchor" aria-hidden="true" />
      <div className="lpx-container">
        <Head kicker="Interactive audit demo · Illustrative" title="Pick a site and your modules." accent="Watch the audit run." lead="This is how a Lerixo audit works: choose a project and the modules to run, and Lerixo reads every page, runs each check and ranks what it finds by severity." />
        <div className="l3-disc-grid">
          <Reveal className="l3-disc-globe">
            <Scene kind="globe" focus={focus} discover={discover} speed={0.05} className="l3-disc-scene">
              <div className={`l3-pin${phase === 'idle' ? '' : ' is-on'}`} aria-hidden="true"><i /><span>example.com · Audit</span></div>
            </Scene>
            <ol className="l3-steps-row" aria-label="Audit progress">
              {LABELS.map((l, i) => <li key={l} data-on={i <= stepOf}><i />{l}</li>)}
            </ol>
          </Reveal>

          <div className="l3-disc-ui">
            <Reveal className="l3-panel">
              <div className="l3-field"><span>Project</span><b>example.com</b></div>
              <div className="l3-field"><span>Modules</span><b>{mods.length} in this group</b></div>
              <div className="l3-field l3-field-src">
                <span>Group</span>
                <div role="radiogroup" aria-label="Module group">
                  {GROUPS.map((g) => (
                    <button key={g} type="button" role="radio" aria-checked={group === g} onClick={() => setGroup(g)}>{g}</button>
                  ))}
                </div>
              </div>
              <div className="l3-panel-actions">
                <Btn onClick={run}>{phase === 'idle' ? 'Run audit' : 'Run again'}</Btn>
                {phase !== 'idle' && <button type="button" className="l3-link" onClick={reset}>Reset</button>}
              </div>
            </Reveal>

            <div className="l3-results" aria-live="polite">
              <div className="l3-results-head">
                <span><Icon d={P.list} size={16} /> Issues</span>
                <small>{phase === 'scan' ? 'Running checks…' : phase === 'done' ? 'Findings ranked by severity' : 'Waiting for an audit'}</small>
              </div>
              <ul>
                {SAMPLE[group].map(([t, s, m], i) => (
                  <li key={t} data-on={i < rows}>
                    <span className="l3-av"><Icon d={P.search} size={16} /></span>
                    <span className="l3-row-main"><b>{t}</b><small>{m} · example.com</small></span>
                    <span className={`l3-sev l3-sev-${s}`}>{s[0].toUpperCase() + s.slice(1)}</span>
                  </li>
                ))}
              </ul>
              <p className="l3-note">Illustrative layout with sample findings. Real results come from your own site when you run an audit.</p>
            </div>
            <div className="l3-cta-row"><Btn onClick={api.signup}>Run Your First Audit</Btn></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================= 3. HOW THE ENGINE WORKS */

type StageViewT = { shot: DashKind; label: string } | { rows: [string, string][] } | { bars: string[] };
const STAGES: { key: string; icon: string; name: string; body: string; view: StageViewT }[] = [
  { key: 'crawl', icon: P.globe, name: 'Crawl & Detect', body: 'Lerixo reads your pages, their HTML and network responses, and detects the platform: WordPress, Next.js, Shopify, Wix, Squarespace or Webflow. Platform modules only run when they apply.', view: { shot: 'audit', label: 'New audit' } },
  { key: 'check', icon: P.layers, name: '20 Audit Modules', body: '19 of the 20 modules run on a fast static parser, so audits finish in seconds. The optional Live Browser module tests JavaScript, Core Web Vitals and tap targets in real Chromium.', view: { rows: GROUPS.map((g) => [g, MODULES.filter((m) => m.category === g).map((m) => m.name).slice(0, 4).join(' · ') + ' …'] as [string, string]) } },
  { key: 'rank', icon: P.chart, name: 'Severity & Health Score', body: 'Each finding gets one of five severities: Critical, Major, Warning, Notice or Suggestion. Each project gets a health score from 0 to 100, so you always know what to fix first.', view: { bars: ['Performance', 'SEO', 'Accessibility', 'Security'] } },
  { key: 'report', icon: P.download, name: 'Reports & Monitoring', body: 'Results land in the audit overview with PDF, JSON and CSV exports and signed share links, while uptime, SSL certificate and DNS monitors keep watching between audits.', view: { shot: 'overview', label: 'Audit overview' } },
];

function StageView({ v }: { v: StageViewT }) {
  if ('shot' in v) return <ScreenFrame kind={v.shot} label={v.label} />;
  if ('rows' in v)
    return (
      <div className="l3-mini">
        {v.rows.map(([k, t]) => <div key={k}><span className="l3-ok"><Icon d={P.check} size={13} /></span><b>{k}</b><small>{t}</small></div>)}
        <p className="l3-note">Illustrative layout of the three module groups.</p>
      </div>
    );
  return (
    <div className="l3-mini">
      {v.bars.map((b, i) => <span key={b} className="l3-bar l3-bar-lg"><em>{b}</em><i style={{ ['--w' as string]: `${[84, 66, 76, 58][i]}%` }} /></span>)}
      <p className="l3-note">Illustrative layout. Bars show sample values, not a real site.</p>
    </div>
  );
}

function Engine({ openFeature }: { openFeature: (k: string) => void }) {
  const stage = useRef(0);
  const [cur, setCur] = useState(0);
  const arts = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          const i = Number((e.target as HTMLElement).dataset.i);
          stage.current = i;
          setCur(i);
        }
      }),
      { rootMargin: '-42% 0px -42% 0px' },
    );
    arts.current.forEach((a) => a && io.observe(a));
    return () => io.disconnect();
  }, []);
  return (
    <section className="l3-sec l3-engine" data-section="engine" id="engine">
      <div className="lpx-container">
        <Head kicker="How the engine works" title="From a single URL to" accent="a ranked, fixable report." lead="Every audit flows through four stages. Scroll to watch the engine change as your site moves through it." />
        <div className="l3-engine-grid">
          <div className="l3-engine-sticky">
            <Scene kind="core" stage={stage} className="l3-engine-scene" />
            <ol className="l3-rail" aria-label="Engine stages">
              {STAGES.map((s, i) => <li key={s.key} data-on={i === cur}><i />{s.name}</li>)}
            </ol>
          </div>
          <div className="l3-engine-steps">
            {STAGES.map((s, i) => (
              <article key={s.key} data-i={i} ref={(el) => { arts.current[i] = el; }} className="l3-stage" data-on={i === cur}>
                <span className="l3-stage-n">0{i + 1}</span>
                <h3><Icon d={s.icon} size={22} /> {s.name}</h3>
                <p>{s.body}</p>
                <StageView v={s.view} />
              </article>
            ))}
            <div className="l3-cta-row">
              <Btn onClick={() => openFeature('severity')}>Explore Severity Ranking</Btn>
              <Btn kind="ghost" onClick={() => scrollToId('how-it-works')}>See How Lerixo Works</Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================ 4. FEATURE SHOWCASE */

type View = { shot: DashKind } | { rows: [string, string][] } | { flow: string[] };
const TABS: { key: string; label: string; icon: string; title: string; body: string; note?: string; view: View }[] = [
  { key: 'audits', label: 'Site Audits', icon: P.search, title: 'Site audits', body: 'Choose a project and the modules to run, then start the audit. Optional modules (Live browser, GTmetrix) stay off until you switch them on.', note: 'Free includes 10 audits a month; Pro includes 1,000 audits and all 20 modules.', view: { shot: 'audit' } },
  { key: 'issues', label: 'Issues', icon: P.list, title: 'Issues table', body: 'Every finding in one table with its severity, module, page, status and assignee. Each one explains what is wrong, where it is and how to fix it.', view: { shot: 'issues' } },
  { key: 'severity', label: 'Severity & Score', icon: P.chart, title: 'Severity ranking & health score', body: 'Five severities (Critical, Major, Warning, Notice, Suggestion) and a 0 to 100 health score per project show what to fix first.', note: 'Severity alerts and the daily digest are on Pro.', view: { rows: [['Severities', 'Critical · Major · Warning · Notice · Suggestion'], ['Health score', '0 to 100 per project'], ['Alerts', 'At the severity you choose, with a digest for the rest']] } },
  { key: 'browser', label: 'Live Browser', icon: P.browser, title: 'Live Browser module', body: 'When you need JavaScript to actually run, the optional Live Browser module tests your site in a real Chromium browser (via Playwright).', note: 'All 20 modules + Live Browser are on Pro.', view: { rows: [['Engine', 'Real Chromium (Playwright)'], ['Checks', 'Console errors · Core Web Vitals · tap targets'], ['Default', 'Off until you switch it on']] } },
  { key: 'monitors', label: 'Monitoring', icon: P.bell, title: 'Uptime, SSL & DNS monitoring', body: 'Keep watching your domains between audits and get email alerts at the severity you choose, with a digest for the rest.', view: { rows: [['Monitors', 'Uptime · SSL certificate · DNS records'], ['Alerts', 'Email, at the severity you choose'], ['History', 'Uptime pings are kept for 90 days']] } },
  { key: 'tools', label: '8 Tools', icon: P.tool, title: 'Standalone tools', body: 'Eight one-URL tools for quick inspections, from a 30-second Quick Check to SSL, DNS, headers and schema checks.', note: 'All 8 standalone tools are on the Free plan.', view: { rows: [['Quick checks', TOOLS.slice(0, 3).map((t) => t.name).join(' · ')], ['Inspect', TOOLS.slice(3, 6).map((t) => t.name).join(' · ')], ['Infrastructure', TOOLS.slice(6).map((t) => t.name).join(' · ')]] } },
  { key: 'reports', label: 'Reports', icon: P.download, title: 'Reports & share links', body: 'Export any audit as PDF, JSON or CSV, or create a signed public share link with an expiry date. Clients do not need to log in.', note: 'Free includes 7-day share links; PDF/JSON/CSV exports are on Pro.', view: { shot: 'overview' } },
  { key: 'ai', label: 'AI Summaries', icon: P.spark, title: 'Optional AI summaries & fixes', body: 'Every check is rule-based. AI executive summaries and per-issue code fixes are optional, with your own API key.', note: 'AI summaries are on Pro.', view: { rows: [['Providers', AI_PROVIDERS.join(' · ')], ['Key', 'Bring your own'], ['Required', 'No: every check works without AI']] } },
  { key: 'team', label: 'Team & Roles', icon: P.users, title: 'Companies, teams & roles', body: 'Workspace data is kept separate for each company account, and teammates get Admin, Member or Viewer access.', note: 'Multi-company RBAC and a priority SLA are on Enterprise.', view: { rows: [['Roles', 'Admin · Member · Viewer'], ['Data', 'Separate for each company account'], ['Enterprise', 'Multi-company RBAC & priority SLA']] } },
  { key: 'api', label: 'API & Webhooks', icon: P.code, title: 'REST API & signed webhooks', body: 'Start audits when you deploy, fetch projects and issues through REST endpoints, and get HMAC-SHA256 signed webhooks when a new regression is found.', note: 'REST API keys and HMAC webhooks are on Enterprise.', view: { flow: ['You deploy', 'REST API starts an audit', 'Signed webhook on regression'] } },
];

function TabView({ t }: { t: (typeof TABS)[number] }) {
  const v = t.view;
  return (
    <div className="l3-frame l3-frame-lg">
      <div className="l7-chrome"><i /><i /><i /><span>Lerixo · {t.label} (illustration)</span></div>
      {'shot' in v ? (
        <Zoom alt={`Lerixo ${t.label} screen, illustration with sample data`} big={<Dash kind={v.shot} />}>
          <Dash kind={v.shot} />
        </Zoom>
      ) : (
        <div className="l3-ill">
          <div className="l3-ill-head"><span className="l3-card-ico"><Icon d={t.icon} /></span><b>{t.title}</b></div>
          {'rows' in v && v.rows.map(([k, x]) => <div key={k} className="l3-ill-row"><small>{k}</small><b>{x}</b></div>)}
          {'flow' in v && (
            <div className="l3-flow">
              {v.flow.map((f, i) => <span key={f}><b>{f}</b>{i < v.flow.length - 1 && <Icon d={P.arrow} size={16} />}</span>)}
            </div>
          )}
          <p className="l3-note">Illustrative layout built from Lerixo&apos;s documented features.</p>
        </div>
      )}
    </div>
  );
}

function Showcase({ api, tab, setTab }: { api: Api; tab: string; setTab: (k: string) => void }) {
  const t = TABS.find((x) => x.key === tab) ?? TABS[0];
  const tilt = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !tilt.current) return;
    const r = tilt.current.getBoundingClientRect();
    tilt.current.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
    tilt.current.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 5}deg`);
  };
  const onKey = (e: KeyboardEvent) => {
    const i = TABS.findIndex((x) => x.key === tab);
    const n = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? i - 1 : null;
    if (n === null) return;
    e.preventDefault();
    const k = TABS[(n + TABS.length) % TABS.length].key;
    setTab(k);
    document.getElementById(`l3-tab-${k}`)?.focus();
  };
  return (
    <section className="l3-sec l3-showcase" data-section="features" id="showcase">
      <span id="features" className="l3-anchor" aria-hidden="true" />
      <div className="lpx-container">
        <Head kicker="Feature showcase" title="Every part of Lerixo," accent="one click away." lead="Pick a capability and the screen changes with it. Every screen is an illustration of a documented feature, drawn with sample data." />
        <div className="l3-show-grid">
          <div className="l3-tabs" role="tablist" aria-label="Lerixo features" aria-orientation="vertical" onKeyDown={onKey}>
            {TABS.map((x) => (
              <button key={x.key} id={`l3-tab-${x.key}`} type="button" role="tab" aria-selected={x.key === tab} aria-controls="l3-tabpanel" tabIndex={x.key === tab ? 0 : -1} onClick={() => setTab(x.key)}>
                <Icon d={x.icon} size={17} /><span>{x.label}</span>
              </button>
            ))}
          </div>
          <div className="l3-show-stage" id="l3-tabpanel" role="tabpanel" aria-labelledby={`l3-tab-${t.key}`} ref={tilt} onPointerMove={onMove} onPointerLeave={() => { tilt.current?.style.setProperty('--ry', '0deg'); tilt.current?.style.setProperty('--rx', '0deg'); }}>
            <div className="l3-show-glow" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.div key={t.key} className="l3-show-card" initial={{ opacity: 0, y: 18, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: EASE }}>
                <TabView t={t} />
                <div className="l3-show-copy">
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                  {t.note && <small>{t.note}</small>}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="l3-cta-row l3-cta-c">
          <Btn onClick={api.signup}>Try Lerixo Free</Btn>
          <Btn kind="ghost" onClick={() => api.go('/features')}>Explore All Features</Btn>
        </div>
      </div>
    </section>
  );
}

/* ============================================ 5. INTEGRATIONS (real only) */

const HUB = [
  { name: 'Platform detection', icon: P.layers, tag: 'Detect', body: 'WordPress, Next.js, Shopify, Wix, Squarespace and Webflow are detected, and their platform checks run only when they apply.' },
  { name: 'PageSpeed Insights', icon: P.gauge, tag: 'Data', body: 'Lighthouse run by Google, with Core Web Vitals and improvement opportunities in the same report.' },
  { name: 'GTmetrix', icon: P.chart, tag: 'Data', body: 'Lighthouse performance score, LCP, FCP, TBT and CLS. Needs your GTmetrix API key; off by default.' },
  { name: 'Tracking tags', icon: P.eye, tag: 'Verify', body: 'Google Tag Manager, GA4, Meta Pixel, Microsoft Clarity, Tawk and Hotjar, checked against the IDs you expect.' },
  { name: 'AI providers', icon: P.spark, tag: 'Optional', body: `Bring your own key for ${AI_PROVIDERS.slice(0, -1).join(', ')} or ${AI_PROVIDERS[AI_PROVIDERS.length - 1]}.` },
  { name: 'CI/CD & webhooks', icon: P.plug, tag: 'Connect', body: 'Start audits from your deploy pipeline with REST API keys and receive HMAC-SHA256 signed webhooks (Enterprise).' },
];

function Integrations({ api }: { api: Api }) {
  const labels = useRef<(HTMLElement | null)[]>([]);
  return (
    <section className="l3-sec l3-integ" data-section="integrations" id="integrations">
      <div className="lpx-container">
        <Head kicker="Integrations" title="One hub for the tools" accent="your site already uses." lead="Lerixo detects your platform, pulls data from Google PageSpeed Insights and GTmetrix, verifies your tracking tags and hands results to your own pipeline." />
      </div>
      <Scene kind="hub" labels={labels} className="l3-hub-scene">
        <div className="l3-hub-labels" aria-hidden="true">
          {HUB.map((h, i) => (
            <span key={h.name} className="l3-hub-label" ref={(el) => { labels.current[i] = el; }}>
              <Icon d={h.icon} size={15} />
              {h.name}
            </span>
          ))}
        </div>
        <div className="l3-hub-core" aria-hidden="true">LERIXO</div>
      </Scene>
      <div className="lpx-container">
        <ul className="l3-hub-list">
          {HUB.map((h) => (
            <li key={h.name}>
              <span className="l3-hub-ico"><Icon d={h.icon} size={20} /></span>
              <div><b>{h.name}</b> <em>{h.tag}</em><p>{h.body}</p></div>
            </li>
          ))}
        </ul>
        <div className="l3-cta-row l3-cta-c"><Btn onClick={() => api.go('/integrations')}>Explore Integrations</Btn></div>
      </div>
    </section>
  );
}

/* ============================================== 6. STEP-BY-STEP WORKFLOW (pinned) */

const FLOW: { n: string; icon: string; body: string; shot: DashKind; label: string }[] = [
  { n: 'Add', icon: P.globe, body: 'Paste any public URL and configure the project: brand colours, expected tracking IDs and crawl settings. No install, no code on your site.', shot: 'audit', label: 'New audit' },
  { n: 'Audit', icon: P.search, body: 'Choose from 20 modules and start the audit. Static modules finish in seconds; the optional Live Browser also tests your site in real Chromium.', shot: 'audit', label: 'New audit' },
  { n: 'Review', icon: P.list, body: 'Every finding is sorted by severity, and each one explains what is wrong, where it is and how to fix it.', shot: 'issues', label: 'Issues' },
  { n: 'Share', icon: P.download, body: 'Export PDF, JSON or CSV reports or send a signed share link, and keep monitors watching between audits.', shot: 'overview', label: 'Audit overview' },
];

function HowItWorks({ api }: { api: Api }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [s, setS] = useState(0);
  useMotionValueEvent(p, 'change', (v) => setS(v < 0.26 ? 0 : v < 0.51 ? 1 : v < 0.76 ? 2 : 3));
  const x = useTransform(p, [0, 0.2, 0.3, 0.46, 0.55, 0.71, 0.8, 1], [-225, -225, -75, -75, 75, 75, 225, 225]);
  const bar = useTransform(p, [0, 1], ['0%', '100%']);
  const hue = useTransform(p, [0, 0.33, 0.66, 1], ['rgb(16 120 90 / .22)', 'rgb(16 185 129 / .16)', 'rgb(5 150 105 / .16)', 'rgb(110 231 183 / .16)']);
  const f = FLOW[s];
  return (
    <section className="l3-how" data-section="workflow" id="how-it-works" ref={ref}>
      <div className="l3-how-pin">
        <motion.div className="l3-how-bg" style={{ background: hue }} aria-hidden="true" />
        <span className="l3-how-ghost" aria-hidden="true">{f.n}</span>
        <div className="lpx-container l3-how-in">
          <div className="l3-how-copy">
            <span className="l3-kicker"><i />Step-by-step workflow</span>
            <h2 className="l3-h2"><Words text="One URL." accent="Four steps." /></h2>
            <ol className="l3-how-list">
              {FLOW.map((x, i) => (
                <li key={x.n} data-on={i === s} data-done={i < s}><span><Icon d={x.icon} size={16} /></span><b>{x.n}</b></li>
              ))}
            </ol>
            <AnimatePresence mode="wait">
              <motion.p key={s} className="l3-how-body" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>{f.body}</motion.p>
            </AnimatePresence>
            <div className="l3-cta-row"><Btn onClick={api.signup}>Create Your Free Account</Btn></div>
          </div>
          <div className="l3-how-visual">
            <div className="l3-track-wrap" aria-hidden="true">
              <div className="l3-track">
                {FLOW.map((_, i) => <span key={i} className="l3-plat" data-on={i <= s} style={{ transform: `translate3d(${i * 150 - 225}px,0,0)` }}><i /></span>)}
                <span className="l3-beam" />
                <motion.div className="l3-leadcard" style={{ x }}>
                  <span className="l3-av"><Icon d={P.globe} size={15} /></span>
                  <span><b>Site</b><small>{f.n}</small></span>
                </motion.div>
              </div>
            </div>
            <div className="l3-frame l3-how-shot">
              <div className="l7-chrome"><i /><i /><i /><span>Lerixo · {f.label} (illustration)</span></div>
              <AnimatePresence mode="wait">
                <motion.div key={f.shot + s} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <Zoom alt={`Lerixo ${f.label} screen, illustration with sample data`} big={<Dash kind={f.shot} />}>
                    <Dash kind={f.shot} />
                  </Zoom>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="l3-prog" role="progressbar" aria-label="Workflow progress" aria-valuemin={1} aria-valuemax={4} aria-valuenow={s + 1}><motion.i style={{ width: bar }} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ====================================================== 7. BEFORE vs AFTER */

const BEFORE = ['Checking pages by hand, one tool at a time', 'Findings scattered across spreadsheets and screenshots', 'No severity, so everything feels urgent', 'Problems found by visitors, not by you'];
const AFTER = ['20 audit modules in one run', 'Every issue in one table with severity, status and assignee', 'Five severities and a 0–100 health score', 'Uptime, SSL and DNS monitors with severity alerts'];

function Compare({ api }: { api: Api }) {
  const [pos, setPos] = useState(92);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const seen = useInView(box, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!seen) return;
    if (reduced) {
      const r = requestAnimationFrame(() => setPos(50));
      return () => cancelAnimationFrame(r);
    }
    let raf = 0;
    const t0 = performance.now() + 250;
    const step = (n: number) => {
      const k = Math.min(1, Math.max(0, (n - t0) / 1400));
      setPos(92 - 42 * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduced]);
  const set = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <section className="l3-sec l3-compare" data-section="compare" id="compare">
      <div className="lpx-container">
        <Head center kicker="Before vs after" title="Manual website checks" accent="vs. Lerixo." lead="Drag the handle to move from scattered manual checks to one ranked, repeatable audit." />
        <Reveal>
          <div className="l3-split" ref={box} onPointerDown={(e) => { drag.current = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); set(e.clientX); }} onPointerMove={(e) => { if (drag.current) set(e.clientX); }} onPointerUp={() => { drag.current = false; }} onPointerCancel={() => { drag.current = false; }}>
            <div className="l3-side l3-after">
              <span className="l3-side-tag"><LxMark small /> With Lerixo</span>
              <ul>{AFTER.map((a) => <li key={a}><span className="l3-ok"><Icon d={P.check} size={13} /></span>{a}</li>)}</ul>
              <div className="l3-tidy" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} style={{ ['--i' as string]: i }}><Icon d={P.shield} size={14} /><b /><em /></span>)}</div>
            </div>
            <div className="l3-side l3-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <span className="l3-side-tag">Without Lerixo</span>
              <ul>{BEFORE.map((b) => <li key={b}><span className="l3-x">×</span>{b}</li>)}</ul>
              <div className="l3-mess" aria-hidden="true">{['site-checklist_final.xlsx', 'screenshot (4).png', 'TODO fixes v3.doc', 'is SSL ok??'].map((n, i) => <span key={n} style={{ ['--i' as string]: i }}>{n}</span>)}</div>
            </div>
            <div className="l3-handle" role="slider" tabIndex={0} aria-label="Compare without and with Lerixo" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)} style={{ left: `${pos}%` }} onKeyDown={(e) => { if (e.key === 'ArrowLeft') setPos((v) => Math.max(4, v - 6)); if (e.key === 'ArrowRight') setPos((v) => Math.min(96, v + 6)); }}>
              <span><Icon d="M9 6l-6 6 6 6M15 6l6 6-6 6" size={16} /></span>
            </div>
          </div>
        </Reveal>
        <div className="l3-cta-row l3-cta-c"><Btn onClick={api.signup}>Stop Checking Sites By Hand</Btn></div>
      </div>
    </section>
  );
}

/* =================================================== 8. WHO IT IS FOR (from the pricing personas) */

const AUDIENCE = [
  { icon: P.user, name: 'Individual developers', body: 'Testing your own website. Free covers 1 project and 10 audits a month, with all 8 standalone tools.', plan: 'Free' },
  { icon: P.briefcase, name: 'Freelancers', body: 'Managing several client websites. Pro covers 20 projects and 1,000 audits a month, with PDF/JSON/CSV exports to hand to clients.', plan: 'Pro' },
  { icon: P.store, name: 'Small businesses', body: 'Keeping an eye on your website quality, with all 20 audit modules, severity alerts with a daily digest and AI summaries.', plan: 'Pro' },
  { icon: P.users, name: 'Development teams & agencies', body: 'Many projects and several people. Enterprise covers 100 projects, unlimited / custom audits, REST API keys, HMAC webhooks and multi-company RBAC.', plan: 'Enterprise' },
];

function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !el.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.current.style.setProperty('--ry', `${x * 14}deg`);
    el.current.style.setProperty('--rx', `${-y * 14}deg`);
    el.current.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
    el.current.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
  };
  const leave = () => ['--rx', '--ry'].forEach((k) => el.current?.style.setProperty(k, '0deg'));
  return <div ref={el} className={className} onPointerMove={move} onPointerLeave={leave}>{children}</div>;
}

function Audience({ api }: { api: Api }) {
  return (
    <section className="l3-sec l3-aud" data-section="audience" id="audience">
      <div className="lpx-container">
        <Head kicker="Who it is for" title="Built for everyone who" accent="ships websites." />
        <div className="l3-aud-grid">
          {AUDIENCE.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.06} className="l3-aud-cell is-big">
              <Tilt className="l3-aud-card">
                <span className="l3-aud-no">0{i + 1}</span>
                <span className="l3-aud-ico"><Icon d={a.icon} size={26} /></span>
                <h3>{a.name}</h3>
                <p>{a.body}</p>
                <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToId('pricing'); }}>Suggested plan: {a.plan} <Icon d={P.arrow} size={14} /></a>
                <span className="l3-aud-glow" aria-hidden="true" />
              </Tilt>
            </Reveal>
          ))}
        </div>
        <div className="l3-cta-row l3-cta-c"><Btn onClick={api.contact}>Talk About Your Use Case</Btn></div>
      </div>
    </section>
  );
}

/* ============================================================== 9. PRICING (existing component) */

function PricingSection() {
  return (
    <section className="l3-sec l3-pricing" data-section="pricing" id="pricing">
      <div className="lpx-container">
        <Head center kicker="Pricing" title="Start free." accent="Upgrade when you grow." lead="The same plans as the pricing page: Free for one site, Pro for freelancers and small teams, Enterprise for agencies and many projects." />
        <PlanCards />
        <p className="l3-pricing-note">
          <span>Payments by Stripe and Razorpay. Pricing auto-detects your country.</span>
          <Link to="/pricing">Compare every plan</Link>
          <Link to="/pricing/fair-price-guarantee">Fair Price Guarantee</Link>
        </p>
      </div>
    </section>
  );
}

/* ============================================================== 10. FAQ (existing content) */

const FAQ_ITEMS = [
  { q: 'What does Lerixo check?', a: '20 audit modules cover performance, SEO, accessibility, grammar, content, functional UX, visual design, tracking, custom search, technical hygiene, security, brand consistency, live browser, DNS and email-auth, GTmetrix, PageSpeed Insights, WordPress, Next.js, hosted site builders and AI Visual Review.' },
  { q: 'Does this run in a real browser?', a: 'By default, 19 of our 20 audit modules read the page HTML and network responses directly, so audits finish in seconds. When you need JavaScript to actually run, Core Web Vitals, or mobile tap-target checks, turn on the optional Live Browser module. It uses a real Chromium browser (via Playwright).' },
  { q: 'How are findings prioritised?', a: 'Each finding gets one of five severities (Critical, Major, Warning, Notice or Suggestion), and each project gets a health score from 0 to 100.' },
  { q: 'Can I share a report with non-users?', a: 'Yes. For any project audit you can create a signed public share link with an expiry date you choose. It is ideal for sending to clients or outside contractors, and they do not need to log in. You can also export reports as PDF, JSON, or CSV.' },
  { q: 'Is the AI summary required?', a: 'Not at all. Every check gives consistent, rule-based results out of the box. AI executive summaries and per-issue code fixes are completely optional, and you can use your own API key from OpenAI, Anthropic, Google Gemini, xAI Grok, Mistral, DeepSeek, Groq, or OpenRouter.' },
  { q: 'Is there a REST API?', a: 'Yes. Create company API keys with limited permissions in your workspace. Use them to start audits when you deploy (CI/CD), fetch projects and issues through REST endpoints, and get signed webhooks (HMAC-SHA256) in real time when a new regression is found.' },
  { q: 'How long is data kept?', a: 'Uptime pings are deleted after 90 days. Audit history and resolved-issue trails are kept for the lifetime of the project.' },
  { q: 'How do I pay?', a: 'Payments are processed by Stripe and Razorpay. Pricing auto-detects your country, and you can cancel anytime.' },
  { q: 'Is there a free plan?', a: 'Yes. Free includes 1 project, 10 audits per month, all 8 standalone tools and 7-day report share links.' },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="l3-sec l3-faq" data-section="faq" id="faq">
      <div className="lpx-container">
        <Head center kicker="FAQ" title="Questions about" accent="Lerixo." />
        <ul className="l3-faq-list">
          {FAQ_ITEMS.map((f, i) => {
            const on = open === i;
            return (
              <li key={f.q} className="l3-faq-item" data-open={on}>
                <h3 style={{ margin: 0 }}>
                  <button type="button" className="l3-faq-q" aria-expanded={on} aria-controls={`l3-faq-${i}`} id={`l3-faq-q-${i}`} onClick={() => setOpen(on ? null : i)}>
                    {f.q}
                    <Icon d="M12 5v14M5 12h14" size={18} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div id={`l3-faq-${i}`} role="region" aria-labelledby={`l3-faq-q-${i}`} className="l3-faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
        <p className="l3-pricing-note"><Link to="/faq">See every question on the FAQ page</Link></p>
      </div>
    </section>
  );
}

/* ========================================================== 11. FINAL CTA */

function FinalCta({ api }: { api: Api }) {
  return (
    <section className="l3-final" data-section="final" id="get-started">
      <Scene kind="globe" speed={0.035} distance={6.4} className="l3-final-scene" />
      <div className="l3-final-shade" aria-hidden="true" />
      <div className="l3-chip-float l3-cf-a" aria-hidden="true"><Icon d={P.search} size={14} /> Issue found</div>
      <div className="l3-chip-float l3-cf-b" aria-hidden="true"><Icon d={P.chart} size={14} /> Severity ranked</div>
      <div className="l3-chip-float l3-cf-c" aria-hidden="true"><Icon d={P.check} size={14} /> Report shared</div>
      <div className="lpx-container l3-final-in">
        <Reveal>
          <span className="l3-kicker"><i />Get started</span>
          <h2 className="l3-h2 l3-final-h"><Words text="Your Site Has Issues You Have Not Seen." accent="Find Them First." /></h2>
          <p className="l3-lead">Create a free account, add your first project and run your first audit today.</p>
          <div className="l3-actions l3-actions-c">
            <Link className="l7-btn l7-btn-primary l7-btn-lg l3-btn" to="/signup">Start Your Free Account <Icon d={P.arrow} size={16} /></Link>
            <Btn lg kind="ghost" onClick={api.contact}>Talk To Our Team</Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------- sticky CTA */

function StickyCta({ signup }: { signup: () => void }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => {
      const y = window.scrollY;
      const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 1100;
      setShow(y > 700 && !nearEnd);
    };
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <LxPortal>
    <div className="l7-sticky" data-show={show} aria-hidden={!show}>
      <span className="l7-sticky-text"><span className="l7-dot" /> Start auditing on the Free plan</span>
      <div className="l7-sticky-actions">
        <button type="button" className="l7-btn l7-btn-ghost" tabIndex={show ? 0 : -1} onClick={() => scrollToId('pricing')}>Pricing</button>
        <button type="button" className="l7-btn l7-btn-primary" tabIndex={show ? 0 : -1} onClick={signup}>Get Started Free</button>
      </div>
    </div>
    </LxPortal>
  );
}

export default function LerixoPage() {
  usePageMeta({ title: LERIXO_TITLE, description: LERIXO_DESCRIPTION, path: '/lerixo' });
  const navigate = useNavigate();
  const api: Api = { signup: () => navigate('/signup'), go: (url) => navigate(url), contact: () => navigate('/contact') };
  const [tab, setTab] = useState('audits');
  const openFeature = (k: string) => {
    setTab(k);
    scrollToId('showcase');
  };
  const explore = () => scrollToId('showcase');
  return (
    <MotionConfig reducedMotion="user">
      <div className="lx-page l7 l3 min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-full focus:bg-brand focus:text-white">Skip to content</a>
        <MarketingHeader />
        <main id="main">
          <Hero api={api} />
          <Ticker />
          <Discovery api={api} />
          <Engine openFeature={openFeature} />
          <Showcase api={api} tab={tab} setTab={setTab} />
          <Integrations api={api} />
          <HowItWorks api={api} />
          <Compare api={api} />
          <Audience api={api} />
          <PricingSection />
          <Faq />
          <FinalCta api={api} />
        </main>
        <LerixoFooter />
        <StickyCta signup={api.signup} />
        <PromoPopup onExplore={explore} />
      </div>
    </MotionConfig>
  );
}
