// The FAQ on the home page. Also read by scripts/build-knowledge-base.tsx, because the page only renders the open answer.
import type { FaqItem } from './types';

export const HOME_FAQS: FaqItem[] = [
  {
    q: 'Does this run in a real browser?',
    a: 'By default, 19 of our 20 audit modules read the page HTML and network responses directly, so audits finish in seconds. When you need JavaScript to actually run, Core Web Vitals, or mobile tap-target checks, turn on the optional Live Browser module. It uses a real Chromium browser (via Playwright).'
  },
  {
    q: 'Where is my data stored?',
    a: 'All workspace data is kept separate for each company account. Frequent uptime checks are deleted automatically after 90 days, while your audit history and resolved issues are kept for the lifetime of your project.'
  },
  {
    q: 'Can I share a report with non-users?',
    a: 'Yes. For any project audit you can create a signed public share link with an expiry date you choose. It is ideal for sending to clients or outside contractors, and they do not need to log in. You can also export reports as PDF, JSON, or CSV.'
  },
  {
    q: 'Is the AI summary required?',
    a: 'Not at all. Every check gives consistent, rule-based results out of the box. AI executive summaries and per-issue code fixes are completely optional, and you can use your own API key from OpenAI, Anthropic, Google Gemini, xAI Grok, Mistral, DeepSeek, Groq, or OpenRouter.'
  },
  {
    q: 'Is there a REST API?',
    a: 'Yes. Create company API keys with limited permissions in your workspace. Use them to start audits when you deploy (CI/CD), fetch projects and issues through REST endpoints, and get signed webhooks (HMAC-SHA256) in real time when a new regression is found.'
  }
];
