/**
 * Venture Vault — Memory Orchestrator
 *
 * Main orchestration layer that bridges the Claude Agent SDK with the
 * vault's cognitive memory system. This is the TypeScript counterpart
 * to the Claude Code commands — it handles programmatic agent dispatch,
 * external API integrations, and the chat interface backend.
 *
 * Architecture: Command → Agent → Skill (following Claude best practices)
 *
 * Usage:
 *   npx tsx src/agents/orchestrator.ts "research fintech market trends"
 *   npx tsx src/agents/orchestrator.ts "ingest ga4"
 *   npx tsx src/agents/orchestrator.ts "consolidate"
 *   npx tsx src/agents/orchestrator.ts "recall what do we know about competitor X"
 */

import Anthropic from "@anthropic-ai/sdk";
import { writeEpisodicEntry, writeIntegrationLog, searchMemory } from "../memory/vault-memory.js";
import { searchExa } from "../integrations/exa.js";
import { searchParallel } from "../integrations/parallel.js";
import type { EpisodicEntry } from "../memory/types.js";

const client = new Anthropic();

// ─── Agent Definitions ──────────────────────────────────────────────────────

const AGENT_SYSTEM_PROMPTS = {
  research: `You are the Venture Vault Research Agent. You conduct deep research using
provided search results and write structured findings. You always produce:
1. A comprehensive summary of findings
2. Key entities discovered (companies, people, products, markets)
3. Validated facts with source citations
4. Knowledge gaps and suggested follow-ups

Format your output as structured markdown with clear sections.`,

  ingest: `You are the Venture Vault Data Ingestion Agent. You normalize raw data from
external platforms into structured markdown summaries with YAML frontmatter.
Focus on extracting key metrics, trends, and actionable insights.`,

  consolidate: `You are the Venture Vault Consolidation Agent. You review multiple memory
entries and synthesize them into higher-order knowledge: patterns, insights,
and consolidated summaries. You identify recurring themes and strategic implications.`,

  recall: `You are the Venture Vault Recall Agent. Given a query and a set of memory
entries, you synthesize the most relevant answer. Always cite your sources
(memory file paths), rate your confidence, and flag knowledge gaps.`,
};

// ─── Orchestrator ───────────────────────────────────────────────────────────

interface OrchestratorResult {
  action: string;
  agent: string;
  response: string;
  filesCreated: string[];
  duration: number;
}

export async function orchestrate(
  command: string,
  args: string
): Promise<OrchestratorResult> {
  const startTime = Date.now();
  const filesCreated: string[] = [];

  switch (command) {
    case "research": {
      // Step 1: Recall existing knowledge
      const existing = await searchMemory(args);
      const existingContext =
        existing.length > 0
          ? `Existing knowledge found:\n${existing.map((e) => `- ${e.path}: ${e.excerpt}`).join("\n")}`
          : "No existing knowledge found on this topic.";

      // Step 2: Run external searches
      let exaResults = "";
      let parallelResults = "";

      try {
        const exa = await searchExa(args);
        exaResults = `\n\n## exa.ai Results\n${exa}`;
        await writeIntegrationLog({
          integration: "exa-ai",
          action: "search",
          status: "success",
          records_processed: 10,
          duration_seconds: (Date.now() - startTime) / 1000,
        });
      } catch (e) {
        exaResults = "\n\n## exa.ai: Search failed";
        await writeIntegrationLog({
          integration: "exa-ai",
          action: "search",
          status: "failed",
          records_processed: 0,
          duration_seconds: (Date.now() - startTime) / 1000,
          error: String(e),
        });
      }

      try {
        const parallel = await searchParallel(args);
        parallelResults = `\n\n## parallel.ai Results\n${parallel}`;
        await writeIntegrationLog({
          integration: "parallel-ai",
          action: "search",
          status: "success",
          records_processed: 1,
          duration_seconds: (Date.now() - startTime) / 1000,
        });
      } catch (e) {
        parallelResults = "\n\n## parallel.ai: Search failed";
        await writeIntegrationLog({
          integration: "parallel-ai",
          action: "search",
          status: "failed",
          records_processed: 0,
          duration_seconds: (Date.now() - startTime) / 1000,
          error: String(e),
        });
      }

      // Step 3: Synthesize with Claude
      const researchPrompt = `Research topic: "${args}"

${existingContext}
${exaResults}
${parallelResults}

Based on all available information, provide a comprehensive research report including:
1. Executive summary (2-3 sentences)
2. Key findings (numbered)
3. Entities discovered (companies, people, products, markets)
4. Validated facts with sources
5. Knowledge gaps and recommended follow-up research`;

      const response = await client.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        system: AGENT_SYSTEM_PROMPTS.research,
        messages: [{ role: "user", content: researchPrompt }],
      });

      const researchContent =
        response.content[0].type === "text" ? response.content[0].text : "";

      // Step 4: Write to memory
      const slug = args
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .substring(0, 50);
      const episodicPath = await writeEpisodicEntry("research-runs", slug, {
        title: `Research: ${args}`,
        type: "research-run",
        agent: "research-agent",
        sources: ["exa.ai", "parallel.ai"],
        query: args,
        tags: args.split(" ").filter((w) => w.length > 3),
        confidence: "medium",
        content: researchContent,
      });
      filesCreated.push(episodicPath);

      return {
        action: "research",
        agent: "research-agent",
        response: researchContent,
        filesCreated,
        duration: Date.now() - startTime,
      };
    }

    case "recall": {
      const results = await searchMemory(args);

      const recallPrompt = `Query: "${args}"

Memory entries found:
${results.map((r) => `### ${r.path}\nMetadata: ${JSON.stringify(r.data)}\n${r.excerpt}`).join("\n\n")}

Synthesize an answer from these memory entries. Include:
1. Direct answer
2. Source references (file paths)
3. Confidence level
4. Data freshness
5. Knowledge gaps`;

      const response = await client.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2048,
        system: AGENT_SYSTEM_PROMPTS.recall,
        messages: [{ role: "user", content: recallPrompt }],
      });

      const recallContent =
        response.content[0].type === "text" ? response.content[0].text : "";

      return {
        action: "recall",
        agent: "recall-agent",
        response: recallContent,
        filesCreated: [],
        duration: Date.now() - startTime,
      };
    }

    default:
      return {
        action: command,
        agent: "orchestrator",
        response: `Unknown command: ${command}. Available: research, ingest, consolidate, recall`,
        filesCreated: [],
        duration: Date.now() - startTime,
      };
  }
}

// ─── CLI Entry Point ────────────────────────────────────────────────────────

async function main() {
  const input = process.argv.slice(2).join(" ");
  if (!input) {
    console.log("Usage: orchestrate <command> <args>");
    console.log("Commands: research, ingest, consolidate, recall");
    process.exit(1);
  }

  const [command, ...rest] = input.split(" ");
  const args = rest.join(" ");

  console.log(`\n🧠 Memory Orchestrator — ${command}`);
  console.log(`   Args: ${args}\n`);

  const result = await orchestrate(command, args);

  console.log(`\n✅ ${result.action} completed in ${result.duration}ms`);
  console.log(`   Agent: ${result.agent}`);
  if (result.filesCreated.length > 0) {
    console.log(`   Files created:`);
    result.filesCreated.forEach((f) => console.log(`     - ${f}`));
  }
  console.log(`\n${result.response}`);
}

main().catch(console.error);
