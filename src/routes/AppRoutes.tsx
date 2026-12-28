import { Component, Suspense, lazy, useEffect, type ComponentType, type ReactNode } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { PAGES } from './registry';
import type { Layout, PageDef } from './types';
import { ScrollArrows } from '../components/ui/ScrollArrows';
import { SmoothInteractions } from '../components/ui/SmoothInteractions';

type T = ComponentType<{ def: PageDef }>;
const pick = <M,>(load: () => Promise<M>, name: keyof M) => lazy(async () => ({ default: (await load())[name] as unknown as T }));

// Each template module becomes its own chunk, loaded on first visit.
const marketing = () => import('../templates/marketing');
const docs = () => import('../templates/docs');
const auth = () => import('../templates/auth');
const generic = () => import('../templates/appGeneric');
const workspace = () => import('../templates/appWorkspace');
const entities = () => import('../templates/appEntities');
const errors = () => import('../templates/error');
const resources = () => import('../templates/resources');

const TEMPLATES: Record<string, T> = {
  home: lazy(() => import('../pages/HomePage')) as unknown as T,
  marketing: pick(marketing, 'MarketingContent'), contact: pick(marketing, 'ContactPage'), pricing: pick(marketing, 'Pricing'), modulesIndex: pick(marketing, 'ModulesIndex'),
  module: pick(marketing, 'ModulePage'), toolsIndex: pick(marketing, 'ToolsIndex'), tool: pick(marketing, 'ToolPage'),
  feed: pick(marketing, 'Feed'), blogPost: pick(resources, 'BlogArticlePage'), blogIndex: pick(resources, 'BlogIndex'), changelog: pick(resources, 'Changelog'), sharedReport: pick(marketing, 'SharedReport'),
  docsHome: pick(docs, 'DocsHome'), doc: pick(docs, 'DocArticle'), docModule: pick(docs, 'DocModule'), docTool: pick(docs, 'DocTool'),
  auth: pick(auth, 'AuthScreen'), onboarding: pick(auth, 'Onboarding'),
  list: pick(generic, 'ListPage'), detail: pick(generic, 'DetailPage'), form: pick(generic, 'FormPage'), analytics: pick(generic, 'AnalyticsPage'),
  dashboard: pick(workspace, 'Dashboard'), notifications: pick(workspace, 'Notifications'), search: pick(workspace, 'SearchPage'),
  checklist: pick(workspace, 'Checklist'), help: pick(workspace, 'Help'), settingsHub: pick(workspace, 'SettingsHub'),
  appearance: pick(workspace, 'Appearance'), plans: pick(workspace, 'Plans'), modulesConfig: pick(workspace, 'ModulesConfig'),
  moduleResults: pick(workspace, 'ModuleResults'), toolRun: pick(workspace, 'AppToolRun'),
  newProject: pick(entities, 'NewProject'), projectOverview: pick(entities, 'ProjectOverview'), danger: pick(entities, 'DangerZone'),
  newAudit: pick(entities, 'NewAudit'), compare: pick(entities, 'CompareAudits'), auditOverview: pick(entities, 'AuditOverview'),
  auditSummary: pick(entities, 'AuditSummary'), issueDetail: pick(entities, 'IssueDetail'),
  error: pick(errors, 'ErrorPage'),
  lerixo: lazy(() => import('../pages/lerixo/LerixoPage')) as unknown as T,
  recognition: lazy(() => import('../pages/recognition/RecognitionPage')) as unknown as T,
  fairPrice: lazy(() => import('../pages/fair-price/FairPricePage')) as unknown as T,
  dealsHub: lazy(() => import('../pages/deals/DealsHubPage')) as unknown as T,
  deal: lazy(() => import('../pages/deals/DealPage')) as unknown as T,
  redirect: lazy(() => import('../templates/Redirect')) as unknown as T,
};
// App-only variant of the tools index
const AppToolsIndex = pick(workspace, 'AppToolsIndex');
const AppFrame = lazy(() => import('../templates/AppFrame').then((m) => ({ default: m.AppFrame })));

