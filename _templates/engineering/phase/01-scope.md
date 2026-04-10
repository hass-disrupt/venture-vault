---
title: "[Phase Name] — Scope Definition"
status: "template"
version: "1.0"
created: "2026-03-12"
updated: "2026-03-12"
owner: "Engineering Lead"
tags: ["phase", "scope", "planning"]
---

# [Phase Name] — Scope Definition

<!-- GUIDANCE: This document defines hard boundaries for the phase.
What is included, what is explicitly OUT, what's deferred, and what constraints apply.
Use this to prevent scope creep and set expectations with stakeholders. -->

## Overview

<!-- GUIDANCE: 1-2 sentence summary of this phase's purpose within the product roadmap.
Example: "P2 delivers the core inventory management system, enabling sellers to create and update product listings." -->

**Phase:** PX
**Duration:** Start date → End date
**Stakeholders:** [list]
**Dependencies:** [list of prior phases]

## In Scope

<!-- GUIDANCE: Be specific. List features, systems, integrations, and workflows that ARE being delivered.
Use bullets or a numbered list. Include what "done" means for each item. -->

- [Feature/System 1] — [completion criteria]
- [Feature/System 2] — [completion criteria]
- [Infrastructure/Config] — [what's being set up]

## Out of Scope

<!-- GUIDANCE: Explicitly call out things that are NOT being done.
This prevents "scope creep" debates. Be clear about why (cost, time, dependency, future phase). -->

- [Feature/System] — [reason: e.g., "deferred to P3", "blocked by auth refactor"]
- [Integration] — [reason]
- [Performance optimization] — [reason]

## Deferred to Future Phases

<!-- GUIDANCE: Features that are related but explicitly pushed to later phases.
Link to the phase that will pick them up. Example: "Multi-language support → P4" -->

| Feature | Target Phase | Reason |
|---------|-------------|--------|
| [Feature A] | [Phase name] | [Business/technical rationale] |
| [Feature B] | [Phase name] | [Business/technical rationale] |

## Constraints & Assumptions

<!-- GUIDANCE: List hard constraints (regulatory, technical, resource) and assumptions you're making.
Example: "Constraint: Must use existing auth provider" or "Assumption: Inventory data is <10GB" -->

### Technical Constraints
- [Constraint]
- [Constraint]

### Resource Constraints
- [Constraint]
- [Constraint]

### Regulatory / Compliance
- [Constraint]
- [Constraint]

### Key Assumptions
- [Assumption about data size, user behavior, infrastructure, etc.]
- [Assumption about dependencies / system readiness]

## Success Criteria

<!-- GUIDANCE: How will we know this phase is "done"?
Link to 12-acceptance-criteria.md for detailed exit criteria. -->

- All features in "In Scope" are implemented and tested
- No critical bugs in acceptance testing
- Performance targets met (see 10-testing-strategy.md)
- Documentation is complete (ADRs, API contracts, runbooks)

## Risk Register

<!-- GUIDANCE: What could derail this phase?
Include: risk description, impact (H/M/L), probability (H/M/L), mitigation. -->

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|-----------|
| [Risk description] | [H/M/L] | [H/M/L] | [Mitigation strategy] |
| [Risk description] | [H/M/L] | [H/M/L] | [Mitigation strategy] |

---

**Approval Sign-off:**
Product Lead: _______
Engineering Lead: _______
Date: _______
