/**
 * Research Runner — Standalone research agent execution
 *
 * Runs a deep research workflow:
 *   1. Check existing memory for prior knowledge
 *   2. Search exa.ai (semantic web search)
 *   3. Search parallel.ai (deep research synthesis)
 *   4. Synthesize findings with Claude
 *   5. Write episodic memory + extract entities + log facts
 *   6. Log all API calls
 *
 * Usage:
 *   npx tsx src/agents/research-runner.ts "fintech market trends 2026"
 *   npx tsx src/agents/research-runner.ts --depth deep --focus market "AI in healthcare"
 */

import Anthropic from "@anthropic-ai/sdk";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { format } from "date-fns";
import {
  searchMemory,
  writeEpisodicEntry,
  writeEntity,
  writeIntegrationLog,
  memoryPath,
  timestampSlug,
} from "../memory/vault-memory.js";
import { searchExa } from "../integrations/exa.js";
import { searchParallel } from "../integrations/parallel.js";

const client = new Anthropic();

interface ResearchConfig {
  topic: string;
  depth: "quick" | "standard" | "deep";
  focus: "market" | "competitor" | "technology" | "trend" | "general";
  maxSources: number;
}

function parseArgs(): ResearchConfig {
  const args = process.argv.slice(2);
  const config: ResearchConfig = {
    topic: "",
    depth: "standard",
    focus: "general",
    maxSources: 10,
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--depth" && args[i + 1]) {
      config.depth = args[++i] as ResearchConfig["depth"];
    } else if (args[i] === "--focus" && args[i + 1]) {
      config.focus = args[++i] as ResearchConfig["focus"];
    } else if (args[i] === "--max-sources" && args[i + 1]) {
      config.maxSources = parseInt(args[++i], 10);
    } else {
      config.topic += (config.topic ? " " : "") + args[i];
    }
  }

  return config;
}

