---
name: memory-research
description: "Instructions for conducting research and writing findings to the vault's cognitive memory system. Preloaded into the research-agent."
user-invocable: false
---

# Memory Research Skill

Domain knowledge for conducting research within the Venture Vault memory system.

## Research Sources

### exa.ai (Semantic Search)
- **Endpoint**: `https://api.exa.ai/search`
- **Method**: POST
- **Headers**: `x-api-key: $EXA_API_KEY`, `Content-Type: application/json`
- **Body**:
```json
{
  "query": "your search query",
  "type": "neural",
  "numResults": 10,
  "contents": {
    "text": true,
    "highlights": true
  }
}
```
- Use `type: "neural"` for conceptual/semantic searches
- Use `type: "keyword"` for exact-match searches
- Use `type: "auto"` when unsure

### parallel.ai (Deep Research)
- Use via the existing `/project:research-*` commands when available
- For direct API access, check `_memory/_config/memory-config.yaml` for configuration

### Web Search
- Use `WebSearch` tool for broad web searches
- Use `WebFetch` for fetching specific URLs found in search results

## Output Protocol

### 1. Episodic Record (REQUIRED)

Every research run MUST create a file at:
`_memory/episodic/research-runs/YYYY-MM-DD-HHmm-slug.md`

Use the current date/time. The slug should be a kebab-case summary of the topic.

```yaml
---
title: "[Descriptive title of research]"
type: research-run
date: 2026-03-24T14:30:00Z
duration: Xm
agent: research-agent
sources: [exa.ai, parallel.ai, web]
query: "[The original query]"
tags: [relevant, tags, here]
confidence: high | medium | low
entities_created: []
facts_logged: 0
related: []
---

## Summary
[2-3 sentence executive summary]

## Research Query
[What was asked and why]

## Methodology
[Which sources were used and how]

## Findings

### Finding 1: [Title]
[Details with source citations]

### Finding 2: [Title]
[Details with source citations]

## Key Data Points
- Data point 1 (Source: [url])
- Data point 2 (Source: [url])

## Entities Discovered
- [Entity Name] — [brief description]

## Sources
1. [Title](url) — [brief description of source]
2. [Title](url) — [brief description of source]

## Knowledge Gaps
- [What couldn't be found]
- [What needs deeper investigation]
```

### 2. Entity Extraction

For each significant entity (person, company, product, market) discovered, create or update a file at:
`_memory/semantic/entities/entity-slug.md`

```yaml
---
title: "[Entity Name]"
type: entity
entity_type: person | company | product | market | technology
created: 2026-03-24
updated: 2026-03-24
sources: [research-run-file-path]
tags: []
---

## Overview
[Brief description]

## Key Facts
- Fact 1
- Fact 2

## Relationships
- [Relationship type]: [Related entity]

## Sources
- [Where this information came from]
```

### 3. Fact Logging

For validated, citable facts, create entries at:
`_memory/semantic/facts/YYYY-MM-DD-fact-slug.md`

```yaml
---
title: "[Fact statement]"
type: fact
date: 2026-03-24
confidence: high | medium | low
source_url: "[primary source URL]"
source_type: official | research | news | estimate
verified: true | false
tags: []
---

[The fact with full context and citation]
```

## Quality Checklist

Before completing a research run, verify:
- [ ] Episodic record created with all required frontmatter
- [ ] All sources cited with URLs
- [ ] Confidence level assessed honestly
- [ ] Entities extracted and filed
- [ ] Key facts logged separately
- [ ] Knowledge gaps documented
- [ ] Tags are descriptive and consistent
