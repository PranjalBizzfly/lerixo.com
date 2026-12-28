// Blog and Changelog. Content comes from the `content.feed` / `content.blogPost` endpoints once they are
// connected; until then the local, clearly-labelled sample content in src/content is shown.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  Accessibility, ArrowLeft, ArrowRight, BookOpen, CalendarDays, Check, ChevronDown, Clock, Copy, FileText, Gauge, Link2,
  Megaphone, Search, Shield, Share2, Sparkles, Tag, UserRound, Wrench, X, type LucideIcon,
} from 'lucide-react';
import type { PageDef } from '../routes/types';
import { ARTICLES, BLOG_CATEGORIES, articleBySlug, formatDate, readingMinutes, type BlogArticle, type BlogCategory } from '../content/blog';
import { CHANGE_KIND_META, SAMPLE_RELEASES, type ChangeKind, type Release } from '../content/changelog';
import { Blocks, slugify } from '../components/content/Blocks';
import { Figure } from '../components/content/Figure';
import { PageScene } from '../components/scene3d/PageScene';
import { Hero, Section } from '../components/marketing/Page';
import { Badge, Button, ButtonLink } from '../components/ui/core';
import { Callout, EmptyState } from '../components/ui/feedback';
import { useDocumentTitle } from '../components/ui/page';
import { RevealWords } from '../components/ui/reveal';
import { useApiQuery } from '../lib/api/hooks';
import { cn } from '../lib/cn';
import { useActiveHeading } from '../lib/useActiveHeading';
import { balancedGrid } from '../lib/grid';

// ================================================================== shared bits
const CATEGORY_STYLE: Record<BlogCategory, { icon: LucideIcon; from: string; to: string }> = {
  Guides: { icon: BookOpen, from: '#10B981', to: '#047857' },
  Performance: { icon: Gauge, from: '#22C55E', to: '#34D399' },
  SEO: { icon: Search, from: '#2EE59D', to: '#10B981' },
  Security: { icon: Shield, from: '#059669', to: '#065F46' },
  Accessibility: { icon: Accessibility, from: '#34D399', to: '#047857' },
  'Testing practices': { icon: Wrench, from: '#34D399', to: '#22C55E' },
};

