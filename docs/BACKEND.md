# Backend

An ASP.NET Core 9 API with Clean Architecture and SQLite. It is kept for a later phase: the website does not call it, and it is not deployed.

> [!NOTE]
> Microsoft ended support for .NET 9 on November 10, 2026. Move to .NET 10 (LTS) before this API goes to production.

## Projects

Dependencies point inward: `Api -> Infrastructure -> Application -> Domain`.

| Project | Responsibility |
| --- | --- |
| `ElGeoushy.Domain` | Entities, business rules, `DomainException` |
| `ElGeoushy.Application` | Use cases, DTOs, `IApplicationDbContext` |
| `ElGeoushy.Infrastructure` | EF Core context, configurations, migrations, seeding |
| `ElGeoushy.Api` | Endpoints, request contracts, error handling, rate limits |
| `ElGeoushy.Domain.UnitTests` | Business rule tests |
| `ElGeoushy.Application.UnitTests` | Handler tests with EF Core InMemory |
| `ElGeoushy.Api.IntegrationTests` | HTTP tests against an in-memory SQLite database |

Commands to run and check the API are in [Development](DEVELOPMENT.md). Endpoints are in the [API reference](API.md).

## Configuration

Settings are in `src/ElGeoushy.Api/appsettings.json`. Environment variables override them.

| Setting | Environment variable |
| --- | --- |
| `ConnectionStrings:DefaultConnection` | `ConnectionStrings__DefaultConnection` |
| `Cors:AllowedOrigins` (array) | `Cors__AllowedOrigins__0` |

## Database

On startup, `DbInitializer` applies the EF Core migrations. In Development it also seeds a demo catalog when there are no categories. The default database is `elgeoushy.db`, which Git ignores.

To change the schema, add a migration from `backend/` and review it:

```sh
dotnet ef migrations add <Name> --project src/ElGeoushy.Infrastructure --startup-project src/ElGeoushy.Api
```

This needs the `dotnet-ef` tool. Back up production data before deploying a migration. A database created before migrations were introduced needs a one-time adoption plan, because the first migration expects an empty database.

## Adding a feature

1. **Domain:** add the entity and keep its rules in methods, as in `Product.EnsureValid`.
2. **Application:** add a request record and a handler under `Features/<Area>/`, and register the handler in `DependencyInjection.cs`.
3. **Api:** add a contract if the request has a body, then map the endpoint in `Endpoints/` and call the mapping from `Program.cs`.
4. **Tests:** cover the rule, the handler, and the endpoint in the matching test project.

## Connecting the site

This is a proposal; none of it exists yet. The site reads its data through the `SiteRepository` interface, so an HTTP implementation can replace the browser one without changing the UI. The current endpoints describe a multi-product catalog, while the site has one product, so agree on the API design first.

| Proposed endpoint | Purpose |
| --- | --- |
| `GET /api/v1/product` | Product, visible variants, and current offer |
| `GET /api/v1/content/{locale}` | Page text and FAQ in `ar` or `en` |
| `GET /api/v1/site-settings` | Contact and map settings |
| `POST /api/v1/inquiries` | Validated, rate-limited inquiries |

## Before production

- [ ] Supported .NET version
- [ ] Admin login with server-side sessions, roles, CSRF protection, and an audit log
- [ ] A production database, with backups and reviewed migrations
- [ ] Media in object storage
- [ ] Rate limits at the reverse proxy
- [ ] Secrets in the hosting platform's secret store
