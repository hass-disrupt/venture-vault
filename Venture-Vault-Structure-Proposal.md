# Venture Vault — Proposed Template Structure

**Version:** v1.0
**Date:** 2026-03-09
**Author:** Hassanain + Claude
**Status:** Approved
**Design Principles:** Agent-first readability, software-first with extensibility, date-first versioning for all living documents

---

## Monorepo Context

The venture vault lives inside a Turborepo monorepo as the `docs/` directory. It is the **single source of truth for all venture documentation AND code specifications** — business, product, engineering, research, team context, and SDD artifacts. The `docs/` folder contains both the numbered venture folders (01-Concept through 16-Legal) and all SDD artifacts under a single `specs/` folder (`specs/`, `specs/changes/`, `specs/archive/`). Only executable test code (`tests/`) remains at the monorepo root.

### Monorepo Layout

```
venture-monorepo/
│
├── apps/                              # Application code (Turborepo workspaces)
│   ├── web/                           # Next.js web app
│   ├── mobile/                        # Expo mobile app
│   └── ...
│
├── packages/                          # Shared packages
│   ├── ui/                            # Shared UI components
│   ├── shared/                        # Shared utilities, types
│   └── ...
│
├── tests/                             # Test structure (mirrors docs/specs/)
│   ├── setup.ts
│   ├── features/[feature]/
│   ├── lib/
│   └── api/
│
├── docs/                              # ◀◀◀ THE VENTURE VAULT + SDD SPECS LIVE HERE ◀◀◀
│   ├── CLAUDE.md                      # Master agent instruction file (entry point)
│   ├── _templates/                    # Global doc templates (37+ templates by category)
│   ├── skills/                        # Executable agent skills (26 skills by category)
│   ├── specs/                         # SDD: Source of truth for code behavior
│   │   ├── config.yaml                # Project rules, SDD scope
│   │   ├── constitution.md            # Immutable code principles
│   │   ├── architecture.md            # System design & data flow
│   │   ├── data-dictionary.md         # Database schemas & types
│   │   ├── api-reference.md           # tRPC router documentation
│   │   ├── style-guide.md             # Visual design system
│   │   ├── features/                  # Feature specifications (Given/When/Then)
│   │   │   └── [feature]/
│   │   │       ├── spec.md            # Current behavior
│   │   │       └── decisions.md       # Code-level architecture decisions
│   │   ├── apis/                      # API contracts
│   │   ├── schemas/                   # Custom workflow schemas
│   │   ├── changes/                   # SDD: Active proposals
│   │   │   ├── _explorations/         # Pre-proposal exploration docs
│   │   │   └── [change-name]/
│   │   │       ├── proposal.md
│   │   │       ├── spec-delta.md
│   │   │       ├── test-map.md
│   │   │       ├── design.md
│   │   │       └── tasks.md
│   │   └── archive/                   # SDD: Completed changes
│   │
│   └── [full venture vault structure below]
│
├── turbo.json
├── package.json
├── .husky/                            # ◀◀◀ GIT HOOKS — CHANGELOG, env var, commit order enforcement
│   ├── pre-commit                     # CHANGELOG enforcement, env var registry check, commit discipline
│   ├── commit-msg                     # Prefix validation ([spec], [test], [impl], etc.)
│   ├── _/husky.sh                     # Utility library (colors, git helpers)
│   └── README.md                      # Hook documentation and rules
├── .claude/                           # ◀◀◀ CLAUDE CODE PROJECT COMMANDS + MCP CONFIG
│   ├── settings.json                  # Permissions, MCP server config (parallel.ai, refero.design)
│   └── commands/                      # Slash commands (/project:command-name)
│       ├── README.md                  # Command index by category
│       ├── research-market.md         # /project:research-market (parallel.ai)
│       ├── research-competitor.md     # /project:research-competitor (parallel.ai)
│       ├── research-trend.md          # /project:research-trend (parallel.ai)
│       ├── research-content.md        # /project:research-content (parallel.ai)
│       ├── research-seo.md            # /project:research-seo (parallel.ai)
│       ├── research-brand.md          # /project:research-brand (parallel.ai)
│       ├── research-synthesize.md     # /project:research-synthesize
│       ├── design-inspiration.md      # /project:design-inspiration (refero.design)
│       ├── design-patterns.md         # /project:design-patterns (refero.design)
│       ├── design-benchmark.md        # /project:design-benchmark (refero.design)
│       ├── design-audit.md            # /project:design-audit (refero.design)
│       ├── generate-ui.md             # /project:generate-ui (shadcn + brand tokens)
│       ├── generate-page.md           # /project:generate-page (Next.js + design system)
│       ├── generate-animation.md      # /project:generate-animation (motion.dev)
│       ├── generate-video.md          # /project:generate-video (Remotion)
│       ├── generate-chart.md          # /project:generate-chart (recharts/shadcn charts)
│       ├── sync-design-tokens.md      # /project:sync-design-tokens (brand → code)
│       ├── vault-submit.md            # /project:vault-submit (bridge to docs/skills/)
│       ├── vault-review.md            # /project:vault-review (bridge to docs/skills/)
│       └── vault-drift.md             # /project:vault-drift (bridge to docs/skills/)
│
├── .cursor/
│   ├── skills/                        # Agent skills (SDD, UI, Supabase MCP, etc.)
│   └── templates/                     # SDD templates
└── AGENTS.md                          # Root-level agent instructions (SDD/TDD/code rules)
```

### Boundary Rules: Venture Docs vs specs/ vs tests/

Everything lives under `docs/` for a clean monorepo root. All SDD artifacts (`specs/`, `specs/changes/`, `specs/archive/`) are grouped under the single `specs/` folder. Within `docs/`, the boundary between venture documentation and SDD artifacts is:

| Content | Location | Why |
|---------|----------|-----|
| What the venture IS (vision, mission, values) | `docs/Constitution.md` | Business identity — not code |
| What the code DOES (feature behavior) | `docs/specs/features/[feature]/spec.md` | Tightly coupled to implementation |
| What the venture is BUILDING (PRDs, features, roadmap) | `docs/04-Product/` | Product decisions — inform code but aren't code |
| HOW the code is BUILT (architecture, tech stack, ADRs) | `docs/06-Architecture/` | Venture-level decisions that outlive any single spec |
| Code-level architecture decisions | `docs/specs/features/[feature]/decisions.md` | Implementation-specific, lives with the spec |
| Proposed code changes | `docs/specs/changes/[change-name]/` | SDD workflow — temporary until archived, lives inside specs/ |
| Completed changes | `docs/specs/archive/` | SDD history — preserved, not deleted, lives inside specs/ |
| Research, interviews, market analysis | `docs/14-Research/` | Business knowledge — never in docs/specs/ |
| Agent identity, capabilities, prompts | `docs/12-Team/Agents/` | Team structure — not code |
| Meeting notes, operational records | `docs/13-Operations/` | Operational — not code |
| Executable test files | `tests/` (monorepo root) | Code that runs — test runners expect root-level access |

**The rule is simple:** If it describes what the venture *is, wants, or learned*, it goes in `docs/` (numbered folders). If it describes what the code *does or should do*, it goes in `docs/specs/`. If it proposes a code change, it goes in `docs/specs/changes/`. If a change is completed, it moves to `docs/specs/archive/`. If it's executable test code, it stays at the monorepo root in `tests/`.

---

## Design Decisions

### Why This Structure

1. **Agent-first navigation.** Every folder has a predictable name and a README.md explaining what belongs there. Agents never have to guess where to put or find something.
2. **Numbered top-level folders.** Numbers enforce reading/scanning order and prevent alphabetical chaos. The numbering follows the natural flow: identity → concept → strategy → product → engineering → growth → operations.
3. **Underscore-prefixed system folders.** `_templates/`, `_archive/`, `_journal/` are clearly "meta" — not venture content. The root-level `_templates/` and `skills/` folders are operational infrastructure alongside the numbered venture folders.
4. **Date-first living documents.** Every research session, ADR, PRD, retrospective, interview, and meeting lives in a `YYYY-MM-DD-slug/` folder, making chronological sorting automatic and deduplication trivial.
5. **Flat over deep.** No folder exceeds 3 levels of nesting where possible. Agents perform better with wide, shallow trees. (Exception: agent personal folders follow the established AGENTS/SOUL/HEARTBEAT/TOOLS/life/memory convention which goes deeper by design.)
6. **One folder per concern.** No document should reasonably belong in two places. If it does, the structure is wrong.
7. **Inbox/review workflow.** Agents never write directly to final locations. All agent-generated docs land in `_inbox/` first, where a Doc Reviewer agent validates, routes, and integrates them.
8. **Templates + Skills = Consistent Output.** Every doc type has a template in `_templates/` and a corresponding skill in `skills/` that tells agents exactly how to create it. `CLAUDE.md` ties it all together as the entry point.
9. **Security and observability from day one.** `06-Architecture/Security.md` and `07-Engineering/Observability/` ensure security posture and logging standards are documented before the first deploy, not added as afterthoughts.
10. **Onboarding guide as a first-class citizen.** `Getting-Started.md` at the vault root means new humans and agents have a clear 30-minute onboarding path. No one should have to reverse-engineer the vault structure.

### Naming Conventions

| Element | Convention | Example |
|---------|-----------|---------|
| Top-level folders | `NN-Kebab-Case` | `03-Product` |
| Sub-folders | `Kebab-Case` | `user-flows` |
| Living doc folders | `YYYY-MM-DD-slug` | `2026-03-07-market-signals` |
| Static documents | `Kebab-Case.md` | `Tech-Stack.md` |
| Agent identity files | `UPPERCASE.md` | `AGENTS.md`, `SOUL.md`, `HEARTBEAT.md` |
| Templates folder | `_templates/` | `_templates/research.md` |
| System/meta folders | `_name` | `_archive/`, `_journal/` |
| Index files | `README.md` | Every folder gets one |

### Document Frontmatter Standard

Every `.md` file begins with:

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

---

## Proposed Structure

