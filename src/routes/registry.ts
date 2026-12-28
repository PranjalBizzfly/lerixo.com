// The complete page inventory. Every route in the app is declared here once;
// routing, the command palette, the docs sidebar, tab bars and the route tests all read it.
import { AI_PROVIDERS, MODULES, SEVERITIES, SEVERITY_META, TOOLS } from '../content/catalog';
import type { Column } from '../components/ui/data';
import type { FieldDef, ListProps, DetailProps, FormProps, PageDef } from './types';
import { ARCH_NEW_PAGES } from '../content/architecture';
import { DEALS, DEALS_PATH, DEALS_TITLE, dealPath } from '../content/deals';

const col = (key: string, label: string, kind?: Column['kind'], hideOnMobile?: boolean): Column => ({ key, label, kind, hideOnMobile });

// ------------------------------------------------------------------ shared column sets
const projectCols = [col('name', 'Project', 'strong'), col('url', 'URL', 'url'), col('score', 'Score', 'score'), col('critical', 'Critical', 'number', true), col('major', 'Major', 'number', true), col('lastRun', 'Last audit', 'text', true)];
const issueCols = [col('title', 'Issue', 'strong'), col('severity', 'Severity', 'severity'), col('module', 'Module', 'module', true), col('page', 'Page', 'url', true), col('status', 'Status', 'status'), col('assignee', 'Assignee', 'text', true)];
const auditCols = [col('id', 'Audit', 'mono'), col('project', 'Project', 'strong'), col('status', 'Status', 'status'), col('score', 'Score', 'score'), col('issues', 'Issues', 'number', true), col('started', 'Started', 'text', true), col('trigger', 'Trigger', 'text', true)];
const pageCols = [col('url', 'URL', 'url'), col('status', 'HTTP', 'mono'), col('ttfb', 'TTFB', 'mono', true), col('lcp', 'LCP', 'mono', true), col('size', 'Size', 'mono', true), col('issues', 'Issues', 'number')];
const monitorCols = [col('domain', 'Domain', 'strong'), col('type', 'Checks', 'text', true), col('status', 'Status', 'status'), col('uptime', 'Uptime', 'mono'), col('response', 'Response', 'mono', true), col('lastCheck', 'Last check', 'text', true)];
const reportCols = [col('name', 'Report', 'strong'), col('project', 'Project', 'text', true), col('format', 'Format', 'mono'), col('created', 'Created', 'text', true), col('status', 'Status', 'status')];
const scheduleCols = [col('name', 'Schedule', 'strong'), col('project', 'Project', 'text', true), col('cadence', 'Cadence'), col('next', 'Next run', 'text', true), col('status', 'Status', 'status')];

const issueFilters = [
  { key: 'severity', label: 'Severities', options: [...SEVERITIES] },
  { key: 'status', label: 'Statuses', options: ['Open', 'In Progress', 'Resolved', 'Ignored'] },
];

const moduleNames = MODULES.map((m) => m.name);
const severityOptions = SEVERITIES.map((s) => SEVERITY_META[s].label);

// ------------------------------------------------------------------ builders
const app = (path: string, title: string, kind: string, extra: Partial<PageDef> = {}): PageDef => ({ path, title, kind, layout: 'app', ...extra });
const list = (path: string, title: string, description: string, props: ListProps, extra: Partial<PageDef> = {}) => app(path, title, 'list', { description, props, ...extra });
const detail = (path: string, title: string, description: string, props: DetailProps, extra: Partial<PageDef> = {}) => app(path, title, 'detail', { description, props, ...extra });
const form = (path: string, title: string, description: string, props: FormProps, extra: Partial<PageDef> = {}) => app(path, title, 'form', { description, props, ...extra });
const f = (name: string, label: string, type: FieldDef['type'] = 'text', extra: Partial<FieldDef> = {}): FieldDef => ({ name, label, type, ...extra });

// =========================================================== PUBLIC MARKETING (79)
const MARKETING_COPY_PAGES: [string, string][] = [
  ['/features', 'Features'], ['/how-it-works', 'How it works'], ['/about', 'About'], ['/security', 'Security'],
  ['/enterprise', 'Enterprise'], ['/integrations', 'Integrations'], ['/resources', 'Resources'], ['/community', 'Community'],
  ['/faq', 'FAQ'], ['/api', 'REST API'], ['/ai', 'AI summaries'], ['/monitoring', 'Domain monitoring'], ['/reports', 'Reports'],
  ['/alerts', 'Alerts'], ['/team-collaboration', 'Team collaboration'], ['/partners', 'Partners'], ['/demo', 'Book a demo'], ['/contact', 'Contact'],
  ['/solutions/ecommerce', 'For e-commerce'], ['/solutions/saas', 'For SaaS'], ['/solutions/agencies', 'For agencies'], ['/solutions/publishers', 'For publishers'],
  ['/solutions/marketing-teams', 'For marketing teams'], ['/solutions/developers', 'For developers'], ['/solutions/qa-teams', 'For QA teams'], ['/solutions/seo-teams', 'For SEO teams'],
  ['/solutions/wordpress', 'For WordPress'], ['/solutions/nextjs', 'For Next.js'], ['/solutions/shopify', 'For Shopify'], ['/solutions/webflow', 'For Webflow'],
  ['/legal/privacy', 'Privacy policy'], ['/legal/terms', 'Terms of service'], ['/legal/cookies', 'Cookie policy'], ['/legal/dpa', 'Data processing addendum'],
  ['/legal/sla', 'Service level agreement'], ['/legal/acceptable-use', 'Acceptable use policy'], ['/legal/subprocessors', 'Subprocessors'], ['/legal/gdpr', 'GDPR'],
  ['/legal/responsible-disclosure', 'Responsible disclosure'],
];
const FORMS: Record<string, string> = { '/demo': 'demo', '/partners': 'partners' };

