/**
 * Chat Handler — API endpoint logic for the Next.js web UI
 *
 * Processes user messages, dispatches to appropriate agents,
 * and streams responses back to the chat interface.
 */

import Anthropic from "@anthropic-ai/sdk";
import { orchestrate } from "../agents/orchestrator.js";
import { searchMemory, getMemoryStats } from "../memory/vault-memory.js";
import { checkIntegrationHealth } from "../integrations/index.js";
import type { ChatMessage, AgentStatus } from "../memory/types.js";

const client = new Anthropic();

// ─── Intent Detection ───────────────────────────────────────────────────────

type Intent =
  | { type: "research"; topic: string }
  | { type: "recall"; query: string }
  | { type: "ingest"; integration: string }
  | { type: "consolidate" }
  | { type: "status" }
  | { type: "build"; context: string }
  | { type: "chat"; message: string };

async function detectIntent(message: string): Promise<Intent> {
  const lower = message.toLowerCase();

  // Direct command patterns
  if (lower.startsWith("/research ") || lower.startsWith("/memory-research ")) {
    return { type: "research", topic: message.replace(/^\/(?:memory-)?research\s+/i, "") };
  }
  if (lower.startsWith("/recall ") || lower.startsWith("/memory-recall ")) {
    return { type: "recall", query: message.replace(/^\/(?:memory-)?recall\s+/i, "") };
  }
  if (lower.startsWith("/ingest") || lower.startsWith("/memory-ingest")) {
    return { type: "ingest", integration: message.replace(/^\/(?:memory-)?ingest\s*/i, "") || "all" };
  }
  if (lower.startsWith("/consolidate") || lower.startsWith("/memory-consolidate")) {
    return { type: "consolidate" };
  }
  if (lower.startsWith("/status") || lower.startsWith("/memory-status")) {
    return { type: "status" };
  }
  if (lower.startsWith("/build") || lower.startsWith("/memory-build")) {
    return { type: "build", context: message.replace(/^\/(?:memory-)?build\s*/i, "") };
  }

  // Natural language intent detection via Claude
  const intentResponse = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 100,
    system: `Classify the user message into one of these intents. Reply with ONLY the JSON.
Intents: research (wants to investigate a topic), recall (asking about something we might know), ingest (wants to pull external data), consolidate (wants to run memory cleanup), status (wants system status), build (wants to onboard/set up the vault), chat (general conversation).
Format: {"type": "intent_name", "topic": "extracted topic or query"}`,
    messages: [{ role: "user", content: message }],
  });

  try {
    const text = intentResponse.content[0].type === "text" ? intentResponse.content[0].text : "{}";
    const parsed = JSON.parse(text);
    switch (parsed.type) {
      case "research":
        return { type: "research", topic: parsed.topic || message };
      case "recall":
        return { type: "recall", query: parsed.topic || message };
      case "ingest":
        return { type: "ingest", integration: parsed.topic || "all" };
      case "consolidate":
        return { type: "consolidate" };
      case "status":
        return { type: "status" };
      case "build":
        return { type: "build", context: parsed.topic || message };
      default:
        return { type: "chat", message };
    }
  } catch {
    return { type: "chat", message };
  }
}

// ─── Chat Handler ───────────────────────────────────────────────────────────

export async function handleChatMessage(
  message: string,
  history: ChatMessage[]
): Promise<{
  response: string;
  agentStatus?: AgentStatus;
  memoryRefs?: string[];
}> {
  const intent = await detectIntent(message);

  switch (intent.type) {
    case "research": {
      const result = await orchestrate("research", intent.topic);
      return {
        response: result.response,
        agentStatus: {
          name: "research-agent",
          status: "completed",
          task: `Research: ${intent.topic}`,
          filesCreated: result.filesCreated,
        },
        memoryRefs: result.filesCreated,
      };
    }

    case "recall": {
      const result = await orchestrate("recall", intent.query);
      return {
        response: result.response,
        agentStatus: {
          name: "recall-agent",
          status: "completed",
          task: `Recall: ${intent.query}`,
        },
      };
    }

    case "status": {
      const stats = await getMemoryStats();
      const health = checkIntegrationHealth();

      const statsTable = stats.stats
        .map((s) => `| ${s.layer} | ${s.entries} | ${s.lastUpdated?.split("T")[0] || "—"} |`)
        .join("\n");

      const healthTable = health
        .map(
          (h) =>
            `| ${h.name} | ${h.configured ? "✅" : "❌"} | ${h.missingVars.length > 0 ? h.missingVars.join(", ") : "—"} |`
        )
        .join("\n");

      return {
        response: `## Memory System Status

### Memory Layers
| Layer | Entries | Last Updated |
|-------|---------|-------------|
${statsTable}

### Integration Health
| Integration | Configured | Missing |
|------------|-----------|---------|
${healthTable}`,
      };
    }

    case "consolidate": {
      const result = await orchestrate("consolidate", "");
      return {
        response: result.response,
        agentStatus: {
          name: "consolidation-agent",
          status: "completed",
          task: "Memory consolidation",
        },
      };
    }

    case "build": {
      return {
        response: `## Let's Build Your Venture Memory

I'll guide you through setting up your venture's cognitive memory system. Tell me about:

1. **What you're building** — your product/service
2. **Who it's for** — your target customers
3. **Your market** — the space you're in
4. **Competitors** — who else is doing this
5. **Current stage** — where you are now

As you share, I'll dispatch research agents to start filling in the vault with market intelligence, competitor profiles, and customer insights.

Start with whatever feels most natural — there's no wrong order.`,
      };
    }

    default: {
      // General chat — use Claude with memory context
      const recentMemory = await searchMemory(message, ["semantic", "long-term"]);
      const memoryContext =
        recentMemory.length > 0
          ? `\n\nRelevant vault knowledge:\n${recentMemory.slice(0, 5).map((m) => `- ${m.path}: ${m.excerpt}`).join("\n")}`
          : "";

      const response = await client.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2048,
        system: `You are the Venture Vault assistant. You help users build and navigate their venture's cognitive memory system. You have access to a five-layer memory system (short-term, episodic, long-term, semantic, procedural) plus analytics and customer data.${memoryContext}`,
        messages: history
          .slice(-10)
          .map((m) => ({ role: m.role as "user" | "assistant", content: m.content }))
          .concat([{ role: "user", content: message }]),
      });

      const text = response.content[0].type === "text" ? response.content[0].text : "";
      return {
        response: text,
        memoryRefs: recentMemory.map((m) => m.path),
      };
    }
  }
}