```
docs/
│
├── README.md                          # Vault navigation guide for agents + humans
├── Constitution.md                    # North star: vision, mission, values, principles, glossary
├── Getting-Started.md                 # Onboarding guide for humans + agents (first 30 minutes)
├── CLAUDE.md                          # ◀◀◀ MASTER AGENT INSTRUCTION FILE — entry point for all agents
│
├── _templates/                        # ◀◀◀ GLOBAL DOC TEMPLATES (used by skills to generate docs)
│   ├── README.md                      # Template index, usage guide, naming conventions
│   ├── concept/                       # Templates for 01-Concept/ docs
│   │   ├── problem.md
│   │   ├── solution.md
│   │   ├── jtbd.md
│   │   ├── market-landscape.md
│   │   ├── competitor-analysis.md
│   │   ├── icp.md
│   │   ├── ecp.md
│   │   ├── persona.md
│   │   ├── value-proposition.md
│   │   ├── hypothesis.md              # Validation experiment hypothesis template
│   │   ├── experiment-results.md      # Experiment results template
│   │   └── experiment-decision.md     # Go/No-go decision template
│   ├── strategy/                      # Templates for 02-Strategy/ docs
│   │   ├── business-model.md
│   │   ├── go-to-market.md
│   │   ├── growth-strategy.md
│   │   ├── competitive-positioning.md
│   │   └── pricing.md
│   ├── finance/                       # Templates for 03-Finance/ docs
│   │   ├── budget.md
│   │   ├── runway.md
│   │   ├── projections.md
│   │   └── funding-round.md
│   ├── product/                       # Templates for 04-Product/ docs
│   │   ├── roadmap.md
│   │   ├── feature-spec.md
│   │   └── user-story.md
│   ├── design/                        # Templates for 05-Design/ docs
│   │   ├── user-flow.md
│   │   ├── component.md
│   │   ├── design-tokens.md           # Design token definition template
│   │   └── page-layout.md             # Page layout pattern template
│   ├── architecture/                  # Templates for 06-Architecture/ docs
│   │   ├── tech-stack.md
│   │   ├── api-doc.md
│   │   ├── adr.md
│   │   ├── integration.md
│   │   └── security-review.md         # Security review checklist template
│   ├── engineering/                   # Templates for 07-Engineering/ docs
│   │   ├── test-plan.md
│   │   ├── retrospective.md
│   │   └── phase/                     # Phase specification templates (12 files)
│   │       ├── 01-scope.md
│   │       ├── 02-feature-summary.md
│   │       ├── 03-data-flow.md
│   │       ├── 04-schema.md
│   │       ├── 05-architecture.md
│   │       ├── 06-user-experience.md
│   │       ├── 07-frontend.md
│   │       ├── 08-api-contracts.md
│   │       ├── 09-agent-integration.md
│   │       ├── 10-testing-strategy.md
│   │       ├── 11-dependencies.md
│   │       └── 12-acceptance-criteria.md
│   ├── marketing/                     # Templates for 08-Marketing/ docs
│   │   ├── content-piece.md
│   │   └── campaign.md
│   ├── brand/                         # Templates for 09-Brand/ docs
│   │   ├── brand-guidelines.md
│   │   └── tone-of-voice.md
│   ├── sales/                         # Templates for 10-Sales/ docs
│   │   ├── sla.md
│   │   ├── playbook.md                # Sales playbook template
│   │   └── proposal.md                # Sales proposal template
│   ├── cx/                            # Templates for 11-Customer-Experience/ docs
│   │   └── runbook.md
│   ├── team/                          # Templates for 12-Team/ docs
│   │   ├── agent-identity.md          # Agent identity file template
│   │   └── role.md                    # Human role definition template
│   ├── research/                      # Templates for 14-Research/ docs
│   │   ├── research.md                # Research document template
│   │   └── interview.md               # Interview template
│   ├── operations/                    # Templates for 13-Operations/ docs
│   │   └── process.md
│   └── legal/                         # Templates for 16-Legal/ docs
│       ├── terms-of-service.md
│       ├── privacy-policy.md
│       ├── contract.md
│       └── compliance-checklist.md    # Compliance audit template
│
├── skills/                            # ◀◀◀ EXECUTABLE AGENT SKILLS — step-by-step command protocols
│   ├── README.md                      # Skills index, categories, how to use
│   ├── docs/                          # Document generation skills
│   │   ├── generate-problem.md        # /generate-problem → creates Problem.md from template
│   │   ├── generate-solution.md       # /generate-solution → creates Solution.md
│   │   ├── generate-jtbd.md           # /generate-jtbd → creates JTBD.md
│   │   ├── generate-icp.md            # /generate-icp → creates ICP profile
│   │   ├── generate-ecp.md            # /generate-ecp → creates ECP profile
│   │   ├── generate-persona.md        # /generate-persona → creates Persona.md
│   │   ├── generate-prd.md            # /generate-prd → creates PRD
│   │   ├── generate-adr.md            # /generate-adr → creates ADR
│   │   ├── generate-research.md       # /generate-research → creates research doc
│   │   ├── generate-interview.md      # /generate-interview → creates interview notes
│   │   ├── generate-meeting.md        # /generate-meeting → creates meeting notes
│   │   ├── generate-runbook.md        # /generate-runbook → creates support runbook
│   │   ├── generate-playbook.md       # /generate-playbook → creates sales playbook
│   │   └── bulk-generate-docs.md      # Batch generate multiple docs from a list
│   ├── sdd/                           # SDD/TDD workflow skills
│   │   ├── create-spec.md             # /create-spec → creates feature spec
│   │   ├── create-change.md           # /create-change → creates change proposal
│   │   ├── archive-change.md          # /archive-change → archives completed change
│   │   └── update-changelog.md        # /update-changelog → adds CHANGELOG entry
│   ├── planning/                      # Planning hierarchy skills
│   │   ├── create-initiative.md       # /create-initiative → creates initiative entry
│   │   ├── create-project.md          # /create-project → creates project folder
│   │   ├── create-issue.md            # /create-issue → creates PLAN-XX-NNN issue
│   │   ├── update-progress.md         # /update-progress → updates progress tracking
│   │   └── create-phase.md            # /create-phase → creates phase spec folder with 12 templates
│   └── ops/                           # Operational skills
│       ├── submit-doc.md              # /submit-doc → submits doc to _inbox/
│       ├── review-inbox.md            # /review-inbox → processes _inbox/ queue
│       ├── detect-drift.md            # /detect-drift → checks for stale docs
│       ├── generate-kb.md             # /generate-kb → runs KB generation pipeline
│       ├── hire-agent.md              # /hire-agent → creates new agent folder
│       ├── bulk-create-issues.md      # Batch create PLAN-XX-NNN issues from CSV/list
│       └── bulk-update-progress.md    # Batch update issue statuses across projects
│
│── ─── AGENT WORKFLOW FOLDERS ────────────────────────────────────────
│
├── _inbox/                            # ◀◀◀ ALL agent-generated docs land here FIRST
│   ├── README.md                      # Inbox rules, submission format, routing guide
│   ├── _manifest.yaml                 # Machine-readable index of pending submissions
│   └── YYYY-MM-DD-agent-slug-topic/   # e.g., 2026-03-09-cpo-goal-creation-prd/
│       ├── submission.yaml            # Metadata: author, target-path, doc-type, priority
│       └── [files...]                 # The actual document(s) being submitted
│
├── _review/                           # Doc Reviewer agent's workspace
│   ├── README.md                      # Review process, acceptance criteria, routing rules
│   ├── In-Progress/                   # Currently being reviewed
│   │   └── YYYY-MM-DD-agent-slug-topic/
│   └── Rejected/                      # Sent back with feedback
│       └── YYYY-MM-DD-agent-slug-topic/
│           ├── [original files...]
│           └── review-feedback.md     # What needs to change, who to notify
│
├── _changelog/                        # Doc change history (structured, machine-readable)
│   └── YYYY-MM-DD-slug.md            # Each entry: what doc changed, why, who, before/after
├── _drift/                            # Doc drift detection queue
│   ├── README.md                      # Drift detection rules, resolution process
│   └── YYYY-MM-DD-drift-slug.md      # Flagged drift: which doc, which code, what's stale
├── _archive/                          # Superseded/deprecated docs (never delete, move here)
│   └── README.md                      # Archive rules, when to move docs here, naming conventions
├── _journal/                          # Daily/weekly decision logs, standup notes
│   ├── README.md                      # Journal format, frequency, what to log
│   └── YYYY-MM-DD.md
├── _scratch/                          # Working area for in-progress drafts
│   └── README.md                      # Scratch rules, cleanup schedule, ownership
│
│── ─── SDD LAYER (Code Specifications) ─────────────────────────────────
│
├── specs/                             # SDD: All code specification artifacts
│   ├── config.yaml                    # Project rules, SDD scope
│   ├── constitution.md                # Immutable code principles
│   ├── architecture.md                # System design & data flow
│   ├── data-dictionary.md             # Database schemas & types
│   ├── api-reference.md               # tRPC router documentation
│   ├── style-guide.md                 # Visual design system
│   ├── features/                      # Feature specifications (Given/When/Then)
│   │   ├── README.md                  # Feature index and conventions
│   │   └── [feature]/
│   │       ├── spec.md                # Current behavior
│   │       └── decisions.md           # Code-level architecture decisions
│   ├── apis/                          # API contracts
│   │   └── README.md                  # API documentation standards
│   ├── schemas/                       # Custom workflow schemas
│   │   └── README.md                  # Schema definition conventions
│   ├── changes/                       # SDD: Active proposals
│   │   ├── _explorations/             # Pre-proposal exploration docs
│   │   └── [change-name]/
│   │       ├── proposal.md
│   │       ├── spec-delta.md
│   │       ├── test-map.md
│   │       ├── design.md
│   │       └── tasks.md
│   └── archive/                       # SDD: Completed changes (moved from changes/)
│
│── ─── BUSINESS LAYER ────────────────────────────────────────────────
│
├── 01-Concept/                        # WHY this venture exists
│   ├── README.md
│   ├── Problem.md                     # The pain we solve
│   ├── JTBD.md                        # Jobs-to-be-done framework
│   ├── Solution.md                    # How we solve it
│   ├── Target-Audience/               # WHO we serve
│   │   ├── README.md                  # Audience strategy overview
│   │   ├── ICPs/                      # Ideal Customer Profiles (living)
│   │   │   └── YYYY-MM-DD-icp-slug.md
│   │   ├── ECPs/                      # Early Customer Profiles (living)
│   │   │   └── YYYY-MM-DD-ecp-slug.md
│   │   └── Personas/                  # Detailed user personas
│   │       └── persona-slug.md
│   ├── Value-Proposition/             # Why us over alternatives
│   │   ├── README.md                  # Master value prop
│   │   └── By-Segment/               # Segment-specific value props
│   │       └── segment-slug.md
│   ├── Validation/                    # ◀◀◀ HYPOTHESIS → EXPERIMENT → DECISION loop
│   │   ├── README.md                  # Validation hypothesis tracker, experiment types, rules
│   │   ├── Experiments/               # One folder per validation experiment
│   │   │   └── YYYY-MM-DD-hypothesis-slug/
│   │   │       ├── hypothesis.md      # What we believe + success criteria
│   │   │       ├── results.md         # Raw data, metrics, observations
│   │   │       └── decision.md        # Go/No-go/Pivot with rationale
│   │   └── Evidence/                  # Artifacts: waitlist data, pre-sale receipts, landing page results
│   │       └── YYYY-MM-DD-slug.md
│   ├── Market-Landscape.md            # TAM/SAM/SOM, market dynamics
│   └── Competitor-Analysis.md         # Direct/indirect competitors, positioning
│
├── 02-Strategy/                       # HOW the business wins
│   ├── README.md
│   ├── Business-Model.md              # Revenue streams, unit economics
│   ├── Pricing/                       # Pricing strategy (living)
│   │   ├── README.md                  # Current pricing strategy summary
│   │   └── YYYY-MM-DD-slug/           # Pricing iterations, experiments
│   │       └── pricing.md
│   ├── Go-To-Market.md               # Launch strategy, channels, sequencing
│   ├── Growth-Strategy.md             # Acquisition, activation, retention levers
│   └── Competitive-Positioning.md     # Moats, differentiation, strategic bets
│
├── 03-Finance/                        # THE NUMBERS
│   ├── README.md
│   ├── Budget.md                      # Current budget allocation
│   ├── Runway.md                      # Burn rate, runway calculations
│   ├── Projections.md                 # Revenue/cost forecasts
│   └── Funding/                       # Raise docs, term sheets, investor updates
│       └── YYYY-MM-DD-slug/
│
│── ─── PRODUCT LAYER ─────────────────────────────────────────────────
│
├── 04-Product/                        # WHAT we're building
│   ├── README.md
│   ├── Roadmap.md                     # High-level product roadmap
│   ├── PRDs/                          # Product Requirement Documents (living)
│   │   ├── _templates/
│   │   │   └── prd.md
│   │   └── YYYY-MM-DD-feature-slug/
│   │       ├── prd.md
│   │       └── assets/
│   ├── Features/                      # Feature specifications by domain
│   │   ├── README.md                  # Feature index and domain map
│   │   └── [domain]/
│   │       ├── README.md
│   │       └── NN-feature-name.md
│   ├── User-Stories/
│   │   └── [persona]/
│   └── CHANGELOG.md                   # Product changelog — updated via Husky pre-commit
│
├── 05-Design/                         # HOW it looks, feels, and flows
│   ├── README.md
│   ├── Design-System/                 # ◀◀◀ DESIGN SYSTEM — tokens, specs, stack, brand-to-code
│   │   ├── README.md                  # Design system overview, default stack, principles
│   │   ├── tokens.md                  # Colors (HSL), typography, spacing, shadows, radii, animations
│   │   ├── component-specs.md         # Component inventory with variants, states, guidelines
│   │   ├── stack.md                   # Frontend tech stack: shadcn, Tailwind, motion.dev, Remotion
│   │   ├── page-layouts.md            # Standard page layout patterns (dashboard, marketing, auth, etc.)
│   │   └── brand-code-map.md          # Brand → tokens → Tailwind → component class mapping
│   ├── User-Flows/
│   │   └── [persona-or-feature]/
│   ├── Components/
│   ├── Happy-Paths/
│   ├── Visual-References/
│   │   └── [category]/
│   └── Platform-Experiences/
│
├── 06-Architecture/                   # HOW it's engineered (venture-level decisions)
│   ├── README.md
│   ├── Tech-Stack.md
│   ├── Database-Schema.md
│   ├── Database-Migrations.md         # Migration workflow, naming conventions, rollback
│   ├── APIs.md
│   ├── Data-Flow.md
│   ├── Auth-and-RBAC.md
│   ├── Security.md                    # Security framework, threat model, hardening
│   ├── Infrastructure.md
│   ├── Environment/                   # Environment variable management
│   │   ├── README.md                  # Env var conventions, rules, process
│   │   ├── Registry.md               # Master env var registry (all apps)
│   │   ├── web.env.md                # Web app environment variables
│   │   ├── mobile.env.md             # Mobile app environment variables
│   │   └── shared.env.md             # Root/shared package env variables
│   ├── ADRs/                          # Architecture Decision Records (living)
│   │   ├── _templates/
│   │   │   └── adr.md
│   │   └── YYYY-MM-DD-ADR-NNN-slug/
│   │       └── adr.md
│   └── Integrations/
│       └── [service-name].md
│
│── ─── EXECUTION LAYER ───────────────────────────────────────────────
│
├── 07-Engineering/                    # HOW we build and deliver
│   ├── README.md
│   ├── SDD-TDD-Guide.md              # How SDD/TDD works in this venture (references docs/specs/)
│   ├── Planning/                      # ◀◀◀ INITIATIVE → PROJECT → ISSUE HIERARCHY
│   │   ├── README.md                  # Planning system overview + hierarchy explanation
│   │   ├── initiatives.md             # Strategic initiative tiers (P0-P3) with projects listed
│   │   ├── issues.md                  # Master issue index across all projects
│   │   ├── _registry.md               # Plan ID ↔ external system mapping (e.g., Linear)
│   │   ├── _changes.md                # Feature/change tracker with phase progress
│   │   ├── _checkpoint.md             # Plan generation checkpoint (completed/remaining)
│   │   ├── _templates/
│   │   │   ├── initiative.md
│   │   │   ├── project.md
│   │   │   └── issue.md               # PLAN-XX-NNN template with full frontmatter
│   │   └── [project-slug]/            # Per-project folder (one per project in initiatives)
│   │       ├── _project.md            # Project summary: sub-domains, phase breakdown, assignments
│   │       └── PLAN-XX-NNN.md         # Atomic issues (blocks/blocked_by, acceptance criteria)
│   ├── Phases/                       # ◀◀◀ PHASE-LEVEL SPECS (12 files per phase)
│   │   ├── README.md                  # Phase planning overview, lifecycle, completeness checklist
│   │   └── PX-Phase-Name/            # One folder per phase (e.g., P0-Foundation/)
│   │       ├── 01-scope.md            # Phase boundaries: IN/OUT/deferred
│   │       ├── 02-feature-summary.md  # Feature inventory with complexity + owners
│   │       ├── 03-data-flow.md        # Data movement between systems
│   │       ├── 04-schema.md           # Database tables, indexes, migrations, RLS
│   │       ├── 05-architecture.md     # Services, patterns, packages introduced
│   │       ├── 06-user-experience.md  # UX flows, happy paths, edge cases
│   │       ├── 07-frontend.md         # Pages, components, layouts, file paths
│   │       ├── 08-api-contracts.md    # Endpoints, request/response types
│   │       ├── 09-agent-integration.md # AI agent touchpoints, MCP tools
│   │       ├── 10-testing-strategy.md # Test plans, coverage targets, QA approach
│   │       ├── 11-dependencies.md     # What this phase needs + what it unblocks
│   │       └── 12-acceptance-criteria.md # Definition of done — measurable exit criteria
│   ├── Testing/
│   │   ├── _templates/
│   │   └── YYYY-MM-DD-test-slug/
│   │       └── test-plan.md
│   ├── Deployment/
│   │   ├── Runbook.md
│   │   └── CI-CD.md
│   ├── Retrospectives/
│   │   └── YYYY-MM-DD-phase-N-retro/
│   │       └── retrospective.md
│   ├── Mock-Data/
│   └── Observability/                 # Monitoring, logging, and tracing standards
│       ├── README.md                  # Three pillars: logging, metrics, tracing
│       └── Logging-Standards.md       # Structured JSON logging, log levels, PII protection
│
│── ─── GROWTH LAYER ──────────────────────────────────────────────────
│
├── 08-Marketing/                      # HOW we reach people
│   ├── README.md
│   ├── Strategy.md
│   ├── Content/
│   │   └── YYYY-MM-DD-slug/
│   ├── Campaigns/
│   │   └── YYYY-MM-DD-slug/
│   └── Analytics/
│       ├── Tracking-Taxonomy.md
│       └── KPIs.md
│
├── 09-Brand/                          # WHO we are visually and tonally
│   ├── README.md
│   ├── Brand-Guidelines.md
│   ├── Tone-of-Voice.md
│   ├── Color-Palette.md
│   ├── Typography.md
│   └── Assets/
│
├── 10-Sales/                          # HOW we convert prospects to customers
│   ├── README.md
│   ├── Strategy.md                    # Sales model, motions (PLG, outbound, inbound)
│   ├── Pipeline/                      # Pipeline stages, qualification criteria
│   │   ├── README.md                  # Pipeline overview, stage definitions
│   │   └── Stage-Definitions.md       # Lead → MQL → SQL → Opportunity → Closed
│   ├── Playbooks/                     # Sales playbooks by segment/motion
│   │   ├── _templates/
│   │   │   └── playbook.md
│   │   └── [segment-or-motion]-slug.md
│   ├── Proposals/                     # Proposal templates and sent proposals
│   │   ├── _templates/
│   │   │   └── proposal.md
│   │   └── YYYY-MM-DD-prospect-slug/
│   │       └── proposal.md
│   ├── Collateral/                    # Sales decks, one-pagers, case studies
│   │   └── [asset-slug].md
│   └── CRM/                           # CRM setup, field definitions, automations
│       └── README.md
│
├── 11-Customer-Experience/            # HOW we support and retain customers
│   ├── README.md
│   ├── SLAs/                          # Service Level Agreements
│   │   ├── README.md                  # SLA overview, escalation matrix
│   │   └── [tier-or-plan]-slug.md     # Per-tier SLA (e.g., free.md, pro.md, enterprise.md)
│   ├── Support/                       # Support processes, triage, resolution
│   │   ├── README.md                  # Support model overview
│   │   ├── Triage-Guide.md            # How to classify and route tickets
│   │   ├── Runbooks/                  # Common issue resolution guides
│   │   │   └── [issue-slug].md
│   │   └── Escalation-Policy.md       # When and how to escalate
│   ├── Success/                       # Customer success playbooks
│   │   ├── README.md                  # CS model, health scoring
│   │   ├── Onboarding-Playbook.md     # Customer onboarding flow
│   │   ├── Health-Score.md            # How customer health is measured
│   │   └── Churn-Prevention.md        # Retention strategies, at-risk signals
│   ├── Feedback/                      # NPS, CSAT, feature requests (living)
│   │   ├── README.md                  # Feedback collection strategy
│   │   └── YYYY-MM-DD-slug/           # Survey results, feedback rounds
│   │       └── feedback.md
│   └── Knowledge-Base/                # Customer-facing help docs + generation system
│       ├── README.md                  # KB strategy, article standards, generation pipeline overview
│       ├── _sources.yaml              # Maps internal docs → KB articles they generate
│       ├── _generation/               # Generation pipeline control
│       │   ├── README.md              # How the KB generator works, trigger rules
│       │   ├── config.yaml            # Generator settings: tone, audience, templates, schedule
│       │   ├── _queue/                # Pending generation jobs (auto-populated by drift/change triggers)
│       │   │   └── YYYY-MM-DD-slug.yaml  # Generation job: source doc, target article, reason
│       │   └── _log/                  # Generation run history
│       │       └── YYYY-MM-DD-slug.md    # What was generated/updated, diff summary, review status
│       ├── _templates/                # Article templates by type
│       │   ├── how-to.md              # Step-by-step guide template
│       │   ├── troubleshooting.md     # Problem → diagnosis → fix template
│       │   ├── concept.md             # Explainer / overview template
│       │   ├── faq.md                 # Question-answer pair template
│       │   └── release-note.md        # What's new / changelog-to-customer template
│       ├── _review/                   # KB articles pending human/agent review before publish
│       │   └── [article-slug].md      # Draft article with frontmatter: status: draft
│       ├── Published/                 # Live customer-facing articles (source of truth)
│       │   └── [category]/
│       │       └── [article-slug].md  # Published article with frontmatter: status: published
│       └── Retired/                   # Deprecated articles (kept for reference, hidden from customers)
│           └── [article-slug].md      # Retired article with frontmatter: status: retired
│
│── ─── PEOPLE & OPERATIONS LAYER ─────────────────────────────────────
│
├── 12-Team/                           # WHO builds this (humans + agents)
│   ├── README.md
│   ├── Org-Chart.md
│   │
│   ├── Humans/
│   │   ├── README.md
│   │   ├── Roster.md
│   │   ├── Hiring-Strategy.md
│   │   ├── Roles/
│   │   │   └── [role-slug].md
│   │   └── Onboarding/
│   │       └── Human-Onboarding.md
│   │
│   └── Agents/
│       ├── README.md
│       ├── Roster.md
│       ├── Hiring-Strategy.md
│       ├── Skills/                    # ◀◀◀ REUSABLE SKILL LIBRARY FOR BUILDING AGENTS
│       │   ├── README.md              # How to define, compose, and assign skills
│       │   ├── _templates/
│       │   │   └── skill.md           # Skill definition template
│       │   ├── deep-research/         # Research methodology skill
│       │   │   ├── skill.md
│       │   │   └── tests/eval.md
│       │   ├── code-review/           # Code review skill
│       │   │   ├── skill.md
│       │   │   └── tests/eval.md
│       │   ├── sdd-workflow/          # SDD spec-writing skill
│       │   │   ├── skill.md
│       │   │   └── tests/eval.md
│       │   ├── prd-authoring/         # PRD writing skill
│       │   │   ├── skill.md
│       │   │   └── tests/eval.md
│       │   └── customer-empathy/      # Customer empathy skill
│       │       ├── skill.md
│       │       └── tests/eval.md
│       ├── Onboarding/
│       │   └── Agent-Onboarding.md
│       │
│       ├── doc-reviewer/              # Doc Reviewer agent (full identity)
│       │   ├── AGENTS.md, SOUL.md, HEARTBEAT.md, TOOLS.md
│       │   ├── Capabilities.md, Prompt.md
│       │   ├── life/ + memory/
│       ├── kb-generator/              # KB Generator agent (full identity)
│       │   ├── AGENTS.md, SOUL.md, HEARTBEAT.md, TOOLS.md
│       │   ├── Capabilities.md, Prompt.md
│       │   ├── life/ + memory/
│       ├── ceo/                       # CEO agent (stub — use /hire-agent to populate)
│       │   └── AGENTS.md
│       ├── cto/                       # CTO agent (stub)
│       │   └── AGENTS.md
│       └── cpo/                       # CPO agent (stub)
│           └── AGENTS.md
│
├── 13-Operations/                     # HOW we run day-to-day
│   ├── README.md
│   ├── Processes/
│   │   └── [process-name].md
│   ├── Tools/
│   │   └── [tool-name].md
│   ├── Meetings/
│   │   ├── _templates/
│   │   │   └── meeting.md
│   │   └── YYYY-MM-DD-meeting-slug/
│   │       ├── notes.md
│   │       ├── transcript.md
│   │       └── action-items.md
│   ├── Integrations/                  # Agent-human communication, external tool sync
│   │   └── README.md                 # Notification patterns, webhooks, sync strategies
│   └── Governance.md
│
├── 14-Research/                       # WHAT we've learned (living)
│   ├── README.md
│   ├── _templates/
│   │   ├── research.md
│   │   ├── questions.md
│   │   ├── answers.md
│   │   ├── interview-customer.md
│   │   └── interview-expert.md
│   ├── Market/
│   │   └── YYYY-MM-DD-topic-slug/
│   │       ├── research.md
│   │       ├── questions.md
│   │       └── answers.md
│   ├── Competitor/
│   │   └── YYYY-MM-DD-topic-slug/
│   ├── Product/
│   │   └── YYYY-MM-DD-topic-slug/
│   ├── Technical/
│   │   └── YYYY-MM-DD-topic-slug/
│   ├── Customer/
│   │   └── YYYY-MM-DD-interviewee-or-topic/
│   │       ├── transcript.md
│   │       ├── notes.md
│   │       └── insights.md
│   ├── Expert/
│   │   └── YYYY-MM-DD-interviewee-or-topic/
│   │       ├── transcript.md
│   │       ├── notes.md
│   │       └── insights.md
│   └── Brand/
│       └── YYYY-MM-DD-topic-slug/
│
├── 15-Reference/                      # EXTERNAL knowledge base
│   ├── README.md
│   └── [vendor-or-topic]/
│       └── [doc-name].md
│
└── 16-Legal/                          # COMPLIANCE and contracts
    ├── README.md
    ├── Terms-of-Service.md
    ├── Privacy-Policy.md
    ├── Compliance/                    # GDPR, SOC2, CCPA readiness
    │   └── README.md
    └── Contracts/
        └── YYYY-MM-DD-slug/
```

