// Copy for the promotional campaign pages (/deals/*).
// No offer is running for any campaign. Each page says so in a 'pending' callout and points to the
// published plans instead. Never add discounts, codes, dates or prices here until an offer is confirmed.
import type { ArchPage } from './types';

export const DEALS_PAGES: Record<string, ArchPage> = {
  '/deals/black-friday': {
    eyebrow: 'Black Friday',
    title: 'Black Friday deals',
    subtitle: 'Get your online shop ready for its busiest weekend. Any Black Friday offer from Website Tester will be published here with its full terms.',
    primaryCta: { label: 'Check your store for free', to: '/tools/quick-check' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', title: 'No Black Friday offer right now', text: 'There is no Black Friday offer running at the moment. If we run one, it will be announced on this page with its full terms, including what is included and when it ends.' },
      { type: 'h2', text: 'Check your store before the rush' },
      { type: 'p', text: 'Black Friday traffic shows up every weak spot on a shop at once. A slow product page, a broken checkout link or a tracking pixel that stopped firing costs the most on the days you sell the most. You can check these today without waiting for a deal.' },
      { type: 'features', items: [
        { title: 'Page speed under load', text: 'Quick Check reports response time, page weight and the top findings for any URL in under 30 seconds.', icon: 'zap' },
        { title: 'Broken links', text: 'Link Checker sorts up to 60 links into OK, redirect, slow or broken, so campaign links do not lead nowhere.', icon: 'share' },
        { title: 'Pixels that actually fire', text: 'Pixel Verifier detects 24 analytics and ad pixels, so your Black Friday ad spend is measured.', icon: 'chart' },
        { title: 'Certificate expiry', text: 'SSL / TLS shows the certificate chain and expiry date, so checkout never shows a browser warning.', icon: 'lock' },
      ] },
      { type: 'links', items: [
        { label: 'Website Tester for e-commerce', to: '/solutions/ecommerce', text: 'How shops use the audit modules before big sales.' },
        { label: 'Free standalone tools', to: '/tools', text: 'All 8 tools, one URL at a time.' },
        { label: 'Plans and prices', to: '/pricing', text: 'Free, Pro at $19 a month and Enterprise at $200 a month.' },
      ] },
      { type: 'cta', title: 'Start your pre-sale check today', text: 'The Free plan includes 1 project, 10 audits a month, all 8 standalone tools and 7-day report share links.', primary: { label: 'Create a free account', to: '/signup' }, secondary: { label: 'Talk to sales', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'Is there a Black Friday discount on Website Tester this year?', a: 'Not at the moment. If we decide to run a Black Friday offer, this page will show it along with its full terms.' },
      { q: 'What should I check on my shop before Black Friday?', a: 'Start with page speed on your best-selling product pages, broken links in your campaign emails and banners, and whether your analytics pixels fire. The free tools cover all three for single URLs.' },
      { q: 'Can I check a Shopify store?', a: 'Yes. The standalone tools work on any public URL, and the Pro plan adds a module for hosted site builders such as Shopify. See the Shopify solution page for details.' },
      { q: 'Should I wait for a deal before signing up?', a: 'There is no need to wait. The Free plan costs nothing and you can upgrade to Pro at the published price whenever you are ready.' },
      { q: 'How many audits do I get without paying?', a: 'The Free plan includes 10 audits a month on 1 project. Pro includes 1,000 audits a month across 20 projects.' },
    ],
  },

  '/deals/cyber-monday': {
    eyebrow: 'Cyber Monday',
    title: 'Cyber Monday deals',
    subtitle: 'The online shopping day after the weekend rush. This page is where any Cyber Monday offer from Website Tester would be announced.',
    primaryCta: { label: 'Try the free tools', to: '/tools' },
    secondaryCta: { label: 'Compare plans', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No Cyber Monday offer is running at the moment. Any offer we run for Cyber Monday will be posted here with its full terms before it starts.' },
      { type: 'h2', text: 'A quick health check after the weekend' },
      { type: 'p', text: 'By Monday, your site has taken a weekend of heavy traffic and probably a few rushed changes. It is a good moment to check that nothing broke: new banners, discount pages and tracking tags are where problems usually hide.' },
      { type: 'list', items: [
        'Run Link Checker on your sale landing page to catch links to expired offers.',
        'Use Headers Inspector to confirm security headers survived any last-minute deploys.',
        'Run Schema Validator on product pages so price and stock data still show correctly in search results.',
        'Check your DNS Records and email authentication before sending the Monday campaign email.',
      ] },
      { type: 'links', items: [
        { label: 'Schema Validator', to: '/tools/schema-validator' },
        { label: 'Link Checker', to: '/tools/link-checker' },
        { label: 'For e-commerce', to: '/solutions/ecommerce' },
        { label: 'Pricing', to: '/pricing' },
      ] },
      { type: 'cta', title: 'Check your site after the weekend', text: 'Free gives you 1 project and 10 audits a month, plus all 8 standalone tools.', primary: { label: 'Sign up free', to: '/signup' }, secondary: { label: 'Contact sales', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'Will there be a separate Cyber Monday offer?', a: 'Nothing is planned or running right now. If there is one, it will appear on this page with its own terms.' },
      { q: 'Why check my website after Black Friday weekend?', a: 'Rushed changes during busy weekends often leave broken links, expired offer pages or missing tags behind. A quick check on Monday catches them before the next campaign goes out.' },
      { q: 'Can I check my campaign emails will be delivered?', a: 'The DNS Records tool checks SPF and DMARC for your domain, which affect whether your emails reach the inbox. It does not send test emails.' },
      { q: 'Which plan suits a shop with several storefronts?', a: 'Pro covers 20 projects and 1,000 audits a month for $19 a month. Enterprise covers 100 projects with unlimited or custom audits for $200 a month.' },
    ],
  },

  '/deals/11-11-singles-day': {
    eyebrow: '11.11 Singles’ Day',
    title: '11.11 Singles’ Day deals',
    subtitle: 'One of the biggest online shopping days in the world. If Website Tester runs an 11.11 offer, you will find it here with its full terms.',
    primaryCta: { label: 'Run a Quick Check', to: '/tools/quick-check' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'There is no 11.11 Singles’ Day offer at the moment. If one is announced, this page will list exactly what it includes, who can use it and when it ends.' },
      { type: 'h2', text: 'Selling to shoppers around the world' },
      { type: 'p', text: 'Singles’ Day brings shoppers from many countries and devices to your site in a short window. Pages need to load quickly on mobile, show the right structured data and keep working even when your team is asleep.' },
      { type: 'features', items: [
        { title: 'Mobile weight', text: 'Quick Check reports page weight, which matters most for shoppers on mobile data.', icon: 'gauge' },
        { title: 'Rich results', text: 'Schema Validator checks JSON-LD, Microdata, Open Graph and X card tags on product pages.', icon: 'search' },
        { title: 'Around the clock', text: 'Domain monitoring on paid plans keeps watching your site outside your working hours.', icon: 'clock' },
      ] },
      { type: 'links', items: [
        { label: 'Domain monitoring', to: '/monitoring' },
        { label: 'For e-commerce', to: '/solutions/ecommerce' },
        { label: 'Standalone tools', to: '/tools' },
      ] },
      { type: 'cta', title: 'Get ready for 11.11', text: 'The Free plan is $0 and includes all 8 standalone tools.', primary: { label: 'Create a free account', to: '/signup' }, secondary: { label: 'Compare plans', to: '/pricing' } },
    ],
    faqs: [
      { q: 'Does Website Tester have an 11.11 promotion?', a: 'Not currently. Any 11.11 promotion would be announced on this page with its full terms.' },
      { q: 'My shop sells internationally. What should I check first?', a: 'Check page weight and response time on your main product pages, since many 11.11 shoppers browse on mobile. Then confirm your structured data so prices show correctly in search.' },
      { q: 'Can someone keep an eye on my site overnight?', a: 'Domain monitoring and severity alerts run without anyone watching. Alerts with a daily digest are listed on the Pro plan.' },
      { q: 'Are prices shown in other currencies?', a: 'Plan prices are published in US dollars on the pricing page. Other currencies are not published.' },
    ],
  },

  '/deals/christmas': {
    eyebrow: 'Christmas',
    title: 'Christmas deals',
    subtitle: 'Christmas shopping, gift guides and last order dates all depend on a site that works. Any Christmas offer from Website Tester will appear here.',
    primaryCta: { label: 'Check a page for free', to: '/tools/quick-check' },
    secondaryCta: { label: 'View plans', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', title: 'No Christmas offer yet', text: 'We are not running a Christmas offer at the moment. If we do, it will be announced on this page with its full terms.' },
      { type: 'h2', text: 'Is your site ready for Christmas traffic?' },
      { type: 'p', text: 'December brings more visitors, more gift guide links and more last-minute page edits. It also brings holidays, when fewer people are around to notice that something has gone wrong.' },
      { type: 'list', items: [
        'Check gift guide pages for broken or redirected links with Link Checker.',
        'Make sure your delivery and returns pages are linked from every page footer.',
        'Confirm your SSL certificate will not expire over the holidays with the SSL / TLS tool.',
        'Set up alerts before the team goes on leave, so problems reach someone straight away.',
      ] },
      { type: 'links', items: [
        { label: 'SSL / TLS tool', to: '/tools/ssl-tls' },
        { label: 'Alerts', to: '/alerts' },
        { label: 'For e-commerce', to: '/solutions/ecommerce' },
      ] },
      { type: 'cta', title: 'Give your site a check before the holidays', text: 'Start on the Free plan: 1 project, 10 audits a month and all 8 standalone tools.', primary: { label: 'Start free', to: '/signup' }, secondary: { label: 'Ask sales a question', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'Is there a Christmas offer on Pro or Enterprise?', a: 'No Christmas offer is running right now. Pro is $19 a month and Enterprise is $200 a month at the published prices.' },
      { q: 'How can I find out about problems while the office is closed?', a: 'Severity alerts and a daily digest, listed on the Pro plan, send problems to you instead of waiting for someone to look. Domain monitoring keeps checking your site in the meantime.' },
      { q: 'Can I give Website Tester as a gift?', a: 'Gift subscriptions are not a published option. You can share a report with someone using a share link instead.' },
      { q: 'What happens if my certificate expires over Christmas?', a: 'Visitors would see a browser warning and many would leave. Check the expiry date now with the free SSL / TLS tool.' },
      { q: 'Where will a Christmas offer be announced?', a: 'On this page, with its full terms. If you see a Christmas offer mentioned elsewhere, check here to confirm it.' },
    ],
  },

  '/deals/new-year': {
    eyebrow: 'New Year',
    title: 'New Year deals',
    subtitle: 'A new year is a good time to start checking your website properly. Any New Year offer from Website Tester will be published on this page.',
    primaryCta: { label: 'Start free', to: '/signup' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No New Year offer is running at the moment. If we launch one, it will be announced here with its full terms.' },
      { type: 'h2', text: 'A website resolution you can keep' },
      { type: 'p', text: 'Most website resolutions fail because they rely on someone remembering to check. Website Tester turns the check into a routine: audits on a schedule, a report you can read in a few minutes and alerts when something changes.' },
      { type: 'features', items: [
        { title: 'Update the footer year', text: 'The Custom search module checks your footer copyright year, a small detail that is easy to forget in January.', icon: 'clock' },
        { title: 'Set a baseline', text: 'Run your first audit now and compare every later audit against it.', icon: 'chart' },
        { title: 'Make it regular', text: 'Scheduled audits run on their own, so the habit does not depend on memory.', icon: 'check' },
      ] },
      { type: 'links', items: [
        { label: 'Scheduled audits guide', to: '/docs/guides/scheduled-audits' },
        { label: 'Your first audit', to: '/docs/getting-started/first-audit' },
        { label: 'Plans and limits', to: '/docs/getting-started/plans-and-limits' },
      ] },
      { type: 'cta', title: 'Start the year with a baseline audit', text: 'Free includes 1 project and 10 audits a month at no cost.', primary: { label: 'Create your account', to: '/signup' }, secondary: { label: 'Compare plans', to: '/pricing' } },
    ],
    faqs: [
      { q: 'Are you running a New Year sale?', a: 'Not at the moment. If we do, the offer and its terms will be posted on this page.' },
      { q: 'What is a good first check for the new year?', a: 'Run a full audit to set a baseline, then fix the critical issues first. Do not forget the copyright year in your footer.' },
      { q: 'How do I make website checks a regular habit?', a: 'Use scheduled audits so checks run on their own. The scheduled audits guide in the docs explains how to set one up.' },
      { q: 'Can I start free and upgrade later in the year?', a: 'Yes. You can move from Free to Pro or Enterprise whenever you need more projects, audits or features.' },
    ],
  },

  '/deals/boxing-day': {
    eyebrow: 'Boxing Day',
    title: 'Boxing Day deals',
    subtitle: 'The sales start the day after Christmas, often while most of the team is still off. Any Boxing Day offer from Website Tester will be listed here.',
    primaryCta: { label: 'Check your sale page', to: '/tools/link-checker' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'There is no Boxing Day offer right now. Should we run one, it will be announced on this page with its full terms.' },
      { type: 'h2', text: 'Sales that start while you are away' },
      { type: 'p', text: 'Boxing Day sales usually go live from a schedule set up before Christmas. Checking the sale pages in advance, and having alerts in place for the day itself, means fewer surprises when nobody is at their desk.' },
      { type: 'steps', items: [
        { title: 'Before Christmas', text: 'Run Link Checker and Quick Check on your sale landing pages while they are still hidden or in preview.' },
        { title: 'On the day', text: 'Let monitoring and alerts watch the live site, so problems reach your phone or inbox.' },
        { title: 'After the sale', text: 'Remove or redirect expired sale pages and check for broken links left behind.' },
      ] },
      { type: 'links', items: [
        { label: 'Domain monitoring', to: '/monitoring' },
        { label: 'Alerts', to: '/alerts' },
        { label: 'For e-commerce', to: '/solutions/ecommerce' },
      ] },
      { type: 'cta', title: 'Plan your Boxing Day checks', text: 'The Free plan includes all 8 standalone tools and 7-day report share links.', primary: { label: 'Sign up free', to: '/signup' }, secondary: { label: 'Talk to sales', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'Will Website Tester have a Boxing Day sale?', a: 'Nothing is running at the moment. Any Boxing Day offer would be shown here with its full terms.' },
      { q: 'Can I check a sale page before it goes live?', a: 'The tools check public URLs, so a page needs to be reachable to be checked. A preview link that is publicly reachable works.' },
      { q: 'What should I do with old sale pages afterwards?', a: 'Redirect them to a current page or remove them, then run Link Checker to find any links still pointing at them.' },
      { q: 'Who gets told if the site has a problem on the day?', a: 'Severity alerts are sent to the people you choose. Alerts with a daily digest are listed on the Pro plan.' },
    ],
  },

  '/deals/year-end-clearance': {
    eyebrow: 'Year-end clearance',
    title: 'Year-end clearance deals',
    subtitle: 'The end of the year is a natural time to clear out old pages, broken links and forgotten tags. Any year-end offer from Website Tester will be published here.',
    primaryCta: { label: 'Start a year-end check', to: '/tools' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', title: 'No year-end offer at the moment', text: 'No year-end clearance offer is running right now. If one is introduced, it will be announced on this page with its full terms.' },
      { type: 'h2', text: 'Your year-end site health check' },
      { type: 'p', text: 'Over a year, websites collect clutter: campaign pages nobody links to, tracking tags from tools you no longer use and redirects that point at other redirects. A year-end clear-out makes next year’s changes easier.' },
      { type: 'list', items: [
        'Find broken and redirected links with Link Checker.',
        'List every pixel on your pages with Pixel Verifier and remove the ones you no longer use.',
        'Check robots.txt and sitemap freshness with Sitemap & Robots.',
        'Review your DNS records for old entries pointing at services you have left.',
      ] },
      { type: 'links', items: [
        { label: 'Pixel Verifier', to: '/tools/pixel-verifier' },
        { label: 'Sitemap & Robots', to: '/tools/sitemap-robots' },
        { label: 'DNS Records', to: '/tools/dns-records' },
        { label: 'Reports', to: '/reports' },
      ] },
      { type: 'cta', title: 'Clear out the year’s clutter', text: 'Free includes 1 project, 10 audits a month and all 8 standalone tools.', primary: { label: 'Create a free account', to: '/signup' }, secondary: { label: 'Contact sales', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'Is there a clearance price on plans before the year ends?', a: 'No. There is no year-end offer at the moment, and plans are available at their published prices.' },
      { q: 'What does a year-end site clear-out involve?', a: 'Removing unused pages and tags, fixing broken links and checking that your sitemap only lists pages you want found. The free tools help with each step.' },
      { q: 'How do I find tracking tags I forgot about?', a: 'Pixel Verifier detects 24 analytics and ad pixels on a page. Anything you no longer use can then be removed.' },
      { q: 'Can I keep a record of this year’s audit?', a: 'PDF, JSON and CSV exports are listed on the Pro plan. On Free you can share a report with a 7-day link.' },
    ],
  },

  '/deals/easter': {
    eyebrow: 'Easter',
    title: 'Easter deals',
    subtitle: 'A long weekend with seasonal campaigns and fewer people on hand. Any Easter offer from Website Tester will be posted here with its terms.',
    primaryCta: { label: 'Try a free tool', to: '/tools' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'There is no Easter offer running at the moment. If one is announced, you will find it on this page with its full terms.' },
      { type: 'h2', text: 'Spring campaigns over a long weekend' },
      { type: 'p', text: 'Easter often means a seasonal landing page, a newsletter and a four-day weekend. Check the campaign before the break so you can actually enjoy it.' },
      { type: 'features', items: [
        { title: 'Campaign landing pages', text: 'Quick Check and Link Checker confirm the page loads quickly and every link goes somewhere.', icon: 'zap' },
        { title: 'Newsletter deliverability', text: 'DNS Records checks SPF and DMARC before the Easter email goes out.', icon: 'server' },
        { title: 'Social previews', text: 'Schema Validator shows your Open Graph and X card tags, so shared links look right.', icon: 'share' },
      ] },
      { type: 'links', items: [
        { label: 'For marketing teams', to: '/solutions/marketing-teams' },
        { label: 'Schema Validator', to: '/tools/schema-validator' },
        { label: 'Pricing', to: '/pricing' },
      ] },
      { type: 'cta', title: 'Check your Easter campaign', text: 'The Free plan costs nothing and includes all 8 standalone tools.', primary: { label: 'Sign up free', to: '/signup' }, secondary: { label: 'Talk to sales', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'Does Website Tester run an Easter promotion?', a: 'Not at the moment. If an Easter promotion is planned, it will be published here with its terms.' },
      { q: 'How can I check how my Easter page looks when shared?', a: 'Run Schema Validator on the page. It reports your Open Graph and X card tags, which control the preview on social networks.' },
      { q: 'Can a marketing team share results without everyone signing up?', a: 'Yes. Reports can be shared with a link, and on the Free plan share links last 7 days.' },
      { q: 'Do I need a paid plan to check one landing page?', a: 'No. The standalone tools are included on the Free plan and work on any public URL.' },
    ],
  },

  '/deals/valentines-day': {
    eyebrow: 'Valentine’s Day',
    title: 'Valentine’s Day deals',
    subtitle: 'Gift shops, florists and restaurants get a short, sharp rush around 14 February. Any Valentine’s Day offer from Website Tester will be listed here.',
    primaryCta: { label: 'Run a Quick Check', to: '/tools/quick-check' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No Valentine’s Day offer is running at the moment. Any offer for Valentine’s Day will be announced on this page with its full terms.' },
      { type: 'h2', text: 'Show your website some love' },
      { type: 'p', text: 'For many small businesses, Valentine’s Day is a few days of very high demand. Booking forms, order pages and contact details have to be right, because customers will not wait until next year.' },
      { type: 'list', items: [
        'Check that your phone number, email and address appear where customers expect them.',
        'Make sure every booking or order button links to a working page.',
        'Confirm form fields use the right input types so mobile keyboards behave.',
        'Run Quick Check on your gift or menu page to see how heavy it is.',
      ] },
      { type: 'links', items: [
        { label: 'Custom search module', to: '/modules/customSearch', text: 'Checks your real email, phone, address and social links.' },
        { label: 'Functional & UX module', to: '/modules/functional', text: 'Finds broken calls to action and missing legal links.' },
        { label: 'Standalone tools', to: '/tools' },
      ] },
      { type: 'cta', title: 'Make sure customers can reach you', text: 'Start free with 1 project and 10 audits a month.', primary: { label: 'Create a free account', to: '/signup' }, secondary: { label: 'Compare plans', to: '/pricing' } },
    ],
    faqs: [
      { q: 'Is there a Valentine’s Day deal on Website Tester?', a: 'There is no Valentine’s Day deal right now. If one is offered, this page will show it with its terms.' },
      { q: 'My business is busiest in February. What matters most?', a: 'Booking and order buttons that work, contact details that are correct and pages that load quickly on mobile. Fix those before anything else.' },
      { q: 'Can Website Tester check my contact details are correct?', a: 'The Custom search module, part of the 20 audit modules listed on Pro, checks for your real email, phone, address and social links.' },
      { q: 'Is the Free plan enough for one small shop?', a: 'For occasional checks on one site, often yes. Free covers 1 project and 10 audits a month, and Pro adds the full set of audit modules.' },
    ],
  },

  '/deals/summer-sale': {
    eyebrow: 'Summer sale',
    title: 'Summer sale deals',
    subtitle: 'Summer is quieter for many teams, which makes it a good time to fix what has been waiting. Any summer offer from Website Tester will appear here.',
    primaryCta: { label: 'Start free', to: '/signup' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', title: 'No summer offer at the moment', text: 'We are not running a summer sale right now. If we do, the offer will be announced on this page with its full terms.' },
      { type: 'h2', text: 'Use the quiet months well' },
      { type: 'p', text: 'With fewer launches in summer, there is room to work through the issue list properly. An audit sorts findings by severity, so you can start with what matters and leave the rest for later.' },
      { type: 'features', items: [
        { title: 'Accessibility', text: 'Check alt text, form labels, document language and heading structure across your pages.', icon: 'eye' },
        { title: 'Performance', text: 'Look at TTFB, page weight, render-blocking resources and image bytes.', icon: 'gauge' },
        { title: 'Security', text: 'Review SSL, security headers, exposed sensitive paths and leaked secrets.', icon: 'shield' },
        { title: 'Content', text: 'Find mixed UK and US spelling, duplicate titles and inconsistent date formats.', icon: 'file' },
      ] },
      { type: 'links', items: [
        { label: 'All audit modules', to: '/modules' },
        { label: 'Severity levels', to: '/docs/concepts/severity-levels' },
        { label: 'Pricing', to: '/pricing' },
      ] },
      { type: 'cta', title: 'Clear your backlog this summer', text: 'Free includes all 8 standalone tools. Pro at $19 a month adds all 20 audit modules.', primary: { label: 'Sign up free', to: '/signup' }, secondary: { label: 'Contact sales', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'When is the Website Tester summer sale?', a: 'No summer sale is planned or running at the moment. If one is announced, its dates and terms will be on this page.' },
      { q: 'Which issues should I fix first during a quiet period?', a: 'Start with critical and major findings, then work down the severity levels. The severity levels page in the docs explains each one.' },
      { q: 'Can I pause a paid plan over the summer?', a: 'Pausing is not a published option. The Free plan is available if you only need occasional checks for a while.' },
      { q: 'What is the difference between the tools and the audit modules?', a: 'The 8 tools each check one URL for one thing. The 20 audit modules, listed on Pro, run together across your project and produce one report.' },
    ],
  },

  '/deals/back-to-business': {
    eyebrow: 'Back to business',
    title: 'Back to business deals',
    subtitle: 'For startups and professionals getting back to work after a break. Any back-to-business offer from Website Tester will be announced on this page.',
    primaryCta: { label: 'Create a free account', to: '/signup' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'There is no back-to-business offer running at the moment. If one starts, it will be posted on this page with its full terms.' },
      { type: 'h2', text: 'Pick up where you left off' },
      { type: 'p', text: 'After a holiday or a busy quarter, it is hard to know what changed on your site while you were looking elsewhere. A fresh audit gives you a clear starting list for the weeks ahead.' },
      { type: 'steps', items: [
        { title: 'Run an audit', text: 'Get a current picture of your site, sorted by severity.' },
        { title: 'Share the report', text: 'Send the findings to whoever will fix them, with a share link.' },
        { title: 'Set alerts', text: 'Hear about new problems as they happen instead of at the next review.' },
      ] },
      { type: 'links', items: [
        { label: 'For SaaS', to: '/solutions/saas' },
        { label: 'For developers', to: '/solutions/developers' },
        { label: 'For agencies', to: '/solutions/agencies' },
        { label: 'Sharing reports', to: '/docs/guides/sharing-reports' },
      ] },
      { type: 'cta', title: 'Get back to a clear to-do list', text: 'Free covers 1 project and 10 audits a month. Pro covers 20 projects for $19 a month.', primary: { label: 'Start free', to: '/signup' }, secondary: { label: 'Talk to sales', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'Is there a back-to-business price for professionals?', a: 'Not right now. Plans are available at their published prices, and any offer would be announced here first.' },
      { q: 'I manage sites for clients. Which plan fits?', a: 'Pro covers 20 projects and 1,000 audits a month and lists PDF, JSON and CSV exports for client reports. Larger agencies may need Enterprise.' },
      { q: 'How do I see what changed on my site while I was away?', a: 'Run a new audit and compare it with your last one. Domain monitoring helps you avoid the gap next time.' },
      { q: 'Can I hand the findings to a developer?', a: 'Yes. Share the report with a link, or export it on Pro, so the developer sees the same findings you do.' },
      { q: 'Does this campaign apply to new and existing customers?', a: 'No offer is running yet. If one is introduced, its terms will say exactly who can use it.' },
    ],
  },

  '/deals/spring-sale': {
    eyebrow: 'Spring sale',
    title: 'Spring sale deals',
    subtitle: 'Spring cleaning for your website. If Website Tester runs a spring offer, it will be announced here with its full terms.',
    primaryCta: { label: 'Try the free tools', to: '/tools' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No spring sale is running at the moment. Any spring offer will be announced on this page with its full terms before it begins.' },
      { type: 'h2', text: 'Spring clean your website' },
      { type: 'p', text: 'Spring is a good time to tidy the parts of a site nobody looks at often: old content, stale metadata and leftover test text. Small fixes add up to a site that looks cared for.' },
      { type: 'list', items: [
        'Find leftover lorem ipsum, double spaces and typos with the Grammar module.',
        'Fix duplicate page titles and missing meta descriptions with the SEO module.',
        'Check your favicon sizes and dark-mode support with the Visual & design module.',
        'Make sure your brand colours and font are used on every page.',
      ] },
      { type: 'links', items: [
        { label: 'Grammar module', to: '/modules/grammar' },
        { label: 'SEO module', to: '/modules/seo' },
        { label: 'Brand consistency module', to: '/modules/brand' },
      ] },
      { type: 'cta', title: 'Give your site a fresh start', text: 'Start on Free with all 8 standalone tools, and move to Pro for the 20 audit modules.', primary: { label: 'Create a free account', to: '/signup' }, secondary: { label: 'Compare plans', to: '/pricing' } },
    ],
    faqs: [
      { q: 'Will there be a spring discount?', a: 'There is none at the moment. If we offer one, it will be published on this page with its terms.' },
      { q: 'What does a website spring clean include?', a: 'Removing leftover test text, fixing duplicate titles and checking design details such as favicons and brand colours. The audit modules find these for you.' },
      { q: 'Can Website Tester find lorem ipsum left on my pages?', a: 'Yes. The Grammar module checks for leftover lorem ipsum along with typos, double spaces and weak calls to action.' },
      { q: 'Which plan includes the Grammar and SEO modules?', a: 'All 20 audit modules are listed on the Pro plan, which costs $19 a month.' },
    ],
  },

  '/deals/anniversary': {
    eyebrow: 'Anniversary',
    title: 'Anniversary deals',
    subtitle: 'For company and product anniversaries. If Website Tester marks an anniversary with an offer, it will be announced here.',
    primaryCta: { label: 'See what we have shipped', to: '/changelog' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No anniversary offer is running at the moment. If we mark an anniversary with an offer, it will be posted on this page with its full terms.' },
      { type: 'h2', text: 'Looking back, and looking ahead' },
      { type: 'p', text: 'Anniversaries are a chance to look at what has changed. Our changelog lists everything we have shipped, newest first, and the roadmap shows what we are working on next.' },
      { type: 'links', items: [
        { label: 'Changelog', to: '/changelog', text: 'Everything we ship, newest first.' },
        { label: 'Roadmap', to: '/roadmap', text: 'What we are working on next.' },
        { label: 'Our story', to: '/about/our-story' },
        { label: 'News', to: '/news' },
      ] },
      { type: 'p', text: 'If your own business has an anniversary coming up, it is a good moment to audit your site too. Older sites often carry outdated contact details, an old footer year or pages from past campaigns.' },
      { type: 'cta', title: 'Mark the occasion with an audit', text: 'Free includes 1 project, 10 audits a month and all 8 standalone tools.', primary: { label: 'Sign up free', to: '/signup' }, secondary: { label: 'Contact sales', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'Does Website Tester celebrate its anniversary with an offer?', a: 'Nothing is running at the moment. If an anniversary offer is introduced, it will appear on this page with its terms.' },
      { q: 'Where can I see how the product has changed over time?', a: 'The changelog lists every release, newest first. The roadmap shows what is planned next.' },
      { q: 'My company has an anniversary soon. What should I check on our site?', a: 'Check that contact details, team pages and the footer year are current. Old campaign pages and broken links are common on long-running sites.' },
      { q: 'Will existing customers be told about an anniversary offer?', a: 'Any offer will be announced on this page with its full terms, including who it applies to.' },
    ],
  },

  '/deals/founders-day': {
    eyebrow: 'Founders’ Day',
    title: 'Founders’ Day deals',
    subtitle: 'A day for the people who start things. Any Founders’ Day offer from Website Tester will be published on this page with its terms.',
    primaryCta: { label: 'Start free', to: '/signup' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'There is no Founders’ Day offer at the moment. If one is introduced, this page will show its full terms.' },
      { type: 'h2', text: 'For founders who do everything themselves' },
      { type: 'p', text: 'Early on, the founder is often also the web developer, the marketer and the support team. Website Tester checks the details you do not have time to check by hand, so you can spend your time on the product.' },
      { type: 'features', items: [
        { title: 'One place for site quality', text: 'Performance, SEO, accessibility, security and more in a single audit report.', icon: 'layers' },
        { title: 'Plain summaries', text: 'AI summaries, listed on Pro, explain findings in plain language and are labelled as AI.', icon: 'sparkles' },
        { title: 'Start at no cost', text: 'The Free plan is $0 forever, with 1 project and 10 audits a month.', icon: 'check' },
      ] },
      { type: 'links', items: [
        { label: 'For SaaS', to: '/solutions/saas' },
        { label: 'How it works', to: '/how-it-works' },
        { label: 'AI summaries', to: '/ai' },
      ] },
      { type: 'cta', title: 'Check your site in minutes', text: 'Create a free account and run your first audit today.', primary: { label: 'Create a free account', to: '/signup' }, secondary: { label: 'Compare plans', to: '/pricing' } },
    ],
    faqs: [
      { q: 'Is there a special Founders’ Day price?', a: 'Not at the moment. Any Founders’ Day offer will be announced on this page with its terms.' },
      { q: 'I am a solo founder. Where should I start?', a: 'Start on the Free plan and run Quick Check on your home page and sign-up page. Move to Pro when you want the full audit modules and alerts.' },
      { q: 'Do I need technical knowledge to read the reports?', a: 'Findings are sorted by severity and explained in plain terms. AI summaries on Pro give a short overview of what to fix first.' },
      { q: 'Can I add co-founders or teammates?', a: 'Team members can be invited to a workspace. Seat counts per plan are not published, so contact sales if you need certainty.' },
    ],
  },

  '/deals/flash-sale': {
    eyebrow: 'Flash sale',
    title: 'Flash sale deals',
    subtitle: 'Short, time-limited offers. If Website Tester runs a flash sale, it will be announced on this page with its start time, end time and full terms.',
    primaryCta: { label: 'Try the free tools', to: '/tools' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', title: 'No flash sale is live', text: 'There is no flash sale running right now, and none is scheduled. Any flash sale will be announced here with its full terms, including exactly when it starts and ends.' },
      { type: 'h2', text: 'What a flash sale here would tell you' },
      { type: 'p', text: 'We will not run a countdown without real terms behind it. If a flash sale happens, this page will say what is offered, which plans it covers, who can use it and the exact time window.' },
      { type: 'h2', text: 'Running your own flash sale?' },
      { type: 'list', items: [
        'Check the sale page loads quickly with Quick Check before you send traffic to it.',
        'Make sure every link in the sale email works with Link Checker.',
        'Confirm your ad pixels fire with Pixel Verifier, so you can measure a short campaign.',
        'Use alerts so a problem during a short sale reaches you within the window, not after it.',
      ] },
      { type: 'cta', title: 'No need to wait for a sale', text: 'The Free plan is $0 and includes all 8 standalone tools and 7-day report share links.', primary: { label: 'Sign up free', to: '/signup' }, secondary: { label: 'Contact sales', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'Is a flash sale running right now?', a: 'No. If one starts, it will be announced on this page with its start and end time.' },
      { q: 'How will I know when a flash sale starts?', a: 'It will be posted on this page with its full terms, including the exact time window. Check here before relying on a flash sale mentioned anywhere else.' },
      { q: 'Why does a short sale need monitoring?', a: 'A problem that goes unnoticed for a few hours can take up most of a short sale. Alerts tell you straight away so you can fix it within the window.' },
      { q: 'Can I measure whether my flash sale ads worked?', a: 'Pixel Verifier confirms which analytics and ad pixels are installed and whether each one fired. The results themselves stay in your analytics tools.' },
    ],
  },

  '/deals/lifetime-deal': {
    eyebrow: 'Lifetime deal',
    title: 'Lifetime deal',
    subtitle: 'A one-off payment for ongoing access. Website Tester does not offer a lifetime deal at the moment. This page explains what one would have to state before you buy.',
    primaryCta: { label: 'See current plans', to: '/pricing' },
    secondaryCta: { label: 'Ask sales', to: '/contact/sales' },
    blocks: [
      { type: 'callout', tone: 'pending', title: 'No lifetime deal is available', text: 'There is no lifetime deal running at the moment, and no lifetime price has been set. If one is ever offered, it will be announced on this page with its full terms.' },
      { type: 'h2', text: 'What a lifetime offer must spell out' },
      { type: 'p', text: '“Lifetime” can mean very different things. If we ever offer a lifetime deal, its terms on this page will answer each of the following clearly, before you pay anything.' },
      { type: 'features', items: [
        { title: 'Access', text: 'Whose lifetime it covers (the product, the account or the buyer), which plan’s features are included and whether the access can be transferred.', icon: 'lock' },
        { title: 'Limits', text: 'How many projects and audits a month are included, and whether those limits are fixed or follow the plan they are based on.', icon: 'gauge' },
        { title: 'Pricing', text: 'The one-off price, the currency, any taxes, whether there are add-ons or renewals, and the refund window.', icon: 'chart' },
        { title: 'Support', text: 'What kind of support is included, how quickly we reply and whether it differs from monthly plans.', icon: 'users' },
        { title: 'Future changes', text: 'What happens if plans, features or limits change, if a feature is retired, or if the product is sold or shut down.', icon: 'layers' },
        { title: 'New features', text: 'Whether features added later are included or only available on monthly plans.', icon: 'sparkles' },
      ] },
      { type: 'p', text: 'Until then, the published plans apply: Free at $0 with 1 project and 10 audits a month, Pro at $19 a month and Enterprise at $200 a month. You can read the full details on the pricing page and in our terms of service.' },
      { type: 'cta', title: 'Start on a plan with clear terms', text: 'The Free plan has no time limit and costs nothing.', primary: { label: 'Create a free account', to: '/signup' }, secondary: { label: 'Read the terms of service', to: '/legal/terms' } },
    ],
    faqs: [
      { q: 'Can I buy lifetime access to Website Tester?', a: 'No. There is no lifetime deal at the moment, and no lifetime price has been published.' },
      { q: 'What would a lifetime deal need to state before I buy?', a: 'It should state which features and limits are included, the one-off price and refund terms, the support you get and what happens if plans or the product change. Any offer here would list all of these.' },
      { q: 'Is the Free plan a kind of lifetime plan?', a: 'The Free plan is published as $0 forever, with 1 project, 10 audits a month, all 8 standalone tools and 7-day share links. It is not a paid lifetime deal.' },
      { q: 'What happens to a lifetime deal if plans change later?', a: 'That depends entirely on the deal’s written terms, which is why they must cover it. No such terms exist yet because no lifetime deal is offered.' },
      { q: 'Can I pay for a year in advance instead?', a: 'A yearly billing option is not published. Pro and Enterprise are billed monthly.' },
      { q: 'Who can I ask about long-term pricing for a larger team?', a: 'Contact sales to talk about your needs. Enterprise is published at $200 a month with 100 projects and unlimited or custom audits.' },
    ],
  },

  '/deals/startup-small-business': {
    eyebrow: 'Startup and small business',
    title: 'Startup and small business deals',
    subtitle: 'For new companies and small teams that need a reliable website without a large budget. Any startup or small business offer will be announced here.',
    primaryCta: { label: 'Start free', to: '/signup' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'There is no startup or small business offer at the moment. If we introduce one, this page will set out who qualifies and its full terms.' },
      { type: 'h2', text: 'Website checks that fit a small budget' },
      { type: 'p', text: 'The published plans already scale with you. Many small sites start on Free and move up only when they need more projects, more audits or the full set of modules.' },
      { type: 'table', head: ['Plan', 'Price', 'Projects', 'Audits a month'], rows: [
        ['Free', '$0 forever', '1', '10'],
        ['Pro', '$19 a month', '20', '1,000'],
        ['Enterprise', '$200 a month', '100', 'Unlimited / custom'],
      ] },
      { type: 'links', items: [
        { label: 'For SaaS', to: '/solutions/saas', text: 'Checks for product sites, sign-up flows and docs.' },
        { label: 'For WordPress', to: '/solutions/wordpress' },
        { label: 'For Shopify', to: '/solutions/shopify' },
        { label: 'Plans and limits', to: '/docs/getting-started/plans-and-limits' },
      ] },
      { type: 'cta', title: 'Start small, grow when you need to', text: 'Create a free account and upgrade only when your site outgrows it.', primary: { label: 'Create a free account', to: '/signup' }, secondary: { label: 'Talk to sales', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'Do you have a startup programme?', a: 'Not at the moment. If one is launched, this page will explain who qualifies and what it includes.' },
      { q: 'Which plan do most small businesses need?', a: 'One site checked about once a month fits the Free plan. If you want all 20 audit modules, alerts or exports, Pro is $19 a month.' },
      { q: 'Our startup runs on SaaS tools and a marketing site. What should we audit?', a: 'Audit the marketing site, the sign-up page and your docs. The SaaS solution page shows what teams usually check.' },
      { q: 'Can we upgrade or downgrade as we grow?', a: 'Yes, you can change plan as your needs change. The billing docs explain how.' },
      { q: 'Is there a free trial of Pro?', a: 'A Pro trial is not published. The Free plan lets you try the product with all 8 standalone tools at no cost.' },
    ],
  },

  '/deals/world-productivity-day': {
    eyebrow: 'World Productivity Day',
    title: 'World Productivity Day deals',
    subtitle: 'A day about getting more done with less effort. Any World Productivity Day offer from Website Tester will be posted here with its terms.',
    primaryCta: { label: 'Automate your checks', to: '/docs/guides/scheduled-audits' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'There is no World Productivity Day offer running at the moment. If there is one, it will be announced on this page with its full terms.' },
      { type: 'h2', text: 'Stop checking your website by hand' },
      { type: 'p', text: 'Clicking through pages to look for broken links or missing tags takes hours and still misses things. Website Tester runs the same checks in minutes and on a schedule, so your time goes to fixing rather than finding.' },
      { type: 'features', items: [
        { title: 'Scheduled audits', text: 'Audits run on their own at the cadence you choose.', icon: 'clock' },
        { title: 'Daily digest', text: 'Severity alerts and a daily digest, listed on Pro, gather new findings into one message.', icon: 'bell' },
        { title: 'Audits in CI/CD', text: 'Run checks as part of your deploy so problems are caught before release.', icon: 'terminal' },
        { title: 'API and webhooks', text: 'REST API keys and HMAC webhooks, listed on Enterprise, connect results to your own tools.', icon: 'code' },
      ] },
      { type: 'links', items: [
        { label: 'Audits in CI/CD', to: '/docs/guides/ci-cd' },
        { label: 'Alerts', to: '/alerts' },
        { label: 'REST API', to: '/api' },
      ] },
      { type: 'cta', title: 'Win back the hours', text: 'Start free with 1 project and 10 audits a month.', primary: { label: 'Sign up free', to: '/signup' }, secondary: { label: 'Contact sales', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'Is there a World Productivity Day promotion?', a: 'Not at the moment. Any promotion for the day will be published on this page with its terms.' },
      { q: 'How much time can automated checks save?', a: 'It depends on your site and how often you check it by hand. Scheduled audits remove the repeat work, so the time saved grows with every run.' },
      { q: 'Can I get one summary instead of many alerts?', a: 'Yes. Severity alerts with a daily digest are listed on the Pro plan, so findings arrive together.' },
      { q: 'Can audits run automatically when we deploy?', a: 'Yes. The CI/CD guide in the docs explains how to run audits as part of your release process.' },
    ],
  },

  '/deals/halloween': {
    eyebrow: 'Halloween',
    title: 'Halloween deals',
    subtitle: 'Hunt down the scary things hiding on your website. Any Halloween offer from Website Tester will be announced here with its full terms.',
    primaryCta: { label: 'Run a free check', to: '/tools/headers-inspector' },
    secondaryCta: { label: 'See pricing', to: '/pricing' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'No Halloween offer is running at the moment. If one is introduced, it will be posted on this page with its full terms.' },
      { type: 'h2', text: 'The scary things hiding on your site' },
      { type: 'p', text: 'Some website problems stay hidden until they cause real trouble. Halloween is as good a reason as any to go looking for them.' },
      { type: 'features', items: [
        { title: 'Ghost pages', text: 'Old pages still listed in your sitemap long after they were forgotten. Check with Sitemap & Robots.', icon: 'file' },
        { title: 'Zombie links', text: 'Links that redirect again and again or lead nowhere. Find them with Link Checker.', icon: 'share' },
        { title: 'Exposed secrets', text: 'Sensitive paths and secrets left in page source. The Security module looks for these.', icon: 'shield' },
        { title: 'Missing headers', text: 'Security headers and cookie flags that are not set. Headers Inspector shows them.', icon: 'lock' },
      ] },
      { type: 'links', items: [
        { label: 'Security module', to: '/modules/security' },
        { label: 'Headers Inspector', to: '/tools/headers-inspector' },
        { label: 'Sitemap & Robots', to: '/tools/sitemap-robots' },
      ] },
      { type: 'cta', title: 'Shine a light on your site', text: 'Free includes all 8 standalone tools at no cost.', primary: { label: 'Create a free account', to: '/signup' }, secondary: { label: 'Talk to sales', to: '/contact/sales' } },
    ],
    faqs: [
      { q: 'Is Website Tester running a Halloween offer?', a: 'There is no Halloween offer right now. If we run one, it will be announced here with its terms.' },
      { q: 'What are the most common hidden problems on websites?', a: 'Old pages in the sitemap, broken or looping links, missing security headers and sensitive files left reachable. Each one can be found with the tools or modules.' },
      { q: 'Can Website Tester find secrets left in my page source?', a: 'Yes. The Security module checks for leaked secrets and exposed sensitive paths. It is one of the 20 audit modules listed on Pro.' },
      { q: 'Is it safe to scan my own site?', a: 'Yes. The checks read your public pages and headers like a visitor would. If your firewall blocks the crawler, the docs explain what to do.' },
    ],
  },

  '/deals/secret-deal': {
    eyebrow: 'Secret deal',
    title: 'Secret deal',
    subtitle: 'For offers shared by invitation or referral. There is no secret deal running at the moment, and any genuine one will be confirmed on this page.',
    primaryCta: { label: 'See public pricing', to: '/pricing' },
    secondaryCta: { label: 'Check with sales', to: '/contact/sales' },
    blocks: [
      { type: 'callout', tone: 'pending', title: 'No invitation offer is active', text: 'No invitation or referral offer is running at the moment. If one is introduced, this page will confirm that it is genuine and set out its full terms.' },
      { type: 'h2', text: 'How invitation offers would work' },
      { type: 'p', text: 'An invitation or referral offer may be shared privately, but its terms will never be secret. If you are ever sent one, you should be able to check this page or ask our sales team to confirm it before you pay.' },
      { type: 'list', items: [
        'Genuine offers will be confirmed on this page or by our sales team.',
        'Do not send payment details by email or chat to claim an offer; pay only through your account.',
        'If someone sends you a code we have not confirmed, contact us before using it.',
      ] },
      { type: 'links', items: [
        { label: 'Affiliate programme', to: '/affiliates', text: 'How referral partnerships with Website Tester work.' },
        { label: 'Contact sales', to: '/contact/sales' },
        { label: 'Pricing', to: '/pricing' },
      ] },
      { type: 'cta', title: 'No invitation needed to start', text: 'The Free plan is open to everyone: 1 project, 10 audits a month and all 8 standalone tools.', primary: { label: 'Sign up free', to: '/signup' }, secondary: { label: 'Try the free tools', to: '/tools' } },
    ],
    faqs: [
      { q: 'Someone sent me a secret deal link. Is it real?', a: 'No invitation or referral offer is running at the moment. Contact sales before you pay for anything that claims to be one.' },
      { q: 'How do I get invited to a secret deal?', a: 'There are no invitation offers right now. If they are introduced, this page will explain who can be invited and how.' },
      { q: 'Can I refer a friend and get something in return?', a: 'A customer referral reward is not published. If you want to promote Website Tester as a partner, see the affiliate programme page.' },
      { q: 'Will a private offer have different terms from public pricing?', a: 'Any offer will have its terms written down and confirmed on this page. Until then, the published prices on the pricing page apply.' },
    ],
  },
};
