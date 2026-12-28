// Which FAQ list belongs to which page. Shown by components/content/PageFaq.tsx above the footer.
import type { FaqItem } from './types';
import { PAGE_FAQS } from './pages';
import { docsFaqs, moduleFaqs, solutionFaqs, toolFaqs } from './catalogFaqs';
import { BLOG_FAQS } from './blogFaqs';
import { ARCH_FAQS } from '../arch';
import { DEALS, dealPath } from '../deals';

export type { FaqItem } from './types';

/** Pages that already show their own FAQ in the page body, so no second list is added. */
export const PAGES_WITH_OWN_FAQ = ['/', '/faq', '/contact', ...DEALS.map(dealPath)];

export function faqFor(pathname: string): FaqItem[] | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (PAGES_WITH_OWN_FAQ.includes(path)) return null;
  const seg = path.split('/');
  let items: FaqItem[] | undefined = PAGE_FAQS[path] ?? ARCH_FAQS[path];
  if (!items && seg[1] === 'modules' && seg[2]) items = moduleFaqs(seg[2]);
  else if (!items && seg[1] === 'tools' && seg[2]) items = toolFaqs(seg[2]);
  else if (!items && seg[1] === 'solutions' && seg[2]) items = solutionFaqs(seg[2]);
  else if (!items && seg[1] === 'docs') items = docsFaqs(path);
  else if (!items && seg[1] === 'blog' && seg[2]) items = BLOG_FAQS[seg[2]];
  return items && items.length ? items : null;
}
