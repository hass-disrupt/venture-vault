---
skill: create-change
command: /create-change
version: "1.0"
target: specs/changes/[change-name]/
---

# Skill: Create Change Proposal

## When to Use

When proposing a change to existing code behavior — modifying a feature spec, adding a new API endpoint, refactoring with behavior changes.

## Steps

1. **Create the change folder:** `specs/changes/[change-name]/`
2. **Create these files:**

   **proposal.md** — What's changing and why:
   ```markdown
   ---
   change: [change-name]
   status: proposed
   created: YYYY-MM-DD
   author: [agent-slug]
   prd_ref: ""
   adr_ref: ""
   affects:
     - specs/features/[feature]/spec.md
   ---

   # Change: [Name]

   ## Motivation
   [Why is this change needed?]

   ## Proposed Change
   [What will be different?]

   ## Impact
   [What existing behavior changes? What breaks?]
   ```

   **spec-delta.md** — The exact spec changes (before → after):
   ```markdown
   ## Spec Changes

   ### [feature]/spec.md

   #### Before
   [Current scenario]

   #### After
   [New scenario]
   ```

   **test-map.md** — Which tests need to change:
   ```markdown
   ## Test Map

   | Test File | Change Needed | Status |
   |-----------|--------------|--------|
   | tests/features/[feature]/[test].test.ts | Update scenario | Pending |
   ```

   **design.md** — UI/UX changes (if applicable)
   **tasks.md** — Implementation task breakdown

3. **Commit with `[spec]` prefix**
4. **Update CHANGELOG.md**

## SDD Workflow After Proposal

```
[spec] commit → [test] commits → [impl] commits → verify → /archive-change
```

## Validation Checklist

- [ ] All 5 files created (proposal, spec-delta, test-map, design, tasks)
- [ ] `affects` in frontmatter lists all impacted specs
- [ ] spec-delta shows before/after for every changed scenario
- [ ] test-map accounts for all affected tests
