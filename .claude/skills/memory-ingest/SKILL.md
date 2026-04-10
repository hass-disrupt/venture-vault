---
name: memory-ingest
description: "Instructions for ingesting external data into the vault's memory system. Preloaded into the ingest-agent."
user-invocable: false
---

# Memory Ingest Skill

Domain knowledge for pulling data from external platforms and storing it in the vault's memory system.

## Integration Protocols

### GA4 (Google Analytics 4)

**Data Pull via GA4 Data API**:
```bash
# Using GA4 Reporting API v1
curl -X POST "https://analyticsdata.googleapis.com/v1beta/properties/${GA4_PROPERTY_ID}:runReport" \
  -H "Authorization: Bearer ${GA4_ACCESS_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{"startDate": "7daysAgo", "endDate": "today"}],
    "metrics": [
      {"name": "activeUsers"},
      {"name": "sessions"},
      {"name": "conversions"},
      {"name": "bounceRate"}
    ],
    "dimensions": [
      {"name": "date"},
      {"name": "sessionSource"},
      {"name": "sessionMedium"}
    ]
  }'
```

**Store at**: `_memory/analytics/traffic/YYYY-MM-DD-ga4-weekly.md`
**Snapshot at**: `_memory/analytics/_snapshots/YYYY-MM-DD-ga4-summary.md`

### HubSpot CRM

**Data Pull**:
```bash
# Contacts
curl "https://api.hubapi.com/crm/v3/objects/contacts?limit=100" \
  -H "Authorization: Bearer ${HUBSPOT_API_KEY}"

# Deals
curl "https://api.hubapi.com/crm/v3/objects/deals?limit=100" \
  -H "Authorization: Bearer ${HUBSPOT_API_KEY}"
```

**Store at**: `_memory/customers/profiles/` (contacts), `_memory/integrations/hubspot/deals/` (deals)

### Intercom

**Data Pull**:
```bash
# Conversations
curl "https://api.intercom.io/conversations?per_page=50" \
  -H "Authorization: Bearer ${INTERCOM_API_KEY}" \
  -H "Accept: application/json"
```

**Store at**: `_memory/customers/support-tickets/` (conversation summaries)

### Zendesk

**Data Pull**:
```bash
# Recent tickets
curl "https://${ZENDESK_SUBDOMAIN}.zendesk.com/api/v2/tickets/recent.json" \
  -u "${ZENDESK_EMAIL}/token:${ZENDESK_API_KEY}"
```

**Store at**: `_memory/customers/support-tickets/`

### Segment CDP

**Data Pull**:
```bash
# Profile API
curl "https://profiles.segment.com/v1/spaces/${SEGMENT_WORKSPACE}/collections/users/profiles" \
  -u "${SEGMENT_API_KEY}:"
```

**Store at**: `_memory/integrations/segment/`, `_memory/customers/segments/`

## Normalization Standards

All ingested data MUST be normalized to markdown with YAML frontmatter:

```yaml
---
title: "[Integration] [Data Type] — [Date Range]"
type: ingestion
integration: [integration-name]
date: 2026-03-24T14:30:00Z
period: "YYYY-MM-DD to YYYY-MM-DD"
status: success | partial | failed
records: [count]
agent: ingest-agent
tags: [relevant, tags]
---

## Summary
[Key metrics and takeaways]

## Data
[Normalized data in tables or structured format]

## Trends
[Notable trends compared to previous period if available]
```

## Snapshot Format

Point-in-time snapshots at `_memory/analytics/_snapshots/` or `_memory/customers/_snapshots/`:

```yaml
---
title: "[Source] Snapshot — [Date]"
type: snapshot
date: 2026-03-24
integration: [source]
period: "YYYY-MM-DD to YYYY-MM-DD"
---

## Key Metrics
| Metric | Value | Change |
|--------|-------|--------|
| [metric] | [value] | [+/-]% |
```

## Logging

Every API call MUST be logged to `_memory/integrations/_logs/YYYY-MM-DD-integration-action.md`:

```yaml
---
title: "[Integration] [Action] — [Date]"
type: integration-log
integration: [name]
action: sync | query | snapshot
date: 2026-03-24T14:30:00Z
status: success | failed | partial
records: [count]
duration: Xs
---

[Details of what was fetched and where it was stored]
```
