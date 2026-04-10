# Memory System — Agent Instructions

This CLAUDE.md is loaded when any agent interacts with files in `_memory/`. It provides the rules and conventions for the cognitive memory system.

## Architecture

Five memory layers, each with a specific purpose:

| Layer | Path | Purpose | Authority |
|-------|------|---------|-----------|
| **Short-Term** | `short-term/` | Current session working memory | Lowest — ephemeral |
| **Episodic** | `episodic/` | Timestamped records of events, research, decisions | Medium — raw data |
| **Long-Term** | `long-term/` | Consolidated insights, patterns, knowledge | High — synthesized |
| **Semantic** | `semantic/` | Validated entities, facts, relationships | Highest — authoritative |
| **Procedural** | `procedural/` | Learned workflows, playbooks, recipes | High — validated |

Plus data layers: `analytics/`, `customers/`, `integrations/`

## Rules

1. **Every research run gets an episodic record** — `episodic/research-runs/YYYY-MM-DD-HHmm-slug.md`
2. **Every API call gets logged** — `integrations/_logs/YYYY-MM-DD-HHmm-integration-action.md`
3. **All files have YAML frontmatter** — title, type, date, agent, tags at minimum
4. **Date-first naming** — `YYYY-MM-DD-HHmm-slug.md` for episodic, `YYYY-MM-DD-slug.md` for snapshots
5. **Semantic memory is authoritative** — when facts conflict between layers, semantic wins
6. **Never delete without consolidating first** — promote before purging
7. **Confidence propagates** — low-confidence sources produce low-confidence insights

## Available Commands (Claude Code)

| Command | What It Does |
|---------|-------------|
| `/memory-build` | Interactive onboarding — explain your venture, agents start building memory |
| `/memory-research [topic]` | Research a topic → episodic record + entities + facts |
| `/memory-recall [question]` | Search all memory layers for an answer |
| `/memory-ingest [integration]` | Pull data from GA4, HubSpot, etc. |
| `/memory-consolidate` | Run the consolidation cycle (episodic → long-term) |
| `/memory-status` | Show system status dashboard |

## Available Agents

| Agent | Trigger | What It Does |
|-------|---------|-------------|
| `research-agent` | Research queries | Deep search via exa.ai + parallel.ai, writes to memory |
| `ingest-agent` | Data ingestion | Pulls from external APIs, normalizes, stores |
| `consolidation-agent` | Memory maintenance | Promotes episodic → long-term, extracts patterns |
| `recall-agent` | Knowledge retrieval | Searches all layers, synthesizes answers |

## Configuration

All integration settings in `_config/memory-config.yaml`. Environment variables for API keys in `apps/memory-orchestrator/.env.local`.
