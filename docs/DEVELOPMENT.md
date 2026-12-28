# Development

## Requirements

| Tool | Version | Needed for |
| --- | --- | --- |
| Node.js | 22 or later | Site |
| pnpm | 12, pinned in `el-geoushy/package.json` | Site |
| .NET SDK | 9 | API only |

## Run the site

```sh
cd el-geoushy
corepack enable pnpm
pnpm install
pnpm dev
```

The site runs at <http://localhost:3000> and needs no environment variables. The build downloads its fonts from Google Fonts, so it needs internet access.

## Run the API

Only needed for backend work.

```sh
cd backend
dotnet run --project src/ElGeoushy.Api
```

The API runs at <http://localhost:5080>.

## Checks

CI runs the same commands on every pull request that touches the matching folder.

Site, from `el-geoushy/`:

```sh
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm run lint
pnpm run test
pnpm run build
```

API, from `backend/`:

```sh
dotnet restore ElGeoushy.sln
dotnet build ElGeoushy.sln -c Release --no-restore
dotnet test ElGeoushy.sln -c Release --no-build
```

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| A change to the seed data does not appear | Use **Reset demo data** in `/admin`; this browser has saved edits |
| Port 3000 is in use | Use the port that `next dev` prints, or run `pnpm dev --port 3001` |
| `pnpm` is missing or the wrong version | Run `corepack enable pnpm` inside `el-geoushy/` |
| The API fails on an old local database | Delete the local `elgeoushy.db` file and restart to recreate it |
| The API blocks a browser origin | Add the origin to `Cors:AllowedOrigins` in `backend/src/ElGeoushy.Api/appsettings.json` |
