// Illustrative data for "Sample data preview" mode ONLY. Loaded lazily, never used when an
// integration point is connected, and every screen showing it carries a "Sample data" label.
// Shapes here are the UI's view models; when the real contract arrives, map responses to them
// in src/lib/api (no page needs to change).
import type { Params } from '../lib/api/client';
import { MODULES, TOOLS } from '../content/catalog';

const projects = [
  { id: 'proj-ullaa', name: 'Ullaa Main Marketing', company: 'Ullaa Digital', url: 'https://ullaa.com', score: 88, lastRun: '14 mins ago', pages: 42, stack: 'Next.js · GA4 · GTM', critical: 1, major: 3, warning: 7, status: 'Active' },
  { id: 'proj-1xl', name: '1XL E-Commerce Store', company: '1XL Storefront', url: 'https://shop.1xl.com', score: 74, lastRun: '2 hours ago', pages: 128, stack: 'Shopify · Meta Pixel · Clarity', critical: 3, major: 6, warning: 14, status: 'Active' },
  { id: 'proj-saas', name: 'SaaS Demo Portal', company: 'Ullaa Digital', url: 'https://app.saasdemo.io', score: 94, lastRun: '1 day ago', pages: 19, stack: 'React · PostHog · Stripe', critical: 0, major: 1, warning: 4, status: 'Active' },
];

const issues = [
  { id: 'iss-101', severity: 'critical', module: 'dns', title: 'DMARC policy missing or set to p=none on apex domain', page: 'https://ullaa.com', project: 'Ullaa Main Marketing', status: 'Open', assignee: 'Unassigned', detected: 'Today, 15:42', otherPages: 0,
    evidence: '_dmarc.ullaa.com TXT record returned NXDOMAIN.\nWithout DMARC enforcement, outbound email risks spoofing and spam-folder placement.',
    fix: '# Add this TXT record at your DNS provider:\nHost: _dmarc\nType: TXT\nValue: v=DMARC1; p=quarantine; rua=mailto:dmarc@ullaa.com; pct=100; adkim=s; aspf=s',
    history: ['Detected first on Dec 09, 2026', 'Confirmed across 3 authoritative name servers'] },
  { id: 'iss-102', severity: 'major', module: 'nextjs', title: 'Hero banner bypasses next/image optimisation (1.84 MB raw PNG)', page: 'https://ullaa.com/features', project: 'Ullaa Main Marketing', status: 'Open', assignee: 'Priya S.', detected: 'Today, 15:42', otherPages: 4,
    evidence: '<img src="/assets/hero-dashboard-raw.png" alt="Dashboard preview" class="w-full rounded-xl" />\nPayload: 1,842 KB (uncompressed PNG, no srcset or WebP/AVIF negotiation).',
    fix: "import Image from 'next/image';\n\n<Image src=\"/assets/hero-dashboard-raw.png\" alt=\"Dashboard preview\" width={1200} height={720} priority />",
    history: ['Introduced in deploy #418 (Dec 08)', 'Same rule triggered on /features, /pricing, /enterprise, /about'] },
  { id: 'iss-103', severity: 'major', module: 'security', title: 'Content-Security-Policy header missing frame-ancestors directive', page: 'https://ullaa.com/login', project: 'Ullaa Main Marketing', status: 'In Progress', assignee: 'Alex M.', detected: 'Yesterday, 18:10', otherPages: 11,
    evidence: 'HTTP/2 200 OK\nstrict-transport-security: max-age=63072000; includeSubDomains\nx-content-type-options: nosniff\ncontent-security-policy: <missing>',
    fix: "// next.config.js headers()\n{ key: 'Content-Security-Policy', value: \"default-src 'self'; frame-ancestors 'none'; upgrade-insecure-requests;\" }",
    history: ['Persisted across last 3 audits', 'Assigned to Alex M.'] },
  { id: 'iss-104', severity: 'warning', module: 'accessibility', title: 'Newsletter input missing associated <label> or aria-label', page: 'https://ullaa.com/blog', project: 'Ullaa Main Marketing', status: 'Open', assignee: 'Unassigned', detected: '2 days ago', otherPages: 18,
    evidence: '<input type="email" placeholder="Enter your work email" class="px-4 py-2" />',
    fix: '<label htmlFor="footer-email" className="sr-only">Work email address</label>\n<input id="footer-email" type="email" placeholder="Enter your work email" />',
    history: ['Detected across all 18 blog post templates'] },
  { id: 'iss-105', severity: 'notice', module: 'customSearch', title: 'Legal modal still references © 2024', page: 'https://ullaa.com/privacy', project: 'Ullaa Main Marketing', status: 'Resolved', assignee: 'Sam L.', detected: '3 days ago', otherPages: 1,
    evidence: 'Regex /©\\s*20(2[0-5])/ matched "© 2024 Ullaa Inc." at line 214.',
    fix: '<span>© {new Date().getFullYear()} Ullaa Inc. All rights reserved.</span>',
    history: ['Marked Resolved on Dec 08, 2026'] },
  { id: 'iss-106', severity: 'warning', module: 'performance', title: 'Render-blocking stylesheet delays first paint', page: 'https://shop.1xl.com/', project: '1XL E-Commerce Store', status: 'Open', assignee: 'Unassigned', detected: 'Today, 11:02', otherPages: 6,
    evidence: '<link rel="stylesheet" href="/theme.css"> (212 KB, not split)', fix: '<link rel="preload" href="/critical.css" as="style">', history: ['Detected first on Dec 10, 2026'] },
  { id: 'iss-107', severity: 'suggestion', module: 'grammar', title: 'Weak call to action: "Click here"', page: 'https://shop.1xl.com/sale', project: '1XL E-Commerce Store', status: 'Ignored', assignee: 'Unassigned', detected: '4 days ago', otherPages: 2,
    evidence: '<a href="/sale">Click here</a>', fix: '<a href="/sale">Shop the winter sale</a>', history: ['Ignored by Sam L.'] },
];

