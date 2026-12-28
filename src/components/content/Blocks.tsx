import { useState } from 'react';
import { headingCase } from '../../lib/headingCase';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Bell, Brush, Building2, ChartNoAxesCombined, Check, ChevronDown, Clock, Code2, Eye, FileText, Gauge, Globe,
  Layers, Lock, Search, Server, Share2, Shield, ShoppingCart, Sparkles, Terminal, Users, Zap, type LucideIcon,
} from 'lucide-react';
import type { Block, IconName } from '../../content/types';
import { CodeBlock } from '../ui/data';
import { Callout } from '../ui/feedback';
import { ButtonLink } from '../ui/core';
import { Figure } from './Figure';
import { cn } from '../../lib/cn';
import { balancedGrid } from '../../lib/grid';

export const ICONS: Record<IconName, LucideIcon> = {
  zap: Zap, search: Search, eye: Eye, shield: Shield, bell: Bell, chart: ChartNoAxesCombined, users: Users, code: Code2,
  globe: Globe, file: FileText, lock: Lock, sparkles: Sparkles, clock: Clock, layers: Layers, server: Server, check: Check,
  share: Share2, terminal: Terminal, gauge: Gauge, building: Building2, cart: ShoppingCart, brush: Brush,
};

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const SmartLink = ({ to, className, children }: { to: string; className?: string; children: React.ReactNode }) =>
  /^(https?:|mailto:)/.test(to) ? <a href={to} className={className}>{children}</a> : <Link to={to} className={className}>{children}</Link>;

function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-2.5">
      {items.map((it, i) => (
        <div key={it.q} className="rounded-2xl bg-surface border border-line overflow-hidden">
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="wt-focus w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm font-bold text-ink hover:text-brand-ink transition-colors">
            {it.q}<ChevronDown className={cn('w-4 h-4 text-brand-ink transition-transform shrink-0', open === i && 'rotate-180')} />
          </button>
          <div className="wt-collapse" data-open={open === i}><div><div className="px-5 pb-4 text-sm text-body leading-relaxed">{it.a}</div></div></div>
        </div>
      ))}
    </div>
  );
}