const FEEDS: [string, string, string, string][] = [
  ['/customers', 'Customers', 'customers', 'The teams Lerixo is built for, and how to share your own experience.'],
  ['/careers', 'Careers', 'careers', 'Open roles at Lerixo.'],
  ['/press', 'Press', 'press', 'News, announcements and media resources.'],
  ['/changelog', 'Changelog', 'changelog', 'Everything we ship, newest first.'],
  ['/roadmap', 'Roadmap', 'roadmap', 'What Lerixo offers today, and how to suggest what comes next.'],
  ['/blog', 'Blog', 'blog', 'Guides and notes on website quality, performance, SEO and accessibility.'],
  ['/status', 'System status', 'status', 'What to do if something in Lerixo is not working.'],
];

const marketing: PageDef[] = [
  { path: '/', title: 'Catch website issues before users do', layout: 'home', kind: 'home' },
  ...MARKETING_COPY_PAGES.map(([path, title]): PageDef => ({ path, title, layout: 'marketing', kind: path === '/contact' ? 'contact' : 'marketing', group: path.split('/')[1] === 'legal' ? 'Legal' : path.startsWith('/solutions') ? 'Solutions' : 'Product', props: { key: path, form: FORMS[path] } })),
  { path: '/pricing', title: 'Pricing', layout: 'marketing', kind: 'pricing', group: 'Product' },
  { path: '/modules', title: 'Audit modules', layout: 'marketing', kind: 'modulesIndex', group: 'Product' },
  ...MODULES.map((m): PageDef => ({ path: `/modules/${m.slug}`, title: `${m.name} module`, layout: 'marketing', kind: 'module', group: 'Modules', props: { slug: m.slug } })),
  { path: '/tools', title: 'Standalone tools', layout: 'marketing', kind: 'toolsIndex', group: 'Product' },
  ...TOOLS.map((t): PageDef => ({ path: `/tools/${t.slug}`, title: t.name, layout: 'marketing', kind: 'tool', group: 'Tools', props: { slug: t.slug } })),
  ...FEEDS.map(([path, title, feed, intro]): PageDef => ({ path, title, layout: 'marketing', kind: path === '/blog' ? 'blogIndex' : path === '/changelog' ? 'changelog' : 'feed', group: 'Company', props: { feed, intro } })),
  { path: '/blog/:slug', title: 'Blog post', layout: 'marketing', kind: 'blogPost' },
  { path: '/share/:token', title: 'Shared report', layout: 'marketing', kind: 'sharedReport' },
  // Pages from the site-architecture PDF, linked from the footer's architecture section.
  ...ARCH_NEW_PAGES.map(([path, title, group]): PageDef => ({ path, title, layout: 'marketing', kind: 'marketing', group, props: { key: path } })),
  // Premium product landing page (own header use, own footer) and the two policy pages linked from it.
  { path: '/lerixo', title: 'Lerixo overview', layout: 'home', kind: 'lerixo', group: 'Product' },
  { path: '/recognition', title: 'Recognition', layout: 'marketing', kind: 'recognition', group: 'Company' },
  { path: '/pricing/fair-price-guarantee', title: 'Fair Price Guarantee', layout: 'marketing', kind: 'fairPrice', group: 'Product' },
  // Deals & Offers: one hub and one page per entry in src/content/deals.ts.
  { path: DEALS_PATH, title: DEALS_TITLE, layout: 'marketing', kind: 'dealsHub', group: 'Product' },
  ...DEALS.map((d): PageDef => ({ path: dealPath(d), title: d.title, layout: 'marketing', kind: 'deal', group: 'Deals', props: { slug: d.slug } })),
  // Old address: the awards page moved to /recognition.
  { path: '/about/awards', title: 'Awards and recognition', layout: 'bare', kind: 'redirect', props: { to: '/recognition', label: 'Recognition' } },
];

// =========================================================== AUTH & ONBOARDING (14)
const auth: PageDef[] = [
  ['/login', 'Sign in', 'login'], ['/signup', 'Create your workspace', 'signup'], ['/forgot-password', 'Reset your password', 'forgot'],
  ['/reset-password', 'Choose a new password', 'reset'], ['/verify-email', 'Verify your email', 'verify'], ['/magic-link', 'Sign in with a link', 'magic'],
  ['/sso', 'Single sign-on', 'sso'], ['/two-factor', 'Two-factor verification', 'twoFactor'], ['/invite/accept', 'Accept invitation', 'invite'],
].map(([path, title, screen]) => ({ path, title, layout: 'auth' as const, kind: 'auth', props: { screen } }));

const ONBOARDING = [['company', 'Your company'], ['website', 'Your website'], ['modules', 'Audit modules'], ['team', 'Invite your team'], ['alerts', 'Alerts'], ['complete', 'All set']];
const onboarding: PageDef[] = ONBOARDING.map(([step, title], i) => ({ path: `/onboarding/${step}`, title, layout: 'auth', kind: 'onboarding', props: { step, index: i, steps: ONBOARDING } }));

