import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check, CheckCircle2, FileDown, Globe, ListChecks, Lightbulb, Pause, Play, Search, Settings2, Share2, SlidersHorizontal, Zap,
  type LucideIcon,
} from 'lucide-react';
import { MODULES } from '../../content/catalog';
import { cn } from '../../lib/cn';

type Step = { title: string; text: string; icon: LucideIcon };

export const WORKFLOW_STEPS: Step[] = [
  { title: 'Enter Your Website URL', text: 'Paste any public URL. No install, no code on your site.', icon: Globe },
  { title: 'Configure the Project', text: 'Add your brand colours, expected tracking IDs and crawl settings.', icon: Settings2 },
  { title: 'Select Testing Modules', text: 'Choose from 20 modules. Optional ones (Live browser, GTmetrix) stay off until you switch them on.', icon: SlidersHorizontal },
  { title: 'Start the Audit', text: 'Static modules finish in seconds. The optional Live browser module also tests your site in a real Chromium browser.', icon: Zap },
  { title: 'Review Detected Issues', text: 'Every finding is sorted by severity: Critical, Major, Warning, Notice, Suggestion.', icon: ListChecks },
  { title: 'Understand the Fix', text: 'Each finding explains what is wrong, where it is and how to fix it.', icon: Lightbulb },
  { title: 'Export & Share Reports', text: 'PDF, JSON or CSV exports and signed share links (plan limits apply).', icon: FileDown },
];

const STEP_MS = 3200;
const PREVIEW_MODULES = MODULES.slice(0, 6);
const SAMPLE_FINDINGS = [
  { sev: 'Critical', cls: 'bg-rose-500', title: 'DMARC policy missing', mod: 'DNS & email-auth' },
  { sev: 'Major', cls: 'bg-orange-500', title: 'Render-blocking script in <head>', mod: 'Performance' },
  { sev: 'Warning', cls: 'bg-amber-500', title: '3 images without alt text', mod: 'Accessibility' },
  { sev: 'Notice', cls: 'bg-sky-500', title: 'Meta description over 160 characters', mod: 'SEO' },
];

