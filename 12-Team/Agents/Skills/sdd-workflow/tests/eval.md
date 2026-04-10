---
skill_id: sdd-workflow
test_type: evaluation
created: 2026-03-09
updated: 2026-03-09
owner: cto
status: active
---

# SDD Workflow Skill — Evaluation Scenarios

## Scenario 1: Feature Spec Quality & Completeness

**Given:** A request to write a feature spec for "Multi-factor authentication via email codes"

**When:** The agent authors a complete feature specification

**Then:** The output should:

- [ ] Include 5+ distinct acceptance criteria in Given/When/Then format
- [ ] Cover happy path (user enters correct code) and error paths (invalid code, expired code, resend)
- [ ] Include at least 2 edge cases (rate limiting, simultaneous requests, invalid email format)
- [ ] Specify performance requirements (email delivery time, code validity duration)
- [ ] Document security constraints (code entropy, brute force protection)
- [ ] Include non-functional requirements (accessibility, internationalization)
- [ ] Reference related specs or dependencies (user authentication, email service)
- [ ] Include test strategy with coverage targets for unit/integration/acceptance tests
- [ ] Be unambiguous enough that a developer could implement without clarification

**Success Criteria:** A developer could implement the entire feature from the spec alone, and QA could verify completeness using the acceptance criteria.

---

## Scenario 2: Change Proposal & Impact Analysis

**Given:** A change proposal for "Deprecate legacy API v1 in favor of v2"

**When:** The agent creates a comprehensive change proposal

**Then:** The output should:

- [ ] Clearly state what's changing and why (technical, business, or security reasons)
- [ ] Identify all affected systems/services/users
- [ ] Document impact on each: users (migration required?), code (how many services call it?), data (any transformation needed?)
- [ ] Provide step-by-step migration strategy for customers
- [ ] Include backward compatibility plan (timeline, deprecation warnings, support period)
- [ ] Document rollback procedure in case issues arise
- [ ] Identify and assess risks (what could go wrong? how to mitigate?)
- [ ] Define success metrics (all customers migrated? performance improvements? bug reduction?)
- [ ] Include communication plan (how do customers find out? when?)

**Success Criteria:** A customer could execute the migration without issues, and a stakeholder could understand the full scope and risk.

---

## Scenario 3: Spec-Code Alignment & Test Coverage

**Given:** A completed feature implementation for a spec

**When:** The agent verifies alignment between spec and code

**Then:** The output should:

- [ ] Verify every acceptance criterion has a corresponding automated test
- [ ] Confirm all edge cases from spec are handled in code
- [ ] Check that performance/security/accessibility requirements are met
- [ ] Identify any implementation behavior that exceeds spec (scope creep)
- [ ] Verify test coverage is sufficient (all paths exercised)
- [ ] Confirm CHANGELOG is updated
- [ ] Check that code follows project conventions
- [ ] Identify any spec gaps discovered during implementation
- [ ] Flag any scenarios that are difficult to test automatically (manual verification steps)

**Success Criteria:** The feature is production-ready, fully traceable to spec requirements, and risk of regression is minimized.

---

**Last Updated:** 2026-03-09
