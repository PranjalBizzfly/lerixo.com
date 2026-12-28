import { Link } from 'react-router-dom';
import {
  ArrowRight, Check, Cpu, FileSearch, Info, Lightbulb, ListChecks, Sparkles, Target, Workflow as WorkflowIcon,
} from 'lucide-react';
import type { AuditModule } from '../../content/catalog';
import { MODULE_DETAILS, type ModuleDetail } from '../../content/moduleDetails';
import { SeverityPill } from '../ui/data';
import { Badge } from '../ui/core';
import { cn } from '../../lib/cn';
import { balancedGrid } from '../../lib/grid';

const TECH_TONE = { 'built-in': 'good', optional: 'info', 'requires-key': 'warn' } as const;
const TECH_LABEL = { 'built-in': 'Built in', optional: 'Optional', 'requires-key': 'Needs your key' } as const;

const SECTIONS = [
  { id: 'what', label: 'What it does', icon: Target },
  { id: 'how', label: 'How it works', icon: WorkflowIcon },
  { id: 'features', label: 'Key features', icon: ListChecks },
  { id: 'tech', label: 'Tools & technologies', icon: Cpu },
  { id: 'benefits', label: 'Benefits', icon: Sparkles },
  { id: 'use-case', label: 'Example use case', icon: Lightbulb },
  { id: 'output', label: 'Expected output', icon: FileSearch },
];

const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => {
  const s = SECTIONS.find((x) => x.id === id)!;
  return <h2 id={`m-${id}`} className="scroll-mt-24 flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-ink"><span className="w-8 h-8 rounded-lg bg-brand-soft text-brand-ink flex items-center justify-center"><s.icon className="w-4 h-4" /></span>{children}</h2>;
};


/** Animated, connected steps (horizontal on desktop, vertical on mobile). */
function Steps({ steps }: { steps: ModuleDetail['howItWorks'] }) {
  return (
    // One column per step on desktop (3–6 steps), so steps never wrap into an uneven second row.
    <ol className="relative grid gap-4 md:grid-cols-[repeat(var(--steps),minmax(0,1fr))]" style={{ ['--steps' as string]: steps.length }} data-reveal-stagger="up" data-delay="150">
      <span aria-hidden className="hidden md:block absolute top-5 h-px bg-line overflow-hidden" style={{ left: `calc(50% / ${steps.length})`, right: `calc(50% / ${steps.length})` }}>
        <span data-reveal="grow" className="block h-full bg-brand origin-left" />
      </span>
      {steps.map((s, i) => (
        <li key={s.title}
          className="relative flex md:flex-col md:items-center md:text-center gap-3">
          <span className="relative z-10 w-10 h-10 shrink-0 rounded-full bg-surface border-2 border-brand text-brand-ink font-bold text-sm flex items-center justify-center shadow-[0_0_0_6px_var(--wt-canvas)]">{i + 1}</span>
          <div className="md:mt-2"><div className="text-sm font-bold text-ink">{s.title}</div><p className="text-[13px] text-body mt-1 leading-relaxed">{s.text}</p></div>
        </li>
      ))}
    </ol>
  );
}

function FeatureCard({ f, i }: { f: ModuleDetail['features'][number]; i: number }) {
  return (
    <div className="wt-card h-full rounded-2xl bg-surface border border-line p-4">
      <div className="flex items-start gap-3">
        <span className="w-7 h-7 rounded-lg bg-brand-soft text-brand-ink flex items-center justify-center shrink-0"><Check className="w-4 h-4" /></span>
        <div><div className="text-sm font-semibold text-ink">{f.title}</div><p className="text-[13px] text-body mt-1 leading-relaxed">{f.text}</p></div>
      </div>
    </div>
  );
}

