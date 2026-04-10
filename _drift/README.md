---
title: Doc Drift Detection
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: cto
tags: [drift, detection, sync, quality]
---

# Doc Drift Detection

Flags documents that may be out of sync with code or specs.

## How Drift Is Detected

1. **Automated (CI):** `drift-map.yaml` maps code paths to doc paths. When code changes, CI flags potentially stale docs.
2. **Manual:** Any agent that notices a discrepancy creates a drift file here.

## Drift File Format

`YYYY-MM-DD-drift-slug.md` with frontmatter: `detected_at`, `trigger`, `code_changed`, `docs_potentially_stale`, `assigned_to`, `status`.

## Resolution

1. Assigned agent reads the drift file
2. Updates stale doc(s) via `_inbox/`
3. Doc Reviewer routes the updated doc
4. Agent marks drift as resolved
5. Resolved files move to `_drift/_resolved/` monthly
