<div align="center">

# 🏛️ Venture Vault

### The open-source operating system for AI-native companies.

*A fork-and-go framework for running a startup the way a compiler runs a codebase — every document has a schema, every workflow is executable, every decision leaves a trail.*

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg?style=for-the-badge)](LICENSE)
[![Built with Claude Code](https://img.shields.io/badge/built%20with-Claude%20Code-D97757?style=for-the-badge)](https://claude.com/claude-code)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-00C853?style=for-the-badge)](#contributing)
[![Star on GitHub](https://img.shields.io/github/stars/hass-disrupt/venture-vault?style=for-the-badge&color=FFD700)](https://github.com/hass-disrupt/venture-vault)

**[Quickstart](#-quickstart)** · **[Philosophy](#-the-manifesto)** · **[What's Inside](#-whats-inside)** · **[Skills](#-skills-the-magic)** · **[Agents](#-agents-as-teammates)** · **[FAQ](#-faq)**

</div>

---

## 🧨 The pitch, in 30 seconds

Companies in 2026 are still run on Notion chaos, Google Doc graveyards, and tribal knowledge trapped in Slack DMs.

**That breaks the second half your team is AI.**

Venture Vault is a complete, opinionated documentation framework for building a company where humans and agents work from the same source of truth, in the same folder tree, under the same rules. It's the thing you wish someone handed you on day one.

> It's not a template. It's not a wiki. It's the **missing operating system** for the AI-native company.

```
534 documents · 69 templates · 40+ executable skills · 16 business domains · 1 source of truth
```

---

## 📜 The manifesto

We believe:

1. **Documentation is infrastructure.** If an agent can't find it, it doesn't exist.
2. **Structure eats vibes.** 16 folders. One convention. Zero "where does this go?" arguments.
3. **Skills, not prompts.** Workflows should be executable artifacts — not copy-pasted spellbooks.
4. **Inbox-first, always.** Nothing ships into `main` without review. Agents propose. Humans dispose.
5. **Spec-driven everything.** Code, docs, products — all backed by a spec that owns the truth.
6. **Agents are teammates, not tools.** They have identity, memory, skills, and a seat in the org chart.
7. **The vault is the company.** If it's not in here, it didn't happen.

> We're not trying to replace Notion. We're trying to retire it.

---

## 🗂️ What's inside

Sixteen numbered folders covering **every function of a company** — plus a meta-layer of system folders that make the whole thing run.

| # | Folder | What lives here |
|---|---|---|
| 01 | `01-Concept/` | **Why** this venture exists — problem, solution, JTBD, ICPs, personas, validation |
| 02 | `02-Strategy/` | **How** the business wins — positioning, GTM, business model, moats |
| 03 | `03-Finance/` | The numbers — model, unit economics, runway, pricing |
| 04 | `04-Product/` | PRDs, roadmap, release notes, the product CHANGELOG |
| 05 | `05-Design/` | Design system, tokens, component specs, user flows |
| 06 | `06-Architecture/` | ADRs, system design, data dictionary, env registry |
| 07 | `07-Engineering/` | Planning hierarchy (initiatives → projects → phases → issues), SDD/TDD guide |
| 08 | `08-Marketing/` | Campaigns, content strategy, SEO, channels |
| 09 | `09-Brand/` | Voice, tone, visual identity, brand guidelines |
| 10 | `10-Sales/` | Playbooks, collateral, objection handling, CRM strategy |
| 11 | `11-Customer-Experience/` | Support runbooks, onboarding, the self-generating Knowledge Base |
| 12 | `12-Team/` | Humans, **agents**, org chart, hiring strategy, skills library |
| 13 | `13-Operations/` | Meetings, rituals, tools, vendors, SOPs |
| 14 | `14-Research/` | Market, customer, competitor, and expert research |
| 15 | `15-Reference/` | External knowledge worth keeping close |
| 16 | `16-Legal/` | Contracts, policies, compliance, IP |

Plus the invisible machinery that makes it hum:

```
_inbox/       →  All agent-generated docs land here first. Nothing bypasses review.
_review/      →  The Doc Reviewer agent's workspace.
_changelog/   →  Every doc change, tracked.
_drift/       →  Automated detection of stale or contradicting docs.
_archive/     →  Superseded docs go here to rest, never to delete.
_journal/     →  Daily and weekly decision logs.
_templates/   →  69 templates. Every doc type. Every category. Always up to date.
specs/        →  SDD: features, changes, archive. The code's source of truth.
skills/       →  Executable workflows. Read, run, done.
```

---

## ⚡ Skills — the magic

Most "templates" rot the day you push them. Venture Vault ships with **40+ executable skills** — actual, runnable instructions an agent (or a human) can follow to generate a document, ship a change, or run an operation.

<details>
<summary><b>📝 Document generation skills</b> — 14 skills that turn a sentence into a finished doc</summary>

| Command | What it does |
|---|---|
| `/generate-problem` | Creates a Problem Statement in `01-Concept/` |
| `/generate-solution` | Creates a Solution Overview in `01-Concept/` |
| `/generate-jtbd` | Creates a Jobs-to-be-Done analysis |
| `/generate-icp` | Creates an Ideal Customer Profile |
| `/generate-ecp` | Creates an Early Customer Profile |
| `/generate-persona` | Creates a User Persona |
| `/generate-prd` | Creates a Product Requirement Document |
| `/generate-adr` | Creates an Architecture Decision Record |
| `/generate-research` | Creates a research document |
| `/generate-interview` | Creates an interview template |
| `/generate-meeting` | Creates a meeting doc |
| `/generate-runbook` | Creates a support runbook |
| `/generate-playbook` | Creates a sales playbook |
| `/bulk-generate-docs` | Bulk generation for entire folders |

</details>

<details>
<summary><b>🧱 Spec-driven development skills</b> — because your code deserves a spec</summary>

| Command | What it does |
|---|---|
| `/create-spec` | Creates a new feature spec in `specs/features/` |
| `/create-change` | Creates a change proposal in `specs/changes/` |
| `/archive-change` | Archives a completed change |
| `/update-changelog` | Adds an entry to the product CHANGELOG |

</details>

<details>
<summary><b>🗺️ Planning skills</b> — an initiative → project → phase → issue hierarchy that actually scales</summary>

| Command | What it does |
|---|---|
| `/create-initiative` | Adds an initiative to the planning doc |
| `/create-project` | Creates a project folder with `_project.md` |
| `/create-issue` | Creates an atomic `PLAN-XX-NNN.md` issue |
| `/create-phase` | Creates a phase spec folder with 12 templates pre-filled |
| `/update-progress` | Updates `_changes.md` and `_checkpoint.md` |

</details>

<details>
<summary><b>🛠️ Ops skills</b> — the stuff that keeps the vault clean</summary>

| Command | What it does |
|---|---|
| `/review-inbox` | Processes pending submissions in `_inbox/` |
| `/detect-drift` | Checks for doc drift against `drift-map.yaml` |
| `/generate-kb` | Runs the full Knowledge Base generation pipeline |
| `/submit-doc` | Submits a document to `_inbox/` with proper `submission.yaml` |
| `/hire-agent` | Creates a new agent folder with all identity files |
| `/bulk-create-issues` | Generates batches of planning issues |
| `/bulk-update-progress` | Updates progress across projects in one pass |

</details>

---

## 🤖 Agents as teammates

This is the part that breaks most people's brains.

Agents aren't assistants here. They're **teammates with identity, memory, a job description, and a seat in the org chart.** You hire them the same way you'd hire a human — with a skill profile, onboarding flow, and a home in `12-Team/Agents/`.

Out of the box, the vault ships with a starter roster:

```
12-Team/Agents/
├── ceo/            — north-star & prioritization
├── cpo/            — product & PRDs
├── cto/            — architecture & SDD
├── doc-reviewer/   — gatekeeper of _inbox/
├── kb-generator/   — turns support tickets into the KB
└── ...             — hire more with /hire-agent
```

Each agent is defined by six identity files: `AGENTS.md`, `SOUL.md`, `SKILLS.md`, `MEMORY.md`, `CONTEXT.md`, and `CHANGELOG.md`. They have taste, they have history, they have a voice. They grow.

> You don't prompt an agent. You onboard one.

---

## 🧬 The SDD loop

Every code change flows through a spec:

```
┌──────────────┐    ┌────────────────┐    ┌──────────────┐    ┌──────────────┐
│  /create-    │───▶│   Code + tests │───▶│  /update-    │───▶│  /archive-   │
│    change    │    │  (TDD cycle)   │    │  changelog   │    │    change    │
└──────────────┘    └────────────────┘    └──────────────┘    └──────────────┘
      │                                                              │
      └──────────▶  specs/changes/  ◀───────── specs/archive/ ◀──────┘
```

No stealth merges. No "what did we ship last week?" No "who decided this?" The spec is the truth. The changelog is the receipt. The archive is the memory.

---

## 🚀 Quickstart

```bash
# 1. Fork it, clone it
git clone https://github.com/hass-disrupt/venture-vault.git my-startup
cd my-startup

# 2. Make it yours — tear up the Constitution and write your own
$EDITOR Constitution.md

# 3. Drop your first doc into the inbox
mkdir -p _inbox/$(date +%Y-%m-%d)-founding-problem
cp _templates/concept/problem.md _inbox/$(date +%Y-%m-%d)-founding-problem/submission.md
$EDITOR _inbox/$(date +%Y-%m-%d)-founding-problem/submission.md

# 4. Let the Doc Reviewer route it
# (If you're using Claude Code, run: /review-inbox)

# 5. Ship.
```

That's it. You now have a company with 1,748 folders of structure behind every decision.

Full walkthrough: [`Getting-Started.md`](Getting-Started.md) · Navigation reference: [`NAVIGATION.md`](NAVIGATION.md) · The why behind it all: [`Venture-Vault-Structure-Proposal.md`](Venture-Vault-Structure-Proposal.md)

---

## 🧠 Who this is for

This is for you if you are:

- A **solo founder** who wants to move like a 10-person company without the 10-person overhead.
- A **small team** drowning in Notion sprawl and praying someone documents the thing.
- A **technical founder** who already loves SDD/TDD and wants the same rigor for the *business*.
- A **Claude Code power user** looking for a reference implementation of skills + agent workflows.
- An **ops or chief of staff** trying to make "single source of truth" mean something.

This is **not** for you if you think documentation is a chore, vibes-based roadmaps are fine, and your company's memory lives in your head.

---

## 🧰 Default frontend stack

The vault is opinionated about code too. When you run `/project:generate-ui` or `/project:generate-page`, here's what you get:

| Tool | Purpose |
|---|---|
| **shadcn/ui** | Components (Radix primitives under the hood) |
| **Tailwind CSS** | Utility-first styling, synced to your design tokens |
| **motion.dev** | Animations, transitions, gestures |
| **Remotion** | Programmatic video generation for marketing |
| **recharts** | Charts & data viz |

Everything is driven by the design tokens in `05-Design/Design-System/tokens.md`. Change the token, the whole system updates.

---

## 🔥 Screenshots

<div align="center">

*The folder tree as the org chart.*
*The inbox as the front door.*
*The spec as the truth.*
*The changelog as the receipt.*
*The agent as the coworker.*

**Fork it. Make it yours. Ship something.**

</div>

---

## 🙋 FAQ

**Is this a framework, a template, or an opinion?**
All three. It's a template you fork, a framework you extend, and an opinion you can disagree with loudly.

**Does it require Claude Code?**
No. The folder structure, templates, and conventions work with any tool, any editor, any agent. Claude Code is the reference implementation — the skills and `/project:*` commands are designed for it — but there's nothing stopping you from running this with Cursor, Cline, or a spreadsheet and a dream.

**Why 16 folders? Why not 10? Why not 50?**
Because 10 isn't enough to cover a real company, and 50 is where people start filing things in "misc." 16 is the smallest number that makes every document obvious where it belongs.

**How do I add a new document type?**
Drop a template in `_templates/[category]/`, write a skill in `skills/docs/` that generates it, and submit your first draft through `_inbox/`. The vault eats its own dogfood.

**Is this overkill for a 2-person startup?**
No — it's *especially* useful for a 2-person startup, because it means neither of you has to hold the org in your head. Your third teammate is the vault itself.

**Can I use this for something that isn't a startup?**
Yes. A side project, a nonprofit, a research lab, a creative studio, your life. It's just structured writing with superpowers.

---

## 🤝 Contributing

This vault is meant to be forked, not gatekept. If you find a better pattern — a new skill, a better template, a slicker workflow — open a PR. The best ideas in here came from stealing good ones.

1. Fork the repo.
2. Make your changes (follow the conventions in `CLAUDE.md`).
3. Open a PR with a clear description of the problem and the fix.

Things I'd especially love help with:

- New document skills (`skills/docs/`)
- New templates for missing document types
- Integrations with non-Claude agent frameworks
- Real-world case studies from companies running the vault

---

## 📣 Spread the word

If this saved you a week (or a quarter) of setup:

- ⭐ **Star the repo** so more founders find it
- 🐦 **Share it on X** — tag me [@hass-disrupt](https://x.com/hass-disrupt)
- 📝 **Write about how you're using it** — I want to read every single one
- 🍴 **Fork it, ship something, and send me the link**

---

## 📜 License

[MIT](LICENSE). Fork it, remix it, build a billion-dollar company with it. Just don't sue me.

---

<div align="center">

**Built by [Hassanain Anver](https://github.com/hass-disrupt) with Claude as a co-founder.**

*If you believe documentation is the moat, welcome home.*

</div>
