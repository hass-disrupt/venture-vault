---
name: memory-consolidate
description: "Run the memory consolidation cycle — promotes episodic memories to long-term, extracts patterns, updates semantic layer."
model: opus
allowed-tools: Read, Write, Edit, Bash, Agent
---

# Memory Consolidate Command

Run the vault's memory consolidation cycle. Like the brain's sleep cycle, this reviews recent memories and promotes them to structured long-term knowledge.

## Workflow

### Step 1: Pre-flight Check
Read `_memory/_index/MEMORY-INDEX.md` to check:
- When was the last consolidation?
- How many new episodic entries exist?
- Current statistics per layer

### Step 2: Execute Consolidation
Invoke the **consolidation-agent**:

```
Agent(subagent_type="consolidation-agent", prompt="Run a full consolidation cycle. Review all episodic entries since the last consolidation, extract patterns, update long-term and semantic memory, learn any new procedures, and update the memory index.")
```

### Step 3: Report Results
Present the consolidation summary:
1. Episodic entries reviewed
2. Patterns discovered
3. Insights created
4. Entities added/updated
5. Procedures learned
6. Items archived
7. Updated memory statistics
