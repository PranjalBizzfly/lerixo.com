import { useMemo } from 'react';
import { headingCase } from '../lib/headingCase';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import type { PageDef } from '../routes/types';
import type { Block } from '../content/types';
import { DOCS } from '../content/docs';
import { MODULES, TOOLS, moduleBySlug, toolBySlug } from '../content/catalog';
import { DOC_GROUP_ORDER, PAGES } from '../routes/registry';
import { Blocks, slugify } from '../components/content/Blocks';
import { Breadcrumbs, useDocumentTitle } from '../components/ui/page';
import { RevealWords } from '../components/ui/reveal';
import { EmptyState } from '../components/ui/feedback';
import { useActiveHeading } from '../lib/useActiveHeading';
import { cn } from '../lib/cn';
import { PageScene } from '../components/scene3d/PageScene';
import { balancedGrid } from '../lib/grid';

const DOC_PAGES = DOC_GROUP_ORDER.flatMap((g) => PAGES.filter((p) => p.layout === 'docs' && p.group === g));

function PrevNext() {
  const { pathname } = useLocation();
  const i = DOC_PAGES.findIndex((p) => p.path === pathname);
  const prev = i > 0 ? DOC_PAGES[i - 1] : null;
  const next = i >= 0 && i < DOC_PAGES.length - 1 ? DOC_PAGES[i + 1] : null;
  return (
    <nav aria-label="Previous and next" className="mt-12 pt-6 border-t border-line grid sm:grid-cols-2 gap-3">
      {prev ? <Link to={prev.path} className="p-4 rounded-2xl border border-line hover:border-brand/50"><span className="flex items-center gap-1 text-xs text-muted"><ArrowLeft className="w-3 h-3" /> Previous</span><span className="block text-sm font-bold text-ink mt-1">{prev.title}</span></Link> : <span />}
      {next && <Link to={next.path} className="p-4 rounded-2xl border border-line hover:border-brand/50 sm:text-right"><span className="flex items-center sm:justify-end gap-1 text-xs text-muted">Next <ArrowRight className="w-3 h-3" /></span><span className="block text-sm font-bold text-ink mt-1">{next.title}</span></Link>}
    </nav>
  );
}

function Article({ group, title, summary, blocks }: { group: string; title: string; summary: string; blocks: Block[] }) {
  useDocumentTitle(`${title} · Docs`);
  const toc = useMemo(() => blocks.filter((b): b is Extract<Block, { type: 'h2' }> => b.type === 'h2'), [blocks]);
  const ids = useMemo(() => toc.map((h) => slugify(h.text)), [toc]);
  const active = useActiveHeading(ids);
  return (
    <div className="xl:grid xl:grid-cols-[1fr_200px] xl:gap-10">
      <article className="min-w-0 max-w-3xl">
        <Breadcrumbs items={[{ label: 'Docs', to: '/docs' }, { label: group }, { label: title }]} />
        <div className="mb-8 grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_240px]">
          <div className="min-w-0">
            <h1 data-reveal="up" className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight mt-3">{headingCase(title)}</h1>
            <p data-reveal="up" data-delay="100" className="text-base text-body mt-3 leading-relaxed">{summary}</p>
          </div>
          <PageScene size="doc" />
        </div>
        <Blocks blocks={blocks} />
        <PrevNext />
      </article>
      {toc.length > 1 && (
        <aside className="hidden xl:block sticky top-24 self-start">
          <div className="text-[10px] font-bold uppercase tracking-wider text-muted mb-2">On this page</div>
          <nav aria-label="On this page"><ul className="space-y-0.5 text-xs border-l border-line">{toc.map((h, i) => (
            <li key={h.text}><a href={`#${ids[i]}`} aria-current={active === ids[i] ? 'location' : undefined}
              className={cn('block -ml-px pl-3 py-1 border-l-2 transition-colors', active === ids[i] ? 'border-brand text-brand-ink font-semibold' : 'border-transparent text-body hover:text-ink')}>{h.text}</a></li>
          ))}</ul></nav>
        </aside>
      )}
    </div>
  );
}

