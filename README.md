<div align="center">

<img src="docs/assets/readme-banner.webp" alt="NEW CETRiS by El-Gioushy Industrial Detergents: four 1-liter spray bottles in green, orange, purple and white" width="100%">

<br>

**The Arabic-first product website for NEW CETRiS, a multi-purpose cleaner by El-Gioushy Industrial Detergents.**

[![Frontend CI](https://github.com/AqarCode-Company/NEW-CETRiS-ElGioushy-Eg/actions/workflows/frontend.yml/badge.svg?branch=main)](https://github.com/AqarCode-Company/NEW-CETRiS-ElGioushy-Eg/actions/workflows/frontend.yml)
[![Backend CI](https://github.com/AqarCode-Company/NEW-CETRiS-ElGioushy-Eg/actions/workflows/backend.yml/badge.svg?branch=main)](https://github.com/AqarCode-Company/NEW-CETRiS-ElGioushy-Eg/actions/workflows/backend.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-123b5d?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-1677b8?logo=react&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-1677b8?logo=tailwindcss&logoColor=white)
![.NET 9](https://img.shields.io/badge/.NET-9-657482?logo=dotnet&logoColor=white)

[Live site](https://new-cetris.vercel.app) · [Quick start](#quick-start) · [Documentation](docs/README.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

</div>

<p dir="rtl" align="right">
موقع <strong>نيو سيترس</strong>، المنظف متعدد الاستخدامات من <strong>الجيوشي للمنظفات الصناعية</strong>. الموقع بالعربي أولًا مع نسخة إنجليزية، ويعرض المنتج واستخداماته والعرض الحالي وطرق التواصل.
</p>

> [!IMPORTANT]
> The site is a frontend-only MVP. The `/admin` dashboard is a demo: its edits stay in one browser, and it has no login. The API in `backend/` is not connected to the site.

## What it does

- **Arabic and English.** Right-to-left Arabic by default, with a language switch that is remembered.
- **Light and dark themes.** Follows the visitor's system setting until they choose one.
- **Focused product pages.** Product, uses, directions, current offer, FAQ, and contact with a map.
- **WhatsApp first.** Every inquiry leads to a WhatsApp chat with a prefilled message.
- **Editable demo content.** `/admin` previews changes to the product, variants, offer, copy, FAQ, and settings.

## Quick start

You need Node.js 22 or later and pnpm 12.

```sh
git clone https://github.com/AqarCode-Company/NEW-CETRiS-ElGioushy-Eg.git
cd NEW-CETRiS-ElGioushy-Eg/el-geoushy
corepack enable pnpm
pnpm install
pnpm dev
```

Open <http://localhost:3000>. No environment variables are needed. To run the API as well, see [Development](docs/DEVELOPMENT.md).

## How it fits together

```mermaid
flowchart LR
  seed["Typed seed data"] --> site["Next.js site"]
  admin["/admin demo"] <--> store[("Browser localStorage")]
  store --> site
  site --> wa["WhatsApp and Google Maps"]
  api["ASP.NET Core API"] -. "not connected yet" .-> site
```

| Path | Contents |
| --- | --- |
| [`el-geoushy/`](el-geoushy/README.md) | The website: Next.js App Router, React, TypeScript, Tailwind CSS |
| [`backend/`](backend/README.md) | ASP.NET Core API, kept for a later phase |
| [`docs/`](docs/README.md) | Architecture, development, content, deployment, API, and releases |
| `.github/` | CI, release workflow, Dependabot, and templates |

## Project status

| Area | Status |
| --- | --- |
| Public site | Working MVP |
| Admin | Browser-only demo with no authentication |
| Backend API | Builds and has tests, but is not connected to the site |
| Releases | Version 0.1.0 is recorded, but no tag is published yet ([details](docs/RELEASES.md)) |

## Contact the brand

[WhatsApp](https://wa.me/201016264326) · [Facebook](https://www.facebook.com/CETRiS1.ElGioushy/) · [Instagram](https://www.instagram.com/new_cetris/) · [TikTok](https://www.tiktok.com/@ahmedelgioushy6)

## License

This repository has no license file, so default copyright applies. Ask the owner before reusing the code, the brand, or the product images.
