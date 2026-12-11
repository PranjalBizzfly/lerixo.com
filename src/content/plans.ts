// Structured plan facts for the pricing page and plan recommender.
// Source: the published plan cards (PLANS in catalog.ts, copied from the original landing page).
// Rule: a cell is only "included" or given a value when that plan's published features say so.
// Anything else is "not-listed": we do not guess whether it is included or excluded.
import { PLANS } from './catalog';

export type PlanName = 'Free' | 'Pro' | 'Enterprise';
export const PLAN_NAMES: PlanName[] = ['Free', 'Pro', 'Enterprise'];

/** Numeric limits used by the recommender. `null` audits = "Unlimited / custom". */
export const PLAN_LIMITS: Record<PlanName, { projects: number; auditsPerMonth: number | null; monthlyPrice: number }> = {
  Free: { projects: 1, auditsPerMonth: 10, monthlyPrice: 0 },
  Pro: { projects: 20, auditsPerMonth: 1000, monthlyPrice: 19 },
  Enterprise: { projects: 100, auditsPerMonth: null, monthlyPrice: 200 },
};

export type Cell = { kind: 'value'; text: string } | { kind: 'included'; text?: string } | { kind: 'not-listed' };
const v = (text: string): Cell => ({ kind: 'value', text });
const yes = (text?: string): Cell => ({ kind: 'included', text });
const nl: Cell = { kind: 'not-listed' };

export type CompareRow = { feature: string; hint?: string; cells: Record<PlanName, Cell> };
export type CompareGroup = { title: string; rows: CompareRow[] };

export const COMPARISON: CompareGroup[] = [
  {
    title: 'Price & billing',
    rows: [
      { feature: 'Price', cells: { Free: v('$0 forever'), Pro: v('$19 / month'), Enterprise: v('$200 / month') } },
      { feature: 'Billing period', hint: 'A yearly option is not published.', cells: { Free: v('No billing'), Pro: v('Monthly'), Enterprise: v('Monthly') } },
    ],
  },
  {
    title: 'Usage limits',
    rows: [
      { feature: 'Projects (websites)', cells: { Free: v('1'), Pro: v('20'), Enterprise: v('100') } },
      { feature: 'Audits per month', cells: { Free: v('10'), Pro: v('1,000'), Enterprise: v('Unlimited / custom') } },
    ],
  },
  {
    title: 'Testing',
    rows: [
      { feature: 'Standalone tools', cells: { Free: yes('All 8'), Pro: nl, Enterprise: nl } },
      { feature: 'Audit modules', cells: { Free: nl, Pro: yes('All 20 + Live Browser'), Enterprise: nl } },
    ],
  },
  {
    title: 'Reports & alerts',
    rows: [
      { feature: 'Severity alerts + daily digest', cells: { Free: nl, Pro: yes(), Enterprise: nl } },
      { feature: 'AI summaries', cells: { Free: nl, Pro: yes(), Enterprise: nl } },
      { feature: 'PDF / JSON / CSV exports', cells: { Free: nl, Pro: yes(), Enterprise: nl } },
      { feature: 'Report share links', cells: { Free: yes('7-day links'), Pro: nl, Enterprise: nl } },
    ],
  },
  {
    title: 'Team & integrations',
    rows: [
      { feature: 'REST API keys & HMAC webhooks', cells: { Free: nl, Pro: nl, Enterprise: yes() } },
      { feature: 'Multi-company role-based access (RBAC)', cells: { Free: nl, Pro: nl, Enterprise: yes() } },
      { feature: 'Team members per plan', hint: 'Seat counts are not published for any plan.', cells: { Free: nl, Pro: nl, Enterprise: nl } },
    ],
  },
  {
    title: 'Support',
    rows: [
      { feature: 'Priority SLA', cells: { Free: nl, Pro: nl, Enterprise: yes() } },
    ],
  },
];

export const planByName = (name: PlanName) => PLANS.find((p) => p.name === name)!;

// ------------------------------------------------------------------ recommender
export type Frequency = 'monthly' | 'weekly' | 'daily';
export const FREQUENCY: Record<Frequency, { label: string; perMonth: number }> = {
  monthly: { label: 'About once a month', perMonth: 1 },
  weekly: { label: 'Every week', perMonth: 4 },
  daily: { label: 'Every day', perMonth: 30 },
};

