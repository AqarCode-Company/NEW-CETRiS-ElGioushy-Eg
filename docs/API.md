# API reference

The website does not call this API yet; see the [integration plan](BACKEND.md#connecting-the-site).

The development base URL is `http://localhost:5080`. Responses are JSON.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Service name and links |
| GET | `/health` | Health check |
| GET | `/openapi/v1.json` | OpenAPI document, in Development only |
| GET | `/api/categories` | Categories, ordered by `sortOrder` |
| GET | `/api/products` | Paged list of active products |
| GET | `/api/products/{slug}` | One active product, or `404` |
| POST | `/api/products` | Create a product, in Development only; `404` elsewhere |
| POST | `/api/contact` | Store a contact message |
| POST | `/api/client-errors` | Log a browser error report |

## Limits

| Endpoint | Limit per client IP |
| --- | --- |
| `POST /api/contact` | 5 requests per 10 minutes |
| `POST /api/client-errors` | 30 requests per minute |

Requests over a limit receive `429`, and bodies over 64 KB receive `413`. Limits are kept in memory for each instance, so a deployment with several instances also needs limits at its reverse proxy.

## GET /api/products

Query parameters:

| Name | Type | Default | Notes |
| --- | --- | --- | --- |
| `category` | string | – | Category slug, e.g. `industrial` |
| `search` | string | – | Matches Arabic name or short description |
| `sort` | string | featured | `featured`, `name-asc`, `name-desc` |
| `page` | int | 1 | 1-based |
| `pageSize` | int | 20 | 1–100; other values fall back to 20 |

Response:

```json
{
  "items": [
    {
      "id": 1,
      "slug": "demo-floor-cleaner",
      "nameAr": "منظف أرضيات (تجريبي)",
      "nameEn": null,
      "shortDescription": "منتج تجريبي لتنظيف الأرضيات.",
      "description": null,
      "imageUrl": "/assets/products/product-placeholder.webp",
      "gallery": [],
      "availableSizes": [],
      "usageInstructions": [],
      "specifications": [],
      "isFeatured": true,
      "isDemo": true,
      "categorySlug": "household",
      "categoryName": "منظفات منزلية"
    }
  ],
  "page": 1,
  "pageSize": 20,
  "totalCount": 8,
  "totalPages": 1,
  "hasNextPage": false,
  "hasPreviousPage": false
}
```

## POST /api/contact

```json
{
  "name": "اسم العميل",
  "phone": "201000000000",
  "email": "optional@example.com",
  "subject": "استفسار عن منتج",
  "message": "نص الرسالة"
}
```

Returns `201 Created` with `{ "id": 1 }`. Missing or oversized fields return `400` with details.

| Field | Required | Maximum length |
| --- | --- | --- |
| `name` | Yes | 200 |
| `phone` | Yes | 40 |
| `email` | No | 320 |
| `subject` | Yes | 120 |
| `message` | Yes | 2000 |

## POST /api/client-errors

```json
{
  "message": "Something failed",
  "stack": "Error: ...",
  "route": "/product",
  "mechanism": "react_error_boundary",
  "timestamp": "2026-01-01T00:00:00.000Z"
}
```

Returns `202 Accepted` and writes the report to the API log as a warning. Only `message` is required. Maximum lengths are 4000 for `message`, 12000 for `stack`, 2048 for `route`, and 128 for `mechanism`. Do not send personal data.

## Errors

Broken business rules return `400` as `application/problem+json`:

```json
{
  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",
  "title": "Domain rule violated",
  "status": 400,
  "detail": "A product with slug 'demo-floor-cleaner' already exists.",
  "instance": "/api/products"
}
```

Unexpected failures return `500` in the same ProblemDetails format.
