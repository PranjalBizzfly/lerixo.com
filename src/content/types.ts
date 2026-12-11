// Shared, serialisable content model used by marketing pages and docs articles.
// Content files stay icon-free and JSX-free so they can later move to a CMS
// without touching the renderers in src/components/content/Blocks.tsx.

export type IconName =
  | 'zap' | 'search' | 'eye' | 'shield' | 'bell' | 'chart' | 'users' | 'code'
  | 'globe' | 'file' | 'lock' | 'sparkles' | 'clock' | 'layers' | 'server'
  | 'check' | 'share' | 'terminal' | 'gauge' | 'building' | 'cart' | 'brush';

export type LinkRef = { label: string; to: string };

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'steps'; items: { title: string; text: string }[] }
  | { type: 'callout'; tone: 'info' | 'warning' | 'pending'; title?: string; text: string }
  | { type: 'code'; lang?: string; code: string }
  | { type: 'features'; items: { title: string; text: string; icon?: IconName }[] }
  | { type: 'faq'; items: { q: string; a: string }[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'links'; items: { label: string; to: string; text?: string }[] }
  | { type: 'cta'; title: string; text?: string; primary: LinkRef; secondary?: LinkRef }
  /** Illustration drawn in CSS/SVG (no image files). Always rendered with its caption. */
  | { type: 'figure'; art: FigureArt; caption: string };

export type FigureArt = 'browser' | 'waterfall' | 'checklist' | 'devices' | 'diff' | 'links' | 'shield' | 'a11y' | 'search' | 'pipeline';

export type MarketingPage = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta?: LinkRef;
  secondaryCta?: LinkRef;
  blocks: Block[];
};

export type DocArticle = {
  title: string;
  summary: string;
  blocks: Block[];
};
