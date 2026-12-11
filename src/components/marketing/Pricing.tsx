import { useId, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion'; // interactive result transitions only; scroll reveals use lib/reveal
import { AlertTriangle, ArrowRight, Building2, Check, Code2, Info, Minus, Sparkles, Store, Users, UserRound, Zap, type LucideIcon } from 'lucide-react';
import { PLANS } from '../../content/catalog';
import {
  COMPARISON, FREQUENCY, PERSONAS, PLAN_LIMITS, PLAN_NAMES, recommendPlan, type Cell, type Frequency, type PlanName,
} from '../../content/plans';
import { Badge, ButtonLink } from '../ui/core';
import { cn } from '../../lib/cn';
import { balancedGrid } from '../../lib/grid';

const ctaTo = (p: PlanName) => (p === 'Enterprise' ? '/contact' : '/signup');

/** Plan selected on the page (kept in ?plan= so it survives reloads and links); highlights the comparison column. */
function useSelectedPlan(): [PlanName | null, (p: PlanName) => void] {
  const [sp, setSp] = useSearchParams();
  const v = sp.get('plan') as PlanName | null;
  const sel = v && (PLAN_NAMES as readonly string[]).includes(v) ? v : null;
  return [sel, (p) => setSp((prev) => { const n = new URLSearchParams(prev); if (n.get('plan') === p) n.delete('plan'); else n.set('plan', p); return n; }, { replace: true, preventScrollReset: true })];
}

const TIER_ICONS: Record<PlanName, LucideIcon> = { Free: UserRound, Pro: Zap, Enterprise: Building2 };

/** Plain-language help for the technical terms in the plan lists (explains the published features; adds none). */
const FEATURE_TIPS: Record<string, string> = {
  '7-day report share links': 'A public, read-only link to a report that expires after 7 days.',
  'All 20 audit modules + Live Browser': 'Live Browser is an optional module (off by default) that runs a real Chromium browser in the background to catch JavaScript errors, measure Core Web Vitals and check mobile tap targets.',
  'REST API keys & HMAC webhooks': 'API keys let your own tools call the REST API. Webhooks carry a signature (HMAC) so your server can check that each delivery came from Website Tester.',
  'Multi-company RBAC & priority SLA': 'RBAC is role-based access control: you give each member a role, across more than one company. SLA is the service-level agreement that sets priority support terms.',
};
/** Features shown with a stronger weight (the headline differences between plans). */
const KEY_FEATURES = new Set(['All 20 audit modules + Live Browser', 'REST API keys & HMAC webhooks', 'Multi-company RBAC & priority SLA']);

function FeatureTip({ id, text }: { id: string; text: string }) {
  return (
    <span className="group/tip relative inline-flex align-middle ml-1">
      <button type="button" aria-describedby={id} aria-label="What does this mean?"
        className="wt-focus w-5 h-5 -my-0.5 rounded-full inline-flex items-center justify-center text-muted hover:text-brand-ink focus:text-brand-ink">
        <Info className="w-3.5 h-3.5" />
      </button>
      <span id={id} role="tooltip"
        className="pointer-events-none absolute z-20 bottom-full right-0 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 mb-2 w-60 rounded-xl border border-line-strong bg-surface px-3 py-2 text-[12px] font-normal leading-relaxed text-body shadow-xl invisible opacity-0 transition-opacity duration-200 group-hover/tip:visible group-hover/tip:opacity-100 group-focus-within/tip:visible group-focus-within/tip:opacity-100">
        {text}
      </span>
    </span>
  );
}

const cardGrid = balancedGrid(PLANS.length, { max: 3, orphans: 'center', gap: 'gap-5 lg:gap-6' });

export function PlanCards() {
  const [selected, select] = useSelectedPlan();
  const uid = useId();
  return (
    <div data-reveal-stagger="up" className={cn(cardGrid.container, 'items-stretch pt-3')}>
      {PLANS.map((p, i) => {
        const name = p.name as PlanName;
        const l = PLAN_LIMITS[name];
        const isSel = selected === name;
        const TierIcon = TIER_ICONS[name];
        return (
          <div key={p.name} className={cardGrid.item(i)}>
            <div data-plan-card={p.name} data-tier={p.name} data-selected={isSel || undefined}
              className="wt-plan h-full flex flex-col p-6 sm:p-7 lg:p-8">
              {p.badge && (
                <span className="wt-plan-badge absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md shadow-brand/25 whitespace-nowrap">
                  <Sparkles className="w-3 h-3" aria-hidden />{p.badge}
                </span>
              )}

              {/* plan name */}
              <div className="flex items-center gap-3">
                <span className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border',
                  name === 'Pro' ? 'bg-brand text-white border-transparent' : 'bg-subtle text-brand-ink border-line')}>
                  <TierIcon className="w-5 h-5" aria-hidden />
                </span>
                <h2 className="text-xl font-bold tracking-tight text-ink">{p.name}</h2>
                {isSel && <Badge tone="brand" className="ml-auto">Comparing</Badge>}
              </div>

              {/* price */}
              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-5xl font-extrabold tracking-tight text-ink leading-none">{p.price}</span>
                <span className="text-sm font-medium text-muted">{p.period}</span>
              </div>

              {/* quotas */}
              <dl className="mt-6 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-subtle/70 border border-line px-3.5 py-2.5"><dt className="text-[10px] uppercase tracking-wider text-muted font-bold">Projects</dt><dd className="text-base font-bold text-ink">{l.projects}</dd></div>
                <div className="rounded-xl bg-subtle/70 border border-line px-3.5 py-2.5"><dt className="text-[10px] uppercase tracking-wider text-muted font-bold">Audits / mo</dt><dd className="text-base font-bold text-ink">{l.auditsPerMonth === null ? 'Unlimited*' : l.auditsPerMonth.toLocaleString('en-US')}</dd></div>
              </dl>

              {/* features */}
              <div className="mt-6 pt-6 border-t border-line flex-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-muted">What's included</div>
                <ul className="mt-3.5 space-y-3 text-sm">
                  {p.features.map((f, j) => {
                    const key = KEY_FEATURES.has(f);
                    const tip = FEATURE_TIPS[f];
                    return (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className={cn('wt-plan-check mt-px w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0',
                          key ? 'bg-brand text-white' : 'bg-brand-soft text-brand-ink')}>
                          <Check className="w-3 h-3" strokeWidth={3} aria-hidden />
                        </span>
                        <span className={cn('leading-snug', key ? 'text-ink font-semibold' : 'text-body')}>
                          {f}{tip && <FeatureTip id={`${uid}-${i}-${j}`} text={tip} />}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* actions */}
              <ButtonLink to={ctaTo(name)} variant={p.highlight || isSel ? 'primary' : 'secondary'} className="wt-plan-cta mt-8 w-full">
                {p.cta} <ArrowRight className="w-4 h-4" />
              </ButtonLink>
              <button type="button" aria-pressed={isSel} onClick={() => select(name)}
                className="wt-focus mt-2 w-full text-xs font-semibold text-body hover:text-ink py-1.5 rounded-lg inline-flex items-center justify-center gap-1.5">
                {isSel ? <><Check className="w-3.5 h-3.5 text-brand-ink" />Highlighted in the comparison</> : 'Compare this plan'}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function CellView({ c }: { c: Cell }) {
  if (c.kind === 'value') return <span className="text-ink font-semibold">{c.text}</span>;
  if (c.kind === 'included') return <span className="inline-flex items-center gap-1.5 text-ink"><Check className="w-4 h-4 text-brand-ink shrink-0" aria-hidden /><span>{c.text ?? 'Included'}</span></span>;
  return <span className="inline-flex items-center gap-1.5 text-muted"><Minus className="w-4 h-4 shrink-0" aria-hidden /><span className="text-xs">Not listed</span></span>;
}

export function PlanComparison() {
  const [selected] = useSelectedPlan();
  const [hover, setHover] = useState<PlanName | null>(null);
  const colCls = (p: PlanName) => cn('transition-colors', hover === p ? 'bg-brand-soft/70' : selected === p ? 'bg-brand-soft/50' : !selected && p === 'Pro' && 'bg-brand-soft/30');
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5"><Check className="w-4 h-4 text-brand-ink" />Listed for this plan</span>
        <span className="inline-flex items-center gap-1.5"><Minus className="w-4 h-4" />Not listed for this plan. Ask sales before you rely on it.</span>
      </div>
      {/* desktop / tablet table */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full text-sm" onMouseLeave={() => setHover(null)}>
          <caption className="sr-only">Plan comparison</caption>
          <thead className="sticky top-0">
            <tr className="border-b border-line bg-subtle/60">
              <th scope="col" className="px-5 py-4 text-left text-[11px] uppercase tracking-wider text-muted w-[34%]">Feature</th>
              {PLAN_NAMES.map((p) => (
                <th key={p} scope="col" data-plan-col={p} data-selected={selected === p || undefined} onMouseEnter={() => setHover(p)} className={cn('px-5 py-4 text-left', colCls(p))}>
                  <div className="text-sm font-bold text-ink flex items-center gap-1.5">{p}{selected === p && <Badge tone="brand">Selected</Badge>}</div>
                  <div className="text-xs font-mono text-muted font-normal">{PLANS.find((x) => x.name === p)!.price} {PLANS.find((x) => x.name === p)!.period}</div>
                </th>
              ))}
            </tr>
          </thead>
          {COMPARISON.map((g) => (
            <tbody key={g.title} className="divide-y divide-line">
              <tr><th colSpan={4} scope="colgroup" className="px-5 pt-5 pb-2 text-left text-[11px] font-bold uppercase tracking-wider text-brand-ink">{g.title}</th></tr>
              {g.rows.map((r) => (
                <tr key={r.feature} className="hover:bg-subtle/50 transition-colors">
                  <th scope="row" className="px-5 py-3 text-left font-semibold text-ink align-top">{r.feature}{r.hint && <span className="block text-[11px] font-normal text-muted mt-0.5">{r.hint}</span>}</th>
                  {PLAN_NAMES.map((p) => <td key={p} onMouseEnter={() => setHover(p)} className={cn('px-5 py-3 align-top', colCls(p))}><CellView c={r.cells[p]} /></td>)}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      {/* mobile: one card per plan */}
      <div className="md:hidden space-y-4">
        {PLAN_NAMES.map((p) => (
          <details key={p} className={cn('group rounded-2xl border bg-surface', selected === p ? 'border-brand' : 'border-line')} open={selected ? selected === p : p === 'Pro'}>
            <summary className="list-none cursor-pointer px-4 py-3 flex items-center justify-between">
              <span className="font-bold text-ink">{p}</span><span className="text-xs font-mono text-muted">{PLANS.find((x) => x.name === p)!.price} {PLANS.find((x) => x.name === p)!.period}</span>
            </summary>
            <dl className="px-4 pb-4 divide-y divide-line">
              {COMPARISON.flatMap((g) => g.rows).map((r) => (
                <div key={r.feature} className="py-2.5 flex items-start justify-between gap-4 text-sm">
                  <dt className="text-body">{r.feature}</dt><dd className="text-right shrink-0"><CellView c={r.cells[p]} /></dd>
                </div>
              ))}
            </dl>
          </details>
        ))}
      </div>
      <p className="text-xs text-muted flex items-start gap-1.5"><Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />
        This table shows only what each plan card publishes. Upgrading raises the project and audit limits. For anything marked “Not listed”, contact sales to confirm. * Enterprise audits are “Unlimited / custom”.</p>
    </div>
  );
}

const PERSONA_ICONS: Record<string, LucideIcon> = { 'Individual developer': Code2, Freelancer: UserRound, 'Small business': Store, 'Development team / agency': Building2 };

export function PlanPersonas() {
  return (
    <div data-reveal-stagger="up" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {PERSONAS.map((p) => {
        const Icon = PERSONA_ICONS[p.who] ?? Users;
        return (
          <article key={p.who}
            className="wt-card wt-card-soft p-5 rounded-2xl bg-surface border border-line flex flex-col">
            <span className="wt-card-icon w-10 h-10 rounded-xl bg-brand-soft text-brand-ink flex items-center justify-center"><Icon className="w-5 h-5" /></span>
            <h3 className="mt-3 text-sm font-bold text-ink">{p.who}</h3>
            <p className="text-[13px] text-body mt-0.5">{p.text}</p>
            <p className="text-[12px] text-muted mt-2"><span className="font-semibold text-body">Needs: </span>{p.needs}</p>
            <div className="mt-4 pt-4 border-t border-line flex-1">
              <div className="flex items-center gap-2"><span className="text-[11px] uppercase tracking-wider font-bold text-muted">Suggested</span><Badge tone="brand">{p.plan}</Badge></div>
              <p className="text-[13px] text-body mt-2 leading-relaxed">{p.why}</p>
              {p.alt && <p className="text-[12px] text-muted mt-2">{p.alt}</p>}
            </div>
          </article>
        );
      })}
    </div>
  );
}

/** Interactive recommender. Uses only the published limits and says so when no plan fits. */
export function PlanRecommender() {
  const uid = useId();
  const [sites, setSites] = useState('3');
  const [frequency, setFrequency] = useState<Frequency>('weekly');
  const [team, setTeam] = useState(false);
  const raw = sites.trim();
  const n = Number(raw);
  const valid = raw !== '' && Number.isInteger(n) && n >= 1 && n <= 100000;
  const rec = valid ? recommendPlan({ sites: n, frequency, team }) : null;

  return (
    <div className="grid lg:grid-cols-[1fr_1.15fr] gap-6 rounded-3xl border border-line bg-surface p-5 sm:p-7">
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()} noValidate aria-label="Plan recommender">
        <div>
          <label htmlFor={`${uid}-sites`} className="block text-sm font-semibold text-ink">How many websites do you need to test?</label>
          <input id={`${uid}-sites`} type="number" min={1} inputMode="numeric" value={sites} onChange={(e) => setSites(e.target.value)}
            aria-invalid={!valid} aria-describedby={`${uid}-sites-err`}
            className="mt-2 w-full h-11 rounded-xl bg-subtle border border-line px-3 text-sm text-ink focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/10" />
          {!valid && <p id={`${uid}-sites-err`} role="alert" className="text-xs text-rose-600 dark:text-rose-300 mt-1.5">Enter a whole number of websites, 1 or more.</p>}
        </div>
        <fieldset>
          <legend className="text-sm font-semibold text-ink">How often will you test each site?</legend>
          <div className="mt-2 grid sm:grid-cols-3 gap-2">
            {(Object.keys(FREQUENCY) as Frequency[]).map((f) => (
              <label key={f} className={cn('cursor-pointer rounded-xl border px-3 py-2.5 text-sm transition', frequency === f ? 'border-brand bg-brand-soft text-brand-ink font-semibold' : 'border-line bg-subtle text-body hover:border-line-strong')}>
                <input type="radio" name={`${uid}-freq`} value={f} checked={frequency === f} onChange={() => setFrequency(f)} className="sr-only" />{FREQUENCY[f].label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold text-ink">Do you work alone or with a team?</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[{ v: false, l: 'Alone' }, { v: true, l: 'With a team' }].map((o) => (
              <label key={o.l} className={cn('cursor-pointer rounded-xl border px-3 py-2.5 text-sm transition', team === o.v ? 'border-brand bg-brand-soft text-brand-ink font-semibold' : 'border-line bg-subtle text-body hover:border-line-strong')}>
                <input type="radio" name={`${uid}-team`} checked={team === o.v} onChange={() => setTeam(o.v)} className="sr-only" />{o.l}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="text-xs text-muted">We estimate audits per month as websites × how often you test. This runs in your browser, and nothing is sent.</p>
      </form>

      <div aria-live="polite" className="min-h-[240px]">
        <AnimatePresence mode="wait">
          {rec && (
            <motion.div key={rec.fits ? `${rec.plan}-${rec.auditsNeeded}-${team}` : `none-${rec.auditsNeeded}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}
              className={cn('h-full rounded-2xl border p-5 sm:p-6', rec.fits ? 'border-brand/40 bg-brand-soft/40' : 'border-amber-300 dark:border-amber-400/40 bg-amber-50/60 dark:bg-amber-500/10')}>
              {rec.fits ? (
                <>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-muted">Recommended plan</div>
                  <div className="mt-1 flex items-baseline gap-3"><span className="text-3xl font-extrabold text-ink">{rec.plan}</span>
                    <span className="text-sm font-mono text-muted">{PLANS.find((x) => x.name === rec.plan)!.price} {PLANS.find((x) => x.name === rec.plan)!.period}</span></div>
                  <div className="mt-4 text-sm font-semibold text-ink">Why</div>
                  <ul className="mt-1.5 space-y-1.5">{rec.reasons.map((r) => <li key={r} className="text-[13px] text-body flex gap-2"><Check className="w-4 h-4 text-brand-ink mt-0.5 shrink-0" />{r}</li>)}</ul>
                  {rec.caveats.length > 0 && (
                    <ul className="mt-3 space-y-1.5">{rec.caveats.map((c) => <li key={c} className="text-[12px] text-body flex gap-2"><Info className="w-4 h-4 text-muted mt-0.5 shrink-0" />{c}</li>)}</ul>
                  )}
                  <ButtonLink to={ctaTo(rec.plan)} className="mt-5">{rec.plan === 'Enterprise' ? 'Contact sales' : `Start with ${rec.plan}`} <ArrowRight className="w-4 h-4" /></ButtonLink>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold"><AlertTriangle className="w-5 h-5" />No Published Plan Fits</div>
                  <ul className="mt-3 space-y-1.5">{rec.reasons.map((r) => <li key={r} className="text-[13px] text-body">{r}</li>)}</ul>
                  <ButtonLink to="/contact" variant="secondary" className="mt-5">Contact sales <ArrowRight className="w-4 h-4" /></ButtonLink>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
