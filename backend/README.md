# ElGeoushy API

ASP.NET Core 9 API with Clean Architecture and SQLite. It is kept for a later phase, and the website does not call it.

```sh
dotnet restore
dotnet build
dotnet test
dotnet run --project src/ElGeoushy.Api   # http://localhost:5080
```

In Development, the first run creates `elgeoushy.db` and seeds a demo catalog. Check it at <http://localhost:5080/health>.

Structure, database, and integration plan: [Backend](../docs/BACKEND.md). Endpoints: [API reference](../docs/API.md).