export type RecommendInput = { sites: number; frequency: Frequency; team: boolean };
export type Recommendation =
  | { fits: true; plan: PlanName; auditsNeeded: number; reasons: string[]; caveats: string[] }
  | { fits: false; auditsNeeded: number; reasons: string[] };

const fmt = (n: number) => n.toLocaleString('en-US');

/** Picks the cheapest published plan whose limits cover the need. Never stretches a plan past its published limits. */
export function recommendPlan({ sites, frequency, team }: RecommendInput): Recommendation {
  const auditsNeeded = Math.max(1, sites) * FREQUENCY[frequency].perMonth;
  const fit = PLAN_NAMES.find((p) => {
    const l = PLAN_LIMITS[p];
    return sites <= l.projects && (l.auditsPerMonth === null || auditsNeeded <= l.auditsPerMonth);
  });

  if (!fit) {
    const max = PLAN_LIMITS.Enterprise.projects;
    return {
      fits: false, auditsNeeded,
      reasons: [
        `You need ${fmt(sites)} websites, and the largest published plan (Enterprise) covers ${max} projects.`,
        'No published plan fits this, so we are not recommending one. Contact sales to discuss your needs.',
      ],
    };
  }

  const l = PLAN_LIMITS[fit];
  const reasons = [
    `${fmt(sites)} website${sites === 1 ? '' : 's'} fit${sites === 1 ? 's' : ''} within ${fit}'s ${l.projects} project${l.projects === 1 ? '' : 's'}.`,
    l.auditsPerMonth === null
      ? `About ${fmt(auditsNeeded)} audits a month is covered by ${fit}'s unlimited / custom audits.`
      : `About ${fmt(auditsNeeded)} audit${auditsNeeded === 1 ? '' : 's'} a month fit${auditsNeeded === 1 ? 's' : ''} within ${fit}'s ${fmt(l.auditsPerMonth)} per month.`,
  ];
  const cheaper = PLAN_NAMES.slice(0, PLAN_NAMES.indexOf(fit));
  for (const c of cheaper) {
    const cl = PLAN_LIMITS[c];
    if (sites > cl.projects) reasons.push(`${c} covers only ${cl.projects} project${cl.projects === 1 ? '' : 's'}.`);
    else if (cl.auditsPerMonth !== null && auditsNeeded > cl.auditsPerMonth) reasons.push(`${c} covers only ${fmt(cl.auditsPerMonth)} audits a month.`);
  }

  const caveats: string[] = [];
  if (fit === 'Free') caveats.push('Free lists the 8 standalone tools. The full set of 20 audit modules is listed on Pro.');
  if (team && fit !== 'Enterprise') caveats.push(`You work with a team: seat counts are not published for ${fit}. Role-based access (RBAC) is listed on Enterprise only. Contact sales to confirm what fits.`);
  if (team && fit === 'Enterprise') caveats.push('Enterprise lists multi-company role-based access (RBAC) for teams.');
  return { fits: true, plan: fit, auditsNeeded, reasons, caveats };
}

// ------------------------------------------------------------------ personas
export type Persona = { who: string; text: string; needs: string; plan: PlanName; why: string; alt?: string };
export const PERSONAS: Persona[] = [
  {
    who: 'Individual developer', text: 'Testing your own website.', needs: 'One site, occasional checks.', plan: 'Free',
    why: 'Free covers 1 project and 10 audits a month, with all 8 standalone tools, at no cost.',
    alt: 'Move to Pro when you want the 20 audit modules, alerts or exports.',
  },
  {
    who: 'Freelancer', text: 'Managing several client websites.', needs: 'Several sites, repeat testing, reports for clients.', plan: 'Pro',
    why: 'Pro covers 20 projects and 1,000 audits a month, with PDF/JSON/CSV exports to hand to clients.',
  },
  {
    who: 'Small business', text: 'Keeping an eye on your website quality.', needs: 'One or a few sites, regular checks, clear reports.', plan: 'Pro',
    why: 'Pro lists all 20 audit modules, severity alerts with a daily digest and AI summaries. One site checked monthly fits Free.',
    alt: 'Use the recommender below if you only need occasional checks.',
  },
  {
    who: 'Development team / agency', text: 'Many projects and several people.', needs: 'Many sites, team access, automation.', plan: 'Enterprise',
    why: 'Enterprise covers 100 projects and unlimited / custom audits, and lists REST API keys, HMAC webhooks, multi-company RBAC and a priority SLA.',
  },
];