const pages = [
  { id: 'pg-1', url: 'https://ullaa.com/', status: 200, ttfb: '68 ms', lcp: '1.1 s', size: '412 KB', issues: 2 },
  { id: 'pg-2', url: 'https://ullaa.com/features', status: 200, ttfb: '74 ms', lcp: '2.9 s', size: '2.1 MB', issues: 4 },
  { id: 'pg-3', url: 'https://ullaa.com/pricing', status: 200, ttfb: '62 ms', lcp: '1.3 s', size: '490 KB', issues: 1 },
  { id: 'pg-4', url: 'https://ullaa.com/login', status: 200, ttfb: '81 ms', lcp: '0.9 s', size: '310 KB', issues: 2 },
  { id: 'pg-5', url: 'https://ullaa.com/blog/core-web-vitals', status: 200, ttfb: '95 ms', lcp: '1.6 s', size: '640 KB', issues: 3 },
  { id: 'pg-6', url: 'https://ullaa.com/old-promo', status: 301, ttfb: '41 ms', lcp: '—', size: '0 KB', issues: 0 },
];

const audits = [
  { id: 'aud-418', project: 'Ullaa Main Marketing', status: 'Completed', score: 88, pages: 42, issues: 28, started: 'Today, 15:40', duration: '1m 52s', trigger: 'Schedule' },
  { id: 'aud-417', project: '1XL E-Commerce Store', status: 'Completed', score: 74, pages: 128, issues: 60, started: 'Today, 11:00', duration: '4m 08s', trigger: 'API' },
  { id: 'aud-416', project: 'SaaS Demo Portal', status: 'Completed', score: 94, pages: 19, issues: 19, started: 'Yesterday, 09:12', duration: '0m 48s', trigger: 'Manual' },
  { id: 'aud-415', project: 'Ullaa Main Marketing', status: 'Failed', score: null, pages: 3, issues: 0, started: 'Dec 08, 22:00', duration: '0m 31s', trigger: 'Schedule' },
];

