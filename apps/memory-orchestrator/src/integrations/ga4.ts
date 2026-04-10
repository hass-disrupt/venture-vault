/**
 * Google Analytics 4 Integration
 *
 * Pulls analytics data via GA4 Data API and stores
 * snapshots in _memory/analytics/
 */

interface GA4ReportRequest {
  dateRanges: Array<{ startDate: string; endDate: string }>;
  metrics: Array<{ name: string }>;
  dimensions?: Array<{ name: string }>;
  limit?: number;
}

interface GA4Row {
  dimensionValues: Array<{ value: string }>;
  metricValues: Array<{ value: string }>;
}

interface GA4Response {
  rows?: GA4Row[];
  rowCount?: number;
  metadata?: {
    currencyCode?: string;
    timeZone?: string;
  };
}

export async function runGA4Report(
  request: GA4ReportRequest
): Promise<GA4Response> {
  const propertyId = process.env.GA4_PROPERTY_ID;
  const accessToken = process.env.GA4_ACCESS_TOKEN;

  if (!propertyId || !accessToken) {
    throw new Error(
      "GA4_PROPERTY_ID and GA4_ACCESS_TOKEN must be set. See .env.example"
    );
  }

  const response = await fetch(
    `https://analyticsdata.googleapis.com/v1beta/${propertyId}:runReport`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    }
  );

  if (!response.ok) {
    throw new Error(`GA4 API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export async function getWeeklyTrafficSummary(): Promise<string> {
  const data = await runGA4Report({
    dateRanges: [{ startDate: "7daysAgo", endDate: "today" }],
    metrics: [
      { name: "activeUsers" },
      { name: "sessions" },
      { name: "conversions" },
      { name: "bounceRate" },
      { name: "averageSessionDuration" },
    ],
    dimensions: [{ name: "date" }],
  });

  if (!data.rows || data.rows.length === 0) {
    return "No GA4 data available for the requested period.";
  }

  const header = "| Date | Active Users | Sessions | Conversions | Bounce Rate | Avg Duration |";
  const separator = "|------|-------------|----------|-------------|-------------|--------------|";
  const rows = data.rows.map(
    (row) =>
      `| ${row.dimensionValues[0].value} | ${row.metricValues.map((m) => m.value).join(" | ")} |`
  );

  return [header, separator, ...rows].join("\n");
}

export async function getTrafficBySource(): Promise<string> {
  const data = await runGA4Report({
    dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
    metrics: [{ name: "activeUsers" }, { name: "sessions" }],
    dimensions: [{ name: "sessionSource" }, { name: "sessionMedium" }],
    limit: 20,
  });

  if (!data.rows) return "No traffic source data available.";

  const header = "| Source | Medium | Users | Sessions |";
  const separator = "|--------|--------|-------|----------|";
  const rows = data.rows.map(
    (row) =>
      `| ${row.dimensionValues[0].value} | ${row.dimensionValues[1].value} | ${row.metricValues[0].value} | ${row.metricValues[1].value} |`
  );

  return [header, separator, ...rows].join("\n");
}
