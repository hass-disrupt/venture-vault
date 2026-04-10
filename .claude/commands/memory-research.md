---
name: memory-research
description: "Research a topic and store findings in the vault's cognitive memory system. Uses exa.ai and parallel.ai for deep search."
argument-hint: "[topic to research]"
model: opus
allowed-tools: Read, Write, Edit, Bash, WebFetch, WebSearch, Agent
---

# Memory Research Command

Orchestrate a research workflow using the vault's cognitive memory system.

## Workflow

### Step 1: Understand the Query
Parse the user's research topic from `$ARGUMENTS`. If no argument provided, ask what they'd like to research.

### Step 2: Check Existing Knowledge
Invoke the **recall-agent** first to check what we already know:

```
Agent(subagent_type="recall-agent", prompt="Search all memory layers for existing knowledge about: $ARGUMENTS")
```

Present existing knowledge to the user and ask if they want to:
- a) Deepen existing research
- b) Start fresh
- c) Research a specific angle

### Step 3: Execute Research
Invoke the **research-agent** with the refined query:

```
Agent(subagent_type="research-agent", prompt="Research the following topic and write all findings to the memory system: $ARGUMENTS. Focus on: [specific angles based on user's choice]")
```

### Step 4: Report Results
After the research-agent completes, summarize:
1. What was discovered (key findings)
2. What files were created (episodic records, entities, facts)
3. What confidence level the findings have
4. Suggested follow-up research

### Step 5: Update Short-Term
Write a session summary to `_memory/short-term/sessions/` capturing this research session's context.
