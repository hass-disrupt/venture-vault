---
skill: update-progress
command: /update-progress
version: "1.0"
---

# Skill: Update Planning Progress

## When to Use

When an issue status changes (started, blocked, completed) and the tracking docs need updating.

## Steps

1. **Update the issue's frontmatter:** Change `status` and `updated` date
2. **Update `07-Engineering/Planning/_changes.md`:**
   - Recalculate phase progress percentages
   - Update the progress bars (█ for complete, ░ for remaining)
3. **Update `07-Engineering/Planning/_checkpoint.md`:**
   - If all issues in a project are done, move project from "In Progress" to "Completed" with date
4. **If the issue was completed:**
   - Check if any `blocked_by` dependencies are now unblocked
   - Update those issues' frontmatter to remove the resolved blocker
5. **If the issue was blocked:**
   - Note the blocker in the issue body
   - Check if the blocking issue exists — if not, create it

## Validation Checklist

- [ ] Issue frontmatter is updated
- [ ] _changes.md progress is recalculated
- [ ] _checkpoint.md reflects current state
- [ ] Unblocked issues are updated
