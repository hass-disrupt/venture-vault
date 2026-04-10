---
title: "[Phase Name] — Agent Integration & AI Touchpoints"
status: "template"
version: "1.0"
created: "2026-03-12"
updated: "2026-03-12"
owner: "Agent Lead"
tags: ["phase", "agents", "ai", "integration", "mcp"]
---

# [Phase Name] — Agent Integration & AI Touchpoints

<!-- GUIDANCE: Document how agents (AI assistants) interact with this phase.
Include: which agents are involved, what MCP tools they use, prompt patterns, and fallback behavior.
This ensures agents can assist users and perform operations within this phase's scope. -->

**Phase:** PX
**Agent Framework:** [Claude Agent SDK / AutoGPT / LangChain / other]
**MCP Version:** [e.g., v1.0]
**Updated:** 2026-03-12

## Agent Overview

<!-- GUIDANCE: Which agents interact with this phase? List their names, roles, and responsibilities. -->

| Agent Name | Role | Responsibilities | Agent Folder |
|------------|------|------------------|--------------|
| [Agent Name] | [Role] | [What does this agent do in this phase?] | `12-Team/Agents/[agent-slug]/` |
| [Agent Name] | [Role] | [Responsibilities] | [Folder] |

---

## Agent Touchpoints

<!-- GUIDANCE: Where do agents interact with phase functionality?
Document: trigger/activation, agent capabilities, MCP tools used, expected outcomes. -->

### Touchpoint 1: [Interaction Name]

**Trigger:** [When does this interaction happen? Example: "User asks 'create a new product'"]

**Activation:** [How is the agent activated? Natural language, button, command, automatic?]

**Agent Capability:** [What can the agent do here?]

**MCP Tools Used:**
- [`tool-name`] — [What does it do? Example: "fetch-products — retrieves seller's product list"]
- [`tool-name`] — [Description]

**Prompt Pattern:**

```
System Prompt:
You are [Agent Name], a product management assistant.
The user wants to [task].

Context:
- Current phase: [Phase Name]
- User role: [seller/buyer/admin]
- Available products: [count]

Your job:
1. [Step 1]
2. [Step 2]
3. [Step 3]

If you encounter an error or can't complete the task, explain clearly and suggest alternatives.
```

**Expected Outcome:**
- Success: [What should happen? Example: "Product created and visible on marketplace"]
- Error: [Fallback behavior if something fails]

**Example Interaction:**

```
User: "Create a new product called 'Blue Wireless Headphones' for $79.99"

Agent:
1. Asks user for description, category, images
2. Calls tool: fetch-categories() → returns list
3. User selects category: "Electronics > Audio"
4. Agent calls tool: create-product({
     name: "Blue Wireless Headphones",
     price: 79.99,
     category: "Electronics > Audio",
     ...
   })
5. Confirms: "Product created! View it here: [link]"
```

### Touchpoint 2: [Interaction Name]

[Repeat structure above]

---

## MCP Tool Definitions

<!-- GUIDANCE: For each MCP tool this phase introduces or uses, define it formally. -->

### Tool: [tool-name]

**Description:** [What does this tool do?]

**Category:** [Core / Analytics / Admin / Other]

**Input Parameters:**

```typescript
interface ToolInput {
  // Required parameters
  param1: string;            // Description
  param2: number;            // Description

  // Optional parameters
  param3?: string;           // Description; default: [value]
  filter?: 'active' | 'archived'; // Description
}
```

**Output:**

```typescript
interface ToolOutput {
  success: boolean;
  data: {
    // Return shape
    id: string;
    name: string;
    // ...
  };
  error?: string; // If success === false
}
```

**Usage Example in Prompt:**

```
Call the fetch-products tool:
{
  "seller_id": "user-123",
  "limit": 10,
  "status": "active"
}
```

**Error Handling:**
- **Input Validation Error:** Return clear error message suggesting valid formats
- **Authentication Error:** Provide guidance on re-authentication
- **Timeout:** Retry once, then report to user with timeout message
- **Rate Limited:** Inform user and suggest waiting before retrying

**Rate Limits:** [Requests per minute, if any]

### Tool: [tool-name]

[Repeat structure above]

---

## Agent Knowledge & Context

<!-- GUIDANCE: What information should agents know about this phase to assist effectively? -->

**Product Knowledge:**
- [Key concept 1: definition and scope]
- [Key concept 2: how it relates to user workflows]

**Domain Vocabulary:**
```
inventory_status: active, discontinued, archived
order_status: pending, shipped, delivered, returned, cancelled
user_role: seller, buyer, admin
```

**Business Rules:**
- [Rule 1: e.g., "Sellers can only manage their own inventory"]
- [Rule 2: e.g., "Inventory quantity must be non-negative"]
- [Rule 3: e.g., "Products require at least one image before publishing"]

**Constraints:**
- [Constraint 1: e.g., "API rate limit: 100 requests/min per user"]
- [Constraint 2: e.g., "Max file size for product images: 10MB"]
- [Constraint 3: e.g., "Product descriptions limited to 5000 characters"]

---

## Agent Permissions & Auth

<!-- GUIDANCE: What can agents do on behalf of users? Authentication & authorization. -->

