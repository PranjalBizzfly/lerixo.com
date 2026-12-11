// Long-form explainer copy for each audit module, keyed by the slugs in catalog.ts MODULES.
// Only describes what catalog.ts, docs.ts and the landing page state. Example findings are illustrative.

export type ModuleDetail = {
  whatItDoes: string;
  howItWorks: { title: string; text: string }[];
  technologies: { name: string; role: string; status: 'built-in' | 'optional' | 'requires-key' }[];
  features: { title: string; text: string }[];
  benefits: string[];
  useCase: { who: string; scenario: string };
  output: {
    summary: string;
    example: {
      title: string;
      severity: 'critical' | 'major' | 'warning' | 'notice' | 'suggestion';
      where: string;
      fix: string;
    };
  };
};

const STATIC_PARSER = {
  name: 'Static HTML parser',
  role: 'Fetches and parses page HTML without launching a browser',
  status: 'built-in' as const,
};

const HEADERS = {
  name: 'HTTP response headers',
  role: 'Reads the headers your server returns with each page',
  status: 'built-in' as const,
};

export const MODULE_DETAILS: Record<string, ModuleDetail> = {
  performance: {
    whatItDoes: 'Looks at how heavy and how quick to respond your pages are. It flags slow server responses, oversized pages, render-blocking resources, heavy images and missing text compression.',
    howItWorks: [
      { title: 'Request the page', text: 'Each audited URL is requested and the server response time is recorded.' },
      { title: 'Read the response', text: 'Response headers are checked for text compression.' },
      { title: 'Parse the HTML', text: 'Scripts, stylesheets and images referenced by the page are identified.' },
      { title: 'Report', text: 'Weight, blocking resources and image bytes are turned into findings, each with a severity level.' },
    ],
    technologies: [
      STATIC_PARSER,
      HEADERS,
    ],
    features: [
      { title: 'Time to first byte', text: 'Spots pages where the server is slow to start responding.' },
      { title: 'Total page weight', text: 'Shows how much a visitor has to download for each page.' },
      { title: 'Render-blocking resources', text: 'Lists scripts and styles that can delay the page from first appearing on screen.' },
      { title: 'Image bytes', text: 'Highlights pages where images make up a large share of the weight.' },
      { title: 'Text compression', text: 'Checks whether HTML, CSS and JS are served compressed.' },
    ],
    benefits: [
      'Find the heaviest pages in seconds instead of opening dev tools page by page.',
      'Catch performance regressions before visitors notice them.',
      'Give developers a concrete list of resources to trim or load later.',
    ],
    useCase: {
      who: 'Agency developer',
      scenario: 'Before handing over a new marketing site, they run an audit and find a hero image and two blocking scripts adding weight to every page.',
    },
    output: {
      summary: 'Findings per page covering response time, page weight, blocking resources, image bytes and compression.',
      example: {
        title: 'Text compression not enabled',
        severity: 'major',
        where: 'https://example.com/ (HTML, CSS and JS responses)',
        fix: 'Enable gzip or Brotli compression for text responses in your server or CDN settings.',
      },
    },
  },

  seo: {
    whatItDoes: 'Checks the on-page basics search engines and social networks rely on. It reviews titles, meta descriptions, canonical and Open Graph tags, sitemap presence and image alt text.',
    howItWorks: [
      { title: 'Fetch the HTML', text: 'Each audited page is downloaded and parsed.' },
      { title: 'Read the head', text: 'The <title>, meta description, canonical and Open Graph tags are read.' },
      { title: 'Check the site', text: 'The site is checked for a sitemap.' },
      { title: 'Report', text: 'Missing or problematic tags become findings with the page they came from.' },
    ],
    technologies: [STATIC_PARSER],
    features: [
      { title: 'Page titles', text: 'Flags missing or empty <title> elements.' },
      { title: 'Meta descriptions', text: 'Finds pages without a meta description.' },
      { title: 'Canonical tags', text: 'Checks that pages declare a canonical URL.' },
      { title: 'Open Graph tags', text: 'Checks the tags used when a page is shared on social networks.' },
      { title: 'Sitemap and alt text', text: 'Confirms a sitemap is present and images carry alt text.' },
    ],
    benefits: [
      'Review on-page SEO basics across many pages in one run.',
      'Fix gaps before they affect how pages appear in search and social shares.',
      'Hand developers the exact page and tag that needs attention.',
    ],
    useCase: {
      who: 'Content marketer',
      scenario: 'After a batch of new blog posts goes live, they audit the site and find several posts published without meta descriptions or Open Graph images.',
    },
    output: {
      summary: 'Per-page findings for titles, descriptions, canonical and Open Graph tags, plus sitemap and alt-text checks.',
      example: {
        title: 'Missing meta description',
        severity: 'warning',
        where: 'https://example.com/blog/spring-update',
        fix: 'Add a <meta name="description"> tag with a short, unique summary of the page.',
      },
    },
  },

  accessibility: {
    whatItDoes: 'Checks a set of WCAG basics in your page markup: image alternative text, form labels, document language and heading structure. It is a quick first pass, not a full WCAG conformance audit.',
    howItWorks: [
      { title: 'Fetch the HTML', text: 'Each audited page is downloaded and parsed.' },
      { title: 'Inspect elements', text: 'Images, form fields, the <html> lang attribute and headings are checked.' },
      { title: 'Compare to basics', text: 'Markup is compared against common WCAG basics.' },
      { title: 'Report', text: 'Gaps become findings that point to the page and element.' },
    ],
    technologies: [STATIC_PARSER],
    features: [
      { title: 'Image alternative text', text: 'Finds images with no alt attribute.' },
      { title: 'Form field labels', text: 'Flags inputs that have no associated label.' },
      { title: 'Document language', text: 'Checks that the page declares its language.' },
      { title: 'Heading structure', text: 'Highlights pages with a confusing or missing heading outline.' },
    ],
    benefits: [
      'Catch common accessibility gaps without a manual review of every page.',
      'Improve the experience for screen-reader and keyboard users.',
      'Give developers specific elements to fix rather than general advice.',
    ],
    useCase: {
      who: 'Product team',
      scenario: 'Ahead of a redesign launch, they audit the staging site and find a signup form whose fields have no labels.',
    },
    output: {
      summary: 'Findings for missing alt text, unlabelled form fields, missing document language and heading-structure issues.',
      example: {
        title: 'Form field without a label',
        severity: 'major',
        where: 'https://example.com/contact (input name="email")',
        fix: 'Add a <label for="..."> that matches the input id, or an aria-label if a visible label is not possible.',
      },
    },
  },

  grammar: {
    whatItDoes: 'Reads the visible text on your pages and flags writing slips: spelling mistakes, double spaces, weak calls to action and leftover lorem ipsum placeholder text.',
    howItWorks: [
      { title: 'Fetch the HTML', text: 'Each audited page is downloaded and parsed.' },
      { title: 'Extract the text', text: 'Visible text and button or link labels are pulled from the markup.' },
      { title: 'Check the copy', text: 'Text is checked for typos, double spaces, weak CTAs and placeholder text.' },
      { title: 'Report', text: 'Each slip becomes a finding with the page and the text snippet.' },
    ],
    technologies: [STATIC_PARSER],
    features: [
      { title: 'Spelling mistakes', text: 'Flags likely typos in page copy.' },
      { title: 'Double spaces', text: 'Catches stray double spaces between words.' },
      { title: 'Weak calls to action', text: 'Points out vague button and link labels.' },
      { title: 'Leftover lorem ipsum', text: 'Finds placeholder text that slipped into production.' },
    ],
    benefits: [
      'Proofread every audited page without reading each one by hand.',
      'Avoid embarrassing typos and placeholder text on live pages.',
      'Show writers and developers exactly which snippet to change.',
    ],
    useCase: {
      who: 'Freelance web designer',
      scenario: 'Before a client launch, they run an audit and find lorem ipsum still sitting in a footer column on the About page.',
    },
    output: {
      summary: 'Findings listing the page and text snippet for each typo, double space, weak CTA or placeholder.',
      example: {
        title: 'Placeholder text found',
        severity: 'major',
        where: 'https://example.com/about (footer)',
        fix: 'Replace the lorem ipsum paragraph with real copy or remove the block.',
      },
    },
  },

  content: {
    whatItDoes: 'Checks that your content is consistent across the site. It flags mixed UK and US spelling, duplicate page titles, inconsistent brand name casing and mixed date formats.',
    howItWorks: [
      { title: 'Fetch the pages', text: 'Each audited page is downloaded and parsed.' },
      { title: 'Collect content', text: 'Titles, body text, brand mentions and dates are gathered.' },
      { title: 'Compare across pages', text: 'Pages are compared with each other to find inconsistencies.' },
      { title: 'Report', text: 'Inconsistencies become findings with examples from each page.' },
    ],
    technologies: [STATIC_PARSER],
    features: [
      { title: 'UK / US spelling', text: 'Spots sites that mix both spellings, such as colour and color.' },
      { title: 'Duplicate page titles', text: 'Finds pages that share the same title.' },
      { title: 'Brand name casing', text: 'Catches your brand written in different cases.' },
      { title: 'Date formats', text: 'Flags dates written in more than one format.' },
    ],
    benefits: [
      'Spot site-wide inconsistencies that are hard to see page by page.',
      'Keep your voice and brand presentation consistent.',
      'Give editors a clear list of pages to tidy up.',
    ],
    useCase: {
      who: 'Marketing manager',
      scenario: 'After several writers contribute to a site, an audit shows the brand name written three different ways and a mix of UK and US spelling.',
    },
    output: {
      summary: 'Site-level findings with examples of each inconsistency and the pages where it appears.',
      example: {
        title: 'Duplicate page title',
        severity: 'warning',
        where: 'https://example.com/services and https://example.com/pricing',
        fix: 'Give each page a unique, descriptive <title> that reflects its content.',
      },
    },
  },

  functional: {
    whatItDoes: 'Checks that key interactive parts of your pages are set up correctly. It flags broken calls to action, missing legal links and email fields that are not marked as type="email".',
    howItWorks: [
      { title: 'Fetch the HTML', text: 'Each audited page is downloaded and parsed.' },
      { title: 'Find CTAs and forms', text: 'Buttons, call-to-action links and form fields are located.' },
      { title: 'Check setup', text: 'CTAs, legal links and email inputs are checked against the expected setup.' },
      { title: 'Report', text: 'Problems become findings with the page and element.' },
    ],
    technologies: [STATIC_PARSER],
    features: [
      { title: 'Broken calls to action', text: 'Finds CTAs that do not lead anywhere useful.' },
      { title: 'Missing legal links', text: 'Checks for links such as privacy and terms pages.' },
      { title: 'Email field types', text: 'Flags email inputs without type="email", which affects mobile keyboards and validation.' },
    ],
    benefits: [
      'Catch broken conversion paths without clicking through every page.',
      'Make forms easier to fill in for mobile visitors.',
      'Point developers to the exact element that needs a fix.',
    ],
    useCase: {
      who: 'E-commerce owner',
      scenario: 'After a theme update, an audit shows the main "Get a quote" button on the homepage no longer links anywhere.',
    },
    output: {
      summary: 'Findings for broken CTAs, missing legal links and incorrectly typed email fields, each tied to a page.',
      example: {
        title: 'Email field without type="email"',
        severity: 'notice',
        where: 'https://example.com/newsletter (input name="email")',
        fix: 'Set type="email" on the input so browsers show the right keyboard and basic validation.',
      },
    },
  },

  visual: {
    whatItDoes: 'Checks design details that affect how your site looks and behaves. It flags clickable elements that are not real buttons or links, favicon sizes, sticky header behaviour and dark-mode support.',
    howItWorks: [
      { title: 'Fetch the HTML', text: 'Each audited page is downloaded and parsed.' },
      { title: 'Inspect markup', text: 'Clickable elements, favicon links, header markup and styles are examined.' },
      { title: 'Check details', text: 'Each item is checked against common design best practice.' },
      { title: 'Report', text: 'Issues become findings with the page and element.' },
    ],
    technologies: [STATIC_PARSER],
    features: [
      { title: 'Clickable non-buttons', text: 'Finds clickable elements that are not buttons or links.' },
      { title: 'Favicon sizes', text: 'Checks which favicon sizes the site provides.' },
      { title: 'Sticky header behaviour', text: 'Looks at how the site header is set up to stick on scroll.' },
      { title: 'Dark-mode support', text: 'Checks whether the site declares dark-mode support.' },
    ],
    benefits: [
      'Spot design and markup details that are easy to miss in review.',
      'Improve polish and usability across devices.',
      'Give developers specific elements to update.',
    ],
    useCase: {
      who: 'UI designer',
      scenario: 'Reviewing a developer handoff, they find a card component made clickable with a div instead of a link.',
    },
    output: {
      summary: 'Findings for clickable non-buttons, favicon sizes, sticky header setup and dark-mode support.',
      example: {
        title: 'Clickable element is not a button or link',
        severity: 'warning',
        where: 'https://example.com/ (div.card with click handler)',
        fix: 'Use a <button> or <a href> so the element can be reached with the keyboard and is announced correctly by screen readers.',
      },
    },
  },

  tracking: {
    whatItDoes: 'Checks that your analytics and marketing tags are installed and match the IDs you expect. It looks for Google Tag Manager, GA4, Meta Pixel, Microsoft Clarity, Tawk and Hotjar.',
    howItWorks: [
      { title: 'Fetch the HTML', text: 'Each audited page is downloaded and parsed.' },
      { title: 'Detect tags', text: 'Snippets for supported trackers are identified in the page source.' },
      { title: 'Compare IDs', text: 'Detected IDs are compared with your expected configuration.' },
      { title: 'Report', text: 'Missing tags or mismatched IDs become findings.' },
    ],
    technologies: [STATIC_PARSER],
    features: [
      { title: 'Google Tag Manager and GA4', text: 'Detects GTM containers and GA4 tags.' },
      { title: 'Meta Pixel', text: 'Detects the Meta Pixel snippet.' },
      { title: 'Clarity, Tawk and Hotjar', text: 'Detects these session-recording, chat and heatmap tools.' },
      { title: 'ID matching', text: 'Confirms IDs match your expected configuration.' },
    ],
    benefits: [
      'Confirm tracking is in place on every audited page in one run.',
      'Avoid gaps in reporting caused by missing or wrong IDs.',
      'Tell developers exactly which page is missing which tag.',
    ],
    useCase: {
      who: 'Performance marketer',
      scenario: 'After a site migration, an audit shows the landing pages carry an old GA4 measurement ID that does not match the expected one.',
    },
    output: {
      summary: 'Per-page findings listing which trackers were found and whether their IDs match.',
      example: {
        title: 'Tracking ID does not match expected configuration',
        severity: 'major',
        where: 'https://example.com/landing/offer (Google Analytics 4)',
        fix: 'Update the tag to use the expected measurement ID, or update your expected configuration if the change is intentional.',
      },
    },
  },

  customSearch: {
    whatItDoes: 'Checks that the details you expect actually appear on your site: your real contact email, phone number, postal address, social profile links and a current footer year. You can also add your own regex rules.',
    howItWorks: [
      { title: 'Set expectations', text: 'Provide your contact details, socials and any custom regex rules.' },
      { title: 'Fetch the pages', text: 'Each audited page is downloaded and parsed.' },
      { title: 'Search the content', text: 'Page content is searched for your details and patterns.' },
      { title: 'Report', text: 'Missing or unexpected matches become findings per page.' },
    ],
    technologies: [STATIC_PARSER],
    features: [
      { title: 'Contact details', text: 'Confirms your email, phone number and postal address are present.' },
      { title: 'Social profile links', text: 'Checks that links to your social profiles appear.' },
      { title: 'Footer copyright year', text: 'Flags an out-of-date copyright year.' },
      { title: 'Custom regex rules', text: 'Search for any pattern you define, such as an old phone number.' },
    ],
    benefits: [
      'Verify contact details across the site without reading every footer.',
      'Catch outdated details such as an old phone number or last year in the footer.',
      'Turn one-off content checks into repeatable rules.',
    ],
    useCase: {
      who: 'Business owner',
      scenario: 'After moving offices, they add a regex rule for the old phone number and an audit finds it still on two service pages.',
    },
    output: {
      summary: 'Per-page findings for missing contact details, social links, footer year and custom rule matches.',
      example: {
        title: 'Footer copyright year is out of date',
        severity: 'suggestion',
        where: 'https://example.com/ (footer)',
        fix: 'Update the year in the footer, or generate it from the current date in your template.',
      },
    },
  },

  technical: {
    whatItDoes: 'Checks general technical hygiene in your markup and responses. It flags unsafe target="_blank" links, deprecated HTML tags, mixed content and response header issues.',
    howItWorks: [
      { title: 'Request the page', text: 'Each audited URL is requested and its response headers are read.' },
      { title: 'Parse the HTML', text: 'Links, tags and resource URLs are extracted from the markup.' },
      { title: 'Check hygiene', text: 'Links, tags, resource protocols and headers are checked.' },
      { title: 'Report', text: 'Issues become findings with the page and element.' },
    ],
    technologies: [STATIC_PARSER, HEADERS],
    features: [
      { title: 'Unsafe target="_blank"', text: 'Finds new-tab links without rel="noopener".' },
      { title: 'Deprecated HTML tags', text: 'Flags obsolete tags still in the markup.' },
      { title: 'Mixed content', text: 'Finds HTTP resources loaded on HTTPS pages.' },
      { title: 'Response headers', text: 'Reviews the headers returned with each page.' },
    ],
    benefits: [
      'Clean up technical debt that is easy to overlook in code review.',
      'Avoid browser warnings caused by mixed content.',
      'Give developers precise elements and headers to change.',
    ],
    useCase: {
      who: 'In-house developer',
      scenario: 'After moving a site to HTTPS, an audit finds a few images still loaded over HTTP on older blog posts.',
    },
    output: {
      summary: 'Findings for unsafe links, deprecated tags, mixed content and header issues, each tied to a page.',
      example: {
        title: 'Mixed content: image loaded over HTTP',
        severity: 'major',
        where: 'https://example.com/blog/2019-review (img src="http://...")',
        fix: 'Change the resource URL to HTTPS, or use a relative URL served from your own domain.',
      },
    },
  },

  security: {
    whatItDoes: 'Checks common security basics on your site: the SSL certificate, security headers, sensitive paths that should not be public and secrets leaked in page source. It is a basic check, not a penetration test.',
    howItWorks: [
      { title: 'Connect over HTTPS', text: 'The SSL certificate presented by your site is inspected.' },
      { title: 'Read headers', text: 'Response headers are checked for common security headers.' },
      { title: 'Test known paths', text: 'Paths that often hold sensitive files are requested to see if they are exposed.' },
      { title: 'Scan source', text: 'Page source is checked for leaked secrets, then findings are reported.' },
    ],
    technologies: [
      { name: 'TLS certificate inspection', role: 'Reads the certificate your site presents', status: 'built-in' },
      HEADERS,
      STATIC_PARSER,
    ],
    features: [
      { title: 'SSL certificate', text: 'Checks the certificate your site serves.' },
      { title: 'Security headers', text: 'Flags missing common security headers.' },
      { title: 'Exposed sensitive paths', text: 'Finds sensitive paths that respond publicly.' },
      { title: 'Leaked secrets', text: 'Looks for secrets left in page source.' },
    ],
    benefits: [
      'Catch common security oversights in minutes instead of through a manual review.',
      'Reduce the chance of leaking keys or sensitive files.',
      'Give developers specific headers, paths and snippets to address.',
    ],
    useCase: {
      who: 'Agency technical lead',
      scenario: 'During a monthly check of client sites, an audit flags one site serving pages without common security headers.',
    },
    output: {
      summary: 'Findings for certificate, header, exposed path and leaked secret issues.',
      example: {
        title: 'Missing Strict-Transport-Security header',
        severity: 'warning',
        where: 'https://example.com/ (response headers)',
        fix: 'Add a Strict-Transport-Security header in your server or CDN configuration once HTTPS works on all subdomains you include.',
      },
    },
  },

  brand: {
    whatItDoes: 'Checks that your primary colour, secondary colour and brand font appear on every audited page, so off-brand landing pages and stale templates get caught.',
    howItWorks: [
      { title: 'Set brand rules', text: 'Provide your primary and secondary hex colours and brand font.' },
      { title: 'Fetch the pages', text: 'Each audited page and its styles are read.' },
      { title: 'Compare', text: 'Each page is checked for your colours and font.' },
      { title: 'Report', text: 'Pages missing a brand element become findings.' },
    ],
    technologies: [STATIC_PARSER],
    features: [
      { title: 'Primary brand colour', text: 'Checks your primary hex colour is used.' },
      { title: 'Secondary brand colour', text: 'Checks your secondary hex colour is used.' },
      { title: 'Brand font', text: 'Checks your brand font is present on every audited page.' },
    ],
    benefits: [
      'Spot off-brand pages without reviewing each one visually.',
      'Keep campaign and legacy pages in line with your design system.',
      'Show developers which templates are missing brand styles.',
    ],
    useCase: {
      who: 'Brand manager',
      scenario: 'An audit reveals an old campaign landing page still using a previous font instead of the current brand font.',
    },
    output: {
      summary: 'Per-page findings showing which brand colours or font were not found.',
      example: {
        title: 'Brand font not found on page',
        severity: 'notice',
        where: 'https://example.com/promo/summer',
        fix: 'Load the brand font in this template and apply it using the family name from your CSS.',
      },
    },
  },

  browser: {
    whatItDoes: 'Loads your pages in a real headless browser to see what a visitor\'s browser sees. It reports JavaScript console errors, Core Web Vitals measured in the browser and mobile tap-target sizes. It is optional and off by default.',
    howItWorks: [
      { title: 'Turn it on', text: 'Enable Live browser in the module list when starting an audit.' },
      { title: 'Load the page', text: 'Each page is opened in headless Chromium via Playwright.' },
      { title: 'Observe', text: 'Console errors, Web Vitals and tap targets are captured.' },
      { title: 'Report', text: 'Results become findings. Expect these audits to take longer than static ones.' },
    ],
    technologies: [
      { name: 'Playwright (headless Chromium)', role: 'Loads and runs each page in a real browser', status: 'optional' },
    ],
    features: [
      { title: 'JavaScript console errors', text: 'Captures errors thrown while the page runs.' },
      { title: 'Core Web Vitals', text: 'Measures Web Vitals in a real browser.' },
      { title: 'Mobile tap targets', text: 'Flags tap targets that are too small on mobile.' },
      { title: 'JavaScript-rendered content', text: 'Sees content that only appears after scripts run.' },
    ],
    benefits: [
      'Catch runtime errors that static checks cannot see.',
      'Check JavaScript-heavy sites and single-page apps properly.',
      'Give developers the actual console errors to debug.',
    ],
    useCase: {
      who: 'Front-end developer',
      scenario: 'Their single-page app looks fine in the static audit, so they enable Live browser and find a console error on the checkout page.',
    },
    output: {
      summary: 'Findings for console errors, browser-measured Web Vitals and small mobile tap targets.',
      example: {
        title: 'JavaScript error in console',
        severity: 'major',
        where: 'https://example.com/checkout (console)',
        fix: 'Reproduce the error in your browser dev tools, then fix the script that throws it.',
      },
    },
  },

  dns: {
    whatItDoes: 'Checks your domain\'s DNS and email authentication: A, MX and NS records, plus SPF, DMARC and DKIM. Missing or weak email authentication makes spoofing easier and makes it harder for your email to reach inboxes.',
    howItWorks: [
      { title: 'Read the domain', text: 'The domain is taken from the audited site.' },
      { title: 'Look up records', text: 'DNS lookups fetch A, MX, NS and TXT-based email records.' },
      { title: 'Check email auth', text: 'SPF, DMARC and DKIM records are checked for presence.' },
      { title: 'Report', text: 'Missing or problematic records become findings.' },
    ],
    technologies: [
      { name: 'DNS lookups', role: 'Queries public DNS for your domain\'s records', status: 'built-in' },
    ],
    features: [
      { title: 'A records', text: 'Confirms your domain resolves to a server address.' },
      { title: 'MX records', text: 'Checks mail servers are configured.' },
      { title: 'NS records', text: 'Lists the name servers for your domain.' },
      { title: 'SPF, DMARC and DKIM', text: 'Checks the records that protect your domain against spoofing.' },
    ],
    benefits: [
      'Check DNS and email auth without running lookup commands by hand.',
      'Reduce spoofing risk and help more of your email reach inboxes.',
      'Give whoever manages DNS a clear record to add or fix.',
    ],
    useCase: {
      who: 'IT administrator',
      scenario: 'Customers report emails landing in spam, and an audit shows the domain has no DMARC record.',
    },
    output: {
      summary: 'Domain-level findings for DNS records and SPF, DMARC and DKIM setup.',
      example: {
        title: 'No DMARC record found',
        severity: 'critical',
        where: '_dmarc.example.com (TXT)',
        fix: 'Publish a DMARC TXT record on _dmarc.yourdomain, starting with a monitoring policy and a report address you control.',
      },
    },
  },

  gtmetrix: {
    whatItDoes: 'Runs your page through GTmetrix and brings back its Lighthouse performance score and Web Vitals: LCP, FCP, TBT and CLS. It needs your own GTmetrix API key and is off by default.',
    howItWorks: [
      { title: 'Add your key', text: 'Provide your GTmetrix API key and enable the module.' },
      { title: 'Request a test', text: 'The page is submitted to GTmetrix via its API.' },
      { title: 'Collect results', text: 'The Lighthouse performance score and Web Vitals are returned.' },
      { title: 'Report', text: 'Results are shown in the audit alongside other findings.' },
    ],
    technologies: [
      { name: 'GTmetrix API', role: 'Runs the Lighthouse test and returns the results', status: 'requires-key' },
    ],
    features: [
      { title: 'Lighthouse performance score', text: 'The overall performance score from the GTmetrix run.' },
      { title: 'Largest Contentful Paint', text: 'How long the main content takes to appear.' },
      { title: 'First Contentful Paint', text: 'When the first content appears on screen.' },
      { title: 'Total Blocking Time', text: 'How long the browser\'s main thread is blocked, so the page cannot respond to input.' },
      { title: 'Cumulative Layout Shift', text: 'How much the layout moves while loading.' },
    ],
    benefits: [
      'See GTmetrix results next to your other findings instead of in another tab.',
      'Track Lighthouse performance alongside the rest of your audit.',
      'Give developers standard Web Vitals to work against.',
    ],
    useCase: {
      who: 'Agency already using GTmetrix',
      scenario: 'They add their GTmetrix API key so each client audit includes Lighthouse performance and Web Vitals in the same report.',
    },
    output: {
      summary: 'A Lighthouse performance score plus LCP, FCP, TBT and CLS values from GTmetrix.',
      example: {
        title: 'Largest Contentful Paint is slow',
        severity: 'warning',
        where: 'https://example.com/ (GTmetrix run)',
        fix: 'Optimise the largest element visible without scrolling, for example by compressing the hero image and loading it early.',
      },
    },
  },

  pagespeed: {
    whatItDoes: 'Brings in Google\'s own Lighthouse run via PageSpeed Insights. It reports Core Web Vitals and the improvement opportunities Google suggests for the page.',
    howItWorks: [
      { title: 'Submit the URL', text: 'The page is sent to Google PageSpeed Insights.' },
      { title: 'Google runs Lighthouse', text: 'Google runs Lighthouse against the page.' },
      { title: 'Collect results', text: 'Core Web Vitals and improvement opportunities are returned.' },
      { title: 'Report', text: 'Results appear in the audit alongside other findings.' },
    ],
    technologies: [
      { name: 'Google PageSpeed Insights / Lighthouse', role: 'Google runs Lighthouse and returns the results', status: 'built-in' },
    ],
    features: [
      { title: 'Lighthouse run by Google', text: 'Results come from Google\'s own Lighthouse run.' },
      { title: 'Core Web Vitals', text: 'See the Web Vitals Google reports for the page.' },
      { title: 'Improvement opportunities', text: 'The opportunities Lighthouse suggests for the page.' },
    ],
    benefits: [
      'Get Google\'s view of your page without leaving your audit.',
      'Compare Google\'s results with your other performance findings.',
      'Give developers Lighthouse opportunities they can act on.',
    ],
    useCase: {
      who: 'SEO consultant',
      scenario: 'They include PageSpeed Insights in a client audit so Core Web Vitals sit in the same report as the SEO findings.',
    },
    output: {
      summary: 'Core Web Vitals and Lighthouse improvement opportunities from Google PageSpeed Insights.',
      example: {
        title: 'Opportunity: reduce unused JavaScript',
        severity: 'notice',
        where: 'https://example.com/ (PageSpeed Insights)',
        fix: 'Remove scripts the page does not need on first load, or load them later.',
      },
    },
  },

  wordpress: {
    whatItDoes: 'Runs WordPress-specific checks when WordPress is detected. It looks for exposed wp-config backups, WordPress version disclosure, xmlrpc.php exposure and REST API user enumeration.',
    howItWorks: [
      { title: 'Detect WordPress', text: 'The module only runs when the site is detected as WordPress.' },
      { title: 'Check known paths', text: 'WordPress paths such as xmlrpc.php and the REST API are requested.' },
      { title: 'Check disclosure', text: 'Pages are checked for a visible WordPress version.' },
      { title: 'Report', text: 'Issues become findings. Non-WordPress sites show none.' },
    ],
    technologies: [STATIC_PARSER, HEADERS],
    features: [
      { title: 'wp-config backups', text: 'Finds backup copies of wp-config that are publicly reachable.' },
      { title: 'Version disclosure', text: 'Flags pages that reveal your WordPress version.' },
      { title: 'xmlrpc.php exposure', text: 'Checks whether xmlrpc.php is reachable.' },
      { title: 'REST user enumeration', text: 'Checks whether the REST API lists user accounts.' },
    ],
    benefits: [
      'Check common WordPress weak spots without a manual review.',
      'Reduce what attackers can learn about your site.',
      'Give developers specific files and endpoints to lock down.',
    ],
    useCase: {
      who: 'WordPress agency',
      scenario: 'Auditing a newly inherited client site, they find a wp-config backup file left in the web root.',
    },
    output: {
      summary: 'WordPress-specific findings, only produced when WordPress is detected.',
      example: {
        title: 'REST API exposes user list',
        severity: 'warning',
        where: 'https://example.com/wp-json/wp/v2/users',
        fix: 'Restrict the users endpoint to authenticated requests, for example with a security plugin or a small filter.',
      },
    },
  },

  nextjs: {
    whatItDoes: 'Runs Next.js-specific checks when Next.js is detected. It looks for a development build served in production, exposed source maps and images that bypass next/image.',
    howItWorks: [
      { title: 'Detect Next.js', text: 'The module only runs when the site is detected as Next.js.' },
      { title: 'Inspect the build', text: 'Page markup and scripts are checked for signs of a development build.' },
      { title: 'Check assets', text: 'Source maps and image markup are examined.' },
      { title: 'Report', text: 'Issues become findings. Non-Next.js sites show none.' },
    ],
    technologies: [STATIC_PARSER],
    features: [
      { title: 'Development build in production', text: 'Flags a dev build served to visitors.' },
      { title: 'Exposed source maps', text: 'Finds source maps that are publicly reachable.' },
      { title: 'Images bypassing next/image', text: 'Spots images not using the next/image component.' },
    ],
    benefits: [
      'Catch Next.js deployment mistakes right after a release.',
      'Avoid exposing source code and shipping slower dev builds.',
      'Point developers to framework-specific fixes.',
    ],
    useCase: {
      who: 'Startup engineering team',
      scenario: 'After a rushed deploy, an audit shows production is serving public source maps.',
    },
    output: {
      summary: 'Next.js-specific findings, only produced when Next.js is detected.',
      example: {
        title: 'Source maps publicly accessible',
        severity: 'major',
        where: 'https://example.com/_next/static/chunks/ (.map files)',
        fix: 'Disable browser source maps for production builds, or block public access to .map files.',
      },
    },
  },

  hostedPlatform: {
    whatItDoes: 'Runs checks for sites on Shopify, Wix, Squarespace and Webflow. It checks whether the platform default address is still reachable, whether the canonical points at your domain and whether a password wall was left on.',
    howItWorks: [
      { title: 'Detect the platform', text: 'The module only runs on Shopify, Wix, Squarespace and Webflow sites.' },
      { title: 'Check the default address', text: 'The platform default address is checked for reachability.' },
      { title: 'Read the canonical', text: 'The canonical tag is compared with your domain.' },
      { title: 'Report', text: 'Issues such as a password wall left on become findings.' },
    ],
    technologies: [STATIC_PARSER],
    features: [
      { title: 'Platform default address', text: 'Flags when the platform default address is still reachable.' },
      { title: 'Canonical domain', text: 'Checks that the canonical points at your own domain.' },
      { title: 'Password wall', text: 'Catches a password page left switched on.' },
    ],
    benefits: [
      'Catch common launch mistakes on hosted site builders.',
      'Make sure search engines see your own domain, not the platform address.',
      'Give site owners clear settings to change in their platform.',
    ],
    useCase: {
      who: 'Shopify store owner',
      scenario: 'After launching on a custom domain, an audit shows the canonical tag still points at the platform default address.',
    },
    output: {
      summary: 'Platform-specific findings, only produced on Shopify, Wix, Squarespace and Webflow sites.',
      example: {
        title: 'Password wall still switched on',
        severity: 'critical',
        where: 'https://example.com/ (password page)',
        fix: 'Turn off the store or site password in your platform settings when you are ready to launch.',
      },
    },
  },

  visualReview: {
    whatItDoes: 'Uses AI to inspect the rendered page for visual issues: icon legibility over photos, visual density and visual hierarchy. Its findings are always labelled AI-generated and should be verified.',
    howItWorks: [
      { title: 'Render the page', text: 'The page is rendered so it can be reviewed visually.' },
      { title: 'AI review', text: 'An AI model looks at the rendered page.' },
      { title: 'Assess design', text: 'Legibility, density and hierarchy are assessed.' },
      { title: 'Report', text: 'Observations become findings labelled AI-generated.' },
    ],
    technologies: [
      { name: 'AI model', role: 'Reviews the rendered page; findings are labelled AI-generated', status: 'built-in' },
    ],
    features: [
      { title: 'Icon legibility over photos', text: 'Flags icons that are hard to see on image backgrounds.' },
      { title: 'Visual density', text: 'Points out areas that feel crowded.' },
      { title: 'Visual hierarchy', text: 'Comments on whether the most important content stands out.' },
      { title: 'Clearly labelled', text: 'Every finding is marked AI-generated so you know to verify it.' },
    ],
    benefits: [
      'Get a quick second opinion on visual design without a manual review.',
      'Spot legibility and hierarchy problems that markup checks cannot see.',
      'Give designers specific areas to look at.',
    ],
    useCase: {
      who: 'Small marketing team',
      scenario: 'Without a dedicated designer, they use AI Visual Review to spot white icons that are hard to read over a busy hero photo.',
    },
    output: {
      summary: 'AI-generated observations on legibility, density and hierarchy, labelled as such.',
      example: {
        title: 'Icon hard to read over photo (AI-generated)',
        severity: 'suggestion',
        where: 'https://example.com/ (hero section)',
        fix: 'Add a contrasting background or overlay behind the icon, or change its colour. Verify visually first.',
      },
    },
  },
};
