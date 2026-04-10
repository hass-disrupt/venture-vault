/**
 * Venture Vault — Cognitive Memory System Types
 *
 * Five-layer memory architecture inspired by human cognition.
 */

// ─── Memory Layers ──────────────────────────────────────────────────────────

export type MemoryLayer =
  | "short-term"
  | "episodic"
  | "long-term"
  | "semantic"
  | "procedural";

export type DataLayer = "analytics" | "customers" | "integrations";

// ─── Episodic Memory ────────────────────────────────────────────────────────

export type EpisodicType =
  | "research-run"
  | "conversation"
  | "decision"
  | "event"
  | "milestone";

export interface EpisodicEntry {
  title: string;
  type: EpisodicType;
  date: string; // ISO 8601
  duration?: string;
  agent: string;
  sources: string[];
  query?: string;
  tags: string[];
  confidence: "high" | "medium" | "low";
  entities_created?: string[];
  facts_logged?: number;
  related?: string[];
  content: string;
}

// ─── Semantic Memory ────────────────────────────────────────────────────────

export type EntityType =
  | "person"
  | "company"
  | "product"
  | "market"
  | "technology"
  | "competitor";

export type RelationshipType =
  | "competitor-of"
  | "partner-with"
  | "acquired-by"
  | "invests-in"
  | "uses-technology"
  | "targets-market";

export interface Entity {
  title: string;
  type: "entity";
  entity_type: EntityType;
  created: string;
  updated: string;
  sources: string[];
  tags: string[];
  content: string;
}

export interface Relationship {
  title: string;
  type: "relationship";
  relationship_type: RelationshipType;
  entity_a: string;
  entity_b: string;
  date_discovered: string;
  confidence: "high" | "medium" | "low";
  source: string;
}

export interface Fact {
  title: string;
  type: "fact";
  date: string;
  confidence: "high" | "medium" | "low";
  source_url: string;
  source_type: "official" | "research" | "news" | "estimate";
  verified: boolean;
  tags: string[];
}

// ─── Long-Term Memory ───────────────────────────────────────────────────────

export interface Pattern {
  title: string;
  type: "pattern";
  date: string;
  confidence: "high" | "medium" | "low";
  source_count: number;
  source_entries: string[];
  tags: string[];
}

export interface Insight {
  title: string;
  type: "insight";
  date: string;
  confidence: "high" | "medium" | "low";
  source_entries: string[];
  tags: string[];
}

// ─── Procedural Memory ──────────────────────────────────────────────────────

export interface Workflow {
  title: string;
  type: "workflow";
  date_learned: string;
  success_count: number;
  source_entries: string[];
  tags: string[];
  steps: string[];
}

// ─── Integration ────────────────────────────────────────────────────────────

export type IntegrationName =
  | "exa-ai"
  | "parallel-ai"
  | "ga4"
  | "mixpanel"
  | "segment"
  | "cdp"
  | "hubspot"
  | "salesforce"
  | "intercom"
  | "zendesk"
  | "crm"
  | "cx";

export interface IntegrationLog {
  title: string;
  type: "integration-log";
  integration: IntegrationName;
  action: "search" | "sync" | "query" | "snapshot" | "fetch";
  date: string;
  status: "success" | "failed" | "partial" | "rate-limited";
  records_processed: number;
  duration_seconds: number;
  error?: string;
}

// ─── Memory Index ───────────────────────────────────────────────────────────

export interface MemoryStats {
  layer: MemoryLayer | DataLayer;
  entries: number;
  lastUpdated: string | null;
}

export interface MemoryIndex {
  stats: MemoryStats[];
  lastConsolidation: string | null;
  recentEntries: Array<{
    path: string;
    title: string;
    date: string;
    type: string;
  }>;
  integrationStatus: Array<{
    name: IntegrationName;
    enabled: boolean;
    lastSync: string | null;
    records: number;
  }>;
}

// ─── Chat Interface ─────────────────────────────────────────────────────────

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  agent?: string;
  memoryRefs?: string[]; // paths to memory files referenced
}

export interface AgentStatus {
  name: string;
  status: "idle" | "running" | "completed" | "error";
  task?: string;
  startedAt?: string;
  completedAt?: string;
  filesCreated?: string[];
}