/** Article thumbnail drawn in CSS (no image files): category gradient, grid texture and icon. */
function Thumb({ a, large }: { a: BlogArticle; large?: boolean }) {
  const st = CATEGORY_STYLE[a.category];
  return (
    <div aria-hidden className={cn('wt-thumb relative overflow-hidden rounded-xl', large ? 'aspect-[16/9]' : 'aspect-[16/9]')}
      style={{ background: `radial-gradient(120% 120% at 0% 0%, ${st.from}55, transparent 55%), radial-gradient(100% 100% at 100% 100%, ${st.to}55, transparent 60%), var(--wt-subtle)` }}>
      <div className="absolute inset-0 opacity-40 wt-grid-lines" style={{ backgroundSize: large ? '40px 40px' : '28px 28px' }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={cn('wt-card-icon rounded-2xl bg-surface/80 border border-line backdrop-blur flex items-center justify-center text-brand-ink shadow-xl', large ? 'w-20 h-20' : 'w-14 h-14')}>
          <st.icon className={large ? 'w-9 h-9' : 'w-6 h-6'} />
        </span>
      </div>
      <span className="absolute left-3 bottom-3 px-2 py-0.5 rounded-full bg-surface/85 border border-line text-[10px] font-semibold text-ink">{a.category}</span>
    </div>
  );
}

const SampleNotice = ({ children }: { children: ReactNode }) => (
  <div data-reveal="fade" className="flex items-start gap-2.5 rounded-2xl border border-amber-300/60 dark:border-amber-400/30 bg-amber-50/70 dark:bg-amber-500/10 px-4 py-3 text-[13px] text-amber-900 dark:text-amber-200">
    <Sparkles className="w-4 h-4 mt-0.5 shrink-0" /><span>{children}</span>
  </div>
);

const Meta = ({ a }: { a: BlogArticle }) => (
  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
    <span className="inline-flex items-center gap-1"><UserRound className="w-3.5 h-3.5" />{a.author}</span>
    <span className="inline-flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5" />{formatDate(a.date)}</span>
    <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{readingMinutes(a)} min read</span>
  </div>
);

function ArticleCard({ a }: { a: BlogArticle }) {
  return (
    <article className="wt-card group rounded-2xl bg-surface border border-line overflow-hidden flex flex-col">
      <Link to={`/blog/${a.slug}`} className="block p-3 pb-0" tabIndex={-1} aria-hidden><Thumb a={a} /></Link>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-2"><Badge tone="brand">{a.category}</Badge><Badge>Sample</Badge></div>
        <h3 className="mt-3 text-base font-bold text-ink leading-snug group-hover:text-brand-ink transition-colors"><Link to={`/blog/${a.slug}`} className="wt-focus after:absolute after:inset-0">{a.title}</Link></h3>
        <p className="mt-1.5 text-sm text-body leading-relaxed flex-1">{a.excerpt}</p>
        <div className="mt-4 flex items-center justify-between gap-2"><Meta a={a} /></div>
      </div>
    </article>
  );
}

// ================================================================== blog index
const PAGE_SIZE = 6;

export function BlogIndex({ def }: { def: PageDef }) {
  useDocumentTitle('Blog');
  const [sp, setSp] = useSearchParams();
  const q = sp.get('q') ?? '';
  const cat = (sp.get('category') as BlogCategory | null) ?? null;
  const [shown, setShown] = useState(PAGE_SIZE);
  const feed = useApiQuery<unknown[]>('content.feed', { feed: 'blog' });

  const setParam = (k: string, v: string | null) => {
    const next = new URLSearchParams(sp);
    if (v) next.set(k, v); else next.delete(k);
    setSp(next, { replace: true });
    setShown(PAGE_SIZE);
  };

  // The box keeps its own text so fast typing is never dropped; the URL (?q=) follows after a short pause.
  const [qInput, setQInput] = useState(q);
  useEffect(() => { setQInput((cur) => (cur.trim() === q ? cur : q)); }, [q]);
  useEffect(() => {
    if (qInput.trim() === q) return;
    const t = setTimeout(() => setParam('q', qInput.trim() || null), 200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qInput]);

  const featured = ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
  const picks = ARTICLES.filter((a) => a.editorsPick).slice(0, 3);
  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return ARTICLES.filter((a) => (!cat || a.category === cat) &&
      terms.every((t) => `${a.title} ${a.subtitle} ${a.excerpt} ${a.tags.join(' ')} ${a.category}`.toLowerCase().includes(t)));
  }, [q, cat]);
  const filtering = !!q || !!cat;
  const list = filtering ? results : results.filter((a) => a.slug !== featured.slug);
  const blogGrid = balancedGrid(Math.min(shown, list.length), { max: 2, orphans: 'center', gap: 'gap-5' });
  const counts = useMemo(() => Object.fromEntries(BLOG_CATEGORIES.map((c) => [c, ARTICLES.filter((a) => a.category === c).length])), []);
  const connected = feed.status === 'success' && Array.isArray(feed.data) && feed.data.length > 0;

  return (
    <>
      <Hero eyebrow="Resources" title="Blog" subtitle={(def.props as { intro?: string })?.intro ?? 'Guides and notes on website quality, performance, SEO and accessibility.'} />
      <Section className="space-y-10">
        <SampleNotice>
          <b>Sample editorial content.</b> These articles are drafts written for this site and have not been published yet. The dates shown are draft dates.
          {connected ? ' The blog feed is connected, but its posts are not rendered by this page yet.' : ' When the blog feed is connected, published posts will appear here.'}
        </SampleNotice>

        {!filtering && (
          <article data-reveal="up" className="wt-card group grid lg:grid-cols-[1.25fr_1fr] gap-6 rounded-3xl bg-surface border border-line p-4 sm:p-5">
            <Link to={`/blog/${featured.slug}`} tabIndex={-1} aria-hidden><Thumb a={featured} large /></Link>
            <div className="flex flex-col justify-center p-2 sm:p-4">
              <div className="flex items-center gap-2"><Badge tone="brand">Featured</Badge><Badge>{featured.category}</Badge><Badge>Sample</Badge></div>
              <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-ink tracking-tight leading-tight group-hover:text-brand-ink transition-colors"><Link to={`/blog/${featured.slug}`} className="wt-focus">{featured.title}</Link></h2>
              <p className="mt-3 text-body leading-relaxed">{featured.subtitle}</p>
              <div className="mt-5"><Meta a={featured} /></div>
              <ButtonLink to={`/blog/${featured.slug}`} className="mt-6 self-start">Read article <ArrowRight className="w-4 h-4" /></ButtonLink>
            </div>
          </article>
        )}

        <div className="grid lg:grid-cols-[1fr_280px] gap-8 items-start">
          <div className="space-y-6 min-w-0">
            {/* search + categories */}
            <div data-reveal="up" className="space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input type="search" value={qInput} onChange={(e) => setQInput(e.target.value)} placeholder="Search articles…" aria-label="Search articles"
                  className="w-full h-11 pl-10 pr-10 rounded-full bg-surface border border-line text-sm text-ink placeholder:text-muted focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/10" />
                {qInput && <button type="button" onClick={() => { setQInput(''); setParam('q', null); }} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-muted hover:text-ink hover:bg-subtle"><X className="w-4 h-4" /></button>}
              </div>
              <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
                {[null, ...BLOG_CATEGORIES].map((c) => {
                  const active = cat === c;
                  return (
                    <button key={c ?? 'all'} type="button" aria-pressed={active} onClick={() => setParam('category', c)}
                      className={cn('wt-btn h-8 px-3.5 rounded-full text-xs font-semibold border', active ? 'bg-brand text-white border-brand' : 'bg-surface text-body border-line hover:text-ink hover:border-line-strong')}>
                      {c ?? 'All'} <span className={cn('ml-1 font-mono', active ? 'text-white/80' : 'text-muted')}>{c ? counts[c] : ARTICLES.length}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-muted" aria-live="polite">{filtering ? `${results.length} article${results.length === 1 ? '' : 's'} found` : 'Latest articles'}</p>
            </div>

            {list.length === 0 ? (
              <EmptyState title="No articles match" description="Try a different search or category." action={<Button variant="secondary" onClick={() => setSp(new URLSearchParams(), { replace: true })}>Clear filters</Button>} />
            ) : (
              <>
                <div data-reveal-stagger="up" className={blogGrid.container}>
                  {list.slice(0, shown).map((a, i) => <div key={a.slug} className={blogGrid.item(i)}><ArticleCard a={a} /></div>)}
                </div>
                {shown < list.length && (
                  <div className="text-center"><Button variant="secondary" onClick={() => setShown((n) => n + PAGE_SIZE)}>Load more <span className="font-mono text-muted">({list.length - shown})</span></Button></div>
                )}
              </>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <div data-reveal="left" className="rounded-2xl bg-surface border border-line p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-muted mb-3">Editors' picks</div>
              <ol className="space-y-3">
                {picks.map((a, i) => (
                  <li key={a.slug}><Link to={`/blog/${a.slug}`} className="group flex gap-3"><span className="font-mono text-sm text-brand-ink">{String(i + 1).padStart(2, '0')}</span><span><span className="block text-sm font-semibold text-ink group-hover:text-brand-ink transition-colors leading-snug">{a.title}</span><span className="text-[11px] text-muted">{readingMinutes(a)} min read</span></span></Link></li>
                ))}
              </ol>
              <p className="mt-4 text-[11px] text-muted">Chosen by the editors. View counts are not tracked, so there is no "most popular" list.</p>
            </div>
            <div data-reveal="left" data-delay="100" className="rounded-2xl bg-surface border border-line p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-muted mb-3">Product updates</div>
              <p className="text-sm text-body">Looking for what changed in Lerixo? Release notes live in the changelog, separate from these guides.</p>
              <Link to="/changelog" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-ink hover:underline">Open the changelog <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}

// ================================================================== article page
function useReadingProgress(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(total <= 0 ? 1 : Math.min(1, Math.max(0, -r.top / total)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (frame) cancelAnimationFrame(frame); };
  }, [ref]);
  return p;
}

/** Highlights the table-of-contents entry for the section being read. */
function ShareBar({ a }: { a: BlogArticle }) {
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle');
  const url = typeof window !== 'undefined' ? window.location.href : `/blog/${a.slug}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied('ok'); } catch { setCopied('fail'); }
    window.setTimeout(() => setCopied('idle'), 2000);
  };
  const native = typeof navigator !== 'undefined' && 'share' in navigator;
  const enc = encodeURIComponent;
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share this article">
      <span className="text-xs font-semibold text-muted mr-1">Share</span>
      <Button size="sm" variant="secondary" onClick={copy} icon={copied === 'ok' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}>{copied === 'ok' ? 'Link copied' : copied === 'fail' ? 'Copy failed' : 'Copy link'}</Button>
      <a className="wt-btn inline-flex items-center h-8 px-3 rounded-full border border-line bg-surface text-xs font-semibold text-ink hover:bg-subtle" target="_blank" rel="noopener noreferrer" href={`https://x.com/intent/tweet?text=${enc(a.title)}&url=${enc(url)}`}>X</a>
      <a className="wt-btn inline-flex items-center h-8 px-3 rounded-full border border-line bg-surface text-xs font-semibold text-ink hover:bg-subtle" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}>LinkedIn</a>
      {native && <Button size="sm" variant="ghost" onClick={() => navigator.share({ title: a.title, url }).catch(() => {})} icon={<Share2 className="w-3.5 h-3.5" />}>More</Button>}
    </div>
  );
}

function LocalArticle({ a }: { a: BlogArticle }) {
  useDocumentTitle(a.title);
  const ref = useRef<HTMLElement>(null);
  const progress = useReadingProgress(ref);
  const toc = useMemo(() => a.blocks.filter((b): b is Extract<typeof b, { type: 'h2' }> => b.type === 'h2').map((b) => ({ id: slugify(b.text), text: b.text })), [a]);
  const ids = useMemo(() => toc.map((t) => t.id), [toc]);
  const active = useActiveHeading(ids);
  const idx = ARTICLES.findIndex((x) => x.slug === a.slug);
  const newer = ARTICLES[idx - 1];
  const older = ARTICLES[idx + 1];
  const related = [...ARTICLES.filter((x) => x.slug !== a.slug && x.category === a.category), ...ARTICLES.filter((x) => x.slug !== a.slug && x.category !== a.category)].slice(0, 3);

  return (
    <>
      <div className="wt-progress" style={{ ['--p' as string]: progress }} role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} />
      <section className="wt-container pt-10 sm:pt-14">
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink hover:underline"><ArrowLeft className="w-3.5 h-3.5" /> All articles</Link>
        <div className="mt-5 grid max-w-5xl items-center gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="min-w-0 max-w-3xl">
          <div data-reveal="fade" className="flex flex-wrap items-center gap-2"><Link to={`/blog?category=${encodeURIComponent(a.category)}`}><Badge tone="brand">{a.category}</Badge></Link><Badge>Sample · not yet published</Badge></div>
          <RevealWords as="h1" text={a.title} className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.1]" />
          <p data-reveal="up" data-delay="200" className="mt-4 text-lg text-body leading-relaxed">{a.subtitle}</p>
          <div data-reveal="up" data-delay="300" className="mt-5"><Meta a={a} /></div>
        </div>
        <PageScene />
        </div>
        <div data-reveal="scale" data-delay="200" className="mt-8 max-w-5xl"><Thumb a={a} large /></div>
      </section>

      <section className="wt-container py-12">
        <div className="grid lg:grid-cols-[220px_minmax(0,1fr)] gap-10 items-start max-w-5xl">
          <nav aria-label="Table of contents" className="lg:sticky lg:top-24 order-first">
            <details className="lg:hidden rounded-2xl border border-line bg-surface" >
              <summary className="list-none cursor-pointer px-4 py-3 text-sm font-bold text-ink flex items-center justify-between">On this page <ChevronDown className="w-4 h-4 text-muted" /></summary>
              <ul className="px-4 pb-3 space-y-1">{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="block py-1 text-sm text-body hover:text-brand-ink">{t.text}</a></li>)}</ul>
            </details>
            <div className="hidden lg:block">
              <div className="text-[11px] font-bold uppercase tracking-wider text-muted mb-2">On this page</div>
              <ul className="space-y-0.5 border-l border-line">
                {toc.map((t) => (
                  <li key={t.id}><a href={`#${t.id}`} aria-current={active === t.id ? 'location' : undefined}
                    className={cn('block -ml-px pl-3 py-1 text-[13px] border-l-2 transition-colors', active === t.id ? 'border-brand text-ink font-semibold' : 'border-transparent text-body hover:text-ink')}>{t.text}</a></li>
                ))}
              </ul>
            </div>
          </nav>
          <article ref={ref} className="min-w-0 max-w-3xl">
            <Blocks blocks={a.blocks} />
            <div className="mt-10 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">{a.tags.map((t) => <span key={t} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-subtle border border-line text-xs text-body"><Tag className="w-3 h-3" />{t}</span>)}</div>
              <ShareBar a={a} />
            </div>
            <nav aria-label="More articles" className="mt-8 grid sm:grid-cols-2 gap-3">
              {newer ? <Link to={`/blog/${newer.slug}`} className="wt-card p-4 rounded-2xl bg-surface border border-line"><span className="text-[11px] text-muted inline-flex items-center gap-1"><ArrowLeft className="w-3 h-3" /> Newer</span><span className="block text-sm font-bold text-ink mt-1">{newer.title}</span></Link> : <span />}
              {older && <Link to={`/blog/${older.slug}`} className="wt-card p-4 rounded-2xl bg-surface border border-line text-right"><span className="text-[11px] text-muted inline-flex items-center gap-1">Older <ArrowRight className="w-3 h-3" /></span><span className="block text-sm font-bold text-ink mt-1">{older.title}</span></Link>}
            </nav>
          </article>
        </div>
      </section>

      <Section>
        <h2 data-reveal="up" className="text-xl font-extrabold text-ink mb-5">Related Articles</h2>
        <div data-reveal-stagger="up" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{related.map((r) => <ArticleCard key={r.slug} a={r} />)}</div>
      </Section>
    </>
  );
}

export function BlogArticlePage() {
  const { slug } = useParams();
  const local = articleBySlug(slug);
  // Not a local article: ask the blog API (shows the integration-pending / error state honestly).
  const remote = useApiQuery<{ title: string; date?: string; author?: string; body?: string }>('content.blogPost', { slug }, { enabled: !local });
  useDocumentTitle(local ? local.title : 'Article not found');
  if (local) return <LocalArticle a={local} />;
  return (
    <Section className="pt-14 max-w-3xl">
      <Link to="/blog" className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink hover:underline"><ArrowLeft className="w-3.5 h-3.5" /> All articles</Link>
      <PageScene path="/blog/:slug" size="doc" className="mt-4" />
      <h1 className="mt-4 text-3xl font-extrabold text-ink tracking-tight">Article Not Found</h1>
      <p className="mt-3 text-body">There is no article at <span className="font-mono text-sm">/blog/{slug}</span> in the local editorial content.</p>
      {remote.status === 'success' && remote.data?.title
        ? <Callout tone="info" className="mt-6" title={remote.data.title}>{remote.data.body}</Callout>
        : <div className="mt-6"><ButtonLink to="/blog">Browse all articles <ArrowRight className="w-4 h-4" /></ButtonLink></div>}
    </Section>
  );
}

// ================================================================== changelog
type Filter = 'all' | Exclude<ChangeKind, 'deprecated'>;
const FILTERS: { id: Filter; label: string; icon: LucideIcon }[] = [
  { id: 'all', label: 'All updates', icon: FileText },
  { id: 'feature', label: 'New features', icon: Sparkles },
  { id: 'improvement', label: 'Improvements', icon: Gauge },
  { id: 'fix', label: 'Bug fixes', icon: Wrench },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'announcement', label: 'Announcements', icon: Megaphone },
];

const releaseId = (r: Release) => `v${r.version.replace(/\./g, '-')}`;

function ChangeRow({ c, query }: { c: Release['changes'][number]; query: string }) {
  const [open, setOpen] = useState(!!query);
  useEffect(() => { if (query) setOpen(true); }, [query]);
  const meta = CHANGE_KIND_META[c.kind];
  return (
    <li className="rounded-xl border border-line bg-subtle/50">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="wt-focus w-full px-4 py-3 flex items-center gap-3 text-left">
        <Badge tone={meta.tone} className="shrink-0">{meta.label}</Badge>
        <span className="flex-1 text-sm font-semibold text-ink">{c.title}</span>
        <ChevronDown className={cn('w-4 h-4 text-muted shrink-0 transition-transform', open && 'rotate-180')} />
      </button>
      <div className="wt-collapse" data-open={open}><div><p className="px-4 pb-4 text-[13px] text-body leading-relaxed">{c.detail}</p></div></div>
    </li>
  );
}

function ReleaseCard({ r, latest, changes, query }: { r: Release; latest?: boolean; changes: Release['changes']; query: string }) {
  const kinds = Array.from(new Set(r.changes.map((c) => c.kind)));
  return (
    <article id={releaseId(r)} className={cn('relative scroll-mt-24 rounded-3xl border bg-surface p-5 sm:p-7', latest ? 'border-brand/50 shadow-xl shadow-brand/10' : 'border-line')}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="px-2.5 py-1 rounded-full bg-brand text-white text-xs font-bold font-mono">v{r.version}</span>
        {latest && <Badge tone="brand">Latest</Badge>}
        {r.sample && <Badge tone="warn">Sample: not an actual release</Badge>}
        <time dateTime={r.date} className="text-xs text-muted inline-flex items-center gap-1 ml-auto"><CalendarDays className="w-3.5 h-3.5" />{formatDate(r.date)}</time>
      </div>
      <h3 className={cn('mt-4 font-extrabold text-ink tracking-tight', latest ? 'text-2xl sm:text-3xl' : 'text-xl')}>{r.title}</h3>
      <p className="mt-2 text-body">{r.summary}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">{kinds.map((k) => <Badge key={k} tone={CHANGE_KIND_META[k].tone}>{CHANGE_KIND_META[k].label}</Badge>)}</div>
      <div className={cn('mt-5 grid gap-5', latest && r.art ? 'lg:grid-cols-[1fr_320px]' : '')}>
        <ul className="space-y-2">{changes.map((c) => <ChangeRow key={c.title} c={c} query={query} />)}</ul>
        {latest && r.art && <div className="hidden lg:block"><Figure art={r.art} caption={`Illustration for v${r.version}`} /></div>}
      </div>
    </article>
  );
}

export function Changelog() {
  useDocumentTitle('Changelog');
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const feed = useApiQuery<{ title: string; summary?: string; date?: string; tag?: string }[]>('content.feed', { feed: 'changelog' });

  // Real releases from the feed replace the samples when the endpoint is connected.
  const remote: Release[] | null = feed.status === 'success' && Array.isArray(feed.data) && feed.data.length
    ? feed.data.map((it, i) => ({ version: it.tag ?? String(feed.data.length - i), date: it.date ?? '', title: it.title, summary: it.summary ?? '', changes: [], sample: false }))
    : null;
  const releases = remote ?? SAMPLE_RELEASES;

  const visible = useMemo(() => {
    const t = query.trim().toLowerCase();
    return releases.map((r) => {
      const changes = r.changes.filter((c) => (filter === 'all' || c.kind === filter) &&
        (!t || `${r.version} ${r.title} ${r.summary} ${c.title} ${c.detail}`.toLowerCase().includes(t)));
      const headerMatch = !t || `${r.version} ${r.title} ${r.summary}`.toLowerCase().includes(t);
      const keep = r.changes.length === 0 ? headerMatch && filter === 'all' : changes.length > 0;
      return keep ? { r, changes } : null;
    }).filter(Boolean) as { r: Release; changes: Release['changes'] }[];
  }, [releases, filter, query]);

  const jump = (id: string) => { navigate({ hash: id }, { replace: true }); };

  return (
    <>
      <Hero eyebrow="Resources" title="Changelog" accent="Changelog" subtitle="Discover the latest improvements, features, and fixes in Lerixo." />
      <Section className="space-y-8">
        {!remote && (
          <SampleNotice>
            <b>Sample release notes.</b> Lerixo has not published release history here yet. The entries below preview the layout and describe capabilities listed on this site, but their versions and dates are placeholders, not actual releases.
          </SampleNotice>
        )}

        <div className="grid lg:grid-cols-[230px_minmax(0,1fr)] gap-8 items-start">
          <aside className="space-y-5 lg:sticky lg:top-24">
            <div data-reveal="left" className="relative">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search updates…" aria-label="Search updates"
                className="w-full h-10 pl-9 pr-3 rounded-xl bg-surface border border-line text-sm text-ink placeholder:text-muted focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/10" />
            </div>
            <div data-reveal="left" data-delay="100" role="group" aria-label="Filter updates" className="flex lg:flex-col flex-wrap gap-1.5">
              {FILTERS.map((f) => (
                <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}
                  className={cn('wt-btn inline-flex items-center gap-2 h-9 px-3 rounded-xl text-[13px] font-semibold border text-left', filter === f.id ? 'bg-brand-soft text-brand-ink border-brand/40' : 'bg-surface text-body border-line hover:text-ink')}>
                  <f.icon className="w-4 h-4" />{f.label}
                </button>
              ))}
            </div>
            <div data-reveal="left" data-delay="200" className="hidden lg:block">
              <div className="text-[11px] font-bold uppercase tracking-wider text-muted mb-2">Versions</div>
              <ul className="space-y-0.5 border-l border-line">
                {releases.map((r) => <li key={r.version}><a href={`#${releaseId(r)}`} onClick={(e) => { e.preventDefault(); jump(releaseId(r)); }} className="block -ml-px pl-3 py-1 text-[13px] font-mono text-body hover:text-brand-ink border-l-2 border-transparent hover:border-brand">v{r.version}</a></li>)}
              </ul>
            </div>
            <label className="lg:hidden block">
              <span className="sr-only">Jump to version</span>
              <select onChange={(e) => e.target.value && jump(e.target.value)} defaultValue="" className="w-full h-10 rounded-xl bg-surface border border-line px-3 text-sm text-ink">
                <option value="">Jump to version…</option>
                {releases.map((r) => <option key={r.version} value={releaseId(r)}>v{r.version}: {r.title}</option>)}
              </select>
            </label>
          </aside>

          <div className="min-w-0">
            {visible.length === 0 ? (
              <EmptyState title="No updates match" description="Try another filter or search term." action={<Button variant="secondary" onClick={() => { setFilter('all'); setQuery(''); }}>Reset filters</Button>} />
            ) : (
              <ol className="relative space-y-8 pl-6 sm:pl-8" aria-label="Releases, newest first">
                <span aria-hidden className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-brand via-line to-transparent" />
                {visible.map(({ r, changes }, i) => (
                  <li key={r.version} data-reveal="up" className="relative">
                    <span aria-hidden className={cn('absolute -left-6 sm:-left-8 top-7 w-4 h-4 sm:w-[22px] sm:h-[22px] rounded-full border-4 border-canvas', i === 0 ? 'bg-brand shadow-[0_0_0_4px_rgb(16_185_129/0.25)]' : 'bg-line-strong')} />
                    <ReleaseCard r={r} latest={i === 0 && filter === 'all' && !query} changes={changes} query={query} />
                  </li>
                ))}
              </ol>
            )}

            <section aria-labelledby="upcoming" className="mt-10 rounded-3xl border border-dashed border-line-strong p-6 sm:p-8" data-reveal="up">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted"><Link2 className="w-4 h-4" /> Separate from released changes</div>
              <h2 id="upcoming" className="mt-2 text-xl font-extrabold text-ink">Upcoming Updates</h2>
              <p className="mt-2 text-body">No upcoming updates have been announced. Planned work will be listed on the roadmap once it is published. Nothing here is a commitment.</p>
              <ButtonLink to="/roadmap" variant="secondary" className="mt-4">View roadmap <ArrowRight className="w-4 h-4" /></ButtonLink>
            </section>
          </div>
        </div>
      </Section>
    </>
  );
}
