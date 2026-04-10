/**
 * Ingest Runner — Pull data from external platforms into memory
 *
 * Supports: ga4, hubspot, intercom, zendesk, all
 *
 * Usage:
 *   npx tsx src/agents/ingest-runner.ts ga4
 *   npx tsx src/agents/ingest-runner.ts hubspot
 *   npx tsx src/agents/ingest-runner.ts all
 */

import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { format } from "date-fns";
import { writeIntegrationLog, memoryPath } from "../memory/vault-memory.js";
import { getWeeklyTrafficSummary, getTrafficBySource } from "../integrations/ga4.js";
import { getHubSpotContacts, getHubSpotDeals } from "../integrations/crm.js";
import { getIntercomConversations } from "../integrations/crm.js";
import { getZendeskTickets } from "../integrations/crm.js";

const today = format(new Date(), "yyyy-MM-dd");

async function writeSnapshot(
  category: string,
  subcategory: string,
  integration: string,
  title: string,
  content: string
) {
  const dir = memoryPath(category, subcategory);
  await mkdir(dir, { recursive: true });

  const snapshotDir = memoryPath(category, "_snapshots");
  await mkdir(snapshotDir, { recursive: true });

  const filename = `${today}-${integration}-${subcategory}.md`;
  const filePath = join(dir, filename);
  const snapshotPath = join(snapshotDir, filename);

  const frontmatter = `---
title: "${title}"
type: snapshot
date: ${today}
integration: ${integration}
period: "${today}"
agent: ingest-agent
tags: [${category}, ${subcategory}, ${integration}, snapshot]
---

`;

  const fullContent = frontmatter + content;
  await writeFile(filePath, fullContent, "utf-8");
  await writeFile(snapshotPath, fullContent, "utf-8"); // duplicate to snapshots
  return filePath;
}

async function ingestGA4() {
  console.log("📊 Ingesting GA4 data...");
  const start = Date.now();

  try {
    const [traffic, sources] = await Promise.all([
      getWeeklyTrafficSummary(),
      getTrafficBySource(),
    ]);

    const trafficPath = await writeSnapshot(
      "analytics",
      "traffic",
      "ga4",
      `GA4 Weekly Traffic — ${today}`,
      `## Weekly Traffic Summary\n\n${traffic}\n\n## Traffic by Source (30 days)\n\n${sources}`
    );

    await writeIntegrationLog({
      integration: "ga4",
      action: "sync",
      status: "success",
      records_processed: 2,
      duration_seconds: (Date.now() - start) / 1000,
    });

    console.log(`   ✅ GA4: ${trafficPath}`);
    return true;
  } catch (error) {
    console.log(`   ❌ GA4 failed: ${error}`);
    await writeIntegrationLog({
      integration: "ga4",
      action: "sync",
      status: "failed",
      records_processed: 0,
      duration_seconds: (Date.now() - start) / 1000,
      error: String(error),
    });
    return false;
  }
}

async function ingestHubSpot() {
  console.log("💼 Ingesting HubSpot data...");
  const start = Date.now();

  try {
    const [contacts, deals] = await Promise.all([
      getHubSpotContacts(),
      getHubSpotDeals(),
    ]);

    const contactsPath = await writeSnapshot(
      "customers",
      "profiles",
      "hubspot",
      `HubSpot Contacts — ${today}`,
      `## Contact Summary\n\n${contacts}`
    );

    const dealsPath = await writeSnapshot(
      "customers",
      "segments",
      "hubspot",
      `HubSpot Deals Pipeline — ${today}`,
      `## Deals Pipeline\n\n${deals}`
    );

    await writeIntegrationLog({
      integration: "hubspot",
      action: "sync",
      status: "success",
      records_processed: 2,
      duration_seconds: (Date.now() - start) / 1000,
    });

    console.log(`   ✅ HubSpot contacts: ${contactsPath}`);
    console.log(`   ✅ HubSpot deals: ${dealsPath}`);
    return true;
  } catch (error) {
    console.log(`   ❌ HubSpot failed: ${error}`);
    await writeIntegrationLog({
      integration: "hubspot",
      action: "sync",
      status: "failed",
      records_processed: 0,
      duration_seconds: (Date.now() - start) / 1000,
      error: String(error),
    });
    return false;
  }
}

