---
title: Phase Planning
status: approved
version: "1.0"
created: 2026-03-12
updated: 2026-03-12
owner: CTO
tags: [phases, planning, sdd, engineering]
---

# Phase Planning

This folder contains the **phase-level specifications** for the venture's build plan. Each phase gets its own folder with 12 structured files that fully specify what ships in that phase — from scope boundaries to acceptance criteria.

## Relationship to Other Planning Artifacts

```
04-Product/Phase-Planning.md           07-Engineering/Phases/
┌─────────────────────────┐            ┌──────────────────────────────┐
│ Phase Overview (WHAT)    │───────────▶│ P0-Foundation/               │
│ High-level: phases,      │  "details"│   01-scope.md                │
│ timelines, deliverables  │           │   02-feature-summary.md      │
└─────────────────────────┘            │   03-data-flow.md            │
                                       │   ... (12 files per phase)   │
07-Engineering/Planning/               └──────────┬───────────────────┘
┌─────────────────────────┐                       │ "drives"
│ Initiatives → Projects   │◀──────────────────────┘
│ → PLAN-XX-NNN issues     │  "generates issues"
│ (atomic work items)      │
└─────────────────────────┘
```

- **Phase-Planning.md** in `04-Product/` is the high-level overview: what phases exist, their timelines, and core deliverables
- **Phases/** here contains the detailed engineering specifications per phase (12 files each)
- **Planning/** here contains the atomic work items (initiatives, projects, issues) that implement the phase specs

## Phase Folder Structure

Each phase folder contains 12 files that answer every question needed before development starts:

```
PX-Phase-Name/
├── 01-scope.md               # What's IN and OUT — phase boundaries
├── 02-feature-summary.md     # Feature inventory — what ships in this phase
├── 03-data-flow.md           # How data moves between systems
├── 04-schema.md              # Database tables, indexes, migrations
├── 05-architecture.md        # Services, packages, patterns introduced
├── 06-user-experience.md     # UX flows, happy paths, edge cases
├── 07-frontend.md            # Pages, components, layouts built
├── 08-api-contracts.md       # Endpoints, request/response shapes, types
├── 09-agent-integration.md   # AI agent touchpoints, MCP tools, prompts
├── 10-testing-strategy.md    # Test plans, coverage targets, QA approach
├── 11-dependencies.md        # What this phase needs, what it unblocks
└── 12-acceptance-criteria.md # Definition of done — verifiable exit criteria
```

## Naming Convention

```
PX-Phase-Name/
```

Examples:
- `P0-Foundation/`
- `P1A-Collaboration-Foundation/`
- `P1B-Focus-Intelligence/`
- `P2-Mentor-Experience/`

## How to Create a New Phase

1. Run the `/create-phase` skill (reads templates from `_templates/engineering/phase/`)
2. Fill in every file — each template contains guidance comments
3. Remove guidance comments as you fill in real content
4. Run completeness checklist before starting development

## Completeness Checklist

Before marking a phase as ready for development:

- [ ] All 12 files are filled in (no placeholder text remains)
- [ ] Scope clearly states what is IN and OUT
- [ ] Schema includes actual SQL/migration definitions
- [ ] API contracts include request/response TypeScript types
- [ ] Frontend specifies actual component names and file paths
- [ ] Agent integration defines MCP tools or API endpoints agents will use
- [ ] Acceptance criteria are testable and quantified (not vague)
- [ ] Dependencies reference specific systems/features from previous phases
- [ ] Data flow diagram is accurate and complete
- [ ] Testing strategy includes unit, integration, and e2e test plans

## Phase Lifecycle

```
DRAFT    → Phase folder created, files being filled in
REVIEW   → All 12 files complete, CTO/CPO reviewing
APPROVED → Ready for development, issues generated in Planning/
ACTIVE   → Development in progress
SHIPPED  → All acceptance criteria met, phase complete
```

## Cross-References

- Phase overview: `04-Product/Phase-Planning.md`
- Planning hierarchy: `07-Engineering/Planning/`
- SDD specs generated from phases: `specs/features/`
- Architecture decisions: `06-Architecture/ADRs/`
- Product roadmap: `04-Product/Roadmap.md`