const monitors = [
  { id: 'mon-1', domain: 'ullaa.com', type: 'Uptime + SSL + DNS', status: 'Up', uptime: '99.98%', response: '182 ms', lastCheck: '1 min ago', interval: 'Every 5 min' },
  { id: 'mon-2', domain: 'shop.1xl.com', type: 'Uptime + SSL', status: 'Degraded', uptime: '99.41%', response: '1,204 ms', lastCheck: '1 min ago', interval: 'Every 5 min' },
  { id: 'mon-3', domain: 'app.saasdemo.io', type: 'Uptime', status: 'Up', uptime: '100%', response: '96 ms', lastCheck: '2 min ago', interval: 'Every 10 min' },
];

const members = [
  { id: 'mem-1', name: 'Alex Morgan', email: 'alex@example.com', role: 'Owner', status: 'Active', lastActive: 'Now', projects: 'All' },
  { id: 'mem-2', name: 'Priya S.', email: 'priya@example.com', role: 'Admin', status: 'Active', lastActive: '2 hours ago', projects: 'All' },
  { id: 'mem-3', name: 'Sam Lee', email: 'sam@example.com', role: 'Member', status: 'Active', lastActive: 'Yesterday', projects: '2' },
  { id: 'mem-4', name: 'jordan@example.com', email: 'jordan@example.com', role: 'Viewer', status: 'Invited', lastActive: '—', projects: '1' },
];

const series = (base: number, n = 12, spread = 6) =>
  Array.from({ length: n }, (_, i) => ({ label: `W${i + 1}`, value: Math.max(0, Math.min(100, Math.round(base + Math.sin(i * 1.3) * spread + i * 0.6))) }));

const byId = <T extends { id: string }>(list: T[], id: unknown) => list.find((x) => x.id === id) ?? list[0];

