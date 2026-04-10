---
title: KB Generation Pipeline
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CX Lead
tags: [generation, pipeline, automation]
---

# KB Generation Pipeline

Automated generation of customer-facing help docs from internal venture docs.

## Triggers

1. Product CHANGELOG.md updated
2. Drift detected on a source doc mapped in `_sources.yaml`
3. Support Runbook added/updated
4. PRD marked as shipped
5. Manual trigger (add job to `_queue/`)

## Config

See `config.yaml` for generator settings (tone, audience, templates, review rules).
