// Sample editorial articles (batch A). Local draft content: every article is `sample: true`
// and the UI labels it as unpublished sample editorial content.
import type { BlogArticle } from './types';

export const ARTICLES_A: BlogArticle[] = [
  // ---------------------------------------------------------------------------
  {
    slug: 'how-to-test-a-website-before-launching',
    title: 'How to Test a Website Before Launching',
    subtitle: 'A practical pre-launch checklist covering functionality, content, SEO, performance, accessibility and security.',
    excerpt: 'Launch day is the worst time to find a broken form or a leftover noindex tag. Here is a structured way to test a site before it goes live.',
    category: 'Guides',
    tags: ['launch', 'checklist', 'qa', 'testing'],
    date: '2026-09-08',
    author: 'Website Tester Editorial Team',
    featured: true,
    sample: true,
    blocks: [
      { type: 'p', text: 'Most launch-day problems are not exotic. They are a contact form that posts to a staging address, a robots.txt file that still blocks every crawler, a missing favicon, or an image that weighs several megabytes. None of these are hard to fix; they are simply easy to miss when a team has been staring at the same pages for weeks. A short, repeatable pre-launch test pass catches most of them.' },
      { type: 'p', text: 'This guide walks through the areas worth checking, in roughly the order that makes sense: first make sure the site works, then make sure it can be found, then make sure it is fast, usable and safely configured.' },
      { type: 'figure', art: 'checklist', caption: 'A pre-launch pass works best as a written checklist that the whole team can tick off.' },

      { type: 'h2', text: 'Start with what users actually do' },
      { type: 'p', text: 'Before looking at scores and headers, walk through the journeys that matter to the business. For a shop that means finding a product, adding it to the basket and paying. For a service business it may be reading a page and sending an enquiry. Do this on the production domain (or a production-like environment), not on a developer\'s laptop.' },
      { type: 'list', items: [
        'Submit every form with valid data and confirm that the message arrives where it should, including autoresponders.',
        'Submit forms with invalid data and check that error messages are clear and attached to the right fields.',
        'Click every primary call to action and every item in the main navigation and footer.',
        'Request a URL that does not exist and confirm that the server returns a real 404 status with a helpful page.',
        'Check that legal pages (privacy policy, terms, cookie information) exist and are linked where they are required.',
        'If you use analytics or advertising tags, confirm that they load and report to the correct account, not the staging one.',
      ] },

      { type: 'h2', text: 'Check content and links' },
      { type: 'p', text: 'Placeholder text has a habit of surviving into production. Search the site for lorem ipsum, "TODO", test prices and dummy phone numbers. Read headings and buttons out loud: vague labels such as "Click here" are a usability problem and an accessibility problem at the same time.' },
      { type: 'p', text: 'Broken links are just as common, especially after a redesign changes the URL structure. Crawl the site or run a link checker, and pay particular attention to links that redirect several times before reaching their destination. If old URLs are changing, set up permanent (301) redirects from the old paths to the new ones so that existing bookmarks and search results keep working.' },

      { type: 'h2', text: 'Make sure search engines are allowed in' },
      { type: 'p', text: 'Staging sites are usually hidden from search engines, which is correct. The problem is when that protection is copied to production. Two places to check are robots.txt and the robots meta tag.' },
      { type: 'code', lang: 'text', code: `# A staging robots.txt like this must NOT go live:
User-agent: *
Disallow: /

# ...and neither should this tag in the <head> of public pages:
<meta name="robots" content="noindex, nofollow">` },
      { type: 'p', text: 'While you are there, confirm that every page has a unique, descriptive title and meta description, that canonical tags point at the production domain rather than staging, and that an XML sitemap exists and is referenced from robots.txt.' },
      { type: 'callout', tone: 'info', title: 'Tip', text: 'Search the rendered HTML of a few key pages for your staging hostname. Leftover staging URLs often hide in canonical tags, Open Graph images and hard-coded asset paths.' },

      { type: 'h2', text: 'Test performance and accessibility' },
      { type: 'p', text: 'Run a lab test such as Lighthouse on your most important templates: home page, a typical content page, a listing page and checkout or contact. Look at Google\'s Core Web Vitals in particular. The "good" thresholds are a Largest Contentful Paint of 2.5 seconds or less, an Interaction to Next Paint of 200 milliseconds or less, and a Cumulative Layout Shift of 0.1 or less. Lab results are an estimate; real-user data will only arrive after launch, so treat these numbers as an early warning rather than a final grade.' },
      { type: 'p', text: 'For accessibility, automated checks can catch missing alternative text, unlabelled form fields, a missing document language and skipped heading levels. They cannot tell you whether the site is pleasant to use with a keyboard or a screen reader, so also tab through each key page, check that focus is always visible, and make sure nothing important depends on colour alone. WCAG 2.2 level AA is the usual target.' },

      { type: 'h2', text: 'Review security and configuration' },
      { type: 'p', text: 'A launch is a good moment to confirm the basics of a secure configuration. These are not a substitute for a professional security assessment, but they are cheap to check and commonly overlooked.' },
      { type: 'steps', items: [
        { title: 'HTTPS everywhere', text: 'The certificate is valid for every hostname you use, HTTP redirects to HTTPS, and no page loads images or scripts over plain HTTP (mixed content).' },
        { title: 'Security headers', text: 'Headers such as Strict-Transport-Security, Content-Security-Policy and X-Content-Type-Options are present and deliberate.' },
        { title: 'Nothing sensitive exposed', text: 'Backup files, .env files, version-control folders and admin panels are not publicly reachable, and no API keys appear in page source.' },
        { title: 'Email authentication', text: 'If the domain sends email, SPF, DKIM and DMARC records are in place so that messages are not rejected or spoofed.' },
      ] },

      { type: 'h2', text: 'Launch day and the week after' },
      { type: 'p', text: 'On the day itself, repeat the critical journeys on the live domain as soon as DNS has switched. Submit the sitemap in the search engines\' webmaster tools, watch server logs and error monitoring for unexpected 404s and 500s, and keep the person who can roll back a release within reach. In the following week, look at real-user performance data as it arrives and re-run your checks after every hotfix: launches tend to be followed by a burst of quick changes, and quick changes are where regressions come from.' },
      { type: 'p', text: 'Website Tester can run much of the automated part of this checklist in one audit, with modules for performance, SEO, accessibility, functional and UX issues, technical hygiene and security configuration, plus standalone tools for quick spot checks. It complements, rather than replaces, the manual journey testing described above.' },
      { type: 'links', items: [
        { label: 'Quick Check', to: '/tools/quick-check', text: 'A fast audit of any URL with the top findings by severity.' },
        { label: 'Link Checker', to: '/tools/link-checker', text: 'Checks up to 60 links on a page for redirects, slow responses and breakage.' },
        { label: 'Sitemap & Robots', to: '/tools/sitemap-robots', text: 'Spots robots.txt rules and other indexing blockers.' },
      ] },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    slug: 'improve-website-loading-speed',
    title: '10 Ways to Improve Website Loading Speed',
    subtitle: 'Ten well-established techniques that reduce load time, from server response to images, scripts and fonts.',
    excerpt: 'Faster pages are better for visitors and for Core Web Vitals. These ten techniques address the most common causes of slow loading.',
    category: 'Performance',
    tags: ['performance', 'core web vitals', 'images', 'caching'],
    date: '2026-09-22',
    author: 'Website Tester Editorial Team',
    editorsPick: true,
    sample: true,
    blocks: [
      { type: 'p', text: 'Page speed is rarely ruined by one thing. It is usually the sum of a slow server response, a few oversized images, a stack of third-party scripts and a web font that blocks text from appearing. The good news is that the fixes are well understood. This article covers ten of them, grouped by where the time is spent.' },

      { type: 'h2', text: 'Measure before you change anything' },
      { type: 'p', text: 'Optimising without a baseline is guesswork. Run a lab tool such as Lighthouse or WebPageTest against a few representative pages and keep the results. Then look at field data, if you have it, from real visitors. Google\'s Core Web Vitals give you three targets: Largest Contentful Paint (LCP) of 2.5 seconds or less, Interaction to Next Paint (INP) of 200 milliseconds or less, and Cumulative Layout Shift (CLS) of 0.1 or less, measured at the 75th percentile of page loads.' },
      { type: 'p', text: 'The network waterfall in your browser\'s developer tools is the most useful single view. It shows which requests start late, which are large and which block everything else.' },
      { type: 'figure', art: 'waterfall', caption: 'A request waterfall shows where load time goes: waiting on the server, downloading large files, or blocking on scripts and styles.' },

      { type: 'h2', text: 'Server and network' },
      { type: 'steps', items: [
        { title: '1. Reduce time to first byte', text: 'A slow TTFB delays everything else. Cache rendered pages where you can, optimise slow database queries, and make sure the hosting is sized for the traffic.' },
        { title: '2. Compress text responses', text: 'Serve HTML, CSS, JavaScript, JSON and SVG with Brotli or gzip. It is usually a single server or CDN setting and can shrink text files dramatically.' },
        { title: '3. Use a CDN and modern HTTP', text: 'A content delivery network serves static files from locations close to the visitor. HTTP/2 and HTTP/3 let many requests share one connection efficiently.' },
        { title: '4. Set long cache lifetimes for static assets', text: 'Give fingerprinted files (for example app.3f9a1c.js) a long Cache-Control lifetime so that returning visitors do not download them again.' },
      ] },
      { type: 'code', lang: 'http', code: `# Fingerprinted static assets: cache for a year, never revalidate
Cache-Control: public, max-age=31536000, immutable

# HTML documents: always check with the server for a fresh copy
Cache-Control: no-cache` },

      { type: 'h2', text: 'Images and media' },
      { type: 'steps', items: [
        { title: '5. Serve correctly sized, modern images', text: 'Resize images to the size they are displayed at, provide several sizes with srcset, and use AVIF or WebP where supported. Images are often the heaviest part of a page.' },
        { title: '6. Lazy-load below-the-fold media, but not the hero', text: 'Add loading="lazy" to images and iframes further down the page. Never lazy-load the main above-the-fold image, because that is often the LCP element.' },
      ] },
      { type: 'code', lang: 'html', code: `<!-- Hero image: load eagerly and give it priority -->
<img src="/img/hero-1200.avif" width="1200" height="600"
     alt="Team reviewing a website audit" fetchpriority="high">

<!-- Further down the page: lazy-load and offer several sizes -->
<img src="/img/feature-800.webp"
     srcset="/img/feature-400.webp 400w, /img/feature-800.webp 800w"
     sizes="(max-width: 600px) 100vw, 50vw"
     width="800" height="450" loading="lazy" alt="Audit report summary">` },
      { type: 'callout', tone: 'info', title: 'Tip', text: 'Always set width and height attributes (or a CSS aspect-ratio) on images and embeds. The browser can then reserve space before the file arrives, which prevents layout shift and helps your CLS score.' },

      { type: 'h2', text: 'CSS, JavaScript and fonts' },
      { type: 'steps', items: [
        { title: '7. Remove render-blocking resources', text: 'Load scripts with defer or async, inline the small amount of CSS needed for the first screen if practical, and avoid large synchronous scripts in the head.' },
        { title: '8. Ship less JavaScript', text: 'Split bundles by route, remove unused libraries and polyfills, and break up long tasks. Heavy main-thread work is the usual cause of poor INP.' },
        { title: '9. Audit third-party scripts', text: 'Chat widgets, tag managers, A/B testing and ad scripts all cost time. Remove anything nobody uses, and load the rest as late as is acceptable.' },
        { title: '10. Load fonts efficiently', text: 'Self-host fonts where possible, use WOFF2, limit the number of weights, preload the one or two files used above the fold, and use font-display: swap so text is visible immediately.' },
      ] },

      { type: 'h2', text: 'Keep it fast after the fix' },
      { type: 'p', text: 'Performance tends to drift. A new marketing tag here, an unoptimised banner image there, and a fast site becomes a slow one within months. Agree on a simple performance budget, for example a maximum page weight or a target LCP for key templates, and check it regularly rather than once a year. Re-test after every significant release, and keep an eye on field data, which reflects the devices and networks your visitors really use.' },
      { type: 'p', text: 'Website Tester\'s Performance module reports TTFB, total page weight, render-blocking resources, image bytes and text compression, and the PageSpeed Insights module runs Google\'s Lighthouse for Core Web Vitals and improvement opportunities. Scheduled audits make it easier to notice when a page starts to slow down.' },
      { type: 'links', items: [
        { label: 'Performance module', to: '/modules/performance', text: 'TTFB, page weight, render-blocking resources, image bytes and compression.' },
        { label: 'Quick Check', to: '/tools/quick-check', text: 'Response time and page weight for any URL in seconds.' },
      ] },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    slug: 'seo-testing-guide',
    title: 'Complete SEO Testing Guide',
    subtitle: 'How to test crawlability, indexability, on-page signals and structured data before they cost you search traffic.',
    excerpt: 'Technical SEO problems are often invisible until rankings drop. This guide explains what to test, how to test it and how often.',
    category: 'SEO',
    tags: ['seo', 'robots.txt', 'sitemaps', 'structured data'],
    date: '2026-10-06',
    author: 'Website Tester Editorial Team',
    sample: true,
    blocks: [
      { type: 'p', text: 'SEO testing is the technical side of search optimisation: checking that search engines can reach your pages, understand them and are allowed to show them. It does not decide whether your content is the best answer to a query, but it makes sure good content is not held back by a configuration mistake. Many of the most damaging SEO problems, such as an accidental noindex or a canonical pointing at the wrong domain, are silent: the site looks perfectly normal to visitors.' },
      { type: 'figure', art: 'search', caption: 'Before a page can rank it must be crawled, indexed and understood. SEO testing checks each step.' },

      { type: 'h2', text: 'Crawlability: can search engines reach your pages?' },
      { type: 'p', text: 'Crawlers discover pages by following links and reading sitemaps, and they obey the rules in robots.txt. Start by reading your robots.txt file and confirming that it blocks only what you intend to block. Remember that robots.txt controls crawling, not indexing: a blocked URL can still appear in results if other sites link to it, and a crawler cannot see a noindex tag on a page it is not allowed to fetch.' },
      { type: 'code', lang: 'text', code: `User-agent: *
Disallow: /cart/
Disallow: /account/
Disallow: /search?

Sitemap: https://www.example.com/sitemap.xml` },
      { type: 'list', items: [
        'Check HTTP status codes: important pages should return 200, moved pages a single 301 to their new location, and removed pages 404 or 410.',
        'Look for redirect chains and loops, which waste crawl budget and slow visitors down.',
        'Confirm that the XML sitemap exists, lists only canonical, indexable URLs and is updated when content changes.',
        'Make sure important content and links are present in the HTML or are reliably rendered; content that only appears after user interaction may not be seen.',
        'Fix broken internal links, which create dead ends for both crawlers and people.',
      ] },

      { type: 'h2', text: 'Indexability: are pages allowed to appear?' },
      { type: 'p', text: 'A page can be crawlable but still excluded from results. The two main controls are the robots meta tag (or the equivalent X-Robots-Tag HTTP header) and the canonical tag. Check that public pages do not carry noindex, and that each canonical tag points at the preferred version of that page on the production domain.' },
      { type: 'code', lang: 'html', code: `<!-- Preferred URL for this content -->
<link rel="canonical" href="https://www.example.com/guides/seo-testing">

<!-- Only on pages that should stay out of search results -->
<meta name="robots" content="noindex">` },
      { type: 'p', text: 'Duplicate content is the other common issue. The same page reachable with and without a trailing slash, with tracking parameters, or on both www and non-www hostnames should resolve to one canonical URL, ideally through redirects as well as canonical tags.' },
      { type: 'callout', tone: 'info', title: 'Tip', text: 'Use your search engine\'s webmaster tools (such as Google Search Console) to inspect individual URLs. They show whether a page is indexed and which canonical the search engine actually selected, which is not always the one you declared.' },

      { type: 'h2', text: 'On-page signals' },
      { type: 'p', text: 'On-page checks look at the elements search engines and people use to understand a page. They are easy to automate across a whole site, which is useful because problems usually come from templates rather than individual pages.' },
      { type: 'table', head: ['Element', 'What to test'], rows: [
        ['Title tag', 'Present, unique per page, descriptive, and not truncated by excessive length.'],
        ['Meta description', 'Present and unique; it is not a ranking factor but often forms the search snippet.'],
        ['Headings', 'One clear main heading, with a logical structure underneath it.'],
        ['Image alt text', 'Meaningful images have descriptive alternative text; decorative images use an empty alt.'],
        ['Internal links', 'Descriptive anchor text and no orphan pages that nothing links to.'],
        ['Language and hreflang', 'Correct lang attribute and, for multilingual sites, consistent hreflang pairs.'],
      ] },

      { type: 'h2', text: 'Structured data and social previews' },
      { type: 'p', text: 'Structured data, usually written as JSON-LD using the schema.org vocabulary, helps search engines understand entities such as products, articles, organisations and events, and can make a page eligible for rich results. Test that it is valid, that it describes content actually visible on the page, and that required properties for the result type are present. Open Graph and X (Twitter) card tags do not affect rankings directly, but they control how links look when shared, so check that each important page has a title, description and image.' },

      { type: 'h2', text: 'Make SEO testing routine' },
      { type: 'p', text: 'SEO regressions usually arrive with releases: a new template drops the canonical tag, a migration changes URLs without redirects, or a CMS setting flips pages to noindex. Test before and after significant releases, re-check robots.txt and the sitemap after any infrastructure change, and run a full crawl on a schedule. Pair automated checks with periodic reviews of search performance data so that you notice when something has changed, not just whether a rule passed.' },
      { type: 'p', text: 'Website Tester\'s SEO module checks titles, meta descriptions, canonical and Open Graph tags, sitemap presence and image alt text. The Sitemap & Robots and Schema Validator tools look at crawl rules, sitemap freshness and structured data in more detail.' },
      { type: 'links', items: [
        { label: 'SEO module', to: '/modules/seo', text: 'Titles, meta descriptions, canonical, Open Graph, sitemap and alt text.' },
        { label: 'Sitemap & Robots', to: '/tools/sitemap-robots', text: 'robots.txt groups, sitemap freshness and indexing blockers.' },
        { label: 'Link Checker', to: '/tools/link-checker', text: 'Finds broken links and redirects on a page.' },
      ] },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    slug: 'website-security-testing-explained',
    title: 'Website Security Testing Explained',
    subtitle: 'The difference between configuration checks, vulnerability scanning and penetration testing, and the basics every site should get right.',
    excerpt: 'Security testing covers everything from checking HTTPS headers to a full penetration test. Here is how the main approaches differ and where to start.',
    category: 'Security',
    tags: ['security', 'https', 'security headers', 'owasp'],
    date: '2026-10-20',
    author: 'Website Tester Editorial Team',
    sample: true,
    blocks: [
      { type: 'p', text: '"Security testing" is used to describe very different activities, from looking at a few HTTP headers to a weeks-long engagement by specialist testers. Knowing which kind you are doing, and which you are not, matters: a clean result from a header check says nothing about whether your login form is vulnerable to injection. This article explains the main types of website security testing and the configuration basics that every site should get right.' },
      { type: 'figure', art: 'shield', caption: 'Security testing is layered: configuration checks, automated scanning, code review and manual penetration testing each catch different problems.' },

      { type: 'h2', text: 'The main types of security testing' },
      { type: 'table', head: ['Approach', 'What it does', 'What it finds'], rows: [
        ['Configuration checking', 'Inspects what a site exposes publicly: TLS, headers, cookies, reachable files.', 'Missing headers, weak TLS settings, exposed backups, leaked keys in page source.'],
        ['Vulnerability scanning', 'Automated tools probe the application with crafted requests.', 'Known vulnerable software versions and common flaws such as some injection and XSS cases.'],
        ['Code review and SAST', 'Analyses source code and dependencies, manually or with tools.', 'Insecure patterns, vulnerable dependencies, hard-coded secrets.'],
        ['Penetration testing', 'Skilled testers attempt to break in, within an agreed scope.', 'Logic flaws, chained issues and access-control problems that tools miss.'],
      ] },
      { type: 'p', text: 'These are complementary, not alternatives. The OWASP Top 10 is a widely used reference for the most critical web application risk categories, such as broken access control and injection, and most of those categories need scanning, code review or manual testing to assess properly. Configuration checks are the cheapest layer and the easiest to run continuously, so they are a sensible place to start, but they are only one layer.' },
      { type: 'callout', tone: 'warning', title: 'Only test what you own', text: 'Active scanning and penetration testing must only be carried out against systems you own or have written permission to test. Passive configuration checks read what any browser can already see, but the same principle of permission applies to anything more intrusive.' },

      { type: 'h2', text: 'HTTPS and TLS' },
      { type: 'p', text: 'Every page should be served over HTTPS with a valid certificate covering every hostname you use. Check the certificate chain is complete, the expiry date is not close (and that renewal is automated), and that outdated protocol versions such as TLS 1.0 and 1.1 are disabled. Plain HTTP requests should redirect to HTTPS, and pages should not load any resources over HTTP, which browsers block or flag as mixed content.' },

      { type: 'h2', text: 'Security headers' },
      { type: 'p', text: 'HTTP response headers let a site instruct the browser to apply extra protections. They are quick to check and, in most cases, straightforward to add at the web server or CDN.' },
      { type: 'code', lang: 'http', code: `Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: default-src 'self'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()` },
      { type: 'list', items: [
        'Strict-Transport-Security (HSTS) tells browsers to use HTTPS only for your domain for the given period.',
        'Content-Security-Policy restricts where scripts, styles and other resources may load from, reducing the impact of cross-site scripting. The frame-ancestors directive controls who may embed your pages; the older X-Frame-Options header does a similar job.',
        'X-Content-Type-Options: nosniff stops browsers guessing content types, which prevents some content-sniffing attacks.',
        'Referrer-Policy limits how much of your URLs is sent to other sites.',
        'Permissions-Policy disables powerful browser features that your site does not use.',
      ] },
      { type: 'callout', tone: 'info', title: 'Tip', text: 'Roll out a Content-Security-Policy with the Content-Security-Policy-Report-Only header first. Browsers report violations without blocking anything, so you can find legitimate scripts you forgot about before enforcing the policy.' },

      { type: 'h2', text: 'Cookies, exposed files and leaked secrets' },
      { type: 'p', text: 'Session cookies should be marked Secure (sent only over HTTPS), HttpOnly (not readable by JavaScript) and given an appropriate SameSite value to reduce cross-site request forgery risk. Next, check what is reachable that should not be: backup files, .env files, .git directories, database dumps, verbose error pages and forgotten admin tools are regularly found on live sites. Finally, inspect page source and JavaScript bundles for API keys or tokens. Anything shipped to the browser is public, so only publishable keys designed for client-side use belong there.' },
      { type: 'code', lang: 'http', code: `Set-Cookie: session=abc123; Path=/; Secure; HttpOnly; SameSite=Lax` },

      { type: 'h2', text: 'Where Website Tester fits' },
      { type: 'p', text: 'Website Tester performs configuration checking, not penetration testing or vulnerability scanning. Its Security module checks the SSL certificate, security headers, exposed sensitive paths and leaked secrets in page source; the Headers Inspector and SSL / TLS tools look at headers, CORS, cookie flags and the certificate chain in detail. That makes it useful for catching configuration drift between releases, but it does not test your application logic, and a clean report is not evidence that a site is free of vulnerabilities. For sites handling personal data or payments, plan for scanning, code review and periodic penetration testing as well.' },
      { type: 'links', items: [
        { label: 'Security module', to: '/modules/security', text: 'SSL, security headers, sensitive paths and leaked secrets.' },
        { label: 'Headers Inspector', to: '/tools/headers-inspector', text: 'Security headers, CORS settings and cookie flags.' },
        { label: 'SSL / TLS', to: '/tools/ssl-tls', text: 'Certificate chain, expiry, protocol, cipher and SANs.' },
      ] },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    slug: 'responsive-website-testing',
    title: 'What Is Responsive Website Testing?',
    subtitle: 'How to check that a site works across screen sizes, input methods and browsers, and which parts can be automated.',
    excerpt: 'Responsive testing checks that a site adapts to every screen and input method. Learn what to test, which tools help and where real devices still matter.',
    category: 'Testing practices',
    tags: ['responsive design', 'mobile', 'cross-browser', 'testing'],
    date: '2026-11-10',
    author: 'Website Tester Editorial Team',
    sample: true,
    blocks: [
      { type: 'p', text: 'A responsive website adapts its layout and behaviour to the device it is viewed on, from a small phone to a wide desktop monitor. Responsive testing is the practice of checking that this adaptation actually works: that content remains readable, controls remain usable and nothing important disappears or overflows at any size in between. Because a large share of web traffic comes from phones, a layout that only looks right on the designer\'s laptop is a real business risk.' },
      { type: 'figure', art: 'devices', caption: 'Responsive testing covers the full range of widths, not just a phone, a tablet and a desktop.' },

      { type: 'h2', text: 'The foundations: viewport and breakpoints' },
      { type: 'p', text: 'Responsive behaviour starts with the viewport meta tag. Without it, mobile browsers render the page at a desktop width and shrink it to fit, which makes text tiny. Layout changes are then driven by CSS media queries, container queries and flexible units.' },
      { type: 'code', lang: 'html', code: `<meta name="viewport" content="width=device-width, initial-scale=1">

<style>
  .grid { display: grid; gap: 1rem; grid-template-columns: 1fr; }
  @media (min-width: 48rem) {
    .grid { grid-template-columns: repeat(3, 1fr); }
  }
</style>` },
      { type: 'p', text: 'Breakpoints are where layouts change, but bugs often live between them. Test by slowly dragging the window from narrow to wide rather than only checking a few preset device sizes; awkward wrapping, overlapping elements and horizontal scrollbars tend to appear at widths nobody chose deliberately.' },

      { type: 'h2', text: 'What to check' },
      { type: 'list', items: [
        'No horizontal scrolling at any width, apart from deliberate elements such as data tables in a scroll container.',
        'Text remains readable without zooming, and the page still works when the user zooms to 200%.',
        'Images and video scale within their containers and are not needlessly large on small screens.',
        'Navigation works on touch: menus open and close, dropdowns do not rely on hover, and sticky headers do not cover too much of a small screen.',
        'Touch targets are big enough and far enough apart. WCAG 2.2 level AA asks for targets of at least 24 by 24 CSS pixels, or enough spacing around smaller ones.',
        'Forms use appropriate input types (email, tel, number) so mobile keyboards match the field, and labels stay visible.',
        'Both portrait and landscape orientations work, and content is not locked to one orientation without good reason.',
      ] },
      { type: 'callout', tone: 'info', title: 'Tip', text: 'Test with real content, not the tidy sample text from the design file. Long product names, translated strings and user-generated content are what break layouts in production.' },

      { type: 'h2', text: 'How to test: emulators, real devices and browsers' },
      { type: 'steps', items: [
        { title: 'Browser developer tools', text: 'Device emulation in Chrome, Firefox and Safari developer tools is the fastest way to check widths, pixel densities and touch events while you build.' },
        { title: 'Real devices', text: 'Emulation does not reproduce real hardware performance, on-screen keyboards, browser toolbars that change the viewport height, or the feel of tapping with a finger. Keep a few real phones and tablets for final checks.' },
        { title: 'Several browser engines', text: 'Chrome, Firefox and Safari use different rendering engines (Blink, Gecko and WebKit). Safari on iOS behaves differently from desktop browsers in places, so include it in your test matrix.' },
        { title: 'Automated visual checks', text: 'Screenshot comparison tools can render pages at several widths and flag visual changes between releases, which helps catch regressions that nobody looked for.' },
      ] },

      { type: 'h2', text: 'Building a sensible test matrix' },
      { type: 'p', text: 'You cannot test every combination of device and browser, so choose deliberately. Use your analytics to find the browsers, operating systems and screen widths your visitors actually use, cover the most common ones on every release, and rotate through less common ones periodically. Prioritise key journeys such as sign-up, checkout and contact forms over static pages, and record what was tested so the next person does not start from scratch.' },
      { type: 'p', text: 'It also helps to agree what "working" means at each size. A mobile layout does not need to match the desktop one, but it should offer the same essential content and actions. Write down the expected behaviour for navigation, tables, carousels and forms at small widths, so that testers can report a genuine defect rather than a difference of opinion about design.' },

      { type: 'h2', text: 'Where Website Tester fits' },
      { type: 'p', text: 'Website Tester covers a few responsive-related checks, not full responsive testing. The optional Live browser module runs headless Chromium and checks mobile tap-target sizes, alongside JavaScript errors and Core Web Vitals, and the Visual & design module looks at sticky header behaviour. It does not test layouts across multiple viewports or browsers, and it does not take screenshots for visual regression comparison, so pair it with the manual and cross-browser testing described above.' },
      { type: 'links', items: [
        { label: 'Live browser module', to: '/modules/browser', text: 'Headless Chromium: JavaScript errors, Web Vitals and mobile tap targets.' },
        { label: 'Accessibility module', to: '/modules/accessibility', text: 'Alt text, form labels, document language and heading structure.' },
      ] },
    ],
  },
];
