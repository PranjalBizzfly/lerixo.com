import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Check, ChevronDown, ExternalLink, Info, LifeBuoy, Mail, Search, ShieldCheck, type LucideIcon } from 'lucide-react';
import type { PageDef, FieldDef } from '../routes/types';
import { MARKETING } from '../content/marketing';
import { FEED_FALLBACKS } from '../content/feedFallbacks';
import { MODULES, PLANS, TOOLS, moduleBySlug, toolBySlug, type ModuleCategory } from '../content/catalog';
import { Blocks, slugify } from '../components/content/Blocks';
import type { Block } from '../content/types';
import { useActiveHeading } from '../lib/useActiveHeading';
import { useApiMutation, useApiQuery } from '../lib/api/hooks';
import { unavailableReason } from '../lib/api/client';
import { Badge, Button, ButtonLink, Card } from '../components/ui/core';
import { Callout, MutationResult, QueryView, EmptyState } from '../components/ui/feedback';
import { KeyValue, Tabs, renderCell, DataTable, asRows } from '../components/ui/data';
import { useDocumentTitle } from '../components/ui/page';
import { FormFields, useFormState } from '../components/forms/FormFields';
import { ToolRunner } from '../components/ToolRunner';
import { cn, titleCase } from '../lib/cn';
import { balancedGrid } from '../lib/grid';
import { RevealWords } from '../components/ui/reveal';
import { Workflow } from '../components/marketing/Workflow';
import { CoverageSection, TechSection } from '../components/marketing/TechAndCoverage';
import { CurrentDeals } from '../components/deals/DealCard';
import { DEALS_PATH } from '../content/deals';
import { PlanCards, PlanComparison, PlanPersonas, PlanRecommender } from '../components/marketing/Pricing';
import { ModuleExplainer } from '../components/marketing/ModuleExplainer';
import { MODULE_DETAILS } from '../content/moduleDetails';
import { AlertDemo, ExportDemo, MonitorDemo, SeverityDemo, SolutionModules, SOLUTION_MODULES } from '../components/marketing/Demos';

import { PageScene } from '../components/scene3d/PageScene';
import { Hero, Section, SectionHead } from '../components/marketing/Page';

// ------------------------------------------------------------------ public forms
const FORM_DEFS: Record<string, { endpoint: string; title: string; submit: string; success: string; fields: FieldDef[] }> = {
  demo: { endpoint: 'demo.request', title: 'Request a Demo', submit: 'Request demo', success: 'Thanks, your demo request was received. We will follow up by email.', fields: [
    { name: 'name', label: 'Your name', required: true }, { name: 'email', label: 'Work email', type: 'email', required: true },
    { name: 'company', label: 'Company', required: true }, { name: 'website', label: 'Website', type: 'url', placeholder: 'https://example.com' },
    { name: 'sites', label: 'Websites you manage', type: 'select', options: ['1', '2–5', '6–20', '21–100', '100+'] }, { name: 'notes', label: 'What would you like to see?', type: 'textarea' }] },
  partners: { endpoint: 'partners.apply', title: 'Apply to the Partner Programme', submit: 'Submit application', success: 'Thanks, your application was received. We will follow up by email.', fields: [
    { name: 'name', label: 'Your name', required: true }, { name: 'email', label: 'Work email', type: 'email', required: true },
    { name: 'company', label: 'Agency or company', required: true }, { name: 'website', label: 'Website', type: 'url' },
    { name: 'clients', label: 'Client sites you manage', type: 'select', options: ['1–5', '6–20', '21–50', '50+'] }, { name: 'message', label: 'Tell us about your work', type: 'textarea' }] },
};

function PublicForm({ kind }: { kind: string }) {
  const def = FORM_DEFS[kind];
  const form = useFormState(def.fields);
  const m = useApiMutation(def.endpoint);
  const submit = (e: FormEvent) => { e.preventDefault(); if (form.check()) m.run(form.values); };
  return (
    <Card as="section" className="p-6 sm:p-8 max-w-2xl" id="form" data-reveal="up">
      <h2 className="text-xl font-bold text-ink mb-5">{def.title}</h2>
      {m.status === 'success' ? <Callout tone="success" title="Sent">{def.success}</Callout> : (
        <form onSubmit={submit} noValidate className="space-y-5">
          <FormFields fields={def.fields} values={form.values} errors={form.errors} set={form.set} idPrefix={kind} reveal />
          <MutationResult status={m.status} error={m.error} successText={def.success} />
          <Button type="submit" size="lg" loading={m.status === 'pending'}>{def.submit}</Button>
        </form>
      )}
    </Card>
  );
}

