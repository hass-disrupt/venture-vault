---
name: memory-build
description: "Interactive chat command to start building out the venture vault memory. Guides you through explaining your venture and kicks off research agents to populate memory."
model: opus
allowed-tools: Read, Write, Edit, Bash, WebFetch, WebSearch, Agent
---

# Memory Build Command

The onboarding command for the memory system. Start a conversation about your venture and watch agents build out the vault's cognitive memory in real-time.

## Workflow

### Step 1: Welcome & Context
Welcome the user and explain the memory building process:

"I'm going to help you build out your venture's cognitive memory. Tell me about your venture — what you're building, who it's for, your market, your competitors, and any other context. As you talk, I'll dispatch research agents to start filling in the memory system."

### Step 2: Gather Venture Context
Through conversation, gather:
- **Problem**: What problem are you solving?
- **Solution**: What's your approach?
- **Market**: What market are you in?
- **Customers**: Who are your target customers?
- **Competitors**: Who else is in this space?
- **Stage**: What stage is the venture at?
- **Goals**: What are your current priorities?

Write each piece of context to `_memory/short-term/working-context/venture-context.md` as a living document.

### Step 3: Dispatch Research Agents (Parallel)
Based on gathered context, launch research agents in parallel:

1. **Market Research**:
```
Agent(subagent_type="research-agent", prompt="Research the [market] market. Focus on TAM/SAM/SOM, growth trends, key players, and recent developments. Write to memory system.")
```

2. **Competitor Analysis**:
```
Agent(subagent_type="research-agent", prompt="Research competitors: [competitor list]. Analyze their products, pricing, positioning, strengths, and weaknesses. Write to memory system.")
```

3. **Customer Intelligence**:
```
Agent(subagent_type="research-agent", prompt="Research the target customer profile: [customer description]. Understand their pain points, buying behavior, and decision criteria. Write to memory system.")
```

4. **Technology Landscape**:
```
Agent(subagent_type="research-agent", prompt="Research the technology landscape for [solution area]. Current solutions, emerging tech, and infrastructure trends. Write to memory system.")
```

### Step 4: Progress Updates
As agents complete, report findings in real-time:
- "Market research complete — found X key insights..."
- "Identified Y competitors with detailed profiles..."
- "Customer analysis revealed Z pain points..."

### Step 5: Consolidation
After all research agents complete, run a consolidation:
```
Agent(subagent_type="consolidation-agent", prompt="Consolidate all research findings from today's memory build session. Create entities, extract patterns, and update the memory index.")
```

### Step 6: Summary & Next Steps
Present a summary of what was built:
1. Memory entries created (by layer)
2. Key findings
3. Knowledge gaps identified
4. Recommended next steps (more research, data ingestion, etc.)

Suggest connecting integrations for ongoing intelligence:
- "Connect GA4 for traffic data"
- "Connect HubSpot for CRM data"
- "Set up scheduled research runs"
