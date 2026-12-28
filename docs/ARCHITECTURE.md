# Architecture

The repository holds two separate applications: the public site in `el-geoushy/` and an API in `backend/`. The site does not call the API. The API has its own page, [Backend](BACKEND.md); this one covers the site.

## Structure

Paths are relative to `el-geoushy/`.

| Path | Responsibility |
| --- | --- |
| `src/app/` | Thin route files, root layout and metadata, error and 404 pages, sitemap, robots, `globals.css`, `motion.css` |
| `src/features/site/` | Public shell, page composition, map section, WhatsApp chat, and `DemoProvider` |
| `src/features/admin/` | The demo dashboard |
| `src/features/product/data/` | Typed seed data for the product, offer, FAQ, and settings, plus the list of images from the brand's Facebook page |
| `src/features/i18n/data/{ar,en}/` | UI text, one folder per language |
| `src/components/ui/` | Shared UI components |
| `src/lib/` | WhatsApp links and the browser repository |
| `src/types/` | Shared types |
| `public/assets/` | Brand and product images, cached by browsers for a day |

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/product` | Product details and variants |
| `/uses` | Where the product is used |
| `/how-to-use` | Directions |
| `/offers` | Current offer |
| `/faq` | Questions and answers |
| `/contact` | WhatsApp, map, and directions |
| `/admin` | Demo dashboard |

All routes are prerendered as static pages. `StorePage` renders every public page from its `kind` prop.

## Data flow

1. The server renders the page from `product.seed.ts`.
2. After mount, `DemoProvider` loads any saved edits from this browser and replaces the seed values.
3. `/admin` saves edits through `demoRepository` in `src/lib/repositories/demo-data.ts`. **Reset demo data** removes them and restores the seed.

Edits are never published to other visitors, and the dashboard figures are not analytics. Because saved edits win over the seed, reset the demo data when a seed change does not appear in your browser.

| `localStorage` key | Holds |
| --- | --- |
| `new-cetris-demo-data-v1` | Admin edits |
| `new-cetris-locale` | `ar` or `en` |
| `new-cetris-theme` | `light` or `dark` |

`demoRepository` implements the `SiteRepository` interface, so an API adapter can replace it later without changing the UI.

## Styling

- Design tokens (colors, shadows, radii, motion) are CSS variables in `src/app/globals.css`, with dark values under `html[data-theme="dark"]`. That file is the only source for their values.
- The `@theme inline` block at the top of `globals.css` exposes tokens to Tailwind. A class such as `text-primary` works only when its token is listed there, so add new tokens in both places.
- Resets and shared component styles stay inside `@layer base` and `@layer components`. Outside a layer they override Tailwind utilities.
- The main menu collapses below 1280px. The header is part of the page at the top and becomes a floating bar once the page scrolls.
- `.over-photo` swaps the tokens for content that sits on the hero photo. The header uses it at the top of the home page.
- Arabic uses Cairo and English uses Plus Jakarta Sans. Both load through `next/font`, only Cairo is preloaded, and the `:lang()` rules in `globals.css` choose between them.
- A small inline script in `src/app/layout.tsx` sets the theme, language, and direction before the first paint, which prevents a flash of the wrong one. Pages are prerendered in Arabic, so the page stays hidden for a moment when the saved language is English.
- Prefer logical properties and utilities (`start`/`end`) over `left`/`right`, so layouts work in both directions.

## Motion

All motion is CSS in `src/app/motion.css`, with no animation library. The idea behind it is a surface being wiped clean, so new effects should fit that instead of adding a separate style.

| When | How |
| --- | --- |
| Moving between pages | React `<ViewTransition>` around each page in `StorePage`. The new page is wiped in, and the direction follows the menu order. |
| Opening a color from the home page | The bottle in the card moves to the product page, matched by the name `bottle-<variant id>`. |
| Opening a page | `.wipe-load` on the title, `.rise` on what follows, and `.hero-fog` on the hero photo. |
| Scrolling | CSS scroll-driven animations (`animation-timeline`). |

- Link public pages with `StoreLink`, not `next/link`. It sets the direction of the page transition.
- Write each effect so that the element is complete without it. Browsers that lack a feature, and visitors who prefer reduced motion, get the finished page.
- Horizontal motion multiplies by `--reading`, which is `-1` in Arabic.
- An ancestor with `overflow: hidden` captures `view()` timelines and freezes them. Use `overflow: clip`.
- The browser's back and forward buttons change pages without a transition. React does this on purpose.
