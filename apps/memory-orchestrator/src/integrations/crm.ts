/**
 * CRM Integration Layer
 *
 * Unified interface for HubSpot, Salesforce, and other CRM platforms.
 * Normalizes contacts, deals, and tickets into vault memory format.
 */

// ─── HubSpot ────────────────────────────────────────────────────────────────

interface HubSpotContact {
  id: string;
  properties: {
    firstname?: string;
    lastname?: string;
    email?: string;
    company?: string;
    lifecyclestage?: string;
    createdate?: string;
  };
}

export async function getHubSpotContacts(limit = 100): Promise<string> {
  const apiKey = process.env.HUBSPOT_API_KEY;
  if (!apiKey) throw new Error("HUBSPOT_API_KEY not set");

  const response = await fetch(
    `https://api.hubapi.com/crm/v3/objects/contacts?limit=${limit}&properties=firstname,lastname,email,company,lifecyclestage,createdate`,
    { headers: { Authorization: `Bearer ${apiKey}` } }
  );

  if (!response.ok) throw new Error(`HubSpot API error: ${response.status}`);

  const data = await response.json();
  const contacts: HubSpotContact[] = data.results || [];

  const header = "| Name | Email | Company | Stage | Created |";
  const separator = "|------|-------|---------|-------|---------|";
  const rows = contacts.map((c) => {
    const name = `${c.properties.firstname || ""} ${c.properties.lastname || ""}`.trim();
    return `| ${name} | ${c.properties.email || ""} | ${c.properties.company || ""} | ${c.properties.lifecyclestage || ""} | ${c.properties.createdate?.split("T")[0] || ""} |`;
  });

  return [header, separator, ...rows].join("\n");
}

export async function getHubSpotDeals(limit = 50): Promise<string> {
  const apiKey = process.env.HUBSPOT_API_KEY;
  if (!apiKey) throw new Error("HUBSPOT_API_KEY not set");

  const response = await fetch(
    `https://api.hubapi.com/crm/v3/objects/deals?limit=${limit}&properties=dealname,amount,dealstage,closedate,pipeline`,
    { headers: { Authorization: `Bearer ${apiKey}` } }
  );

  if (!response.ok) throw new Error(`HubSpot Deals API error: ${response.status}`);

  const data = await response.json();
  const deals = data.results || [];

  const header = "| Deal | Amount | Stage | Close Date |";
  const separator = "|------|--------|-------|------------|";
  const rows = deals.map(
    (d: { properties: Record<string, string> }) =>
      `| ${d.properties.dealname || ""} | ${d.properties.amount || ""} | ${d.properties.dealstage || ""} | ${d.properties.closedate?.split("T")[0] || ""} |`
  );

  return [header, separator, ...rows].join("\n");
}

// ─── Intercom ───────────────────────────────────────────────────────────────

export async function getIntercomConversations(limit = 50): Promise<string> {
  const apiKey = process.env.INTERCOM_API_KEY;
  if (!apiKey) throw new Error("INTERCOM_API_KEY not set");

  const response = await fetch(
    `https://api.intercom.io/conversations?per_page=${limit}&order=desc&sort=updated_at`,
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
    }
  );

  if (!response.ok) throw new Error(`Intercom API error: ${response.status}`);

  const data = await response.json();
  const conversations = data.conversations || [];

  return conversations
    .map(
      (c: { id: string; title?: string; state: string; created_at: number }) =>
        `- **${c.title || `Conversation #${c.id}`}** (${c.state}) — ${new Date(c.created_at * 1000).toISOString().split("T")[0]}`
    )
    .join("\n");
}

// ─── Zendesk ────────────────────────────────────────────────────────────────

export async function getZendeskTickets(limit = 50): Promise<string> {
  const apiKey = process.env.ZENDESK_API_KEY;
  const subdomain = process.env.ZENDESK_SUBDOMAIN;
  const email = process.env.ZENDESK_EMAIL;

  if (!apiKey || !subdomain || !email) {
    throw new Error("ZENDESK_API_KEY, ZENDESK_SUBDOMAIN, and ZENDESK_EMAIL must be set");
  }

  const auth = Buffer.from(`${email}/token:${apiKey}`).toString("base64");

  const response = await fetch(
    `https://${subdomain}.zendesk.com/api/v2/tickets.json?per_page=${limit}&sort_by=updated_at&sort_order=desc`,
    {
      headers: { Authorization: `Basic ${auth}` },
    }
  );

  if (!response.ok) throw new Error(`Zendesk API error: ${response.status}`);

  const data = await response.json();
  const tickets = data.tickets || [];

  const header = "| ID | Subject | Status | Priority | Updated |";
  const separator = "|-----|---------|--------|----------|---------|";
  const rows = tickets.map(
    (t: { id: number; subject: string; status: string; priority: string; updated_at: string }) =>
      `| ${t.id} | ${t.subject} | ${t.status} | ${t.priority || "—"} | ${t.updated_at.split("T")[0]} |`
  );

  return [header, separator, ...rows].join("\n");
}
