# API reference

Base path: `/api/v1`

## Public routes
- GET `/health`
- GET `/projects`
- GET `/content/{module}` — published only
- GET `/content/{module}/{slug}` — published only
- POST `/contact`
- POST `/analytics/events`

## Owner routes (HTTP Basic)
- GET `/admin/me`
- GET `/admin/content/{module}`
- POST `/admin/content/{module}`
- PUT `/admin/content/{module}/{id}`
- DELETE `/admin/content/{module}/{id}`
- GET `/admin/contact`
- GET `/admin/analytics/summary`

CMS request example:

```json
{"module":"projects","slug":"sample-project","title":"Sample Project","summary":"A concise overview","dataJson":"{\"technologies\":[\"Java\"]}","published":true,"featured":false,"sortOrder":10}
```
