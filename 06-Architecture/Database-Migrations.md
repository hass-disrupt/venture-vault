---
title: Database Migration Conventions & Procedures
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CTO
tags: [database, migrations, supabase, sql, conventions, procedures]
---

# Database Migration Conventions & Procedures

This document defines how we manage database schema changes across development, staging, and production environments using Supabase.

## Philosophy

**Migrations must be:**
1. **Reversible**: Always include rollback SQL
2. **Safe**: No data loss, validate constraints before applying
3. **Tested**: Run on staging before production
4. **Documented**: Clear description of what changed and why
5. **Audited**: Track who applied it and when

**Principle**: Database schema is versioned like application code.

## File Structure

All migrations live in `/database/migrations/`:

```
database/
├── migrations/
│   ├── 20260309140500_add_user_roles_table.sql
│   ├── 20260310092130_add_document_permissions_table.sql
│   ├── 20260311150045_add_user_org_index.sql
│   └── ...
├── seed/
│   ├── development.sql
│   └── production.sql
└── rls/
    ├── policies/
    │   ├── documents_policy.sql
    │   └── users_policy.sql
```

## Naming Convention

**Format**: `YYYYMMDDHHMMSS_descriptive_name.sql`

**Components**:
- `YYYYMMDD`: Date when migration was created
- `HHMMSS`: Time (prevents collisions)
- `descriptive_name`: Snake case, verb-first, clear intention

**Examples**:
```
✓ 20260309140500_add_user_roles_table.sql
✓ 20260310092130_add_document_permissions_table.sql
✓ 20260311150045_add_user_org_index.sql
✓ 20260312101200_backfill_org_id_for_documents.sql
✓ 20260313144530_drop_deprecated_sessions_table.sql

✗ migration_1.sql (no date)
✗ 2026-03-09-add-users.sql (wrong date format)
✗ 20260309_fix_bugs.sql (vague description)
```

## Migration Template

Every migration file must follow this structure:

```sql
-- =============================================================================
-- Migration: YYYYMMDDHHMMSS_descriptive_name
-- Description: [One-line summary of what this migration does]
-- Author: [Your name]
-- Date: YYYY-MM-DD
-- =============================================================================

-- Up (apply migration)
-- ============================================================================

-- [Migration SQL here]

-- Down (rollback migration)
-- ============================================================================

-- [Rollback SQL here - should restore previous state]
```

### Example: Adding a New Table

```sql
-- =============================================================================
-- Migration: 20260309140500_add_user_roles_table
-- Description: Create user_roles table for organization-based role management
-- Author: Engineering Team
-- Date: 2026-03-09
-- =============================================================================

-- Up (apply migration)
-- ============================================================================

CREATE TABLE user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  org_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('owner', 'admin', 'member', 'guest')),
  granted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  granted_by UUID REFERENCES users(id),
  
  UNIQUE(user_id, org_id),
  INDEX user_roles_org_idx (org_id),
  INDEX user_roles_user_idx (user_id)
);

-- Enable RLS
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can view roles within their org
CREATE POLICY user_roles_select ON user_roles
  FOR SELECT
  USING (org_id = current_setting('app.org_id')::uuid);

-- Grant permissions
GRANT SELECT, INSERT, UPDATE, DELETE ON user_roles TO authenticated;

-- Down (rollback migration)
-- ============================================================================

DROP POLICY user_roles_select ON user_roles;
DROP TABLE user_roles;
```

## Migration Best Practices

### 1. Make Migrations Reversible