// ------------------------------------------------------------------ contact
const CONTACT_EMAIL = 'dipak@1xl.com'; // the address already published on the landing page
const INQUIRY_CATEGORIES = ['Sales & Enterprise', 'Product question', 'Technical support', 'Billing', 'Security & procurement', 'Partnerships', 'Press', 'Other'];
const CONTACT_FIELDS: FieldDef[] = [
  { name: 'name', label: 'Full name', required: true, placeholder: 'Alex Morgan' },
  { name: 'email', label: 'Work email', type: 'email', required: true, placeholder: 'alex@company.com' },
  { name: 'company', label: 'Company name (optional)', placeholder: 'Company Ltd' },
  { name: 'subject', label: 'Subject', required: true, placeholder: 'What is this about?' },
];
const MESSAGE_FIELD: FieldDef[] = [{ name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'Tell us what you need. Include your website if relevant.' }];

const CONTACT_FAQ = [
  { q: 'Is this form connected?', a: 'Not yet. The contact service has not been connected to this site, so the form validates your message but cannot send it. Until it is connected, email us directly at ' + CONTACT_EMAIL + '.' },
  { q: 'How do I report a security vulnerability?', a: 'Please follow the responsible disclosure process instead of this form, so your report reaches the right people.' },
  { q: 'Can I see a demo first?', a: 'Yes. Request one on the Book a Demo page, or start on the Free plan and run the standalone tools yourself.' },
  { q: 'What does Enterprise include?', a: 'The Enterprise plan lists 100 projects, unlimited or custom audits, REST API keys with signed (HMAC) webhooks, multi-company role-based access and a priority SLA. Contact us for anything not listed.' },
  { q: 'Where can I get help with the product?', a: 'The documentation and FAQ cover projects, modules, findings, alerts and reports. Choose "Technical support" above if you still need help.' },
];

const INFO_CARDS: { icon: LucideIcon; title: string; text: string; link: { label: string; to: string } }[] = [
  { icon: Mail, title: 'Email', text: 'Write to us directly and we will reply by email.', link: { label: CONTACT_EMAIL, to: `mailto:${CONTACT_EMAIL}` } },
  { icon: LifeBuoy, title: 'Support', text: 'Most answers are in the docs and FAQ. System status shows platform health.', link: { label: 'Open documentation', to: '/docs' } },
  { icon: Building2, title: 'Business Inquiries', text: 'Enterprise plans, custom audit volumes, partnerships and agency programmes.', link: { label: 'Book a demo', to: '/demo' } },
  { icon: ShieldCheck, title: 'Security', text: 'Found a vulnerability? Use responsible disclosure rather than this form.', link: { label: 'Responsible disclosure', to: '/legal/responsible-disclosure' } },
];