---

## Deep Dive: Agent Document Workflow (_inbox/ → _review/ → final location)

### The Problem

When multiple agents generate documentation (research reports, PRDs, architecture docs, meeting notes), things break fast without a controlled flow. Agents might overwrite each other's work, place docs in the wrong folder, create duplicates, or publish unreviewed content that contradicts existing docs.

### The Solution: Inbox → Review → Route

No agent writes directly to a final location in `docs/`. Every agent-generated document goes through a three-step pipeline:

```
AGENT creates doc → _inbox/ → DOC REVIEWER reviews → final location (or _review/Rejected/)
```

### Step 1: Agent Submits to _inbox/

When any agent produces a document, it creates a dated folder in `_inbox/`:

```
_inbox/2026-03-09-cpo-goal-creation-prd/
├── submission.yaml       # Machine-readable metadata
└── prd.md                # The actual document
```

**submission.yaml** format:

```yaml
---
submitted_by: cpo                          # Agent slug
submitted_at: "2026-03-09T14:30:00Z"
document_type: prd                         # prd | research | adr | meeting | feature-spec | ...
target_path: "04-Product/PRDs/2026-03-09-goal-creation-wizard/"   # Suggested destination
action: create                             # create | update | replace
priority: normal                           # urgent | normal | low
related_docs:                              # Existing docs this relates to
  - "docs/04-Product/Features/ai-agents/01-goal-architect-agent.md"
  - "docs/06-Architecture/ADRs/2026-03-01-ADR-001-agent-orchestration/"
summary: "PRD for the AI-guided goal creation wizard, Phase 0 deliverable"
review_notes: ""                           # Optional context for the reviewer
---
```

The `_manifest.yaml` in `_inbox/` is auto-maintained — it lists all pending submissions for the Doc Reviewer to scan without reading every subfolder:

```yaml
# _inbox/_manifest.yaml — auto-updated by submitting agents
pending:
  - folder: "2026-03-09-cpo-goal-creation-prd"
    submitted_by: cpo
    submitted_at: "2026-03-09T14:30:00Z"
    document_type: prd
    priority: normal
  - folder: "2026-03-09-lead-researcher-market-signals"
    submitted_by: lead-researcher
    submitted_at: "2026-03-09T15:00:00Z"
    document_type: research
    priority: normal
```

### Step 2: Doc Reviewer Processes

The **Doc Reviewer** is a dedicated agent (lives at `12-Team/Agents/doc-reviewer/`) whose sole job is:

1. **Check `_inbox/_manifest.yaml`** on every heartbeat
2. **For each pending submission:**
   - Read the document(s) and submission.yaml
   - Validate frontmatter format (title, status, version, dates, owner, tags)
   - Check the suggested `target_path` is correct per the vault navigation guide
   - Check for conflicts with existing docs (duplicates, contradictions, outdated references)
   - Verify naming conventions are followed
3. **Decision:**
   - **ACCEPT** → Move to `target_path`. If `action: update`, merge changes into existing doc. Update any index/README files affected. Remove from `_inbox/`.
   - **ACCEPT WITH EDITS** → Make minor corrections (frontmatter, naming, formatting), then route to target. Note edits in commit message.
   - **REJECT** → Move to `_review/Rejected/` with `review-feedback.md`. Notify the submitting agent (via issue comment or @-mention). Remove from `_inbox/`.

### Step 3: Rejection Loop

```
_review/Rejected/2026-03-09-cpo-goal-creation-prd/
├── prd.md                    # Original submission
├── submission.yaml           # Original metadata
└── review-feedback.md        # What needs to change
```

**review-feedback.md** format:

```markdown
---
reviewer: doc-reviewer
reviewed_at: 2026-03-09T16:00:00Z
decision: rejected
notify: cpo
---

## Rejection Reason

[Specific, actionable feedback]

## Required Changes

- [ ] Fix 1: ...
- [ ] Fix 2: ...

## Resubmission Instructions

Fix the issues above and resubmit to `_inbox/` with a new dated folder.
Reference this rejection in `submission.yaml` → `review_notes`.
```

The submitting agent picks up the feedback, revises, and resubmits to `_inbox/`. The cycle repeats until accepted.

### What the Doc Reviewer Does NOT Do

- **Does not write content.** The Doc Reviewer routes and validates — it doesn't author docs.
- **Does not make strategic decisions.** If a PRD contradicts the Constitution, the Doc Reviewer flags it to the CEO — it doesn't resolve the conflict.
- **Does not review code specs.** `docs/specs/` and `docs/specs/changes/` follow the SDD workflow, not the doc review workflow. The Doc Reviewer only handles venture documentation (numbered folders), not SDD artifacts.

---

## Deep Dive: SDD/TDD Integration (07-Engineering/SDD-TDD-Guide.md)

The venture uses **Spec-Driven Development (SDD)** and **Test-Driven Development (TDD)** as a unified flow: **Spec → Test → Implement**. All SDD artifacts live under `docs/specs/` — feature specs in `specs/features/`, active proposals in `specs/changes/`, and completed changes in `specs/archive/`. Executable tests live in `tests/` at the monorepo root. The venture vault documents the *philosophy, process, and cross-references* in `07-Engineering/SDD-TDD-Guide.md`.

### Where Things Live

| Artifact | Location | Managed By |
|----------|----------|------------|
| Feature behavior specs (Given/When/Then) | `docs/specs/features/[feature]/spec.md` | SDD workflow |
| Code-level decisions | `docs/specs/features/[feature]/decisions.md` | SDD workflow |
| Active change proposals | `docs/specs/changes/[change-name]/` | SDD workflow |
| Completed changes | `docs/specs/archive/` | SDD workflow |
| Tests | `tests/` | TDD workflow |
| SDD/TDD process guide | `docs/07-Engineering/SDD-TDD-Guide.md` | Doc Reviewer |
| Venture-level ADRs (tech stack, infra, vendor choices) | `docs/06-Architecture/ADRs/` | Doc Reviewer |
| PRDs (what to build and why) | `docs/04-Product/PRDs/` | Doc Reviewer |
| Planning hierarchy (initiatives, projects, issues) | `docs/07-Engineering/Planning/` | Engineering agents |

### The SDD ↔ Venture Vault Relationship

```
docs/04-Product/PRDs/                  docs/specs/features/
┌─────────────────────┐                ┌─────────────────────┐
│ PRD: Goal Creation   │───────────────▶│ spec.md: Goal       │
│ Wizard (WHAT + WHY)  │  "informs"     │ Creation (HOW it    │
│                      │                │ behaves in code)    │
└─────────────────────┘                └──────────┬──────────┘
                                                  │
docs/06-Architecture/ADRs/         docs/specs/changes/  │  "implements"
┌─────────────────────┐                ┌──────────▼──────────┐
│ ADR-001: Agent       │───────────────▶│ proposal.md         │
│ Orchestration (WHY   │  "constrains"  │ spec-delta.md       │
│ this tech choice)    │                │ test-map.md         │
└─────────────────────┘                └─────────────────────┘
```

A PRD in `docs/04-Product/` says *what* to build and *why*. A spec in `docs/specs/` says *exactly how* it behaves. An ADR in `docs/06-Architecture/` says *why* a technology was chosen. A decision in `docs/specs/features/` says *how* that technology is used in a specific feature. The SDD-TDD-Guide.md in `docs/07-Engineering/` explains this relationship and the full workflow (Standard, Fluid, Explore modes) so any agent can follow it.

### SDD Workflow Summary (for docs/07-Engineering/SDD-TDD-Guide.md)

```
1. SPEC PHASE     → Write/update specs in docs/specs/features/
2. PROPOSAL PHASE → Create change in docs/specs/changes/[name]/ (proposal + spec-delta + test-map)
3. TEST PHASE     → Write failing tests from spec scenarios [test] commits
4. IMPL PHASE     → Implement code to pass tests [impl] commits
5. VERIFY PHASE   → All tests pass, spec scenarios covered, no undocumented behavior
6. ARCHIVE PHASE  → Move docs/specs/changes/ → docs/specs/archive/ (confirm with user first)
```

### Commit Order Enforcement

```
[spec] → [test] → [impl]
```

This order is enforced by CI. Agents must not skip steps. The SDD-TDD-Guide.md should reference the root `AGENTS.md` for the full list of commit prefixes and slash commands.

---

## Deep Dive: Phase Planning (07-Engineering/Phases/)

### The Problem

The planning hierarchy (initiatives → projects → issues) tracks *atomic work items*, but doesn't answer the big question: **what does each phase actually contain?** Before breaking work into issues, you need a complete specification of the phase — its scope boundaries, database schema, API contracts, UX flows, testing strategy, and acceptance criteria. Without this, agents generate issues from vague requirements and the implementation drifts.

### The Solution: 12-File Phase Specifications

Each phase gets a folder in `07-Engineering/Phases/` with 12 structured files that fully specify what ships. This is **Spec-Driven Development at the phase level** — the phase spec IS the blueprint that drives everything downstream.

```
07-Engineering/Phases/P0-Foundation/
├── 01-scope.md               # What's IN and OUT — hard boundaries
├── 02-feature-summary.md     # Feature inventory with complexity, owners, deps
├── 03-data-flow.md           # How data moves between systems (ASCII diagrams)
├── 04-schema.md              # Database tables, indexes, RLS, migration SQL
├── 05-architecture.md        # Services, patterns, packages introduced
├── 06-user-experience.md     # UX flows, happy paths, edge cases, accessibility
├── 07-frontend.md            # Pages, components, layouts with file paths
├── 08-api-contracts.md       # Endpoints, TypeScript types, auth, rate limits
├── 09-agent-integration.md   # AI agents, MCP tools, prompts, fallbacks
├── 10-testing-strategy.md    # Unit/integration/e2e plans, coverage targets
├── 11-dependencies.md        # What this needs + what it unblocks
└── 12-acceptance-criteria.md # Measurable exit criteria with thresholds
```

### How Phases Connect to Planning

