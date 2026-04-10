---
skill: bulk-create-issues
command: /bulk-create-issues
version: "1.0"
status: active
created: 2026-03-09
updated: 2026-03-09
owner: Operations
tags: [skill, operations, planning, issues]
---

# Skill: Bulk Create Issues

Create multiple PLAN-XX-NNN issues at once from a project breakdown.

## When to Use

- Starting a new project and need to break it into tasks
- Planning a new phase with many sub-tasks
- Migrating tasks from another system
- Team brainstorming session resulted in a list of work items

## What It Does

1. **Reads** a project scope document
2. **Defines** sub-domains and work areas
3. **Generates** atomic issue list with estimates
4. **Creates** all PLAN-XX-NNN files
5. **Updates** project metadata (_project.md, _changes.md)
6. **Generates** summary report

## Prerequisites

- Project folder exists: `07-Engineering/Planning/[project-slug]/`
- Project has `_project.md` with project_prefix (e.g., "AUTH" → "PLAN-AUTH-001")
- Have project scope in mind (or reference PRD in `04-Product/PRDs/`)

## Steps

### Step 1: Gather Project Breakdown

Decide: What are the main areas of work?

Example breakdown for "User Authentication" project:
```
Project: User Authentication (prefix: AUTH)

Phase 1: Core Setup
├── Set up auth library and middleware
├── Implement password hashing
├── Create session management
└── Set up password reset flow

Phase 2: UI Components
├── Login page design and implementation
├── Signup form with validation
├── Password reset email template
└── Session display in header

Phase 3: Testing & Security
├── Unit tests for auth logic
├── E2E tests for auth flows
└── Security audit and fixes
```

### Step 2: Define Issues

For each sub-task, define:
- **Title:** Clear, actionable (verb + noun)
- **Description:** Problem/context + expected outcome
- **Type:** implementation | research | design | infrastructure | testing
- **Estimate:** Story points (1, 2, 3, 5, 8, 13)
- **Priority:** P0 (critical), P1 (high), P2 (medium), P3 (low)
- **Phase:** Which phase (Phase 1, 2, etc.)

Example issues:
```yaml
issues:
  - id: AUTH-001
    title: "Set up authentication library (Lucia or NextAuth)"
    description: |
      Research and implement chosen auth library.
      Install dependencies, initialize configuration.
      Expected outcome: Auth library ready to use, documented
    type: infrastructure
    estimate: 5
    priority: P0
    phase: "Phase 1: Core Setup"
    dependencies: []
  
  - id: AUTH-002
    title: "Implement password hashing (bcrypt)"
    description: |
      Add bcrypt dependency, create password hashing utilities.
      Hash passwords on user creation, verify on login.
      Expected outcome: Passwords hashed securely, tests passing
    type: implementation
    estimate: 3
    priority: P0
    phase: "Phase 1: Core Setup"
    dependencies: [AUTH-001]
```

### Step 3: Generate Issue Files

Create all issue files at once. Template for each:

```
07-Engineering/Planning/[project-slug]/PLAN-[PREFIX]-NNN.md
```

Each file includes:
```yaml
---
plan_id: PLAN-AUTH-001
project: user-authentication
initiative: [initiative-slug]
type: infrastructure
priority: P0
estimate: 5
phase: "Phase 1: Core Setup"
status: ready
assignment: agent | human
hitl_level: none | review
created: 2026-03-09
updated: 2026-03-09
owner: Tech Lead
---

# PLAN-AUTH-001: Set up authentication library

## Description

Research and implement chosen auth library.
Install dependencies, initialize configuration.

## Acceptance Criteria

- [ ] Auth library (Lucia or NextAuth) installed
- [ ] Configuration file created with environment variables
- [ ] Library initialized in middleware
- [ ] Documentation added to ADR
- [ ] Tests written for initialization

## Dependencies

None

## Related Docs

- Tech decision: See 06-Architecture/ADRs/authentication.md
- API spec: See specs/apis/auth/
```

### Step 4: Update Project Metadata

Update `_project.md`:

