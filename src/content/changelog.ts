// Changelog content model + local SAMPLE entries.
// No official release history exists in this project. These entries only preview the layout:
// they describe capabilities listed in catalog.ts, but the versions and dates are placeholders,
// and the UI labels every entry as a sample, not an actual release.
// When the `content.feed` endpoint (feed: "changelog") is connected, real releases replace them.
import type { FigureArt } from './types';

export type ChangeKind = 'feature' | 'improvement' | 'fix' | 'security' | 'announcement' | 'deprecated';

export const CHANGE_KIND_META: Record<ChangeKind, { label: string; tone: 'good' | 'info' | 'warn' | 'bad' | 'brand' | 'neutral' }> = {
  feature: { label: 'New feature', tone: 'good' },
  improvement: { label: 'Improvement', tone: 'info' },
  fix: { label: 'Bug fix', tone: 'warn' },
  security: { label: 'Security', tone: 'bad' },
  announcement: { label: 'Announcement', tone: 'brand' },
  deprecated: { label: 'Deprecated', tone: 'neutral' },
};

export type Change = { kind: ChangeKind; title: string; detail: string };

export type Release = {
  version: string;
  date: string; // ISO
  title: string;
  summary: string;
  changes: Change[];
  art?: FigureArt;
  sample: boolean;
};

export const SAMPLE_RELEASES: Release[] = [
  {
    version: '1.4.0', date: '2026-11-24', sample: true, art: 'browser',
    title: 'Live browser module',
    summary: 'An optional real-browser run alongside the fast static modules.',
    changes: [
      { kind: 'feature', title: 'Live browser (optional)', detail: 'Loads each page in headless Chromium via Playwright to report JavaScript console errors, Core Web Vitals and mobile tap-target sizes. Off by default; switch it on per project.' },
      { kind: 'improvement', title: 'Module picker shows optional modules', detail: 'Modules that are off by default are labelled so you can see what an audit will include before it starts.' },
      { kind: 'announcement', title: 'Static modules stay the default', detail: '19 modules continue to run on the static parser, so audits without Live browser still finish in seconds.' },
    ],
  },
  {
    version: '1.3.0', date: '2026-10-29', sample: true, art: 'shield',
    title: 'DNS & email authentication',
    summary: 'Check the records that protect your domain from email spoofing.',
    changes: [
      { kind: 'feature', title: 'DNS & email-auth module', detail: 'Reports A, MX and NS records and checks SPF, DMARC and DKIM for the audited domain.' },
      { kind: 'feature', title: 'DNS Records tool', detail: 'A standalone one-URL tool for A/AAAA/MX/TXT/NS/CNAME records with SPF and DMARC checks.' },
      { kind: 'security', title: 'Security headers guidance', detail: 'Missing or weak security headers now include a plain-language fix on each finding.' },
    ],
  },
  {
    version: '1.2.0', date: '2026-10-02', sample: true, art: 'links',
    title: 'Reports you can share',
    summary: 'Hand results to clients and teammates without giving them an account.',
    changes: [
      { kind: 'feature', title: 'Signed share links', detail: 'Generate a public, read-only link to an audit with an expiry date.' },
      { kind: 'improvement', title: 'Exports', detail: 'Audits export as PDF, JSON or CSV from the audit page.' },
      { kind: 'fix', title: 'Export file names', detail: 'Exported files are named after the project and audit date so downloads are easy to tell apart.' },
    ],
  },
  {
    version: '1.1.0', date: '2026-09-08', sample: true, art: 'checklist',
    title: 'Tracking verification',
    summary: 'Confirm analytics is installed and matches the IDs you expect.',
    changes: [
      { kind: 'feature', title: 'Tracking module', detail: 'Detects Google Tag Manager, GA4, Meta Pixel, Microsoft Clarity, Tawk and Hotjar and compares IDs with your expected configuration.' },
      { kind: 'feature', title: 'Pixel Verifier tool', detail: 'A standalone tool that detects 24 analytics and ad pixels on any URL.' },
      { kind: 'deprecated', title: 'Example deprecation entry', detail: 'Shows how a deprecated feature is announced. Nothing has been deprecated.' },
    ],
  },
];