/** Renders the serialisable content model. `variant` tunes spacing for marketing vs. docs. */
export function Blocks({ blocks, variant = 'docs' }: { blocks: Block[]; variant?: 'docs' | 'marketing' }) {
  const prose = variant === 'docs';
  return (
    // Marketing: generous gaps between sections, but a heading stays close to the text it introduces.
    <div className={cn(prose ? 'space-y-5' : 'space-y-10 [&>h2:not(:last-child)]:!mb-4 [&>h2+p:not(:last-child)]:!mb-6')}>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2': return <h2 key={i} id={slugify(b.text)} data-reveal="up" className={cn('font-bold text-ink tracking-tight scroll-mt-24', prose ? 'text-xl pt-4' : 'text-2xl sm:text-3xl', blocks[i + 1]?.type === 'faq' && 'text-center')}>{headingCase(b.text)}</h2>;
          case 'h3': return <h3 key={i} id={slugify(b.text)} data-reveal="up" className="text-base font-bold text-ink scroll-mt-24">{headingCase(b.text)}</h3>;
          case 'p': return <p key={i} data-reveal="fade" className={cn('text-body leading-relaxed', prose ? 'text-[15px]' : 'text-base max-w-3xl')}>{b.text}</p>;
          case 'list': {
            // Docs: a plain reading list. Marketing: a panel whose column count follows the item count,
            // so short items (e.g. provider names) don't leave the right side of the page empty.
            if (prose || b.items.length < 4) return (
              <ul key={i} className="space-y-2" data-reveal-stagger="up">
                {b.items.map((it) => <li key={it} className="flex gap-2.5 text-[15px] text-body"><Check className="w-4 h-4 text-brand-ink mt-1 shrink-0" />{it}</li>)}
              </ul>
            );
            const n = b.items.length;
            const longest = Math.max(...b.items.map((x) => x.length));
            const cols = longest > 70 ? 'md:grid-cols-2' : n >= 8 && longest <= 32 ? 'grid-cols-2 lg:grid-cols-4' : n % 3 === 0 || n >= 5 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2';
            return (
              <ul key={i} className={cn('grid gap-x-8 gap-y-3 rounded-2xl border border-line bg-surface p-5 sm:p-6', cols)} data-reveal-stagger="up">
                {b.items.map((it) => <li key={it} className="flex gap-2.5 text-[15px] text-body"><Check className="w-4 h-4 text-brand-ink mt-1 shrink-0" />{it}</li>)}
              </ul>
            );
          }
          case 'steps': return (
            <ol key={i} className="space-y-3" data-reveal-stagger="left">
              {b.items.map((s, n) => (
                <li key={s.title} className="flex gap-4 p-4 rounded-2xl bg-surface border border-line">
                  <span className="w-8 h-8 rounded-full bg-brand text-white text-sm font-bold flex items-center justify-center shrink-0">{n + 1}</span>
                  <div><div className="text-sm font-bold text-ink">{s.title}</div><p className="text-sm text-body mt-0.5 leading-relaxed">{s.text}</p></div>
                </li>
              ))}
            </ol>
          );
          case 'callout': return <div key={i} data-reveal="up"><Callout tone={b.tone} title={b.title}>{b.text}</Callout></div>;
          case 'code': return <div key={i} data-reveal="up"><CodeBlock code={b.code} lang={b.lang} /></div>;
          case 'features': {
            const g = balancedGrid(b.items.length);
            return (
            <div key={i} className={g.container} data-reveal-stagger="up">
              {b.items.map((it, n) => {
                const Icon = ICONS[it.icon ?? 'check'] ?? Check;
                return (
                  <div key={it.title} className={cn('wt-card h-full p-5 rounded-2xl bg-surface border border-line', g.item(n))}>
                    <span className="wt-card-icon w-10 h-10 rounded-xl bg-brand-soft text-brand-ink flex items-center justify-center mb-3"><Icon className="w-5 h-5" /></span>
                    <div className="text-sm font-bold text-ink">{it.title}</div>
                    <p className="text-sm text-body mt-1 leading-relaxed">{it.text}</p>
                  </div>
                );
              })}
            </div>
            );
          }
          case 'figure': return <div key={i} data-reveal="scale"><Figure art={b.art} caption={b.caption} /></div>;
          case 'faq': return <div key={i} data-reveal="up" className="max-w-3xl mx-auto"><Faq items={b.items} /></div>;
          case 'table': return (
            <div key={i} data-reveal="up" className="overflow-x-auto rounded-2xl border border-line bg-surface">
              <table className="w-full text-sm">
                <thead><tr className="text-left text-[11px] uppercase tracking-wider text-muted border-b border-line">{b.head.map((h) => <th key={h} scope="col" className="px-4 py-2.5">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-line">{b.rows.map((r, ri) => <tr key={ri}>{r.map((c, ci) => <td key={ci} className={cn('px-4 py-2.5 align-top', ci === 0 ? 'font-semibold text-ink' : 'text-body')}>{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
          case 'links': {
            const g = balancedGrid(b.items.length, { max: 3, gap: 'gap-3' });
            return (
            <div key={i} className={g.container} data-reveal-stagger="up">
              {b.items.map((l, n) => (
                <SmartLink key={l.to} to={l.to} className={cn('wt-card group p-4 rounded-2xl bg-surface border border-line flex items-start justify-between gap-3', g.item(n))}>
                  <span><span className="block text-sm font-bold text-ink">{l.label}</span>{l.text && <span className="block text-xs text-muted mt-0.5">{l.text}</span>}</span>
                  <ArrowRight className="w-4 h-4 text-brand-ink mt-0.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </SmartLink>
              ))}
            </div>
            );
          }
          case 'cta': return (
            <div key={i} data-reveal="scale" className="relative overflow-hidden rounded-[28px] p-8 sm:p-12 text-center border border-line wt-cta-panel">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">{b.title}</h2>
              {b.text && <p className="text-sm sm:text-base text-body mt-2 max-w-xl mx-auto">{b.text}</p>}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <ButtonLink to={b.primary.to} size="lg">{b.primary.label} <ArrowRight className="w-4 h-4" /></ButtonLink>
                {b.secondary && <ButtonLink to={b.secondary.to} size="lg" variant="secondary">{b.secondary.label}</ButtonLink>}
              </div>
            </div>
          );
          default: return null;
        }
      })}
    </div>
  );
}
