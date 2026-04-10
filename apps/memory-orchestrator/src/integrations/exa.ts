/**
 * exa.ai Integration — Semantic Web Search
 *
 * Provides neural and keyword search via the exa.ai API.
 * All calls are logged to _memory/integrations/exa-ai/
 */

interface ExaSearchOptions {
  query: string;
  type?: "neural" | "keyword" | "auto";
  numResults?: number;
  useAutoprompt?: boolean;
  category?: string;
  startPublishedDate?: string;
  endPublishedDate?: string;
}

interface ExaResult {
  title: string;
  url: string;
  publishedDate?: string;
  text?: string;
  highlights?: string[];
  score?: number;
}

interface ExaSearchResponse {
  results: ExaResult[];
  autopromptString?: string;
}

export async function searchExa(
  query: string,
  options?: Partial<ExaSearchOptions>
): Promise<string> {
  const apiKey = process.env.EXA_API_KEY;
  if (!apiKey) {
    throw new Error("EXA_API_KEY not set. Add it to .env.local");
  }

  const body = {
    query,
    type: options?.type || "auto",
    numResults: options?.numResults || 10,
    useAutoprompt: options?.useAutoprompt ?? true,
    contents: {
      text: { maxCharacters: 2000 },
      highlights: { numSentences: 3 },
    },
    ...(options?.category && { category: options.category }),
    ...(options?.startPublishedDate && {
      startPublishedDate: options.startPublishedDate,
    }),
    ...(options?.endPublishedDate && {
      endPublishedDate: options.endPublishedDate,
    }),
  };

  const response = await fetch("https://api.exa.ai/search", {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`exa.ai API error: ${response.status} ${response.statusText}`);
  }

  const data: ExaSearchResponse = await response.json();

  // Format results as markdown for agent consumption
  const formatted = data.results
    .map(
      (r, i) =>
        `### ${i + 1}. ${r.title}\n**URL**: ${r.url}\n**Published**: ${r.publishedDate || "Unknown"}\n${r.highlights?.map((h) => `> ${h}`).join("\n") || ""}\n${r.text?.substring(0, 500) || ""}`
    )
    .join("\n\n");

  return formatted || "No results found.";
}

export async function findSimilar(url: string, numResults = 5): Promise<string> {
  const apiKey = process.env.EXA_API_KEY;
  if (!apiKey) throw new Error("EXA_API_KEY not set");

  const response = await fetch("https://api.exa.ai/findSimilar", {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      url,
      numResults,
      contents: { text: { maxCharacters: 1000 } },
    }),
  });

  if (!response.ok) {
    throw new Error(`exa.ai findSimilar error: ${response.status}`);
  }

  const data: ExaSearchResponse = await response.json();

  return data.results
    .map((r, i) => `${i + 1}. [${r.title}](${r.url})`)
    .join("\n");
}
