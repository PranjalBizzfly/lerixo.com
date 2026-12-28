import type { ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import type { PageDef } from '../routes/types';
import { pagesInTabGroup } from '../routes/registry';
import { useApiQuery } from '../lib/api/hooks';
import { fillPath } from '../lib/cn';
import { PageHeader, useDocumentTitle } from '../components/ui/page';
import { LinkTabs } from '../components/ui/data';
import { ButtonLink } from '../components/ui/core';
import { PageScene } from '../components/scene3d/PageScene';

const GROUP_ROOT: Record<string, string> = {
  Projects: '/app/projects', Audits: '/app/audits', Issues: '/app/issues', Pages: '/app/pages', Modules: '/app/modules',
  Monitors: '/app/monitors', Tools: '/app/tools', Reports: '/app/reports', Analytics: '/app/analytics', Alerts: '/app/alerts',
  Team: '/app/team', Settings: '/app/settings', Billing: '/app/billing',
};

const TAB_LABEL = 'Sections';

function useEntityName(def: PageDef, params: Record<string, string | undefined>) {
  const isProject = def.tabs === 'project' || def.tabs === 'projectSettings';
  const isAudit = def.tabs === 'audit';
  const project = useApiQuery<{ name?: string; url?: string }>('projects.get', { projectId: params.projectId }, { enabled: isProject });
  const audit = useApiQuery<{ id?: string; project?: string }>('audits.get', { auditId: params.auditId }, { enabled: isAudit });
  if (isProject) return { name: project.status === 'success' ? project.data.name ?? params.projectId : params.projectId, sub: project.status === 'success' ? project.data.url : undefined };
  if (isAudit) return { name: `Audit ${params.auditId}`, sub: audit.status === 'success' ? audit.data.project : undefined };
  return null;
}

/** Common header, breadcrumbs, actions and tab bars for every workspace page. */
export function AppFrame({ def, children }: { def: PageDef; children: ReactNode }) {
  const params = useParams();
  const entity = useEntityName(def, params);
  useDocumentTitle(entity ? `${def.title} · ${entity.name}` : def.title);

  const crumbs = [{ label: 'Dashboard', to: '/app' }];
  if (def.group && GROUP_ROOT[def.group] && def.path !== GROUP_ROOT[def.group]) crumbs.push({ label: def.group, to: GROUP_ROOT[def.group] });
  if (entity) crumbs.push({ label: entity.name ?? '', to: def.tabs === 'audit' ? fillPath('/app/audits/:auditId', params) : fillPath('/app/projects/:projectId', params) });
  crumbs.push({ label: def.title, to: '' });

  let primaryTabs: { to: string; label: string; end?: boolean }[] | null = null;
  let secondaryTabs: { to: string; label: string; end?: boolean }[] | null = null;
  if (def.tabs === 'project' || def.tabs === 'projectSettings') {
    primaryTabs = [
      ...pagesInTabGroup('project').map((p) => ({ to: fillPath(p.path, params), label: p.title })),
      { to: fillPath('/app/projects/:projectId/settings', params), label: 'Settings', end: false },
    ];
    if (def.tabs === 'projectSettings') secondaryTabs = pagesInTabGroup('projectSettings').map((p) => ({ to: fillPath(p.path, params), label: p.title }));
  } else if (def.tabs) {
    primaryTabs = pagesInTabGroup(def.tabs).map((p) => ({ to: fillPath(p.path, params), label: p.title }));
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 sm:gap-5">
      <div className="min-w-0 flex-1"><PageHeader
        title={entity ? entity.name : def.title}
        description={entity ? entity.sub : def.description}
        breadcrumbs={crumbs}
        actions={def.actions?.map((a) => (
          <ButtonLink key={a.to} to={fillPath(a.to, params)} variant={a.variant ?? 'primary'} size="md" icon={a.variant === 'secondary' ? undefined : <Plus className="w-4 h-4" />}>{a.label}</ButtonLink>
        ))}
      /></div>
      <PageScene path={def.path} size="mini" />
      </div>
      {primaryTabs && <LinkTabs tabs={primaryTabs} label={TAB_LABEL} />}
      {secondaryTabs && <LinkTabs tabs={secondaryTabs} label="Settings sections" />}
      {entity && def.description && <p className="text-sm text-body -mt-2">{def.description}</p>}
      {children}
    </div>
  );
}
