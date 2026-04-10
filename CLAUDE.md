# Venture Vault — Agent Instructions

You are working inside a structured venture documentation vault. This file is your entry point — read it on every session start.

## Vault Architecture

This vault is the `docs/` directory of a Turborepo monorepo. It contains:

- **16 numbered folders** (01-Concept through 16-Legal) — venture documentation
- **`specs/`** — SDD code specifications (with `changes/` and `archive/` inside)
- **System folders** (`_inbox/`, `_review/`, `_changelog/`, `_drift/`, etc.) — workflows
- **`_templates/`** — Document templates for every doc type
- **`skills/`** — Executable skills for document generation, SDD/TDD, planning, and operations

## Critical Rules

1. **Never write directly to numbered folders.** Submit all new docs to `_inbox/` with a `submission.yaml`. The Doc Reviewer routes them.
2. **Always use templates.** Before creating any document, check `_templates/[category]/` for the appropriate template. Copy it, fill it in.
3. **Always include YAML frontmatter.** Every `.md` file must have: title, status, version, created, updated, owner, tags.
4. **Date-first naming.** Living documents use `YYYY-MM-DD-slug/` folders.
5. **Planning bypasses inbox.** Issues (`PLAN-XX-NNN.md`), projects, and initiatives are written directly to `07-Engineering/Planning/`.
6. **Agent memory bypasses inbox.** Your personal `memory/` and `life/` folders are yours — write directly.
7. **CHANGELOG bypasses inbox.** Product changelog is updated as part of the SDD commit flow.

## Available Skills

Skills are executable instructions in `skills/`. Use them by reading the skill file and following its steps.

### Document Generation Skills (`skills/docs/`)

| Skill | Command | What It Does |
|-------|---------|-------------|
| `generate-problem.md` | `/generate-problem` | Creates a Problem Statement in 01-Concept/ |
| `generate-solution.md` | `/generate-solution` | Creates a Solution Overview in 01-Concept/ |
| `generate-jtbd.md` | `/generate-jtbd` | Creates a Jobs-to-be-Done analysis in 01-Concept/ |
| `generate-icp.md` | `/generate-icp` | Creates an Ideal Customer Profile in 01-Concept/Target-Audience/ICPs/ |
| `generate-ecp.md` | `/generate-ecp` | Creates an Early Customer Profile in 01-Concept/Target-Audience/ECPs/ |
| `generate-persona.md` | `/generate-persona` | Creates a User Persona in 01-Concept/Target-Audience/Personas/ |
| `generate-prd.md` | `/generate-prd` | Creates a Product Requirement Document in 04-Product/PRDs/ |
| `generate-adr.md` | `/generate-adr` | Creates an Architecture Decision Record in 06-Architecture/ADRs/ |
| `generate-research.md` | `/generate-research` | Creates a research document in 14-Research/[type]/ |
| `generate-interview.md` | `/generate-interview` | Creates an interview template in 14-Research/Customer/ or Expert/ |
| `generate-meeting.md` | `/generate-meeting` | Creates a meeting document in 13-Operations/Meetings/ |
| `generate-runbook.md` | `/generate-runbook` | Creates a support runbook in 11-CX/Support/Runbooks/ |
| `generate-playbook.md` | `/generate-playbook` | Creates a sales playbook in 10-Sales/Playbooks/ |

### SDD/TDD Skills (`skills/sdd/`)

| Skill | Command | What It Does |
|-------|---------|-------------|
| `create-spec.md` | `/create-spec` | Creates a new feature spec in specs/features/ |
| `create-change.md` | `/create-change` | Creates a change proposal in specs/changes/ |
| `archive-change.md` | `/archive-change` | Archives a completed change to specs/archive/ |
| `update-changelog.md` | `/update-changelog` | Adds an entry to 04-Product/CHANGELOG.md |

### Planning Skills (`skills/planning/`)

| Skill | Command | What It Does |
|-------|---------|-------------|
| `create-initiative.md` | `/create-initiative` | Adds an initiative to 07-Engineering/Planning/initiatives.md |
| `create-project.md` | `/create-project` | Creates a project folder with _project.md |
| `create-issue.md` | `/create-issue` | Creates an atomic PLAN-XX-NNN.md issue |
| `create-phase.md` | `/create-phase` | Creates a phase spec folder with 12 templates in 07-Engineering/Phases/ |
| `update-progress.md` | `/update-progress` | Updates _changes.md and _checkpoint.md |

### Operations Skills (`skills/ops/`)

| Skill | Command | What It Does |
|-------|---------|-------------|
| `review-inbox.md` | `/review-inbox` | Processes pending submissions in _inbox/ |
| `detect-drift.md` | `/detect-drift` | Checks for doc drift against drift-map.yaml |
| `generate-kb.md` | `/generate-kb` | Runs the KB generation pipeline |
| `submit-doc.md` | `/submit-doc` | Submits a document to _inbox/ with proper submission.yaml |
| `hire-agent.md` | `/hire-agent` | Creates a new agent folder with all 6 identity files |

