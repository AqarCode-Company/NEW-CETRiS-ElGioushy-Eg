# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

The site and the API share one version. See [docs/RELEASES.md](docs/RELEASES.md) for the versioning rules.

## [Unreleased]

## [1.0.0] - 2026-12-28 - أول رشّة (First Spray)

First public release of the NEW CETRiS site.

### Added

- NEW CETRiS product site on Next.js App Router, in Arabic and English, with home, product, uses, directions, offers, FAQ, and contact pages.
- Browser-only demo dashboard at `/admin`.
- Animated light and dark theme switch.
- WhatsApp chat widget with prefilled messages.
- Images from the brand's Facebook page on the home and offers pages, and a new link preview image.
- Confirmed WhatsApp number and Instagram account.
- Shared tooltips across the site and dashboard.
- Page transitions, scroll-driven section animations, and page entry animations, all in CSS and off for visitors who prefer reduced motion.
- API: rate limits on the public write endpoints, request size and field limits, and integration tests.
- `CLAUDE.md`, so Claude Code reads the rules in `AGENTS.md`.

### Changed

- The site moved from TanStack Start and Vite to Next.js, and from a multi-product catalog to one product.
- Arabic text uses the Cairo font and English text uses Plus Jakarta Sans.
- The 404 and error pages have a new design and appear in both languages.
- The home hero uses the brand photo as its background and fits the height of the screen, and the header floats once the page scrolls.
- The two-bottle offer is shown as a real offer, not a demo, and says that shipping is extra.
- Variants are named by color only, because scents are not confirmed.
- Bottle images are WebP and go through the image optimizer, and fewer font files are loaded.
- API: the database schema is now managed with EF Core migrations.
- Documentation rewritten to match the current code, with one document per subject.

### Fixed

- Tailwind color classes had no effect, which left white text on white in the footer and offer banner.
- Pages scrolled sideways on phones in Arabic.
- Text contrast was too low in the light and dark themes.
- The sitemap and robots file pointed to a placeholder domain.
- The release workflow packaged a folder that no longer exists, so no release could be published.
- Link preview images pointed to `localhost` in builds made outside Vercel.

### Removed

- Documents about the previous Vite site, including its error reporting and `VITE_` variables.

### Security

- API: `POST /api/products` is available only in Development.

## [0.1.0] - 2026-11-08

First versioned release of the El-Geoushy industrial cleaning monorepo.

### Added

- Monorepo layout: `el-geoushy/` (storefront), `backend/` (ASP.NET Core 9 API), `docs/`, `.github/`.
- Frontend storefront on TanStack Start + React 19 + Vite + Tailwind CSS 4 with feature-based structure (`features/`, `shared/`).
- i18n (Arabic default RTL + English) with `LocaleProvider`, per-domain dictionaries, and parity tests.
- Animated localized 404 page and locale-aware SEO/nav.
- Backend Clean Architecture solution (Domain, Application, Infrastructure, Api) with EF Core SQLite, seed data, and unit tests.
- Public API: health, categories, products (list/detail/create), contact messages, client-error sink.
- Domain invariants, `DomainException` → RFC 7807 ProblemDetails handler, CORS policy, OpenAPI in Development.
- CI workflows for frontend and backend; Dependabot for nuget, bun/pnpm, and GitHub Actions.
- Release workflow on `v*` tags publishing zipped frontend and backend artifacts.

### Changed

- Package manager switched from bun to pnpm (`packageManager` pin, `pnpm-lock.yaml`).
- Frontend restructured into thin file-based routes and vertical feature slices.
- Error reporting is local-only (optional `POST /api/client-errors`); hosted-platform SDK removed.

### Removed

- Hosted-platform Vite wrapper and related metadata (`.lovable/`, platform error reporting).
- Bun lockfile and tooling from the frontend app.

### Fixed

- Frontend production build emits Nitro `node-server` output (`.output/server/index.mjs`).
- Frontend CI pnpm setup (working directory + version).

[Unreleased]: https://github.com/AqarCode-Company/NEW-CETRiS-ElGioushy-Eg/compare/v1.0.0...main
[1.0.0]: https://github.com/AqarCode-Company/NEW-CETRiS-ElGioushy-Eg/compare/973ebc6...v1.0.0
[0.1.0]: https://github.com/AqarCode-Company/NEW-CETRiS-ElGioushy-Eg/tree/973ebc6
