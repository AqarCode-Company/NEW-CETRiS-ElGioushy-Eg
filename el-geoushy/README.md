# NEW CETRiS website

The Next.js App Router frontend. Arabic is the default language, and there is no backend connection.

```sh
corepack enable pnpm
pnpm install
pnpm dev        # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `pnpm dev` | Development server |
| `pnpm build`, then `pnpm start` | Production build and server |
| `pnpm typecheck` | TypeScript check |
| `pnpm lint` | ESLint |
| `pnpm test` | Unit tests with Vitest |
| `pnpm format` | Format with Prettier |

Structure, routes, and data flow: [Architecture](../docs/ARCHITECTURE.md). Setup and checks: [Development](../docs/DEVELOPMENT.md).