// =========================================================== DOCS (71)
const DOC_GROUPS: [string, string, [string, string][]][] = [
  ['getting-started', 'Getting started', [['introduction', 'Introduction'], ['quickstart', 'Quickstart'], ['first-audit', 'Your first audit'], ['projects', 'Projects'], ['inviting-team', 'Inviting your team'], ['plans-and-limits', 'Plans and limits']]],
  ['concepts', 'Concepts', [['audits', 'Audits'], ['modules', 'Modules'], ['severity-levels', 'Severity levels'], ['health-score', 'Health score'], ['crawling', 'Crawling'], ['monitors', 'Monitors'], ['alerts', 'Alerts'], ['reports', 'Reports']]],
  ['guides', 'Guides', [['ci-cd', 'Audits in CI/CD'], ['scheduled-audits', 'Scheduled audits'], ['sharing-reports', 'Sharing reports'], ['exporting-data', 'Exporting data'], ['ai-summaries', 'AI summaries'], ['bring-your-own-ai-key', 'Bring your own AI key'], ['custom-search-rules', 'Custom search rules'], ['brand-rules', 'Brand rules'], ['live-browser', 'Live browser'], ['email-auth-setup', 'Email authentication setup']]],
  ['api', 'REST API', [['overview', 'Overview'], ['authentication', 'Authentication'], ['api-keys', 'API keys'], ['audits', 'Audits endpoint'], ['webhooks', 'Webhooks'], ['rate-limits', 'Rate limits'], ['errors', 'Errors']]],
  ['account', 'Account', [['billing', 'Billing'], ['security', 'Security'], ['sso', 'Single sign-on'], ['two-factor', 'Two-factor authentication'], ['data-retention', 'Data retention'], ['privacy', 'Privacy']]],
  ['troubleshooting', 'Troubleshooting', [['blocked-crawler', 'Crawler is blocked'], ['timeouts', 'Audit timeouts'], ['false-positives', 'False positives'], ['missing-pages', 'Missing pages'], ['email-delivery', 'Alert emails not arriving']]],
];
const docs: PageDef[] = [
  { path: '/docs', title: 'Documentation', layout: 'docs', kind: 'docsHome', group: 'Overview' },
  ...DOC_GROUPS.flatMap(([dir, group, items]) => items.map(([slug, title]): PageDef => ({ path: `/docs/${dir}/${slug}`, title, layout: 'docs', kind: 'doc', group, props: { key: `${dir}/${slug}` } }))),
  ...MODULES.map((m): PageDef => ({ path: `/docs/modules/${m.slug}`, title: m.name, layout: 'docs', kind: 'docModule', group: 'Module reference', props: { slug: m.slug } })),
  ...TOOLS.map((t): PageDef => ({ path: `/docs/tools/${t.slug}`, title: t.name, layout: 'docs', kind: 'docTool', group: 'Tool reference', props: { slug: t.slug } })),
];

// =========================================================== ERRORS (5)
const errors: PageDef[] = [
  { path: '/403', title: 'Access denied', layout: 'bare', kind: 'error', props: { code: 403 } },
  { path: '/500', title: 'Something went wrong', layout: 'bare', kind: 'error', props: { code: 500 } },
  { path: '/maintenance', title: 'Scheduled maintenance', layout: 'bare', kind: 'error', props: { code: 503 } },
  { path: '/offline', title: 'You are offline', layout: 'bare', kind: 'error', props: { code: 0 } },
  { path: '*', title: 'Page not found', layout: 'bare', kind: 'error', props: { code: 404 } },
];

// =========================================================== APP (131)
const P = '/app/projects/:projectId';
const projectTab = (sub: string, title: string, kind: string, extra: Partial<PageDef> = {}) => app(sub ? `${P}/${sub}` : P, title, kind, { tabs: 'project', group: 'Projects', ...extra });
const projectSettingsForm = (sub: string, title: string, description: string, fields: FieldDef[], section: string) =>
  projectTab(`settings${sub ? `/${sub}` : ''}`, title, 'form', {
    tabs: 'projectSettings', description,
    props: { endpoint: 'projects.update', prefill: 'project.settings', params: { section }, sections: [{ title, fields }], submitLabel: 'Save changes', successText: 'Project settings saved.' } satisfies FormProps,
  });

const A = '/app/audits/:auditId';
const auditTab = (sub: string, title: string, kind: string, extra: Partial<PageDef> = {}) => app(sub ? `${A}/${sub}` : A, title, kind, { tabs: 'audit', group: 'Audits', ...extra });

const settingsPage = (p: PageDef): PageDef => ({ ...p, tabs: 'settings', group: 'Settings' });
const billingPage = (p: PageDef): PageDef => ({ ...p, tabs: 'billing', group: 'Billing' });
const monitorsPage = (p: PageDef): PageDef => ({ ...p, tabs: 'monitors', group: 'Monitors' });
const alertsPage = (p: PageDef): PageDef => ({ ...p, tabs: 'alerts', group: 'Alerts' });
const reportsPage = (p: PageDef): PageDef => ({ ...p, tabs: 'reports', group: 'Reports' });
const analyticsPage = (p: PageDef): PageDef => ({ ...p, tabs: 'analytics', group: 'Analytics' });
const issuesPage = (p: PageDef): PageDef => ({ ...p, tabs: 'issues', group: 'Issues' });