const table: Record<string, (p: Params) => unknown> = {
  'session.current': () => ({ name: 'Alex Morgan', email: 'alex@example.com', company: 'Ullaa Digital', role: 'Owner', plan: 'Pro' }),
  'companies.list': () => [{ id: 'co-1', name: 'Ullaa Digital', role: 'Owner' }, { id: 'co-2', name: '1XL Storefront', role: 'Admin' }],
  'workspace.summary': () => ({
    kpis: [
      { label: 'Active projects', value: '3 / 20', hint: 'Pro workspace' },
      { label: 'Audits this month', value: '142', hint: '858 remaining' },
      { label: 'Open critical issues', value: '4', hint: 'Across 2 domains', tone: 'bad' },
      { label: 'Avg health score', value: '85', hint: '+4 pts vs last week', tone: 'good' },
    ],
    trend: series(82),
    severity: { critical: 4, major: 10, warning: 25, notice: 29, suggestion: 19 },
  }),
  'onboarding.checklist': () => [
    { id: 'c1', title: 'Create your company', done: true },
    { id: 'c2', title: 'Add your first project', done: true },
    { id: 'c3', title: 'Run an audit', done: true },
    { id: 'c4', title: 'Invite a teammate', done: false, to: '/app/team/invite' },
    { id: 'c5', title: 'Set up alert rules', done: false, to: '/app/alerts/rules/new' },
    { id: 'c6', title: 'Create an API key', done: false, to: '/app/settings/api-keys' },
  ],
  'activity.list': () => [
    { id: 'a1', when: '14 min ago', who: 'Scheduler', what: 'Audit #418 completed on Ullaa Main Marketing', kind: 'audit' },
    { id: 'a2', when: '1 hour ago', who: 'Priya S.', what: 'Moved "CSP frame-ancestors" to In Progress', kind: 'issue' },
    { id: 'a3', when: '2 hours ago', who: 'API key ci-deploy', what: 'Started audit #417 on 1XL E-Commerce Store', kind: 'audit' },
    { id: 'a4', when: 'Yesterday', who: 'Alex Morgan', what: 'Invited jordan@example.com as Viewer', kind: 'team' },
    { id: 'a5', when: 'Yesterday', who: 'Monitor', what: 'shop.1xl.com response time degraded (> 1 s)', kind: 'monitor' },
  ],
  'notifications.list': () => [
    { id: 'n1', title: 'New critical issue on ullaa.com', body: 'DMARC policy missing on apex domain', when: '14 min ago', unread: true },
    { id: 'n2', title: 'shop.1xl.com is degraded', body: 'Average response 1,204 ms over 15 min', when: '1 hour ago', unread: true },
    { id: 'n3', title: 'Weekly digest ready', body: '12 new issues, 9 resolved across 3 projects', when: 'Monday', unread: false },
  ],
  'search.query': (p) => {
    const term = String(p.q ?? '').toLowerCase();
    const all = [
      ...projects.map((x) => ({ id: x.id, type: 'Project', title: x.name, subtitle: x.url, to: `/app/projects/${x.id}` })),
      ...issues.map((x) => ({ id: x.id, type: 'Issue', title: x.title, subtitle: x.page, to: `/app/issues/${x.id}` })),
      ...pages.map((x) => ({ id: x.id, type: 'Page', title: x.url, subtitle: `HTTP ${x.status}`, to: `/app/pages/${x.id}` })),
    ];
    return term ? all.filter((r) => `${r.title} ${r.subtitle}`.toLowerCase().includes(term)) : all;
  },
  'projects.list': () => projects,
  'projects.archived': () => [{ id: 'proj-old', name: 'Spring Campaign Microsite', company: 'Ullaa Digital', url: 'https://spring.ullaa.com', score: 79, lastRun: 'Apr 02, 2026', pages: 8, stack: 'Webflow', critical: 0, major: 2, warning: 3, status: 'Archived' }],
  'projects.get': (p) => byId(projects, p.projectId),
  'project.audits': () => audits.filter((a) => a.project === projects[0].name),
  'project.issues': () => issues.filter((i) => i.project === projects[0].name),
  'project.pages': () => pages,
  'project.modules': () => MODULES.map((m) => ({ id: m.slug, name: m.name, category: m.category, enabled: m.defaultEnabled, findings: m.defaultEnabled ? (m.slug.length * 3) % 9 : 0 })),
  'modules.config': () => MODULES.map((m) => ({ id: m.slug, name: m.name, category: m.category, enabled: m.defaultEnabled, findings: 0 })),
  'project.monitors': () => monitors.slice(0, 1),
  'project.schedules': () => [{ id: 'sch-1', name: 'Nightly full audit', cadence: 'Daily at 22:00', modules: 'All enabled', next: 'Today, 22:00', status: 'Active' }, { id: 'sch-2', name: 'Weekly SEO sweep', cadence: 'Mondays at 06:00', modules: 'SEO, Content', next: 'Mon, 06:00', status: 'Paused' }],
  'audits.scheduled': () => [{ id: 'sch-1', name: 'Nightly full audit', project: 'Ullaa Main Marketing', cadence: 'Daily at 22:00', next: 'Today, 22:00', status: 'Active' }, { id: 'sch-3', name: 'Post-deploy check', project: '1XL E-Commerce Store', cadence: 'On API trigger', next: '—', status: 'Active' }],
  'project.reports': () => [{ id: 'rep-1', name: 'December executive summary', format: 'PDF', created: 'Dec 09, 2026', author: 'Alex Morgan', status: 'Ready' }],
  'project.history': () => [{ id: 'h1', when: 'Dec 09, 2026', event: 'Score 84 → 88', detail: '6 issues resolved, 2 new' }, { id: 'h2', when: 'Dec 02, 2026', event: 'Score 81 → 84', detail: 'Accessibility fixes deployed' }, { id: 'h3', when: 'Nov 25, 2026', event: 'Live browser enabled', detail: 'By Alex Morgan' }],
  'project.trends': () => ({ score: series(84), issues: series(40, 12, 10) }),
  'project.shareLinks': () => [{ id: 'sh-1', label: 'Client review', created: 'Dec 08, 2026', expires: 'Dec 15, 2026', views: 4, status: 'Active' }],
  'reports.shared': () => [{ id: 'sh-1', label: 'Client review', project: 'Ullaa Main Marketing', created: 'Dec 08, 2026', expires: 'Dec 15, 2026', views: 4, status: 'Active' }],
  'project.integrations': () => [{ id: 'int-1', name: 'PageSpeed Insights', status: 'Connected', detail: 'Using workspace key' }, { id: 'int-2', name: 'GTmetrix', status: 'Not connected', detail: 'Add an API key to enable' }],
  'integrations.list': () => [{ id: 'int-1', name: 'PageSpeed Insights', status: 'Connected', detail: 'Lighthouse data from Google' }, { id: 'int-2', name: 'GTmetrix', status: 'Not connected', detail: 'Requires a GTmetrix API key' }, { id: 'int-3', name: 'Stripe', status: 'Connected', detail: 'Billing' }],
  'project.alerts': () => [{ id: 'r1', name: 'Critical issues', condition: 'Severity ≥ Critical', channel: 'Email', status: 'Active' }],
  'project.settings': (p) => ({ name: projects[0].name, url: projects[0].url, section: p.section, maxPages: 50, userAgent: 'WebsiteTesterBot', primaryColor: '#10B981', secondaryColor: '#5B7FFF', font: 'Inter' }),
  'audits.list': () => audits,
  'audits.get': (p) => ({ ...byId(audits, p.auditId), modules: 18, critical: 1, major: 3, warning: 7, notice: 12, suggestion: 5 }),
  'audits.compare': () => ({ a: audits[0], b: audits[3], rows: [['Health score', '88', '84'], ['Critical', '1', '2'], ['Major', '3', '5'], ['Pages crawled', '42', '40']] }),
  'audit.issues': () => issues.slice(0, 5),
  'audit.pages': () => pages,
  'audit.modules': () => MODULES.map((m) => ({ id: m.slug, name: m.name, category: m.category, enabled: m.defaultEnabled, findings: m.defaultEnabled ? (m.slug.length * 3) % 9 : 0 })),
  'audit.summary': () => ({ provider: 'Anthropic', generated: 'Today, 15:44', text: 'Overall health is good (88). The most urgent item is the missing DMARC record on the apex domain, which exposes outbound email to spoofing. Three major issues concern an unoptimised hero image on Next.js pages and a missing frame-ancestors directive. Accessibility warnings are concentrated in the blog newsletter form template; one template fix resolves 18 pages.' }),
  'audit.log': () => ['15:40:02 queued by scheduler', '15:40:05 crawl started (max 50 pages)', '15:41:10 crawl finished: 42 pages', '15:41:11 running 18 modules', '15:41:52 PageSpeed Insights results received', '15:41:54 audit completed — 28 issues'].map((line, i) => ({ id: String(i), line })),
  'issues.list': (p) => issues.filter((i) => (!p.status || i.status === p.status) && (!p.severity || i.severity === p.severity) && (!p.assignee || i.assignee !== 'Unassigned')),
  'issues.get': (p) => byId(issues, p.issueId),
  'pages.list': () => pages,
  'pages.get': (p) => ({ ...byId(pages, p.pageId), title: 'Ullaa — Digital products', issuesList: issues.slice(0, 2) }),
  'modules.results': (p) => issues.filter((i) => i.module === p.module),
  'monitors.list': () => monitors,
  'monitors.get': (p) => ({ ...byId(monitors, p.monitorId), history: series(97, 24, 2) }),
  'monitors.incidents': () => [{ id: 'inc-1', domain: 'shop.1xl.com', kind: 'Slow response', started: 'Today, 14:05', duration: 'Ongoing', status: 'Open' }, { id: 'inc-2', domain: 'ullaa.com', kind: 'Downtime', started: 'Dec 04, 03:12', duration: '4 min', status: 'Resolved' }],
  'monitors.uptime': () => monitors.map((m) => ({ id: m.id, domain: m.domain, d7: m.uptime, d30: m.uptime, d90: m.uptime })),
  'monitors.sslExpiry': () => [{ id: 's1', domain: 'ullaa.com', issuer: "Let's Encrypt", expires: 'Feb 22, 2027', days: 74, status: 'Valid' }, { id: 's2', domain: 'shop.1xl.com', issuer: 'Shopify', expires: 'Nov 08, 2027', days: 333, status: 'Valid' }],
  'monitors.dnsChanges': () => [{ id: 'd1', domain: 'ullaa.com', record: 'MX', change: 'Added aspmx.l.google.com', when: 'Dec 01, 2026' }],
  'tools.history': (p) => [{ id: 't1', url: 'https://ullaa.com', tool: TOOLS.find((t) => t.slug === p.tool)?.name ?? 'Tool', ran: 'Today, 10:02', result: 'Completed', by: 'Alex Morgan' }],
  'reports.list': () => [{ id: 'rep-1', name: 'December executive summary', project: 'Ullaa Main Marketing', format: 'PDF', created: 'Dec 09, 2026', status: 'Ready' }, { id: 'rep-2', name: 'Issue export', project: '1XL E-Commerce Store', format: 'CSV', created: 'Dec 07, 2026', status: 'Ready' }],
  'reports.get': (p) => ({ id: p.reportId ?? 'rep-1', name: 'December executive summary', project: 'Ullaa Main Marketing', format: 'PDF', created: 'Dec 09, 2026', status: 'Ready', author: 'Alex Morgan', pages: 12 }),
  'reports.templates': () => [{ id: 'tpl-1', name: 'Executive summary', sections: 'Score, top risks, AI summary', format: 'PDF' }, { id: 'tpl-2', name: 'Developer hand-off', sections: 'Issues with evidence and fixes', format: 'JSON' }, { id: 'tpl-3', name: 'Issue export', sections: 'All issues', format: 'CSV' }],
  'reports.scheduled': () => [{ id: 'rs-1', name: 'Monthly client report', project: 'Ullaa Main Marketing', cadence: '1st of month', recipients: '2', status: 'Active' }],
  'analytics.overview': () => ({ kpis: [{ label: 'Avg health score', value: '85' }, { label: 'Issues resolved (30d)', value: '61' }, { label: 'New issues (30d)', value: '48' }, { label: 'Mean time to resolve', value: '3.2 days' }], trend: series(82), byModule: MODULES.slice(0, 8).map((m, i) => ({ label: m.name, value: 4 + ((i * 7) % 13) })) }),
  'analytics.category': (p) => ({ kpis: [{ label: `${String(p.category)} score`, value: '81' }, { label: 'Open issues', value: '17' }, { label: 'Resolved (30d)', value: '22' }, { label: 'Pages affected', value: '31' }], trend: series(78), byModule: projects.map((x) => ({ label: x.name, value: x.score })) }),
  'analytics.trends': () => ({ kpis: [{ label: '12-week change', value: '+7 pts' }, { label: 'Best project', value: 'SaaS Demo Portal' }, { label: 'Most improved', value: '1XL Store' }, { label: 'Regressions', value: '3' }], trend: series(80), byModule: projects.map((x) => ({ label: x.name, value: x.score })) }),
  'alerts.list': () => [{ id: 'al-1', title: 'Critical: DMARC missing', project: 'Ullaa Main Marketing', channel: 'Email', sent: '14 min ago', status: 'Delivered' }, { id: 'al-2', title: 'Monitor degraded: shop.1xl.com', project: '1XL E-Commerce Store', channel: 'Email', sent: '1 hour ago', status: 'Delivered' }],
  'alerts.rules': () => [{ id: 'r1', name: 'Critical issues', condition: 'Severity ≥ Critical', scope: 'All projects', channel: 'Email', status: 'Active' }, { id: 'r2', name: 'Downtime', condition: 'Monitor down > 2 min', scope: 'All monitors', channel: 'Email', status: 'Active' }],
  'alerts.channels': () => ({ emailRecipients: 'alex@example.com, priya@example.com', webhookEnabled: false }),
  'alerts.digest': () => ({ frequency: 'Daily', time: '08:00', minSeverity: 'warning' }),
  'team.members': () => members,
  'team.member': (p) => byId(members, p.memberId),
  'team.roles': () => [{ id: 'owner', role: 'Owner', description: 'Full access including billing and deletion', members: 1 }, { id: 'admin', role: 'Admin', description: 'Manage projects, team and settings', members: 1 }, { id: 'member', role: 'Member', description: 'Run audits and triage issues', members: 1 }, { id: 'viewer', role: 'Viewer', description: 'Read-only access to reports', members: 1 }],
  'settings.profile': () => ({ name: 'Alex Morgan', email: 'alex@example.com', timezone: 'Asia/Kolkata' }),
  'settings.security': () => ({ twoFactor: false, passwordUpdated: '3 months ago' }),
  'settings.sessions': () => [{ id: 'se-1', device: 'Chrome on Windows', location: 'Pune, IN', lastActive: 'Now', current: 'Yes' }, { id: 'se-2', device: 'Safari on iPhone', location: 'Pune, IN', lastActive: '2 days ago', current: 'No' }],
  'settings.notifications': () => ({ emailCritical: true, emailDigest: true, productUpdates: false }),
  'settings.company': () => ({ name: 'Ullaa Digital', website: 'https://ullaa.com', country: 'India', billingEmail: 'billing@example.com' }),
  'apiKeys.list': () => [{ id: 'key-1', name: 'ci-deploy', prefix: 'wt_live_98a4…', scopes: 'audits:write', created: 'Nov 02, 2026', lastUsed: '2 hours ago' }],
  'webhooks.list': () => [{ id: 'wh-1', url: 'https://hooks.example.com/website-tester', events: 'regression.detected', status: 'Active', lastDelivery: '2 hours ago' }],
  'aiProviders.list': () => [{ id: 'ai-1', provider: 'Anthropic', status: 'Key saved', usedFor: 'Executive summaries' }],
  'sso.config': () => ({ enabled: false, domain: 'ullaa.com' }),
  'auditLog.list': () => [{ id: 'l1', when: 'Today, 15:01', actor: 'Alex Morgan', action: 'apiKey.create', target: 'ci-deploy' }, { id: 'l2', when: 'Yesterday, 10:20', actor: 'Priya S.', action: 'project.update', target: 'Ullaa Main Marketing' }],
  'dataExports.list': () => [{ id: 'ex-1', requested: 'Nov 30, 2026', by: 'Alex Morgan', format: 'JSON', status: 'Ready' }],
  'billing.subscription': () => ({ plan: 'Pro', price: '$19 / month', renews: 'Jan 01, 2027', provider: 'Stripe', status: 'Active' }),
  'billing.invoices': () => [{ id: 'inv-1203', date: 'Dec 01, 2026', amount: '$19.00', status: 'Paid' }, { id: 'inv-1102', date: 'Nov 01, 2026', amount: '$19.00', status: 'Paid' }],
  'billing.usage': () => ({ kpis: [{ label: 'Audits', value: '142 / 1,000' }, { label: 'Projects', value: '3 / 20' }, { label: 'Team seats', value: '4' }, { label: 'Quota resets', value: 'Jan 01' }], trend: series(30, 12, 12), byModule: projects.map((x) => ({ label: x.name, value: x.pages })) }),
  'billing.paymentMethods': () => [{ id: 'pm-1', brand: 'Visa', last4: '4242', expires: '08 / 28', default: 'Yes' }],
};

export function getSample(key: string, params: Params = {}): unknown {
  const fn = table[key];
  return fn ? fn(params ?? {}) : undefined;
}
