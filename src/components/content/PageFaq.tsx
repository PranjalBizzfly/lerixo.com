import { useLocation } from 'react-router-dom';
import { faqFor } from '../../content/faqs';
import { Blocks } from './Blocks';
import { cn } from '../../lib/cn';

/** Page-specific FAQ accordion, placed directly above the footer (data: content/faqs). */
export function PageFaq({ className }: { className?: string }) {
  const { pathname } = useLocation();
  const items = faqFor(pathname);
  if (!items) return null;
  return (
    <section aria-labelledby="page-faq-title" className={cn('pb-14', className)}>
      <div className="max-w-3xl mx-auto">
        <div data-reveal="fade" className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-ink mb-2 text-center">FAQ</div>
        <h2 id="page-faq-title" data-reveal="fade" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink mb-6 text-center">Frequently Asked Questions</h2>
        <Blocks blocks={[{ type: 'faq', items }]} variant="marketing" />
      </div>
    </section>
  );
}
