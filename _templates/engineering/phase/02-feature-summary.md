---
title: "[Phase Name] — Feature Summary"
status: "template"
version: "1.0"
created: "2026-03-12"
updated: "2026-03-12"
owner: "Product Manager"
tags: ["phase", "features", "inventory"]
---

# [Phase Name] — Feature Summary

<!-- GUIDANCE: This is an inventory of all features being delivered in this phase.
Rows should map to user-facing functionality. Include complexity, owner, and hard dependencies.
Use this as your checklist during development and QA. -->

**Phase:** PX
**Total Features:** [N]
**Estimated Effort:** [estimate]
**Period:** Start date → End date

## Feature Table

<!-- GUIDANCE: Each row represents one deliverable. Columns capture key metadata.
- Feature Name: User-facing or system name (e.g., "Inventory Bulk Upload")
- Description: 1-2 sentence summary of what the user can do
- Complexity: S/M/L (story points, effort)
- Owner: Engineer or team responsible
- Dependencies: Other features or systems this requires (internal or external)
- Status: Backlog → In Progress → Review → Done
- Notes: Blockers, questions, links to spec documents

Keep status updated as you move through the phase. -->

| Feature Name | Description | Complexity | Owner | Dependencies | Status | Notes |
|--------------|-------------|-----------|-------|--------------|--------|-------|
| [Feature A] | [What does the user do? What's the business value?] | S/M/L | [Engineer/Team] | [e.g., Auth system, API X, Database schema Y] | Backlog | [Link to spec, ADR, or implementation notes] |
| [Feature B] | [What does the user do? What's the business value?] | S/M/L | [Engineer/Team] | [e.g., Feature A, API X] | Backlog | [Link to spec, ADR, or implementation notes] |
| [Feature C] | [What does the user do? What's the business value?] | S/M/L | [Engineer/Team] | [None] | Backlog | [Link to spec, ADR, or implementation notes] |
| [Infrastructure/Config] | [System setup, database migrations, service config, etc.] | S/M/L | [DevOps/Infra] | [System X, Dependency Y] | Backlog | [Link to ADR or runbook] |

## Complexity Legend

<!-- GUIDANCE: Define what S/M/L means in your context.
Example story point ranges help teams estimate consistently. -->

- **S (Small):** 1-2 story points. One engineer, 1-3 days. Low risk.
- **M (Medium):** 3-5 story points. One engineer, 1-2 weeks. Moderate risk or cross-team coordination.
- **L (Large):** 8+ story points. Multiple engineers, 2-4 weeks. High risk, significant refactor, or new architecture.

## Dependency Graph

<!-- GUIDANCE: Show which features must be completed before others can start.
If Feature B depends on Feature A, note that explicitly.
Example:

Auth System → Inventory CRUD → Bulk Upload
Database Schema → Data Migration → Analytics Dashboard

This helps identify the critical path and parallelizable work. -->

[Feature A] → [Feature B] → [Feature C]
[Feature D] (parallel)

## Cross-Phase Handoffs

<!-- GUIDANCE: What does the next phase depend on from us?
Call out deliverables, schema changes, API contracts, or data that downstream teams will need. -->

- [Feature A deliverable needed by Phase X for: use case Y]
- [Database schema changes] — required by Phase X auth refactor
- [API contract] — locked in, no breaking changes after this phase

## Phased Rollout Plan (if applicable)

<!-- GUIDANCE: If this phase has a gradual rollout (e.g., closed beta, A/B test, percentage rollout),
document the stages and gating criteria. -->

| Stage | Rollout | Duration | Success Metrics | Gate to Next Stage |
|-------|---------|----------|-----------------|-------------------|
| [Stage 1] | [% of users or specific customer] | [duration] | [metric 1, metric 2] | [condition to proceed] |
| [Stage 2] | [% of users or specific customer] | [duration] | [metric 1, metric 2] | [condition to proceed] |

---

**Last Updated:** [date]
**Feature Verification:** [Owner or QA lead sign-off]
