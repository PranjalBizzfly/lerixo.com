// Blog content model. Articles are local editorial content until a CMS/feed is connected
// (see `content.feed` in src/lib/api/endpoints.ts). Every local article is marked `sample: true`
// and the UI labels it as unpublished sample editorial content.
import type { Block } from '../types';

export type BlogCategory = 'Guides' | 'Performance' | 'SEO' | 'Security' | 'Accessibility' | 'Testing practices';

export type BlogArticle = {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  /** ISO date (YYYY-MM-DD). For sample content this is a draft date, shown with a "Sample" label. */
  date: string;
  author: string;
  featured?: boolean;
  editorsPick?: boolean;
  sample: true;
  /** Body. Use h2 for sections (they become the table of contents). */
  blocks: Block[];
};
