/**
 * parallel.ai Integration — Deep Research
 *
 * Provides deep, multi-source research synthesis.
 * All calls are logged to _memory/integrations/parallel-ai/
 */

interface ParallelSearchOptions {
  query: string;
  depth?: "quick" | "standard" | "deep";
  focus?: "market" | "competitor" | "technology" | "trend" | "general";
}

export async function searchParallel(
  query: string,
  options?: Partial<ParallelSearchOptions>
): Promise<string> {
  const apiKey = process.env.PARALLEL_API_KEY;
  if (!apiKey) {
    // Fallback: parallel.ai may be available via MCP or Claude Code commands
    return `[parallel.ai not configured — use /project:research-* commands in Claude Code instead]\n\nQuery: ${query}`;
  }

  const body = {
    query,
    depth: options?.depth || "deep",
    focus: options?.focus || "general",
  };

  const response = await fetch("https://api.parallel.ai/v1/research", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`parallel.ai API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  // Format the research report
  return typeof data.report === "string"
    ? data.report
    : JSON.stringify(data, null, 2);
}
