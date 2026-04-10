/**
 * Consolidation Runner — The vault's "sleep cycle"
 *
 * Reviews episodic memory entries and:
 *   1. Identifies recurring patterns across entries
 *   2. Extracts and validates high-confidence insights
 *   3. Promotes consolidated knowledge to long-term memory
 *   4. Updates the semantic layer with new entities/relationships
 *   5. Cleans up short-term memory older than 7 days
 *   6. Updates the memory index
 *
 * Usage:
 *   npx tsx src/agents/consolidation-runner.ts
 *   npx tsx src/agents/consolidation-runner.ts --since 2026-03-17
 *   npx tsx src/agents/consolidation-runner.ts --layer episodic
 */

import Anthropic from "@anthropic-ai/sdk";
import { readFile, writeFile, readdir, unlink, stat, mkdir } from "fs/promises";
import { join } from "path";
import { format, subDays, isAfter, parseISO } from "date-fns";
import matter from "gray-matter";
import {
  memoryPath,
  listMemoryFiles,
  readMemoryFile,
  getMemoryStats,
} from "../memory/vault-memory.js";

const client = new Anthropic();
const today = format(new Date(), "yyyy-MM-dd");

interface ConsolidationConfig {
  since: string;
  layer: "episodic" | "all";
  dryRun: boolean;
}

function parseArgs(): ConsolidationConfig {
  const args = process.argv.slice(2);
  const config: ConsolidationConfig = {
    since: format(subDays(new Date(), 7), "yyyy-MM-dd"),
    layer: "all",
    dryRun: false,
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--since" && args[i + 1]) config.since = args[++i];
    if (args[i] === "--layer" && args[i + 1]) config.layer = args[++i] as "episodic" | "all";
    if (args[i] === "--dry-run") config.dryRun = true;
  }

  return config;
}

async function gatherEpisodicEntries(since: string) {
  const subdirs = ["research-runs", "conversations", "decisions", "events", "milestones"];
  const entries: Array<{ path: string; data: Record<string, unknown>; content: string }> = [];

  for (const sub of subdirs) {
    const files = await listMemoryFiles("episodic", sub);
    for (const file of files) {
      const entry = await readMemoryFile(file);
      if (!entry) continue;

      const entryDate = entry.data.date as string;
      if (entryDate && isAfter(parseISO(entryDate), parseISO(since))) {
        entries.push({ path: file, ...entry });
      }
    }
  }

  return entries.sort((a, b) => {
    const dateA = (a.data.date as string) || "";
    const dateB = (b.data.date as string) || "";
    return dateA.localeCompare(dateB);
  });
}

async function cleanShortTermMemory() {
  const cutoff = subDays(new Date(), 7);
  const sessionFiles = await listMemoryFiles("short-term", "sessions");
  let cleaned = 0;

  for (const file of sessionFiles) {
    const fileStat = await stat(file);
    if (isAfter(cutoff, fileStat.mtime)) {
      await unlink(file);
      cleaned++;
    }
  }

  return cleaned;
}

async function updateMemoryIndex() {
  const stats = await getMemoryStats();
  const indexPath = memoryPath("_index", "MEMORY-INDEX.md");

  const statsTable = stats.stats
    .map(
      (s) =>
        `| ${s.layer} | ${s.entries} | ${s.lastUpdated?.split("T")[0] || "—"} |`
    )
    .join("\n");

  const content = `---
title: Memory Index
status: active
version: 1.0.0
created: 2026-03-24
updated: ${today}
owner: system
tags: [memory, index]
---

# Memory Index

Last consolidation: ${today}

## Statistics

| Layer | Entries | Last Updated |
|-------|---------|-------------|
${statsTable}
`;

  await writeFile(indexPath, content, "utf-8");
  return indexPath;
}