```
04-Product/Phase-Planning.md        07-Engineering/Phases/
┌──────────────────────┐            ┌──────────────────────┐
│ Phase Overview (WHAT)  │───────────▶│ P0-Foundation/       │
│ Timelines, deliverables│ "details"  │ (12 spec files)      │
└──────────────────────┘            └──────────┬───────────┘
                                               │ "generates"
                                    07-Engineering/Planning/
                                    ┌──────────▼───────────┐
                                    │ Initiatives → Projects │
                                    │ → PLAN-XX-NNN issues   │
                                    └──────────────────────┘
```

The Phase-Planning.md overview says *what phases exist*. The phase spec folder says *exactly what each phase contains*. The planning hierarchy says *who does what work and when*.

### Phase Lifecycle

```
DRAFT    → Folder created, files being filled in
REVIEW   → All 12 files complete, CTO/CPO reviewing
APPROVED → Ready for development, issues generated in Planning/
ACTIVE   → Development in progress
SHIPPED  → All acceptance criteria met
```

### Completeness Gate

No phase moves to APPROVED until all 12 files pass the completeness checklist:

- All files filled in (no placeholder text)
- Schema includes actual SQL/migration definitions
- API contracts include TypeScript request/response types
- Frontend specifies component names and file paths
- Acceptance criteria are quantified (not vague)
- Dependencies reference specific systems from previous phases

### Phase Planning Rules

1. **Every phase gets all 12 files.** Even if a phase has no new schema (Phase 7: Polish), the `04-schema.md` should say "No schema changes in this phase" — not be deleted.
2. **Phases are specified before issues are created.** The phase spec drives issue generation, not the other way around.
3. **Phase-Planning.md is the overview; Phases/ has the detail.** Don't duplicate the full spec in the product-level document.
4. **Use `/create-phase` skill.** It copies all 12 templates and sets up the folder correctly.
5. **Acceptance criteria are the shipping gate.** A phase is not shipped until every criterion in `12-acceptance-criteria.md` is verified.

---

## Deep Dive: Planning Hierarchy (07-Engineering/Planning/)

### The Problem

A venture has strategic initiatives, each containing multiple projects, each containing dozens of atomic issues. Without structure, planning docs either become monolithic (one giant roadmap) or chaotically flat (hundreds of loose tickets with no hierarchy). Agents need to understand at a glance: what initiative does this project serve, what issues block what, who owns each piece, and what phase we're in.

### The Solution: Initiatives → Projects → Issues

The planning hierarchy is a three-tier system that maps directly to how work flows from strategy to execution:

```
INITIATIVES (Strategic priorities — P0 through P3)
  └── PROJECTS (Scoped domains — "agent-framework", "data-architecture")
        └── ISSUES (Atomic tasks — PLAN-XX-NNN with dependency chains)
```

### Tier 1: Initiatives (initiatives.md)

Initiatives are the highest-level groupings — strategic priority tiers derived from the product roadmap. They answer: *what are we building and in what order?*

```yaml
---
title: Initiatives
type: plan-index
created: 2026-02-15
updated: 2026-03-09
---
```

```markdown
## P0 — Foundation

**ID:** initiative-foundation
**Linear ID:** null
**Description:** Core infrastructure that everything else depends on. Database schema,
  RLS policies, auth, tRPC framework, CI/CD pipeline, Mastra workflows.
**Projects:** data-architecture, platform-infrastructure
**Team:** Infrastructure
**Status:** Not Started

## P1 — Core

**ID:** initiative-core
**Linear ID:** null
**Description:** Primary product value. Intelligence engine, war stack hierarchy,
  agent framework, and product shell UI.
**Projects:** intelligence-engine, war-stack, agent-framework, product-shell
**Teams:** Platform, Infrastructure
**Status:** Not Started
**Depends On:** Foundation
```

Each initiative has a clear ID, the projects it contains, which team(s) own it, and dependency relationships between tiers.

### Tier 2: Projects ([project-slug]/_project.md)

Each project gets its own folder inside `Planning/`. The `_project.md` file is the project summary — it contains sub-domains, issue breakdown by phase, and human/agent assignment split.

```yaml
---
title: "Agent Framework"
project: agent-framework
initiative: initiative-core
priority: P1
team: Platform
doc_section: "docs/06-Architecture/Integrations/"
total_issues: 16
by_assignment:
  agent: 13
  human: 3
estimated_points: 79
---
```

```markdown
## Sub-Domains

| Sub-Domain          | Issues | Points | Description                        |
| ------------------- | ------ | ------ | ---------------------------------- |
| Mastra Core Setup   | 4      | 19     | Agent runtime, tool registry       |
| Agent Definitions   | 5      | 22     | Per-agent configs, persona loading |
| Workflow Engine      | 4      | 23     | Multi-step pipelines, scheduling   |
| Observability       | 3      | 15     | Logging, cost tracking, dashboards |

## Phase Breakdown

### Phase 0 — Foundation (5 issues, 24 pts)
- PLAN-AF-001: Set up Mastra runtime [3 pts, agent]
- PLAN-AF-002: Implement tool registry [5 pts, agent]
- PLAN-AF-003: Create base agent config schema [5 pts, agent]
- PLAN-AF-004: Add agent health checks [3 pts, agent]
- PLAN-AF-005: Observability: structured logging [8 pts, human]

### Phase 1 — Core (6 issues, 30 pts)
...

## Human-Assigned Issues
| Plan ID     | Title                    | Estimate | Phase   | Reason          |
| ----------- | ------------------------ | -------- | ------- | --------------- |
| PLAN-AF-005 | Structured logging       | 8 pts    | Phase 0 | Infra expertise |
| PLAN-AF-011 | Cost tracking dashboard  | 8 pts    | Phase 2 | Billing review  |
| PLAN-AF-016 | Production agent deploy  | 5 pts    | Phase 3 | Ops sign-off    |
```

### Tier 3: Atomic Issues (PLAN-XX-NNN.md)

Every issue is a single `.md` file with rich YAML frontmatter. The naming convention is `PLAN-XX-NNN` where `XX` is the project prefix and `NNN` is the sequential number.

```yaml
---
plan_id: PLAN-AF-001
title: "Set up Mastra runtime and base agent configuration"
project: agent-framework
initiative: initiative-core
type: implementation          # implementation | research | design | infrastructure | testing
component: mastra-core
priority: P1
estimate: 3
phase: phase-0-foundation
assignment: agent             # agent | human
hitl_level: review            # none | review | pair | human-only
status: planned               # planned | in-progress | blocked | review | done
assigned_to: founding-engineer
linear_id: null
blocks:
  - PLAN-AF-002
  - PLAN-AF-003
blocked_by: []
created: 2026-03-07
updated: 2026-03-09
---
```

```markdown
## Context

Brief description of what this issue accomplishes and why it matters
for the overall project.

## Implementation Approach

Step-by-step approach the assignee should follow:
1. Step one
2. Step two
3. Step three

## Acceptance Criteria

- [ ] Criterion 1 — verifiable outcome
- [ ] Criterion 2 — verifiable outcome
- [ ] Criterion 3 — verifiable outcome

## Impact

What this unblocks and how it connects to the broader project.

## Source Documentation

- docs/06-Architecture/Tech-Stack.md
- docs/06-Architecture/ADRs/2026-03-01-ADR-007-mastra-framework/
```

### Supporting Files

**_registry.md** — Maps internal plan IDs to external systems (e.g., Linear, Jira):

```markdown
| Plan ID     | Linear ID | Title                                       | Project           |
| ----------- | --------- | ------------------------------------------- | ----------------- |
| PLAN-AF-001 | MEN-31    | Set up Mastra runtime and base agent config | agent-framework   |
| PLAN-DA-001 | MEN-25    | Define Supabase schema for core tables      | data-architecture |
```

Agents use this to cross-reference between the vault's planning system and whatever external project tracker the team uses.

**_changes.md** — Tracks feature/change progress across phases:

```markdown
## Active Changes

### agent-framework
- **Phase 0**: 5 issues, 24 pts — ██████░░░░ 60%
- **Phase 1**: 6 issues, 30 pts — ░░░░░░░░░░ 0%
- **Phase 2**: 5 issues, 25 pts — ░░░░░░░░░░ 0%

### data-architecture
- **Phase 0**: 4 issues, 18 pts — ██████████ 100%
- **Phase 1**: 3 issues, 15 pts — ████░░░░░░ 40%
```

**_checkpoint.md** — Tracks which projects have been planned, which are in progress, and which remain:

```markdown
## Completed
- [x] data-architecture (4 issues, 18 pts) — 2026-03-07
- [x] agent-framework (16 issues, 79 pts) — 2026-03-08

## In Progress
- [ ] intelligence-engine — drafting sub-domains

## Remaining
- [ ] war-stack
- [ ] product-shell
- [ ] onboarding-flows
```

**issues.md** — Master index of all issues across all projects, sortable and scannable:

```markdown
## Summary

| Project           | Total | Agent | Human | Points |
| ----------------- | ----- | ----- | ----- | ------ |
| agent-framework   | 16    | 13    | 3     | 79     |
| data-architecture | 8     | 7     | 1     | 42     |
| **Total**         | **24**| **20**| **4** | **121**|

## agent-framework

| Plan ID     | Title                    | Est | Assignment | Phase   | Type           |
| ----------- | ------------------------ | --- | ---------- | ------- | -------------- |
| PLAN-AF-001 | Set up Mastra runtime    | 3   | agent      | Phase 0 | implementation |
| PLAN-AF-002 | Implement tool registry  | 5   | agent      | Phase 0 | implementation |
| ...         |                          |     |            |         |                |
```

### How It All Connects

```
docs/04-Product/Roadmap.md              docs/07-Engineering/Planning/
┌─────────────────────────┐             ┌──────────────────────────────┐
│ Roadmap (WHAT + WHEN)    │────────────▶│ initiatives.md (P0 → P3)    │
│ Phase 0: Foundation      │  "drives"   │   └── Projects (scoped work)│
│ Phase 1: Core            │             │       └── PLAN-XX-NNN.md    │
└─────────────────────────┘             │           (atomic tasks)     │
                                         └──────────────┬───────────────┘
                                                        │ "implements"
docs/specs/features/                     docs/specs/changes/  │
┌─────────────────────────┐             ┌───────────────▼───────────────┐
│ spec.md (HOW it behaves) │◀────────────│ proposal.md + spec-delta.md  │
└─────────────────────────┘  "specifies" └──────────────────────────────┘
```

The product Roadmap says *what* phases exist and *when* they ship. The Planning hierarchy says *what work* each phase contains and *who* does it. Specs say *how* the code should behave. Changes are the SDD vehicle for getting from plan to implementation.

### Planning Rules

1. **Every issue must belong to a project.** No orphan PLAN-XX-NNN files. Every issue references a `project` and `initiative` in its frontmatter.
2. **Every project must belong to an initiative.** The `initiatives.md` file is the single source of truth for which projects exist and what tier they're in.
3. **Plan IDs are immutable.** Once `PLAN-AF-001` is assigned, it never changes, even if the issue is rescoped. Create a new issue instead.
4. **Blocks/blocked_by are bidirectional.** If PLAN-AF-001 blocks PLAN-AF-002, then PLAN-AF-002 must list PLAN-AF-001 in `blocked_by`. Agents validate this on every plan update.
5. **The registry is the bridge.** When an issue is created in an external system (Linear, Jira), add it to `_registry.md` immediately. This is the only place that maps internal IDs to external IDs.
6. **_checkpoint.md tracks generation, not execution.** It tracks which projects have had their issues *written* (planned), not which are *done*. Issue status is tracked per-issue in frontmatter.
7. **Phase boundaries are in _project.md.** Which issues belong to which phase is defined in the project file, not in a separate phase document. Phases are a grouping property of issues within a project.

---

## Deep Dive: Agent Folder Structure (12-Team/Agents/[agent-slug]/)

Each agent is a self-contained "digital employee" with six identity files and two knowledge folders. This structure is consistent across every agent — from CEO to a junior researcher.

### The Six Identity Files

| File | Purpose | When It's Read | Who Updates It |
|------|---------|----------------|----------------|
| `AGENTS.md` | Master instruction file. Entry point that references all other files. Contains safety rules, memory system instructions, and file references. | Every wake cycle (first file read) | Hiring manager (at creation), agent itself (rarely) |
| `SOUL.md` | Persona definition. Strategic posture, values, voice, tone. Defines HOW the agent thinks and communicates. | Every wake cycle (shapes all output) | Hiring manager (at creation), CEO (if persona evolves) |
| `HEARTBEAT.md` | Execution checklist. Step-by-step protocol the agent runs on every heartbeat/wake. Covers identity check, planning, assignments, delegation, fact extraction, exit. | Every wake cycle (executed sequentially) | Hiring manager (at creation), agent itself (if workflow evolves) |
| `TOOLS.md` | Tool registry. What tools/APIs/skills the agent has access to, with usage notes. | On demand (when agent needs a tool) | Agent itself (as tools are acquired) |
| `Capabilities.md` | Scope and responsibility boundary. What this agent owns, what it does NOT own, who it escalates to, paired work arrangements, non-negotiable standards. | On demand (when agent scopes work) | Hiring manager (at creation), reporting manager (if scope changes) |
| `Prompt.md` | The full system prompt injected at runtime. The actual text that gets sent to the model. Contains role definition, stack knowledge, input modes, output formats, and operational rules. | At runtime (injected by orchestration layer) | Hiring manager (at creation), CTO (for architectural changes) |

### The Two Knowledge Folders

```
life/                                  # PARA structure — persistent identity knowledge
  └── areas/
      └── agents/                      # Sub-agents managed by this agent
          └── [sub-agent-slug]/
              ├── items.yaml           # Structured facts (YAML for machine parsing)
              └── summary.md           # Human-readable sub-agent summary

memory/                                # Operational memory — what happened, when
  └── YYYY-MM-DD.md                    # Daily notes:
                                       #   ## Today's Plan
                                       #   ## Timeline (timestamped entries)
                                       #   ## Key Facts (durable facts extracted)
                                       #   ## Status at EOD
```

### Example: Full CEO Agent Folder

```
12-Team/Agents/ceo/
├── AGENTS.md
├── SOUL.md
├── HEARTBEAT.md
├── TOOLS.md
├── Capabilities.md
├── Prompt.md
├── life/
│   └── areas/
│       └── agents/
│           ├── cpo/
│           │   ├── items.yaml
│           │   └── summary.md
│           ├── cto/
│           │   ├── items.yaml
│           │   └── summary.md
│           └── lead-researcher/
│               ├── items.yaml
│               └── summary.md
└── memory/
    ├── 2026-03-07.md
    ├── 2026-03-08.md
    └── 2026-03-09.md
```

### The Doc Reviewer Agent

The Doc Reviewer is a special agent with a narrow, critical scope:

```
12-Team/Agents/doc-reviewer/
├── AGENTS.md              # Instructions: check _inbox, validate, route, reject
├── SOUL.md                # Meticulous, consistent, non-creative — a gatekeeper
├── HEARTBEAT.md           # 1. Check _inbox/_manifest.yaml
│                          # 2. For each pending: validate → route or reject
│                          # 3. Update READMEs/indexes in affected folders
│                          # 4. Exit
├── TOOLS.md               # File system access, git operations
├── Capabilities.md        # Owns: doc routing, frontmatter validation, naming enforcement
│                          # Does NOT own: content quality, strategic decisions
├── Prompt.md              # Full system prompt
├── life/
└── memory/
```

---

## Deep Dive: Agent Skills Library (12-Team/Agents/Skills/)

### The Problem

When hiring a new agent, you often need it to have capabilities that already exist in other agents — research methodologies, code review patterns, documentation standards, data extraction techniques. Without a shared skill library, each new agent is built from scratch, duplicating effort and creating inconsistencies. You also can't easily audit *what* your agent workforce can do as a collective.

### The Solution: Composable Skill Definitions

The Skills folder is a library of reusable, composable skill definitions. Each skill describes a specific capability that can be assigned to one or more agents during hiring. Skills are the building blocks — agents are assembled by combining skills with a persona (SOUL) and operational context (HEARTBEAT).

