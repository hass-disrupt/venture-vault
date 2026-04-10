---
skill: archive-change
command: /archive-change
version: "1.0"
---

# Skill: Archive Completed Change

## When to Use

After a change proposal has been fully implemented: specs updated, tests passing, code merged.

## Prerequisites

- All tests pass
- Spec changes from spec-delta.md have been applied to the feature specs
- Code is merged to main

## Steps

1. **Verify completion:**
   - Read `specs/changes/[change-name]/tasks.md` — all tasks should be done
   - Read `specs/changes/[change-name]/test-map.md` — all tests should be updated
   - Confirm with user before proceeding (changes are irreversible)

2. **Move the folder:**
   ```
   specs/changes/[change-name]/ → specs/archive/[change-name]/
   ```

3. **Update the archived proposal's frontmatter:**
   ```yaml
   status: completed
   completed_date: YYYY-MM-DD
   ```

4. **Update CHANGELOG.md** if not already done in the `[impl]` commits

## Validation Checklist

- [ ] User confirmed archival
- [ ] All tasks in tasks.md are complete
- [ ] All tests in test-map.md are updated
- [ ] Folder moved to specs/archive/
- [ ] Status updated to completed
