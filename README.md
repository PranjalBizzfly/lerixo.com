# Lerixo — frontend

React 19 · Vite 7 · Tailwind CSS v4 · react-router 7 · framer-motion · lucide-react.
This repository is **frontend only**. The backend lives in a separate project.

```bash
npm run dev          # local dev server
npm run build        # type-check + production build (dist/)
npm run kb           # rewrites public/knowledge-base.md, which the Ask Me chatbot answers from. Run it after changing website text
npm run test:routes  # renders every page and checks each one
```

## Connecting the backend

1. Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` to the backend origin.
2. Every backend call is an **integration point** in [`src/lib/api/endpoints.ts`](src/lib/api/endpoints.ts)
   (142 entries, e.g. `projects.list`, `issues.updateStatus`). Only one has a known contract today:
   `audits.create → POST /api/v1/audits` with `{ projectId, modules[] }`.
3. To connect another one, add its `method` and `path` there (`:param` segments are filled
   from route params). No page needs to change.
4. Requests go through [`src/lib/api/client.ts`](src/lib/api/client.ts): JSON, `credentials: 'include'`
   (session cookie), timeout, typed `ApiError`. Use `setAuthTokenProvider()` if the backend uses bearer tokens.
5. UI view models are documented by the sample fixtures in [`src/sample/data.ts`](src/sample/data.ts).
   If backend responses differ, map them in the client layer. List views also accept
   `{ items | data | results | rows: [...] }`.

### What users see before a contract exists

- **Data views** show a "Backend not connected" / "Integration pending" state that names the integration point.
- **Forms** validate input, then say "Not sent — backend integration pending. Nothing was saved."
  Success is only ever shown after a real 2xx response.
- **Sample data preview** (banner toggle, or Settings → Appearance) fills unconnected screens with
  clearly labelled illustrative data for design review. It never applies to connected endpoints
  and never fakes a save.

## Structure

| Path | Purpose |
| --- | --- |
| `src/routes/registry.ts` | The full page inventory. Routing, ⌘K palette, docs nav and tab bars read it. |
| `src/routes/AppRoutes.tsx` | Maps registry entries to lazy-loaded layouts + templates; error boundary per page. |
| `src/templates/` | Page templates: `appGeneric` (list/detail/form/analytics), `appWorkspace`, `appEntities`, `marketing`, `docs`, `auth`, `error`. |
| `src/components/layout/` | Marketing, App (sidebar shell), Auth (split screen), Docs layouts + command palette. |
| `src/components/ui/` | Design system: buttons, inputs, cards, badges, tables, tabs, modal/drawer, states, toasts. |
| `src/content/` | Product catalogue (modules, tools, plans), marketing copy, docs articles (CMS-ready block model). |
| `src/pages/HomePage.tsx` | The original landing page, now routed. |
| `src/components/marketing/` | Workflow animation, module explainer, tools & technologies, testing coverage, pricing comparison and plan recommender. |
| `src/content/moduleDetails.ts`, `technologies.ts`, `plans.ts` | Explainer copy per module, tool/technology status, structured plan facts. Only states what the product already publishes. |
| `src/lib/reveal.ts` | Global scroll-reveal system (one IntersectionObserver + CSS in `styles.css`). |

Page counts: marketing 79 · home 1 · auth/onboarding 15 · docs 71 · workspace 129 · system/error 5.

## Deals & Offers

`src/content/deals.ts` is the only place offers are defined. The footer, Pricing menu, Pricing page,
`/pricing/deals_and_offers`, each `/pricing/deals_and_offers/<offer_slug>` page and the `/lerixo` popup all read it.
Live, Upcoming and Ended are worked out from `startsAt` / `endsAt` (UTC). `discount` stays `null`, and pages say
"not confirmed", until the owner approves real terms.

The home page section (`HomeDeals.tsx`) and popup (`DealsPopup.tsx`) are both built from `src/components/home/OfferParts.tsx`:
the current seasonal offer as a banner, then `STORE_OFFERS` as cards. `STORE_OFFERS` still holds example offers to confirm.

## 3D page scenes

Every page header has a 3D scene that plays on its own and can be dragged round (`src/components/scene3d/`).

- `sceneFor.ts` gives each page a model and an icon. A new page needs a line here; `npm run test:routes` fails if a page is missing or two pages share the same pair.
- `models.ts` holds the models, `kit.ts` the shapes, colours and timing helpers, `engine.ts` the single shared WebGL renderer (loaded on demand).
- `PageScene.tsx` is the component. Visitors can pause it, and the choice is remembered. It starts paused under reduced motion, stops off screen, and shows the icon when WebGL is unavailable.
- The offer pages, `/lerixo` and `/login` use their own artwork instead.

## Scroll reveal

One observer, started in `App.tsx`, animates any element that carries a `data-reveal` attribute,
including content rendered later by routing or data loading.

| Attribute | Effect |
| --- | --- |
| `data-reveal="up" \| "left" \| "right" \| "fade" \| "scale"` | Entrance direction / style |
| `data-reveal="words"` | Word-by-word heading reveal (use `<RevealWords>` from `components/ui/reveal.tsx`) |
| `data-reveal="highlight"` | Gradient sweep for a highlighted keyword |
| `data-delay="100"` (any ms) | Extra delay |
| `data-reveal-stagger="up"` on a container | Each direct child reveals in turn, 90 ms apart, capped at 720 ms |

Content is only hidden after the script adds `html.wt-reveal`, so nothing is hidden without JavaScript.
Reduced-motion users and printing see everything immediately. framer-motion remains in use for
interactive transitions (menus, dialogs, step changes), not for scroll reveals.
Workspace (`/app`) screens are intentionally not animated, so data appears instantly.

## Card hover effects

Add `wt-card` to any card. Pick an intensity with a modifier: `wt-card-strong` (pricing and headline
cards), `wt-card-soft` (informational tiles such as severity levels) or `wt-card-step` (sequential
steps, which slide right instead of lifting). Mark the icon with `wt-card-icon`; arrow icons move on
their own. Movement only happens on devices that can hover, and is off under reduced motion.

## Website X-Ray

`components/marketing/XRay.tsx` renders an animated **illustration** of an inspection, in six
stages: load, scan, inspect elements, X-ray view, findings and report. The page, markers, findings and
score are sample data, and the component always labels them as such. It must not be fed real results
without changing that labelling.

| Variant | Used on |
| --- | --- |
| `hero` | Home page hero |
| `showcase` | `/features` and `/how-it-works` (with a stage list) |
| `compact` with `focus` | Tool pages and module pages it applies to (`TOOL_XRAY_FOCUS` / `MODULE_XRAY_FOCUS` in `templates/marketing.tsx`) |

It is plain CSS and SVG. It autoplays only while on screen and the tab is visible, skips the tilt and
particles on small or low-powered devices, and shows a static frame under reduced motion.

## Layout

Every public page (home, marketing, resources, docs) uses one content width: the `.wt-container`
class in `styles.css`. It fills about 94% of a laptop screen, caps at 1640px on wide monitors, and
uses fluid side padding (16px on phones, 40px on desktop). Use it instead of `max-w-* mx-auto px-*`.
The header (`MarketingHeader`) and footer (`MarketingFooter`) in `components/layout/MarketingLayout.tsx`
are shared by the home page, marketing pages and docs.

Card grids use `balancedGrid(count, { max, orphans })` from `lib/grid.ts` instead of fixed
`grid-cols-*` classes. It picks the column count from the number of cards, so a row never ends with
one card stranded on the left: 4 → 2×2, then 4 across on wide screens; 5 → 3 + 2; 7 → 4 + 3.
A short last row either shares the width (`fill`, the default) or is centred (`center`, for image cards).
To check every page for uneven rows, with `vite preview` running:
`NODE_PATH=<dir with puppeteer-core> node scripts/grid-audit.cjs <routes.json> 1366,1024,820`.

Header navigation is defined once in the `NAV` array, in display order:
Home · Platform ▾ · Tools ▾ · How It Works · Resources ▾ · Pricing · Company ▾ · Contact, then Sign In and Get Started.
Platform is a centred mega menu (Product, the 20 modules by category, and Solutions).
Below 1280px the navigation moves into the hamburger drawer, with the same entries in the same order.

## Testing

- `npm run test:routes` — server-renders every registry route (waiting for every lazy chunk) and fails on
  render errors, console errors, missing headings/content, or accidental 404s.
- `scripts/e2e-browser.cjs` — optional real-browser run against `npm run preview` (needs `puppeteer-core`
  on `NODE_PATH` and a local Chrome). Covers every route plus interactions such as navigation,
  ⌘K, table filters and sorting, form validation, dialogs, sample preview, and mobile layouts at 375px.
