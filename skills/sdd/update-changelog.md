---
skill: update-changelog
command: /update-changelog
version: "1.0"
target: 04-Product/CHANGELOG.md
---

# Skill: Update Product Changelog

## When to Use

When making a `[spec]`, `[impl]`, or `[fix]` commit that changes product behavior.

## Steps

1. **Open `04-Product/CHANGELOG.md`**
2. **Add entry under `[Unreleased]`** in the appropriate section:
   - `### Added` — New features
   - `### Changed` — Changes to existing features
   - `### Fixed` — Bug fixes
   - `### Removed` — Removed features
3. **Format:** One line per change:
   ```
   - [Description of product change] (PRD: YYYY-MM-DD-slug / ADR-NNN / PLAN-XX-NNN)
   ```
4. **The description should be product-level** (not code-level):
   - Good: "AI-guided goal creation wizard with SMART validation"
   - Bad: "Added GoalCreationWizard component with useGoalForm hook"

## Rules

- `[spec]` commits → YES, update changelog
- `[impl]` commits → YES, if not already added by the `[spec]` commit
- `[test]` commits → NO
- `[fix]` commits → YES, under `### Fixed`
- `[refactor]` commits → NO
- `[explore]` commits → NO
