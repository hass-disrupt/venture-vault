---
name: memory-ingest
description: "Ingest data from external integrations (GA4, CRM, CDP, CX) into the vault memory system."
argument-hint: "[integration name or 'all']"
model: sonnet
allowed-tools: Read, Write, Edit, Bash, WebFetch, Agent
---

# Memory Ingest Command

Orchestrate data ingestion from external platforms into the vault's memory system.

## Workflow

### Step 1: Check Configuration
Read `_memory/_config/memory-config.yaml` to see which integrations are enabled and their settings.

### Step 2: Determine Scope
Parse `$ARGUMENTS` to determine which integration(s) to run:
- Specific name (e.g., "ga4", "hubspot") → run that integration only
- "all" → run all enabled integrations
- No argument → show available integrations and ask

### Step 3: Verify Credentials
For each integration to run, check if the required environment variables are set:
```bash
echo $EXA_API_KEY $GA4_CREDENTIALS $HUBSPOT_API_KEY # etc.
```

Report any missing credentials.

### Step 4: Execute Ingestion
Invoke the **ingest-agent** for each integration:

```
Agent(subagent_type="ingest-agent", prompt="Ingest data from [integration]. Config is in _memory/_config/memory-config.yaml. Write data to the correct memory locations and log the run.")
```

### Step 5: Report Results
Summarize:
1. Which integrations were processed
2. Records ingested per integration
3. Any errors or partial results
4. Snapshot files created
5. Next recommended ingestion time