export function ModuleExplainer({ m }: { m: AuditModule }) {
  const d = MODULE_DETAILS[m.slug];
  const featGrid = balancedGrid(d?.features.length ?? 0, { max: 3, gap: 'gap-3' });
  const benGrid = balancedGrid(d?.benefits.length ?? 0, { max: 3, gap: 'gap-3' });
  if (!d) return null;
  return (
    <div className="grid lg:grid-cols-[220px_1fr] gap-8 lg:gap-12 items-start">
      {/* in-page navigation */}
      <nav aria-label="On this page" className="hidden lg:block sticky top-24">
        <div data-reveal="fade" className="text-[11px] font-bold uppercase tracking-wider text-muted mb-2 px-3">On this page</div>
        <ul className="space-y-0.5" data-reveal-stagger="left">
          {SECTIONS.map((s) => <li key={s.id}><a href={`#m-${s.id}`} className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[13px] text-body hover:bg-subtle hover:text-ink"><s.icon className="w-3.5 h-3.5 text-brand-ink" />{s.label}</a></li>)}
        </ul>
      </nav>

      <div className="space-y-12 min-w-0">
        <section data-reveal="up" aria-labelledby="m-what" className="space-y-3">
          <H2 id="what">What It Does</H2>
          <p className="text-[15px] text-body leading-relaxed max-w-3xl">{d.whatItDoes}</p>
          <ul className="flex flex-wrap gap-2 pt-1">{m.checks.map((c) => <li key={c} className="px-2.5 py-1 rounded-full bg-subtle border border-line text-xs text-ink">{c}</li>)}</ul>
          {m.note && <p className="flex items-start gap-2 text-[13px] text-body rounded-xl bg-subtle border border-line px-3 py-2 max-w-3xl"><Info className="w-4 h-4 text-brand-ink mt-0.5 shrink-0" />{m.note}</p>}
        </section>

        <section aria-labelledby="m-how" className="space-y-5">
          <H2 id="how">How It Works</H2>
          <Steps steps={d.howItWorks} />
        </section>

        <section aria-labelledby="m-features" className="space-y-4">
          <H2 id="features">Key Features</H2>
          <div data-reveal-stagger="up" className={featGrid.container}>{d.features.map((f, i) => <div key={f.title} className={featGrid.item(i)}><FeatureCard f={f} i={i} /></div>)}</div>
        </section>

        <section data-reveal="up" aria-labelledby="m-tech" className="space-y-4">
          <H2 id="tech">Tools & Technologies</H2>
          <div className="rounded-2xl border border-line bg-surface divide-y divide-line">
            {d.technologies.map((t) => (
              <div key={t.name} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <div className="sm:w-64 shrink-0 text-sm font-semibold text-ink">{t.name}</div>
                <div className="flex-1 text-[13px] text-body">{t.role}</div>
                <Badge tone={TECH_TONE[t.status]} className="self-start sm:self-auto">{TECH_LABEL[t.status]}</Badge>
              </div>
            ))}
          </div>
          <Link to="/tools#technologies" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink hover:underline">All tools & technologies <ArrowRight className="w-3.5 h-3.5" /></Link>
        </section>

        <section aria-labelledby="m-benefits" className="space-y-4">
          <H2 id="benefits">Benefits</H2>
          <div data-reveal-stagger="up" className={benGrid.container}>
            {d.benefits.map((b, i) => (
              <div key={b} className={cn('wt-card wt-card-soft h-full p-4 rounded-2xl bg-surface border border-line', benGrid.item(i))}>
                <span className="w-7 h-7 rounded-lg bg-brand-soft text-brand-ink flex items-center justify-center text-xs font-bold">{i + 1}</span>
                <p className="mt-3 text-[13px] text-body leading-relaxed">{b}</p>
              </div>
            ))}
          </div>
        </section>

        <section data-reveal="up" aria-labelledby="m-use-case" className="space-y-4">
          <H2 id="use-case">Example Use Case</H2>
          <figure className="rounded-2xl border border-line bg-gradient-to-br from-brand-soft/50 to-transparent p-5">
            <figcaption className="text-xs font-bold uppercase tracking-wider text-brand-ink">{d.useCase.who}</figcaption>
            <p className="mt-2 text-[15px] text-ink leading-relaxed">{d.useCase.scenario}</p>
          </figure>
        </section>

        <section data-reveal="up" aria-labelledby="m-output" className="space-y-4">
          <H2 id="output">Expected Output</H2>
          <p className="text-[15px] text-body leading-relaxed max-w-3xl">{d.output.summary}</p>
          <div data-kb-skip className="rounded-2xl border border-line bg-surface overflow-hidden max-w-3xl">
            <div className="px-4 py-2 border-b border-line bg-subtle flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-muted"><span>Example finding</span><span>Illustration, not a real result</span></div>
            <div className="p-5 space-y-3">
              <div className="flex flex-wrap items-center gap-2"><SeverityPill severity={d.output.example.severity} /><span className="text-sm font-bold text-ink">{d.output.example.title}</span></div>
              <div className="text-[13px] text-body"><span className="font-semibold text-ink">Where: </span><span className="font-mono text-xs">{d.output.example.where}</span></div>
              <div className="text-[13px] text-body rounded-xl bg-brand-soft/50 border border-brand/20 px-3 py-2"><span className="font-semibold text-ink">How to fix: </span>{d.output.example.fix}</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