**Bad** (can't be rolled back):
```sql
-- WRONG - Down would lose data
DROP TABLE users;
```

**Good** (reversible):
```sql
-- Up
ALTER TABLE users ADD COLUMN email_verified BOOLEAN DEFAULT FALSE;

-- Down
ALTER TABLE users DROP COLUMN email_verified;
```

### 2. Data Migrations

For data transformations, use `UPDATE` with `WITH CHECK`:

```sql
-- Up
ALTER TABLE documents ADD COLUMN slug TEXT;

-- Backfill slugs from titles
UPDATE documents SET slug = LOWER(REPLACE(title, ' ', '-')) WHERE slug IS NULL;

-- Add constraint after data is populated
ALTER TABLE documents ALTER COLUMN slug SET NOT NULL;
ALTER TABLE documents ADD UNIQUE(org_id, slug);

-- Down
ALTER TABLE documents DROP CONSTRAINT documents_org_id_slug_key;
ALTER TABLE documents ALTER COLUMN slug DROP NOT NULL;
ALTER TABLE documents DROP COLUMN slug;
```

### 3. Large Table Migrations

For tables with millions of rows, use `CONCURRENTLY`:

```sql
-- Creating index on large table without locking
CREATE INDEX CONCURRENTLY idx_documents_org_created 
ON documents(org_id, created_at);

-- Down
DROP INDEX CONCURRENTLY idx_documents_org_created;
```

### 4. No Data Loss

Always verify data won't be lost:

```sql
-- Bad: This deletes data if org_id is NULL
DELETE FROM documents WHERE org_id IS NULL;

-- Good: Migrate first, then add constraint
ALTER TABLE documents ADD CONSTRAINT documents_org_id_not_null 
  CHECK (org_id IS NOT NULL) NOT VALID;

-- Validate constraint (allows fixing violations incrementally)
ALTER TABLE documents VALIDATE CONSTRAINT documents_org_id_not_null;
```

### 5. Test Rollbacks

Always include rollback SQL and verify it works:

```bash
# Apply migration
supabase db push

# Test rollback
supabase db pull  # Get migrations from prod
# [Rollback and re-apply to verify]
```

## RLS Policy Migrations

Row-Level Security (RLS) policies are often changed alongside schema changes.

### Example: Adding RLS Policy

```sql
-- Up
CREATE POLICY documents_select ON documents
  FOR SELECT
  USING (org_id = current_setting('app.org_id')::uuid);

-- Down
DROP POLICY documents_select ON documents;
```

### Policy Migration Pattern

```sql
-- Up: Create policy carefully
BEGIN;

-- Drop old policy if exists
DROP POLICY IF EXISTS documents_select ON documents;

-- Create new policy
CREATE POLICY documents_select ON documents
  FOR SELECT
  USING (org_id = current_setting('app.org_id')::uuid);

COMMIT;

-- Down: Revert to previous policy
BEGIN;

DROP POLICY IF EXISTS documents_select ON documents;

-- Recreate old policy if there was one
CREATE POLICY documents_select_old ON documents
  FOR SELECT
  USING (true);  -- Or previous condition

COMMIT;
```

## Deployment Workflow

### 1. Local Development

```bash
# Create migration
supabase migration new add_user_roles_table

# This creates: database/migrations/YYYYMMDDHHMMSS_add_user_roles_table.sql

# Edit the migration file with up/down SQL

# Test locally
supabase db push

# Test rollback
supabase db pull

# Verify schema and data
psql [local-db-url] -c "SELECT * FROM user_roles LIMIT 5;"
```

### 2. PR Review

Migration files are reviewed like code:
- [ ] Migration is reversible
- [ ] No data loss
- [ ] Proper naming convention
- [ ] Up and Down sections present
- [ ] Comments explain complex operations
- [ ] Constraints and RLS policies defined

### 3. Staging Deployment

```bash
# Push to staging environment
supabase db push --linked

# Verify on staging
supabase db pull --linked

# Run integration tests against staging schema
npm run test:integration

# Load test if performance-critical
npm run perf:test
```

### 4. Production Deployment

**Blue-Green Deployment Strategy:**

```bash
# 1. Backup production database
supabase db pull --production

# 2. Apply migration to blue environment (read-only clone)
# [Verify on clone first]

# 3. Switch traffic to blue
supabase db switch --env production --target blue

# 4. Monitor for issues
# [Watch logs for errors for 30 minutes]

# 5. Cleanup green (old)
# [Keep as backup for 24 hours before deleting]
```

## Seed Data Management

### Development Seed

File: `database/seed/development.sql`

Use for:
- Test users
- Sample organizations
- Demo data

```sql
-- Insert test org
INSERT INTO organizations (id, name) VALUES
  ('org_dev_123', 'Dev Test Org')
ON CONFLICT DO NOTHING;

-- Insert test user
INSERT INTO users (id, email, org_id) VALUES
  ('user_dev_456', 'test@localhost', 'org_dev_123')
ON CONFLICT DO NOTHING;
```

### Production Seed

File: `database/seed/production.sql`

Use ONLY for:
- System-level data (default roles)
- Configuration
- **Never** test data or demo data

```sql
-- Insert default roles
INSERT INTO roles (id, name, permissions) VALUES
  ('role_owner', 'Owner', '["*"]'),
  ('role_admin', 'Admin', '["users:manage","settings:edit"]'),
  ('role_member', 'Member', '["documents:read","documents:write"]'),
  ('role_guest', 'Guest', '["documents:read"]')
ON CONFLICT DO NOTHING;
```

## Rollback Procedures

### Quick Rollback

If migration breaks production:

```bash
# 1. Identify the failing migration
supabase db list-migrations --env production

# 2. Connect to production database
psql [prod-db-url]

# 3. Run the Down SQL from the migration file
-- [Copy Down SQL here]

# 4. Verify rollback
SELECT * FROM [affected_table] LIMIT 5;

# 5. Notify team
# [Post in #incidents]
```

### Gradual Rollback

For data migrations, rollback in phases:

```sql
-- Phase 1: Remove constraints
ALTER TABLE documents DROP CONSTRAINT IF EXISTS documents_slug_unique;

-- Phase 2: Revert data if needed
UPDATE documents SET slug = NULL WHERE slug NOT LIKE '%-%';

-- Phase 3: Drop column
ALTER TABLE documents DROP COLUMN IF EXISTS slug;
```

### Rollback Testing

Always test rollbacks before deploying to production:

```bash
# On staging
supabase db push  # Apply migration

# [Test the feature]

supabase db pull  # Rollback
# [Verify rollback works and data is consistent]

supabase db push  # Re-apply
# [Verify re-application works]
```

## Validation Checklist

Before deploying a migration to production:

### Pre-Deployment

- [ ] Migration file naming follows `YYYYMMDDHHMMSS_descriptive_name.sql`
- [ ] Up and Down sections clearly separated with comments
- [ ] Down SQL is tested and reversible
- [ ] No `DROP TABLE` without backup plan
- [ ] No data loss in transformation
- [ ] Constraints and indexes created after backfill
- [ ] RLS policies consistent with application logic
- [ ] Comments explain complex SQL

### Testing

- [ ] Tested on local database
- [ ] Rolled back and re-applied successfully
- [ ] Tested on staging environment
- [ ] Integration tests pass
- [ ] Performance tests pass (for large tables)
- [ ] No breaking changes to application code

### Production

- [ ] Backup taken before deployment
- [ ] Deployment window agreed (low traffic time)
- [ ] Rollback plan documented and tested
- [ ] On-call engineer available during deployment
- [ ] Monitoring alerts configured
- [ ] Post-deployment verification plan

## Monitoring & Alerts

### During Migration

Monitor key metrics:

```sql
-- Check slow queries
SELECT query, calls, mean_time 
FROM pg_stat_statements 
WHERE query LIKE '%user_roles%' 
ORDER BY mean_time DESC;

-- Check table bloat
SELECT schemaname, tablename, pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename))
FROM pg_tables
WHERE tablename IN ('user_roles', 'users', 'organizations');

-- Check lock wait time
SELECT * FROM pg_locks WHERE NOT granted;
```

### Post-Migration

Verify integrity:

```sql
-- Verify row counts haven't changed unexpectedly
SELECT COUNT(*) FROM documents;

-- Check for NULL constraint violations
SELECT COUNT(*) FROM documents WHERE org_id IS NULL;

-- Verify indexes created
SELECT * FROM pg_indexes WHERE tablename = 'user_roles';
```

## Related Documents

- `06-Architecture/ADRs/[database-adr].md` — Database technology decisions
- `06-Architecture/Security.md` — RLS policy standards
- Supabase docs: [Migrations guide](https://supabase.com/docs/guides/migrations)

**Last updated**: March 2026
**Next review**: June 2026