export function ContactPage({ def }: { def: PageDef }) {
  const page = MARKETING['/contact'];
  useDocumentTitle('Contact');
  const allFields = useMemo(() => [...CONTACT_FIELDS, ...MESSAGE_FIELD], []);
  const form = useFormState(allFields);
  const [category, setCategory] = useState<string>('');
  const [catError, setCatError] = useState('');
  const m = useApiMutation<{ id?: string }>('contact.submit');
  const offline = unavailableReason('contact.submit');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const okFields = form.check();
    const okCat = !!category;
    setCatError(okCat ? '' : 'Choose an inquiry category.');
    if (!okFields || !okCat) return;
    m.run({ ...form.values, category });
  };

  return (
    <>
      <Hero eyebrow={page?.eyebrow ?? 'Contact'} title={page?.title ?? 'Get in touch'} accent="touch" subtitle={page?.subtitle} />
      <Section className="grid lg:grid-cols-[1.35fr_1fr] gap-8 items-start">
        <Card as="section" id="form" className="p-6 sm:p-8" data-reveal="up" aria-labelledby="contact-form-title">
          <h2 id="contact-form-title" className="text-xl font-bold text-ink">Send Us a Message</h2>
          <p className="text-sm text-body mt-1">All fields are required unless marked optional.</p>
          {offline && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-300/60 dark:border-amber-400/30 bg-amber-50/70 dark:bg-amber-500/10 px-4 py-3 text-[13px] text-amber-900 dark:text-amber-200">
              <Info className="w-4 h-4 mt-0.5 shrink-0" />
              <span><b>Frontend prototype.</b> The contact service is not connected yet, so this form checks your message but cannot send it. Email <a className="underline font-semibold" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> instead.</span>
            </div>
          )}
          {m.status === 'success' ? (
            <div className="mt-6"><Callout tone="success" title="Message sent">Thanks, your message was received{m.data?.id ? ` (reference ${m.data.id})` : ''}. We will reply by email.</Callout>
              <Button variant="secondary" className="mt-4" onClick={() => { form.reset(); setCategory(''); m.reset(); }}>Send another message</Button></div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-6 space-y-5">
              <div className="grid sm:grid-cols-2 gap-x-4">
                <FormFields fields={CONTACT_FIELDS.slice(0, 2)} values={form.values} errors={form.errors} set={form.set} idPrefix="contact" reveal />
                <FormFields fields={CONTACT_FIELDS.slice(2)} values={form.values} errors={form.errors} set={form.set} idPrefix="contact" reveal />
              </div>
              <fieldset>
                <legend className="text-[13px] font-semibold text-ink">Inquiry category</legend>
                <div role="radiogroup" aria-label="Inquiry category" aria-invalid={!!catError} aria-describedby={catError ? 'contact-category-error' : undefined} className="mt-2 flex flex-wrap gap-2" data-reveal-stagger="fade">
                  {INQUIRY_CATEGORIES.map((c) => (
                    <label key={c} className={cn('wt-btn cursor-pointer inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border text-xs font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand', category === c ? 'bg-brand text-white border-brand' : 'bg-subtle text-body border-line hover:text-ink hover:border-line-strong')}>
                      <input type="radio" name="contact-category" value={c} checked={category === c} onChange={() => { setCategory(c); setCatError(''); }} className="sr-only" />
                      {category === c && <Check className="w-3.5 h-3.5" />}{c}
                    </label>
                  ))}
                </div>
                {catError && <p id="contact-category-error" role="alert" className="text-xs text-rose-600 dark:text-rose-300 mt-1.5">{catError}</p>}
              </fieldset>
              <FormFields fields={MESSAGE_FIELD} values={form.values} errors={form.errors} set={form.set} idPrefix="contact" />
              <MutationResult status={m.status} error={m.error} successText="Your message was sent." />
              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" size="lg" loading={m.status === 'pending'}>{m.status === 'pending' ? 'Sending…' : 'Send message'} {m.status !== 'pending' && <ArrowRight className="w-4 h-4" />}</Button>
                <span className="text-xs text-muted">We only use these details to reply to you.</span>
              </div>
            </form>
          )}
        </Card>

        <aside className="space-y-4" aria-label="Other ways to reach us">
          <div data-reveal-stagger="right" className="space-y-4">
            {INFO_CARDS.map((c) => (
              <div key={c.title} className="wt-card wt-card-soft group p-5 rounded-2xl bg-surface border border-line flex gap-4">
                <span className="wt-card-icon w-10 h-10 rounded-xl bg-brand-soft text-brand-ink flex items-center justify-center shrink-0"><c.icon className="w-5 h-5" /></span>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-ink">{c.title}</div>
                  <p className="text-[13px] text-body mt-0.5">{c.text}</p>
                  {c.link.to.startsWith('mailto:')
                    ? <a href={c.link.to} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-ink hover:underline break-all">{c.link.label}</a>
                    : <Link to={c.link.to} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-ink hover:underline">{c.link.label} <ArrowRight className="w-3.5 h-3.5" /></Link>}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </Section>
      <Section>
        <SectionHead center eyebrow="FAQ" title="Before you write" accent="write" />
        <div className="max-w-3xl mx-auto"><Blocks blocks={[{ type: 'faq', items: CONTACT_FAQ }]} variant="marketing" /></div>
      </Section>
    </>
  );
}

// ------------------------------------------------------------------ features: static module overview
const MODULE_GROUPS = Array.from(new Set(MODULES.map((m) => m.category))) as ModuleCategory[];

/** Static, at-a-glance list of every module by group (no animation beyond the scroll-in). */
function ModuleGlance() {
  return (
    <div className="grid lg:grid-cols-3 gap-5" data-reveal-stagger="up">
      {MODULE_GROUPS.map((g) => {
        const mods = MODULES.filter((m) => m.category === g);
        return (
          <Card key={g} as="section" className="wt-card wt-card-soft p-5 sm:p-6" aria-label={`${g} modules`}>
            <div className="flex items-baseline justify-between gap-3 pb-3 mb-3 border-b border-line">
              <h3 className="text-base font-bold text-ink">{g}</h3>
              <span className="text-xs font-mono text-muted">{mods.length} modules</span>
            </div>
            <ul className="space-y-1">
              {mods.map((m) => (
                <li key={m.slug}>
                  <Link to={`/modules/${m.slug}`} className="group flex items-start gap-3 rounded-xl px-2 py-2 -mx-2 hover:bg-subtle transition-colors">
                    <span className="w-8 h-8 rounded-lg bg-brand-soft text-brand-ink flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"><m.icon className="w-4 h-4" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-brand-ink transition-colors">{m.name}{!m.defaultEnabled && <Badge tone="info">Optional</Badge>}</span>
                      <span className="block text-xs text-body leading-relaxed">{m.desc}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        );
      })}
    </div>
  );
}

// ------------------------------------------------------------------ copy pages
const DEMOS: Record<string, { title: string; accent: string; node: ReactNode }> = {
  '/features': { title: 'Triage findings the way the workspace does', accent: 'triage', node: <SeverityDemo /> },
  '/reports': { title: 'Preview an export in each format', accent: 'export', node: <ExportDemo /> },
  '/monitoring': { title: 'See a month of monitoring', accent: 'monitoring', node: <MonitorDemo /> },
  '/alerts': { title: 'Set the severity that alerts you', accent: 'alerts', node: <AlertDemo /> },
};

export function MarketingContent({ def }: { def: PageDef }) {
  const { key, form } = def.props as { key: string; form?: string };
  const page = MARKETING[key];
  useDocumentTitle(page?.title ?? def.title);
  if (!page) return <Section><EmptyState title="Content not found" /></Section>;
  return (
    <>
      <Hero eyebrow={page.eyebrow} title={page.title} subtitle={page.subtitle}>
        {page.primaryCta && <ButtonLink to={form ? '#form' : page.primaryCta.to} size="lg">{page.primaryCta.label} <ArrowRight className="w-4 h-4" /></ButtonLink>}
        {page.secondaryCta && <ButtonLink to={page.secondaryCta.to} size="lg" variant="secondary">{page.secondaryCta.label}</ButtonLink>}
      </Hero>
      {key === '/how-it-works' && (
        <Section>
          <SectionHead eyebrow="The workflow" title="From URL to report in seven steps" text="Click any step to see it, or let it play. The preview is an illustration, not live data." />
          <div data-reveal="up"><Workflow /></div>
        </Section>
      )}
      {/* The animated inspection preview (Website X-Ray) lives only on the home page. */}
      {key === '/features' && (
        <Section>
          <SectionHead eyebrow="Modules at a glance" title={`${MODULES.length} modules in ${MODULE_GROUPS.length} groups`} effect="rise"
            text="Every module reports findings tagged by severity. Turn on only the ones you need for each project." />
          <ModuleGlance />
        </Section>
      )}
      {DEMOS[key] && (
        <Section>
          <SectionHead eyebrow="Try it" title={DEMOS[key].title} accent={DEMOS[key].accent} text="A working demo using example data. Nothing here is sent anywhere." />
          {DEMOS[key].node}
        </Section>
      )}
      {key.startsWith('/solutions/') && SOLUTION_MODULES[key.split('/')[2]] && (
        <Section>
          <SectionHead eyebrow="Built for your team" title="The modules that matter most here" accent="matter" text="Open a module to see what it does, the benefit for this kind of team, and an example finding." />
          <SolutionModules slug={key.split('/')[2]} />
        </Section>
      )}
      {key === '/features' && (
        <Section><CoverageSection /></Section>
      )}
      {key.startsWith('/legal/') ? <LegalBody blocks={page.blocks} /> : (
        <Section className="space-y-10">
          <Blocks blocks={form ? page.blocks.filter((b) => b.type !== 'cta') : page.blocks} variant="marketing" />
          {form && <PublicForm kind={form} />}
        </Section>
      )}
    </>
  );
}

/** Legal documents: body with a sticky "On this page" list that follows the reader. */
function LegalBody({ blocks }: { blocks: Block[] }) {
  const toc = useMemo(() => blocks.filter((b): b is Extract<Block, { type: 'h2' }> => b.type === 'h2').map((b) => ({ id: slugify(b.text), text: b.text })), [blocks]);
  const ids = useMemo(() => toc.map((t) => t.id), [toc]);
  const active = useActiveHeading(ids);
  if (toc.length < 2) return <Section><Blocks blocks={blocks} variant="marketing" /></Section>;
  return (
    <Section className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
      <aside className="hidden lg:block sticky top-24 self-start">
        <nav aria-label="On this page">
          <div className="text-[10px] font-bold uppercase tracking-wider text-muted mb-2">On this page</div>
          <ul className="space-y-0.5 text-xs border-l border-line">{toc.map((h) => (
            <li key={h.id}><a href={`#${h.id}`} aria-current={active === h.id ? 'location' : undefined}
              className={cn('block -ml-px pl-3 py-1 border-l-2 transition-colors', active === h.id ? 'border-brand text-brand-ink font-semibold' : 'border-transparent text-body hover:text-ink')}>{h.text}</a></li>
          ))}</ul>
        </nav>
      </aside>
      <div className="min-w-0 max-w-3xl"><Blocks blocks={blocks} variant="marketing" /></div>
    </Section>
  );
}

export function Pricing() {
  useDocumentTitle('Pricing');
  return (
    <>
      <Hero eyebrow="Plans & pricing" title="Plans for every team." subtitle="Start on the free plan. Upgrade for higher quotas, more modules, longer retention and priority support." />
      <Section>
        <PlanCards />
        <p data-reveal="fade" className="text-xs font-mono text-muted mt-8 text-center max-w-4xl mx-auto">Prices are monthly. No yearly option is published. Cancel anytime. Stripe and Razorpay supported. Prices are shown for your country automatically.</p>
        <div data-reveal="up" className="mt-8 max-w-4xl mx-auto p-5 sm:p-6 rounded-2xl bg-surface border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-ink">Fair Price Guarantee</h2>
            <p className="text-sm text-body mt-1">See how paid plan pricing is set by country using World Bank GDP per capita data.</p>
          </div>
          <Link to="/pricing/fair-price-guarantee" className="shrink-0 text-sm font-semibold text-brand-ink inline-flex items-center gap-1 hover:underline">Find your country <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </Section>
      <Section>
        <SectionHead id="deals-offers" eyebrow="Deals & Offers" title="Live and upcoming offers" text="Each offer has its own page with its dates and full terms." />
        <CurrentDeals />
        <Link to={DEALS_PATH} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-ink hover:underline">See All Offers <ArrowRight className="w-4 h-4" /></Link>
      </Section>
      <Section>
        <SectionHead id="compare" eyebrow="Compare plans" title="Every plan, side by side" text="Usage limits, testing, reports, team access and support for each plan." />
        <div data-reveal="up"><PlanComparison /></div>
      </Section>
      <Section>
        <SectionHead eyebrow="Which plan is right for you?" title="Find your fit" text="Typical needs and the plan whose published limits cover them." />
        <PlanPersonas />
      </Section>
      <Section>
        <SectionHead id="recommender" eyebrow="Plan recommender" title="Get a recommendation" text="Answer three questions. We compare your answers with each plan's published limits and explain why, or tell you when no plan fits." />
        <div data-reveal="up"><PlanRecommender /></div>
      </Section>
    </>
  );
}

// ------------------------------------------------------------------ modules
function ModuleCard({ m }: { m: (typeof MODULES)[number] }) {
  const [open, setOpen] = useState(false);
  const d = MODULE_DETAILS[m.slug];
  return (
    <article data-module-card
      className={cn('wt-card group h-full p-5 rounded-2xl bg-surface border flex flex-col', open ? 'border-brand/50' : 'border-line')}>
      <div className="flex items-center justify-between"><span className="wt-card-icon w-10 h-10 rounded-xl bg-brand-soft text-brand-ink flex items-center justify-center"><m.icon className="w-5 h-5" /></span><span className="text-[10px] font-mono uppercase text-muted">{m.category}</span></div>
      <h3 className="mt-4 text-sm font-bold text-ink flex items-center gap-2"><Link to={`/modules/${m.slug}`} className="hover:text-brand-ink">{m.name}</Link>{!m.defaultEnabled && <Badge>Optional</Badge>}</h3>
      <p className="text-sm text-body mt-1 flex-1">{m.desc}</p>
      {open && d && (
        <motion.ol initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-3 space-y-2 overflow-hidden">
          {d.howItWorks.map((s, i) => <li key={s.title} className="flex gap-2.5 text-[12px] text-body"><span className="w-5 h-5 rounded-full bg-brand-soft text-brand-ink text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span><span><b className="text-ink">{s.title}.</b> {s.text}</span></li>)}
        </motion.ol>
      )}
      <div className="mt-4 pt-3 border-t border-line flex items-center justify-between gap-2">
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="text-xs font-semibold text-body hover:text-ink inline-flex items-center gap-1">
          How it works <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', open && 'rotate-180')} />
        </button>
        <Link to={`/modules/${m.slug}`} className="text-xs font-semibold text-brand-ink inline-flex items-center gap-1 hover:underline">Details <ArrowRight className="w-3.5 h-3.5" /></Link>
      </div>
    </article>
  );
}

const CATS: ('All' | ModuleCategory)[] = ['All', 'Core & UX', 'Technical & Security', 'Integrations & AI'];
export function ModulesIndex() {
  useDocumentTitle('Audit modules');
  const [cat, setCat] = useState<string>('All');
  const list = cat === 'All' ? MODULES : MODULES.filter((m) => m.category === cat);
  const modGrid = balancedGrid(list.length);
  return (
    <>
      <Hero eyebrow={`${MODULES.length} audit modules`} title="Everything an audit checks." subtitle="19 modules read your page HTML directly, so audits finish in seconds. Turn on Live Browser when you need a test in a real Chromium browser." />
      <Section className="space-y-6">
        <div data-reveal="fade"><Tabs label="Module category" tabs={CATS.map((c) => ({ id: c, label: c }))} value={cat} onChange={setCat} /></div>
        <div data-reveal-stagger="up" className={modGrid.container}>
          {list.map((m, i) => <div key={m.slug} className={modGrid.item(i)}><ModuleCard m={m} /></div>)}
        </div>
      </Section>
      <Section><CoverageSection /></Section>
      <Section>
        <SectionHead eyebrow="How Lerixo works" title="From URL to report in seven steps" />
        <div data-reveal="up"><Workflow /></div>
      </Section>
    </>
  );
}

export function ModulePage({ def }: { def: PageDef }) {
  const m = moduleBySlug((def.props as { slug: string }).slug)!;
  useDocumentTitle(`${m.name} module`);
  const related = MODULES.filter((x) => x.category === m.category && x.slug !== m.slug).slice(0, 3);
  return (
    <>
      <Hero eyebrow={`${m.category} · Audit module`} title={<span className="inline-flex items-center gap-4"><span className="w-14 h-14 rounded-2xl bg-brand-soft text-brand-ink inline-flex items-center justify-center shrink-0"><m.icon className="w-7 h-7" /></span>{m.name}</span>} subtitle={m.desc}>
        <ButtonLink to="/signup" size="lg">Start free <ArrowRight className="w-4 h-4" /></ButtonLink>
        <ButtonLink to={`/docs/modules/${m.slug}`} size="lg" variant="secondary">Read the docs</ButtonLink>
        {!m.defaultEnabled && <Badge tone="info" className="self-center">Optional · off by default</Badge>}
      </Hero>
      <Section><ModuleExplainer m={m} /></Section>
      <Section>
        <div data-reveal="up" className="text-sm font-bold text-ink mb-3">Related Modules</div>
        <div data-reveal-stagger="up" className="grid sm:grid-cols-3 gap-3">
          {related.map((r) => <Link key={r.slug} to={`/modules/${r.slug}`} className="wt-card flex items-center gap-3 p-4 rounded-2xl bg-surface border border-line"><r.icon className="w-4 h-4 text-brand-ink" /><span className="text-sm font-semibold text-ink flex-1">{r.name}</span><ArrowRight className="w-4 h-4 text-muted" /></Link>)}
        </div>
        <ButtonLink to="/modules" variant="ghost" className="mt-4">All {MODULES.length} modules</ButtonLink>
      </Section>
    </>
  );
}

// ------------------------------------------------------------------ tools
export function ToolsIndex() {
  useDocumentTitle('Standalone tools');
  const [q, setQ] = useState('');
  const [badge, setBadge] = useState('All');
  const badges = ['All', ...Array.from(new Set(TOOLS.map((t) => t.badge)))];
  const needle = q.trim().toLowerCase();
  const list = TOOLS.filter((t) => (badge === 'All' || t.badge === badge) && (!needle || [t.name, t.desc, ...t.checks].join(' ').toLowerCase().includes(needle)));
  const toolGrid = balancedGrid(list.length);
  return (
    <>
      <Hero eyebrow={`${TOOLS.length} one-URL utilities`} title="Inspect any URL in seconds." accent="seconds." subtitle="Paste one URL, get one focused answer. All 8 tools are included on the Free plan." />
      <Section className="space-y-5">
        <div data-reveal="fade" className="flex flex-col md:flex-row md:items-center gap-3">
          <label className="relative flex-1 max-w-md">
            <span className="sr-only">Search tools</span>
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input id="tools-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tools, e.g. headers, schema, links"
              className="w-full h-10 rounded-xl bg-subtle border border-line pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/10" />
          </label>
          <div role="group" aria-label="Filter tools by type" className="flex flex-wrap gap-1.5">
            {badges.map((b) => (
              <button key={b} type="button" aria-pressed={badge === b} onClick={() => setBadge(b)}
                className={cn('px-3 h-8 rounded-full border text-xs font-semibold transition', badge === b ? 'border-brand bg-brand-soft text-brand-ink' : 'border-line bg-surface text-body hover:text-ink')}>{b}</button>
            ))}
          </div>
        </div>
        <p className="text-xs text-muted" aria-live="polite">{list.length} of {TOOLS.length} tools</p>
        {list.length ? (
          <div data-reveal-stagger="up" className={toolGrid.container}>
            {list.map((t, i) => (
              <Link key={t.slug} to={`/tools/${t.slug}`} data-tool-card className={cn('wt-card group p-5 rounded-2xl bg-surface border border-line flex flex-col', toolGrid.item(i))}>
                <div className="flex items-center justify-between"><span className="wt-card-icon w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center"><t.icon className="w-5 h-5" /></span><Badge tone="brand">{t.badge}</Badge></div>
                <div className="mt-4 text-sm font-bold text-ink">{t.name}</div><p className="text-sm text-body mt-1 flex-1">{t.desc}</p>
                <span className="mt-3 text-xs font-semibold text-brand-ink inline-flex items-center gap-1">Open tool <ArrowRight className="w-3.5 h-3.5" /></span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-body">
            No tool matches “{q}”. <button type="button" className="font-semibold text-brand-ink hover:underline" onClick={() => { setQ(''); setBadge('All'); }}>Clear filters</button>
          </div>
        )}
      </Section>
      <Section><div id="technologies" className="scroll-mt-24"><TechSection /></div></Section>
    </>
  );
}

export function ToolPage({ def }: { def: PageDef }) {
  const t = toolBySlug((def.props as { slug: string }).slug)!;
  const [sp] = useSearchParams();
  useDocumentTitle(t.name);
  return (
    <>
      <Hero eyebrow={`Standalone tool · ${t.badge}`} title={t.name} subtitle={t.desc} />
      <Section className="grid lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2" data-reveal="up"><ToolRunner tool={t} initialUrl={sp.get('url') ?? ''} /></div>
        <div className="space-y-6 min-w-0">
        <Card className="p-6 space-y-4" data-reveal="right" data-delay="100">
          <div className="text-sm font-bold text-ink">What You Get</div>
          <ul className="space-y-2">{t.checks.map((c) => <li key={c} className="flex gap-2 text-sm text-body"><Check className="w-4 h-4 text-brand-ink mt-0.5 shrink-0" />{c}</li>)}</ul>
          <div className="pt-3 border-t border-line text-xs text-muted">Other tools</div>
          <div className="flex flex-wrap gap-1.5">{TOOLS.filter((x) => x.slug !== t.slug).map((x) => <Link key={x.slug} to={`/tools/${x.slug}`} className="px-2.5 py-1 rounded-full bg-subtle border border-line text-xs text-body hover:text-brand-ink">{x.name}</Link>)}</div>
        </Card>
        </div>
      </Section>
    </>
  );
}

// ------------------------------------------------------------------ CMS-driven feeds
type FeedItem = { id?: string; slug?: string; title: string; summary?: string; date?: string; url?: string; tag?: string; status?: string };
export function Feed({ def }: { def: PageDef }) {
  const { feed, intro } = def.props as { feed: string; intro: string };
  useDocumentTitle(def.title);
  const q = useApiQuery<FeedItem[]>('content.feed', { feed });
  // Feeds with written copy (careers, press): copy first, then the CMS list, then the closing call to action.
  const page = MARKETING[def.path];
  const body = page?.blocks.filter((b) => b.type !== 'cta') ?? [];
  const closing = page?.blocks.filter((b) => b.type === 'cta') ?? [];
  return (
    <>
      <Hero eyebrow={page?.eyebrow ?? def.group} title={page?.title ?? def.title} subtitle={page?.subtitle ?? intro}>
        {page?.primaryCta && <ButtonLink to={page.primaryCta.to} size="lg">{page.primaryCta.label} <ArrowRight className="w-4 h-4" /></ButtonLink>}
        {page?.secondaryCta && <ButtonLink to={page.secondaryCta.to} size="lg" variant="secondary">{page.secondaryCta.label}</ButtonLink>}
      </Hero>
      {body.length > 0 && <Section className="space-y-10"><Blocks blocks={body} variant="marketing" /></Section>}
      <Section>
        {page && <SectionHead id="feed" eyebrow={def.title} title={FEED_HEADINGS[feed] ?? def.title} text={intro} />}
        {q.status === 'unavailable' && FEED_FALLBACKS[feed] ? <div className="space-y-10"><Blocks blocks={FEED_FALLBACKS[feed]} variant="marketing" /></div> : <Card data-reveal="up">
          <QueryView query={q} empty={<EmptyState title={`No ${def.title.toLowerCase()} entries published yet`} />}>
            {(items) => (
              <ul className="divide-y divide-line" data-reveal-stagger="up">
                {asRows(items).map((raw, i) => {
                  const it = raw as unknown as FeedItem;
                  const to = feed === 'blog' && it.slug ? `/blog/${it.slug}` : it.url;
                  const inner = (
                    <div className="flex flex-wrap items-start justify-between gap-3 px-6 py-5">
                      <div className="min-w-0 max-w-2xl"><div className="text-base font-bold text-ink">{it.title}</div>{it.summary && <p className="text-sm text-body mt-1">{it.summary}</p>}</div>
                      <div className="flex items-center gap-2 text-xs text-muted">{it.tag && <Badge tone="brand">{it.tag}</Badge>}{it.status && renderCell('status', it.status)}{it.date}{to && /^https?:/.test(to) && <ExternalLink className="w-3.5 h-3.5" />}</div>
                    </div>
                  );
                  return <li key={it.id ?? it.slug ?? i}>{to ? (/^https?:/.test(to) ? <a href={to} target="_blank" rel="noreferrer noopener" className="block hover:bg-subtle">{inner}</a> : <Link to={to} className="block hover:bg-subtle">{inner}</Link>) : inner}</li>;
                })}
              </ul>
            )}
          </QueryView>
        </Card>}
      </Section>
      {closing.length > 0 && <Section><Blocks blocks={closing} variant="marketing" /></Section>}
    </>
  );
}

const FEED_HEADINGS: Record<string, string> = { careers: 'Open roles', press: 'Press releases and announcements' };

export function SharedReport() {
  const { token } = useParams();
  const q = useApiQuery<Record<string, unknown> & { issues?: unknown[] }>('reports.public', { token });
  useDocumentTitle('Shared report');
  return (
    <Section className="pt-12 space-y-6">
      <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_280px]"><div className="min-w-0"><div className="text-xs font-mono uppercase tracking-wider text-brand-ink">Shared report</div><h1 className="text-3xl font-extrabold text-ink mt-1">Website Audit Report</h1><p className="text-sm text-muted mt-1">Shared via a signed link. No sign-in required.</p></div><PageScene path="/share/:token" size="doc" /></div>
      <QueryView query={q} isEmpty={(d) => !d}>
        {(d) => (
          <div className="space-y-6">
            <Card><KeyValue items={Object.entries(d).filter(([, v]) => v === null || typeof v !== 'object').map(([k, v]) => ({ label: k, value: String(v) }))} /></Card>
            {Array.isArray(d.issues) && <Card><DataTable rows={asRows(d.issues)} caption="Issues" columns={[{ key: 'title', label: 'Issue', kind: 'strong' }, { key: 'severity', label: 'Severity', kind: 'severity' }, { key: 'page', label: 'Page', kind: 'url', hideOnMobile: true }]} /></Card>}
          </div>
        )}
      </QueryView>
    </Section>
  );
}
