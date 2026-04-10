---
title: API Specifications
status: active
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: Architecture
tags: [api, specs, contracts, endpoints]
---

# API Specifications

This directory documents all API endpoints, contracts, and integration points for your system.

## Structure

Each API or API suite gets a folder with multiple spec files:

```
specs/apis/
├── README.md (this file)
├── public-api/
│   ├── spec.md (OpenAPI 3.0 or summary)
│   ├── endpoints.md (all routes with examples)
│   ├── auth.md (authentication & authorization)
│   └── errors.md (error codes & messages)
├── internal-api/
│   ├── spec.md
│   ├── endpoints.md
│   └── auth.md
└── webhooks/
    ├── spec.md
    ├── events.md
    └── retry-policy.md
```

## Anatomy of an Endpoint Spec

Each endpoint spec file should include:

### 1. Route & Method

```
POST /api/v1/users
GET /api/v1/users/{userId}
PATCH /api/v1/users/{userId}
DELETE /api/v1/users/{userId}
```

### 2. Authentication

```yaml
auth:
  type: Bearer JWT
  header: Authorization
  example: "Authorization: Bearer eyJhbGc..."
  scopes: [user:read, user:write, admin]
```

### 3. Request Schema

Use JSON Schema or Zod-style description:

```json
{
  "name": "CreateUserRequest",
  "type": "object",
  "required": ["email", "name"],
  "properties": {
    "email": {
      "type": "string",
      "format": "email",
      "description": "User email address"
    },
    "name": {
      "type": "string",
      "minLength": 1,
      "maxLength": 100
    },
    "role": {
      "type": "string",
      "enum": ["admin", "user", "guest"],
      "default": "user"
    }
  }
}
```

### 4. Response Schema

```json
{
  "name": "User",
  "type": "object",
  "properties": {
    "id": { "type": "string", "format": "uuid" },
    "email": { "type": "string" },
    "name": { "type": "string" },
    "createdAt": { "type": "string", "format": "date-time" },
    "updatedAt": { "type": "string", "format": "date-time" }
  }
}
```

### 5. HTTP Status Codes

```
200 OK - Success
201 Created - Resource created
400 Bad Request - Invalid input
401 Unauthorized - Missing/invalid auth
403 Forbidden - Auth valid but not allowed
404 Not Found - Resource not found
409 Conflict - Resource already exists
422 Unprocessable Entity - Validation failed
429 Too Many Requests - Rate limited
500 Internal Server Error - Server error
```

### 6. Error Response Format

```json
{
  "error": {
    "code": "INVALID_EMAIL",
    "message": "Email format is invalid",
    "details": {
      "field": "email",
      "value": "not-an-email"
    }
  }
}
```

### 7. Rate Limits & Throttling

```yaml
rate_limits:
  authenticated:
    requests_per_minute: 100
    requests_per_hour: 5000
  anonymous:
    requests_per_minute: 10
    requests_per_hour: 100
  headers:
    - X-RateLimit-Limit
    - X-RateLimit-Remaining
    - X-RateLimit-Reset
```

### 8. Pagination

For list endpoints, specify pagination:

```yaml
pagination:
  style: cursor-based
  parameters:
    limit: { type: integer, default: 20, max: 100 }
    cursor: { type: string, nullable: true }
  response:
    items: array
    next_cursor: string (null if end)
    has_more: boolean
```

### 9. Examples

Always include complete request/response examples:

```bash
# Request
curl -X POST https://api.company.com/api/v1/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${TOKEN}" \
  -d '{
    "email": "alice@company.com",
    "name": "Alice Chen"
  }'

# Response
HTTP/1.1 201 Created
Content-Type: application/json

{
  "id": "user_2h4c8s9d",
  "email": "alice@company.com",
  "name": "Alice Chen",
  "role": "user",
  "createdAt": "2026-03-09T14:30:00Z",
  "updatedAt": "2026-03-09T14:30:00Z"
}
```

---

## Common Patterns

### REST Conventions

| Operation | Method | Path | Returns |
|-----------|--------|------|---------|
| List | GET | `/resource` | Array of resources |
| Read | GET | `/resource/{id}` | Single resource |
| Create | POST | `/resource` | Created resource + 201 |
| Update | PATCH | `/resource/{id}` | Updated resource |
| Delete | DELETE | `/resource/{id}` | 204 No Content |

### tRPC Router Patterns (if using tRPC)

Instead of traditional REST, tRPC routes are organized by domain:

```
src/server/api/routers/
├── user.ts (users.list, users.get, users.create, users.update)
├── product.ts (products.list, products.get)
├── order.ts (orders.create, orders.list, orders.refund)
```

Document tRPC procedures like:

```
Procedure: users.create
Input Type: CreateUserInput (see schemas/user.zod)
Output Type: User (see schemas/user.zod)
Auth Required: true
Description: Creates a new user account
```

---

## API Versioning

```
GET /api/v1/users      # Version 1 (stable)
GET /api/v2/users      # Version 2 (new features)
GET /api/beta/users    # Beta (experimental)
```

Deprecation policy:
- Announce deprecation 3 months before
- Keep deprecated version running for 6 months
- Provide migration guide

---

## Authentication & Authorization

### Bearer Token (JWT)

```yaml
type: Bearer JWT
example: "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
claims:
  sub: user_id
  aud: your_api
  iat: issued_at
  exp: expires_at
  scopes: [user:read, user:write]
```

### API Key

```yaml
type: API Key
header: X-API-Key
example: "X-API-Key: sk_live_abc123xyz789"
```

### OAuth 2.0

```yaml
type: OAuth 2.0
grant_types: [authorization_code, refresh_token]
auth_url: https://auth.company.com/oauth/authorize
token_url: https://auth.company.com/oauth/token
scopes: [read:users, write:orders, admin:all]
```

---

## Webhooks (if applicable)

If your API sends webhooks, document:

```yaml
webhook_endpoints:
  - event: user.created
    payload_example:
      user_id: "user_2h4c8s9d"
      email: "alice@company.com"
      created_at: "2026-03-09T14:30:00Z"
  - event: order.completed
    payload_example:
      order_id: "order_xyz"
      user_id: "user_2h4c8s9d"
      total: 9999
    retry_policy:
      max_retries: 5
      backoff: exponential
      timeout: 30s
```

See `specs/apis/webhooks/` for full webhook specs.

---

## Related Docs

- **Schemas:** See `specs/schemas/` for data model definitions
- **Database:** See `06-Architecture/Database/` for ER diagrams
- **Architecture:** See `06-Architecture/ADRs/` for design decisions
- **tRPC Router:** See `07-Engineering/Code-Specs/` for full router specs

---

## Checklist for New Endpoints

Before marking an API endpoint spec as complete:

- [ ] Endpoint path and method documented
- [ ] Authentication requirement specified
- [ ] Request schema complete with examples
- [ ] Response schema complete with examples
- [ ] All HTTP status codes listed
- [ ] Error response format specified
- [ ] Rate limits documented
- [ ] Pagination (if applicable) documented
- [ ] Curl/code example provided
- [ ] Cross-linked to related schemas

---

## Tools

Recommended tools for API documentation:

- **OpenAPI 3.0** — Industry standard (can auto-generate from code)
- **Postman** — API testing & documentation
- **Swagger UI** — Interactive API documentation
- **tRPC** — Type-safe RPC for TypeScript

---

**Maintaining these specs?** Keep them in sync with code. Run linting:

```bash
npx openapi-lint specs/apis/*/spec.yaml
```