export function DocsHome() {
  useDocumentTitle('Documentation');
  const groups = DOC_GROUP_ORDER.slice(1).map((g) => ({ g, pages: PAGES.filter((p) => p.layout === 'docs' && p.group === g) }));
  const docGrid = balancedGrid(groups.length, { max: 3, gap: 'gap-5' });
  return (
    <div>
      <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_280px]"><div className="min-w-0">
      <div data-reveal="fade" className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-ink"><BookOpen className="w-4 h-4" /> Documentation</div>
      <RevealWords as="h1" text="Lerixo docs" className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight mt-2" />
      <p data-reveal="up" data-delay="200" className="text-base text-body mt-3 max-w-2xl">Set up projects, understand every audit module, automate audits from CI/CD and connect the REST API.</p>
      </div><PageScene size="doc" /></div>
      <div className={cn('mt-10', docGrid.container)} data-reveal-stagger="up">
        {groups.map(({ g, pages }, i) => (
          <section key={g} className={cn('p-5 rounded-2xl bg-surface border border-line', docGrid.item(i))}>
            <h2 className="text-sm font-bold text-ink mb-3">{g} <span className="font-mono text-xs text-muted">({pages.length})</span></h2>
            <ul className="space-y-1.5">{pages.slice(0, 8).map((p) => <li key={p.path}><Link to={p.path} className="text-sm text-body hover:text-brand-ink">{p.title}</Link></li>)}</ul>
            {pages.length > 8 && <Link to={pages[8].path} className="inline-block mt-2 text-xs font-semibold text-brand-ink">+{pages.length - 8} more</Link>}
          </section>
        ))}
      </div>
    </div>
  );
}

export function DocArticle({ def }: { def: PageDef }) {
  const doc = DOCS[(def.props as { key: string }).key];
  if (!doc) return <EmptyState title="Article not found" />;
  return <Article group={def.group ?? 'Docs'} title={doc.title} summary={doc.summary} blocks={doc.blocks} />;
}

export function DocModule({ def }: { def: PageDef }) {
  const m = moduleBySlug((def.props as { slug: string }).slug)!;
  const blocks: Block[] = [
    { type: 'h2', text: 'What it checks' },
    { type: 'list', items: m.checks },
    { type: 'h2', text: 'Availability' },
    { type: 'table', head: ['Property', 'Value'], rows: [['Category', m.category], ['Enabled by default', m.defaultEnabled ? 'Yes' : 'No (turn it on per project or company)'], ['Engine', m.slug === 'browser' ? 'Headless Chromium via Playwright' : 'Static HTML & network parser']] },
    ...(m.note ? [{ type: 'callout', tone: 'info', text: m.note } as Block] : []),
    { type: 'h2', text: 'Turning it on or off' },
    { type: 'steps', items: [
      { title: 'Company default', text: 'Open Modules in the workspace sidebar and switch the module on or off for every new project.' },
      { title: 'Per project', text: 'Open a project, choose the Modules tab, and override the company default.' },
      { title: 'Per audit', text: 'When you start an audit, pick exactly which modules run. Through the API, list module slugs in the "modules" array.' },
    ] },
    { type: 'code', lang: 'json', code: JSON.stringify({ projectId: 'proj-ullaa', modules: [m.slug] }, null, 2) },
    { type: 'h2', text: 'Severity of findings' },
    { type: 'p', text: 'Each finding is graded Critical, Major, Warning, Notice or Suggestion so you know what to fix first.' },
    { type: 'links', items: [{ label: 'Severity levels', to: '/docs/concepts/severity-levels' }, { label: 'Modules overview', to: '/docs/concepts/modules' }, ...MODULES.filter((x) => x.category === m.category && x.slug !== m.slug).slice(0, 2).map((x) => ({ label: x.name, to: `/docs/modules/${x.slug}` }))] },
  ];
  return <Article group="Module reference" title={m.name} summary={m.desc} blocks={blocks} />;
}

export function DocTool({ def }: { def: PageDef }) {
  const t = toolBySlug((def.props as { slug: string }).slug)!;
  const blocks: Block[] = [
    { type: 'h2', text: 'What it reports' },
    { type: 'list', items: t.checks },
    { type: 'h2', text: 'How to use it' },
    { type: 'steps', items: [
      { title: 'Open the tool', text: `Go to Tools → ${t.name} in the workspace, or use the public tool page.` },
      { title: 'Enter a URL', text: 'Paste any public URL. You do not need a project.' },
      { title: 'Review the result', text: 'Results appear on the page. In the workspace, recent runs are listed under the form.' },
    ] },
    { type: 'callout', tone: 'info', text: 'Standalone tools are available on every plan, including Free.' },
    { type: 'links', items: [{ label: `Open ${t.name}`, to: `/tools/${t.slug}` }, ...TOOLS.filter((x) => x.slug !== t.slug).slice(0, 3).map((x) => ({ label: x.name, to: `/docs/tools/${x.slug}` }))] },
  ];
  return <Article group="Tool reference" title={t.name} summary={t.desc} blocks={blocks} />;
}
