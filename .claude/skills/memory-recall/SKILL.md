---
name: memory-recall
description: "Instructions for searching across all memory layers. Preloaded into the recall-agent."
user-invocable: false
---

# Memory Recall Skill

Domain knowledge for searching the vault's five-layer cognitive memory system.

## Search Priority Order

Always search in this order (most authoritative first):

1. **Semantic** (`_memory/semantic/`) — validated facts, entities, relationships
2. **Long-Term** (`_memory/long-term/`) — consolidated insights, patterns, knowledge
3. **Episodic** (`_memory/episodic/`) — raw research runs, decisions, events
4. **Procedural** (`_memory/procedural/`) — workflows, playbooks, recipes
5. **Short-Term** (`_memory/short-term/`) — current session context
6. **Analytics** (`_memory/analytics/`) — traffic, conversions, funnels
7. **Customers** (`_memory/customers/`) — profiles, segments, feedback

## Search Techniques

### 1. Keyword Search
```bash
grep -rl "search term" _memory/ --include="*.md"
```

### 2. Tag Search
```bash
grep -rl "tags:.*search-term" _memory/ --include="*.md"
```

### 3. Entity Lookup
```bash
ls _memory/semantic/entities/ | grep -i "entity-name"
```

### 4. Date-Range Search
```bash
find _memory/episodic -name "2026-03-*" -type f
```

### 5. Type-Specific Search
```bash
grep -rl "type: research-run" _memory/episodic/ --include="*.md"
```

### 6. Full-Text with Context
```bash
grep -r "search term" _memory/ --include="*.md" -l -B2 -A2
```

## Response Template

```markdown
## Recall Results for: "[query]"

### Answer
[Direct answer if one can be formed]

### Sources Found

#### From Semantic Memory (highest authority)
- **[File]**: [relevant excerpt]

#### From Long-Term Memory
- **[File]**: [relevant excerpt]

#### From Episodic Memory
- **[File]**: [relevant excerpt]

### Confidence: [high/medium/low]
[Explanation of confidence level]

### Data Freshness
- Most recent source: [date]
- Oldest source: [date]

### Knowledge Gaps
- [What couldn't be found]
- [Suggested: run `/memory-research [topic]` to fill gap]
```

## Conflict Resolution

When memories disagree:
1. Semantic memory wins over all others (it's been validated)
2. More recent entries win over older ones
3. Higher confidence wins over lower
4. Multiple corroborating sources win over single source
5. **Always flag the conflict** to the user with both versions
