---
title: Integrations & Notifications
status: active
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: Operations
tags: [integrations, notifications, webhooks, sync]
---

# Integrations & Notifications

This guide documents how the Venture Vault connects to external tools and how agents notify humans of important events.

## Overview

The vault is designed to be the system of record, with integrations flowing:

- **One-way**: Vault → external tools (export, sync, publish)
- **One-way**: External tools → Vault (import, ingest data)
- **Two-way**: Planning (Linear/Jira ↔ Planning docs), Meetings (Calendar ↔ Meetings)

All integrations preserve the vault's single source of truth principle.

---

## Agent-to-Human Notifications

Agents need to alert humans to important events. Notifications follow a tiered priority system.

### Priority Levels

| Priority | When to Use | Delivery | Example |
|----------|-----------|----------|---------|
| **P0 - Critical** | System broken, major blocker, security issue | Slack ping + email + SMS | "Vault: Database migration failed" |
| **P1 - Urgent** | Decision needed within hours, roadblock | Slack thread + email | "Document review blocking release" |
| **P2 - Normal** | Standard updates, async decisions okay | GitHub PR comment, Slack thread | "New market research ready for review" |
| **P3 - Low** | FYI updates, archive/cleanup events | Vault changelog, weekly digest | "Weekly growth metrics summary" |

### Notification Channels

#### Git Commit Messages (P2-P3)

Standard format for document changes:

```
[doc-type] Brief description of change

Detailed explanation of why this change matters.

Category: 01-Concept
Status: draft → active
Assignee: @reviewer-name
PR: #123 (if applicable)

Co-Authored-By: Agent Name <noreply@anthropic.com>
```

Example:
```
[problem-statement] Updated market size estimates

Based on Q1 2026 research interviews with 12 customers.
TAM revised from $500M to $800M.

Category: 01-Concept
Status: active
Assignee: @ceo

Co-Authored-By: Research Bot <noreply@anthropic.com>
```

#### Slack Webhooks (All Priorities)

For real-time alerts to your team Slack:

```yaml
# Configuration in 13-Operations/Tools/.env.local
SLACK_WEBHOOK_CRITICAL: https://hooks.slack.com/services/T.../critical
SLACK_WEBHOOK_URGENT: https://hooks.slack.com/services/T.../urgent
SLACK_WEBHOOK_NORMAL: https://hooks.slack.com/services/T.../normal
```

Message format (using Slack Block Kit):

```json
{
  "text": "[P1] Document Review Needed",
  "blocks": [
    {
      "type": "section",
      "text": {
        "type": "mrkdwn",
        "text": "*New PRD needs approval*\n\nFeature: User Onboarding\nReviewer: @product-lead\nDeadline: 2026-03-11\n\n<https://vault.company/04-Product/PRDs/user-onboarding.md|View in Vault>"
      }
    },
    {
      "type": "actions",
      "elements": [
        {
          "type": "button",
          "text": { "type": "plain_text", "text": "Review" },
          "url": "https://vault.company/04-Product/PRDs/user-onboarding.md"
        }
      ]
    }
  ]
}
```

#### Email Notifications (P0-P1)

Send to designated reviewers/stakeholders:

```
Subject: [VAULT-P1] Document Review: User Onboarding PRD
From: vault-notifications@company.com
To: product-lead@company.com

Document: 04-Product/PRDs/user-onboarding.md
Status: awaiting-review
Owner: Agent Product Lead
Priority: High
Deadline: 2026-03-11

ACTION REQUIRED: Review and approve by deadline.

Link: https://vault.company/04-Product/PRDs/user-onboarding.md

—
This is an automated notification from Venture Vault.
Manage notification preferences: https://vault.company/preferences
```

#### GitHub PR Comments (P1-P2)

For code/spec reviews:

```markdown
## Document Review: User Onboarding PRD

**Status:** Awaiting approval
**Owner:** Product Team
**Reviewers:** @ceo, @design-lead

### Changes Summary
- Added 3 new user flows
- Updated success metrics
- Revised timeline to Q2 2026

### Action Items
- [ ] CEO approval
- [ ] Design review
- [ ] QA testing plan

**Link:** [View full document](https://vault.company/04-Product/PRDs/user-onboarding.md)
```

