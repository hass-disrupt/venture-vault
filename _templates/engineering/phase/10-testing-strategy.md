---
title: "[Phase Name] — Testing Strategy & QA Plan"
status: "template"
version: "1.0"
created: "2026-03-12"
updated: "2026-03-12"
owner: "QA Lead"
tags: ["phase", "testing", "qa", "quality"]
---

# [Phase Name] — Testing Strategy & QA Plan

<!-- GUIDANCE: Document QA approach: unit tests, integration tests, E2E tests, coverage targets, test data, and acceptance criteria.
This is the QA blueprint—it ensures quality standards are met before shipping. -->

**Phase:** PX
**Testing Framework:** [Jest / Vitest / Cypress / Playwright / other]
**Coverage Target:** [e.g., 80% code coverage, 100% critical paths]
**Updated:** 2026-03-12

## Testing Pyramid

<!-- GUIDANCE: Visualize the testing strategy: unit → integration → E2E.
Show effort allocation and what each level tests. -->

```
                    ▲
                   ╱ ╲
                  ╱   ╲  E2E Tests (10%)
                 ╱─────╲  User-facing flows, cross-system integration
                ╱       ╲
               ╱─────────╲  Integration Tests (30%)
              ╱           ╲ Service-to-service, API contracts, database
             ╱─────────────╲ Unit Tests (60%)
            ╱               ╲ Individual functions, hooks, components
           ╱─────────────────╲
```

**Allocation:**
- **Unit Tests:** 60% of effort — Fast feedback, high coverage
- **Integration Tests:** 30% of effort — Cross-system validation
- **E2E Tests:** 10% of effort — Critical user flows only

---

## Unit Testing

<!-- GUIDANCE: What gets unit tested? Coverage targets? Test examples? -->

**What to Test:**
- Business logic (calculations, validations, transformations)
- Utility functions
- React hooks and components
- Service methods
- Error conditions and edge cases

**Files to Cover:**
- `apps/api/src/services/**`
- `apps/api/src/lib/**`
- `apps/web/src/lib/hooks/**`
- `apps/web/src/components/**` (isolated, no real API)

**Coverage Target:** 80%

**Testing Tools:**
- **Backend:** Jest, ts-jest
- **Frontend:** Vitest or Jest
- **React Components:** React Testing Library (not snapshots)

**Example Unit Test:**

```typescript
// apps/api/src/services/__tests__/inventoryService.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { calculateAvailableQuantity } from '../inventoryService';

describe('InventoryService', () => {
  describe('calculateAvailableQuantity', () => {
    it('should return quantity minus reserved', () => {
      const result = calculateAvailableQuantity(100, 25);
      expect(result).toBe(75);
    });

    it('should not return negative quantities', () => {
      const result = calculateAvailableQuantity(50, 100);
      expect(result).toBe(0); // or throw error, depending on logic
    });

    it('should handle zero inputs', () => {
      expect(calculateAvailableQuantity(0, 0)).toBe(0);
    });
  });
});
```

**Mock Strategy:**
- Mock external APIs (HTTP calls)
- Mock database calls in unit tests; use real DB in integration tests
- Use Jest/Vitest mocks for dependencies

---

## Integration Testing

<!-- GUIDANCE: Test interactions between components, services, and the database. -->

**What to Test:**
- API endpoint behaviors (request → response)
- Service-to-database interactions
- Cross-service workflows
- Event/message publishing and consumption
- Authentication and authorization
- Data consistency across systems

**Test Setup:**
- Use a test database (PostgreSQL in Docker, or SQLite for speed)
- Seed test data before each test
- Clean up after each test

**Example Integration Test:**

```typescript
// apps/api/src/routes/__tests__/productRoutes.integration.test.ts
import request from 'supertest';
import { app } from '../../app';
import { db } from '../../lib/database';

describe('POST /api/v1/products', () => {
  beforeEach(async () => {
    // Seed test seller
    await db.query('INSERT INTO sellers (id, name) VALUES ($1, $2)',
      ['seller-1', 'Test Seller']
    );
  });

  afterEach(async () => {
    // Clean up
    await db.query('DELETE FROM products');
    await db.query('DELETE FROM sellers');
  });

  it('should create a product with valid data', async () => {
    const response = await request(app)
      .post('/api/v1/products')
      .set('Authorization', 'Bearer test-token-seller-1')
      .send({
        name: 'Test Product',
        price: 29.99,
        category: 'Electronics',
      });

    expect(response.status).toBe(201);
    expect(response.body.data.id).toBeDefined();
    expect(response.body.data.name).toBe('Test Product');
  });

  it('should validate required fields', async () => {
    const response = await request(app)
      .post('/api/v1/products')
      .set('Authorization', 'Bearer test-token-seller-1')
      .send({ price: 29.99 }); // Missing name

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('should enforce seller isolation', async () => {
    // Seller 1 creates a product
    const product = await db.query(
      'INSERT INTO products (seller_id, name, price) VALUES ($1, $2, $3) RETURNING *',
      ['seller-1', 'Product A', 29.99]
    );

    // Seller 2 tries to update it
    const response = await request(app)
      .patch(`/api/v1/products/${product.rows[0].id}`)
      .set('Authorization', 'Bearer test-token-seller-2')
      .send({ name: 'Hacked Name' });

    expect(response.status).toBe(403);
  });
});
```

