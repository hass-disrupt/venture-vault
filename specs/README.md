---
title: SDD — Code Specifications
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: cto
tags: [sdd, specs, code, behavior]
---

# Code Specifications (SDD)

All Spec-Driven Development artifacts live here. This is the source of truth for what the code does and should do.

## Structure

- `config.yaml` — Project rules, SDD scope
- `constitution.md` — Immutable code principles
- `architecture.md` — System design and data flow
- `data-dictionary.md` — Database schemas and types
- `api-reference.md` — API documentation
- `style-guide.md` — Visual design system
- `features/` — Feature specifications (Given/When/Then)
- `apis/` — API contracts
- `schemas/` — Custom workflow schemas
- `changes/` — Active change proposals
- `archive/` — Completed changes

## Workflow

```
1. SPEC PHASE     → Write/update specs in features/
2. PROPOSAL PHASE → Create change in changes/[name]/
3. TEST PHASE     → Write failing tests [test] commits
4. IMPL PHASE     → Implement code [impl] commits
5. VERIFY PHASE   → All tests pass
6. ARCHIVE PHASE  → Move changes/ → archive/
```
