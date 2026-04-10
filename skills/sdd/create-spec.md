---
skill: create-spec
command: /create-spec
version: "1.0"
target: specs/features/[feature]/
---

# Skill: Create Feature Spec

## When to Use

When defining the behavior of a new feature or updating an existing feature's spec.

## Prerequisites

- A PRD should exist in `04-Product/PRDs/` (the spec implements the PRD's requirements)
- Review `specs/config.yaml` for SDD rules
- Check if the feature folder already exists in `specs/features/`

## Steps

1. **Create the feature folder:** `specs/features/[feature-slug]/`
2. **Create `spec.md`** with Given/When/Then scenarios:
   ```markdown
   ---
   feature: [feature-slug]
   status: draft
   version: "1.0"
   created: YYYY-MM-DD
   updated: YYYY-MM-DD
   owner: [agent-slug]
   prd_ref: "04-Product/PRDs/YYYY-MM-DD-[slug]/"
   tags: [spec, feature]
   ---

   # Feature: [Name]

   ## Overview
   [1-2 sentences describing the feature's purpose]

   ## Scenarios

   ### Scenario 1: [Happy Path Name]
   **Given** [initial state]
   **When** [action]
   **Then** [expected outcome]

   ### Scenario 2: [Edge Case Name]
   **Given** [initial state]
   **When** [action]
   **Then** [expected outcome]
   ```
3. **Create `decisions.md`** for code-level architecture decisions specific to this feature
4. **Commit with `[spec]` prefix** — this triggers the Husky pre-commit changelog check
5. **Update 04-Product/CHANGELOG.md** under `[Unreleased] > Added`

## Post-Creation

- Create tests using `/create-test` or write directly to `tests/features/[feature]/`
- If this requires a change to existing specs, use `/create-change` instead

## Validation Checklist

- [ ] spec.md has Given/When/Then scenarios
- [ ] prd_ref in frontmatter points to a real PRD
- [ ] decisions.md exists (even if minimal)
- [ ] CHANGELOG.md is updated
- [ ] Commit uses `[spec]` prefix
