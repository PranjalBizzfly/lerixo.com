/* Vector recreations of three real Lerixo app screens (New audit, Audit overview, Issues), drawn in HTML/CSS so they
   stay sharp at any size. They carry sample data only (example.com) and are labelled as illustrations wherever shown.
   Module names, severities, columns and exports match the product (src/content/catalog.ts and the app pages). */

import { MODULES, type ModuleCategory } from '../../content/catalog';

export type DashKind = 'audit' | 'overview' | 'issues';

const CATS: ModuleCategory[] = ['Core & UX', 'Technical & Security', 'Integrations & AI'];

const Sev = ({ s }: { s: 'critical' | 'major' | 'warning' | 'notice' | 'suggestion' }) => (
  <span className={`lxd-sev lxd-sev-${s}`}>{s[0].toUpperCase() + s.slice(1)}</span>
);

const Shield = () => (
  <svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2.2 4.2 5.6v5.9c0 5.2 3.3 10 7.8 11.3 4.5-1.3 7.8-6.1 7.8-11.3V5.6z" /><path d="m8.4 12.3 2.4 2.4 4.8-4.9" /></svg>
);

/** New audit: project select, module picker grouped by category, the request and "Start audit". */
function NewAudit() {
  return (
    <div className="lxd">
      <div className="lxd-row lxd-between">
        <div><b className="lxd-h">New audit</b><small className="lxd-sub">Choose a project and the modules to run.</small></div>
        <span className="lxd-btn"><Shield /> Start audit</span>
      </div>
      <div className="lxd-two lxd-mt">
        <div>
          <span className="lxd-cap">Project</span>
          <div className="lxd-row lxd-mt" style={{ marginTop: '.5em' }}><span className="lxd-input lxd-grow">example.com · Marketing site</span></div>
          <div className="lxd-card">
            <div className="lxd-pad lxd-row lxd-between"><span className="lxd-cap">Modules to run</span><small>{MODULES.filter((m) => m.defaultEnabled).length} of {MODULES.length} selected</small></div>
            <div className="lxd-mods">
              {CATS.map((c) => (
                <div key={c}>
                  <h4>{c}</h4>
                  {MODULES.filter((m) => m.category === c).slice(0, 5).map((m) => (
                    <div key={m.slug} className="lxd-mod"><span>{m.name}</span><i className={`lxd-sw${m.defaultEnabled ? ' is-on' : ''}`} /></div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <span className="lxd-cap">Request</span>
          <pre className="lxd-code lxd-mt" style={{ marginTop: '.5em' }}>{`POST /api/audits
{
  "project": "example.com",
  "modules": [
    "performance",
    "seo",
    "accessibility",
    "security",
    "dns"
  ]
}`}</pre>
          <div className="lxd-card lxd-pad"><small>Live browser and GTmetrix stay off until you switch them on.</small></div>
        </div>
      </div>
    </div>
  );
}

/** Audit overview: health ring, status, exports, stats and the severity breakdown. Sample numbers. */
function Overview() {
  const sev: [Parameters<typeof Sev>[0]['s'], number][] = [['critical', 1], ['major', 3], ['warning', 7], ['notice', 12], ['suggestion', 5]];
  return (
    <div className="lxd">
      <div className="lxd-row lxd-between">
        <div className="lxd-row">
          <span className="lxd-ring" style={{ ['--v' as string]: 86 }}><b>86</b></span>
          <div><b className="lxd-h">example.com</b><small className="lxd-sub">Audit complete · <i className="lxd-tag">Health score</i></small></div>
        </div>
        <div className="lxd-row lxd-hide-sm"><span className="lxd-btn lxd-btn-soft">PDF</span><span className="lxd-btn lxd-btn-soft">JSON</span><span className="lxd-btn lxd-btn-soft">CSV</span></div>
      </div>
      <div className="lxd-stats">
        {[['Pages crawled', '42'], ['Issues', '28'], ['Modules run', '18'], ['Duration', '41s']].map(([k, v]) => (
          <div key={k} className="lxd-stat"><small>{k}</small><b>{v}</b></div>
        ))}
      </div>
      <div className="lxd-card lxd-pad">
        <span className="lxd-cap">By severity</span>
        <div className="lxd-sevs lxd-mt" style={{ marginTop: '.6em' }}>
          {sev.map(([s, n]) => <span key={s} className="lxd-pill"><Sev s={s} /><b>{n}</b></span>)}
        </div>
      </div>
      <div className="lxd-card lxd-pad">
        <span className="lxd-cap">AI summary <i className="lxd-tag lxd-tag-info">Optional</i></span>
        <p className="lxd-sum lxd-mt" style={{ marginTop: '.6em' }}>One critical email-authentication gap and a render-blocking script are the first fixes. Accessibility and SEO findings are minor.</p>
      </div>
    </div>
  );
}

/** Issues table with the app's columns: Issue, Severity, Module, Page, Status, Assignee. */
function Issues() {
  const rows: [string, Parameters<typeof Sev>[0]['s'], string, string, string, string][] = [
    ['DMARC policy missing', 'critical', 'DNS & email-auth', '/', 'Open', 'AK'],
    ['Render-blocking script in <head>', 'major', 'Performance', '/pricing', 'In progress', 'RM'],
    ['3 images without alt text', 'warning', 'Accessibility', '/about', 'Open', 'SN'],
    ['Meta description over 160 characters', 'notice', 'SEO', '/blog', 'Open', '—'],
    ['Form field without a label', 'warning', 'Accessibility', '/signup', 'Resolved', 'AK'],
    ['Missing security header', 'major', 'Security', '/', 'Open', 'RM'],
  ];
  return (
    <div className="lxd">
      <div className="lxd-row lxd-between">
        <div><b className="lxd-h">Issues</b><small className="lxd-sub">example.com · latest audit</small></div>
        <div className="lxd-row lxd-hide-sm"><span className="lxd-input">Search issues…</span><span className="lxd-pill">Severity: <b>All</b></span></div>
      </div>
      <div className="lxd-card">
        <div className="lxd-th"><span>Issue</span><span>Severity</span><span>Module</span><span>Page</span><span>Status</span><span>Assignee</span></div>
        {rows.map(([t, s, m, p, st, a]) => (
          <div key={t} className="lxd-tr">
            <span><b>{t}</b></span><span><Sev s={s} /></span><span>{m}</span><span className="lxd-mono">{p}</span><span><i className="lxd-status">{st}</i></span><span>{a}</span>
          </div>
        ))}
        <div className="lxd-foot"><span>6 of 28 issues</span><span className="lxd-pager"><em className="is-on">1</em><em>2</em><em>3</em></span></div>
      </div>
    </div>
  );
}

export function Dash({ kind }: { kind: DashKind }) {
  return (
    <div className="lxd-wrap" role="img" aria-label={`Illustration of the Lerixo ${kind === 'audit' ? 'new audit' : kind === 'overview' ? 'audit overview' : 'issues'} screen with sample data`}>
      {kind === 'audit' ? <NewAudit /> : kind === 'overview' ? <Overview /> : <Issues />}
    </div>
  );
}
