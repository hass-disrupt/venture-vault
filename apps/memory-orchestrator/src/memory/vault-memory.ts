/**
 * Venture Vault — Memory Layer Access
 *
 * Read/write interface for the five-layer cognitive memory system.
 * Works with the markdown + YAML frontmatter file format.
 */

import { readFile, writeFile, readdir, stat } from "fs/promises";
import { join, relative } from "path";
import { glob } from "glob";
import matter from "gray-matter";
import { format } from "date-fns";
import type {
  MemoryLayer,
  DataLayer,
  EpisodicEntry,
  Entity,
  IntegrationLog,
  MemoryIndex,
  MemoryStats,
} from "./types.js";

const VAULT_PATH = process.env.VAULT_PATH || "../../";
const MEMORY_ROOT = join(VAULT_PATH, "_memory");

// ─── Path Helpers ───────────────────────────────────────────────────────────

export function memoryPath(...segments: string[]): string {
  return join(MEMORY_ROOT, ...segments);
}

export function timestampSlug(slug: string): string {
  return `${format(new Date(), "yyyy-MM-dd-HHmm")}-${slug}.md`;
}

export function dateSlug(slug: string): string {
  return `${format(new Date(), "yyyy-MM-dd")}-${slug}.md`;
}

// ─── Read Operations ────────────────────────────────────────────────────────

export async function readMemoryFile(
  filePath: string
): Promise<{ data: Record<string, unknown>; content: string } | null> {
  try {
    const raw = await readFile(filePath, "utf-8");
    const { data, content } = matter(raw);
    return { data, content };
  } catch {
    return null;
  }
}

export async function listMemoryFiles(
  layer: MemoryLayer | DataLayer,
  subdirectory?: string
): Promise<string[]> {
  const searchPath = subdirectory
    ? memoryPath(layer, subdirectory, "**/*.md")
    : memoryPath(layer, "**/*.md");

  return glob(searchPath);
}

export async function searchMemory(
  query: string,
  layers?: (MemoryLayer | DataLayer)[]
): Promise<Array<{ path: string; data: Record<string, unknown>; excerpt: string }>> {
  const searchLayers = layers || [
    "semantic",
    "long-term",
    "episodic",
    "procedural",
    "short-term",
    "analytics",
    "customers",
  ];

  const results: Array<{ path: string; data: Record<string, unknown>; excerpt: string }> = [];
  const queryLower = query.toLowerCase();

  for (const layer of searchLayers) {
    const files = await listMemoryFiles(layer);
    for (const file of files) {
      const entry = await readMemoryFile(file);
      if (!entry) continue;

      const fullText = `${JSON.stringify(entry.data)} ${entry.content}`.toLowerCase();
      if (fullText.includes(queryLower)) {
        results.push({
          path: relative(MEMORY_ROOT, file),
          data: entry.data,
          excerpt: entry.content.substring(0, 200),
        });
      }
    }
  }

  return results;
}

// ─── Write Operations ───────────────────────────────────────────────────────

export async function writeEpisodicEntry(
  subdirectory: string,
  slug: string,
  entry: Partial<EpisodicEntry> & { title: string; content: string }
): Promise<string> {
  const filename = timestampSlug(slug);
  const filePath = memoryPath("episodic", subdirectory, filename);

  const frontmatter = {
    title: entry.title,
    type: entry.type || "research-run",
    date: entry.date || new Date().toISOString(),
    duration: entry.duration,
    agent: entry.agent || "orchestrator",
    sources: entry.sources || [],
    query: entry.query,
    tags: entry.tags || [],
    confidence: entry.confidence || "medium",
    entities_created: entry.entities_created || [],
    facts_logged: entry.facts_logged || 0,
    related: entry.related || [],
  };

  const fileContent = matter.stringify(entry.content, frontmatter);
  await writeFile(filePath, fileContent, "utf-8");
  return filePath;
}

export async function writeEntity(
  slug: string,
  entity: Partial<Entity> & { title: string; content: string }
): Promise<string> {
  const filePath = memoryPath("semantic", "entities", `${slug}.md`);

  const frontmatter = {
    title: entity.title,
    type: "entity",
    entity_type: entity.entity_type || "company",
    created: entity.created || format(new Date(), "yyyy-MM-dd"),
    updated: format(new Date(), "yyyy-MM-dd"),
    sources: entity.sources || [],
    tags: entity.tags || [],
  };

  const fileContent = matter.stringify(entity.content, frontmatter);
  await writeFile(filePath, fileContent, "utf-8");
  return filePath;
}

export async function writeIntegrationLog(
  log: Partial<IntegrationLog> & { integration: string; action: string }
): Promise<string> {
  const slug = `${log.integration}-${log.action}`;
  const filename = timestampSlug(slug);
  const filePath = memoryPath("integrations", "_logs", filename);

  const frontmatter = {
    title: `${log.integration} ${log.action} — ${new Date().toISOString()}`,
    type: "integration-log",
    integration: log.integration,
    action: log.action,
    date: log.date || new Date().toISOString(),
    status: log.status || "success",
    records_processed: log.records_processed || 0,
    duration_seconds: log.duration_seconds || 0,
    error: log.error || null,
  };

  const content = log.error
    ? `## Error\n${log.error}`
    : `## Completed successfully\nProcessed ${log.records_processed} records.`;

  const fileContent = matter.stringify(content, frontmatter);
  await writeFile(filePath, fileContent, "utf-8");
  return filePath;
}

// ─── Index Operations ───────────────────────────────────────────────────────

export async function getMemoryStats(): Promise<MemoryIndex> {
  const layers: (MemoryLayer | DataLayer)[] = [
    "short-term",
    "episodic",
    "long-term",
    "semantic",
    "procedural",
    "analytics",
    "customers",
  ];

  const stats: MemoryStats[] = [];

  for (const layer of layers) {
    const files = await listMemoryFiles(layer);
    let lastUpdated: string | null = null;

    if (files.length > 0) {
      const stats_result = await stat(files[files.length - 1]);
      lastUpdated = stats_result.mtime.toISOString();
    }

    stats.push({
      layer,
      entries: files.length,
      lastUpdated,
    });
  }

  return {
    stats,
    lastConsolidation: null, // read from index file
    recentEntries: [],
    integrationStatus: [],
  };
}
