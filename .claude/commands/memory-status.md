---
name: memory-status
description: "Show the current status of the vault's cognitive memory system — entry counts, integration health, last consolidation."
model: haiku
allowed-tools: Read, Bash
---

# Memory Status Command

Display the current health and statistics of the vault's cognitive memory system.

## Workflow

### Step 1: Count Entries
Count files in each memory layer:
```bash
find _memory/short-term -name "*.md" | wc -l
find _memory/episodic -name "*.md" | wc -l
find _memory/long-term -name "*.md" | wc -l
find _memory/semantic -name "*.md" | wc -l
find _memory/procedural -name "*.md" | wc -l
find _memory/analytics -name "*.md" | wc -l
find _memory/customers -name "*.md" | wc -l
```

### Step 2: Check Integration Status
Read `_memory/_config/memory-config.yaml` and check which integrations are enabled. For each enabled integration, find the most recent log entry in `_memory/integrations/_logs/`.

### Step 3: Check Consolidation Status
Read `_memory/_index/MEMORY-INDEX.md` for last consolidation date and recommend if one is due.

### Step 4: Present Dashboard

Format as a clean dashboard:

```
╔══════════════════════════════════════════════╗
║         VENTURE VAULT MEMORY STATUS          ║
╠══════════════════════════════════════════════╣
║ Layer          │ Entries │ Last Updated       ║
║ Short-Term     │    X    │ YYYY-MM-DD         ║
║ Episodic       │    X    │ YYYY-MM-DD         ║
║ Long-Term      │    X    │ YYYY-MM-DD         ║
║ Semantic       │    X    │ YYYY-MM-DD         ║
║ Procedural     │    X    │ YYYY-MM-DD         ║
╠══════════════════════════════════════════════╣
║ Data Sources   │ Records │ Last Sync          ║
║ Analytics      │    X    │ YYYY-MM-DD         ║
║ Customers      │    X    │ YYYY-MM-DD         ║
╠══════════════════════════════════════════════╣
║ Last Consolidation: YYYY-MM-DD               ║
║ Consolidation Due: Yes/No                    ║
╚══════════════════════════════════════════════╝
```
