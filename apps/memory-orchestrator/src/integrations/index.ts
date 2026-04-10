/**
 * Integration Registry
 *
 * Central registry for all external data integrations.
 * Each integration can be enabled/disabled via environment variables.
 */

export { searchExa, findSimilar } from "./exa.js";
export { searchParallel } from "./parallel.js";
export { runGA4Report, getWeeklyTrafficSummary, getTrafficBySource } from "./ga4.js";
export {
  getHubSpotContacts,
  getHubSpotDeals,
  getIntercomConversations,
  getZendeskTickets,
} from "./crm.js";

// ─── Integration Health Check ───────────────────────────────────────────────

interface IntegrationHealth {
  name: string;
  configured: boolean;
  envVars: string[];
  missingVars: string[];
}

export function checkIntegrationHealth(): IntegrationHealth[] {
  const integrations: Array<{ name: string; vars: string[] }> = [
    { name: "exa.ai", vars: ["EXA_API_KEY"] },
    { name: "parallel.ai", vars: ["PARALLEL_API_KEY"] },
    { name: "GA4", vars: ["GA4_PROPERTY_ID", "GA4_ACCESS_TOKEN"] },
    { name: "Mixpanel", vars: ["MIXPANEL_API_KEY", "MIXPANEL_PROJECT_ID"] },
    { name: "Segment", vars: ["SEGMENT_API_KEY", "SEGMENT_WORKSPACE"] },
    { name: "HubSpot", vars: ["HUBSPOT_API_KEY"] },
    { name: "Salesforce", vars: ["SALESFORCE_API_KEY", "SALESFORCE_INSTANCE"] },
    { name: "Intercom", vars: ["INTERCOM_API_KEY"] },
    { name: "Zendesk", vars: ["ZENDESK_API_KEY", "ZENDESK_SUBDOMAIN", "ZENDESK_EMAIL"] },
  ];

  return integrations.map((i) => {
    const missingVars = i.vars.filter((v) => !process.env[v]);
    return {
      name: i.name,
      configured: missingVars.length === 0,
      envVars: i.vars,
      missingVars,
    };
  });
}
