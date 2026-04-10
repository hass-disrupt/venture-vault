---
title: "[Phase Name] — Database Schema"
status: "template"
version: "1.0"
created: "2026-03-12"
updated: "2026-03-12"
owner: "Database Administrator"
tags: ["phase", "schema", "database", "migrations"]
---

# [Phase Name] — Database Schema

<!-- GUIDANCE: Document all tables created or modified in this phase.
Include column definitions, indexes, constraints, RLS policies, and migration SQL.
This is the source of truth for database changes—keep it in sync with actual migrations. -->

**Phase:** PX
**Database:** [PostgreSQL / MySQL / etc.]
**Last Migration:** [Migration file name or timestamp]

## Schema Overview

<!-- GUIDANCE: High-level summary of what's new or changing.
Example: "P2 introduces the product_inventory table (1.2M rows est.), adds seller_id ForeignKey to orders,
and creates indexes for fast lookups by status and created_at." -->

[Describe the logical changes in this phase]

## Tables

<!-- GUIDANCE: For each table, document:
1. Purpose (what does this table store?)
2. Columns (name, type, constraints, default, nullable)
3. Indexes (which columns are indexed, why)
4. Constraints (PK, FK, unique, check)
5. RLS (Row-Level Security) policies if applicable
6. Migration SQL (CREATE, ALTER, or DROP statements)

Use a structured format for clarity. -->

### Table 1: [table_name]

**Purpose:** [What does this table represent? Example: "Stores product inventory records per seller."]

**Estimated Rows:** [e.g., "1-2M rows at scale"]

**Columns:**

| Column | Type | Nullable | Default | Constraint | Description |
|--------|------|----------|---------|-----------|-------------|
| `id` | `BIGINT` | No | `SEQUENCE nextval()` | PRIMARY KEY | Unique identifier |
| `seller_id` | `BIGINT` | No | — | FOREIGN KEY → sellers(id) | Link to seller account |
| `product_id` | `BIGINT` | No | — | FOREIGN KEY → products(id) | Link to product catalog |
| `quantity` | `INT` | No | 0 | CHECK (quantity >= 0) | Current stock level |
| `reserved` | `INT` | No | 0 | CHECK (reserved >= 0) | Quantity reserved in pending orders |
| `reorder_point` | `INT` | Yes | NULL | — | Alert threshold for restocking |
| `status` | `VARCHAR(20)` | No | 'active' | CHECK (status IN (...)) | active, discontinued, archived |
| `created_at` | `TIMESTAMP` | No | `CURRENT_TIMESTAMP` | — | Record creation time |
| `updated_at` | `TIMESTAMP` | No | `CURRENT_TIMESTAMP` | — | Last update time (trigger sets on UPDATE) |

**Indexes:**

```sql
-- Lookup by seller (for seller dashboard)
CREATE INDEX idx_inventory_seller_id ON [table_name](seller_id, status);

-- Lookup by product (for product detail page)
CREATE INDEX idx_inventory_product_id ON [table_name](product_id);

-- Filter by status + created_at (for admin reporting)
CREATE INDEX idx_inventory_status_created ON [table_name](status, created_at DESC);
```

**Constraints:**

```sql
-- Foreign key to sellers table
ALTER TABLE [table_name] ADD CONSTRAINT fk_seller_id
  FOREIGN KEY (seller_id) REFERENCES sellers(id) ON DELETE CASCADE;

-- Foreign key to products table
ALTER TABLE [table_name] ADD CONSTRAINT fk_product_id
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT;

-- Unique constraint (one inventory record per seller per product)
ALTER TABLE [table_name] ADD CONSTRAINT uk_seller_product
  UNIQUE (seller_id, product_id);
```

**Row-Level Security (RLS):**

```sql
-- Sellers can only see their own inventory
CREATE POLICY inventory_seller_isolation ON [table_name]
  USING (seller_id = auth.user_id());

-- Admins can see all
CREATE POLICY inventory_admin_full_access ON [table_name]
  USING (is_admin(auth.user_id()));
```