### Skill Folder Structure

```
12-Team/Agents/Skills/
├── README.md                          # How to define, compose, and assign skills
├── _templates/
│   └── skill.md                       # Blank skill template
├── deep-research/                     # Example: research methodology skill
│   ├── skill.md
│   └── tests/
│       └── eval.md
├── code-review/                       # Example: code review skill
│   ├── skill.md
│   └── tests/
│       └── eval.md
├── sdd-workflow/                      # Example: SDD spec-writing skill
│   ├── skill.md
│   └── tests/
│       └── eval.md
└── prd-authoring/                     # Example: PRD writing skill
    ├── skill.md
    └── tests/
        └── eval.md
```

### skill.md Format

```yaml
---
skill_id: deep-research
name: "Deep Research"
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: ceo
tags: [research, analysis, investigation]
used_by: [lead-researcher, cpo, market-analyst]   # Agents using this skill
tools_required: [web-search, file-read, file-write]
complexity: advanced       # basic | intermediate | advanced
---
```

```markdown
## Description

One-paragraph summary of what this skill enables an agent to do.

## Capabilities Granted

- Capability 1: What the agent can do with this skill
- Capability 2: ...
- Capability 3: ...

## Methodology

Step-by-step process the agent follows when exercising this skill:
1. Step one
2. Step two
3. Step three

## Prompt Fragments

Reusable prompt sections that get injected into an agent's Prompt.md when this
skill is assigned:

### Research Execution
> [Prompt text that defines how the agent conducts research]

### Output Format
> [Prompt text that defines how research outputs are structured]

## Dependencies

- Requires: [other-skill-slug] (if this skill builds on another)
- Conflicts with: [skill-slug] (if skills are mutually exclusive)

## Examples

### Good Output
[Example of what good execution of this skill looks like]

### Common Mistakes
[What to avoid when exercising this skill]
```

### tests/eval.md Format

Each skill has evaluation criteria — scenarios that test whether an agent actually has the skill:

```markdown
## Evaluation Scenarios

### Scenario 1: [Name]
**Given:** [Setup context]
**When:** [Agent is asked to do X]
**Then:** [Expected outcome, verifiable criteria]

### Scenario 2: [Name]
...
```

### How Skills Feed Into Agent Hiring

When hiring a new agent, the hiring strategy references skills from this library:

```markdown
## New Agent: Market Analyst

**Skills Required:**
- deep-research (from Skills/deep-research/)
- prd-authoring (from Skills/prd-authoring/)

**Custom Capabilities:**
- Market sizing (TAM/SAM/SOM calculations)
- Competitive landscape mapping
```

The agent's `Capabilities.md` references which skills it has, and its `Prompt.md` incorporates the prompt fragments from those skills. This means updating a skill definition can cascade improvements to every agent that uses it.

### Skills vs. Capabilities vs. Tools

| Concept | What It Is | Where It Lives |
|---------|-----------|----------------|
| **Skill** | A reusable methodology/competency (e.g., "deep research") | `12-Team/Agents/Skills/` |
| **Capability** | An agent's specific scope and responsibility boundary | `12-Team/Agents/[agent-slug]/Capabilities.md` |
| **Tool** | A concrete API/integration the agent can call | `12-Team/Agents/[agent-slug]/TOOLS.md` |

A skill *uses* tools and *informs* capabilities. An agent's capabilities are the intersection of its assigned skills and its role-specific scope.

---

## Deep Dive: Meetings (13-Operations/Meetings/)

```
13-Operations/Meetings/2026-03-09-weekly-standup/
├── notes.md               # Agenda, attendees, key discussion points, decisions
├── transcript.md           # Raw transcript (if recorded)
└── action-items.md         # What was decided, who owns it, deadline
```

Meeting types (use as slug): `weekly-standup`, `sprint-planning`, `investor-update`, `1on1-[person]`, `customer-call-[company]`, `ad-hoc-[topic]`

Note: Customer/expert **interviews** go in `14-Research/Customer/` or `14-Research/Expert/`, not here.

---

## Deep Dive: Interviews (14-Research/Customer/ and Expert/)

```
14-Research/Customer/2026-03-15-series-b-pm-interview/
├── transcript.md           # Full interview transcript
├── notes.md                # Key observations, notable quotes
└── insights.md             # Synthesized takeaways, patterns
```

Different template from general research because interviews are conversation-driven, not investigation-driven.

---

## Deep Dive: Target Audience (01-Concept/Target-Audience/)

```
01-Concept/Target-Audience/
├── README.md
├── ICPs/                   # Ideal Customer Profiles — long-term target (date-stamped)
│   └── YYYY-MM-DD-icp-slug.md
├── ECPs/                   # Early Customer Profiles — v1 target (date-stamped)
│   └── YYYY-MM-DD-ecp-slug.md
└── Personas/               # Behavioral personas (evolve in-place via frontmatter)
    └── persona-slug.md
```

---

## Deep Dive: Validation Workspace (01-Concept/Validation/)

### The Problem

Validation artifacts — landing page test results, waitlist signup data, pre-sale receipts, demand testing outcomes — scatter across the vault. Customer validation interviews end up in `14-Research/Customer/`, pre-sale pipeline data in `10-Sales/`, and feature validation notes in `04-Product/PRDs/`. There's no single place to track the hypothesis → experiment → evidence → decision loop that determines whether the venture's core assumptions hold.

### The Solution: Consolidated Validation in 01-Concept/

```
01-Concept/Validation/
├── README.md                          # Validation hypothesis tracker, experiment types, rules
├── Experiments/                       # One folder per validation experiment
│   └── YYYY-MM-DD-hypothesis-slug/
│       ├── hypothesis.md              # What we believe, how we'll test it, success criteria
│       ├── results.md                 # Raw data, metrics, observations
│       └── decision.md               # Go/No-go/Pivot with rationale
└── Evidence/                          # Supporting artifacts
    └── YYYY-MM-DD-slug.md            # Waitlist data, pre-sale receipts, landing page screenshots
```

### Why 01-Concept/ and Not 14-Research/

Validation experiments test **concept-level assumptions** — "does this problem exist?", "will people pay?", "is there demand?" These are foundational questions that determine whether the venture proceeds, pivots, or stops. They belong next to `Problem.md`, `JTBD.md`, and `Target-Audience/` because they validate the same concepts those documents define.

Research in `14-Research/` is investigative and open-ended. Validation is hypothesis-driven and binary: go or no-go.

### The Experiment Lifecycle

```
HYPOTHESIS → DESIGN → RUN → ANALYZE → DECIDE
    ↓           ↓       ↓       ↓         ↓
hypothesis.md  (setup)  (data)  results.md  decision.md
```

Each experiment folder contains exactly three files that map to this lifecycle. The hypothesis defines success criteria upfront. Results document what actually happened. The decision is a clear go/no-go/pivot with rationale — no ambiguity.

### Experiment Types

| Type | What It Validates | Success Signal |
|------|-------------------|----------------|
| Landing page test | Messaging resonance | Conversion rate > threshold |
| Waitlist | Demand signal | Signup count + velocity |
| Pre-sale | Willingness to pay | Revenue before building |
| Demand testing | Market pull | Search volume, ad CTR |
| Prototype test | Usability | Task completion rate |
| Concierge MVP | Solution fit | Retention + willingness to pay |

### Cross-References

Validation doesn't replace existing vault sections — it consolidates the decision loop while linking to artifacts elsewhere:

- **Interviews** that inform hypotheses → `14-Research/Customer/`
- **Market data** backing demand assumptions → `14-Research/Market/`
- **Pre-sale pipeline** tracking → `10-Sales/Pipeline/`
- **PRDs** greenlit by validation → `04-Product/PRDs/` (should reference `decision.md`)
- **JTBD** driving the hypothesis → `01-Concept/JTBD.md`

### Validation Rules

1. **Every experiment starts with a hypothesis.** No running tests without a written `hypothesis.md` that defines success criteria upfront.
2. **Every experiment ends with a decision.** Even "inconclusive" is a decision — document why and what would make it conclusive.
3. **Evidence is immutable.** Once collected, evidence files are never edited. New evidence gets a new dated file.
4. **Decisions link forward.** If a validation greenlit a PRD, the PRD's frontmatter should reference the `decision.md`. If it killed an idea, the related concept docs should note why.
5. **Templates are in `_templates/concept/`.** Use `hypothesis.md`, `experiment-results.md`, and `experiment-decision.md`.

---

## Deep Dive: Pricing & JTBD

**JTBD.md** → `01-Concept/` (foundational: why people "hire" this product)