## Claude Code Project Commands (`.claude/commands/`)

For agents running in Claude Code, project-level slash commands are available at the monorepo root:

### Research Commands (parallel.ai MCP)

| Command | What It Does |
|---------|-------------|
| `/project:research-market` | Deep market research: TAM/SAM/SOM, market dynamics |
| `/project:research-competitor` | Competitor teardown: features, pricing, positioning |
| `/project:research-trend` | Emerging trends, technology shifts, market signals |
| `/project:research-content` | Top-performing content, topic clusters, content gaps |
| `/project:research-seo` | Keyword research, SERP analysis, content opportunities |
| `/project:research-brand` | Brand voice benchmarking, competitor tone analysis |
| `/project:research-synthesize` | Cross-source research synthesis into actionable insights |

### Design Commands (refero.design MCP)

| Command | What It Does |
|---------|-------------|
| `/project:design-inspiration` | Find UI inspiration filtered through brand guidelines |
| `/project:design-patterns` | Research UI patterns for specific components/flows |
| `/project:design-benchmark` | Benchmark design system against industry standards |
| `/project:design-audit` | Audit existing UI against brand guidelines and tokens |

### UI/UX Generation Commands

| Command | What It Does |
|---------|-------------|
| `/project:generate-ui` | Generate UI component from spec + brand tokens (shadcn/ui) |
| `/project:generate-page` | Generate full page layout (Next.js App Router) |
| `/project:generate-animation` | Generate motion.dev animation from interaction spec |
| `/project:generate-video` | Generate Remotion video composition from storyboard |
| `/project:generate-chart` | Generate chart/data visualization (recharts/shadcn charts) |
| `/project:sync-design-tokens` | Sync brand → tokens → Tailwind config → shadcn theme |

## Default Frontend Stack

| Technology | Purpose |
|-----------|---------|
| **shadcn/ui** | Component library (Radix UI primitives) |
| **Tailwind CSS** (latest) | Utility-first CSS with design token integration |
| **motion.dev** | Animations, transitions, gestures |
| **Remotion** | Programmatic video generation |
| **recharts** | Charts and data visualization |

Design system docs: `05-Design/Design-System/` (tokens, component specs, stack, page layouts, brand-code mapping)

## File Locations Quick Reference

| What | Where |
|------|-------|
| Constitution (north star) | `Constitution.md` |
| All templates | `_templates/[category]/` |
| All skills | `skills/[category]/` |
| Claude Code commands | `../.claude/commands/` (monorepo root) |
| Design system | `05-Design/Design-System/` |
| Design tokens | `05-Design/Design-System/tokens.md` |
| Frontend stack | `05-Design/Design-System/stack.md` |
| Brand guidelines | `09-Brand/` |
| Submit new docs | `_inbox/` |
| Review queue | `_review/` |
| Code specs | `specs/` |
| Change proposals | `specs/changes/` |
| Planning hierarchy | `07-Engineering/Planning/` |
| Phase specifications | `07-Engineering/Phases/PX-Phase-Name/` |
| Phase templates | `_templates/engineering/phase/` |
| Agent identity | `12-Team/Agents/[agent-slug]/` |
| Skills library | `12-Team/Agents/Skills/` |
| KB generation | `11-Customer-Experience/Knowledge-Base/` |
| Drift detection | `_drift/drift-map.yaml` |
| Env var registry | `06-Architecture/Environment/Registry.md` |
| Validation experiments | `01-Concept/Validation/` |
| Validation templates | `_templates/concept/hypothesis.md`, `experiment-results.md`, `experiment-decision.md` |

## Decision Tree

When you need to create or update something:

1. **What type of document?** → Find the template in `_templates/`
2. **Is there a skill for it?** → Check `skills/` for automated generation
3. **Need to generate UI?** → Use `/project:generate-ui` or `/project:generate-page` (always reads design system first)
4. **Need research?** → Use `/project:research-*` commands (parallel.ai MCP)
5. **Need design inspiration?** → Use `/project:design-*` commands (refero.design MCP)
6. **Is it a phase specification?** → Use `/create-phase` skill → generates folder in `07-Engineering/Phases/`
7. **Is it a validation experiment or go/no-go decision?** → `01-Concept/Validation/` (use templates in `_templates/concept/`)
8. **Where does it go?** → Check the Navigation Guide in `README.md`
9. **How do I submit it?** → Use `/submit-doc` skill or manually create in `_inbox/`

## Vault Structure Proposal

For the full architecture rationale, deep dives, and design decisions, read `Venture-Vault-Structure-Proposal.md`.