**Database Setup for Tests:**

```bash
# .env.test
DATABASE_URL=postgresql://testuser:testpass@localhost:5432/test_db

# Before tests run (in setup script)
# 1. Create test database
# 2. Run migrations
# 3. Seed test data
# 4. Run tests
# 5. Clean up test database
```

---

## End-to-End Testing

<!-- GUIDANCE: Test complete user journeys across frontend, backend, and database. -->

**What to Test:**
- Core happy paths (1-2 per major feature)
- Critical error scenarios
- Multi-step workflows
- User role-based access
- Data persistence across page reloads

**Tools:** Playwright or Cypress

**Test Count:** 5-10 E2E tests per phase (not comprehensive; focus on critical paths)

**Example E2E Test:**

```typescript
// apps/web/tests/e2e/productCreation.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Product Creation Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Log in as seller
    await page.goto('/login');
    await page.fill('input[name="email"]', 'seller@test.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button:has-text("Sign In")');
    await page.waitForURL('/dashboard');
  });

  test('should create and publish a product', async ({ page }) => {
    // Navigate to product creation
    await page.click('button:has-text("New Product")');
    await expect(page).toHaveURL('/products/create');

    // Fill form
    await page.fill('input[name="name"]', 'Blue Headphones');
    await page.fill('input[name="price"]', '79.99');
    await page.fill('textarea[name="description"]', 'High-quality wireless headphones');

    // Upload image
    await page.locator('input[type="file"]').setInputFiles('./tests/fixtures/headphones.jpg');
    await page.waitForSelector('img[alt="Blue Headphones"]'); // Image preview

    // Submit
    await page.click('button:has-text("Publish")');
    await page.waitForURL(/\/products\/\d+/);

    // Verify product is live
    const productName = await page.locator('h1').textContent();
    expect(productName).toBe('Blue Headphones');
    expect(page.locator('text=79.99')).toBeVisible();
  });

  test('should show validation errors', async ({ page }) => {
    await page.click('button:has-text("New Product")');

    // Try to submit without required fields
    await page.click('button:has-text("Publish")');

    // Expect validation errors
    await expect(page.locator('text=Name is required')).toBeVisible();
    await expect(page.locator('text=Price must be greater than 0')).toBeVisible();
  });
});
```

---

## Test Data & Fixtures

<!-- GUIDANCE: How is test data created and managed? Fixtures for consistent testing. -->

**Test Data Strategy:**
- **Unit Tests:** Minimal mocked data
- **Integration Tests:** Seeded from `tests/fixtures/seed.sql`
- **E2E Tests:** Created dynamically during test or from factories

**Fixtures Location:** `tests/fixtures/`

**Example Seed Data:**

```sql
-- tests/fixtures/seed.sql
INSERT INTO sellers (id, name, email, status) VALUES
  ('seller-1', 'Test Seller 1', 'seller1@test.com', 'active'),
  ('seller-2', 'Test Seller 2', 'seller2@test.com', 'active');

INSERT INTO products (id, seller_id, name, price, status) VALUES
  ('prod-1', 'seller-1', 'Product A', 29.99, 'active'),
  ('prod-2', 'seller-1', 'Product B', 49.99, 'draft'),
  ('prod-3', 'seller-2', 'Product C', 19.99, 'active');

INSERT INTO inventory (product_id, quantity, reserved) VALUES
  ('prod-1', 100, 10),
  ('prod-2', 0, 0),
  ('prod-3', 50, 5);
```

**Factory Functions (for dynamic data):**

```typescript
// tests/factories/productFactory.ts
export async function createTestProduct(
  overrides?: Partial<Product>
): Promise<Product> {
  const seller = await createTestSeller();

  const product = {
    name: 'Test Product',
    price: 29.99,
    status: 'active',
    seller_id: seller.id,
    ...overrides,
  };

  return db.query(
    'INSERT INTO products (...) VALUES (...) RETURNING *',
    Object.values(product)
  );
}
```

---

## Performance Testing

<!-- GUIDANCE: Load testing, response time benchmarks, database query performance. -->

**Performance Targets:**
- **API Response Time (p95):** < 200ms
- **API Response Time (p99):** < 500ms
- **Database Query Time:** < 100ms (for most queries)
- **Frontend Page Load (TTI):** < 2 seconds
- **Concurrent Users Supported:** [e.g., 100 per node]