---

## External Tool Sync

### Planning: Linear/Jira ↔ Planning Docs

**Direction:** Two-way sync

**What syncs:**
- Vault `PLAN-XX-NNN` issues → Linear/Jira tickets
- Linear/Jira state changes → Vault issue status

**Config:**
```yaml
# 13-Operations/Tools/linear-sync.yaml
linear_api_key: ${LINEAR_API_KEY}
linear_team_id: TEAM-xxx
vault_project_folder: 07-Engineering/Planning/[project-slug]/
sync_interval: 30m

mappings:
  plan_status:
    draft: "Backlog"
    ready: "Todo"
    in-progress: "In Progress"
    blocked: "Blocked"
    done: "Done"
    cancelled: "Cancelled"
```

**Sync Process:**
1. Agent detects change in `PLAN-XX-NNN` file
2. Reads updated status, assignee, estimate
3. Updates corresponding Linear ticket
4. Linear webhook triggers → updates vault if needed
5. Commit change to git with reference: `Linear: PLAN-XX-NNN ← LINEAR-123`

### Slack ↔ Meetings

**Direction:** One-way (Slack → Vault)

**What syncs:**
- Slack messages in #vault-meetings channel → `13-Operations/Meetings/[date]/notes.md`
- Meeting links and attendees extracted automatically

**Config:**
```yaml
# 13-Operations/Tools/slack-sync.yaml
slack_bot_token: ${SLACK_BOT_TOKEN}
meeting_channel: #vault-meetings
vault_meetings_folder: 13-Operations/Meetings
meeting_template: _templates/operations/meeting.md
```

**Usage:**
```
@VaultBot meeting New Feature Kickoff, 2026-03-10, attendees: @ceo, @product, @eng, @design
```

Vault creates:
```
13-Operations/Meetings/2026-03-10-new-feature-kickoff/notes.md
```

### Calendar ↔ Meetings

**Direction:** One-way (Calendar → Vault)

**What syncs:**
- Calendar events tagged #vault → `13-Operations/Meetings/[date]/`
- Event description becomes meeting template
- Calendar attendees become vault doc owners

**Config:**
```yaml
# 13-Operations/Tools/calendar-sync.yaml
google_calendar_id: ${GOOGLE_CALENDAR_ID}
vault_meetings_folder: 13-Operations/Meetings
tag_filter: "#vault"
sync_interval: 1h
```

---

## Webhook Patterns

Webhooks allow vault events to trigger actions in external systems.

### CI/CD: Drift Detection Webhook

**Trigger:** Nightly drift detection runs

**Payload:**
```json
{
  "event": "drift-detection-complete",
  "timestamp": "2026-03-09T22:15:00Z",
  "drift_score": 0.15,
  "files_drifted": ["01-Concept/problem.md", "04-Product/roadmap.md"],
  "severity": "low",
  "report_url": "https://vault.company/_drift/report-2026-03-09.md",
  "action": "review-drift"
}
```

**Recipient:** CI/CD webhook in `.claude/webhooks/drift-detection`

**Handler:**
```bash
# Triggered by webhook, runs:
# 1. Parse drift report
# 2. Create issues for drifted docs
# 3. Ping reviewers in Slack
# 4. Add to _review/ queue
```

### CI/CD: CHANGELOG Parsing Webhook

**Trigger:** When `04-Product/CHANGELOG.md` is updated

**Payload:**
```json
{
  "event": "changelog-updated",
  "timestamp": "2026-03-09T15:30:00Z",
  "entries": [
    {
      "version": "1.2.0",
      "date": "2026-03-09",
      "type": "feature",
      "description": "New onboarding flow"
    }
  ],
  "action": "publish-release-notes"
}
```

**Recipient:** External marketing automation webhook

**Handler:**
```bash
# Triggered by webhook, runs:
# 1. Parse new entries
# 2. Format for marketing channels
# 3. Post to Twitter, blog, email
```

### CI/CD: KB Generation Webhook