const LAYOUTS: Partial<Record<Layout, ComponentType>> = {
  marketing: lazy(() => import('../components/layout/MarketingLayout')),
  docs: lazy(() => import('../components/layout/DocsLayout')),
  auth: lazy(() => import('../components/layout/AuthLayout')),
  app: lazy(() => import('../components/layout/AppLayout')),
};

const PageFallback = () => (
  <div className="py-16 flex justify-center" role="status" aria-label="Loading page">
    <span className="w-6 h-6 rounded-full border-2 border-brand border-t-transparent animate-spin" />
  </div>
);
const ScreenFallback = () => (
  <div className="min-h-screen bg-canvas flex items-center justify-center" role="status" aria-label="Loading">
    <span className="w-8 h-8 rounded-full border-2 border-brand border-t-transparent animate-spin" />
  </div>
);

/** Catches render errors and failed chunk loads so one broken page never blanks the app. */
class PageErrorBoundary extends Component<{ children: ReactNode; resetKey: string }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidUpdate(prev: { resetKey: string }) { if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null }); }
  componentDidCatch(error: Error) { console.error('[page error]', error); }
  render() {
    if (!this.state.error) return this.props.children;
    const chunk = /dynamically imported module|Loading chunk|Failed to fetch/i.test(this.state.error.message);
    return (
      <div role="alert" className="max-w-lg mx-auto my-16 p-6 rounded-2xl border border-line bg-surface text-center">
        <div className="text-lg font-bold text-ink">{chunk ? 'This page could not be loaded' : 'This page hit an error'}</div>
        <p className="text-sm text-body mt-2">{chunk ? 'A newer version may have been deployed, or the connection dropped.' : this.state.error.message}</p>
        <button type="button" onClick={() => window.location.reload()} className="mt-5 h-10 px-5 rounded-full bg-brand text-white text-sm font-semibold">Reload</button>
      </div>
    );
  }
}

function PageRenderer({ def }: { def: PageDef }) {
  const { pathname } = useLocation();
  const Template = def.layout === 'app' && def.kind === 'toolsIndex' ? AppToolsIndex : TEMPLATES[def.kind];
  if (!Template) throw new Error(`No template for page kind "${def.kind}"`);
  const body = <Template def={def} />;
  return (
    <PageErrorBoundary resetKey={pathname}>
      <Suspense fallback={def.layout === 'home' || def.layout === 'bare' ? <ScreenFallback /> : <PageFallback />}>
        {/* Keyed on the path so every navigation plays the same short enter transition. */}
        <div key={pathname} className="wt-page-enter">
          {def.layout === 'app' ? <AppFrame def={def}>{body}</AppFrame> : body}
        </div>
      </Suspense>
    </PageErrorBoundary>
  );
}

function LayoutShell({ layout }: { layout: Layout }) {
  const L = LAYOUTS[layout]!;
  return <Suspense fallback={<ScreenFallback />}><L /></Suspense>;
}

/** Scroll to top on navigation (keeps hash links working). */
function ScrollReset() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo?.({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior }); return; }
    // Pages are lazy-loaded, so the target may not exist yet: retry briefly until it renders.
    let tries = 0;
    const id = window.setInterval(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el || ++tries > 40) { window.clearInterval(id); el?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }, 50);
    return () => window.clearInterval(id);
  }, [pathname, hash]);
  return null;
}

const byLayout = (l: Layout) => PAGES.filter((p) => p.layout === l);

export default function AppRoutes() {
  return (
    <>
      <ScrollReset />
      <ScrollArrows />
      <SmoothInteractions />
      <Routes>
        {(['marketing', 'docs', 'auth', 'app'] as Layout[]).map((l) => (
          <Route key={l} element={<LayoutShell layout={l} />}>
            {byLayout(l).map((p) => <Route key={p.path} path={p.path} element={<PageRenderer def={p} />} />)}
          </Route>
        ))}
        {[...byLayout('home'), ...byLayout('bare')].map((p) => <Route key={p.path} path={p.path} element={<PageRenderer def={p} />} />)}
      </Routes>
    </>
  );
}
