---
title: Schemas & Data Models
status: active
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: Architecture
tags: [schemas, data-models, zod, database, validation]
---

# Schemas & Data Models

This directory documents all data schemas, validation rules, and data structure definitions for your system.

## Structure

Schemas are organized by domain:

```
specs/schemas/
├── README.md (this file)
├── user.schema.md (User entity & validations)
├── product.schema.md (Product entity & validations)
├── order.schema.md (Order entity & validations)
├── shared-types.schema.md (Shared enums, constants)
└── validation-rules.md (Cross-schema validation rules)
```

## Schema Document Template

Each schema file follows this structure:

### 1. Entity Definition

```yaml
entity: User
description: Represents a user account in the system
table: users (if database entity)
extends: BaseEntity
```

### 2. Fields

```yaml
fields:
  id:
    type: string (UUID)
    required: true
    description: Unique identifier
    example: "user_2h4c8s9d"
    constraints:
      - format: uuid
      - immutable: true
  
  email:
    type: string
    required: true
    description: User email address
    example: "alice@company.com"
    constraints:
      - format: email
      - unique: true
      - maxLength: 255
      - pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
  
  name:
    type: string
    required: true
    description: User's full name
    example: "Alice Chen"
    constraints:
      - minLength: 1
      - maxLength: 100
  
  role:
    type: enum
    required: true
    description: User role in system
    example: "user"
    values: [admin, user, guest]
    default: "user"
  
  createdAt:
    type: datetime
    required: true
    description: Account creation timestamp
    constraints:
      - immutable: true
      - format: ISO 8601
  
  updatedAt:
    type: datetime
    required: true
    description: Last update timestamp
    constraints:
      - auto-updated: true
      - format: ISO 8601
```

### 3. Zod Schema (TypeScript)

If you're using Zod for validation:

```typescript
import { z } from 'zod';

export const userSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().min(1).max(100),
  role: z.enum(['admin', 'user', 'guest']).default('user'),
  createdAt: z.date().or(z.string().datetime()),
  updatedAt: z.date().or(z.string().datetime()),
});

export type User = z.infer<typeof userSchema>;

// Infer input type (before parsing)
export type CreateUserInput = z.infer<typeof userSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
})>;
```

### 4. Database Schema

If this entity maps to a database table:

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'user',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT email_format CHECK (email ~* '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'),
  CONSTRAINT name_not_empty CHECK (LENGTH(name) > 0)
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
```

### 5. Relations

If this entity has relationships to other entities:

```yaml
relations:
  orders:
    type: one-to-many
    target: Order
    foreign_key: user_id
    description: All orders placed by this user
  
  profile:
    type: one-to-one
    target: UserProfile
    foreign_key: user_id
    description: Extended user profile information
  
  teams:
    type: many-to-many
    target: Team
    junction_table: team_members
    description: Teams this user belongs to
```

### 6. Validation Rules

```yaml
validation_rules:
  email_unique:
    rule: No two users can have the same email
    enforcement: database unique constraint + application check
  
  role_immutable_for_users:
    rule: Users cannot change their own role (only admins can)
    enforcement: application-level authorization check
  
  name_required:
    rule: name must not be empty
    enforcement: Zod required validation + database NOT NULL
```

### 7. Examples

```json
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

## Common Field Types

| Type | Usage | Example | Constraints |
|------|-------|---------|-------------|
| **string** | Text data | "Alice", "alice@company.com" | minLength, maxLength, pattern |
| **number** | Integers | 42, 1000 | min, max, multipleOf |
| **decimal** | Floating point | 19.99, 99.99 | min, max, precision |
| **boolean** | True/false | true, false | required/optional |
| **datetime** | Timestamps | "2026-03-09T14:30:00Z" | format, immutable |
| **date** | Dates only | "2026-03-09" | format |
| **enum** | Fixed set of values | "admin", "user", "guest" | values list |
| **uuid** | Unique identifier | "550e8400-e29b-41d4-a716-446655440000" | format |
| **json** | Nested objects | `{"key": "value"}` | schema |
| **array** | Lists | `["item1", "item2"]` | minItems, maxItems |

---

## Form Schemas

For frontend validation, create form-specific schemas:

```typescript
// specs/schemas/user-form.schema.ts
export const createUserFormSchema = z.object({
  email: z.string()
    .email('Must be a valid email')
    .max(255, 'Email must be less than 255 characters'),
  name: z.string()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters'),
  role: z.enum(['admin', 'user', 'guest'])
    .default('user'),
  agreeToTerms: z.boolean()
    .refine(val => val === true, 'You must agree to terms'),
});

export type CreateUserForm = z.infer<typeof createUserFormSchema>;
```

---

## Shared Types

Common enums and constants shared across schemas:

```yaml
# specs/schemas/shared-types.schema.md

enums:
  UserRole:
    - admin
    - user
    - guest
  
  OrderStatus:
    - pending
    - confirmed
    - shipped
    - delivered
    - cancelled
  
  PaymentMethod:
    - credit_card
    - debit_card
    - paypal
    - stripe

constants:
  MAX_USER_EMAIL_LENGTH: 255
  MAX_USER_NAME_LENGTH: 100
  MAX_ORDER_DESCRIPTION_LENGTH: 1000
  DEFAULT_PAGE_SIZE: 20
  MAX_PAGE_SIZE: 100
```

---

## Cross-Schema Validation

Rules that span multiple schemas:

```yaml
validation_rules:
  user_team_membership:
    rule: A user can only be removed from a team if they have no active orders for that team
    involves: [User, Team, Order]
    enforcement: application-level check in order deletion
  
  order_inventory_sync:
    rule: When an Order is created, Product inventory must be decremented
    involves: [Order, Product]
    enforcement: database transaction with trigger
```

---

## Migration & Evolution

Track schema changes over time:

```yaml
migrations:
  - version: "1.0"
    date: "2026-01-01"
    changes:
      - created: User entity
      - created: Order entity
  
  - version: "1.1"
    date: "2026-02-15"
    changes:
      - added: User.profile (one-to-one with UserProfile)
      - added: User.teams (many-to-many with Team)
      - deprecated: User.department_id
  
  - version: "1.2"
    date: "2026-03-09"
    changes:
      - renamed: Order.status_id → Order.status (now enum)
      - added: Order.refund_reason (nullable string)
```

---

## Documentation Checklist

For each schema document:

- [ ] Entity name and description
- [ ] All fields documented with type, constraints, examples
- [ ] Zod schema provided (if TypeScript)
- [ ] Database schema provided (if database entity)
- [ ] Relations documented
- [ ] Validation rules listed
- [ ] Example JSON provided
- [ ] Linked to API endpoints that use this schema
- [ ] Linked to ADRs that explain design decisions

---

## Related Docs

- **API Specs:** See `specs/apis/` for endpoints that use these schemas
- **Database:** See `06-Architecture/Database/` for full ER diagram and migrations
- **Form Schemas:** See `_templates/design/form-schema.md` for form validation patterns
- **Architecture Decisions:** See `06-Architecture/ADRs/` for design rationale

---

## Tools

Recommended tools for schema documentation:

- **Zod** — TypeScript-first schema validation
- **JSON Schema** — Industry standard schema format
- **Prisma** — ORM with schema language
- **TypeScript Interfaces** — Type safety

---

**Syncing Schemas to Code:**

Keep schemas in sync with code. Run automated validation:

```bash
npx zod-check specs/schemas/*.schema.ts src/schema/
```