async function runConsolidation(config: ConsolidationConfig) {
  const startTime = Date.now();

  console.log(`\n🧹 Consolidation Runner — ${today}`);
  console.log(`   Since: ${config.since}`);
  console.log(`   Layer: ${config.layer}`);
  console.log(`   Dry run: ${config.dryRun}\n`);

  // ── Step 1: Gather episodic entries ───────────────────────────────────

  console.log("📖 Step 1/5: Gathering episodic entries...");
  const entries = await gatherEpisodicEntries(config.since);
  console.log(`   Found ${entries.length} entries since ${config.since}.\n`);

  if (entries.length === 0) {
    console.log("   Nothing to consolidate. Exiting.");
    return;
  }

  // ── Step 2: Synthesize with Claude ────────────────────────────────────

  console.log("🤖 Step 2/5: Synthesizing patterns and insights...");

  const entrySummaries = entries
    .map(
      (e) =>
        `### ${e.data.title || "Untitled"}\n**Date**: ${e.data.date}\n**Type**: ${e.data.type}\n**Tags**: ${(e.data.tags as string[])?.join(", ") || "none"}\n**Confidence**: ${e.data.confidence || "unknown"}\n\n${e.content.substring(0, 1000)}`
    )
    .join("\n\n---\n\n");

  const consolidationPrompt = `You are the Venture Vault Consolidation Agent. Review these ${entries.length} episodic memory entries and extract higher-order knowledge.

## Episodic Entries to Consolidate

${entrySummaries}

## Your Task

Produce THREE outputs:

### 1. PATTERNS
Identify 3-5 recurring patterns across these entries. For each:
- Pattern name
- Description (2-3 sentences)
- Supporting entries (list which episodic entries support this)
- Confidence level (high/medium/low)

### 2. INSIGHTS
Extract 2-4 strategic insights. For each:
- Insight title
- The insight (1-2 sentences)
- Implications for the venture
- Confidence level
- Supporting entries

### 3. ENTITY UPDATES
List any entities that should be created or updated in semantic memory. For each:
- Entity name and type
- What's new or changed
- Source entry

Format each section clearly with markdown headers.`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    temperature: 0.1,
    messages: [{ role: "user", content: consolidationPrompt }],
  });

  const synthesis =
    response.content[0].type === "text" ? response.content[0].text : "";
  console.log(`   ✅ Synthesis complete.\n`);

  if (config.dryRun) {
    console.log("🔍 DRY RUN — would write:\n");
    console.log(synthesis);
    return;
  }

  // ── Step 3: Write consolidated outputs ────────────────────────────────

  console.log("💾 Step 3/5: Writing to long-term memory...");

  // Write consolidated report
  const consolidatedDir = memoryPath("long-term", "consolidated");
  await mkdir(consolidatedDir, { recursive: true });
  const consolidatedPath = join(consolidatedDir, `${today}-consolidation.md`);

  const consolidatedContent = matter.stringify(synthesis, {
    title: `Consolidation Report — ${today}`,
    type: "consolidation",
    date: today,
    entries_reviewed: entries.length,
    period: `${config.since} to ${today}`,
    agent: "consolidation-agent",
    tags: ["consolidation", "weekly"],
  });

  await writeFile(consolidatedPath, consolidatedContent, "utf-8");
  console.log(`   📝 Consolidated: ${consolidatedPath}`);

  // Write patterns
  const patternsDir = memoryPath("long-term", "patterns");
  await mkdir(patternsDir, { recursive: true });
  const patternsPath = join(patternsDir, `${today}-patterns.md`);

  const patternsSection = synthesis.match(
    /### 1\. PATTERNS([\s\S]*?)### 2\. INSIGHTS/
  );
  if (patternsSection) {
    const patternsContent = matter.stringify(patternsSection[1].trim(), {
      title: `Patterns — ${today}`,
      type: "pattern",
      date: today,
      source_count: entries.length,
      agent: "consolidation-agent",
      tags: ["patterns"],
    });
    await writeFile(patternsPath, patternsContent, "utf-8");
    console.log(`   📊 Patterns: ${patternsPath}`);
  }

  // Write insights
  const insightsDir = memoryPath("long-term", "insights");
  await mkdir(insightsDir, { recursive: true });
  const insightsPath = join(insightsDir, `${today}-insights.md`);

  const insightsSection = synthesis.match(
    /### 2\. INSIGHTS([\s\S]*?)### 3\. ENTITY/
  );
  if (insightsSection) {
    const insightsContent = matter.stringify(insightsSection[1].trim(), {
      title: `Insights — ${today}`,
      type: "insight",
      date: today,
      agent: "consolidation-agent",
      tags: ["insights"],
    });
    await writeFile(insightsPath, insightsContent, "utf-8");
    console.log(`   💡 Insights: ${insightsPath}`);
  }

  // ── Step 4: Clean up short-term ───────────────────────────────────────

  console.log("\n🗑️ Step 4/5: Cleaning short-term memory...");
  const cleaned = await cleanShortTermMemory();
  console.log(`   Removed ${cleaned} expired session files.\n`);

  // ── Step 5: Update index ──────────────────────────────────────────────

  console.log("📋 Step 5/5: Updating memory index...");
  const indexPath = await updateMemoryIndex();
  console.log(`   ✅ Index: ${indexPath}`);

  // ── Summary ───────────────────────────────────────────────────────────

  const duration = Math.round((Date.now() - startTime) / 1000);
  console.log(`\n✅ Consolidation complete in ${duration}s`);
  console.log(`   Entries reviewed: ${entries.length}`);
  console.log(`   Short-term cleaned: ${cleaned} files`);
  console.log(`   Outputs written to: long-term/consolidated, long-term/patterns, long-term/insights`);
}

// ─── Main ───────────────────────────────────────────────────────────────────

const config = parseArgs();
runConsolidation(config).catch((err) => {
  console.error("❌ Consolidation failed:", err);
  process.exit(1);
});
