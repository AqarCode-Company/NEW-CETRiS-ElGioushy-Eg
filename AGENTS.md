# Agent and contributor rules

Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before changing structure, and [docs/CONTENT_AND_BRAND.md](docs/CONTENT_AND_BRAND.md) before changing any public text or image.

## Layout

- `el-geoushy/`: the only frontend. Next.js App Router, React, TypeScript, Tailwind CSS.
- `backend/`: ASP.NET Core API kept for a later phase. The site must not connect to it, and frontend work must not change it.
- `docs/`: one document per subject. Update the existing one rather than adding a second.

## Frontend

- Use pnpm, at the version pinned in `el-geoushy/package.json`.
- Keep `src/app/` route files thin. UI belongs in `src/features/`.
- Keep product data in `src/features/product/data/product.seed.ts`.
- Keep UI text in `src/features/i18n/data/{ar,en}/`, and change both languages together.
- Access `localStorage` and `window` only in Client Components or client-only adapters.
- Use the design tokens in `src/app/globals.css` instead of new hard-coded colors, and check changes in right-to-left layout, dark mode, and at mobile width.
- Keep `/admin` clearly labeled as a demo. It must not suggest security or shared storage.

## Backend

Applies only when a task explicitly asks for backend work.

- Dependencies point inward: `Api -> Infrastructure -> Application -> Domain`.
- Application code uses `IApplicationDbContext`, never the concrete context.
- Keep endpoints thin.

## Content

Do not invent product facts, photos, contact details, reviews, ratings, certifications, or Place IDs.

## Secrets

Never commit secret values. Anything prefixed `NEXT_PUBLIC_` is shipped to the browser and is public.
