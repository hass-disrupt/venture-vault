---
title: Doc Review — Process and Criteria
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: doc-reviewer
tags: [review, workflow, quality]
---

# Doc Review

The Doc Reviewer agent's workspace. Documents move through here on their way to final locations.

## Folders

- `In-Progress/` — Currently being reviewed
- `Rejected/` — Sent back with feedback in `review-feedback.md`

## Acceptance Criteria

1. Valid YAML frontmatter (title, status, version, dates, owner, tags)
2. Correct target path per the vault navigation guide
3. No conflicts with existing docs (duplicates, contradictions)
4. Naming conventions followed
5. No orphan references (links to docs that don't exist)

## Decisions

- **ACCEPT** → Move to target path, update indexes
- **ACCEPT WITH EDITS** → Minor corrections, then route
- **REJECT** → Move to Rejected/ with review-feedback.md
