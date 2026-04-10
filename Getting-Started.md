---
title: Getting Started with Venture Vault
status: active
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: Team
tags: [onboarding, quickstart, guide]
---

# Getting Started with Venture Vault

Welcome to the Venture Vault — your structured venture documentation system. This guide will help you get up and running in 30 minutes and productive in your first week.

## Who Is This For?

This vault is designed for:

- **Solo founders** building in the open, documenting decisions as you go
- **Small founding teams** (2-8 people) needing a single source of truth for product, strategy, and operations
- **AI agents** (like Claude) executing on documented specs, generating new docs, and surfacing insights
- **Investors and advisors** reviewing structured venture documentation
- **Future team members** onboarding into a documented culture

## Prerequisites

You'll need:

- **Git** — version control for your vault (install from [git-scm.com](https://git-scm.com/))
- **Node.js 18+** — for tooling and monorepo scripts (install from [nodejs.org](https://nodejs.org/))
- **pnpm** — faster, locked package manager (`npm install -g pnpm`)
- **Claude Code** (optional) — AI-powered agent workspace for this vault
- **30 minutes** — to read this guide and CLAUDE.md

## Quick Start (5 minutes)

```bash
# 1. Clone the vault
git clone https://github.com/your-org/venture-vault.git
cd venture-vault

# 2. Install dependencies
pnpm install

# 3. Start exploring
code . # Open in VS Code
# or
cat docs/CLAUDE.md # Read agent instructions
```

## Your First 30 Minutes

### Step 1: Read the Constitution (10 minutes)

Start here:
```
docs/Constitution.md
```

This is your north star. It answers: What are we building? Why does it matter? What principles guide our decisions?

### Step 2: Explore the 16 Numbered Folders (10 minutes)

These are your venture categories:

| Folder                     | Purpose                                                        |
| -------------------------- | -------------------------------------------------------------- |
| **01-Concept**             | Market opportunity, problems, target audiences, solutions      |
| **02-Strategy**            | OKRs, positioning, roadmap, business model                     |
| **03-Finance**             | Fundraising, cap table, unit economics, runway                 |
| **04-Product**             | Features, PRDs, changelog, product direction                   |
| **05-Design**              | Design system, UI components, brand tokens, layouts            |
| **06-Architecture**        | Technical decisions (ADRs), infrastructure, environment config |
| **07-Engineering**         | Planning, projects, issues, code specs, testing                |
| **08-Marketing**           | Content, campaigns, messaging, demand gen                      |
| **09-Brand**               | Voice, visual identity, tone, brand guidelines                 |
| **10-Sales**               | Sales playbooks, pricing, customer case studies                |
| **11-Customer-Experience** | Support runbooks, KB, customer research, feedback              |
| **12-Team**                | Org structure, agent profiles, hiring, culture                 |
| **13-Operations**          | Meetings, tools, integrations, processes, governance           |
| **14-Research**            | Customer interviews, market research, competitive analysis     |
| **15-Analytics**           | Metrics, dashboards, reporting, analytics specs                |
| **16-Legal**               | Terms, privacy, compliance, legal docs                         |

Skim 2-3 folders to get the feel for what lives where.

### Step 3: Run Your First Skill (10 minutes)

Skills are executable instructions for generating documents. Try this:

```bash
# Skill files live in skills/ directory
ls skills/docs/

# To use a skill:
# 1. Read the skill file (e.g., skills/docs/generate-problem.md)
# 2. Follow its steps
# 3. It will guide you to create a document
```

Example: Create a problem statement for your venture:
- Open `skills/docs/generate-problem.md`
- Follow the 5 steps
- This will create a file in `01-Concept/`

## Your First Week

### Day 1-2: Create Your Foundation (3 documents)

Use these skills to create your venture's foundation:

1. **Problem Statement** — Run `/generate-problem`
   - Reference: `skills/docs/generate-problem.md`
   - Outputs to: `01-Concept/`

2. **Solution Overview** — Run `/generate-solution`
   - Reference: `skills/docs/generate-solution.md`
   - Outputs to: `01-Concept/`

3. **Constitution** — Edit `docs/Constitution.md`
   - This is your north star document — fill it in directly
   - No submission required, not in _inbox/

### Day 3-4: Set Up Your Team

1. **Create agent identities** (if using AI agents):
   - Run `/hire-agent` or manually create in `12-Team/Agents/[agent-slug]/`
   - Each agent gets 6 files: profile, memory, life, skills, schedule, constraints

2. **Update team structure** — Edit `12-Team/Org-Structure.md`

3. **Configure integrations** — Check `13-Operations/Integrations/README.md`

### Day 5-7: Create Your First Planning Documents

1. **Create an initiative** — Run `/create-initiative`
   - Updates: `07-Engineering/Planning/initiatives.md`

2. **Create a project** — Run `/create-project`
   - Creates: `07-Engineering/Planning/[project-slug]/_project.md`

3. **Create atomic issues** — Run `/create-issue` (multiple times)
   - Creates: `07-Engineering/Planning/[project-slug]/PLAN-XX-NNN.md`

## System Folders Explained

These folders support vault operations:

| Folder | Purpose |
|--------|---------|
| **_inbox/** | New document submissions awaiting review (use `/submit-doc`) |
| **_review/** | Documents under active review by doc team |
| **_changelog/** | Auto-generated product changelog (updated via SDD flow) |
| **_drift/** | Drift detection data, drift-map.yaml, detection results |
| **_archive/** | Old specs, completed changes, archived projects |
| **_journal/** | Founder journal, reflections, personal notes (private) |
| **_scratch/** | Temporary notes, brainstorms, work-in-progress (cleaned weekly) |
| **_templates/** | Document templates for every doc type in the vault |
| **specs/** | Code specifications: features/, apis/, schemas/, changes/, archive/ |

## How to Submit Your First Document

Documents go through a review process via the `_inbox/`:

### Method 1: Using the `/submit-doc` Skill (Recommended)

```bash
# 1. Create or draft your document anywhere
# 2. Run the submit-doc skill
# 3. Follow the prompts
# 4. It generates submission.yaml and moves file to _inbox/
```

### Method 2: Manual Submission

```bash
# 1. Create your document in _inbox/YYYY-MM-DD-slug/
# 2. Add YAML frontmatter with title, status, version, created, updated, owner, tags
# 3. Create submission.yaml alongside it:

cat > _inbox/2026-03-09-my-first-doc/submission.yaml << 'YAML'
submission_id: SUB-001
date_submitted: 2026-03-09
submitted_by: Your Name
target_folder: 01-Concept
target_filename: my-first-doc.md
doc_type: problem-statement
priority: high
notes: My first submission to the vault
YAML
```

### Then: Reviewer Routes It

The Doc Reviewer (or `/review-inbox` skill) will:
1. Read the document and submission.yaml
2. Move it to the target folder
3. Update `_changelog/` if it's a content doc
4. Update `specs/` if it's a code spec
5. Close the submission

## How to Create Your First Agent

Agents are AI personas that execute within your vault. Each agent gets:

1. **Profile** — name, role, skills, constraints
2. **Memory** — persistent context (what they know about your venture)
3. **Life** — personal notes, learnings, observations
4. **Skills** — custom executable skills
5. **Schedule** — when they run and what they do
6. **Constraints** — safety guardrails and decision limits

### Quick Setup

```bash
# 1. Run the hire-agent skill
# skills/ops/hire-agent.md

# 2. Or manually create:
mkdir -p 12-Team/Agents/[agent-slug]/
# Then create these 6 files with frontmatter:
# - profile.md
# - memory.md
# - life.md
# - skills.md
# - schedule.md
# - constraints.md
```

### Example Agent: Research Bot

```
12-Team/Agents/research-bot/
├── profile.md        # "Research Bot specializes in..."
├── memory.md         # Context about your market, competitors
├── life.md           # Learnings from past research
├── skills.md         # Which /project:research-* commands it can run
├── schedule.md       # "Runs daily market trend detection"
└── constraints.md    # "Cannot spend >$100 on tools"
```

## FAQ

### Q: Where do I put new documents?

**A:** Submit them to `_inbox/` using the `/submit-doc` skill. The Doc Reviewer routes them. The only exceptions:
- **Constitution.md** — edit directly in `docs/`
- **Planning docs** — create directly in `07-Engineering/Planning/`
- **Agent files** — create directly in `12-Team/Agents/`
- **Your personal notes** — create in `12-Team/[your-name]/`

### Q: What's the difference between _inbox/, _draft/, and _scratch/?

- **_inbox/** — Formal submissions awaiting routing to their final home
- **_scratch/** — Scrappy notes, brainstorms, temporary work (cleaned weekly)
- **_draft/** — No, we don't have this — use _scratch/ for drafts

### Q: Can I edit documents after they're submitted?

**A:** Yes! Once a doc is in its numbered folder (01-Concept, 04-Product, etc.), it's fair game. You can edit it directly. For planning docs and specs, the same applies.

### Q: How do I know when to create a new document vs. add to an existing one?

**A:** 
- **New problem discovered?** → New Problem Statement in 01-Concept/
- **New persona research?** → New Persona in 01-Concept/Target-Audience/Personas/
- **New feature planned?** → New feature spec in specs/features/
- **Same problem, deeper analysis?** → Edit the existing doc

### Q: What if I disagree with how something's documented?

**A:** 
1. Comment directly in the doc (use inline comments in the Markdown)
2. Open an issue in `07-Engineering/Planning/` 
3. Discuss in your vault's review meetings

### Q: How often should I update documents?

**A:** 
- **Living docs** (Constitution, OKRs, Roadmap) — weekly
- **Reference docs** (Problem, Solution, Design System) — when reality changes
- **Planning docs** (Issues, Projects) — as work progresses
- **Meeting notes** — immediately after meetings

### Q: Can multiple agents contribute to the same document?

**A:** Yes! Add a `co-authors` field to the frontmatter:
```yaml
co-authors: [agent-1, agent-2, human-name]
```

## Next Steps

### Read These Deep Dives

- **Venture-Vault-Structure-Proposal.md** — Why the vault is structured this way, design rationale
- **CLAUDE.md** — Agent instructions and how to work with AI agents in your vault
- **Constitution.md** — Your venture's north star

### Explore These Skills

Start with the docs you'll use most:
- `skills/docs/generate-problem.md`
- `skills/docs/generate-solution.md`
- `skills/planning/create-issue.md`
- `skills/ops/submit-doc.md`

### Set Up Integrations (Optional)

Once your foundation is solid, connect external tools:
- Linear/Jira ↔ Planning docs
- Slack ↔ Notifications
- Calendar ↔ Meetings
- GitHub ↔ CHANGELOG, specs

See: `13-Operations/Integrations/README.md`

### Join the Community (if applicable)

- GitHub: [your-org/venture-vault](https://github.com)
- Slack: #venture-vault
- Weekly sync: [link to calendar]

---

**Questions?** Open an issue in `07-Engineering/Planning/` or reach out to the vault maintainer.

**Ready?** Start with the Constitution and your first problem statement. You'll have the foundation for your venture in 30 minutes.

