---
name: memory-log-integration
description: "Instructions for logging integration API calls. Preloaded into research-agent and ingest-agent."
user-invocable: false
---

# Memory Log Integration Skill

Every external API call made by any agent MUST be logged.

## Log Location

`_memory/integrations/_logs/YYYY-MM-DD-HHmm-integration-action.md`

## Log Template

```yaml
---
title: "[Integration] [Action] — [Timestamp]"
type: integration-log
integration: exa-ai | parallel-ai | ga4 | hubspot | intercom | zendesk | segment | mixpanel | salesforce | cdp
action: search | sync | query | snapshot | fetch
date: 2026-03-24T14:30:00Z
status: success | failed | partial | rate-limited
records_processed: 0
duration_seconds: 0
error: null
---

## Request
- **Endpoint**: [URL]
- **Method**: [GET/POST]
- **Parameters**: [key params, no secrets]

## Response
- **Status Code**: [200/400/etc]
- **Records Returned**: [count]

## Data Written To
- [file path 1]
- [file path 2]

## Notes
[Any relevant observations about the data quality, rate limits, etc.]
```

## Rules

1. **Never log API keys or tokens** — only log the endpoint and non-sensitive parameters
2. **Always log failures** — failed calls are as important as successes
3. **Include duration** — helps track API performance over time
4. **Link to output** — always note where the resulting data was stored