**Load Testing Tools:** Apache JMeter, k6, or Locust

**Example Load Test:**

```javascript
// tests/load/productAPI.load.ts
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 100 },  // Ramp up to 100 users
    { duration: '5m', target: 100 },  // Stay at 100 users
    { duration: '2m', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<200', 'p(99)<500'],
    http_req_failed: ['rate<0.1'],
  },
};

export default function () {
  const authToken = __ENV.AUTH_TOKEN;

  // Fetch products
  const response = http.get('https://api.example.com/v1/products?limit=50', {
    headers: { Authorization: `Bearer ${authToken}` },
  });

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 200ms': (r) => r.timings.duration < 200,
  });

  sleep(1);
}
```

---

## Regression Testing

<!-- GUIDANCE: Automated tests that prevent regressions in existing functionality. -->

**Regression Test Suite:**
- Re-run all unit tests
- Re-run all integration tests
- Smoke tests on critical paths (E2E)

**Execution:** On every commit (in CI/CD)

**Flaky Test Policy:**
- Log flaky tests (tests that sometimes fail randomly)
- Investigate root cause (async issues, race conditions, timing)
- Fix or quarantine until fixed

---

## Accessibility Testing

<!-- GUIDANCE: Automated + manual accessibility checks. -->

**WCAG 2.1 Level AA Compliance**

**Automated Tools:**
- axe-core (automated accessibility testing)
- Pa11y (CLI accessibility testing)
- Lighthouse (Chrome DevTools)

**Example Axe Test:**

```typescript
// Integrate with E2E tests
import { injectAxe, checkA11y } from 'axe-playwright';

test('should have no accessibility violations', async ({ page }) => {
  await page.goto('/dashboard');
  await injectAxe(page);
  await checkA11y(page, null, {
    detailedReport: true,
    detailedReportOptions: { html: true },
  });
});
```

**Manual Testing Checklist:**
- [ ] Keyboard navigation (Tab, Enter, Esc)
- [ ] Screen reader (NVDA, JAWS, VoiceOver)
- [ ] Color contrast (4.5:1 for text, 3:1 for graphics)
- [ ] Form labels and error messages
- [ ] Focus indicators visible

---

## Security Testing

<!-- GUIDANCE: OWASP Top 10 vulnerabilities, input validation, auth/authz. -->

**Security Test Cases:**

| Vulnerability | Test | How to Verify |
|---------------|------|---------------|
| SQL Injection | Pass `'; DROP TABLE users; --` to search field | Should be escaped/parameterized |
| XSS | Inject `<img src=x onerror="alert('xss')">` in text field | Should be sanitized on save and render |
| CSRF | Form submit without CSRF token | Should reject with 403 |
| Broken Auth | Access user A's data with user B's token | Should reject with 403 |
| Sensitive Data | Check if passwords/tokens logged in browser console | Should never be logged |

---

## Test Execution & CI/CD

<!-- GUIDANCE: How tests are run in CI/CD pipeline. -->

**GitHub Actions Workflow Example:**

```yaml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: testpass
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5

    steps:
      - uses: actions/checkout@v3

      - uses: actions/setup-node@v3
        with:
          node-version: 18

      - run: npm ci

      # Run unit tests
      - run: npm run test:unit

      # Run integration tests
      - run: npm run test:integration

      # Run E2E tests
      - run: npm run test:e2e

      # Coverage report
      - run: npm run test:coverage
      - uses: codecov/codecov-action@v3
```

---

## Test Reporting & Metrics

<!-- GUIDANCE: How do we track test quality and results? -->

**Metrics to Track:**
- Test coverage (% of code covered)
- Test execution time (regression over time)
- Flaky test rate (%)
- Defect escape rate (bugs found in production vs. QA)

**Reporting Tools:**
- Coverage: Codecov, Istanbul
- Test Results: Allure, TestRail
- Metrics Dashboard: [DataDog, Grafana, etc.]

---

## Acceptance Criteria Validation

<!-- GUIDANCE: How do we verify acceptance criteria are met? -->

**Acceptance Testing Checklist:**

For each feature:
- [ ] All unit tests passing
- [ ] All integration tests passing
- [ ] All E2E tests passing (critical paths)
- [ ] Code coverage ≥ 80%
- [ ] No security vulnerabilities (OWASP)
- [ ] Accessibility audit passed (axe or manual)
- [ ] Performance benchmarks met
- [ ] Product acceptance sign-off

---

**Related Documents:**
- **12-acceptance-criteria.md** — Definition of done
- **08-api-contracts.md** — API testing approach
- **07-frontend.md** — Component testing
- **CHANGELOG.md** — Bug fixes and test improvements
