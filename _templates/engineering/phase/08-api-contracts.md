---
title: "[Phase Name] — API Contracts & Specifications"
status: "template"
version: "1.0"
created: "2026-03-12"
updated: "2026-03-12"
owner: "API Lead"
tags: ["phase", "api", "contracts", "specification"]
---

# [Phase Name] — API Contracts & Specifications

<!-- GUIDANCE: Document all REST/GraphQL/gRPC endpoints, request/response types, and error handling.
These contracts are the interface between frontend and backend. Keep them stable and versioned. -->

**Phase:** PX
**API Version:** v1
**Base URL:** `https://api.example.com/v1` (or localhost during development)
**Authentication:** [JWT Bearer / OAuth2 / API Key]
**Updated:** 2026-03-12

## API Overview

<!-- GUIDANCE: Summary of this phase's API surface.
Example: "P2 introduces 6 new endpoints for inventory management: create, read, update, delete, bulk import, and analytics." -->

**New Endpoints:** [Number]
**Modified Endpoints:** [Number]
**Deprecated Endpoints:** [Number]
**Rate Limits:** [Requests per minute per user/IP]

---

## Authentication & Authorization

<!-- GUIDANCE: How do clients authenticate? What permissions are checked? -->

**Authentication Method:** [JWT Bearer Token / OAuth2 / API Key]

**Token Format (if JWT):**
```json
{
  "sub": "user-id",
  "email": "user@example.com",
  "role": "seller",
  "exp": 1234567890,
  "iat": 1234567800
}
```

**Authorization Model:**
- **Admin:** Full access to all endpoints
- **Seller:** Access to own data only (filtered by seller_id)
- **Buyer:** Read-only access to public product data
- **Guest:** Limited to public endpoints

**Headers Required:**
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
X-Request-ID: <uuid>  (optional, for tracing)
```

---

## Endpoint Reference

<!-- GUIDANCE: For each endpoint, document: method, path, description, request schema, response schema, errors, examples. -->

### Endpoint 1: [Endpoint Name]

**Method:** `GET | POST | PATCH | DELETE`

**Path:** `/api/v1/[resource]` or `/api/v1/[resource]/{id}`

**Description:** [What does this endpoint do?]

**Authentication:** [Required/Optional; which roles can call this?]

**Request:**

```typescript
// Query parameters (GET only)
interface QueryParams {
  limit?: number;      // Default: 25, Max: 100
  offset?: number;     // Default: 0
  sort?: string;       // e.g., "-created_at" (descending)
  filter?: string;     // e.g., "status:active,type:product"
}

// Request body (POST, PATCH, DELETE)
interface RequestBody {
  name: string;                    // Required, max 255 chars
  description?: string;            // Optional, max 5000 chars
  price: number;                   // Required, > 0
  status?: 'active' | 'draft';    // Default: 'draft'
  tags?: string[];                 // Optional array
}
```

**Response:**

```typescript
// 200 OK - Success
interface SuccessResponse<T> {
  success: true;
  data: T;
  meta?: {
    total?: number;      // For list endpoints
    page?: number;
    pageSize?: number;
  };
}

// Response body example
interface Item {
  id: string;
  name: string;
  description: string;
  price: number;
  status: 'active' | 'draft';
  created_at: ISO8601DateTime;
  updated_at: ISO8601DateTime;
  created_by: string;
}
```

**Error Responses:**

| Status | Code | Description | Example |
|--------|------|-------------|---------|
| 400 | `VALIDATION_ERROR` | Invalid request body | `{ "message": "price must be > 0" }` |
| 401 | `UNAUTHORIZED` | Missing/invalid token | `{ "message": "Missing Authorization header" }` |
| 403 | `FORBIDDEN` | User lacks permission | `{ "message": "Cannot access other sellers' data" }` |
| 404 | `NOT_FOUND` | Resource doesn't exist | `{ "message": "Item not found" }` |
| 409 | `CONFLICT` | Resource already exists | `{ "message": "Item with this SKU already exists" }` |
| 429 | `RATE_LIMITED` | Too many requests | `{ "message": "Rate limit exceeded. Retry after 60 seconds" }` |
| 500 | `INTERNAL_ERROR` | Server error | `{ "message": "Internal server error" }` |

**Rate Limit:**
- **Limit:** 100 requests per minute
- **Headers Returned:**
  ```
  X-RateLimit-Limit: 100
  X-RateLimit-Remaining: 42
  X-RateLimit-Reset: 1234567890
  ```

**Example Request:**

```bash
curl -X GET "https://api.example.com/v1/items?limit=10&offset=0&sort=-created_at" \
  -H "Authorization: Bearer eyJhbGc..." \
  -H "Content-Type: application/json"
```

**Example Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "item-001",
      "name": "Product Name",
      "description": "A detailed product description",
      "price": 29.99,
      "status": "active",
      "created_at": "2026-03-12T10:00:00Z",
      "updated_at": "2026-03-12T10:00:00Z",
      "created_by": "seller-123"
    }
  ],
  "meta": {
    "total": 150,
    "page": 1,
    "pageSize": 10
  }
}
```

---

### Endpoint 2: [Endpoint Name]

[Repeat structure above for each endpoint]

---

## Common Response Formats

<!-- GUIDANCE: Document standard response envelopes used across all endpoints. -->

**Success Envelope:**
```typescript
interface ApiResponse<T> {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
  timestamp: ISO8601DateTime;
}
```

