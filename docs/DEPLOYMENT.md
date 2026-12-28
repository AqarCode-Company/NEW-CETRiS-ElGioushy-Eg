# Deployment

Only the site is deployed. The API is not part of the MVP; see [Backend](BACKEND.md#before-production).

## Build settings

| Setting | Value |
| --- | --- |
| Root directory | `el-geoushy` |
| Runtime | Node.js 22 |
| Install | `pnpm install --frozen-lockfile` |
| Build | `pnpm run build` |
| Start, when self-hosting | `pnpm run start` |
| Environment variables | None |

The build writes to `.next/`. Hosts that support Next.js, such as Vercel, need only the root directory.

## Before publishing

- [ ] The production domain is set in `src/app/sitemap.ts`, `src/app/robots.ts`, and `metadataBase` in `src/app/layout.tsx` if it is present. The placeholder `new-cetris.example` must not remain.
- [ ] `public/robots.txt` is deleted. It duplicates `src/app/robots.ts`: Vercel serves the TypeScript version, but `pnpm run start` serves the static file, whose sitemap address has no domain.
- [ ] The WhatsApp button opens the right number.
- [ ] The offer, contact details, and images match [Content and brand](CONTENT_AND_BRAND.md).
- [ ] The [checks](DEVELOPMENT.md#checks) pass.

## After publishing

- [ ] Every [route](ARCHITECTURE.md#routes) opens, in Arabic and English, on a phone and a desktop.
- [ ] `/sitemap.xml` and `/robots.txt` show the production domain.
- [ ] A shared link shows the right title and image.

`/admin` is public but harmless: it changes only the visitor's own browser.
