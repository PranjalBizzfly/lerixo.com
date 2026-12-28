// What the Ask Me chatbot says. Questions about Lerixo are answered from public/knowledge-base.md (npm run kb), which is
// text taken from this website. This file holds the small talk and the deals, shipping, returns and support answers.
// Offers come from deals.ts, so the popup and the chatbot always match.
import { DEALS_PATH, DEALS_TITLE, STORE_OFFERS, currentDeals, dealPath } from './deals';
import { excerpt, search, type Knowledge } from '../lib/knowledge';

// OWNER ACTION NEEDED: the shipping and returns answers were supplied in the chatbot request and appear nowhere
// else on the site. Confirm them before the site goes live.
const SUPPORT = {
  email: 'dipak@1xl.com', // the contact address already used on the home page and footer
  /** For example 'Monday to Friday, 9am to 6pm IST'. While null, the bot says the hours are not published. */
  hours: null as string | null,
};

/** `title` is the question or heading the answer was found under. */
export type BotReply = { title?: string; text: string; list?: string[]; link?: { label: string; to: string } };

const CONTACT = { label: 'Contact us', to: '/contact' };

export const GREETING: BotReply = { text: 'Hi! I’m the Ask Me Assistant. What can I help you with?' };
export const QUICK_REPLIES = ['Current deals', 'Shipping info', 'Contact support'];

const deals = (): BotReply => {
  const live = currentDeals().live[0];
  const list = STORE_OFFERS.map((o) => (o.code ? `${o.title} with code ${o.code}` : `${o.title} ${o.detail.charAt(0).toLowerCase()}${o.detail.slice(1)}`));
  return {
    text: list.length ? 'Here are our current deals:' : 'You can see every offer on the Deals & Offers page.',
    list,
    link: live ? { label: `Live now: ${live.title}`, to: dealPath(live) } : { label: `See ${DEALS_TITLE}`, to: DEALS_PATH },
  };
};

const support = (): BotReply => ({
  text: SUPPORT.hours ? `Email our support team. We’re available ${SUPPORT.hours}.` : 'Email our support team at any time. Support hours haven’t been published yet.',
  link: { label: SUPPORT.email, to: `mailto:${SUPPORT.email}` },
});

type Rule = { match: RegExp; reply: () => BotReply };

/** Small talk: only when it is the whole message, so "hi, what does Pro cost?" is still answered. */
const TALK: Rule[] = [
  { match: /^(hi+|hello|hey+|hiya|good (morning|afternoon|evening)|namaste)( there| all| team)?$/, reply: () => ({ text: 'Hi! I’m the Lerixo assistant. I can help with audits, modules, tools, plans and how the site works. What would you like to know?' }) },
  { match: /^(thanks?|thank you|thx|great|ok(ay)?|cool|perfect)( so much| a lot| very much| thanks?| thank you)?$/, reply: () => ({ text: 'You’re welcome! If you have another question about Lerixo, just ask.' }) },
  { match: /^((good)?bye( bye)?|see (you|ya)( later)?|good night)$/, reply: () => ({ text: 'Thanks for stopping by. If you need anything else, I’m here. You can also reach the team from the Contact page.', link: CONTACT }) },
  { match: /^(help|(what|how) can you (do|help)( me)?( with)?|who are you|what are you|are you (a )?(bot|human|real|ai)( person)?)$/, reply: () => ({ text: 'I’m an automated assistant. I answer from the information published on this website: audits, modules, tools, plans, policies and where to find things. For anything not covered, the Contact page is the best place to get help.', link: CONTACT }) },
];

/** Never looked up in the pages: offers change with the date, and the pages say nothing about shipping or returns. */
const RULES: Rule[] = [
  { match: /\b(deals?|offers|discount\w*|promo\w*|coupons?|vouchers?|on sale)\b|^(offer|sale)$/, reply: deals },
  { match: /\b(refund\w*|money back|return (policy|my|an?|the)|(my|an?|the) return|returns|returning)\b|^return$/, reply: () => ({ text: 'You can return your order within 30 days for a refund.' }) },
  { match: /\b(shipping|delivery|deliver(ed)?|shipped)\b/, reply: () => ({ text: 'Delivery takes 3–5 business days. Shipping is free on orders over $50.' }) },
  { match: /\b(contact|support|e-?mail|talk to|speak to|reach) (the |your |our |a |an )?(us|you|support|team|sales|human|person|someone|address|hours|email)\b|^((i |we )?need (some |your )?help|help me|(can|could) you help( me)?)( please)?$|^(contact|support|customer (support|service)|e-?mail)$/, reply: support },
];

/** `knowledge` is null when the file could not be loaded: the fixed answers still work. */
export function replyTo(message: string, knowledge: Knowledge | null): BotReply {
  const said = message.toLowerCase().replace(/[’']/g, '').replace(/[!?.,\s]+/g, ' ').trim();
  const fixed = [...TALK, ...RULES].find((r) => r.match.test(said));
  if (fixed) return fixed.reply();
  const found = knowledge && search(knowledge, message);
  if (!found) return { text: 'I don’t have an answer for that. You can ask me about deals, shipping, returns or support, or contact us and our team will help you.', link: CONTACT };
  return { title: found.heading, ...excerpt(found.text), link: { label: `Read more: ${found.path === '/' ? 'Home' : found.page}`, to: found.path } };
}
