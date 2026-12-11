import type { MarketingPage } from '../types';
import type { FaqItem } from '../faqs/types';

/** A page from the site-architecture set: its copy plus its own FAQ list (4 to 6 items). */
export type ArchPage = MarketingPage & { faqs: FaqItem[] };
