---
title: Claude Commands Index
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CTO
tags: [commands, claude, agent, mcp]
---

# .claude/commands/

Slash commands for Claude Code agents working in this monorepo. These commands are available via `/project:command-name` in Claude Code.

## Categories

### Research Commands (parallel.ai MCP)

| Command | File | What It Does |
|---------|------|-------------|
| `/project:research-market` | `research-market.md` | Deep market research: TAM/SAM/SOM, trends, dynamics |
| `/project:research-competitor` | `research-competitor.md` | Competitor teardown: features, pricing, positioning, gaps |
| `/project:research-trend` | `research-trend.md` | Trend analysis: emerging patterns, technology shifts, market signals |
| `/project:research-content` | `research-content.md` | Content research: top-performing content, SEO gaps, topic clusters |
| `/project:research-seo` | `research-seo.md` | SEO analysis: keyword research, SERP analysis, content opportunities |
| `/project:research-brand` | `research-brand.md` | Brand voice research: competitor tone analysis, positioning benchmarks |
| `/project:research-synthesize` | `research-synthesize.md` | Synthesize multiple research outputs into actionable insights |

### Design Commands (refero.design MCP)

| Command | File | What It Does |
|---------|------|-------------|
| `/project:design-inspiration` | `design-inspiration.md` | Find design inspiration: UI patterns, layouts, interactions |
| `/project:design-patterns` | `design-patterns.md` | Research UI patterns for specific components or flows |
| `/project:design-benchmark` | `design-benchmark.md` | Benchmark design system against industry standards |
| `/project:design-audit` | `design-audit.md` | Audit existing UI against brand guidelines and design tokens |

### UI/UX Generation Commands

| Command | File | What It Does |
|---------|------|-------------|
| `/project:generate-ui` | `generate-ui.md` | Generate UI component from design spec + brand tokens |
| `/project:generate-page` | `generate-page.md` | Generate full page layout from wireframe/spec |
| `/project:generate-animation` | `generate-animation.md` | Generate motion.dev animation from interaction spec |
| `/project:generate-video` | `generate-video.md` | Generate Remotion video component from storyboard |
| `/project:generate-chart` | `generate-chart.md` | Generate chart/data visualization component |
| `/project:sync-design-tokens` | `sync-design-tokens.md` | Sync brand → Tailwind config → shadcn theme |

### Vault Commands (mirrors docs/skills/)

| Command | File | What It Does |
|---------|------|-------------|
| `/project:vault-submit` | `vault-submit.md` | Submit a document to the vault _inbox/ |
| `/project:vault-review` | `vault-review.md` | Process pending inbox submissions |
| `/project:vault-drift` | `vault-drift.md` | Check for documentation drift |

## Usage

In Claude Code, type `/project:` to see all available commands, then select or type the command name.

## Adding New Commands

1. Create a new `.md` file in this directory
2. Follow the format: frontmatter + instruction body
3. Update this README with the new command entry
4. If the command uses an MCP, document the MCP dependency
