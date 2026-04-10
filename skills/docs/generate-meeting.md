---
skill: generate-meeting
command: /generate-meeting
version: "1.0"
template: _templates/operations/meeting.md (or 13-Operations/Meetings/_templates/meeting.md)
target: 13-Operations/Meetings/YYYY-MM-DD-[meeting-slug]/
---

# Skill: Generate Meeting Document

## When to Use

When documenting a meeting: standup, sprint planning, investor update, 1-on-1, customer call.

## Steps

1. **Determine the meeting type slug:** weekly-standup, sprint-planning, investor-update, 1on1-[person], customer-call-[company], ad-hoc-[topic]
2. **Create the target folder:** `13-Operations/Meetings/YYYY-MM-DD-[meeting-slug]/`
3. **Create these files:**
   - `notes.md` — Agenda, attendees, discussion points, decisions
   - `transcript.md` — Full transcript (if recorded; optional)
   - `action-items.md` — Decisions made, owners, deadlines
4. **In notes.md:**
   - List all attendees
   - Capture each agenda item with discussion summary
   - Clearly mark decisions with **DECISION:** prefix
   - Note any disagreements or open questions
5. **In action-items.md:**
   - Table format: Action | Owner | Deadline | Status
   - Every action must have an owner and deadline
6. **Submit via _inbox/:** target_path: `13-Operations/Meetings/YYYY-MM-DD-[slug]/`
