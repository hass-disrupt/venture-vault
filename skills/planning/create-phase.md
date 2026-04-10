---
skill: create-phase
command: /create-phase
version: "1.0"
target: 07-Engineering/Phases/PX-Phase-Name/
---

# Skill: Create Phase

## When to Use

When establishing a new phase in the product delivery roadmap. Phases are major development cycles that deliver coordinated sets of features (e.g., "P0-Foundation", "P1-Core-Features", "P2-Advanced-Workflows").

## Prerequisites

- Phase number and name are defined (e.g., P0, P1, P2 with descriptive suffix)
- Phase is documented in the product roadmap or planning documents
- Stakeholders have agreed on phase scope and timeline

## Steps

1. **Create the phase folder:** `07-Engineering/Phases/PX-Phase-Name/`
   - Use naming convention: `P[number]-[hyphenated-name]`
   - Examples: `P0-Foundation`, `P1-Core-Features`, `P2-Advanced-Workflows`

2. **Copy all templates from `_templates/engineering/phase/`:**
   ```
   01-scope.md → [phase-slug]/01-scope.md
   02-feature-summary.md → [phase-slug]/02-feature-summary.md
   [... any additional phase templates]
   ```

3. **Create a phase index file:** `[phase-slug]/_phase.md`
   - Use frontmatter with: title, status (active/completed/deferred), version, created, updated, owner, tags
   - Include a table of contents linking to all phase documents
   - Summarize phase goals, duration, key deliverables, and success metrics
   - List team members assigned to this phase

4. **Update all template frontmatter:**
   - Replace `[Phase Name]` with actual phase name (e.g., "P0 — Foundation")
   - Update `created` and `updated` fields with today's date
   - Replace owner placeholders with actual team member names
   - Set all documents to `status: "active"`

5. **Fill in template content sections:**
   - **01-scope.md:** Define in-scope features, out-of-scope items, constraints, success criteria
   - **02-feature-summary.md:** Create feature table with all deliverables, complexity, owners, dependencies, status

6. **Create phase tracking documents:**
   - **_checkpoint.md:** Track completion status of all documents and deliverables
   - **_risks.md:** Consolidated risk register for the phase (can extract from scope.md)
   - **_timeline.md:** Detailed timeline with milestones and key dates

7. **Update `07-Engineering/Planning/initiatives.md`** — add phase reference to relevant initiative(s)

8. **Create individual issues** for phase work using `/create-issue` with phase prefix (e.g., PLAN-P0-001)

## Naming Convention

- Phase folder: `PX-Phase-Name` (e.g., P0-Foundation, P1-Core-Features)
- Phase number: 0, 1, 2, etc. (sequential)
- Issue prefix: PLAN-PX-NNN (e.g., PLAN-P0-001, PLAN-P1-042)

## Document Structure

Phase folders should contain:

```
07-Engineering/Phases/PX-Phase-Name/
├── _phase.md                 (Phase index and metadata)
├── 01-scope.md              (Scope definition and constraints)
├── 02-feature-summary.md    (Feature inventory and dependencies)
├── _checkpoint.md           (Completion tracking)
├── _risks.md                (Risk register)
├── _timeline.md             (Phase schedule and milestones)
├── ADRs/                    (Architecture Decision Records for this phase)
├── Specs/                   (Feature specifications)
└── Meeting-Notes/           (Phase standup and review notes)
```

## Validation Checklist

- [ ] Phase folder created at `07-Engineering/Phases/PX-Phase-Name/`
- [ ] All templates copied from `_templates/engineering/phase/` into phase folder
- [ ] _phase.md created with complete frontmatter and TOC
- [ ] All template frontmatter updated with phase name and current date
- [ ] 01-scope.md filled with phase scope, constraints, and success criteria
- [ ] 02-feature-summary.md includes complete feature table with owners and dependencies
- [ ] _checkpoint.md tracks document and deliverable completion
- [ ] _timeline.md includes milestones and key dates
- [ ] initiatives.md references this phase
- [ ] Phase prefix defined for issue creation (e.g., PLAN-P0)
- [ ] First set of issues created using `/create-issue`