**Authentication Method:** [JWT / OAuth2 / API Key / Agent-specific token]

**User Impersonation:** [Can agents act on behalf of users? How?]

**Scope Limitations:**
- [Scope 1: e.g., "Agents can read any public product, but only write to own"]
- [Scope 2: e.g., "Agents cannot delete orders"]
- [Scope 3: e.g., "Agents cannot access financial/billing data"]

**Approval Workflows:**
- [Action 1: "Create product" — no approval needed]
- [Action 2: "Bulk delete 100+ items" — requires user confirmation]
- [Action 3: "Publish to all regions" — requires explicit approval]

---

## Agent Fallback Behavior

<!-- GUIDANCE: What happens when an agent can't complete a task? How does it degrade gracefully? -->

**Graceful Degradation:**

```
Level 1 (Ideal):    Agent completes task autonomously
                    ↓
Level 2 (Assisted):  Agent performs partial task, asks user for input
                    ↓
Level 3 (Guided):    Agent provides step-by-step instructions
                    ↓
Level 4 (Escalate):  Agent hands off to human support
```

**Escalation Criteria:**
- [Criteria 1: e.g., "3 failed API calls in a row"]
- [Criteria 2: e.g., "Ambiguous user request after 2 clarifications"]
- [Criteria 3: e.g., "Missing critical information after prompting"]

**Handoff Message:**

```
Agent to User:
"I'm having trouble completing this task. Here's what I know:
- [What was attempted]
- [What failed]
- [What information is missing]

You can:
1. [Option A: provide missing info and retry]
2. [Option B: try a different approach]
3. [Option C: contact support at [email]]
```

---

## Agent Learning & Memory

<!-- GUIDANCE: Does the agent retain information across sessions? How? -->

**Memory Type:** [Stateless / Conversation History / Vector Store / Persistent DB]

**What the Agent Remembers:**
- User preferences: [e.g., "Seller prefers bulk import format"]
- Recent actions: [e.g., "Last 10 products created in this session"]
- Context: [e.g., "User is in product creation flow"]

**Memory Lifespan:** [Session only / 24 hours / Persistent]

**Clearing Memory:** [How do users reset agent memory if needed?]

---

## Monitoring & Logging

<!-- GUIDANCE: How do we track agent interactions for debugging and improvement? -->

**Logging:**
- **What:** All agent API calls, MCP tool invocations, user interactions
- **Where:** [Centralized logging service, e.g., Datadog, CloudWatch]
- **Retention:** [e.g., 30 days]

**Metrics to Track:**
- Agent task success rate (%)
- Average time to task completion
- Tool call latency (p50, p95)
- Error rate by tool
- User satisfaction (if surveyed)

**Debugging:**
- Agent state snapshots on error
- Full conversation transcripts (for support)
- MCP tool call traces with input/output

---

## Agent Capabilities by User Role

<!-- GUIDANCE: What can each user role ask agents to do? Matrix of permissions. -->

| Action | Seller | Buyer | Admin |
|--------|--------|-------|-------|
| Create product | Yes | No | Yes |
| Edit own product | Yes | No | Yes |
| Edit other seller's product | No | No | Yes |
| View sales analytics | Yes (own) | No | Yes |
| Manage inventory | Yes (own) | No | Yes |
| Process refund | No | No | Yes |
| Contact support | Yes | Yes | Yes |

---

## Example Agent Workflows

<!-- GUIDANCE: Walk through realistic multi-step agent interactions. -->

### Workflow 1: Bulk Product Import

**User:** "I have a CSV with 50 products I want to upload."

**Agent Actions:**
1. Ask for CSV file
2. Parse file and validate structure
3. Show preview: "First 3 products: [list]"
4. User confirms
5. Agent uploads in batches (10 at a time)
6. Agent reports: "✓ 50 products imported"
7. Agent offers next steps: "Would you like to bulk-update images?"

**Tools Used:**
- `upload-products-bulk`
- `validate-product-schema`
- `get-upload-status`

### Workflow 2: Inventory Troubleshooting

**User:** "Why are my product sales not showing?"

**Agent Actions:**
1. Fetch user's recent orders
2. Check if products are "active" and visible
3. Check if inventory > 0
4. Analyze: "Found issue: 3 products marked 'draft' instead of 'active'"
5. Suggest: "Publish these 3 products?"
6. User confirms
7. Agent publishes and confirms: "✓ Products now visible"

**Tools Used:**
- `fetch-user-products`
- `fetch-user-orders`
- `update-product-status`
- `get-inventory-status`

---

## Future Enhancements

<!-- GUIDANCE: What agent capabilities might be added in future phases? -->

- [Capability 1: e.g., "Automated inventory reorder suggestions based on sales velocity"]
- [Capability 2: e.g., "Multi-language product description generation"]
- [Capability 3: e.g., "Anomaly detection for suspicious orders"]

---

**Related Documents:**
- **12-Team/Agents/** — Agent configurations and identities
- **12-Team/Agents/Skills/** — Available skills and MCP tools
- **CLAUDE.md** — Agent instructions for this vault
- **08-api-contracts.md** — Backend APIs agents use
