---
title: Planning — Initiative → Project → Issue Hierarchy
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CTO
tags: [planning, initiatives, projects, issues]
---

# Planning

Three-tier hierarchy: Initiatives → Projects → Issues.

## Structure

- `initiatives.md` — Strategic priority tiers (P0–P3) with projects listed
- `issues.md` — Master issue index across all projects
- `_registry.md` — Plan ID ↔ external system mapping (Linear, Jira)
- `_changes.md` — Feature/change progress tracker
- `_checkpoint.md` — Plan generation status (completed/remaining)
- `_templates/` — Templates for initiatives, projects, and issues
- `[project-slug]/` — Per-project folder with `_project.md` and `PLAN-XX-NNN.md` files

## Naming Convention

Issues: `PLAN-XX-NNN` where `XX` is the project prefix and `NNN` is sequential.

## Rules

1. Every issue belongs to a project
2. Every project belongs to an initiative
3. Plan IDs are immutable
4. Blocks/blocked_by are bidirectional
5. External IDs go in `_registry.md`