/** Browser-window mock that changes with the active step. Clearly an illustration — no real data. */
function Preview({ step }: { step: number }) {
  const url = 'https://your-site.com';
  return (
    <div className="rounded-2xl border border-line bg-surface shadow-2xl shadow-shade/20 overflow-hidden">
      <div className="h-9 px-3 flex items-center gap-2 border-b border-line bg-subtle">
        <span className="flex gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-rose-400/70" /><i className="w-2.5 h-2.5 rounded-full bg-amber-400/70" /><i className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" /></span>
        <div className="flex-1 mx-2 h-6 rounded-md bg-surface border border-line flex items-center gap-1.5 px-2 text-[11px] font-mono text-muted truncate">
          <Search className="w-3 h-3 shrink-0" />{step === 0 ? <TypedText text={url} /> : url}
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider text-muted">Illustration</span>
      </div>
      <div className="relative h-[300px] p-5 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="h-full">
            {step === 0 && (
              <div className="h-full flex flex-col justify-center gap-4">
                <div className="text-xs font-bold text-ink">New project</div>
                <div className="h-11 rounded-xl border border-brand bg-subtle flex items-center px-3 text-sm font-mono text-ink"><TypedText text={url} /><span className="w-px h-4 bg-brand ml-0.5 animate-pulse" /></div>
                <div className="h-10 rounded-full bg-brand text-white text-sm font-semibold flex items-center justify-center">Continue</div>
              </div>
            )}
            {step === 1 && (
              <div className="space-y-3">
                <div className="text-xs font-bold text-ink">Project settings</div>
                {[['Primary colour', '#10B981'], ['Brand font', 'Inter'], ['GA4 measurement ID', 'G-XXXXXXX'], ['Pages to crawl', '50']].map(([k, val], i) => (
                  <motion.div key={k} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }}
                    className="flex items-center justify-between rounded-xl border border-line bg-subtle px-3 py-2 text-xs">
                    <span className="text-muted">{k}</span><span className="font-mono text-ink flex items-center gap-1.5">{k === 'Primary colour' && <i className="w-3 h-3 rounded bg-emerald-500" />}{val}</span>
                  </motion.div>
                ))}
              </div>
            )}
            {step === 2 && (
              <div className="grid grid-cols-2 gap-2">
                {PREVIEW_MODULES.map((m, i) => (
                  <motion.div key={m.slug} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
                    className="flex items-center justify-between rounded-xl border border-line bg-subtle px-3 py-2.5">
                    <span className="flex items-center gap-2 text-xs font-semibold text-ink"><m.icon className="w-3.5 h-3.5 text-brand-ink" />{m.name}</span>
                    <span className={cn('w-7 h-4 rounded-full p-0.5 flex', i === 4 ? 'bg-line-strong' : 'bg-brand justify-end')}><i className="w-3 h-3 rounded-full bg-white" /></span>
                  </motion.div>
                ))}
                <div className="col-span-2 text-[11px] text-muted mt-1">+ {MODULES.length - PREVIEW_MODULES.length} more modules</div>
              </div>
            )}
            {step === 3 && (
              <div className="h-full flex flex-col justify-center gap-3">
                <div className="flex items-center justify-between text-xs"><span className="font-bold text-ink">Auditing your-site.com</span><span className="font-mono text-brand-ink">running</span></div>
                <div className="h-2 rounded-full bg-subtle overflow-hidden"><motion.div className="h-full bg-brand" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 2.6, ease: 'easeInOut' }} /></div>
                <div className="relative rounded-xl border border-line bg-subtle h-32 overflow-hidden">
                  <div className="absolute inset-3 space-y-2">{[80, 60, 90, 45, 70].map((w, i) => <div key={i} className="h-2 rounded bg-line" style={{ width: `${w}%` }} />)}</div>
                  <motion.div className="absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-brand/25 to-transparent" initial={{ top: '-20%' }} animate={{ top: '100%' }} transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }} />
                </div>
                <div className="text-[11px] font-mono text-muted">Checking performance · seo · accessibility · security …</div>
              </div>
            )}
            {step === 4 && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-ink mb-1">Findings by severity</div>
                {SAMPLE_FINDINGS.map((f, i) => (
                  <motion.div key={f.title} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }}
                    className="flex items-center gap-3 rounded-xl border border-line bg-subtle px-3 py-2">
                    <i className={cn('w-2 h-2 rounded-full shrink-0', f.cls)} />
                    <span className="flex-1 min-w-0"><span className="block text-xs font-semibold text-ink truncate">{f.title}</span><span className="block text-[10px] text-muted">{f.mod}</span></span>
                    <span className="text-[10px] font-mono text-muted">{f.sev}</span>
                  </motion.div>
                ))}
              </div>
            )}
            {step === 5 && (
              <div className="rounded-xl border border-line bg-subtle p-4 space-y-3">
                <div className="flex items-center gap-2"><i className="w-2 h-2 rounded-full bg-orange-500" /><span className="text-xs font-bold text-ink">Render-blocking script in &lt;head&gt;</span></div>
                <div className="text-[11px] text-body"><b className="text-ink">Where:</b> <span className="font-mono">/index.html · line 14</span></div>
                <div className="text-[11px] text-body"><b className="text-ink">Why it matters:</b> the browser waits for this script before showing the page.</div>
                <div className="rounded-lg bg-surface border border-line p-2.5 text-[11px] font-mono text-brand-ink">&lt;script src="/app.js" defer&gt;&lt;/script&gt;</div>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-300"><CheckCircle2 className="w-3.5 h-3.5" /> Re-run the audit to confirm the fix</div>
              </div>
            )}
            {step === 6 && (
              <div className="h-full flex flex-col justify-center gap-3">
                {[{ i: FileDown, t: 'Audit report.pdf' }, { i: FileDown, t: 'findings.csv' }, { i: Share2, t: 'Signed share link · expires in 7 days' }].map((r, idx) => (
                  <motion.div key={r.t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.15 }}
                    className="flex items-center gap-3 rounded-xl border border-line bg-subtle px-3 py-2.5 text-xs text-ink">
                    <r.i className="w-4 h-4 text-brand-ink" /><span className="flex-1">{r.t}</span><Check className="w-4 h-4 text-emerald-500" />
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function TypedText({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (reduce) return;
    setN(0);
    const id = window.setInterval(() => setN((x) => (x >= text.length ? x : x + 1)), 55);
    return () => window.clearInterval(id);
  }, [text, reduce]);
  return <>{text.slice(0, n)}</>;
}

/** Seven-step animated workflow. Auto-advances, pauses on hover/focus, and stops for reduced-motion users. */
export function Workflow({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const playing = !paused && !reduce;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % WORKFLOW_STEPS.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [active, playing]);

  const progress = (active / (WORKFLOW_STEPS.length - 1)) * 100;

  return (
    <div className={cn('grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-12 items-center', className)}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div>
        <ol className="relative space-y-1" aria-label="How Website Tester works" data-reveal-stagger="left">
          {/* connecting line + progress */}
          <span aria-hidden className="absolute left-[27.5px] top-7 bottom-7 w-px bg-line">
            <motion.span className="absolute inset-x-0 top-0 bg-brand" animate={{ height: `${progress}%` }} transition={{ duration: 0.4 }} />
          </span>
          {WORKFLOW_STEPS.map((s, i) => {
            const done = i < active;
            const current = i === active;
            return (
              <li key={s.title}>
                <button type="button" onClick={() => { setActive(i); setPaused(true); }} aria-current={current ? 'step' : undefined}
                  className={cn('wt-card wt-card-step relative w-full text-left flex gap-4 rounded-2xl p-2 pr-3 border', current ? 'bg-brand-soft border-brand/30' : 'border-transparent hover:bg-subtle')}>
                  <span className={cn('relative z-10 w-6 h-6 m-2 mr-0 shrink-0 rounded-full border-2 flex items-center justify-center text-[11px] font-bold transition',
                    current ? 'border-brand bg-brand text-white shadow-[0_0_0_6px_rgb(16_185_129/0.15)]' : done ? 'border-brand bg-surface text-brand-ink' : 'border-line-strong bg-surface text-muted')}>
                    {done ? <Check className="w-3.5 h-3.5" /> : i + 1}
                  </span>
                  <span className="py-1.5 min-w-0">
                    <span className={cn('flex items-center gap-2 text-sm font-bold', current ? 'text-ink' : 'text-body')}><s.icon className="wt-card-icon w-4 h-4 text-brand-ink rounded" />{s.title}</span>
                    <AnimatePresence initial={false}>
                      {current && (
                        <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="block overflow-hidden text-[13px] text-body mt-1 leading-relaxed">{s.text}</motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-4 flex items-center gap-3 pl-2">
          {!reduce && (
            <button type="button" onClick={() => setPaused((p) => !p)} className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-line text-xs font-semibold text-body hover:text-ink hover:bg-subtle">
              {paused ? <><Play className="w-3.5 h-3.5" /> Play</> : <><Pause className="w-3.5 h-3.5" /> Pause</>}
            </button>
          )}
          <span className="text-xs font-mono text-muted">Step {active + 1} of {WORKFLOW_STEPS.length}</span>
        </div>
      </div>
      <div className="min-w-0"><Preview step={active} /></div>
    </div>
  );
}
