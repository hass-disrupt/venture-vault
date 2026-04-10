---
title: Agent Inbox — Submission Rules
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: doc-reviewer
tags: [inbox, workflow, submissions]
---

# Agent Inbox

All agent-generated documents land here FIRST. No agent writes directly to a final location.

## How to Submit

1. Create a dated folder: `YYYY-MM-DD-agent-slug-topic/`
2. Add `submission.yaml` with metadata (author, target-path, doc-type, priority)
3. Drop the actual document(s) alongside it
4. The Doc Reviewer will validate, route, or reject

## submission.yaml Format

```yaml
---
submitted_by: agent-slug
submitted_at: "YYYY-MM-DDTHH:MM:SSZ"
document_type: prd | research | adr | meeting | feature-spec
target_path: "04-Product/PRDs/YYYY-MM-DD-feature-slug/"
action: create | update | replace
priority: urgent | normal | low
related_docs: []
summary: "Brief description"
review_notes: ""
---
```
