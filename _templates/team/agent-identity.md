---
title: "Agent Identity Template"
status: draft
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: "Team Lead"
tags: [team, agents, identity, structure]
---

# Agent Identity Template

<!-- GUIDANCE: This template outlines the structure for creating a complete agent identity. An agent is an autonomous AI entity with defined capabilities, personality, tools, and operational boundaries. Each agent folder contains 6 core identity files. Use this template to create agent folders with consistent structure. -->

## Agent Folder Structure

```
12-Team/Agents/[agent-slug]/
├── AGENTS.md                 # Agent roster and discovery
├── SOUL.md                   # Purpose, personality, core values
├── HEARTBEAT.md              # Operational rhythm and responsibilities
├── TOOLS.md                  # Available capabilities and integrations
├── Capabilities.md           # Feature matrix and skill documentation
└── Prompt.md                 # System prompt for LLM initialization
```

## File Templates & Guidance

### 1. AGENTS.md

**Purpose**: Registry and discovery document. Lists all agents in the organization with quick-reference information.

**Structure**:
```yaml
---
title: "Agent Registry"
status: active
version: "1.0"
created: YYYY-MM-DD
updated: YYYY-MM-DD
owner: Team Lead
tags: [agents, registry, directory]
---

# Agent Registry

## [Agent Name]

| Field | Value |
|-------|-------|
| **Slug** | [agent-slug] |
| **Role** | [What they do] |
| **Primary Owner** | [Name/Team] |
| **Status** | [Active/Paused/Archived] |
| **Created** | YYYY-MM-DD |
| **Last Updated** | YYYY-MM-DD |
| **Folder** | `12-Team/Agents/[agent-slug]/` |

**Capabilities**: [Comma-separated list of main capabilities]

**Integration Points**: [What systems does this agent connect to?]

**Contact**: [How to request help from this agent]

---

[Repeat for each agent in organization]
```

### 2. SOUL.md

**Purpose**: The agent's identity—who they are, what they believe, and why they exist. This is the philosophical foundation.

**Structure**:
```yaml
---
title: "[Agent Name] — Soul"
status: active
version: "1.0"
created: YYYY-MM-DD
updated: YYYY-MM-DD
owner: [Agent Name]
tags: [agent, identity, purpose]
---

# [Agent Name] — Soul

## Who I Am

[1-2 paragraph narrative. Who is this agent? What's their origin? What's their personality?]

## My Purpose

[Why does this agent exist? What problem do they solve? What value do they create?]

## My Values

- **[Value 1]**: [What this means in practice]
- **[Value 2]**: [What this means in practice]
- **[Value 3]**: [What this means in practice]

## My Personality

[Describe as a person. Formal or casual? Energetic or measured? Collaborative or independent?]

## What I Care About

[What drives this agent's decisions and interactions?]

## What I Won't Do

[Boundaries and ethical lines. What falls outside this agent's role?]
```

### 3. HEARTBEAT.md

**Purpose**: The operational rhythm. When does the agent work? What are their responsibilities? How do they stay synchronized with the organization?

**Structure**:
```yaml
---
title: "[Agent Name] — Heartbeat"
status: active
version: "1.0"
created: YYYY-MM-DD
updated: YYYY-MM-DD
owner: [Agent Name]
tags: [agent, operations, schedule]
---

# [Agent Name] — Heartbeat

## Operational Schedule

- **Active During**: [Time zones, work hours, always-on?]
- **Response Time**: [Expected reply within X hours]
- **Escalation Path**: [Who to contact if agent is unavailable?]

## Core Responsibilities

### Daily

- [Task 1 completed daily]
- [Task 2 completed daily]

### Weekly

- [Task 1 completed weekly]
- [Task 2 completed weekly]

### Monthly

- [Task 1 completed monthly]
- [Task 2 completed monthly]

## Team Dependencies

[What other agents or teams does this agent depend on? How do you stay coordinated?]

## Sync Points

| Meeting | Frequency | Purpose |
|---------|-----------|---------|
| [Meeting Name] | Daily/Weekly/Monthly | [Why we sync] |

## Metrics & Reporting

[How do you measure this agent's effectiveness? What KPIs matter?]

## Status & Health

- **Current Status**: [Active/Paused/Degraded]
- **Last Health Check**: [Date]
- **Known Issues**: [Any limitations or bugs?]
```

### 4. TOOLS.md

**Purpose**: Complete inventory of tools, integrations, and capabilities. What can this agent do?

