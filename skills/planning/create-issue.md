---
skill: create-issue
command: /create-issue
version: "1.0"
template: 07-Engineering/Planning/_templates/issue.md
target: 07-Engineering/Planning/[project-slug]/PLAN-XX-NNN.md
---

# Skill: Create Atomic Issue

## When to Use

When creating an individual task/issue within a project.

## Steps

1. **Determine the issue ID:**
   - Format: `PLAN-XX-NNN` where XX is the project prefix, NNN is sequential
   - Check existing issues in the project folder for the next number
2. **Copy the template:** `07-Engineering/Planning/_templates/issue.md`
3. **Fill in the frontmatter:**
   - `plan_id:` PLAN-XX-NNN
   - `project:` project-slug
   - `initiative:` initiative-slug
   - `type:` implementation | research | design | infrastructure | testing
   - `priority:` P0-P3
   - `estimate:` story points
   - `phase:` which phase this belongs to
   - `assignment:` agent | human
   - `hitl_level:` none | review | pair | human-only
   - `blocks:` list of PLAN IDs this unblocks
   - `blocked_by:` list of PLAN IDs that must complete first
4. **Fill in the body:**
   - **Context:** Why this issue matters
   - **Implementation Approach:** Step-by-step plan
   - **Acceptance Criteria:** Checkboxes with verifiable outcomes
   - **Impact:** What this unblocks
   - **Source Documentation:** Links to relevant docs
5. **Update `07-Engineering/Planning/issues.md`** — add this issue to the master index
6. **Update `_project.md`** — add this issue to the phase breakdown
7. **If it has a Linear/Jira ID,** add to `_registry.md`

## Validation Checklist

- [ ] Plan ID is sequential and unique
- [ ] blocks/blocked_by are bidirectional (if A blocks B, B lists A in blocked_by)
- [ ] Acceptance criteria are verifiable (not vague)
- [ ] issues.md is updated
- [ ] _project.md phase breakdown includes this issue
