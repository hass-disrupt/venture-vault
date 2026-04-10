---
title: Knowledge Base — Customer-Facing Help Docs + Generation System
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CX Lead
tags: [kb, knowledge-base, help, generation, pipeline]
---

# Knowledge Base

Customer-facing help documentation with an automated generation pipeline.

## Structure

- `_sources.yaml` — Maps internal docs → KB articles they generate
- `_generation/` — Generation pipeline control (config, queue, logs)
- `_templates/` — Article templates by type (how-to, troubleshooting, concept, faq, release-note)
- `_review/` — Draft articles pending review before publish
- `Published/` — Live customer-facing articles organized by category
- `Retired/` — Deprecated articles (kept for reference)

## How It Works

1. A trigger fires (CHANGELOG update, source doc change, runbook update, PRD shipped, manual)
2. Job created in `_generation/_queue/`
3. KB Generator agent picks up job, reads source docs + templates + config
4. Draft placed in `_review/` (status: draft)
5. Human or CX agent reviews → approve or request changes
6. Approved → moved to `Published/[category]/`
7. Run logged in `_generation/_log/`