**Migration SQL (Create):**

```sql
CREATE TABLE [table_name] (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  seller_id BIGINT NOT NULL REFERENCES sellers(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  quantity INT NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  reserved INT NOT NULL DEFAULT 0 CHECK (reserved >= 0),
  reorder_point INT,
  status VARCHAR(20) NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'discontinued', 'archived')),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (seller_id, product_id)
);

CREATE INDEX idx_inventory_seller_id ON [table_name](seller_id, status);
CREATE INDEX idx_inventory_product_id ON [table_name](product_id);
CREATE INDEX idx_inventory_status_created ON [table_name](status, created_at DESC);

-- Enable RLS
ALTER TABLE [table_name] ENABLE ROW LEVEL SECURITY;
CREATE POLICY inventory_seller_isolation ON [table_name]
  USING (seller_id = auth.user_id());
```

### Table 2: [table_name]

<!-- GUIDANCE: Repeat the above structure for each new or modified table. -->

[Same structure as Table 1]

## Modified Tables

<!-- GUIDANCE: If you're altering existing tables, document the change clearly.
Example: "Modified orders table: added inventory_reserved column to track stock reservations." -->

### Table: [existing_table_name]

**Changes:** [What columns are added/removed/modified?]

**Migration SQL:**

```sql
-- Add new column
ALTER TABLE [table_name] ADD COLUMN [column_name] [TYPE] [constraints];

-- Add index for new column
CREATE INDEX idx_[table_name]_[column_name] ON [table_name]([column_name]);
```

## Enums & Custom Types

<!-- GUIDANCE: If using custom PostgreSQL enums or types, define them here. -->

```sql
CREATE TYPE inventory_status AS ENUM ('active', 'discontinued', 'archived');

CREATE TYPE order_event_type AS ENUM ('created', 'shipped', 'delivered', 'returned', 'cancelled');
```

## Triggers

<!-- GUIDANCE: Document any triggers that maintain data consistency or audit trails. -->

### Trigger: [trigger_name]

**Purpose:** [What does this trigger do? Example: "Updates product.updated_at when inventory changes."]

```sql
CREATE OR REPLACE FUNCTION update_[table_name]_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_[table_name]_timestamp
BEFORE UPDATE ON [table_name]
FOR EACH ROW
EXECUTE FUNCTION update_[table_name]_timestamp();
```

## Views (if any)

<!-- GUIDANCE: If creating materialized views or regular views, document them here. -->

### View: [view_name]

**Purpose:** [Why does this view exist? Example: "Aggregates daily inventory changes for reporting."]

```sql
CREATE VIEW [view_name] AS
SELECT
  seller_id,
  DATE(updated_at) as date,
  COUNT(*) as records_changed,
  SUM(quantity) as total_quantity
FROM [table_name]
GROUP BY seller_id, DATE(updated_at);
```

## Migration Checklist

<!-- GUIDANCE: Use this to track migration testing and deployment. -->

- [ ] Migration file created and numbered (e.g., `001_create_inventory.sql`)
- [ ] Migration tested locally with rollback
- [ ] Forward migration tested in staging environment
- [ ] Backward migration (rollback) tested in staging
- [ ] Data validation: [specific checks]
- [ ] Performance tested: [query latency targets]
- [ ] Backups taken before production deployment
- [ ] Documentation updated in this file and code comments
- [ ] Deployed to production

## Performance Assumptions

<!-- GUIDANCE: What assumptions are you making about query performance?
Example: "Assumes inventory lookups by seller_id are <50ms", "Inventory table grows to 10M rows by end of year". -->

- [Performance assumption or target]
- [Growth assumption]
- [Cache/indexing strategy]

---

**Related Documents:**
- **03-data-flow.md** — System data flows
- **06-Architecture/ADRs/** — Data modeling decisions
- **Migrations folder** — Full migration file history