```yaml
---
name: User Authentication
slug: user-authentication
prefix: AUTH
status: planning
start_date: 2026-03-09
estimated_end: 2026-04-30
team: [team-member-1, team-member-2]
---

# Project: User Authentication

## Overview

Implement core authentication system with login, signup, password reset.

## Phases

### Phase 1: Core Setup (PLAN-AUTH-001 to PLAN-AUTH-003)
- Estimated: 11 points
- Status: Ready

### Phase 2: UI Components (PLAN-AUTH-004 to PLAN-AUTH-007)
- Estimated: 18 points
- Status: Ready

### Phase 3: Testing & Security (PLAN-AUTH-008 to PLAN-AUTH-010)
- Estimated: 21 points
- Status: Ready

## Total Estimates

- Total Points: 50
- Estimated Duration: 4 weeks (at 10 points/week)
- Team: 2 engineers

## Success Metrics

- All tests passing (unit + E2E)
- Security audit completed
- <2 hours time to login/signup from docs
```

Update `_changes.md`:

```yaml
checkpoint_date: 2026-03-09
total_issues: 10
breakdown:
  ready: 10
  in-progress: 0
  blocked: 0
  done: 0
progress: 0%
milestones:
  - name: "Phase 1 Complete"
    date: 2026-03-20
    status: not-started
  - name: "Phase 2 Complete"
    date: 2026-04-10
    status: not-started
```

### Step 5: Generate Summary Report

Create or update `07-Engineering/Planning/[project-slug]/ISSUES.md`:

```markdown
# Issues Breakdown

Generated: 2026-03-09
Total Issues: 10

## By Phase

### Phase 1: Core Setup (3 issues, 11 points)
- [ ] PLAN-AUTH-001: Set up authentication library (5 pts)
- [ ] PLAN-AUTH-002: Implement password hashing (3 pts)
- [ ] PLAN-AUTH-003: Create session management (3 pts)

### Phase 2: UI Components (4 issues, 18 points)
- [ ] PLAN-AUTH-004: Login page design (5 pts)
- [ ] PLAN-AUTH-005: Signup form (5 pts)
- [ ] PLAN-AUTH-006: Password reset email (5 pts)
- [ ] PLAN-AUTH-007: Session display in header (3 pts)

### Phase 3: Testing & Security (3 issues, 21 points)
- [ ] PLAN-AUTH-008: Unit tests (8 pts)
- [ ] PLAN-AUTH-009: E2E tests (8 pts)
- [ ] PLAN-AUTH-010: Security audit (5 pts)

## By Priority

| Priority | Count | Points |
|----------|-------|--------|
| P0 | 5 | 20 |
| P1 | 3 | 15 |
| P2 | 2 | 15 |

## Next Steps

1. Assign issues to team members
2. Estimate each issue (refine if needed)
3. Start Phase 1 issues
4. Weekly check-ins on progress
```

### Step 6: Commit and Notify

```bash
git add 07-Engineering/Planning/[project-slug]/
git commit -m "[project] Bulk create issues for [project-name]

Generated 10 issues across 3 phases.
Total: 50 story points.
Phases: Core Setup, UI Components, Testing & Security.

Co-Authored-By: Bulk Issues Skill <noreply@anthropic.com>"

git push
```

**Notify team:**
- Slack: "10 new issues created for User Auth project"
- Email: Link to project folder
- Meeting: Review breakdowns and estimates

## Common Mistakes

❌ **Don't:** Create issues without estimates
✓ **Do:** Use story points (even rough estimates)

❌ **Don't:** Mix project and phase names in issue titles
✓ **Do:** Keep titles short (verb + object)

❌ **Don't:** Forget to add acceptance criteria
✓ **Do:** Make acceptance criteria testable

❌ **Don't:** Overload Phase 1 with too much work
✓ **Do:** Balance phases (each ~10-15 points)

## Tips

1. **Start small:** Break each phase into <8 point issues
2. **Add dependencies:** Link related issues (AUTH-001 → AUTH-002)
3. **Assign types:** Mix implementation, testing, infrastructure
4. **Review estimates:** Team agrees on story points before starting
5. **Track progress:** Update _changes.md weekly

## Related Skills

- `/create-issue` — Create individual issue
- `/create-project` — Create project folder
- `/bulk-update-progress` — Update progress across multiple issues

---

**Next:** Team starts Phase 1. Check progress with `/bulk-update-progress` skill weekly.