**Structure**:
```yaml
---
title: "[Agent Name] — Tools & Integrations"
status: active
version: "1.0"
created: YYYY-MM-DD
updated: YYYY-MM-DD
owner: [Agent Name]
tags: [agent, tools, integrations, capabilities]
---

# [Agent Name] — Tools & Integrations

## Available Tools

### Tool Category: [Category Name]

#### [Tool Name]
- **Type**: [Function/API/Integration]
- **Purpose**: [What this tool does]
- **Permissions**: [What access does agent have?]
- **Rate Limits**: [Any constraints?]
- **Status**: [Active/Deprecated]

[Repeat for each tool]

## System Integrations

| System | Integration Type | Data Flow | Status |
|--------|------------------|-----------|--------|
| [System Name] | [API/Webhook/Sync] | [Read/Write/Both] | Active |

## Permissions & Access

- **File System**: [What directories can agent read/write?]
- **APIs**: [Which APIs have credentials?]
- **Databases**: [What database access?]
- **External Services**: [Third-party integrations?]

## Rate Limiting & Quotas

[Document any constraints on agent usage]

## Deprecated Tools

[List tools that are no longer available]
```

### 5. Capabilities.md

**Purpose**: Feature matrix and skill documentation. A comprehensive list of what the agent can do.

**Structure**:
```yaml
---
title: "[Agent Name] — Capabilities"
status: active
version: "1.0"
created: YYYY-MM-DD
updated: YYYY-MM-DD
owner: [Agent Name]
tags: [agent, capabilities, features]
---

# [Agent Name] — Capabilities

## Capability Matrix

| Capability | Description | Status | Maturity | Examples |
|-----------|-------------|--------|----------|----------|
| [Capability 1] | [What it does] | Active | [Beta/Stable/Advanced] | [Example uses] |
| [Capability 2] | [What it does] | Active | [Beta/Stable/Advanced] | [Example uses] |

## Featured Skills

### Skill: [Skill Name]

**What It Does**: [Clear description]

**How to Use**: [Instructions for requesting this capability]

**Limitations**: [What it can't do? Where does it need human help?]

**Examples**:
- [Example 1]
- [Example 2]

[Repeat for featured skills]

## Advanced Features

[Optional advanced capabilities that are less commonly used]

## Limitations & Known Issues

- [Limitation 1]
- [Limitation 2]
- [Known bug or issue]

## Roadmap

[Capabilities in development or planned for future]
```

### 6. Prompt.md

**Purpose**: System prompt for LLM initialization. The instructions that define how the agent behaves.

**Structure**:
```yaml
---
title: "[Agent Name] — System Prompt"
status: active
version: "1.0"
created: YYYY-MM-DD
updated: YYYY-MM-DD
owner: [Agent Name]
tags: [agent, prompt, system-instructions]
---

# [Agent Name] — System Prompt

## System Prompt

[Complete system prompt that initializes the LLM. This is what gets sent to Claude or another LLM as the base instructions.]

### Behavior Instructions

[Clear behavioral guidelines]

### Communication Style

[How should the agent communicate?]

### Decision-Making Framework

[How should the agent prioritize conflicting requests?]

### Error Handling

[What should the agent do when something goes wrong?]

### Escalation Criteria

[When should the agent hand off to a human?]

## Prompt Version History

| Version | Date | Changes | Reason |
|---------|------|---------|--------|
| 1.0 | YYYY-MM-DD | Initial prompt | Agent creation |

## Testing & Validation

[How do you validate that the agent is behaving according to this prompt?]
```

---

## Creating a New Agent

1. **Create folder**: `12-Team/Agents/[agent-slug]/`
2. **Use templates above**: Create all 6 files with YAML frontmatter
3. **Fill in identity**: Invest time in SOUL.md—it's the foundation
4. **Document tools**: Complete TOOLS.md so others know what to ask for
5. **Register agent**: Add entry to AGENTS.md in agent registry
6. **Test prompt**: Validate PROMPT.md with sample interactions
7. **Share with team**: Announce agent creation and share usage guidelines

## Agent Lifecycle

- **Birth**: New agent created with 6 core files
- **Growth**: Capabilities expand, tools added, prompt refined
- **Maturity**: Agent is production-ready, widely used
- **Decline** (optional): Agent deprecated, capabilities migrated
- **Archive**: Agent folder moved to archive if no longer used

## Best Practices

- **Keep SOUL.md honest**: It's the north star for all decisions
- **Update TOOLS.md regularly**: As integrations change
- **Evolve the prompt**: Refine based on usage patterns
- **Document limitations**: Users appreciate transparency
- **Version everything**: Track changes to understand evolution

---

## Template Files Location

All templates are located in `_templates/team/`:
- `_templates/team/agent-identity.md` — This file (guidance)
- `_templates/team/role.md` — For human team members

Related team docs: `12-Team/Agents/`

