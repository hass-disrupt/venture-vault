---
title: Memory Orchestrator — Quickstart Guide
status: active
version: 1.0.0
created: 2026-03-24
updated: 2026-03-24
owner: system
tags: [memory, quickstart, setup]
---

# Memory Orchestrator — Quickstart

Two interfaces, one memory system. Use Claude Code for power-user workflows, the web UI for team visibility.

## Option A: Claude Code (Terminal)

No setup required. The agents, commands, and skills are already configured.

```bash
cd docs/  # or wherever your vault root is
claude
```

### Available Commands

```
/memory-build              # Interactive onboarding — explain your venture
/memory-research [topic]   # Research a topic and store findings
/memory-recall [question]  # Search all memory layers for answers
/memory-ingest [platform]  # Pull data from GA4, HubSpot, etc.
/memory-consolidate        # Run the weekly brain cleanup cycle
/memory-status             # Dashboard of memory stats
```

### Quick Demo

```
> /memory-build
# Walk through your venture context, agents start populating memory

> /memory-research fintech lending market 2026
# research-agent runs exa.ai + parallel.ai, writes to episodic memory

> /memory-recall what do we know about competitor pricing
# recall-agent searches all 5 memory layers

> /memory-status
# See entry counts, integration health, last consolidation
```

## Option B: Web UI (Next.js)

### Prerequisites

- Node.js 20+
- An Anthropic API key

### Setup

```bash
cd apps/memory-orchestrator
cp .env.example .env.local
# Edit .env.local with your API keys
```

### Required API Keys

At minimum, you need:
```
ANTHROPIC_API_KEY=sk-ant-...     # Required — powers all agents
```

For research capabilities, add:
```
EXA_API_KEY=exa-...              # exa.ai semantic search
PARALLEL_API_KEY=par-...          # parallel.ai deep research
```

For data ingestion, add whichever you use:
```
GA4_PROPERTY_ID=properties/...    # Google Analytics 4
GA4_ACCESS_TOKEN=ya29...
HUBSPOT_API_KEY=pat-...           # HubSpot CRM
INTERCOM_API_KEY=...              # Intercom messaging
ZENDESK_API_KEY=...               # Zendesk support
ZENDESK_SUBDOMAIN=yourcompany
ZENDESK_EMAIL=admin@example.com
```

### Install & Run

```bash
npm install
npm run dev
# Open http://localhost:3100
```

### Standalone CLI Scripts

Run agents directly without the web UI:

```bash
# Research
npx tsx src/agents/research-runner.ts "AI in healthcare diagnostics"
npx tsx src/agents/research-runner.ts --depth deep --focus competitor "fintech lending"

# Data Ingestion
npx tsx src/agents/ingest-runner.ts ga4
npx tsx src/agents/ingest-runner.ts hubspot
npx tsx src/agents/ingest-runner.ts all

# Consolidation
npx tsx src/agents/consolidation-runner.ts
npx tsx src/agents/consolidation-runner.ts --since 2026-03-01
npx tsx src/agents/consolidation-runner.ts --dry-run
```

## Memory Architecture

```
_memory/
├── short-term/        # Session working memory (auto-cleaned after 7 days)
├── episodic/          # Timestamped records of everything that happened
│   ├── research-runs/ # Every research execution
│   ├── conversations/ # Significant conversation summaries
│   ├── decisions/     # Decision records with rationale
│   ├── events/        # External events
│   └── milestones/    # Key venture milestones
├── long-term/         # Consolidated insights and patterns
├── semantic/          # Validated entities, facts, relationships
├── procedural/        # Learned workflows and playbooks
├── analytics/         # GA4, Mixpanel, etc. data snapshots
├── customers/         # CRM/CX data (profiles, feedback, tickets)
└── integrations/      # Per-platform data + API call logs
```

## How Memory Flows

```
User chat / Commands
       │
       ▼
┌─ Short-Term Memory ─┐
│  (session context)   │  ← created per session
└──────────┬───────────┘
           │ research / ingest
           ▼
┌─ Episodic Memory ────┐
│  (timestamped events) │  ← every research run, API call, decision
└──────────┬───────────┘
           │ weekly consolidation
           ▼
┌─ Long-Term Memory ───┐  ┌─ Semantic Memory ──┐
│  (patterns, insights) │  │  (entities, facts)  │
└──────────────────────┘  └────────────────────┘
                              ▲
                              │ extracted during research + consolidation
```

## Agent Team

| Agent | Model | Trigger | Reads | Writes |
|-------|-------|---------|-------|--------|
| research-agent | opus | `/memory-research` | short-term, semantic | episodic, semantic |
| ingest-agent | sonnet | `/memory-ingest` | integrations (APIs) | analytics, customers |
| consolidation-agent | opus | `/memory-consolidate` | episodic | long-term, semantic |
| recall-agent | sonnet | `/memory-recall` | all layers | short-term |

## Integration Health

Run `/memory-status` to see which integrations are configured. A green check means the required API keys are set; a red X means you need to add them to `.env.local`.
