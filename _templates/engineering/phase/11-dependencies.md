---
title: "[Phase Name] — Dependencies & Sequencing"
status: "template"
version: "1.0"
created: "2026-03-12"
updated: "2026-03-12"
owner: "Engineering Lead"
tags: ["phase", "dependencies", "sequencing", "planning"]
---

# [Phase Name] — Dependencies & Sequencing

<!-- GUIDANCE: Document what this phase requires from previous phases and what it unblocks for future phases.
This is the critical path—it determines project sequencing and parallelization opportunities. -->

**Phase:** PX
**Updated:** 2026-03-12

## Dependency Overview

<!-- GUIDANCE: High-level summary of dependencies and sequencing implications.
Example: "P2 depends on P1's auth system and user table. P2 unblocks P3 (reporting) and P4 (analytics)." -->

[Summarize dependency chain for this phase]

---

## Dependencies FROM Previous Phases

<!-- GUIDANCE: What must be in place before this phase can start?
Include: systems, APIs, data, infrastructure, team skills. -->

### Phase Dependency 1: [Previous Phase Name]

**Dependency:** [What does this phase require from P1?]

**Status:** [Complete / In Progress / Planned]

**Details:**

| Component | Required By | Usage | Status | Risk |
|-----------|-------------|-------|--------|------|
| [Component A] | [Feature X] | [How is it used? e.g., "User authentication for seller login"] | [Complete] | [Low/Medium/High] |
| [Component B] | [Feature Y] | [How is it used?] | [In Progress] | [Risk level] |

**Example Dependency:**

```
P1: User Authentication & Authorization
└─> Provides: Auth service, JWT tokens, user roles, permissions
    ├─ Required by: Seller Dashboard login
    ├─ Required by: Inventory management (seller_id context)
    ├─ Required by: Admin panel access control
    └─ Status: Complete in P1, ongoing in P2
```

**Blockers:**
- [If P1 feature is delayed, impact on P2: describe impact]
- [If P1 feature ships with bugs, impact on P2]

**Risk Mitigation:**
- [Mitigation strategy 1: e.g., "Mock auth service for P2 development"]
- [Mitigation strategy 2: e.g., "Partner with P1 team weekly"]

### Phase Dependency 2: [Previous Phase Name]

[Repeat structure above]

---

## Internal Dependencies (Within This Phase)

<!-- GUIDANCE: Which features must be done before others?
Use this to identify the critical path and parallelization opportunities. -->

**Critical Path (Must Be Done Sequentially):**

```
[Feature 1: Backend Schema]
           ↓
[Feature 2: API Endpoints]
           ↓
[Feature 3: Frontend Pages]
           ↓
[Feature 4: Testing & QA]
           ↓
[Feature 5: Deployment]
```

**Parallel Work (Can Be Done Simultaneously):**

```
[Frontend Pages] ──┐
                   ├─→ [Integration Testing]
[Mobile UI]       ──┘

[Analytics Dashboard] ──┐
                        ├─→ [Performance Testing]
[Monitoring Setup]     ──┘
```

**Detailed Dependency Table:**

| Feature | Depends On | Blocking | Estimated | Owner |
|---------|-----------|----------|-----------|-------|
| [Feature A] | [Previous feature] | [Features it blocks] | 2 weeks | [Engineer] |
| [Feature B] | [Feature A, Feature C] | [Features it blocks] | 1 week | [Engineer] |
| [Feature C] | [None — independent] | [Features it blocks] | 3 days | [Engineer] |

---

## Data Dependencies

<!-- GUIDANCE: What data from previous phases is needed? What data must be migrated or transformed? -->

**Data Migration:**

| Data Type | Source Phase | Target Table | Transformation | Volume | Effort |
|-----------|-------------|--------------|-----------------|--------|--------|
| [User Data] | [P1] | [users table] | [Minimal — same schema] | [10K records] | Low |
| [Product Catalog] | [External] | [products table] | [Normalize categories, enrich with images] | [50K products] | High |

**Data Migration Plan:**

```
Week 1: Schema migration (create new tables)
Week 2: Initial data load (bulk insert)
Week 3: Validation & reconciliation
Week 4: Backfill missing data, optimize indexes
Week 5: UAT & sign-off
```

**Rollback Plan:**
- All migrations are reversible (DOWN scripts)
- Backup created before each migration
- Validation queries run post-migration

---

## Infrastructure Dependencies

<!-- GUIDANCE: Does this phase require new infrastructure? Shared vs. dedicated resources? -->

**Infrastructure Required:**

| Resource | Type | Requirement | Owner | Status |
|----------|------|-------------|-------|--------|
| [RDS Database] | Database | PostgreSQL 15, 100GB, 2 replicas | DevOps | Complete |
| [Redis Cluster] | Cache | 10GB cache for product data | DevOps | In Progress |
| [S3 Bucket] | Storage | 1TB for product images, CDN | DevOps | Planned |

**Shared Resources:**
- [VPC, subnets, security groups] — shared with P1
- [API Gateway] — shared entry point

**New Resources:**
- [Elasticsearch cluster] — for search indexing (P2-specific)
- [Message queue] — for async notifications (P2-specific)

