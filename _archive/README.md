---
title: "Archive — Superseded & Deprecated Documents"
status: active
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: team
tags: [operations, history, reference]
---

# Archive

## Purpose

The Archive preserves historical documents that are no longer active but contain valuable context. Use it for:

- **Superseded documents** — Old versions of specs, PRDs, or architectural decisions that have been replaced
- **Deprecated features** — Specs for features that shipped, were cancelled, or were replaced
- **Historical decisions** — ADRs that are no longer relevant but document past reasoning
- **Legacy reference material** — Outdated but potentially useful context for future decisions
- **Completed initiatives** — Project docs after project closure

**Core principle: Never delete documents. Archive them instead.**

## Format

Organize by year and type:

```
_archive/
├── 2024/
│   ├── specs/
│   │   ├── deprecated-feature-x.md
│   │   └── replaced-api-design.md
│   ├── prd/
│   │   └── cancelled-feature-y.md
│   └── projects/
│       └── initiative-a-2024/
├── 2025/
│   ├── specs/
│   │   └── v1-auth-system.md (now v2)
│   └── adrs/
│       └── adr-2025-001-old-decision.md
└── README-ARCHIVE.md (archival log)
```

Each archived document should include an **Archive Note** at the top:

```markdown
---
title: "[Title]"
status: archived
version: "[last version]"
created: [original date]
updated: [archive date]
owner: [original owner]
tags: [original tags]
archived_on: 2026-03-09
archived_reason: "Feature shipped in v2.0; replaced by new-feature-x.md"
archived_by: [your name]
superseded_by: "[Link to replacement doc]"
---

# [Title] — ARCHIVED

**ARCHIVE NOTE**

This document is archived. It is no longer active but preserved for historical context.

- **Archived:** 2026-03-09
- **Reason:** Feature shipped; see new-feature-x.md for current spec
- **Reference for:** Understanding how we built feature X, migration timeline
- **Original owner:** [Name]

---

[Original content...]
```

## Workflow

1. **When to archive** — Feature shipped, requirement changed, decision reversed, project closed
2. **Before archiving** — Add archive note explaining why it's superseded and where the replacement is
3. **Keep original content** — Don't delete it; archive it as-is for historical reference
4. **Link back** — If there's a replacement, link to it from the archive
5. **Maintain index** — Keep README-ARCHIVE.md updated with major moves

## Archive Index Template

```markdown
# Archive Index

## 2025

### Specs & Features
- `specs/v1-user-auth.md` → Replaced by `specs/v2-user-auth.md` (2026-01-15)
- `specs/dark-mode-feature.md` → Feature shipped, see CHANGELOG (2025-08)

### Projects
- `projects/q4-initiative/` → Completed 2025-12-31, see retrospective

### ADRs
- `adrs/adr-2025-001-postgres-choice.md` → Reconsidered in Q2 2026; see ADR-2026-003

## 2024

### Specs & Features
- `specs/legacy-api-v1.md` → Deprecated 2025-06, v2 in use
```

## When NOT to Archive

- **Active documents** — Use archive only for truly superseded work
- **Work in progress** — Use `_scratch/` for drafts; `_inbox/` for pending review
- **Recent decisions** — Keep current ADRs in `06-Architecture/ADRs/` for at least 2 years
- **Reference material** — If it's still useful reference, consider keeping it active (mark as "reference" not "archived")

## Maintenance

- **Quarterly review** — Check for documents that should be archived (shipped features, reversed decisions)
- **Update index** — Add entries to README-ARCHIVE.md when archiving major documents
- **Preserve history** — Include git commit history or timestamps for traceability
- **Link to replacements** — Make navigation clear (old → new → old)

## Why We Archive Instead of Delete

1. **Context preservation** — Understanding past decisions is valuable for future ones
2. **Accountability** — Decisions are traceable to their time and reasoning
3. **Learning** — Recognize patterns in what worked and what didn't
4. **Legal/compliance** — Some documents may need to be retained for audit trails
5. **Reversals** — Sometimes decisions come back around; the original reasoning is useful

## Examples

### Archived Spec (Feature Shipped)

```
_archive/2025/specs/dark-mode.md
[Original spec for dark mode feature]
Archived: 2025-11-01
Reason: Feature shipped in v3.1.0
Superseded by: Feature is now in CHANGELOG, bugs tracked in issue tracker
```

### Archived ADR (Decision Reconsidered)

```
_archive/2025/adrs/adr-001-monolith-choice.md
[Original reasoning for keeping monolithic architecture]
Archived: 2026-01-15
Reason: Decision reconsidered; moving to microservices
Superseded by: ADR-2026-005-microservices-strategy.md
```

### Archived Project (Completed)

```
_archive/2025/projects/summer-initiative/
[Project docs, sprint notes, retrospective]
Archived: 2025-09-30
Reason: Project completed on 2025-09-15
Reference for: Similar initiatives in future, team learnings
```

---

**Last Updated:** 2026-03-09  
**Owner:** Doc Reviewer & Team  
**Review Cycle:** Quarterly; archive major completed work