async function runResearch(config: ResearchConfig) {
  const startTime = Date.now();
  const runId = format(new Date(), "yyyy-MM-dd-HHmm");

  console.log(`\n🔬 Research Runner — ${runId}`);
  console.log(`   Topic: ${config.topic}`);
  console.log(`   Depth: ${config.depth} | Focus: ${config.focus}`);
  console.log(`   Max sources: ${config.maxSources}\n`);

  // ── Step 1: Check existing memory ──────────────────────────────────────

  console.log("📚 Step 1/6: Checking existing memory...");
  const existingKnowledge = await searchMemory(config.topic, [
    "semantic",
    "long-term",
    "episodic",
  ]);
  const priorContext =
    existingKnowledge.length > 0
      ? existingKnowledge
          .slice(0, 5)
          .map((e) => `- **${e.path}**: ${e.excerpt}`)
          .join("\n")
      : "No prior knowledge found on this topic.";

  console.log(`   Found ${existingKnowledge.length} existing entries.\n`);

  // ── Step 2: exa.ai search ─────────────────────────────────────────────

  console.log("🌐 Step 2/6: Searching exa.ai...");
  let exaResults = "";
  const exaStart = Date.now();
  try {
    exaResults = await searchExa(config.topic, {
      numResults: config.maxSources,
      type: "auto",
    });
    console.log(`   ✅ exa.ai returned results (${Date.now() - exaStart}ms)\n`);

    await writeIntegrationLog({
      integration: "exa-ai",
      action: "search",
      status: "success",
      records_processed: config.maxSources,
      duration_seconds: (Date.now() - exaStart) / 1000,
    });
  } catch (error) {
    console.log(`   ❌ exa.ai failed: ${error}\n`);
    await writeIntegrationLog({
      integration: "exa-ai",
      action: "search",
      status: "failed",
      records_processed: 0,
      duration_seconds: (Date.now() - exaStart) / 1000,
      error: String(error),
    });
  }

  // ── Step 3: parallel.ai search ────────────────────────────────────────

  console.log("🧠 Step 3/6: Searching parallel.ai...");
  let parallelResults = "";
  const parallelStart = Date.now();
  try {
    parallelResults = await searchParallel(config.topic, {
      depth: config.depth,
      focus: config.focus,
    });
    console.log(`   ✅ parallel.ai returned results (${Date.now() - parallelStart}ms)\n`);

    await writeIntegrationLog({
      integration: "parallel-ai",
      action: "search",
      status: "success",
      records_processed: 1,
      duration_seconds: (Date.now() - parallelStart) / 1000,
    });
  } catch (error) {
    console.log(`   ❌ parallel.ai failed: ${error}\n`);
    await writeIntegrationLog({
      integration: "parallel-ai",
      action: "search",
      status: "failed",
      records_processed: 0,
      duration_seconds: (Date.now() - parallelStart) / 1000,
      error: String(error),
    });
  }

  // ── Step 4: Synthesize with Claude ────────────────────────────────────

  console.log("🤖 Step 4/6: Synthesizing with Claude...");

  const synthesisPrompt = `You are the Venture Vault Research Agent performing a ${config.depth} research run.

## Research Query
"${config.topic}"
Focus: ${config.focus}

## Prior Knowledge from Memory
${priorContext}

## exa.ai Search Results
${exaResults || "No results available."}

## parallel.ai Research Results
${parallelResults || "No results available."}

## Your Task

Produce a comprehensive research report with these exact sections:

### Executive Summary
2-3 sentences summarizing the key findings.

### Key Findings
Numbered list of the most important findings with source citations.

### Entities Discovered
For each entity (company, person, product, market, technology), provide:
- Name
- Type (company/person/product/market/technology)
- Brief description
- Why it matters

Format as a YAML block:
\`\`\`yaml
entities:
  - name: "Entity Name"
    type: company
    description: "Brief description"
    relevance: "Why it matters to this research"
\`\`\`

### Validated Facts
Numbered list of specific, citable facts with source URLs.

### Market/Competitive Dynamics
Analysis of the competitive landscape, market forces, and dynamics.

### Knowledge Gaps
What couldn't be determined from available sources — recommended follow-up research.

### Strategic Implications
How these findings might affect venture strategy and decisions.`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 8192,
    temperature: 0.2,
    messages: [{ role: "user", content: synthesisPrompt }],
  });

  const synthesis =
    response.content[0].type === "text" ? response.content[0].text : "";
  console.log(`   ✅ Synthesis complete.\n`);

  // ── Step 5: Write to memory ───────────────────────────────────────────

  console.log("💾 Step 5/6: Writing to memory layers...");

  const slug = config.topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .substring(0, 50);

  // Write episodic entry
  const episodicPath = await writeEpisodicEntry("research-runs", slug, {
    title: `Research: ${config.topic}`,
    type: "research-run",
    duration: `${Math.round((Date.now() - startTime) / 1000)}s`,
    agent: "research-agent",
    sources: [
      ...(exaResults ? ["exa.ai"] : []),
      ...(parallelResults ? ["parallel.ai"] : []),
    ],
    query: config.topic,
    tags: config.topic
      .split(" ")
      .filter((w) => w.length > 3)
      .map((w) => w.toLowerCase()),
    confidence:
      exaResults && parallelResults
        ? "high"
        : exaResults || parallelResults
          ? "medium"
          : "low",
    content: synthesis,
  });
  console.log(`   📝 Episodic: ${episodicPath}`);

  // Extract and write entities
  const entityMatch = synthesis.match(/```yaml\n([\s\S]*?)```/);
  if (entityMatch) {
    try {
      // Simple YAML-like parsing for entities
      const entityLines = entityMatch[1].split("\n");
      let currentEntity: Record<string, string> = {};

      for (const line of entityLines) {
        const nameMatch = line.match(/name:\s*"(.+?)"/);
        const typeMatch = line.match(/type:\s*(\w+)/);
        const descMatch = line.match(/description:\s*"(.+?)"/);

        if (nameMatch) currentEntity.name = nameMatch[1];
        if (typeMatch) currentEntity.type = typeMatch[1];
        if (descMatch) currentEntity.description = descMatch[1];

        if (currentEntity.name && currentEntity.type && currentEntity.description) {
          const entitySlug = currentEntity.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-");
          const entityPath = await writeEntity(entitySlug, {
            title: currentEntity.name,
            entity_type: currentEntity.type as
              | "company"
              | "person"
              | "product"
              | "market"
              | "technology"
              | "competitor",
            sources: ["research-run:" + episodicPath],
            tags: [config.focus, ...config.topic.split(" ").filter((w) => w.length > 3)],
            content: `## Overview\n${currentEntity.description}\n\n## Discovered Via\nResearch run: ${config.topic}\nDate: ${format(new Date(), "yyyy-MM-dd")}`,
          });
          console.log(`   🏢 Entity: ${entityPath}`);
          currentEntity = {};
        }
      }
    } catch (e) {
      console.log(`   ⚠️ Entity extraction partially failed: ${e}`);
    }
  }

  // ── Step 6: Summary ───────────────────────────────────────────────────

  const duration = Math.round((Date.now() - startTime) / 1000);
  console.log(`\n✅ Research complete in ${duration}s`);
  console.log(`   Topic: ${config.topic}`);
  console.log(`   Sources: exa.ai ${exaResults ? "✅" : "❌"} | parallel.ai ${parallelResults ? "✅" : "❌"}`);
  console.log(`   Prior knowledge: ${existingKnowledge.length} entries`);
  console.log(`   Output: ${episodicPath}\n`);

  // Write to short-term for session context
  const sessionPath = memoryPath(
    "short-term",
    "sessions",
    timestampSlug("research-session")
  );
  await mkdir(memoryPath("short-term", "sessions"), { recursive: true });
  await writeFile(
    sessionPath,
    `---\ntitle: Research Session — ${config.topic}\ndate: ${new Date().toISOString()}\nagent: research-agent\n---\n\n## Last Research Run\n- Topic: ${config.topic}\n- Duration: ${duration}s\n- Episodic: ${episodicPath}\n- Sources: exa.ai, parallel.ai\n`,
    "utf-8"
  );

  return { episodicPath, synthesis, duration };
}

// ─── Main ───────────────────────────────────────────────────────────────────

const config = parseArgs();
if (!config.topic) {
  console.error('Usage: npx tsx src/agents/research-runner.ts "your research topic"');
  console.error("Options: --depth quick|standard|deep --focus market|competitor|technology|trend|general");
  process.exit(1);
}

runResearch(config).catch((err) => {
  console.error("❌ Research failed:", err);
  process.exit(1);
});
