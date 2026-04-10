---
title: "[Phase Name] — Data Flow & Integration"
status: "template"
version: "1.0"
created: "2026-03-12"
updated: "2026-03-12"
owner: "Architecture Lead"
tags: ["phase", "data-flow", "integration", "architecture"]
---

# [Phase Name] — Data Flow & Integration

<!-- GUIDANCE: Document how data moves through the system in this phase.
Use ASCII diagrams, table descriptions, and explicit flow narratives.
This helps engineers understand: where data originates, how it transforms, where it's stored, and where it's consumed.
Prevents downstream misunderstandings and integration issues. -->

**Phase:** PX
**Updated:** 2026-03-12
**Owner:** [Architecture Lead]

## System Architecture Diagram

<!-- GUIDANCE: Draw a simple ASCII diagram showing major components and data flow.
Use arrows to show direction of data movement. Keep it focused on THIS phase's changes.
Example:

    ┌─────────────┐
    │   Frontend  │
    └──────┬──────┘
           │ HTTP POST /inventory
           ↓
    ┌─────────────────────────┐
    │   API (Express/Hono)    │
    └──────┬──────────────────┘
           │ SQL INSERT
           ↓
    ┌─────────────┐
    │  PostgreSQL │
    └─────────────┘

Replace with your architecture. -->

```
[Draw ASCII diagram of data flow]

Legend:
→ = Synchronous request/response
⇒ = Asynchronous (message queue, webhook)
↔ = Bidirectional
```

## Data Sources

<!-- GUIDANCE: Where does data originate in this phase?
Include: source system, protocol, frequency, format, volume estimate, auth method. -->

| Source | System | Protocol | Frequency | Format | Volume | Auth |
|--------|--------|----------|-----------|--------|--------|------|
| [Source 1] | [System name] | [HTTP, gRPC, direct DB, etc.] | [real-time, batch, polling] | [JSON, CSV, binary] | [est. records/sec or GB/month] | [OAuth, API key, mTLS] |
| [Source 2] | [System name] | [Protocol] | [Frequency] | [Format] | [Volume] | [Auth method] |

## Transformations

<!-- GUIDANCE: What happens to data between source and destination?
Include: validation, enrichment, aggregation, deduplication, encryption, format conversion.
Be specific about where transformation happens (backend service, ETL, database trigger, etc.). -->

### Transformation 1: [Name]
- **Input:** [Source data shape]
- **Process:** [What transformation occurs and where (e.g., "Service X validates against schema Y", "SQL aggregation in database trigger")]
- **Output:** [Resulting data shape]
- **Error Handling:** [What happens if transformation fails]

### Transformation 2: [Name]
- **Input:** [Source data shape]
- **Process:** [What transformation occurs]
- **Output:** [Resulting data shape]
- **Error Handling:** [What happens if transformation fails]

## Data Destinations

<!-- GUIDANCE: Where does data flow to after processing?
Include: destination system, storage type, sync/async, consistency model, retention. -->

| Destination | System | Storage | Mode | Consistency | Retention |
|-------------|--------|---------|------|-------------|-----------|
| [Destination 1] | [System name] | [PostgreSQL, Redis, S3, etc.] | [sync/async] | [strong/eventual] | [forever, X days, until purged] |
| [Destination 2] | [System name] | [Storage type] | [Mode] | [Consistency model] | [Retention] |

## Event / Message Flows

<!-- GUIDANCE: If using async patterns (Kafka, RabbitMQ, webhooks, AWS SNS/SQS),
document each event type: schema, publishing service, consuming services, retry policy. -->

### Event: [Event Name]
- **Published by:** [Service]
- **Consumed by:** [Service 1, Service 2]
- **Schema:**
  ```json
  {
    "id": "event-UUID",
    "type": "entity.action",
    "timestamp": "ISO-8601",
    "data": {
      "field1": "type",
      "field2": "type"
    }
  }
  ```
- **Delivery Guarantee:** [at-most-once, at-least-once, exactly-once]
- **Retry Policy:** [exponential backoff, max retries, DLQ]
- **Latency SLA:** [e.g., "within 5 seconds"]

## API Contracts (High-Level)

<!-- GUIDANCE: Reference the detailed API spec in 08-api-contracts.md,
but summarize key endpoints and data exchange here for context. -->

| Endpoint | Method | Request | Response | Consumer |
|----------|--------|---------|----------|----------|
| `/api/[resource]` | GET/POST/PATCH | [data shape] | [data shape] | [Frontend, Service X] |
| `/api/[resource]/:id` | GET/PATCH/DELETE | [data shape] | [data shape] | [Frontend] |

See **08-api-contracts.md** for full TypeScript types, auth, and rate limits.

## Data Consistency & Synchronization

<!-- GUIDANCE: How is data kept consistent across systems?
Address: eventual consistency timeframes, conflict resolution, backup/recovery, data validation. -->

- **Consistency Model:** [Strong consistency (transactions) / Eventual consistency]
- **Sync Mechanism:** [How systems stay in sync: DB transactions, message queue, polling, webhooks]
- **Conflict Resolution:** [What happens if two systems write simultaneously: last-write-wins, application logic, manual intervention]
- **Recovery Plan:** [How to repair data if sync fails: replayable logs, snapshot restore, manual correction]

## Performance & Scalability Notes

<!-- GUIDANCE: Any assumptions about data volume, throughput, or latency that affect the design.
Example: "Assumes <100 requests/sec per region", "Database indexed on user_id for <100ms query latency" -->

- [Volume assumption or constraint]
- [Latency assumption]
- [Indexing/caching strategy for this phase]
- [Future scaling considerations]

---

**Related Documents:**
- **04-schema.md** — Database schema details
- **08-api-contracts.md** — Full API specifications
- **06-Architecture/ADRs/** — Architectural decisions on data patterns