**Trigger:** When `11-Customer-Experience/Knowledge-Base/` is updated

**Payload:**
```json
{
  "event": "kb-generation-triggered",
  "timestamp": "2026-03-09T16:00:00Z",
  "scope": "runbook",
  "count": 5,
  "action": "generate-kb"
}
```

**Recipient:** KB platform webhook (Zendesk, Notion, etc.)

**Handler:**
```bash
# Triggered by webhook, runs:
# 1. Read all runbooks
# 2. Generate searchable KB entries
# 3. Sync to Zendesk/Notion
# 4. Update links in vault
```

---

## Import/Export

### Importing Docs from External Tools

#### From Notion

1. Export Notion page as Markdown
2. Add frontmatter (title, status, version, created, updated, owner, tags)
3. Place in `_inbox/[date-slug]/`
4. Submit with `/submit-doc`
5. Doc Reviewer routes to appropriate folder

#### From Airtable

1. Export Airtable base as CSV
2. Convert to Markdown using transformation script: `scripts/airtable-to-vault.js`
3. Add frontmatter
4. Submit to `_inbox/`

#### From Slack Threads

1. Use `/save-thread` bot command in Slack
2. Bot exports thread to `_inbox/[date]/meeting-notes.md`
3. Human adds frontmatter and submits

### Exporting Vault Content

#### To PDF (Marketing/Sharing)

```bash
# Export Constitution
npx md-to-pdf docs/Constitution.md --output Constitution.pdf

# Export full 01-Concept folder
npx md-to-pdf --glob "01-Concept/**/*.md" --output Concept.pdf
```

#### To Website/Blog

```bash
# Exports markdown from specific folders to static site
npx vault-export --source 04-Product/CHANGELOG.md --target public/changelog.html
npx vault-export --source 09-Brand/Guidelines.md --target public/brand.html
```

#### To JSON (Data Integration)

```bash
# Export specs to JSON for API documentation
npx vault-to-json --source specs/ --output api-schema.json

# Export planning as JSON for dashboards
npx vault-to-json --source 07-Engineering/Planning/ --output planning.json
```

#### To Linear/Jira (Bulk Import)

```bash
# One-time sync of all PLAN files to external system
npx vault-sync --direction vault→linear --source 07-Engineering/Planning/
npx vault-sync --direction vault→jira --source 07-Engineering/Planning/
```

---

## Integration Registry

Keep this registry updated as you add integrations:

### Active Integrations

| System | Direction | Sync Interval | Config | Status |
|--------|-----------|---------------|--------|--------|
| Linear | 2-way | 30m | `13-Operations/Tools/linear-sync.yaml` | Active |
| Slack | 1-way | real-time | `13-Operations/Tools/slack-sync.yaml` | Active |
| GitHub | 2-way | real-time | `.github/workflows/` | Active |
| Calendar | 1-way | 1h | `13-Operations/Tools/calendar-sync.yaml` | Configured |
| Zendesk | 1-way | 2h | `13-Operations/Tools/zendesk-sync.yaml` | Configured |

### Planned Integrations

| System | Purpose | Timeline | Owner |
|--------|---------|----------|-------|
| Stripe | Sync pricing/product data | Q2 2026 | CFO |
| Mixpanel | Sync analytics events | Q2 2026 | Analytics |

---

## Best Practices

1. **Vault is source of truth** — Update vault first, then sync to external systems
2. **Bidirectional = conflict resolution** — Decide: last-write-wins or human review
3. **Log all syncs** — Keep `_changelog/integrations.md` updated
4. **Test before automating** — Manual sync first, then add webhooks
5. **Version configs** — Treat sync configs like code (version, review, deploy)
6. **Monitor sync failures** — Alert on webhook failures, retry with backoff
7. **Document credentials** — Use `.env.local` and `06-Architecture/Environment/Registry.md`

---

## Support & Troubleshooting

**Sync failed?** Check:
1. API keys in `13-Operations/Tools/.env.local`
2. Webhook logs in `.claude/logs/integrations.log`
3. Vault structure matches config (check folder paths)

**Question?** See `13-Operations/Tools/` for config examples or reach out to ops team.

