---
name: memory-recall
description: "Search the vault's memory system for information on a topic. Searches across all five cognitive memory layers."
argument-hint: "[question or topic]"
model: sonnet
allowed-tools: Read, Bash, Agent
---

# Memory Recall Command

Search the vault's entire cognitive memory system for relevant information.

## Workflow

### Step 1: Parse Query
Extract the question or topic from `$ARGUMENTS`. If no argument, ask the user what they're looking for.

### Step 2: Execute Recall
Invoke the **recall-agent**:

```
Agent(subagent_type="recall-agent", prompt="Search all memory layers for: $ARGUMENTS. Return findings with sources, confidence, and freshness ratings.")
```

### Step 3: Present Results
Format the recall-agent's findings for the user:
1. **Direct answer** (if one exists)
2. **Supporting evidence** with source file links
3. **Confidence & freshness** ratings
4. **Knowledge gaps** — what's missing
5. **Suggested actions** — research runs or ingestion that could fill gaps
