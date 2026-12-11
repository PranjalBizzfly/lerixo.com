// Blog articles 6 to 10. Local sample editorial content (see types.ts): vendor-neutral education,
// with only modest, catalogue-accurate mentions of Website Tester.
import type { BlogArticle } from './types';

export const ARTICLES_B: BlogArticle[] = [
  // 6
  {
    slug: 'manual-vs-automated-testing',
    title: 'Manual Testing vs Automated Testing',
    subtitle: 'Where human judgement wins, where scripts win, and how to combine the two without wasting effort.',
    excerpt: 'Manual and automated testing are not rivals. Learn what each is good at, what each costs, and how to split the work on a real website project.',
    category: 'Testing practices',
    tags: ['manual testing', 'test automation', 'qa', 'strategy'],
    date: '2026-09-08',
    author: 'Website Tester Editorial Team',
    editorsPick: true,
    sample: true,
    blocks: [
      { type: 'p', text: 'Most teams argue about manual versus automated testing as if they had to pick one. In practice every healthy website project uses both. The useful question is not which is better, but which kind of check belongs where, and what each one costs you to create and keep running.' },
      { type: 'figure', art: 'checklist', caption: 'A manual checklist and an automated suite answer different questions about the same release.' },

      { type: 'h2', text: 'What manual testing is good at' },
      { type: 'p', text: 'Manual testing means a person uses the site the way a visitor would and judges what they see. Its strength is judgement. A human notices that a hero image crops someone\'s face on a narrow screen, that a checkout step feels confusing, or that a new banner pushes the main call to action below the fold. None of those are easy to express as a pass/fail assertion.' },
      { type: 'list', items: [
        'Exploratory testing of new features, where nobody yet knows what might break.',
        'Usability and copy review: tone, clarity and whether the page makes sense.',
        'Visual polish that depends on taste rather than a fixed rule.',
        'One-off checks that would cost more to automate than to do by hand.',
        'Assistive-technology walkthroughs, such as navigating a form with a screen reader.',
      ] },
      { type: 'p', text: 'The weakness is repetition. People get bored, skip steps and check slightly different things each time. A manual regression pass that takes an afternoon will quietly shrink as deadlines approach.' },

      { type: 'h2', text: 'What automated testing is good at' },
      { type: 'p', text: 'Automated tests are scripts that exercise the site and assert on the result. They are tireless, fast and consistent: the hundredth run checks exactly what the first one did. That makes them ideal for regression testing: making sure something that worked yesterday still works today.' },
      { type: 'list', items: [
        'Critical user journeys such as sign-up, login, search and checkout.',
        'Rule-based checks such as status codes, broken links, missing titles and required headers.',
        'Cross-browser and viewport coverage that would be tedious by hand.',
        'Anything you need to run on every pull request or on a schedule.',
      ] },
      { type: 'p', text: 'The cost is maintenance. Tests that depend on fragile selectors or timing break when the page changes for harmless reasons, and a suite that fails randomly soon gets ignored. Automation pays off only when the tests are stable and the checks are worth repeating.' },
      { type: 'code', lang: 'ts', code: `import { test, expect } from '@playwright/test';

test('visitor can submit the contact form', async ({ page }) => {
  await page.goto('https://example.com/contact');
  await page.getByLabel('Email').fill('visitor@example.com');
  await page.getByLabel('Message').fill('Hello there');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByText('Thanks, we will be in touch')).toBeVisible();
});` },
      { type: 'p', text: 'The example above uses Playwright, a widely used open-source browser automation library. Note that it finds elements by label and role rather than by CSS class. This makes the test more resilient to styling changes and, as a bonus, nudges you towards accessible markup.' },

      { type: 'h2', text: 'A side-by-side comparison' },
      { type: 'table', head: ['', 'Manual testing', 'Automated testing'], rows: [
        ['Best for', 'Exploration, usability, visual judgement', 'Regression, rules, repeated journeys'],
        ['Speed per run', 'Slow: minutes to hours', 'Fast: seconds to minutes'],
        ['Up-front cost', 'Low', 'Higher: tests must be written'],
        ['Ongoing cost', 'Paid on every run', 'Paid when the site changes'],
        ['Consistency', 'Varies between people and days', 'Identical every run'],
        ['Finds unexpected problems', 'Often', 'Rarely: only what it checks for'],
      ] },

      { type: 'h2', text: 'Deciding what to automate' },
      { type: 'p', text: 'A simple rule of thumb: automate checks that are repeated often, have a clear expected result and would hurt if they silently broke. Keep manual effort for things that need judgement or that you will only check once.' },
      { type: 'steps', items: [
        { title: 'List your critical journeys', text: 'Write down the handful of flows that must never break, usually sign-up, login, the main conversion and any payment step.' },
        { title: 'Automate the stable ones first', text: 'Start with journeys whose UI changes rarely. Early wins build trust in the suite.' },
        { title: 'Add rule-based site checks', text: 'Broken links, missing meta tags, mixed content and similar rules are cheap to automate and easy to forget by hand.' },
        { title: 'Keep a short manual checklist', text: 'For each release, a focused exploratory session on what changed beats a long, half-followed script.' },
        { title: 'Review the split regularly', text: 'When a manual check has caught the same issue twice, consider automating it. When an automated test keeps failing for harmless reasons, fix or delete it.' },
      ] },
      { type: 'callout', tone: 'info', title: 'Tip', text: 'Treat a flaky test as a bug. A test that fails at random teaches the team to ignore red builds, which is worse than having no test at all.' },

      { type: 'h2', text: 'Combining both in practice' },
      { type: 'p', text: 'A common pattern is a layered approach: automated checks run on every change and catch regressions early, scheduled site-wide audits catch drift in content and configuration, and people spend their time on exploratory testing of whatever is new. Each layer covers gaps in the others.' },
      { type: 'p', text: 'Website Tester sits in the automated, rule-based layer: its audit modules check things like broken calls to action, missing legal links, SEO tags and security headers across your pages, and the optional Live browser module runs pages in headless Chromium to capture JavaScript errors and Web Vitals. It does not replace your own end-to-end tests of business-specific journeys or a person looking at the site.' },
      { type: 'links', items: [
        { label: 'Functional & UX module', to: '/modules/functional', text: 'Broken CTAs, missing legal links and form field types.' },
        { label: 'Live browser module', to: '/modules/browser', text: 'Optional real-browser checks for JS errors and Web Vitals.' },
      ] },
    ],
  },

  // 7
  {
    slug: 'find-and-fix-broken-links',
    title: 'How to Find and Fix Broken Links',
    subtitle: 'A practical workflow for tracking down dead links, choosing the right status code and stopping them coming back.',
    excerpt: 'Broken links frustrate visitors and waste crawl effort. Here is how to find them, decide between a redirect and a 404 or 410, and prevent new ones.',
    category: 'SEO',
    tags: ['broken links', 'seo', 'redirects', 'http status codes'],
    date: '2026-09-22',
    author: 'Website Tester Editorial Team',
    sample: true,
    blocks: [
      { type: 'p', text: 'Every site collects broken links over time. Pages get renamed, products are discontinued, external sites disappear and someone mistypes a URL in a footer. Each one is a small dead end for a visitor and a wasted request for search engine crawlers. The good news is that broken links are one of the easiest website problems to detect and fix systematically.' },
      { type: 'figure', art: 'links', caption: 'A link check follows each URL and sorts the responses into healthy, redirected and broken.' },

      { type: 'h2', text: 'Why broken links matter' },
      { type: 'p', text: 'For visitors, a broken link interrupts whatever they were trying to do. If it sits on a pricing page or in a checkout flow, it can cost you the conversion outright. For search engines, links are how pages are discovered and how importance flows between them. Internal links that point at missing pages waste that signal, and long redirect chains slow crawling down.' },
      { type: 'p', text: 'Broken links are also a trust signal. A visitor who clicks two dead links in a row will reasonably wonder whether the rest of the content is still maintained.' },

      { type: 'h2', text: 'Understanding the status codes' },
      { type: 'p', text: 'A link checker requests each URL and reads the HTTP status code that comes back. Knowing what the common codes mean helps you decide what to do.' },
      { type: 'table', head: ['Code', 'Meaning', 'Typical action'], rows: [
        ['200 OK', 'The page loaded successfully.', 'Nothing to do.'],
        ['301 Moved Permanently', 'The resource has a new permanent URL.', 'Update the link to point straight at the new URL.'],
        ['308 Permanent Redirect', 'Like 301, but the request method must not change.', 'Update the link; common for APIs and form endpoints.'],
        ['302 / 307', 'Temporary redirect.', 'Check it is genuinely temporary; otherwise make it permanent.'],
        ['404 Not Found', 'Nothing exists at this URL.', 'Fix the link, or redirect if there is a clear replacement.'],
        ['410 Gone', 'The resource was removed deliberately and will not return.', 'Remove links to it; keep the 410 for retired content.'],
        ['5xx', 'Server error.', 'Investigate the server; it may be an outage rather than a bad link.'],
      ] },

      { type: 'h2', text: 'Finding broken links' },
      { type: 'p', text: 'There are three complementary sources of broken-link data, and it is worth using more than one.' },
      { type: 'list', items: [
        'A link checker or crawler that requests every link on your pages and reports the status codes.',
        'Your server or CDN logs, filtered for 404 responses. These show broken URLs that real visitors and bots are actually hitting, including ones linked from other sites.',
        'Search engine webmaster tools, which typically report pages they tried to crawl and could not find.',
      ] },
      { type: 'p', text: 'For a quick manual check of a single URL you can use curl from the command line. The -I flag sends a HEAD request, which asks for headers only, and -L follows redirects so you can see the whole chain.' },
      { type: 'code', lang: 'shell', code: `# Show status and headers for each hop in a redirect chain
curl -sIL https://example.com/old-page | grep -iE '^(HTTP|location)'

# Some servers reject HEAD (405) – fall back to a GET and discard the body
curl -s -o /dev/null -w '%{http_code}\\n' https://example.com/old-page` },
      { type: 'callout', tone: 'info', title: 'Tip', text: 'Do not treat every failed HEAD request as a broken link. Some servers answer HEAD with 405 Method Not Allowed or block automated requests entirely. Re-check suspicious results with a normal GET or in a browser before changing anything.' },

      { type: 'h2', text: 'Fixing what you find' },
      { type: 'steps', items: [
        { title: 'Fix internal links at the source', text: 'If the target moved, edit the link to point directly at the new URL. A redirect works, but a direct link is faster and cleaner.' },
        { title: 'Redirect retired URLs with a clear successor', text: 'Use a permanent redirect (301 or 308) from the old URL to the closest relevant replacement, not blindly to the home page.' },
        { title: 'Let truly removed content return 404 or 410', text: 'If there is no sensible replacement, an honest 404 or 410 is better than a misleading redirect. Make sure your 404 page helps visitors find their way.' },
        { title: 'Collapse redirect chains', text: 'If A redirects to B which redirects to C, point A straight at C and update links to use C.' },
        { title: 'Replace or remove dead external links', text: 'You cannot fix someone else\'s site. Link to an archived or alternative source, or remove the link.' },
      ] },
      { type: 'p', text: 'Do not forget links that are not in your page body. Navigation menus, footers, sitemaps, canonical tags, hreflang annotations and links inside PDFs or emails can all point at old URLs. A broken link in a shared footer is repeated on every page, so it is often the single most valuable fix on the list.' },

      { type: 'h2', text: 'Preventing new broken links' },
      { type: 'p', text: 'Fixing links once is not enough; new ones appear with every content change. Build prevention into your workflow:' },
      { type: 'list', items: [
        'Whenever you change or delete a URL, add the redirect in the same change.',
        'Run a link check as part of your release or content publishing process.',
        'Schedule regular checks so that external links that die between releases are caught.',
        'Keep a simple redirect map in version control so redirects are reviewed like code.',
      ] },
      { type: 'p', text: 'Website Tester\'s free Link Checker tool HEAD-checks up to 60 links from a page per run and sorts them into OK, redirect, slow and broken, which is useful for spot checks of key pages. For larger sites you will want a full crawl or log analysis alongside it.' },
      { type: 'links', items: [
        { label: 'Link Checker', to: '/tools/link-checker', text: 'HEAD-check up to 60 links on a page.' },
      ] },
    ],
  },

  // 8
  {
    slug: 'website-accessibility-testing-guide',
    title: 'Website Accessibility Testing Guide',
    subtitle: 'How to test a website against WCAG 2.2 AA using a mix of automated tools, keyboard checks and assistive technology.',
    excerpt: 'Automated scanners catch only part of the accessibility picture. This guide shows how to combine tools, keyboard testing and screen readers to test against WCAG 2.2 AA.',
    category: 'Accessibility',
    tags: ['accessibility', 'wcag', 'a11y', 'screen readers', 'testing'],
    date: '2026-10-06',
    author: 'Website Tester Editorial Team',
    editorsPick: true,
    sample: true,
    blocks: [
      { type: 'p', text: 'Accessibility testing checks whether people with disabilities can perceive, understand, navigate and interact with your site. That includes people who are blind or have low vision, who are deaf, who cannot use a mouse, or who have cognitive impairments. The widely used benchmark is the Web Content Accessibility Guidelines (WCAG), and most organisations aim for WCAG 2.2 at level AA.' },
      { type: 'figure', art: 'a11y', caption: 'Good accessibility testing layers automated scans, manual checks and assistive-technology testing.' },

      { type: 'h2', text: 'Understanding WCAG 2.2 AA' },
      { type: 'p', text: 'WCAG is organised around four principles (content must be perceivable, operable, understandable and robust), with testable success criteria at levels A, AA and AAA. Level AA includes all level A criteria plus additional ones such as minimum colour contrast. WCAG 2.2 added several criteria over 2.1, including requirements that focused elements are not fully hidden behind other content and that pointer targets meet a minimum size.' },
      { type: 'p', text: 'A few well-known AA requirements give a sense of the scope:' },
      { type: 'list', items: [
        'Text has a contrast ratio of at least 4.5:1 against its background, or 3:1 for large text.',
        'All functionality is available from a keyboard, with a visible focus indicator.',
        'Images that convey meaning have a text alternative; decorative images are hidden from assistive technology.',
        'Form fields have programmatically associated labels, and errors are described in text.',
        'The page declares its language, and headings and landmarks reflect the structure of the content.',
      ] },

      { type: 'h2', text: 'Automated checks: fast but partial' },
      { type: 'p', text: 'Automated tools such as the open-source axe-core engine or the accessibility category in Lighthouse can scan a page in seconds and reliably flag many rule-based problems: missing alt attributes, unlabelled inputs, a missing lang attribute, empty buttons and low contrast in simple cases. They are ideal for running on every build.' },
      { type: 'p', text: 'What they cannot do is judge meaning. A tool can tell you an image has alt text, but not whether "image1.jpg" or "photo" actually describes it. It cannot tell whether the focus order makes sense or whether an error message is helpful. Passing an automated scan is a good start, not proof of conformance.' },
      { type: 'code', lang: 'html', code: `<!-- Common issues automated tools catch, and their fixes -->
<html lang="en">

<img src="team.jpg" alt="The support team at the London office">
<img src="divider.svg" alt="">  <!-- decorative: empty alt -->

<label for="email">Email address</label>
<input id="email" type="email" autocomplete="email">

<button type="submit">Subscribe</button>  <!-- not an icon with no name -->` },

      { type: 'h2', text: 'Manual keyboard and visual checks' },
      { type: 'p', text: 'Some of the most important checks need nothing more than a keyboard and a careful eye.' },
      { type: 'steps', items: [
        { title: 'Unplug the mouse', text: 'Tab through the whole page. Every link, button and form control should be reachable, in a logical order, and you should never get stuck.' },
        { title: 'Watch the focus indicator', text: 'You should always be able to see which element has focus, and it should not be hidden behind a sticky header or cookie banner.' },
        { title: 'Operate every widget', text: 'Menus, dialogs, tabs and carousels should work with Enter, Space, Escape and the arrow keys where expected. Dialogs should trap focus and return it on close.' },
        { title: 'Zoom to 200% and 400%', text: 'Content should reflow without loss of information or horizontal scrolling on a typical page width.' },
        { title: 'Check contrast and colour use', text: 'Measure contrast with a checker and make sure colour is never the only way information is conveyed, such as red-only error states.' },
      ] },
      { type: 'callout', tone: 'info', title: 'Tip', text: 'Use the browser\'s developer tools accessibility panel to inspect the computed name and role of an element. If a button\'s accessible name is empty, a screen reader user will hear only "button".' },

      { type: 'h2', text: 'Testing with assistive technology' },
      { type: 'p', text: 'Screen readers reveal problems no scanner will find: confusing reading order, unlabelled icon buttons, live updates that are never announced. Try at least one combination your audience is likely to use, for example NVDA with Firefox or Chrome on Windows, or VoiceOver with Safari on macOS and iOS. Navigate by headings, by landmarks and through forms, and listen to whether the page makes sense without seeing it.' },
      { type: 'p', text: 'You do not need to become an expert user overnight. Learning a handful of commands and testing your key templates regularly is far more valuable than a big audit once in a while. For a formal conformance claim, involve experienced accessibility testers and, ideally, disabled users themselves.' },

      { type: 'h2', text: 'Building accessibility into your workflow' },
      { type: 'list', items: [
        'Run an automated scan in continuous integration so regressions are caught on every change.',
        'Add a short keyboard check to your definition of done for new components.',
        'Test new templates with a screen reader before they go live.',
        'Schedule a periodic full review against WCAG 2.2 AA, especially after redesigns.',
      ] },
      { type: 'p', text: 'Website Tester\'s Accessibility module covers WCAG basics across your audited pages: image alternative text, form field labels, document language and heading structure. It is not a full conformance audit and it does not check colour contrast, so pair it with a contrast checker and the manual testing described above.' },
      { type: 'links', items: [
        { label: 'Accessibility module', to: '/modules/accessibility', text: 'Alt text, labels, document language and heading structure.' },
      ] },
    ],
  },

  // 9
  {
    slug: 'how-visual-regression-testing-works',
    title: 'How Visual Regression Testing Works',
    subtitle: 'Screenshots, baselines and pixel diffs explained, plus how to keep visual tests from drowning you in false alarms.',
    excerpt: 'Visual regression testing compares screenshots against approved baselines to catch unintended UI changes. Here is how it works and how to make it reliable.',
    category: 'Testing practices',
    tags: ['visual regression', 'screenshots', 'ui testing', 'automation'],
    date: '2026-10-20',
    author: 'Website Tester Editorial Team',
    sample: true,
    blocks: [
      { type: 'p', text: 'Functional tests confirm that a button works. They do not notice that a CSS change made it white text on a white background. Visual regression testing fills that gap by comparing how pages look now with how they looked when someone last approved them.' },
      { type: 'figure', art: 'diff', caption: 'A visual diff highlights the pixels that changed between the baseline and the new screenshot.' },

      { type: 'h2', text: 'The basic idea' },
      { type: 'p', text: 'Visual regression testing has three ingredients: a baseline screenshot that represents the approved appearance, a new screenshot taken after a change, and a comparison step that reports differences. If the difference exceeds a threshold, the test fails and a person reviews the diff to decide whether the change is a bug or an intended update.' },
      { type: 'steps', items: [
        { title: 'Capture baselines', text: 'Render each page or component in a controlled browser at fixed viewport sizes and save the screenshots.' },
        { title: 'Make a change', text: 'A pull request updates code, styles or content.' },
        { title: 'Capture again', text: 'The same pages are rendered under the same conditions.' },
        { title: 'Compare', text: 'A diffing algorithm compares the images and produces a highlighted diff and a difference score.' },
        { title: 'Review and approve', text: 'A person accepts intended changes, which become the new baseline, or fixes the regression.' },
      ] },

      { type: 'h2', text: 'How the comparison works' },
      { type: 'p', text: 'The simplest approach is a pixel-by-pixel comparison: for each pixel, check whether the colour differs by more than a small tolerance, then count the differing pixels. Open-source libraries such as pixelmatch do exactly this and output an image with changed areas highlighted. Most test runners let you set a threshold: a per-pixel colour tolerance, a maximum number or ratio of differing pixels, or both.' },
      { type: 'p', text: 'More advanced approaches try to compare images the way a person would, ignoring tiny anti-aliasing differences, or compare the DOM and computed styles rather than raw pixels. Each trades sensitivity against noise.' },
      { type: 'code', lang: 'ts', code: `import { test, expect } from '@playwright/test';

test('pricing page looks right', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('https://example.com/pricing');
  // Hide content that changes on every load
  await page.addStyleTag({ content: '.live-chat, .rotating-banner { visibility: hidden; }' });
  await expect(page).toHaveScreenshot('pricing.png', { maxDiffPixelRatio: 0.01 });
});` },
      { type: 'p', text: 'In this generic Playwright example the first run saves pricing.png as the baseline, and later runs fail if more than 1% of pixels differ. The threshold is a starting point; you tune it to your pages.' },

      { type: 'h2', text: 'Fighting false positives' },
      { type: 'p', text: 'The biggest practical problem with visual testing is noise. If the suite fails for reasons nobody cares about, reviewers start approving diffs without looking. Common sources of noise and their fixes:' },
      { type: 'list', items: [
        'Dynamic content such as dates, ads, carousels and live chat: mask or hide it, or use fixed test data.',
        'Animations and transitions: disable them during capture.',
        'Web fonts that load late: wait for fonts to be ready before taking the screenshot.',
        'Different operating systems and GPUs rendering text slightly differently: generate and compare screenshots in the same environment, typically a pinned container in CI.',
        'Lazy-loaded images: scroll or wait until they have loaded.',
      ] },
      { type: 'callout', tone: 'info', title: 'Tip', text: 'Start with a few high-value pages at two or three viewport widths rather than screenshotting everything. A small suite that people trust is worth more than a large one they ignore.' },

      { type: 'h2', text: 'What visual regression testing does not tell you' },
      { type: 'p', text: 'A pixel diff tells you that something changed, not whether it is good. If the baseline already had a layout bug, the test will happily protect it. Visual testing also says nothing about accessibility, performance or whether the page reads well. It works best as one layer alongside functional tests, accessibility checks and human review.' },
      { type: 'p', text: 'Baselines also need care. Store them in version control next to the tests so changes to them are reviewed like any other change, and update them deliberately as part of the pull request that changes the design. A baseline that is regenerated automatically whenever a test fails no longer protects anything.' },

      { type: 'h2', text: 'Where Website Tester fits' },
      { type: 'p', text: 'To be clear: Website Tester does not do screenshot or pixel-based visual regression diffing. Its Visual & design module and AI Visual Review inspect the rendered page instead, for example flagging clickable elements that are not real buttons or links, favicon sizes, sticky header behaviour, dark-mode support, icon legibility over photos and visual hierarchy (AI findings are labelled as AI-generated). You can compare two audits to see which findings are new, which complements a dedicated pixel-diff tool rather than replacing it.' },
      { type: 'links', items: [
        { label: 'Visual & design module', to: '/modules/visual', text: 'Rule-based checks on the rendered page.' },
        { label: 'AI Visual Review', to: '/modules/visualReview', text: 'AI inspection of legibility, density and hierarchy.' },
      ] },
    ],
  },

  // 10
  {
    slug: 'website-testing-best-practices-for-developers',
    title: 'Best Website Testing Practices for Developers',
    subtitle: 'Habits and pipeline choices that keep a website reliable without slowing the team down.',
    excerpt: 'A practical set of website testing practices for developers: testing in layers, stable tests, CI integration, production monitoring and clear ownership of findings.',
    category: 'Guides',
    tags: ['best practices', 'ci', 'testing strategy', 'developers'],
    date: '2026-11-10',
    author: 'Website Tester Editorial Team',
    sample: true,
    blocks: [
      { type: 'p', text: 'Good website testing is less about any single tool and more about habits. The practices below apply whether you run a marketing site, a web shop or a complex web application, and whether your team is two people or twenty.' },
      { type: 'figure', art: 'pipeline', caption: 'Checks run at each stage of the pipeline, from the developer\'s machine through to production.' },

      { type: 'h2', text: 'Test in layers' },
      { type: 'p', text: 'Different kinds of tests catch different problems at different costs. A balanced setup usually includes:' },
      { type: 'list', items: [
        'Unit tests for logic: fast, numerous and run constantly.',
        'Integration tests for components working together, such as an API handler and its database.',
        'A small number of end-to-end browser tests for the journeys that matter most.',
        'Site-wide audits for cross-cutting concerns: links, SEO tags, accessibility basics, security headers and performance.',
        'Manual exploratory testing of whatever is new or risky.',
      ] },
      { type: 'p', text: 'Push checks as far down the list as you can. A bug caught by a unit test in milliseconds is cheaper than the same bug caught by a browser test in minutes, or by a customer in production.' },

      { type: 'h2', text: 'Write tests that stay stable' },
      { type: 'p', text: 'A test suite is only useful if people trust it. Flaky tests (ones that pass and fail without code changes) erode that trust quickly.' },
      { type: 'steps', items: [
        { title: 'Select elements the way users find them', text: 'Prefer roles, labels and visible text over brittle CSS classes or deep XPath. This also encourages accessible markup.' },
        { title: 'Wait for conditions, not for time', text: 'Replace fixed sleeps with waits for a specific element, network response or state.' },
        { title: 'Control your test data', text: 'Seed known data or use dedicated test accounts so results do not depend on what someone else changed.' },
        { title: 'Keep tests independent', text: 'Each test should set up what it needs and not rely on another test running first.' },
        { title: 'Fix or quarantine flaky tests quickly', text: 'Do not let a known-flaky test keep failing builds; that teaches everyone to ignore red.' },
      ] },
      { type: 'p', text: 'Treat test code with the same care as production code. Give tests clear names that describe the behaviour they protect, keep shared setup in small helpers, and review test changes in pull requests. When a test fails, its name and message should tell a developer what broke without having to read the whole file.' },

      { type: 'h2', text: 'Automate in your pipeline' },
      { type: 'p', text: 'Tests that only run when someone remembers are not really tests. Wire them into continuous integration so they run on every pull request, and make failures block merging for the checks that matter.' },
      { type: 'code', lang: 'yaml', code: `# Generic CI job (GitHub Actions syntax) running unit and browser tests
name: test
on: [pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm test
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test` },
      { type: 'callout', tone: 'info', title: 'Tip', text: 'Keep the pull-request pipeline fast, ideally a few minutes. Move slower, broader checks such as full-site audits to a nightly or post-deploy job so they do not block every change.' },

      { type: 'h2', text: 'Test what users actually get' },
      { type: 'p', text: 'Your local machine is not production. Real visitors use slower networks, older devices, different browsers and pages full of third-party scripts. Close the gap by:' },
      { type: 'list', items: [
        'Testing on at least one mobile viewport and one non-Chromium browser for key journeys.',
        'Running checks against a staging environment that mirrors production configuration, including CDN, headers and redirects.',
        'Measuring Core Web Vitals (LCP, CLS and INP) on real pages, not just on a fast developer laptop.',
        'Re-running checks after deployment, because configuration and content can break things that code review never saw.',
      ] },

      { type: 'h2', text: 'Monitor production and own the findings' },
      { type: 'p', text: 'Websites change even when you do not deploy: content editors publish pages, certificates expire, third-party scripts update and external links die. Scheduled audits and uptime monitoring catch this drift. Just as important is deciding who acts on findings. Sort findings by severity, fix critical issues immediately, schedule the rest, and resist the temptation to let low-priority warnings pile up until nobody reads them.' },
      { type: 'p', text: 'When a bug does reach production, add a test that would have caught it before you fix it. Over time this turns real incidents into a regression suite that reflects the way your site actually breaks, rather than the way you imagined it might.' },
      { type: 'p', text: 'Website Tester is built for this scheduled, site-wide layer: its audit modules check performance, SEO, accessibility basics, security headers and more, with findings graded by severity, and the Enterprise plan lists REST API keys and HMAC-signed webhooks so results can feed into your own tooling.' },
      { type: 'links', items: [
        { label: 'Documentation', to: '/docs', text: 'How audits, modules and severities work.' },
        { label: 'API', to: '/api', text: 'Trigger audits and fetch results from your pipeline.' },
        { label: 'Pricing', to: '/pricing', text: 'Compare plans and limits.' },
      ] },
    ],
  },
];
