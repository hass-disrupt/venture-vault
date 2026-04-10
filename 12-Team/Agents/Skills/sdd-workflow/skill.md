---
skill_id: sdd-workflow
name: "SDD Workflow"
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: cto
tags: [engineering, specifications, testing]
used_by: [cto, senior-engineer, founding-engineer]
tools_required: [file-read, file-write, git, test-runner]
complexity: advanced
status: active
---

# SDD Workflow

## Description

The SDD Workflow skill enables executing Spec-Driven Development: writing executable feature specifications using Given/When/Then scenarios, creating change proposals, and maintaining alignment between specifications and code throughout the development lifecycle.

## Capabilities Granted

1. **Feature Spec Authoring** — Write clear, executable scenarios in Gherkin-like format with acceptance criteria
2. **Change Proposal Creation** — Document change rationale, impact analysis, and migration strategy
3. **Spec-Code Alignment** — Verify that code implementations match specifications, catch deviations
4. **Test Generation** — Translate scenarios into automated test cases (unit, integration, acceptance)
5. **Documentation Maintenance** — Keep specs in sync with code as features evolve
6. **Scenario Validation** — Ensure scenarios are testable, unambiguous, and comprehensive

## Methodology

1. **Define Feature Scope** — Identify problem statement, user stories, and business outcomes
2. **Write Acceptance Criteria** — Document in Given/When/Then format; make each scenario independent
3. **Create Feature Spec** — Structure with overview, scenarios, edge cases, and dependencies
4. **Design Test Strategy** — Map scenarios to unit, integration, and acceptance tests
5. **Implement Code** — Build implementation to satisfy all scenarios
6. **Validate Alignment** — Run tests, verify coverage, check for spec deviations
7. **Document Changes** — Update CHANGELOG, maintain spec versioning
8. **Archive Completed Work** — Move specs to archive when feature ships

## Prompt Fragments

### Spec Authoring

Write a feature spec using this structure:

```
# Feature Spec: [Feature Name]

## Overview
[2-3 sentences describing what this feature does and why it matters]

## User Stories
- As a [role], I want [action] so that [benefit]
- [Additional stories...]

## Acceptance Criteria

### Scenario 1: [User Action]
Given [Initial state]
When [User performs action]
Then [Expected outcome]
And [Additional verification]

### Scenario 2: [Edge Case]
Given [Initial state]
When [Edge case condition]
Then [Expected behavior]

[Additional scenarios...]

## Non-Functional Requirements
- Performance: [Targets]
- Security: [Constraints]
- Accessibility: [Standards]

## Dependencies
- [Dependent services]
- [Data models required]
- [Third-party integrations]

## Test Strategy
- Unit tests: [Coverage targets]
- Integration tests: [Critical paths]
- Acceptance tests: [User scenarios]

## Implementation Notes
- [Architecture decisions]
- [Migration considerations]
- [Known limitations]
```

### Change Proposal Format

```
# Change Proposal: [Feature Name]

## Summary
[What's changing and why]

## Impact Analysis
- **Users:** [How does this affect users?]
- **Code:** [What systems are affected?]
- **Database:** [Any schema changes?]
- **Performance:** [Expected impact]

## Migration Strategy
- [Steps for users to migrate]
- [Backward compatibility plan]
- [Rollback procedure]

## Risk Assessment
- [Known risks]
- [Mitigation strategies]

## Success Metrics
- [How do we measure success?]
```

### Spec-Code Alignment Checklist

- [ ] Every acceptance criterion has a corresponding test
- [ ] All tests pass
- [ ] Code follows project conventions
- [ ] No additional behavior beyond spec (scope creep)
- [ ] Edge cases from spec are handled
- [ ] Non-functional requirements met (performance, security, accessibility)
- [ ] Documentation updated
- [ ] Change logged in CHANGELOG

## Dependencies

- Version control system (git)
- Test framework (pytest, jest, etc.)
- Specification storage (markdown files)
- Automated test runner

## Examples

### Good Output Example

Feature spec with clear scenarios, edge cases documented, test strategy aligned.

### Common Mistakes to Avoid

1. **Ambiguous scenarios** — "User logs in" → be specific about happy path vs. error cases
2. **Missing edge cases** — Always include invalid input, timeout, and dependency failure scenarios
3. **Untestable criteria** — "System should be fast" → "API response time < 200ms"
4. **Implementation details in spec** — Focus on what, not how
5. **Scope creep** — If it's not in the spec, it's not in the implementation
6. **No test correlation** — Verify every scenario has a test, and vice versa
7. **Skipping documentation** — Always update CHANGELOG and archive completed specs

---

**Last Updated:** 2026-03-09  
**Owner:** CTO & Senior Engineering Team
