// Integration-point registry: every piece of backend data or behaviour the UI needs.
//
// `path` is set ONLY where the contract is known from this frontend's own code
// (the documented `POST /api/v1/audits` example). Every other entry has no path yet:
// the UI renders an "integration pending" state for it and never fakes a result.
// To connect one, add its method + path here; no page needs to change.
//
// Paths may contain `:param` segments, filled from the params passed to the request.

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type Endpoint = {
  key: string;
  kind: 'query' | 'mutation';
  method: HttpMethod;
  path?: string;
  description: string;
};

const q = (key: string, description: string, path?: string): Endpoint => ({ key, kind: 'query', method: 'GET', path, description });
const m = (key: string, description: string, method: HttpMethod = 'POST', path?: string): Endpoint => ({ key, kind: 'mutation', method, path, description });

const ENDPOINT_LIST: Endpoint[] = [
  // ---- Known contract (from the existing frontend API example) ----
  m('audits.create', 'Start an audit for a project with a list of module slugs. Body: { projectId, modules[] }', 'POST', '/api/v1/audits'),

  // ---- Session & auth ----
  q('session.current', 'Signed-in user, active company and role'),
  m('auth.login', 'Email + password sign-in'),
  m('auth.oauthStart', 'Begin Google / GitHub OAuth (returns redirect URL)'),
  m('auth.signup', 'Create a user and company'),
  m('auth.forgotPassword', 'Send a password-reset email'),
  m('auth.resetPassword', 'Set a new password from a reset token'),
  m('auth.verifyEmail', 'Confirm an email verification token'),
  m('auth.resendVerification', 'Resend the verification email'),
  m('auth.magicLink', 'Send a one-time sign-in link'),
  m('auth.sso', 'Resolve SSO for a work email domain (returns redirect URL)'),
  m('auth.twoFactor', 'Verify a two-factor code'),
  m('auth.acceptInvite', 'Accept a team invitation token'),
  m('auth.logout', 'End the current session'),

  // ---- Onboarding ----
  m('onboarding.company', 'Save company profile during onboarding'),
  m('onboarding.detect', 'Detect stack, pixels and brand colours for a website URL'),
  m('onboarding.modules', 'Save the default module selection'),
  m('onboarding.team', 'Invite teammates during onboarding'),
  m('onboarding.alerts', 'Save alert preferences during onboarding'),
  m('onboarding.complete', 'Mark onboarding complete'),

  // ---- Public site ----
  m('contact.submit', 'Contact form submission'),
  m('demo.request', 'Demo request form submission'),
  m('partners.apply', 'Partner programme application'),
  q('content.feed', 'CMS feed for a public listing page (customers, careers, press, changelog, roadmap, blog, status)'),
  q('content.blogPost', 'Single blog post by slug'),
  q('status.summary', 'Public system status'),
  m('tools.run', 'Run a standalone tool against a URL (param: tool)'),

  // ---- Workspace ----
  q('workspace.summary', 'Dashboard KPIs for the active company'),
  q('activity.list', 'Recent workspace activity'),
  q('notifications.list', 'In-app notifications'),
  m('notifications.markRead', 'Mark notifications as read'),
  q('search.query', 'Search projects, issues and pages'),
  q('companies.list', 'Companies the user belongs to'),
  m('companies.switch', 'Switch the active company'),
  q('onboarding.checklist', 'Getting-started checklist progress'),

  // ---- Projects ----
  q('projects.list', 'Projects in the active company'),
  q('projects.archived', 'Archived projects'),
  q('projects.get', 'One project (param: projectId)'),
  m('projects.create', 'Create a project'),
  m('projects.update', 'Update project settings (param: projectId)', 'PATCH'),
  m('projects.archive', 'Archive a project'),
  m('projects.delete', 'Delete a project', 'DELETE'),
  q('project.audits', 'Audits of a project'),
  q('project.issues', 'Open issues of a project'),
  q('project.pages', 'Crawled pages of a project'),
  q('project.modules', 'Module configuration of a project'),
  m('project.modules.update', 'Enable / disable modules for a project', 'PUT'),
  q('project.monitors', 'Monitors of a project'),
  q('project.schedules', 'Audit schedules of a project'),
  q('project.reports', 'Reports of a project'),
  q('project.history', 'Change history of a project'),
  q('project.trends', 'Health-score trend of a project'),
  q('project.shareLinks', 'Public share links of a project'),
  m('project.shareLinks.create', 'Create a signed public share link'),
  q('project.integrations', 'Integrations enabled for a project'),
  q('project.alerts', 'Alert rules scoped to a project'),
  q('project.settings', 'Project settings (param: section)'),

  // ---- Audits ----
  q('audits.list', 'Audits across projects'),
  q('audits.scheduled', 'Scheduled audits'),
  m('audits.schedule', 'Create an audit schedule'),
  q('audits.get', 'One audit (param: auditId)'),
  q('audits.compare', 'Compare two audits'),
  q('audit.issues', 'Issues found by an audit'),
  q('audit.pages', 'Pages crawled by an audit'),
  q('audit.modules', 'Per-module results of an audit'),
  q('audit.summary', 'AI executive summary of an audit'),
  m('audit.summary.generate', 'Generate the AI executive summary'),
  q('audit.log', 'Execution log of an audit'),
  m('audits.export', 'Export an audit as PDF / JSON / CSV'),

  // ---- Issues & pages ----
  q('issues.list', 'Issues (filters: status, severity, module, assignee)'),
  q('issues.get', 'One issue with evidence and fix (param: issueId)'),
  m('issues.updateStatus', 'Change an issue status', 'PATCH'),
  m('issues.assign', 'Assign an issue', 'PATCH'),
  m('issues.aiFix', 'Generate an AI code patch for an issue'),
  q('pages.list', 'Crawled pages'),
  q('pages.get', 'One crawled page (param: pageId)'),

  // ---- Modules ----
  q('modules.config', 'Company-wide module defaults'),
  m('modules.config.update', 'Update company-wide module defaults', 'PUT'),
  q('modules.results', 'Latest findings for one module (param: module)'),

  // ---- Monitors ----
  q('monitors.list', 'Domain monitors'),
  q('monitors.get', 'One monitor (param: monitorId)'),
  m('monitors.create', 'Create a monitor'),
  q('monitors.incidents', 'Monitor incidents'),
  q('monitors.uptime', 'Uptime history'),
  q('monitors.sslExpiry', 'Certificate expiry across monitored domains'),
  q('monitors.dnsChanges', 'Detected DNS changes'),

  // ---- Tools ----
  q('tools.history', 'Recent standalone tool runs (param: tool)'),

  // ---- Reports ----
  q('reports.list', 'Reports'),
  q('reports.get', 'One report (param: reportId)'),
  m('reports.create', 'Create a report'),
  q('reports.shared', 'Shared report links'),
  q('reports.public', 'Public report behind a signed share link (param: token)'),
  m('reports.revokeShare', 'Revoke a share link', 'DELETE'),
  q('reports.templates', 'Report templates'),
  q('reports.scheduled', 'Scheduled report deliveries'),

  // ---- Analytics ----
  q('analytics.overview', 'Cross-project analytics overview'),
  q('analytics.category', 'Analytics for one category (param: category)'),
  q('analytics.trends', 'Long-range trends'),

  // ---- Alerts ----
  q('alerts.list', 'Alert history'),
  q('alerts.rules', 'Alert rules'),
  m('alerts.rules.create', 'Create an alert rule'),
  q('alerts.channels', 'Alert delivery channels'),
  m('alerts.channels.update', 'Update alert channels', 'PUT'),
  q('alerts.digest', 'Digest settings'),
  m('alerts.digest.update', 'Update digest settings', 'PUT'),

  // ---- Team ----
  q('team.members', 'Team members'),
  q('team.member', 'One team member (param: memberId)'),
  m('team.invite', 'Invite a teammate'),
  m('team.updateRole', 'Change a member role', 'PATCH'),
  m('team.remove', 'Remove a member', 'DELETE'),
  q('team.roles', 'Roles and permissions'),

  // ---- Settings ----
  q('settings.profile', 'User profile'),
  m('settings.profile.update', 'Update user profile', 'PATCH'),
  q('settings.security', 'Password and 2FA status'),
  m('settings.password.update', 'Change password'),
  m('settings.twoFactor.update', 'Enable / disable two-factor'),
  q('settings.sessions', 'Active sessions'),
  m('settings.sessions.revoke', 'Sign out a session', 'DELETE'),
  q('settings.notifications', 'Notification preferences'),
  m('settings.notifications.update', 'Update notification preferences', 'PUT'),
  q('settings.company', 'Company profile'),
  m('settings.company.update', 'Update company profile', 'PATCH'),
  q('apiKeys.list', 'Company API keys'),
  m('apiKeys.create', 'Create a scoped API key'),
  m('apiKeys.revoke', 'Revoke an API key', 'DELETE'),
  q('webhooks.list', 'Webhook endpoints'),
  m('webhooks.create', 'Create a webhook endpoint (HMAC-SHA256 signed)'),
  q('aiProviders.list', 'Configured AI providers'),
  m('aiProviders.update', 'Save an AI provider key', 'PUT'),
  q('integrations.list', 'Third-party integrations'),
  q('sso.config', 'SSO configuration'),
  m('sso.update', 'Update SSO configuration', 'PUT'),
  q('auditLog.list', 'Workspace audit log'),
  q('dataExports.list', 'Data export jobs'),
  m('dataExports.create', 'Request a full data export'),

  // ---- Billing ----
  q('billing.subscription', 'Current plan and renewal'),
  m('billing.changePlan', 'Change plan (Stripe / Razorpay checkout)'),
  q('billing.invoices', 'Invoices'),
  q('billing.usage', 'Quota usage'),
  q('billing.paymentMethods', 'Saved payment methods'),
  m('billing.paymentMethods.add', 'Add a payment method (returns checkout URL)'),

  // ---- Help ----
  m('support.ticket', 'Open a support ticket'),
];

export const ENDPOINTS: Record<string, Endpoint> = Object.fromEntries(ENDPOINT_LIST.map((e) => [e.key, e]));
export const ALL_ENDPOINTS = ENDPOINT_LIST;

export function getEndpoint(key: string): Endpoint {
  return ENDPOINTS[key] ?? { key, kind: 'query', method: 'GET', description: 'Unregistered integration point' };
}