**Resource Allocation:**
- Team: [X EC2 instances for backend, Y for testing]
- Cost estimate: [$ per month]
- Budget approved: [Yes / No / Pending]

---

## External Dependencies

<!-- GUIDANCE: Third-party services, APIs, or integrations this phase needs. -->

**Third-Party Services:**

| Service | Purpose | Readiness | Integration |
|---------|---------|-----------|-------------|
| [Payment Gateway] | Process seller payouts | [Complete] | OAuth2 API |
| [Email Service] | Send order confirmations | [In Progress] | Webhook subscription |
| [Analytics Platform] | Track user behavior | [Planned] | SDK integration |

**Integration Status:**
- [Service A]: Development sandbox ready
- [Service B]: Waiting for API credentials (contact: [person])
- [Service C]: Documentation unclear, need clarification call

**Fallback Plans:**
- If [Service A] unavailable: Use [Alternative Service B]
- If [Service C] delayed: Defer to Phase X

---

## Team & Skills Dependencies

<!-- GUIDANCE: Does this phase require hiring or training? Specialized skills needed? -->

**Required Skills:**

| Skill | Current Team | Gap | Plan |
|-------|--------------|-----|------|
| PostgreSQL optimization | 2 engineers | Need 1 more | Hire DBA specialist |
| React/TypeScript frontend | 3 engineers | Sufficient | No hire needed |
| DevOps / Infrastructure | 1 engineer | Need 0.5 FTE | Contract specialist |

**Training Needs:**
- [Team] needs training on [Technology]
- [Timeline]: 2 weeks in Phase X-1
- [Trainer]: [Internal / External]

**Ramp-Up Time:**
- New engineers added: [How long to productivity?]
- Knowledge transfer: [Who mentors? How many weeks?]

---

## Unblocking Downstream Phases

<!-- GUIDANCE: What does this phase deliver that future phases need? -->

### Unblocks Phase X: [Next Phase Name]

**Deliverables from P2:**

| Deliverable | For P3 | Details |
|-------------|--------|---------|
| [Inventory API Contract] | [Reporting feature] | Must match spec in 08-api-contracts.md |
| [Product Schema] | [Analytics] | seller_id, category, created_at indexed for fast queries |
| [Data Migration Runbook] | [Support team] | How to backfill, validate, repair data |

**API Contract Lock-In:**
- Phase X expects these endpoints from P2: [List endpoints]
- These endpoints are guaranteed stable after P2 ships
- No breaking changes allowed unless Phase X is updated

**Database Schema Lock-In:**
- Phase X will join on [table_name].[column_name]
- Do not rename or remove these columns without coordination

---

## Risk & Mitigation

<!-- GUIDANCE: Dependency-related risks: delays, scope creep, version conflicts. -->

**Risk Register:**

| Risk | Impact | Probability | Mitigation | Owner |
|------|--------|-------------|-----------|-------|
| [P1 auth system delayed] | [P2 blocked for 2 weeks] | [Medium] | [Start with mock auth; update when P1 ready] | [Lead] |
| [External API not ready] | [Feature cut or workaround needed] | [High] | [Use fallback payment processor] | [Integration Lead] |
| [Database scaling assumptions wrong] | [Performance degradation] | [Medium] | [Load test early, scale before shipping] | [DevOps] |

---

## Dependency Checklist

<!-- GUIDANCE: Use this checklist to verify all dependencies are met before phase starts. -->

**Pre-Phase Start Verification:**

- [ ] All P1 deliverables are production-ready
- [ ] API contracts from P1 are frozen (no breaking changes)
- [ ] Database schema from P1 is stable
- [ ] External services have credentials and sandbox ready
- [ ] Team has required skills or training scheduled
- [ ] Infrastructure allocated and tested
- [ ] Data migration plan reviewed and approved
- [ ] Risk mitigations are in place

**Phase Start Sign-Off:**

- Engineering Lead: ____________  Date: ______
- Product Lead: ____________  Date: ______
- DevOps Lead: ____________  Date: ______

---

## Timeline & Critical Path

<!-- GUIDANCE: Gantt chart or timeline showing dependency sequencing. -->

```
P1 Auth System      ████████████└─[Complete]
P1.5 User Table     ████████████└─[Complete]
                                  ↓
P2 Inventory Core   ████████████[In Progress]
  ├─ Schema         ███└─[Week 1-2]
  ├─ API            ███████└─[Week 2-4]
  └─ Frontend       ███████└─[Week 2-5]
                                  ↓
P3 Reporting        [Blocked until P2 ships]
  ├─ Requires: Inventory API ✓
  └─ Requires: Analytics Setup
                                  ↓
P4 Mobile App       [Blocked until P2 ships]
```

**Critical Path Items (Any delay delays shipping):**
1. P1 Auth system ← Prerequisite
2. P2 Schema creation ← Week 1-2
3. P2 API endpoints ← Week 2-4
4. P2 Testing & QA ← Week 4-5

**Non-Critical Items (Can slip with lower impact):**
- P2 Advanced features (bulk import) — can defer to P2.5
- P2 Analytics dashboard — can defer to P3

---

**Related Documents:**
- **07-Engineering/Planning/initiatives.md** — Phase timeline and roadmap
- **01-scope.md** — Phase boundaries and constraints
- **02-feature-summary.md** — Feature list and sequencing
