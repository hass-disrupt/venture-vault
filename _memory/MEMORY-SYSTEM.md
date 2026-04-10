---
title: Venture Vault — Cognitive Memory System
status: active
version: 1.0.0
created: 2026-03-24
updated: 2026-03-24
owner: system
tags: [memory, architecture, cognitive, agents]
---

# Cognitive Memory System

A five-layer memory architecture for the Venture Vault, inspired by human cognitive memory systems. Every agent interaction, research run, decision, and data ingestion is captured, indexed, and consolidated over time.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    CHAT INTERFACE                             │
│         (Claude Code terminal + Next.js web UI)              │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                  ORCHESTRATOR LAYER                           │
│    TypeScript (Agent SDK) + Claude Code Commands             │
│    ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│    │ Research  │ │ Ingest   │ │ Consolidate│ │ Recall   │     │
│    │ Agent    │ │ Agent    │ │ Agent     │ │ Agent    │     │
│    └──────────┘ └──────────┘ └──────────┘ └──────────┘     │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                   MEMORY LAYERS                              │
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │ SHORT-TERM  │  │  EPISODIC   │  │  LONG-TERM  │         │
│  │ (session)   │→ │ (events)    │→ │ (knowledge) │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                              │
│  ┌─────────────┐  ┌─────────────┐                           │
│  │  SEMANTIC   │  │ PROCEDURAL  │                           │
│  │ (entities)  │  │ (workflows) │                           │
│  └─────────────┘  └─────────────┘                           │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                 DATA INTEGRATIONS                            │
│  exa.ai · parallel.ai · GA4 · CDP · CRM · CX               │
│  Mixpanel · Segment · HubSpot · Intercom · Zendesk          │
└─────────────────────────────────────────────────────────────┘
```

## Memory Layers

### 1. Short-Term Memory (`short-term/`)

Working memory for the current session. Volatile — cleared or promoted after each session.

| Folder | Purpose |
|--------|---------|
| `sessions/` | Active session context dumps (auto-created per conversation) |
| `working-context/` | Temporary scratchpad for in-progress reasoning |
| `active-goals/` | Current session objectives and progress |

**Lifecycle**: Created at session start → used during session → promoted to episodic or discarded at session end.

### 2. Episodic Memory (`episodic/`)

Timestamped records of everything that happened. The journal of the vault.

| Folder | Purpose |
|--------|---------|
| `research-runs/` | Every research execution with date, query, sources, findings |
| `conversations/` | Significant conversation summaries with decisions made |
| `decisions/` | Decision records with context, options considered, rationale |
| `events/` | External events (market shifts, competitor moves, user feedback) |
| `milestones/` | Key venture milestones (launch dates, funding, pivots) |

**Naming convention**: `YYYY-MM-DD-HHmm-slug.md` (e.g., `2026-03-24-1430-competitor-analysis-fintech.md`)

### 3. Long-Term Memory (`long-term/`)

Consolidated, distilled knowledge extracted from episodic memories.

| Folder | Purpose |
|--------|---------|
| `consolidated/` | Periodically merged insights from episodic memories |
| `knowledge-base/` | Curated facts and validated information |
| `patterns/` | Recurring patterns discovered across research and data |
| `insights/` | High-level strategic insights derived from data |

**Lifecycle**: Consolidation agent runs periodically → reads episodic → extracts patterns → writes to long-term.

### 4. Semantic Memory (`semantic/`)

Structured knowledge about entities, their relationships, and established facts.

| Folder | Purpose |
|--------|---------|
| `entities/` | People, companies, products, markets — structured profiles |
| `relationships/` | Connections between entities (competitor-of, partner-with, etc.) |
| `facts/` | Validated, citable facts with sources |
| `glossary/` | Domain-specific terminology and definitions |

### 5. Procedural Memory (`procedural/`)

Learned workflows, successful playbooks, and reusable automations.

| Folder | Purpose |
|--------|---------|
| `workflows/` | Step-by-step processes that have been validated |
| `playbooks/` | Tactical guides derived from experience |
| `recipes/` | Reusable agent task recipes (input → steps → output) |
| `automations/` | Scheduled or triggered automated workflows |

## Data Integration Layer

### Research Integrations

| Integration | Folder | Purpose |
|------------|--------|---------|
| **exa.ai** | `integrations/exa-ai/` | Semantic web search, content discovery, neural search |
| **parallel.ai** | `integrations/parallel-ai/` | Deep research, multi-source synthesis, market intelligence |

### Analytics Integrations

| Integration | Folder | Purpose |
|------------|--------|---------|
| **GA4** | `integrations/ga4/` | Web traffic, user behavior, conversion data |
| **Mixpanel** | `integrations/mixpanel/` | Product analytics, event tracking, funnels |
| **Segment** | `integrations/segment/` | CDP — unified customer data pipeline |
| **CDP** | `integrations/cdp/` | Customer data platform aggregate views |

### CRM / CX Integrations

| Integration | Folder | Purpose |
|------------|--------|---------|
| **HubSpot** | `integrations/hubspot/` | CRM contacts, deals, pipeline |
| **Salesforce** | `integrations/salesforce/` | Enterprise CRM data |
| **Intercom** | `integrations/intercom/` | Customer messaging, support conversations |
| **Zendesk** | `integrations/zendesk/` | Support tickets, knowledge base sync |
| **CRM** | `integrations/crm/` | Unified CRM view across platforms |
| **CX** | `integrations/cx/` | Customer experience metrics aggregate |

### Analytics Warehouse (`analytics/`)

Pre-processed analytics data snapshots for agent consumption.

| Folder | Purpose |
|--------|---------|
| `traffic/` | Traffic reports and trends |
| `conversions/` | Conversion tracking and attribution |
| `funnels/` | Funnel analysis snapshots |
| `cohorts/` | Cohort analysis data |
| `retention/` | Retention metrics and curves |
| `events/` | Event taxonomy and volume tracking |
| `_snapshots/` | Point-in-time snapshots (date-stamped) |

### Customer Intelligence (`customers/`)

Customer data aggregated from CRM/CX integrations.

| Folder | Purpose |
|--------|---------|
| `profiles/` | Enriched customer profiles |
| `segments/` | Customer segment definitions and membership |
| `feedback/` | Aggregated customer feedback and sentiment |
| `support-tickets/` | Ticket summaries and patterns |
| `nps/` | Net Promoter Score data and trends |
| `interviews/` | Customer interview summaries |
| `_snapshots/` | Point-in-time snapshots (date-stamped) |

## File Format Standards

### Episodic Memory Entry

```yaml
---
title: "[Descriptive title]"
type: research-run | conversation | decision | event | milestone
date: 2026-03-24T14:30:00Z
duration: 15m
agent: research-agent | ingest-agent | user
sources: [exa.ai, parallel.ai, manual]
tags: [market-research, fintech, competitors]
confidence: high | medium | low
related: [path/to/related-memory.md]
---

