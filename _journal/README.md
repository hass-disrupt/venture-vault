---
title: "Journal — Decision Logs & Standups"
status: active
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: team
tags: [operations, reflection, decisions]
---

# Journal

## Purpose

The Journal is your personal, real-time workspace for capturing decisions, learnings, and priorities. Use it for:

- **Daily standups** — What happened today? What's blocking progress? What's next?
- **Decision logs** — When you make an important decision, why did you make it? What alternatives did you consider?
- **Reflection entries** — Weekly reviews of what worked, what didn't, and what you're learning
- **Open questions** — Problems you're thinking about; reasoning through trade-offs

## Format

Use date-first naming: `YYYY-MM-DD.md`

Each entry should include:

```markdown
---
date: 2026-03-09
type: standup | decision | reflection | thinking
status: active | archived
tags: [relevant-tags]
---

# [Date] — [Type]

## Decisions Made
- [Decision 1]: [Why this choice?]
- [Decision 2]: [What alternatives existed?]

## Rationale
[Reasoning for today's decisions. What constraints or information drove them?]

## Open Questions
- [Question you're thinking about]
- [Decision pending]
- [Risk you're monitoring]

## Tomorrow's Priorities
1. [Top priority]
2. [Secondary priority]
3. [Nice to do]

## Blockers
[What's preventing progress? Who can help?]
```

## Workflow

1. **Write daily standup** — End of day or start of next day, 10 minutes
2. **Log decisions immediately** — When you make a choice, capture the reasoning (prevents decision fatigue later)
3. **Weekly reflection** — Sundays or start of week; review what worked, what didn't
4. **Archive when done** — Move old entries to the archive; this stays current

## Visibility

- **Personal entries** — Keep here; not shared with team
- **Decisions needed from team** — Escalate to team channels or meetings
- **Decisions made by team** — Link to relevant planning docs (`07-Engineering/Planning/`)
- **Risk monitoring** — If risks escalate, escalate to leadership

## Don't Use This For

- Detailed planning documents (use `07-Engineering/Planning/`)
- Code specifications (use `specs/`)
- Product requirements (use `04-Product/PRDs/`)
- Team coordination (use `13-Operations/Meetings/`)

## Maintenance

- Review monthly for patterns (what decisions come up repeatedly?)
- Archive entries older than 3 months unless they contain important reference material
- If something from journal becomes significant, move it to appropriate vault location
- Share key insights with team during retrospectives

---

**Last Updated:** 2026-03-09  
**Owner:** Team (personal usage)  
**Review Cycle:** Weekly personal review; monthly team patterns review