async function ingestIntercom() {
  console.log("💬 Ingesting Intercom data...");
  const start = Date.now();

  try {
    const conversations = await getIntercomConversations();

    const path = await writeSnapshot(
      "customers",
      "support-tickets",
      "intercom",
      `Intercom Conversations — ${today}`,
      `## Recent Conversations\n\n${conversations}`
    );

    await writeIntegrationLog({
      integration: "intercom",
      action: "sync",
      status: "success",
      records_processed: 1,
      duration_seconds: (Date.now() - start) / 1000,
    });

    console.log(`   ✅ Intercom: ${path}`);
    return true;
  } catch (error) {
    console.log(`   ❌ Intercom failed: ${error}`);
    await writeIntegrationLog({
      integration: "intercom",
      action: "sync",
      status: "failed",
      records_processed: 0,
      duration_seconds: (Date.now() - start) / 1000,
      error: String(error),
    });
    return false;
  }
}

async function ingestZendesk() {
  console.log("🎫 Ingesting Zendesk data...");
  const start = Date.now();

  try {
    const tickets = await getZendeskTickets();

    const path = await writeSnapshot(
      "customers",
      "support-tickets",
      "zendesk",
      `Zendesk Tickets — ${today}`,
      `## Recent Support Tickets\n\n${tickets}`
    );

    await writeIntegrationLog({
      integration: "zendesk",
      action: "sync",
      status: "success",
      records_processed: 1,
      duration_seconds: (Date.now() - start) / 1000,
    });

    console.log(`   ✅ Zendesk: ${path}`);
    return true;
  } catch (error) {
    console.log(`   ❌ Zendesk failed: ${error}`);
    await writeIntegrationLog({
      integration: "zendesk",
      action: "sync",
      status: "failed",
      records_processed: 0,
      duration_seconds: (Date.now() - start) / 1000,
      error: String(error),
    });
    return false;
  }
}

// ─── Main ───────────────────────────────────────────────────────────────────

async function main() {
  const target = process.argv[2]?.toLowerCase() || "all";
  const startTime = Date.now();

  console.log(`\n📥 Ingest Runner — ${today}`);
  console.log(`   Target: ${target}\n`);

  const results: Record<string, boolean> = {};

  switch (target) {
    case "ga4":
      results.ga4 = await ingestGA4();
      break;
    case "hubspot":
      results.hubspot = await ingestHubSpot();
      break;
    case "intercom":
      results.intercom = await ingestIntercom();
      break;
    case "zendesk":
      results.zendesk = await ingestZendesk();
      break;
    case "all":
      // Run all in parallel
      const [ga4, hubspot, intercom, zendesk] = await Promise.allSettled([
        ingestGA4(),
        ingestHubSpot(),
        ingestIntercom(),
        ingestZendesk(),
      ]);
      results.ga4 = ga4.status === "fulfilled" && ga4.value;
      results.hubspot = hubspot.status === "fulfilled" && hubspot.value;
      results.intercom = intercom.status === "fulfilled" && intercom.value;
      results.zendesk = zendesk.status === "fulfilled" && zendesk.value;
      break;
    default:
      console.error(`Unknown target: ${target}`);
      console.error("Available: ga4, hubspot, intercom, zendesk, all");
      process.exit(1);
  }

  const duration = Math.round((Date.now() - startTime) / 1000);
  const succeeded = Object.values(results).filter(Boolean).length;
  const total = Object.keys(results).length;

  console.log(`\n✅ Ingestion complete in ${duration}s`);
  console.log(`   Results: ${succeeded}/${total} succeeded`);
  Object.entries(results).forEach(([k, v]) =>
    console.log(`   ${v ? "✅" : "❌"} ${k}`)
  );
}

main().catch((err) => {
  console.error("❌ Ingestion failed:", err);
  process.exit(1);
});
