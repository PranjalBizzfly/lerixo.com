// Copy and FAQs for the pages created from the site-architecture PDF (see src/content/architecture.ts).
import type { MarketingPage } from '../types';
import type { FaqItem } from '../faqs/types';
import type { ArchPage } from './types';
import { COMPANY_PAGES } from './company';
import { BUSINESS_PAGES } from './business';
import { TRUST_PAGES } from './trust';
import { DEALS_PAGES } from './deals';

const ALL: Record<string, ArchPage> = { ...COMPANY_PAGES, ...BUSINESS_PAGES, ...TRUST_PAGES, ...DEALS_PAGES };

export const ARCH_MARKETING: Record<string, MarketingPage> = Object.fromEntries(Object.entries(ALL).map(([path, { faqs: _faqs, ...page }]) => [path, page]));
export const ARCH_FAQS: Record<string, FaqItem[]> = Object.fromEntries(Object.entries(ALL).map(([path, p]) => [path, p.faqs]));