**Error Envelope:**
```typescript
interface ApiError {
  success: false;
  error: {
    code: string;                    // e.g., "VALIDATION_ERROR"
    message: string;                 // Human-readable message
    details?: Record<string, unknown>; // Field-level errors
  };
  timestamp: ISO8601DateTime;
}
```

---

## Pagination

<!-- GUIDANCE: How are large result sets paginated? Cursor-based? Offset-based? -->

**Strategy:** [Offset-based / Cursor-based]

**Parameters:**
```typescript
interface PaginationQuery {
  limit: number;     // 1-100, default: 25
  offset: number;    // 0-indexed, default: 0
}
```

**Response Metadata:**
```json
{
  "meta": {
    "total": 1500,
    "limit": 25,
    "offset": 0,
    "hasMore": true
  }
}
```

---

## Filtering, Sorting, Searching

<!-- GUIDANCE: How can clients filter, sort, and search results? -->

**Filter Format:** `?filter=field1:value1,field2:value2`

**Example Filters:**
- `?filter=status:active` — Items with status='active'
- `?filter=status:active,type:product` — AND logic
- `?filter=price:>100` — Comparison operators
- `?filter=created_at:>=2026-01-01` — Date ranges

**Sort Format:** `?sort=field` (ascending) or `?sort=-field` (descending)

**Example Sorts:**
- `?sort=created_at` — Oldest first
- `?sort=-created_at` — Newest first
- `?sort=-price,name` — Multiple fields (price desc, then name asc)

**Search Format:** `?search=query`

**Example:** `?search=blue%20shoes` — Full-text search

---

## Webhooks (if applicable)

<!-- GUIDANCE: Document outgoing webhooks for event notifications. -->

### Webhook: [Event Name]

**Event Type:** `[entity].[action]` (e.g., `item.created`)

**Trigger:** [When is this webhook fired?]

**Payload Schema:**

```typescript
interface ItemCreatedWebhook {
  id: string;              // Webhook event ID
  type: 'item.created';
  timestamp: ISO8601DateTime;
  data: {
    item: Item;            // Full item object
    seller_id: string;
    event_id: string;      // For idempotency
  };
}
```

**Delivery Guarantee:** [At-least-once / At-most-once / Exactly-once]

**Retry Policy:**
- Max retries: 5
- Backoff: Exponential (1s, 2s, 4s, 8s, 16s)
- Timeout: 30 seconds

**Expected Response:**
```json
{
  "success": true
}
```

**Webhook URL Configuration:**
- Set via: [Admin dashboard / API endpoint / etc.]
- Example: `https://your-service.com/webhooks/items`

---

## Version History & Breaking Changes

<!-- GUIDANCE: Track API versions and document breaking changes. -->

**Current Version:** v1

**Version Timeline:**

| Version | Date | Status | Breaking Changes |
|---------|------|--------|------------------|
| v1 | 2026-03-12 | Current | — (initial release) |
| v0 (deprecated) | 2026-01-01 | Sunset 2026-06-01 | [Changes from v0 → v1] |

**Deprecation Policy:**
- Breaking changes require a major version bump
- Old versions supported for 6 months after new release
- Deprecation warnings sent 3 months before sunset

---

## SDK / Client Libraries

<!-- GUIDANCE: Are typed client libraries provided? -->

**Available SDKs:**
- **JavaScript/TypeScript:** `@company/api-client` (npm)
- **Python:** `company-api` (pip)
- **OpenAPI:** [URL to OpenAPI spec]

**Example TypeScript Usage:**

```typescript
import { ApiClient } from '@company/api-client';

const client = new ApiClient({
  baseURL: 'https://api.example.com',
  token: 'jwt-token',
});

// Type-safe call
const items = await client.items.list({
  limit: 10,
  sort: '-created_at',
});

// Create with validation
const newItem = await client.items.create({
  name: 'Product Name',
  price: 29.99,
  status: 'active',
});
```

---

## Testing & Mocking

<!-- GUIDANCE: How should clients test against this API? -->

**Mock Server:** [Mocked responses available? How to use?]

**Testing Strategy:**
- Unit tests: Mock responses with `jest.mock()` or MSW
- Integration tests: Use staging environment
- E2E tests: Use production environment with test data cleanup

**Example with MSW (Mock Service Worker):**

```typescript
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';

const server = setupServer(
  http.get('https://api.example.com/v1/items', () => {
    return HttpResponse.json({
      success: true,
      data: [{ id: '1', name: 'Test Item' }],
    });
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

---

## Error Handling

<!-- GUIDANCE: Common error scenarios and how to handle them. -->

**Timeout:** Client should retry with exponential backoff (max 3 attempts)

**Rate Limited (429):** Wait until `X-RateLimit-Reset` header timestamp

**Validation Error (400):** Fix request body and resubmit

**Authentication Error (401):** Refresh token or prompt user to re-authenticate

**Permission Error (403):** Handle gracefully; don't expose details to user

**Server Error (5xx):** Retry with exponential backoff; log for debugging

---

## Performance & SLA

<!-- GUIDANCE: What latency and availability targets does this API meet? -->

- **Response Time (p95):** < 200ms
- **Response Time (p99):** < 500ms
- **Availability SLA:** 99.9% uptime
- **Incident Response:** < 15 minutes

---

**Related Documents:**
- **03-data-flow.md** — Data movement and transformations
- **04-schema.md** — Database schema
- **10-testing-strategy.md** — API testing approach
- **OpenAPI Spec:** [Link to auto-generated OpenAPI/Swagger docs]
