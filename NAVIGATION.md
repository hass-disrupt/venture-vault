---
title: Venture Vault — Navigation Guide
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CEO
tags: [navigation, vault, index]
---

# Venture Vault

This is the single source of truth for all venture documentation. Every folder has a predictable name, a README, and YAML frontmatter on every document.

## Quick Navigation

| # | Folder | What Lives Here |
|---|--------|----------------|
| — | `_inbox/` | All agent-generated docs land here FIRST |
| — | `_review/` | Doc Reviewer agent's workspace |
| — | `_changelog/` | Doc change history |
| — | `_drift/` | Doc drift detection queue |
| — | `_archive/` | Superseded/deprecated docs |
| — | `_journal/` | Daily/weekly decision logs |
| — | `_scratch/` | Working area for in-progress drafts |
| — | `specs/` | SDD: Code specifications, changes, archive |
| 01 | `01-Concept/` | WHY this venture exists |
| 02 | `02-Strategy/` | HOW the business wins |
| 03 | `03-Finance/` | THE NUMBERS |
| 04 | `04-Product/` | WHAT we're building |
| 05 | `05-Design/` | HOW it looks, feels, and flows |
| 06 | `06-Architecture/` | HOW it's engineered |
| 07 | `07-Engineering/` | HOW we build and deliver |
| 08 | `08-Marketing/` | HOW we reach people |
| 09 | `09-Brand/` | WHO we are visually and tonally |
| 10 | `10-Sales/` | HOW we convert prospects to customers |
| 11 | `11-Customer-Experience/` | HOW we support and retain customers |
| 12 | `12-Team/` | WHO builds this (humans + agents) |
| 13 | `13-Operations/` | HOW we run day-to-day |
| 14 | `14-Research/` | WHAT we've learned |
| 15 | `15-Reference/` | EXTERNAL knowledge base |
| 16 | `16-Legal/` | COMPLIANCE and contracts |

## Where Do I Write?

**Always to `_inbox/`.** Create a dated folder, add `submission.yaml`, and drop your files. The Doc Reviewer will route it to the correct location.

## Naming Conventions

- Top-level folders: `NN-Kebab-Case` (e.g., `03-Finance`)
- Sub-folders: `Kebab-Case` (e.g., `User-Flows`)
- Living doc folders: `YYYY-MM-DD-slug` (e.g., `2026-03-07-market-signals`)
- Agent identity files: `UPPERCASE.md` (e.g., `AGENTS.md`, `SOUL.md`)
- System/meta folders: `_name` (e.g., `_templates/`, `_archive/`)

## Document Frontmatter

Every `.md` file begins with YAML frontmatter:

```yaml
---
title: Document Title
status: draft | review | approved | superseded
version: "1.0"
created: YYYY-MM-DD
updated: YYYY-MM-DD
owner: Role or Agent name
tags: [relevant, tags]
---
```