## Summary
[2-3 sentence summary]

## Details
[Full content]

## Key Findings
- Finding 1
- Finding 2

## Action Items
- [ ] Action 1
- [ ] Action 2
```

### Integration Log Entry

```yaml
---
title: "[Integration] [Action] [Date]"
integration: ga4 | exa-ai | hubspot | etc.
type: sync | query | snapshot | alert
date: 2026-03-24T14:30:00Z
status: success | partial | failed
records_processed: 150
duration: 12s
---

## Query / Parameters
[What was requested]

## Results Summary
[What was returned]

## Data Location
[Where the data was stored in the vault]
```

## Agent Interactions

| Agent | Reads From | Writes To |
|-------|-----------|-----------|
| **research-agent** | short-term (goals), semantic (context) | episodic/research-runs, semantic/entities |
| **ingest-agent** | integrations (raw data) | analytics, customers, semantic/facts |
| **consolidation-agent** | episodic (all), analytics | long-term, semantic, procedural |
| **recall-agent** | all memory layers | short-term/working-context |

## Rules

1. **Every research run gets an episodic record** — no exceptions. Date-stamped, sources listed.
2. **Integration syncs are logged** — every API call to external services produces a log in `integrations/_logs/`.
3. **Consolidation runs weekly** — the consolidation agent reviews episodic entries and promotes patterns to long-term.
4. **Short-term is ephemeral** — session data older than 7 days is either promoted or archived.
5. **Semantic memory is authoritative** — when facts conflict between layers, semantic memory wins (it's been validated).
6. **All files have YAML frontmatter** — consistent with vault-wide standards.
7. **Date-first naming** — `YYYY-MM-DD-HHmm-slug.md` for episodic, `YYYY-MM-DD-slug.md` for snapshots.