const appPages: PageDef[] = [
  // ---- Workspace (6)
  app('/app', 'Dashboard', 'dashboard', { group: 'Workspace', description: 'Health of every site in your company at a glance.' }),
  list('/app/activity', 'Activity', 'Everything that happened in your workspace.', { endpoint: 'activity.list', columns: [col('what', 'Event', 'strong'), col('who', 'By'), col('when', 'When', 'text')] }, { group: 'Workspace' }),
  app('/app/notifications', 'Notifications', 'notifications', { group: 'Workspace', description: 'Alerts and updates addressed to you.' }),
  app('/app/search', 'Search', 'search', { group: 'Workspace', description: 'Find projects, issues and pages.' }),
  app('/app/getting-started', 'Getting started', 'checklist', { group: 'Workspace', description: 'Finish setting up your workspace.' }),
  app('/app/help', 'Help & support', 'help', { group: 'Workspace', description: 'Documentation, guides and support.' }),

  // ---- Projects (3 + 19)
  list('/app/projects', 'Projects', 'Every website your company monitors.', { endpoint: 'projects.list', columns: projectCols, rowTo: '/app/projects/:id', emptyTitle: 'No projects yet', emptyText: 'Add your first website to start auditing.' }, { group: 'Projects', actions: [{ label: 'New project', to: '/app/projects/new' }, { label: 'Archived', to: '/app/projects/archived', variant: 'secondary' }] }),
  app('/app/projects/new', 'New project', 'newProject', { group: 'Projects', description: 'Add a website and choose what to audit.' }),
  list('/app/projects/archived', 'Archived projects', 'Projects you archived. History is kept for the lifetime of the project.', { endpoint: 'projects.archived', columns: projectCols, rowTo: '/app/projects/:id' }, { group: 'Projects' }),
  projectTab('', 'Overview', 'projectOverview'),
  projectTab('audits', 'Audits', 'list', { props: { endpoint: 'project.audits', columns: auditCols, rowTo: '/app/audits/:id' } satisfies ListProps, actions: [{ label: 'Run audit', to: '/app/audits/new' }] }),
  projectTab('issues', 'Issues', 'list', { props: { endpoint: 'project.issues', columns: issueCols, rowTo: '/app/issues/:id', filters: issueFilters } satisfies ListProps }),
  projectTab('pages', 'Pages', 'list', { props: { endpoint: 'project.pages', columns: pageCols, rowTo: '/app/pages/:id' } satisfies ListProps }),
  projectTab('modules', 'Modules', 'modulesConfig', { props: { endpoint: 'project.modules', save: 'project.modules.update' } }),
  projectTab('monitors', 'Monitors', 'list', { props: { endpoint: 'project.monitors', columns: monitorCols, rowTo: '/app/monitors/:id' } satisfies ListProps, actions: [{ label: 'New monitor', to: '/app/monitors/new' }] }),
  projectTab('schedules', 'Schedules', 'list', { props: { endpoint: 'project.schedules', columns: [col('name', 'Schedule', 'strong'), col('cadence', 'Cadence'), col('modules', 'Modules', 'text', true), col('next', 'Next run', 'text', true), col('status', 'Status', 'status')],
    create: { label: 'New schedule', endpoint: 'audits.schedule', successText: 'Schedule created.', fields: [f('name', 'Name', 'text', { required: true, placeholder: 'Nightly full audit' }), f('cadence', 'Cadence', 'select', { options: ['Hourly', 'Daily', 'Weekly', 'Monthly'] }), f('time', 'Time', 'time', { defaultValue: '22:00' })] } } satisfies ListProps }),
  projectTab('reports', 'Reports', 'list', { props: { endpoint: 'project.reports', columns: [col('name', 'Report', 'strong'), col('format', 'Format', 'mono'), col('created', 'Created', 'text', true), col('author', 'Author', 'text', true), col('status', 'Status', 'status')], rowTo: '/app/reports/:id' } satisfies ListProps, actions: [{ label: 'New report', to: '/app/reports/new' }] }),
  projectTab('history', 'History', 'list', { props: { endpoint: 'project.history', columns: [col('event', 'Event', 'strong'), col('detail', 'Detail'), col('when', 'When')] } satisfies ListProps }),
  projectTab('trends', 'Trends', 'analytics', { props: { endpoint: 'project.trends' } }),
  projectTab('share', 'Share', 'list', { props: { endpoint: 'project.shareLinks', columns: [col('label', 'Link', 'strong'), col('created', 'Created', 'text', true), col('expires', 'Expires'), col('views', 'Views', 'number', true), col('status', 'Status', 'status')],
    create: { label: 'Create share link', endpoint: 'project.shareLinks.create', successText: 'Share link created.', note: 'Anyone with a signed link can view the report without signing in until it expires.', fields: [f('label', 'Label', 'text', { required: true, placeholder: 'Client review' }), f('expiry', 'Expires after', 'select', { options: ['1 day', '7 days', '30 days', '90 days'], defaultValue: '7 days' })] } } satisfies ListProps }),
  projectTab('integrations', 'Integrations', 'list', { props: { endpoint: 'project.integrations', columns: [col('name', 'Integration', 'strong'), col('detail', 'Detail'), col('status', 'Status', 'status')] } satisfies ListProps }),
  projectTab('alerts', 'Alerts', 'list', { props: { endpoint: 'project.alerts', columns: [col('name', 'Rule', 'strong'), col('condition', 'Condition'), col('channel', 'Channel', 'text', true), col('status', 'Status', 'status')] } satisfies ListProps, actions: [{ label: 'New rule', to: '/app/alerts/rules/new' }] }),
  projectSettingsForm('', 'General', 'Name and address of this project.', [f('name', 'Project name', 'text', { required: true }), f('url', 'Website URL', 'url', { required: true, placeholder: 'https://example.com' })], 'general'),
  projectSettingsForm('crawl', 'Crawl', 'Control which pages audits visit.', [f('maxPages', 'Maximum pages per audit', 'number', { defaultValue: 50 }), f('startUrls', 'Start URLs', 'textarea', { placeholder: 'One URL per line', hint: 'Leave empty to start from the homepage.' }), f('exclude', 'Exclude patterns', 'textarea', { placeholder: '/admin/*\n/cart' })], 'crawl'),
  projectSettingsForm('brand', 'Brand', 'The Brand consistency module checks these on every audited page.', [f('primaryColor', 'Primary colour', 'color', { defaultValue: '#10B981' }), f('secondaryColor', 'Secondary colour', 'color', { defaultValue: '#0D241C' }), f('font', 'Brand font', 'text', { placeholder: 'Inter' })], 'brand'),
  projectSettingsForm('custom-search', 'Custom search', 'Values the Custom search module must find on your site.', [f('email', 'Contact email', 'email'), f('phone', 'Phone number'), f('address', 'Postal address', 'textarea', { rows: 2 } as Partial<FieldDef>), f('socials', 'Social profile URLs', 'textarea', { placeholder: 'One URL per line' }), f('regex', 'Custom regex rules', 'textarea', { placeholder: '/©\\s*2026/' }), f('footerYear', 'Check footer copyright year', 'switch', { defaultValue: true })], 'customSearch'),
  projectSettingsForm('tracking', 'Tracking', 'Expected IDs. The Tracking module flags missing or mismatched tags.', [f('gtm', 'Google Tag Manager ID', 'text', { placeholder: 'GTM-XXXXXXX' }), f('ga4', 'GA4 measurement ID', 'text', { placeholder: 'G-XXXXXXXXXX' }), f('metaPixel', 'Meta Pixel ID'), f('clarity', 'Microsoft Clarity ID')], 'tracking'),
  projectTab('settings/danger', 'Danger zone', 'danger', { tabs: 'projectSettings', description: 'Archive or permanently delete this project.' }),

  // ---- Audits (4 + 6)
  list('/app/audits', 'Audits', 'Every audit run across your projects.', { endpoint: 'audits.list', columns: auditCols, rowTo: '/app/audits/:id', filters: [{ key: 'status', label: 'Statuses', options: ['Completed', 'Running', 'Failed'] }] }, { group: 'Audits', actions: [{ label: 'Run audit', to: '/app/audits/new' }, { label: 'Compare', to: '/app/audits/compare', variant: 'secondary' }] }),
  app('/app/audits/new', 'Run an audit', 'newAudit', { group: 'Audits', description: 'Choose a project and the modules to run.' }),
  list('/app/audits/scheduled', 'Scheduled audits', 'Audits that run automatically.', { endpoint: 'audits.scheduled', columns: scheduleCols }, { group: 'Audits' }),
  app('/app/audits/compare', 'Compare audits', 'compare', { group: 'Audits', description: 'See what changed between two audits.' }),
  auditTab('', 'Overview', 'auditOverview'),
  auditTab('issues', 'Issues', 'list', { props: { endpoint: 'audit.issues', columns: issueCols, rowTo: '/app/issues/:id', filters: issueFilters } satisfies ListProps }),
  auditTab('pages', 'Pages', 'list', { props: { endpoint: 'audit.pages', columns: pageCols, rowTo: '/app/pages/:id' } satisfies ListProps }),
  auditTab('modules', 'Modules', 'list', { props: { endpoint: 'audit.modules', columns: [col('name', 'Module', 'strong'), col('category', 'Category', 'text', true), col('findings', 'Findings', 'number')], rowTo: '/app/modules/:id' } satisfies ListProps }),
  auditTab('summary', 'AI summary', 'auditSummary'),
  auditTab('log', 'Log', 'list', { props: { endpoint: 'audit.log', columns: [col('line', 'Log line', 'mono')] } satisfies ListProps }),

  // ---- Issues (10 + detail)
  issuesPage(list('/app/issues', 'All issues', 'Every issue found across your projects.', { endpoint: 'issues.list', columns: issueCols, rowTo: '/app/issues/:id', filters: issueFilters })),
  issuesPage(list('/app/issues/assigned', 'Assigned', 'Issues that have an owner.', { endpoint: 'issues.list', params: { assignee: 'any' }, columns: issueCols, rowTo: '/app/issues/:id' })),
  issuesPage(list('/app/issues/in-progress', 'In progress', 'Issues being worked on.', { endpoint: 'issues.list', params: { status: 'In Progress' }, columns: issueCols, rowTo: '/app/issues/:id' })),
  issuesPage(list('/app/issues/resolved', 'Resolved', 'Issues marked as fixed.', { endpoint: 'issues.list', params: { status: 'Resolved' }, columns: issueCols, rowTo: '/app/issues/:id' })),
  issuesPage(list('/app/issues/ignored', 'Ignored', 'Issues you chose not to fix.', { endpoint: 'issues.list', params: { status: 'Ignored' }, columns: issueCols, rowTo: '/app/issues/:id' })),
  ...SEVERITIES.map((s) => issuesPage(list(`/app/issues/severity/${s}`, SEVERITY_META[s].label, SEVERITY_META[s].desc, { endpoint: 'issues.list', params: { severity: s }, columns: issueCols, rowTo: '/app/issues/:id' }))),
  app('/app/issues/:issueId', 'Issue', 'issueDetail', { group: 'Issues' }),

  // ---- Pages (2)
  list('/app/pages', 'Crawled pages', 'Every page your latest audits visited.', { endpoint: 'pages.list', columns: pageCols, rowTo: '/app/pages/:id' }, { group: 'Pages' }),
  detail('/app/pages/:pageId', 'Page', 'Performance and issues for one page.', { endpoint: 'pages.get', fields: [{ key: 'url', label: 'URL', kind: 'url' }, { key: 'title', label: 'Title' }, { key: 'status', label: 'HTTP status', kind: 'mono' }, { key: 'ttfb', label: 'TTFB', kind: 'mono' }, { key: 'lcp', label: 'LCP', kind: 'mono' }, { key: 'size', label: 'Page weight', kind: 'mono' }, { key: 'issues', label: 'Issues', kind: 'number' }] }, { group: 'Pages' }),

  // ---- Modules (1 + 20)
  app('/app/modules', 'Modules', 'modulesConfig', { group: 'Modules', description: 'Company-wide defaults for the 20 audit modules. Projects can override them.', props: { endpoint: 'modules.config', save: 'modules.config.update' } }),
  ...MODULES.map((m) => app(`/app/modules/${m.slug}`, m.name, 'moduleResults', { group: 'Modules', description: m.desc, props: { slug: m.slug } })),

  // ---- Monitors (7)
  monitorsPage(list('/app/monitors', 'Monitors', 'Domains watched continuously.', { endpoint: 'monitors.list', columns: monitorCols, rowTo: '/app/monitors/:id' }, { actions: [{ label: 'New monitor', to: '/app/monitors/new' }] })),
  monitorsPage(list('/app/monitors/incidents', 'Incidents', 'Downtime and slow-response incidents.', { endpoint: 'monitors.incidents', columns: [col('domain', 'Domain', 'strong'), col('kind', 'Type'), col('started', 'Started', 'text', true), col('duration', 'Duration', 'mono'), col('status', 'Status', 'status')] })),
  monitorsPage(list('/app/monitors/uptime', 'Uptime', 'Availability over time. Pings are kept for 90 days.', { endpoint: 'monitors.uptime', columns: [col('domain', 'Domain', 'strong'), col('d7', '7 days', 'mono'), col('d30', '30 days', 'mono'), col('d90', '90 days', 'mono')] })),
  monitorsPage(list('/app/monitors/ssl-expiry', 'SSL expiry', 'Certificate expiry across monitored domains.', { endpoint: 'monitors.sslExpiry', columns: [col('domain', 'Domain', 'strong'), col('issuer', 'Issuer', 'text', true), col('expires', 'Expires'), col('days', 'Days left', 'number'), col('status', 'Status', 'status')] })),
  monitorsPage(list('/app/monitors/dns-changes', 'DNS changes', 'Changes detected in monitored DNS records.', { endpoint: 'monitors.dnsChanges', columns: [col('domain', 'Domain', 'strong'), col('record', 'Record', 'mono'), col('change', 'Change'), col('when', 'Detected', 'text', true)] })),
  form('/app/monitors/new', 'New monitor', 'Watch a domain for downtime, certificate and DNS problems.', { endpoint: 'monitors.create', submitLabel: 'Create monitor', successText: 'Monitor created.', sections: [{ title: 'Monitor', fields: [f('domain', 'Domain or URL', 'url', { required: true, placeholder: 'https://example.com' }), f('checks', 'Checks', 'checkboxes', { options: ['Uptime', 'SSL certificate', 'DNS records'], defaultValue: ['Uptime', 'SSL certificate'] }), f('interval', 'Check interval', 'select', { options: ['Every 5 minutes', 'Every 10 minutes', 'Every 30 minutes', 'Hourly'] })] }] }, { group: 'Monitors' }),
  detail('/app/monitors/:monitorId', 'Monitor', 'Status and response-time history.', { endpoint: 'monitors.get', chartKey: 'history', chartLabel: 'Availability (%)', fields: [{ key: 'domain', label: 'Domain', kind: 'strong' }, { key: 'status', label: 'Status', kind: 'status' }, { key: 'type', label: 'Checks' }, { key: 'uptime', label: 'Uptime', kind: 'mono' }, { key: 'response', label: 'Response time', kind: 'mono' }, { key: 'interval', label: 'Interval' }, { key: 'lastCheck', label: 'Last check' }] }, { group: 'Monitors' }),

  // ---- Tools (1 + 8)
  app('/app/tools', 'Tools', 'toolsIndex', { group: 'Tools', description: 'Eight one-URL inspection tools.' }),
  ...TOOLS.map((t) => app(`/app/tools/${t.slug}`, t.name, 'toolRun', { group: 'Tools', description: t.desc, props: { slug: t.slug } })),

  // ---- Reports (6)
  reportsPage(list('/app/reports', 'Reports', 'Generated reports and exports.', { endpoint: 'reports.list', columns: reportCols, rowTo: '/app/reports/:id' }, { actions: [{ label: 'New report', to: '/app/reports/new' }] })),
  reportsPage(list('/app/reports/shared', 'Shared links', 'Signed public links. Viewers do not need an account.', { endpoint: 'reports.shared', columns: [col('label', 'Link', 'strong'), col('project', 'Project', 'text', true), col('expires', 'Expires'), col('views', 'Views', 'number', true), col('status', 'Status', 'status')] })),
  reportsPage(list('/app/reports/templates', 'Templates', 'Starting points for new reports.', { endpoint: 'reports.templates', columns: [col('name', 'Template', 'strong'), col('sections', 'Includes'), col('format', 'Format', 'mono')] })),
  reportsPage(list('/app/reports/scheduled', 'Scheduled', 'Reports delivered automatically.', { endpoint: 'reports.scheduled', columns: [col('name', 'Report', 'strong'), col('project', 'Project', 'text', true), col('cadence', 'Cadence'), col('recipients', 'Recipients', 'number', true), col('status', 'Status', 'status')] })),
  form('/app/reports/new', 'New report', 'Export an audit as PDF, JSON or CSV.', { endpoint: 'reports.create', submitLabel: 'Generate report', successText: 'Report requested. It will appear under Reports when ready.', sections: [{ title: 'Report', fields: [f('name', 'Report name', 'text', { required: true, placeholder: 'December executive summary' }), f('projectId', 'Project ID', 'text', { required: true, hint: 'The project to report on.' }), f('template', 'Template', 'select', { options: ['Executive summary', 'Developer hand-off', 'Issue export'] }), f('format', 'Format', 'select', { options: ['PDF', 'JSON', 'CSV'] }), f('aiSummary', 'Include AI executive summary', 'switch', { defaultValue: false, description: 'Uses your configured AI provider.' })] }] }, { group: 'Reports' }),
  detail('/app/reports/:reportId', 'Report', 'Report details and download.', { endpoint: 'reports.get', fields: [{ key: 'name', label: 'Name', kind: 'strong' }, { key: 'project', label: 'Project' }, { key: 'format', label: 'Format', kind: 'mono' }, { key: 'created', label: 'Created' }, { key: 'author', label: 'Author' }, { key: 'status', label: 'Status', kind: 'status' }], mutations: [{ label: 'Create share link', endpoint: 'project.shareLinks.create' }] }, { group: 'Reports' }),

  // ---- Analytics (6)
  analyticsPage(app('/app/analytics', 'Overview', 'analytics', { description: 'Trends across all projects.', props: { endpoint: 'analytics.overview' } })),
  ...['performance', 'seo', 'accessibility', 'security'].map((c) => analyticsPage(app(`/app/analytics/${c}`, c === 'seo' ? 'SEO' : c[0].toUpperCase() + c.slice(1), 'analytics', { description: `How your ${c === 'seo' ? 'SEO' : c} findings change over time.`, props: { endpoint: 'analytics.category', params: { category: c } } }))),
  analyticsPage(app('/app/analytics/trends', 'Long-range trends', 'analytics', { description: 'Twelve-week view of health scores and regressions.', props: { endpoint: 'analytics.trends' } })),

  // ---- Alerts (5)
  alertsPage(list('/app/alerts', 'Alert history', 'Alerts sent from your workspace.', { endpoint: 'alerts.list', columns: [col('title', 'Alert', 'strong'), col('project', 'Project', 'text', true), col('channel', 'Channel', 'text', true), col('sent', 'Sent'), col('status', 'Status', 'status')] })),
  alertsPage(list('/app/alerts/rules', 'Rules', 'Conditions that send an alert.', { endpoint: 'alerts.rules', columns: [col('name', 'Rule', 'strong'), col('condition', 'Condition'), col('scope', 'Scope', 'text', true), col('channel', 'Channel', 'text', true), col('status', 'Status', 'status')] }, { actions: [{ label: 'New rule', to: '/app/alerts/rules/new' }] })),
  alertsPage(form('/app/alerts/channels', 'Channels', 'Where alerts are delivered.', { endpoint: 'alerts.channels.update', prefill: 'alerts.channels', submitLabel: 'Save channels', successText: 'Channels saved.', sections: [{ title: 'Email', fields: [f('emailRecipients', 'Recipients', 'textarea', { placeholder: 'name@company.com, other@company.com', hint: 'Comma-separated email addresses.' })] }, { title: 'Webhook', description: 'Signed with HMAC-SHA256. Manage endpoints under Settings → Webhooks.', fields: [f('webhookEnabled', 'Send alerts to webhooks', 'switch', { defaultValue: false })] }] })),
  alertsPage(form('/app/alerts/digest', 'Digest', 'Issues below your alert threshold are collected into a digest.', { endpoint: 'alerts.digest.update', prefill: 'alerts.digest', submitLabel: 'Save digest', successText: 'Digest settings saved.', sections: [{ title: 'Digest', fields: [f('frequency', 'Frequency', 'select', { options: ['Daily', 'Weekly', 'Off'] }), f('time', 'Send at', 'time', { defaultValue: '08:00' }), f('minSeverity', 'Include from severity', 'select', { options: severityOptions })] }] })),
  form('/app/alerts/rules/new', 'New alert rule', 'Get an email the moment an issue of the chosen severity appears.', { endpoint: 'alerts.rules.create', submitLabel: 'Create rule', successText: 'Alert rule created.', sections: [{ title: 'Rule', fields: [f('name', 'Rule name', 'text', { required: true, placeholder: 'Critical issues' }), f('minSeverity', 'Minimum severity', 'select', { options: severityOptions }), f('modules', 'Only for modules', 'select', { options: ['All modules', ...moduleNames] }), f('scope', 'Projects', 'select', { options: ['All projects', 'Choose later'] }), f('recipients', 'Email recipients', 'textarea', { placeholder: 'name@company.com' })] }] }, { group: 'Alerts' }),

  // ---- Team (4)
  list('/app/team', 'Team', 'People with access to this company.', { endpoint: 'team.members', columns: [col('name', 'Name', 'strong'), col('email', 'Email', 'text', true), col('role', 'Role'), col('status', 'Status', 'status'), col('lastActive', 'Last active', 'text', true)], rowTo: '/app/team/:id' }, { group: 'Team', tabs: 'team', actions: [{ label: 'Invite', to: '/app/team/invite' }] }),
  list('/app/team/roles', 'Roles', 'What each role can do.', { endpoint: 'team.roles', columns: [col('role', 'Role', 'strong'), col('description', 'Permissions'), col('members', 'Members', 'number')], }, { group: 'Team', tabs: 'team' }),
  form('/app/team/invite', 'Invite teammates', 'Invitations are sent by email.', { endpoint: 'team.invite', submitLabel: 'Send invitations', successText: 'Invitations sent.', sections: [{ title: 'Invite', fields: [f('emails', 'Email addresses', 'textarea', { required: true, placeholder: 'one@company.com, two@company.com' }), f('role', 'Role', 'select', { options: ['Admin', 'Member', 'Viewer'], defaultValue: 'Member' })] }] }, { group: 'Team', tabs: 'team' }),
  detail('/app/team/:memberId', 'Team member', 'Role and access for one person.', { endpoint: 'team.member', fields: [{ key: 'name', label: 'Name', kind: 'strong' }, { key: 'email', label: 'Email' }, { key: 'role', label: 'Role' }, { key: 'status', label: 'Status', kind: 'status' }, { key: 'projects', label: 'Projects' }, { key: 'lastActive', label: 'Last active' }], mutations: [{ label: 'Remove from company', endpoint: 'team.remove', danger: true, confirm: 'Remove this person from the company? They will lose access immediately.' }] }, { group: 'Team' }),

  // ---- Settings (15)
  settingsPage(app('/app/settings', 'Settings', 'settingsHub', { description: 'Manage your account, company and integrations.' })),
  settingsPage(form('/app/settings/profile', 'Profile', 'Your personal details.', { endpoint: 'settings.profile.update', prefill: 'settings.profile', submitLabel: 'Save profile', successText: 'Profile saved.', sections: [{ title: 'Profile', fields: [f('name', 'Full name', 'text', { required: true }), f('email', 'Email', 'email', { required: true }), f('timezone', 'Time zone', 'select', { options: ['UTC', 'Asia/Kolkata', 'Europe/London', 'America/New_York', 'America/Los_Angeles', 'Asia/Singapore', 'Australia/Sydney'] })] }] })),
  settingsPage(form('/app/settings/security', 'Security', 'Password and two-factor authentication.', { endpoint: 'settings.password.update', submitLabel: 'Change password', successText: 'Password changed.', note: 'Two-factor authentication methods will be listed here once the backend contract is available.', sections: [{ title: 'Change password', fields: [f('current', 'Current password', 'password', { required: true }), f('next', 'New password', 'password', { required: true, hint: 'At least 12 characters.' }), f('confirm', 'Confirm new password', 'password', { required: true })] }] })),
  settingsPage(list('/app/settings/sessions', 'Sessions', 'Devices signed in to your account.', { endpoint: 'settings.sessions', columns: [col('device', 'Device', 'strong'), col('location', 'Location', 'text', true), col('lastActive', 'Last active'), col('current', 'This device', 'status')] })),
  settingsPage(form('/app/settings/notifications', 'Notifications', 'Choose what we email you about.', { endpoint: 'settings.notifications.update', prefill: 'settings.notifications', submitLabel: 'Save preferences', successText: 'Preferences saved.', sections: [{ title: 'Email', fields: [f('emailCritical', 'Critical issue alerts', 'switch', { defaultValue: true, description: 'Sent the moment a critical issue is found.' }), f('emailDigest', 'Digest', 'switch', { defaultValue: true, description: 'Summary of lower-severity issues.' }), f('productUpdates', 'Product updates', 'switch', { defaultValue: false })] }] })),
  settingsPage(app('/app/settings/appearance', 'Appearance', 'appearance', { description: 'Theme and preview options for this browser.' })),
  settingsPage(form('/app/settings/company', 'Company', 'Company profile and billing contact.', { endpoint: 'settings.company.update', prefill: 'settings.company', submitLabel: 'Save company', successText: 'Company saved.', sections: [{ title: 'Company', fields: [f('name', 'Company name', 'text', { required: true }), f('website', 'Website', 'url'), f('country', 'Country', 'text', { hint: 'Used to choose your billing currency.' }), f('billingEmail', 'Billing email', 'email')] }] })),
  settingsPage(list('/app/settings/companies', 'Companies', 'Companies you belong to. Data is fully isolated between companies.', { endpoint: 'companies.list', columns: [col('name', 'Company', 'strong'), col('role', 'Your role')] })),
  settingsPage(list('/app/settings/api-keys', 'API keys', 'Scoped keys for the REST API. Use them to trigger audits from CI/CD.', { endpoint: 'apiKeys.list', columns: [col('name', 'Name', 'strong'), col('prefix', 'Key', 'mono'), col('scopes', 'Scopes', 'mono', true), col('created', 'Created', 'text', true), col('lastUsed', 'Last used')],
    create: { label: 'Create API key', endpoint: 'apiKeys.create', successText: 'API key created. Copy it now, because it will not be shown again.', fields: [f('name', 'Key name', 'text', { required: true, placeholder: 'ci-deploy' }), f('scope', 'Scope', 'select', { options: ['audits:write', 'read-only'] })] } })),
  settingsPage(list('/app/settings/webhooks', 'Webhooks', 'Signed notifications (HMAC-SHA256) sent when a regression is detected.', { endpoint: 'webhooks.list', columns: [col('url', 'Endpoint', 'url'), col('events', 'Events', 'mono', true), col('lastDelivery', 'Last delivery', 'text', true), col('status', 'Status', 'status')],
    create: { label: 'Add endpoint', endpoint: 'webhooks.create', successText: 'Webhook endpoint added.', fields: [f('url', 'Endpoint URL', 'url', { required: true, placeholder: 'https://hooks.example.com/lerixo' }), f('events', 'Events', 'select', { options: ['regression.detected'] })] } })),
  settingsPage(list('/app/settings/ai-providers', 'AI providers', 'Bring your own key for AI summaries and code patches. AI is optional.', { endpoint: 'aiProviders.list', columns: [col('provider', 'Provider', 'strong'), col('usedFor', 'Used for', 'text', true), col('status', 'Status', 'status')],
    create: { label: 'Add provider key', endpoint: 'aiProviders.update', successText: 'Provider key saved.', fields: [f('provider', 'Provider', 'select', { options: AI_PROVIDERS }), f('apiKey', 'API key', 'password', { required: true })] } })),
  settingsPage(list('/app/settings/integrations', 'Integrations', 'Services connected to your workspace.', { endpoint: 'integrations.list', columns: [col('name', 'Integration', 'strong'), col('detail', 'Detail'), col('status', 'Status', 'status')] })),
  settingsPage(form('/app/settings/sso', 'Single sign-on', 'Let your team sign in with your identity provider.', { endpoint: 'sso.update', prefill: 'sso.config', submitLabel: 'Save SSO settings', successText: 'SSO settings saved.', note: 'Supported protocols and identity providers will be listed here once the backend contract is available.', sections: [{ title: 'SSO', fields: [f('enabled', 'Require SSO for this company', 'switch', { defaultValue: false }), f('domain', 'Email domain', 'text', { placeholder: 'company.com' })] }] })),
  settingsPage(list('/app/settings/audit-log', 'Audit log', 'Security-related actions in your workspace.', { endpoint: 'auditLog.list', columns: [col('action', 'Action', 'mono'), col('target', 'Target', 'strong'), col('actor', 'By'), col('when', 'When', 'text', true)] })),
  settingsPage(list('/app/settings/data-export', 'Data export', 'Download everything in your company workspace.', { endpoint: 'dataExports.list', columns: [col('requested', 'Requested', 'strong'), col('by', 'By', 'text', true), col('format', 'Format', 'mono'), col('status', 'Status', 'status')],
    create: { label: 'Request export', endpoint: 'dataExports.create', successText: 'Export requested. We will email you when it is ready.', fields: [f('format', 'Format', 'select', { options: ['JSON', 'CSV'] })] } })),

  // ---- Billing (5)
  billingPage(detail('/app/billing', 'Billing', 'Your plan and renewal.', { endpoint: 'billing.subscription', fields: [{ key: 'plan', label: 'Plan', kind: 'strong' }, { key: 'price', label: 'Price', kind: 'mono' }, { key: 'renews', label: 'Renews' }, { key: 'provider', label: 'Payment provider' }, { key: 'status', label: 'Status', kind: 'status' }] }, { actions: [{ label: 'Change plan', to: '/app/billing/plans' }] })),
  billingPage(app('/app/billing/plans', 'Plans', 'plans', { description: 'Prices are set automatically for your country. Cancel anytime.' })),
  billingPage(app('/app/billing/usage', 'Usage', 'analytics', { description: 'How much of your quota you have used this billing period.', props: { endpoint: 'billing.usage' } })),
  billingPage(list('/app/billing/invoices', 'Invoices', 'Past invoices.', { endpoint: 'billing.invoices', columns: [col('id', 'Invoice', 'mono'), col('date', 'Date'), col('amount', 'Amount', 'mono'), col('status', 'Status', 'status')] })),
  billingPage(list('/app/billing/payment-methods', 'Payment methods', 'Cards and accounts on file. Payments are processed by Stripe or Razorpay.', { endpoint: 'billing.paymentMethods', columns: [col('brand', 'Method', 'strong'), col('last4', 'Ending', 'mono'), col('expires', 'Expires', 'mono'), col('default', 'Default', 'status')],
    create: { label: 'Add payment method', endpoint: 'billing.paymentMethods.add', successText: 'Continue in the secure checkout window.', note: 'Card details are entered on the payment provider’s page, never in this form.', fields: [f('provider', 'Provider', 'select', { options: ['Stripe', 'Razorpay'] })] } })),
];

export const PAGES: PageDef[] = [...marketing, ...auth, ...onboarding, ...docs, ...appPages, ...errors];

export const pagesInTabGroup = (group: string) => PAGES.filter((p) => p.tabs === group);
export const DOC_GROUP_ORDER = ['Overview', ...DOC_GROUPS.map((g) => g[1]), 'Module reference', 'Tool reference'];
