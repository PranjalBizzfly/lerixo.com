// Blog index: all local articles, newest first, plus lookup helpers.
import type { Block } from '../types';
import type { BlogArticle, BlogCategory } from './types';
import { ARTICLES_A } from './articles-a';
import { ARTICLES_B } from './articles-b';

export type { BlogArticle, BlogCategory } from './types';

export const BLOG_CATEGORIES: BlogCategory[] = ['Guides', 'Performance', 'SEO', 'Security', 'Accessibility', 'Testing practices'];

export const ARTICLES: BlogArticle[] = [...ARTICLES_A, ...ARTICLES_B].sort((a, b) => b.date.localeCompare(a.date));

export const articleBySlug = (slug?: string) => ARTICLES.find((a) => a.slug === slug);

const blockText = (b: Block): string => {
  switch (b.type) {
    case 'h2': case 'h3': case 'p': return b.text;
    case 'list': return b.items.join(' ');
    case 'steps': return b.items.map((s) => `${s.title} ${s.text}`).join(' ');
    case 'callout': return b.text;
    case 'code': return b.code;
    case 'table': return b.rows.flat().join(' ');
    default: return '';
  }
};

/** Estimated reading time at ~220 words per minute (code counts half). */
export function readingMinutes(a: BlogArticle): number {
  const words = a.blocks.reduce((n, b) => n + blockText(b).split(/\s+/).filter(Boolean).length * (b.type === 'code' ? 0.5 : 1), 0);
  return Math.max(1, Math.round(words / 220));
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