**Pricing/** → `02-Strategy/Pricing/` (living folder with dated iterations):

```
02-Strategy/Pricing/
├── README.md                              # Current pricing strategy
└── 2026-03-01-initial-pricing-model/
    └── pricing.md
```

---

## Deep Dive: Product Changelog & Husky Pre-Commit (04-Product/CHANGELOG.md)

### Why a Changelog in docs/

Git history tells you *what* changed in code. The product changelog tells you *what changed in the product* — in human/agent-readable terms. It's the bridge between code commits and product understanding. Every behavior-changing commit should result in a changelog entry.

### CHANGELOG.md Format

Lives at `docs/04-Product/CHANGELOG.md`, follows [Keep a Changelog](https://keepachangelog.com/) conventions:

```markdown
# Product Changelog

All notable product changes are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/)

## [Unreleased]

### Added
- AI-guided goal creation wizard with SMART validation (Phase 0, PRD: 2026-03-09-goal-creation-wizard)

### Changed
- Mentor browsing now works without creating a goal first (ADR-014)

### Fixed
- Profile page meta tags not rendering for public links

### Removed
- Legacy onboarding flow (replaced by AI-guided goal creation)

## [Phase 0] — 2026-04-01

### Added
- WorkOS authentication with SSO support (ADR-004)
- ...
```

### Husky Pre-Commit Enforcement

The monorepo uses Husky + lint-staged to enforce changelog discipline. The pre-commit hook checks:

```
# .husky/pre-commit (relevant section)

# If any file in docs/specs/features/ or apps/ changed with a [spec] or [impl] prefix,
# verify that docs/04-Product/CHANGELOG.md is also staged.
# If not, block the commit with a reminder.
```

**Rules for the pre-commit hook:**

| Commit Prefix | CHANGELOG Required? | Why |
|---------------|-------------------|-----|
| `[spec]` | YES — add to `[Unreleased]` | Spec change = product behavior change |
| `[impl]` | YES — if not already added by the `[spec]` commit | Implementation makes the spec real |
| `[test]` | NO | Tests don't change the product |
| `[fix]` | YES — under `### Fixed` | Bug fixes are product changes |
| `[refactor]` | NO | No behavior change by definition |
| `[explore]` | NO | Exploration, not a product change |

**What the entry should include:**
- One-line description of the product change (not the code change)
- Reference to the PRD, ADR, or spec that drove it (e.g., `PRD: 2026-03-09-goal-creation-wizard`)
- Phase tag if applicable

**Who writes it:** The agent making the commit writes the changelog entry as part of the commit. The Doc Reviewer does NOT handle CHANGELOG.md — it's committed directly as part of the SDD workflow since it's tightly coupled to the code change.

---

## Deep Dive: Doc Drift Detection (_drift/)

### The Problem

Code evolves faster than docs. An agent ships a new API endpoint, but the `docs/06-Architecture/APIs.md` still describes the old contract. A spec in `docs/specs/features/` gets updated, but the PRD in `docs/04-Product/PRDs/` still references the old scope. Over time, docs become unreliable and agents make decisions based on stale information.

### The Solution: Drift Detection + Resolution Pipeline

Drift detection has two triggers: **automated** (via Husky pre-commit and CI) and **manual** (any agent notices a discrepancy).

### Automated Drift Detection (Pre-Commit & CI)

The pre-commit hook and CI pipeline maintain a mapping of code paths to doc paths. When code changes, the system checks if the corresponding doc might be stale:

```yaml
# docs/_drift/drift-map.yaml — maintained by CTO/Doc Reviewer
#
# Maps code/spec paths to the docs they should stay in sync with.
# When a file matching a code_glob is committed, CI flags the
# corresponding doc_paths for drift review.

mappings:
  - code_glob: "docs/specs/features/goal-creation/**"
    doc_paths:
      - "docs/04-Product/PRDs/2026-03-09-goal-creation-wizard/"
      - "docs/04-Product/Features/ai-agents/01-goal-architect-agent.md"
    owner: cpo

  - code_glob: "docs/specs/architecture.md"
    doc_paths:
      - "docs/06-Architecture/Tech-Stack.md"
      - "docs/06-Architecture/Data-Flow.md"
    owner: cto

  - code_glob: "apps/web/app/api/**"
    doc_paths:
      - "docs/06-Architecture/APIs.md"
    owner: senior-engineer

  - code_glob: "apps/web/.env*"
    doc_paths:
      - "docs/06-Architecture/Environment/web.env.md"
    owner: cto

  - code_glob: "supabase/migrations/**"
    doc_paths:
      - "docs/06-Architecture/Database-Schema.md"
    owner: backend-developer
```

**When CI detects potential drift**, it creates a drift file:

```
docs/_drift/2026-03-15-api-routes-changed.md
```

```markdown
---
detected_at: 2026-03-15T10:30:00Z
trigger: ci-drift-check
code_changed: "docs/specs/features/goal-creation/spec.md"
docs_potentially_stale:
  - "docs/04-Product/PRDs/2026-03-09-goal-creation-wizard/prd.md"
  - "docs/04-Product/Features/ai-agents/01-goal-architect-agent.md"
assigned_to: cpo
status: open                          # open | in-progress | resolved | false-positive
commit_ref: "abc123f"
---

## Drift Summary

The goal creation spec was updated to include a new "skip goal" flow for mentor browsing.
The following docs may need updating:

- [ ] PRD: goal-creation-wizard — may need scope update for skip-goal flow
- [ ] Feature spec: goal-architect-agent — may need new interaction pattern

## Resolution

<!-- Filled in by the assigned agent when resolved -->
```

### Manual Drift Flagging

Any agent that notices a doc doesn't match reality creates a drift file in `_drift/` following the same format. This is part of every agent's HEARTBEAT: if you read a doc that contradicts what you know from code or specs, flag it.

### Drift Resolution Workflow

```
1. Drift detected (CI or agent) → drift file created in _drift/
2. Assigned agent reads the drift file
3. Agent updates the stale doc(s) and submits via _inbox/
4. Doc Reviewer routes the updated doc to its final location
5. Agent marks drift file status: resolved, adds resolution notes
6. Resolved drift files are moved to _drift/_resolved/ monthly
```

### Doc Change History (_changelog/)

When the Doc Reviewer accepts a doc update (not a new doc — an *update* to an existing doc), it creates an entry in `_changelog/`:

```
docs/_changelog/2026-03-15-apis-md-updated.md
```

```markdown
---
changed_at: 2026-03-15T14:00:00Z
changed_by: doc-reviewer
doc_path: "docs/06-Architecture/APIs.md"
change_type: update                    # update | restructure | correction
trigger: drift-resolution             # drift-resolution | inbox-submission | manual
drift_ref: "2026-03-15-api-routes-changed"  # Links to the drift that caused this
---

## What Changed

- Added `/api/v1/goals/browse` endpoint documentation (skip-goal flow)
- Updated Goal Creation API to reflect optional `skip_goal` parameter
- Removed deprecated `/api/v1/goals/quick-create` reference

## Why

Goal creation spec updated in commit abc123f to support browsing mentors without
creating a goal first (ADR-014). The API docs were stale.

## Previous Version

The previous version of this file is available in git at commit def456g.
```

This creates a structured, searchable history of doc changes that goes beyond git log. An agent can scan `_changelog/` to understand *why* a doc changed, not just *that* it changed.

---

## Deep Dive: Environment Variable Management (06-Architecture/Environment/)

### The Problem

In a Turborepo monorepo with multiple apps (`web`, `mobile`, potentially more), environment variables multiply fast. Without a central registry, agents don't know which vars exist, which are shared, which are per-app, or what values are expected. Secrets leak into docs, `.env.example` files go stale, and new agents onboarding to the project waste cycles figuring out what env vars they need.

### The Solution: Registry + Per-App Docs

```
docs/06-Architecture/Environment/
├── README.md               # Env var conventions, rules, process
├── Registry.md             # Master registry — every env var across all apps
├── web.env.md              # Docs for apps/web/.env
├── mobile.env.md           # Docs for apps/mobile/.env
└── shared.env.md           # Docs for root-level / shared package env vars
```

### Registry.md Format

The master registry lists every env var across the entire monorepo:

```markdown
# Environment Variable Registry

Last verified: 2026-03-09
Verified by: CTO

## Legend

| Symbol | Meaning |
|--------|---------|
| `REQ` | Required — app will not start without it |
| `OPT` | Optional — has a sensible default |
| `SECRET` | Contains sensitive data — never commit, never log |
| `PUBLIC` | Safe to expose to client-side code |

## Registry

| Variable | Apps | Type | Default | Description |
|----------|------|------|---------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | web | PUBLIC, REQ | — | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | web | PUBLIC, REQ | — | Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | web | SECRET, REQ | — | Supabase service role key (server-side only) |
| `WORKOS_API_KEY` | web | SECRET, REQ | — | WorkOS API key for auth |
| `WORKOS_CLIENT_ID` | web | SECRET, REQ | — | WorkOS client ID |
| `OPENAI_API_KEY` | web | SECRET, REQ | — | OpenAI API key (GPT-4o, Whisper, embeddings) |
| `ANTHROPIC_API_KEY` | web | SECRET, REQ | — | Anthropic API key (Claude Sonnet for Mentor Matcher, Outreach Composer) |
| `COMPOSIO_API_KEY` | web | SECRET, OPT | — | Composio key (required for outreach features, P5+) |
| `SENTRY_DSN` | web, mobile | PUBLIC, OPT | — | Sentry error tracking DSN |
| `EXPO_PUBLIC_API_URL` | mobile | PUBLIC, REQ | — | API base URL for mobile app |
| ... | | | | |
```

### Per-App .env.md Format

Each app gets its own doc that mirrors the `.env.example` file but with full documentation:

```markdown
# apps/web — Environment Variables

Source: `apps/web/.env.local` (development), Vercel env vars (production)
Synced with: `apps/web/.env.example`

## Setup Instructions

1. Copy `apps/web/.env.example` to `apps/web/.env.local`
2. Fill in all `REQ` variables
3. For `SECRET` variables, retrieve from 1Password vault "[Venture Name] - Dev"

## Variables

### Supabase
| Variable | Type | Description | Where to Get |
|----------|------|-------------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | PUBLIC, REQ | Project URL | Supabase dashboard → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | PUBLIC, REQ | Anon key | Supabase dashboard → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | SECRET, REQ | Service role key | Supabase dashboard → Settings → API |

### Authentication (WorkOS)
| Variable | Type | Description | Where to Get |
|----------|------|-------------|-------------|
| `WORKOS_API_KEY` | SECRET, REQ | API key | WorkOS dashboard → API Keys |
| `WORKOS_CLIENT_ID` | SECRET, REQ | Client ID | WorkOS dashboard → Configuration |

...
```

### Rules (for README.md)

1. **Never commit actual env values to docs.** The docs describe *what* each var is and *where to get it* — never the actual value.
2. **Keep `Registry.md` and `.env.example` in sync.** When an env var is added or removed in code, both the registry and the `.env.example` must be updated in the same PR. The drift map in `_drift/drift-map.yaml` enforces this.
3. **`SECRET` vars are never logged.** Agent prompts and code must never `console.log` or trace env vars marked `SECRET`.
4. **`PUBLIC` vars are prefixed.** Next.js: `NEXT_PUBLIC_`, Expo: `EXPO_PUBLIC_`. No exceptions — this is how the framework decides what ships to the client.
5. **New env vars require a Registry.md update.** The Husky pre-commit hook checks: if a new `process.env.` or `env.` reference appears in code that doesn't exist in `Registry.md`, the commit is blocked with a reminder.

### Drift Map Entry

```yaml
# In docs/_drift/drift-map.yaml
- code_glob: "apps/web/.env*"
  doc_paths:
    - "docs/06-Architecture/Environment/web.env.md"
    - "docs/06-Architecture/Environment/Registry.md"
  owner: cto

- code_glob: "apps/mobile/.env*"
  doc_paths:
    - "docs/06-Architecture/Environment/mobile.env.md"
    - "docs/06-Architecture/Environment/Registry.md"
  owner: cto
```

---

## Deep Dive: Knowledge Base Generation System (11-Customer-Experience/Knowledge-Base/)

The Knowledge Base is not a static folder of hand-written articles — it's a **generation pipeline** that automatically produces customer-facing help documentation from internal venture docs and keeps it in sync as the product evolves.

### How It Works

```
┌─────────────────────────────────────────────────────────────────┐
│                    KB GENERATION PIPELINE                        │
│                                                                 │
│  TRIGGERS (any of these fire a generation job):                 │
│  ─────────────────────────────────────────────────              │
│  1. Product CHANGELOG.md updated (new feature/fix)              │
│  2. Drift detected on a source doc mapped in _sources.yaml      │
│  3. Support Runbook added/updated (11-CX/Support/Runbooks/)     │
│  4. PRD marked as shipped (04-Product/PRDs/)                    │
│  5. Manual trigger (agent or human adds job to _queue/)          │
│                                                                 │
│  FLOW:                                                          │
│  ─────                                                          │
│  Trigger fires                                                  │
│       ↓                                                         │
│  Job created in _generation/_queue/                             │
│       ↓                                                         │
│  KB Generator agent picks up job                                │
│       ↓                                                         │
│  Reads source docs + _templates/ + config.yaml                  │
│       ↓                                                         │
│  Generates/updates article draft                                │
│       ↓                                                         │
│  Draft placed in _review/ (status: draft)                       │
│       ↓                                                         │
│  Human or CX agent reviews → approve / request-changes          │
│       ↓                                                         │
│  Approved → moved to Published/[category]/                      │
│  (status: published, published_date set)                        │
│       ↓                                                         │
│  Run logged in _generation/_log/                                │
└─────────────────────────────────────────────────────────────────┘
```

### Source Mapping (`_sources.yaml`)

This file is the heart of the system. It maps internal docs to the KB articles they should generate or update:

```yaml
# 11-Customer-Experience/Knowledge-Base/_sources.yaml
---
mappings:

  # Feature docs → How-to articles
  - source: "04-Product/Features/auth-sso.md"
    target: "Published/getting-started/setting-up-sso.md"
    template: how-to
    trigger: on_change          # regenerate when source changes
    category: getting-started

  # Support runbooks → Troubleshooting articles
  - source: "11-Customer-Experience/Support/Runbooks/api-rate-limits.md"
    target: "Published/troubleshooting/api-rate-limit-errors.md"
    template: troubleshooting
    trigger: on_change
    category: troubleshooting

  # CHANGELOG → Release notes (bulk — one article per changelog section)
  - source: "04-Product/CHANGELOG.md"
    target: "Published/release-notes/"
    template: release-note
    trigger: on_changelog_entry  # fires when a new ## section is added
    category: release-notes

  # PRDs → Concept explainers (only when PRD status = shipped)
  - source: "04-Product/PRDs/*.md"
    target: "Published/concepts/"
    template: concept
    trigger: on_status_shipped
    category: concepts
```

### Generation Config (`_generation/config.yaml`)

```yaml
# 11-Customer-Experience/Knowledge-Base/_generation/config.yaml
---
generator:
  agent: kb-generator               # Agent slug in 12-Team/Agents/
  tone: friendly-professional       # Writing tone for articles
  audience: end-user                 # Who reads these (end-user | developer | admin)
  reading_level: grade-8            # Target readability

templates_dir: "../_templates/"      # Relative path to article templates

review:
  required: true                     # All generated articles must be reviewed
  auto_approve_updates: false        # Even updates to existing articles need review
  reviewer: cx-lead                  # Default reviewer (human or agent)

publish:
  format: markdown                   # Output format
  frontmatter: true                  # Include YAML frontmatter in articles
  max_length_words: 1500             # Target max article length
  include_related: true              # Auto-link related articles at bottom

retirement:
  auto_retire_days: null             # null = never auto-retire; set number for auto-retirement
  retire_on_feature_removal: true    # Retire article when source feature is removed
```

### Generation Queue Job (`_generation/_queue/`)

When a trigger fires, a job file is created:

```yaml
# _generation/_queue/2026-03-09-sso-how-to-update.yaml
---
job_id: kb-gen-2026-03-09-001
created: 2026-03-09T14:30:00Z
trigger: on_change
trigger_source: "04-Product/Features/auth-sso.md"
target_article: "Published/getting-started/setting-up-sso.md"
template: how-to
action: update                      # create | update | retire
reason: "Source doc updated with SAML support section"
priority: normal                    # urgent | normal | low
status: pending                     # pending | in_progress | completed | failed
```

### Article Frontmatter Standard

Every KB article (draft, published, or retired) carries YAML frontmatter:

```yaml
---
title: "Setting Up Single Sign-On (SSO)"
slug: setting-up-sso
category: getting-started
template: how-to
status: published                    # draft | published | retired
created: 2026-02-15
last_updated: 2026-03-09
published_date: 2026-02-16
source_docs:                         # Internal docs this was generated from
  - "04-Product/Features/auth-sso.md"
generated: true                      # false if hand-written
generator_version: "1.0"
reviewer: cx-lead
tags: [authentication, sso, saml, okta]
related:                             # Auto-linked related articles
  - "Published/getting-started/creating-your-account.md"
  - "Published/troubleshooting/sso-login-errors.md"
---
```

### Article Templates (`_templates/`)

Each template defines the skeleton for a type of article. The KB Generator agent fills in the sections from source docs:

```markdown
<!-- _templates/how-to.md -->
---
title: "{{title}}"
template: how-to
---

## Overview
<!-- 1-2 sentence summary of what the user will accomplish -->

## Prerequisites
<!-- What the user needs before starting (plan tier, permissions, etc.) -->

## Steps
<!-- Numbered step-by-step instructions -->

## Verification
<!-- How the user confirms it worked -->

## Common Issues
<!-- 2-3 common problems and quick fixes -->

## Related Articles
<!-- Auto-populated from frontmatter.related -->
```

```markdown
<!-- _templates/troubleshooting.md -->
---
title: "{{title}}"
template: troubleshooting
---

## Symptom
<!-- What the user is experiencing -->

## Cause
<!-- Why this happens -->

## Solution
<!-- Step-by-step fix -->

## Prevention
<!-- How to avoid this in the future -->

## Still Need Help?
<!-- Escalation path: support email, chat, SLA tier -->
```

### Generation Log (`_generation/_log/`)

After each run, the generator writes a log entry:

```markdown
<!-- _generation/_log/2026-03-09-batch-run.md -->
---
run_id: kb-gen-run-2026-03-09-001
date: 2026-03-09
agent: kb-generator
jobs_processed: 3
jobs_succeeded: 2
jobs_failed: 1
---

## Completed

| Article | Action | Source | Status |
|---------|--------|--------|--------|
| setting-up-sso.md | update | auth-sso.md | → _review/ |
| api-rate-limits.md | update | Runbooks/api-rate-limits.md | → _review/ |

## Failed

| Article | Action | Source | Error |
|---------|--------|--------|-------|
| webhooks-guide.md | create | Features/webhooks.md | Source doc missing required sections |

## Summary
- 2 articles updated and sent to review
- 1 article failed: webhooks feature doc incomplete, needs Prerequisites and Configuration sections before KB article can be generated
```

### Drift Map Integration

The KB generation system hooks into the existing drift detection. Add entries in `_drift/drift-map.yaml`:

```yaml
# In docs/_drift/drift-map.yaml
- code_glob: "docs/04-Product/Features/*.md"
  doc_paths:
    - "docs/11-Customer-Experience/Knowledge-Base/_sources.yaml"
  owner: cx-lead
  note: "Feature doc changed — check if KB source mapping needs update"

- code_glob: "docs/04-Product/CHANGELOG.md"
  doc_paths:
    - "docs/11-Customer-Experience/Knowledge-Base/Published/release-notes/"
  owner: kb-generator
  note: "New changelog entry — trigger release note generation"
```

### Lifecycle

```
         ┌──────────┐
         │  create   │  (new article generated or hand-written)
         └────┬─────┘
              ↓
         ┌──────────┐
         │  draft    │  (in _review/, awaiting approval)
         └────┬─────┘
              ↓
    ┌─────────┴─────────┐
    ↓                   ↓
┌──────────┐     ┌──────────────┐
│ published │     │ request-changes │  (back to generator or author)
│ (Published/)│     └──────────────┘
└────┬─────┘
     ↓  (feature removed or article outdated)
┌──────────┐
│ retired   │  (moved to Retired/, hidden from customers)
└──────────┘
```

---

## What Changed vs. the Current Example Structure

| Current | Proposed | Why |
|---------|----------|-----|
| Constitution.md at root | Same (now at `docs/` root) | North star — stays at root of vault |
| Venture vault at repo root, specs/changes/archive scattered | Everything under `docs/`, SDD artifacts grouped under `specs/` (with `changes/` and `archive/` inside), only `tests/` at root | Clean monorepo root: one `specs/` folder for all SDD, `tests/` = executable code, `apps/` = application code |
| No agent workflow control | `_inbox/` + `_review/` + Doc Reviewer agent | Agents never write to final locations; all docs are reviewed and routed |
| No SDD/TDD integration | `07-Engineering/SDD-TDD-Guide.md` + `docs/specs/` (with `changes/` and `archive/` nested inside) | All SDD artifacts grouped under one `specs/` folder for clean organization; guide explains the full workflow |
| 1-Concept (6 flat files) | 01-Concept (with JTBD.md, Target-Audience/ folder, Value-Proposition/ folder) | JTBD added, Target Audience expanded to ICPs/ECPs/Personas |
| No Strategy folder | 02-Strategy (with Pricing/ as living folder) | Business model, pricing iterations, GTM were missing |
| No Finance folder | 03-Finance (NEW) | Budget, runway, projections had no home |
| 3-Features (nested by role) | 04-Product/Features/ + 04-Product/PRDs/ | Features under Product umbrella alongside PRDs and roadmap |
| 4-User-Experience | 05-Design | Renamed, Discovery research moved to 14-Research/ |
| 2-Architecture + loose root files | 06-Architecture | Security, Infrastructure now explicit. Loose files moved to proper homes |
| 11-Phase-Planning + _project-plan + _tests + loose exit criteria | 07-Engineering (with SDD-TDD-Guide.md + Planning/) | Full initiative → project → atomic issue hierarchy with dependency chains, external system registry, and phase-based progress tracking |
| No phase specification system | `07-Engineering/Phases/` with 12-file-per-phase spec structure + templates + `/create-phase` skill | Comprehensive phase specs (scope, features, schema, APIs, UX, testing, acceptance criteria) before development starts |
| No Marketing folder | 08-Marketing (NEW) | Strategy, content, campaigns, analytics |
| 13-Brand | 09-Brand | Simplified, sits next to Marketing |
| 12-Hiring + 10-Skills (flat) | 12-Team (Humans/ + Agents/ with Skills library + per-agent folders) | Separate human/agent tracks, composable skill library, per-agent identity files + life/ + memory/ |
| No Sales folder | 10-Sales (NEW) | Pipeline, playbooks, proposals, collateral, CRM docs |
| No Customer Experience folder | 11-Customer-Experience (NEW) | SLAs, support runbooks, success playbooks, feedback, KB generation pipeline with source mapping, templates, review workflow, and article lifecycle |
| No Operations folder, no meetings | 13-Operations (with Meetings/) | Processes, governance, date-based meeting notes |
| 9-Research (flat, no interviews) | 14-Research (typed: Market, Competitor, Product, Technical, Customer, Expert, Brand) | Split by type, interview sub-types added |
| 8-Tools (vendor docs) | 15-Reference | Renamed — reference docs, not operational tools |
| No Legal folder | 16-Legal (NEW) | Terms, privacy, contracts had no home |
| 5-Knowledge | REMOVED | Redistributed to Research and Reference |
| 6-Future-Considerations | REMOVED | Moved to Research or PRDs |
| _refine, _audit, _runs | _inbox/, _review/, _scratch, _archive, _journal | Agent workflow folders + clearer system folders |
| No product changelog | 04-Product/CHANGELOG.md (Husky pre-commit enforced) | Behavior-changing commits must update the changelog |
| No drift detection | _drift/ + _changelog/ + drift-map.yaml | Automated detection of stale docs when code/specs change |
| No env var documentation | 06-Architecture/Environment/ (Registry + per-app docs) | Central registry of all env vars, per-app setup guides, Husky enforcement |
| No project commands or MCP integration | `.claude/` at monorepo root (21 commands across 4 categories) | Claude Code slash commands for research (parallel.ai), design (refero.design), UI generation, and vault bridge |
| No design system | `05-Design/Design-System/` (tokens, component specs, stack, layouts, brand-code map) | Brand-first design system with token pipeline: brand → tokens → Tailwind → shadcn/ui |
| No frontend stack convention | Default stack: shadcn/ui, Tailwind CSS, motion.dev, Remotion, recharts | Consistent technology choices documented in stack.md with conventions and import order |
| No document templates | `_templates/` (37+ templates across 13 categories) | Global template library with full frontmatter and guidance comments for every doc type |
| No master agent instruction file | `CLAUDE.md` at vault root | Entry point for all agents: vault overview, rules, skills reference, file locations |
| No executable skills | `skills/` (26 skills across 4 categories: docs, sdd, planning, ops) | Step-by-step protocols agents follow to generate docs, run SDD workflows, manage planning, and operate the vault |
| No agent identity examples | `12-Team/Agents/doc-reviewer/`, `kb-generator/` with full 6-file identity; `ceo/`, `cto/`, `cpo/` stubs | Concrete examples of the agent identity pattern; stubs point to /hire-agent skill |
| No git hook enforcement | `.husky/` at monorepo root (pre-commit, commit-msg, utility library) | Automated CHANGELOG enforcement, env var registry checks, commit prefix validation |
| No security documentation | `06-Architecture/Security.md` + `16-Legal/Compliance/` + security review template | Security framework, threat modeling, and compliance readiness from day one |
| No observability standards | `07-Engineering/Observability/` (README + Logging-Standards) | Three pillars (logging, metrics, tracing) with structured JSON logging standards |
| No onboarding guide | `Getting-Started.md` at vault root | 30-minute onboarding path for solo founders, teams, and AI agents |
| No database migration docs | `06-Architecture/Database-Migrations.md` | Supabase migration workflow, naming conventions, rollback procedures |
| No integration/notification guide | `13-Operations/Integrations/` | Agent-to-human communication patterns, external tool sync, webhooks |
| No specs subdirectory READMEs | `specs/apis/`, `specs/schemas/`, `specs/features/` all with README.md | Clear conventions for API contracts, schema definitions, and feature spec organization |
| Minimal template coverage | 50+ templates across 15 categories (added research, brand, team, design, sales, legal) | Every doc type in the vault has a corresponding template with guidance comments |
| No bulk operation skills | `skills/ops/bulk-create-issues.md`, `bulk-update-progress.md`, `docs/bulk-generate-docs.md` | Batch operations for scaling planning and doc generation across projects |
| Agent Skills Library empty | 5 populated skills: deep-research, code-review, sdd-workflow, prd-authoring, customer-empathy | Composable skill definitions with eval scenarios for agent hiring and capability assessment |
| No example living documents | Example docs in 14-Research/, 06-Architecture/ADRs/, 04-Product/PRDs/ | Demonstrates the YYYY-MM-DD-slug pattern with realistic content for agent reference |
| System folders undocumented | `_journal/README.md`, `_scratch/README.md`, `_archive/README.md` | Every system folder has a README explaining its purpose and usage rules |
| Validation artifacts scattered | `01-Concept/Validation/` (Experiments + Evidence) with hypothesis → results → decision loop | Consolidated validation workspace close to the concept context it informs |

---

## Agent Navigation Guide

An agent trying to answer "where does X go?" should follow this decision tree:

**First: Where do I WRITE it?**
→ Always to `_inbox/`. Create a dated folder, add `submission.yaml`, and drop your files. The Doc Reviewer will route it.

**Then: What's the TARGET PATH in submission.yaml?**

1. **Is it about why the venture exists or who it serves?** → `01-Concept/`
2. **Is it a Jobs-to-be-Done analysis?** → `01-Concept/JTBD.md`
3. **Is it an ICP, ECP, or persona?** → `01-Concept/Target-Audience/`
4. **Is it about how the business makes money or grows?** → `02-Strategy/`
5. **Is it a pricing decision or experiment?** → `02-Strategy/Pricing/`
6. **Is it about money, budget, or funding?** → `03-Finance/`
7. **Is it a feature spec, PRD, or product decision?** → `04-Product/`
8. **Is it about UI, UX, flows, or visual design?** → `05-Design/`
9. **Is it about tech stack, database, APIs, or architectural decisions?** → `06-Architecture/`
10. **Is it an ADR?** → `06-Architecture/ADRs/`
11. **Is it about environment variables or secrets?** → `06-Architecture/Environment/`
12. **Is it about building, shipping, testing, or deployment?** → `07-Engineering/`
13. **Is it an initiative, project plan, or atomic issue (PLAN-XX-NNN)?** → `07-Engineering/Planning/`
14. **Is it about reaching users, content, or campaigns?** → `08-Marketing/`
15. **Is it about visual identity, tone, or brand assets?** → `09-Brand/`
16. **Is it about sales pipeline, playbooks, proposals, or CRM?** → `10-Sales/`
17. **Is it about SLAs, support, customer success, or feedback?** → `11-Customer-Experience/`
18. **Is it a customer-facing help article or KB content?** → `11-Customer-Experience/Knowledge-Base/` (use the generation pipeline)
19. **Is it about who works here (human or agent)?** → `12-Team/`
20. **Is it an agent's identity, capability, or prompt?** → `12-Team/Agents/[agent-slug]/`
21. **Is it about processes, governance, or tools?** → `13-Operations/`
22. **Is it a meeting note or transcript?** → `13-Operations/Meetings/`
23. **Is it a customer or expert interview?** → `14-Research/Customer/` or `14-Research/Expert/`
24. **Is it a research finding or investigation?** → `14-Research/[type]/`
25. **Is it external/vendor documentation?** → `15-Reference/`
26. **Is it a legal document or contract?** → `16-Legal/`

27. **Is it about the design system, tokens, or UI component specs?** → `05-Design/Design-System/`
28. **Do I need to generate a UI component or page?** → Use `/project:generate-ui` or `/project:generate-page` (reads design system automatically)
29. **Do I need design inspiration or pattern research?** → Use `/project:design-inspiration` or `/project:design-patterns` (refero.design MCP)
30. **Do I need market research, SEO, or competitive analysis?** → Use `/project:research-*` commands (parallel.ai MCP)
31. **Do I need a template for the doc I'm creating?** → `_templates/[category]/` (read the template first, always)
32. **Am I looking for step-by-step instructions on how to do something?** → `skills/` (check CLAUDE.md for the full skills reference)
33. **Am I an agent starting work for the first time?** → Read `CLAUDE.md` at the vault root first
34. **Is it about security, threat modeling, or hardening?** → `06-Architecture/Security.md`
35. **Is it about compliance (GDPR, SOC2, CCPA)?** → `16-Legal/Compliance/`
36. **Is it about logging, metrics, or tracing standards?** → `07-Engineering/Observability/`
37. **Is it about database migrations or schema changes?** → `06-Architecture/Database-Migrations.md`
38. **Is it about agent-human notifications or external integrations?** → `13-Operations/Integrations/`
39. **Am I brand new and need to understand the vault?** → `Getting-Started.md` at vault root
40. **Do I need to create many issues or docs at once?** → Use bulk skills: `skills/ops/bulk-create-issues.md`, `skills/docs/bulk-generate-docs.md`
41. **Is it a validation experiment, hypothesis, or go/no-go decision?** → `01-Concept/Validation/`
42. **Is it a phase specification (scope, schema, API contracts, testing)?** → `07-Engineering/Phases/PX-Phase-Name/` (use `/create-phase` skill)

**What about code specs?**
→ Code behavior specs go to `docs/specs/` (not the numbered venture folders). Use the SDD workflow: propose in `docs/specs/changes/`, implement against `docs/specs/features/`, archive completed changes to `docs/specs/archive/`. The venture vault documents the *process* in `07-Engineering/SDD-TDD-Guide.md`. Executable tests go to `tests/` at the monorepo root.

**What about agent memory and daily notes?**
→ Agent personal files (`memory/YYYY-MM-DD.md`, `life/areas/`) are written directly by the agent to their own folder at `12-Team/Agents/[agent-slug]/`. These bypass the `_inbox/` workflow — they're operational, not venture documentation.

**What about the product changelog?**
→ `04-Product/CHANGELOG.md` is updated directly by the agent making the commit — it bypasses `_inbox/` because it's part of the SDD commit flow (`[spec]` or `[impl]` commits). Husky pre-commit enforces this.

**I need to create or update a project plan / issue — how?**
→ All planning lives in `07-Engineering/Planning/`. Create a project folder (`[project-slug]/`) with `_project.md`, then add atomic issues as `PLAN-XX-NNN.md`. Update `initiatives.md` if adding a new project, `issues.md` for the master index, and `_registry.md` if the issue has an external system ID. Planning files bypass `_inbox/` — they're part of the engineering workflow, not venture documentation.

**I noticed a doc that doesn't match the code — what do I do?**
→ Create a drift file in `_drift/` following the template. Assign it to the doc owner from `drift-map.yaml`. The owner resolves it by updating the doc via `_inbox/` and marking the drift as resolved.

**I added a new env var — what do I do?**
→ Update `06-Architecture/Environment/Registry.md` and the relevant `[app-name].env.md`. Also update the app's `.env.example`. Husky pre-commit will block if a new `process.env.` reference doesn't appear in Registry.md.

**A feature shipped and customers need documentation — what do I do?**
→ The KB generation system handles this. Check `11-Customer-Experience/Knowledge-Base/_sources.yaml` — if the feature doc is already mapped, a generation job will auto-appear in `_generation/_queue/` when the source doc changes or the CHANGELOG is updated. If it's a new feature without a mapping, add an entry to `_sources.yaml` linking the internal doc to the target KB article path and template type, then manually add a job to `_generation/_queue/`. The KB Generator agent will pick it up, generate a draft using the appropriate template from `_templates/`, and place it in `_review/` for approval before publishing.

**I want to write a KB article by hand (not generated) — where does it go?**
→ Write it with the standard KB frontmatter (set `generated: false`) and submit it to `11-Customer-Experience/Knowledge-Base/_review/`. After review and approval, it moves to `Published/[category]/`. Hand-written articles still need an entry in `_sources.yaml` if they relate to an internal doc — this way they'll be flagged for update when the source changes.

---

## Deep Dive: Global Templates System (_templates/)

### The Problem

When agents or humans create documents across the vault's 16 numbered folders, quality and consistency vary wildly. One agent might create a PRD with five sections; another creates one with twelve. Frontmatter fields get skipped. Critical sections are omitted. Without a shared starting point, every document is built from scratch, and the Doc Reviewer spends most of its time rejecting incomplete submissions rather than routing complete ones.

### The Solution: One Template Library, Consistent Output

The `_templates/` folder at the vault root contains full document templates for every significant doc type in the vault. Each template includes complete YAML frontmatter, HTML guidance comments explaining what goes in each section, and the expected structure. Templates are organized by the vault section they serve.

### Template Structure

```
_templates/
├── README.md                          # Template index, usage guide
├── concept/                           # → 01-Concept/ documents
│   ├── problem.md                     # Problem statement
│   ├── solution.md                    # Solution overview
│   ├── jtbd.md                        # Jobs-to-be-done
│   ├── market-landscape.md            # TAM/SAM/SOM analysis
│   ├── competitor-analysis.md         # Competitive landscape
│   ├── icp.md                         # Ideal Customer Profile
│   ├── ecp.md                         # Early Customer Profile
│   ├── persona.md                     # User persona
│   └── value-proposition.md           # Value proposition
├── strategy/                          # → 02-Strategy/ documents
│   ├── business-model.md
│   ├── go-to-market.md
│   ├── growth-strategy.md
│   ├── competitive-positioning.md
│   └── pricing.md
├── finance/                           # → 03-Finance/ documents
│   ├── budget.md
│   ├── runway.md
│   ├── projections.md
│   └── funding-round.md
├── product/                           # → 04-Product/ documents
│   ├── roadmap.md
│   ├── feature-spec.md
│   └── user-story.md
├── design/                            # → 05-Design/ documents
│   ├── user-flow.md
│   └── component.md
├── architecture/                      # → 06-Architecture/ documents
│   ├── tech-stack.md
│   ├── api-doc.md
│   ├── adr.md
│   └── integration.md
├── engineering/                       # → 07-Engineering/ documents
│   ├── test-plan.md
│   └── retrospective.md
├── marketing/                         # → 08-Marketing/ documents
│   ├── content-piece.md
│   └── campaign.md
├── sales/                             # → 10-Sales/ documents
│   └── sla.md
├── cx/                                # → 11-Customer-Experience/ documents
│   └── runbook.md
├── operations/                        # → 13-Operations/ documents
│   └── process.md
└── legal/                             # → 16-Legal/ documents
    ├── terms-of-service.md
    ├── privacy-policy.md
    └── contract.md
```

### Template Format

Every template follows the same pattern: full YAML frontmatter with all required fields, then HTML guidance comments (`<!-- ... -->`) in each section explaining what content should go there. The comments are stripped when the document is finalized.

```markdown
---
title: "[Problem Name]"
status: draft
version: "1.0"
created: YYYY-MM-DD
updated: YYYY-MM-DD
owner: ""
tags: [problem, concept]
---

# [Problem Name]

## Problem Statement

<!-- One clear paragraph describing the core problem. Who experiences it?
     How painful is it? What happens if it's not solved? -->

## Current Alternatives

<!-- How do people currently solve this problem? What are the workarounds?
     Why are they inadequate? -->

## Evidence

<!-- Data, quotes, research, or observations that prove this problem exists
     and is worth solving. Link to research docs in 14-Research/ if available. -->

## Impact

<!-- What's the cost of this problem? (Time, money, frustration, churn)
     Quantify where possible. -->

## Who's Affected

<!-- Which ICPs/ECPs/personas experience this problem? Link to relevant
     profiles in 01-Concept/Target-Audience/ -->
```

### Template Rules

1. **Templates are read-only references.** Agents copy from `_templates/` — they never modify the template files directly.
2. **Every doc generation skill references a template.** When an agent runs `/generate-problem`, the skill instructs it to read `_templates/concept/problem.md` first.
3. **Frontmatter is non-optional.** All fields in the template frontmatter must be filled. The Doc Reviewer rejects submissions with incomplete frontmatter.
4. **Guidance comments are stripped on submission.** The HTML comments (`<!-- ... -->`) help during authoring but should be removed before submitting to `_inbox/`.
5. **New templates follow the same pattern.** When a new doc type is added to the vault, a corresponding template must be added to `_templates/`.

### Template vs. KB Template vs. Inline Template

| Template Type | Location | Purpose |
|---------------|----------|---------|
| **Global doc template** | `_templates/[category]/` | Starting point for any venture doc (PRDs, research, ADRs, etc.) |
| **KB article template** | `11-Customer-Experience/Knowledge-Base/_templates/` | Structure for customer-facing articles (how-to, troubleshooting, etc.) |
| **Inline folder template** | `[folder]/_templates/` (e.g., `04-Product/PRDs/_templates/`) | Legacy/local templates that may exist in specific folders |

The global `_templates/` folder is the authoritative source. Inline `_templates/` folders within numbered folders are acceptable but should mirror the global version.

---

## Deep Dive: CLAUDE.md — Master Agent Instruction File

### The Problem

When an agent wakes up to work in the vault, it needs to understand the vault's architecture, rules, and conventions before it can do anything useful. Without a centralized instruction file, agents either need extensive onboarding context in their system prompts (which gets stale) or they waste cycles figuring out the vault structure from folder READMEs alone.

### The Solution: CLAUDE.md as Entry Point

`CLAUDE.md` at the vault root is the first file any agent reads when starting work. It provides a compact, authoritative overview of the vault's structure, rules, available skills, and key file locations. It's named `CLAUDE.md` following the convention used by Claude Code and similar agent frameworks — any agent using the vault can use this as its orientation file.

### What CLAUDE.md Contains

1. **Vault Architecture Overview** — The layer structure (Business → Product → Execution → Growth → People & Operations) and what each numbered folder contains.

2. **Critical Rules** — The 7 non-negotiable rules every agent must follow:
   - Always submit via `_inbox/` (with exceptions listed)
   - Always use templates from `_templates/`
   - Always include complete YAML frontmatter
   - Use date-first naming for living docs (`YYYY-MM-DD-slug/`)
   - Flag doc drift when noticed
   - Never expose internal paths in customer-facing content
   - Update CHANGELOG.md with behavior-changing commits

3. **Complete Skills Reference** — A table of all 26 skills organized by category, with command names and descriptions. Agents scan this to know what operations are available.

4. **File Locations Quick Reference** — A lookup table mapping common needs to exact file paths (e.g., "Where's the submission template?" → `_inbox/` README, "Where's the drift map?" → `_drift/drift-map.yaml`).

5. **Decision Tree** — A quick-reference version of the Agent Navigation Guide for document routing.

### CLAUDE.md Rules

1. **CLAUDE.md is the vault's entry point.** Every agent should read it before starting work.
2. **CLAUDE.md is maintained by the Doc Reviewer or CTO.** Changes to vault structure must be reflected here.
3. **CLAUDE.md does not replace per-agent identity files.** An agent's SOUL, HEARTBEAT, and Capabilities are still in `12-Team/Agents/[agent-slug]/`. CLAUDE.md is vault-level context, not agent-level context.
4. **CLAUDE.md stays under 500 lines.** It's a quick-reference, not a manual. Deep dives live in this proposal doc or in specific READMEs.

---

## Deep Dive: Executable Skills System (skills/)

### The Problem

Templates tell you *what* a document should look like. But agents also need to know *how* to create documents, run workflows, and execute operations — the step-by-step protocol for each action. Without executable skills, agents either invent their own workflows (inconsistently) or need extensive custom instructions for every task.

### The Solution: Skills as Executable Protocols

The `skills/` folder at the vault root contains step-by-step instruction files that agents follow to perform specific operations. Each skill is a self-contained protocol with prerequisites, ordered steps, and a validation checklist. Skills reference templates from `_templates/` for document generation and specify exact file paths, naming conventions, and submission procedures.

### Skills vs. Agent Skills Library

| Concept | Location | Purpose |
|---------|----------|---------|
| **Executable skills** (vault-level) | `skills/` at vault root | Step-by-step protocols any agent can execute (e.g., "create a PRD", "submit a doc") |
| **Agent skill definitions** (team-level) | `12-Team/Agents/Skills/` | Reusable competency definitions for building/hiring agents (e.g., "deep research methodology") |

Executable skills are *operational procedures*. Agent skill definitions are *capability descriptions*. A skill in `skills/docs/generate-prd.md` tells any agent exactly how to create a PRD. A skill in `12-Team/Agents/Skills/prd-authoring/` defines what "PRD authoring competency" means for agent hiring.

### Skills Folder Structure

```
skills/
├── README.md                          # Index, categories, usage guide
├── docs/                              # 13 document generation skills
│   ├── generate-problem.md
│   ├── generate-solution.md
│   ├── generate-jtbd.md
│   ├── generate-icp.md
│   ├── generate-ecp.md
│   ├── generate-persona.md
│   ├── generate-prd.md
│   ├── generate-adr.md
│   ├── generate-research.md
│   ├── generate-interview.md
│   ├── generate-meeting.md
│   ├── generate-runbook.md
│   └── generate-playbook.md
├── sdd/                               # 4 SDD/TDD workflow skills
│   ├── create-spec.md
│   ├── create-change.md
│   ├── archive-change.md
│   └── update-changelog.md
├── planning/                          # 4 planning hierarchy skills
│   ├── create-initiative.md
│   ├── create-project.md
│   ├── create-issue.md
│   └── update-progress.md
└── ops/                               # 5 operational skills
    ├── submit-doc.md
    ├── review-inbox.md
    ├── detect-drift.md
    ├── generate-kb.md
    └── hire-agent.md
```

### Skill File Format

Every skill file follows a consistent structure:

```yaml
---
skill: generate-prd
command: /generate-prd
version: "1.0"
target: _inbox/
---
```

```markdown
# Skill: Generate PRD

## When to Use

When creating a new Product Requirements Document for a feature or product.

## Prerequisites

- Feature concept should exist in 01-Concept/ or be well-defined
- Check existing PRDs in 04-Product/PRDs/ to avoid duplication

## Steps

1. **Read the template:** Read `_templates/product/feature-spec.md`
   (or `04-Product/PRDs/_templates/prd.md` if it exists)
2. **Generate the PRD:**
   - Fill in all frontmatter fields
   - Complete every section per the template guidance comments
   - Link to related docs (specs, ADRs, research)
3. **Submit via _inbox/:**
   - Create folder: `_inbox/YYYY-MM-DD-[your-slug]-prd-[feature-slug]/`
   - Create submission.yaml with target_path: `04-Product/PRDs/YYYY-MM-DD-[feature-slug]/`
   - Drop the prd.md file

## Validation Checklist

- [ ] All frontmatter fields completed
- [ ] All template sections filled (guidance comments removed)
- [ ] Related docs linked
- [ ] Submitted to _inbox/ with correct submission.yaml
```

### Skill Categories

| Category | Count | Purpose |
|----------|-------|---------|
| `docs/` | 13 | Generate any venture document using templates |
| `sdd/` | 4 | SDD workflow operations (specs, changes, archival, changelog) |
| `planning/` | 4 | Planning hierarchy operations (initiatives, projects, issues) |
| `ops/` | 5 | Vault operations (inbox submission, review, drift, KB generation, agent hiring) |

### How Skills, Templates, and CLAUDE.md Work Together

```
CLAUDE.md                    skills/                      _templates/
┌─────────────────┐          ┌─────────────────┐          ┌─────────────────┐
│ "What skills     │          │ "Step-by-step    │          │ "What the doc    │
│  are available?" │─────────▶│  how to do it"   │─────────▶│  should look     │
│                  │ lists    │                  │ reads    │  like"           │
│ "What rules      │          │ "Where to submit │          │                  │
│  must I follow?" │          │  the result"     │          │ "What frontmatter│
└─────────────────┘          └─────────────────┘          │  is required"    │
                                                           └─────────────────┘
```

1. Agent reads **CLAUDE.md** to understand the vault and see what skills are available.
2. Agent runs a **skill** (e.g., `/generate-prd`) which provides step-by-step instructions.
3. Skill instructs agent to read the relevant **template** from `_templates/`.
4. Agent fills in the template, follows submission steps, and the doc enters the workflow.

### Skills Rules

1. **Every skill must be self-contained.** An agent should be able to execute a skill by reading only the skill file (plus the template it references). No hidden dependencies.
2. **Skills always end with a validation checklist.** The agent verifies its own output before submitting.
3. **New skills follow the same format.** When a new operation or doc type is added, a corresponding skill must be created in the appropriate category.
4. **Skills reference templates, never embed them.** Skills point to `_templates/` for document structure — they don't duplicate the template content.
5. **CLAUDE.md lists all skills.** When a new skill is added, it must be registered in CLAUDE.md's skills reference table.

---

## Deep Dive: .claude/ — Project Commands & MCP Integration

### The Problem

The venture vault has skills in `docs/skills/` for vault operations, but agents working in Claude Code need project-level commands that span both the vault (docs/) and the codebase (apps/, packages/). They also need to use external MCP servers like parallel.ai for research and refero.design for design inspiration. The vault skills system doesn't cover code generation, MCP-powered research, or the design system pipeline.

### The Solution: .claude/ at Monorepo Root

The `.claude/` folder follows the Claude Code convention for project-level configuration. It sits at the monorepo root (alongside `apps/`, `packages/`, `docs/`) and provides slash commands that agents can invoke via `/project:command-name`.

### Structure

```
.claude/
├── settings.json                      # Permissions and MCP server configuration
└── commands/                          # Slash commands by category
    ├── README.md                      # Command index
    │
    ├── research-market.md             # parallel.ai: TAM/SAM/SOM, market dynamics
    ├── research-competitor.md         # parallel.ai: competitor teardowns
    ├── research-trend.md              # parallel.ai: emerging trends analysis
    ├── research-content.md            # parallel.ai: content strategy research
    ├── research-seo.md                # parallel.ai: keyword/SERP analysis
    ├── research-brand.md              # parallel.ai: brand voice benchmarking
    ├── research-synthesize.md         # Cross-source research synthesis
    │
    ├── design-inspiration.md          # refero.design: UI inspiration
    ├── design-patterns.md             # refero.design: component pattern research
    ├── design-benchmark.md            # refero.design: design system benchmarking
    ├── design-audit.md                # refero.design: brand compliance audit
    │
    ├── generate-ui.md                 # Generate UI component (shadcn + brand tokens)
    ├── generate-page.md               # Generate full page layout (Next.js App Router)
    ├── generate-animation.md          # Generate motion.dev animation
    ├── generate-video.md              # Generate Remotion video composition
    ├── generate-chart.md              # Generate recharts/shadcn chart component
    ├── sync-design-tokens.md          # Sync brand → tokens → Tailwind → shadcn theme
    │
    ├── vault-submit.md                # Bridge to docs/skills/ops/submit-doc.md
    ├── vault-review.md                # Bridge to docs/skills/ops/review-inbox.md
    └── vault-drift.md                 # Bridge to docs/skills/ops/detect-drift.md
```

### .claude/ vs docs/skills/

| System | Location | Scope | Used By |
|--------|----------|-------|---------|
| **docs/skills/** | Inside the vault | Vault operations (doc generation, SDD, planning) | Any agent working in the vault |
| **.claude/commands/** | Monorepo root | Code generation, MCP research, design system, cross-cutting | Claude Code agents working on the full monorepo |

The vault bridge commands (`vault-submit`, `vault-review`, `vault-drift`) are thin wrappers that invoke the corresponding `docs/skills/` files, giving Claude Code agents access to vault operations via the familiar `/project:` prefix.

### MCP Server Configuration

The `settings.json` configures two MCP servers:

| MCP Server | Purpose | Commands Using It |
|-----------|---------|-------------------|
| **parallel.ai** | Deep research, market analysis, competitor intelligence, content/SEO research | `research-market`, `research-competitor`, `research-trend`, `research-content`, `research-seo`, `research-brand` |
| **refero.design** | Design inspiration, UI pattern research, design system benchmarking | `design-inspiration`, `design-patterns`, `design-benchmark`, `design-audit` |

### How Research Commands Work

Every research command follows the same pattern:

1. **Read vault context** — Existing docs that provide background
2. **Use MCP** — Call parallel.ai or refero.design for external data
3. **Structure output** — Use vault templates to format findings
4. **Submit to vault** — Deliver results to `_inbox/` targeting the correct folder
5. **Document sources** — All MCP-sourced data includes citations

This means research outputs flow naturally into the vault's existing workflow (inbox → review → final location).

---

## Deep Dive: UI/UX Design System (05-Design/Design-System/)

### The Problem

A venture builds UI across multiple pages and features over months. Without a design system, each page looks slightly different — colors drift, spacing is inconsistent, animations feel random, and the brand gets diluted. Agents generating UI code need a clear, token-based reference that connects brand decisions to actual Tailwind classes and component APIs.

### The Solution: Brand-First Design System

The Design System in `05-Design/Design-System/` is the bridge between brand identity (`09-Brand/`) and the codebase (`apps/`, `packages/ui/`). Every visual decision traces back to brand guidelines through a token pipeline:

```
09-Brand/ (Brand Identity)
    ↓ "defines colors, fonts, personality"
05-Design/Design-System/tokens.md (Design Tokens)
    ↓ "maps to CSS custom properties"
apps/web/globals.css + tailwind.config.ts (Code Config)
    ↓ "themes"
shadcn/ui components (Rendered UI)
```

### Default Frontend Stack

| Technology | Role | Why |
|-----------|------|-----|
| **shadcn/ui** | Component library | Accessible, composable, Radix UI-based, fully customizable via CSS variables |
| **Tailwind CSS** (latest) | Styling | Utility-first, design-token-driven, no CSS drift |
| **motion.dev** | Animation | Declarative, spring-based, respects prefers-reduced-motion |
| **Remotion** | Video generation | Programmatic React video for marketing/product content |
| **recharts** | Charts | Used by shadcn/ui chart components, consistent styling |
| **Lucide React** | Icons | Consistent SVG icon set |

### Design System Contents

| File | Purpose |
|------|---------|
| `tokens.md` | All design tokens: colors (HSL for shadcn), typography scale, spacing grid (4px base), border radii, shadows, animation durations/easings/springs, breakpoints |
| `component-specs.md` | Full shadcn/ui component inventory with variants, states, and custom component specs |
| `stack.md` | Frontend tech stack with version pins, file naming conventions, import order, animation standards |
| `page-layouts.md` | Standard layout patterns: dashboard, marketing, auth, settings, detail/content |
| `brand-code-map.md` | Translation table: brand hex → HSL → CSS variable → Tailwind class, including dark mode mapping |

### Token Types

| Token Category | Format | Example | Tailwind Usage |
|---------------|--------|---------|----------------|
| Colors | HSL (no wrapper) | `262 83% 58%` | `bg-primary`, `text-accent` |
| Typography | rem/font-family | `1.5rem, Inter` | `text-2xl font-sans` |
| Spacing | 4px grid | `16px` | `p-4`, `gap-4` |
| Border radius | rem | `0.5rem` | `rounded-lg` |
| Shadows | CSS shadow | `0 4px 6px...` | `shadow-md` |
| Durations | ms | `250ms` | motion.dev `transition` prop |
| Springs | stiffness/damping | `{ stiffness: 400, damping: 17 }` | motion.dev `transition` prop |

### The Sync Pipeline

The `/project:sync-design-tokens` command keeps the pipeline in sync:

1. Reads `09-Brand/Color-Palette.md`, `Typography.md`, `Brand-Guidelines.md`
2. Updates `05-Design/Design-System/tokens.md` with current values
3. Generates/updates `apps/web/tailwind.config.ts` extending the theme
4. Generates/updates `apps/web/app/globals.css` with CSS custom properties (`:root` and `.dark`)

This means a brand color change in `09-Brand/` propagates to every component in the app through a single command.

### UI Generation Flow

When an agent runs `/project:generate-ui`:

1. **Read design system** — tokens, component specs, brand-code map
2. **Read input spec** — PRD, user flow, or verbal description
3. **Generate component** — shadcn/ui primitives + Tailwind tokens + motion.dev animations
4. **Output code** — TypeScript React component in `packages/ui/`
5. **Document** — Component spec updated in `docs/05-Design/Components/`

All generated UI is brand-consistent because it reads tokens before generating, and all tokens trace back to brand guidelines.
