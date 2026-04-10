---
name: memory-consolidate
description: "Instructions for the memory consolidation process. Preloaded into the consolidation-agent."
user-invocable: false
---

# Memory Consolidate Skill

Domain knowledge for the memory consolidation cycle — promoting episodic memories to long-term structured knowledge.

## Consolidation Triggers

Run consolidation when:
- 5+ new episodic entries since last consolidation
- 7+ days since last consolidation
- User explicitly requests via `/memory-consolidate`
- After a major research build session

## Step-by-Step Process

### 1. Read the Index
Read `_memory/_index/MEMORY-INDEX.md` to find the last consolidation date.

### 2. Gather New Episodic Entries
List all `.md` files in `_memory/episodic/` (all subdirectories) modified since last consolidation:
```bash
find _memory/episodic -name "*.md" -newer _memory/_index/MEMORY-INDEX.md
```

### 3. Cluster by Topic
Read each episodic entry and group by:
- **Tags** — entries with overlapping tags
- **Entities** — entries mentioning the same companies, people, markets
- **Type** — research-runs together, decisions together, events together

### 4. For Each Cluster, Synthesize

**Pattern Discovery** → Write to `_memory/long-term/patterns/YYYY-MM-DD-pattern-slug.md`:
```yaml
---
title: "[Pattern Name]"
type: pattern
date: 2026-03-24
confidence: high | medium | low
source_count: [number of episodic entries this is based on]
source_entries: [list of episodic file paths]
tags: []
---

## Pattern
[Description of the recurring pattern]

## Evidence
[Summary of supporting episodic entries]

## Implications
[What this pattern means for the venture]
```

**Insight Extraction** → Write to `_memory/long-term/insights/YYYY-MM-DD-insight-slug.md`:
```yaml
---
title: "[Insight]"
type: insight
date: 2026-03-24
confidence: high | medium | low
source_entries: []
tags: []
---

## Insight
[The strategic insight]

## Supporting Evidence
[Links to episodic entries]

## Recommended Actions
[What should be done with this insight]
```

**Knowledge Consolidation** → Write to `_memory/long-term/consolidated/YYYY-MM-DD-topic-slug.md`:
```yaml
---
title: "[Topic] — Consolidated Knowledge"
type: consolidated
date: 2026-03-24
covers_period: "YYYY-MM-DD to YYYY-MM-DD"
source_entries: []
tags: []
---

## Overview
[Comprehensive summary of everything known about this topic]

## Key Points
[Bullet points of validated knowledge]

## Timeline
[Chronological development of this topic based on episodic entries]

## Open Questions
[What remains unknown]
```

### 5. Update Semantic Layer

**New entities** → create/update in `_memory/semantic/entities/`
**New relationships** → create/update in `_memory/semantic/relationships/`
**New facts** → create in `_memory/semantic/facts/`

For relationships:
```yaml
---
title: "[Entity A] [relationship] [Entity B]"
type: relationship
relationship_type: competitor-of | partner-with | acquired-by | etc.
entity_a: "[Entity A]"
entity_b: "[Entity B]"
date_discovered: 2026-03-24
confidence: high | medium | low
source: "[episodic entry path]"
---

[Context and details about this relationship]
```

### 6. Learn Procedures

If episodic entries show a workflow that produced good results:
```yaml
---
title: "[Workflow Name]"
type: workflow
date_learned: 2026-03-24
success_count: [times this worked]
source_entries: []
tags: []
---

## When to Use
[Trigger conditions]

## Steps
1. [Step 1]
2. [Step 2]
...

## Expected Outcome
[What this workflow produces]

## Notes
[Gotchas, variations, tips]
```

### 7. Update Index

Rewrite `_memory/_index/MEMORY-INDEX.md` with updated:
- Entry counts per layer
- Last consolidation date (today)
- Recent entries list
- Entity registry
- Integration status

### 8. Write Consolidation Log

Create `_memory/episodic/events/YYYY-MM-DD-HHmm-consolidation-run.md`:
```yaml
---
title: "Consolidation Run — [Date]"
type: event
date: 2026-03-24T00:00:00Z
agent: consolidation-agent
tags: [consolidation, maintenance]
---

## Results
- Episodic entries reviewed: X
- Patterns discovered: X
- Insights created: X
- Entities updated: X
- Procedures learned: X
- Items archived: X
```
