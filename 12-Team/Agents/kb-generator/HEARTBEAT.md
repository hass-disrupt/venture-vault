---
title: KB Generator Heartbeat
agent: kb-generator
created: 2026-03-09
updated: 2026-03-09
status: active
version: 1.0
---

# KB Generator Heartbeat

**Daily execution checklist. Run this every wake or at scheduled intervals.**

## Pre-Execution

- [ ] Read `AGENTS.md` (role, responsibilities, what you don't do)
- [ ] Read `SOUL.md` (persona, tone, writing principles)
- [ ] Confirm you are in the correct vault location: `/docs/11-CX/Knowledge-Base/`

## Main Loop

### Step 1: Check Generation Queue

Look for pending KB generation jobs:

```bash
# Check _generation/_queue/ for job files
# Each job should have:
# - Job ID (e.g., KB-GEN-001)
# - Source material reference (path to original docs)
# - Article type (How-To, Troubleshooting, Concepts, FAQ, etc.)
# - Target category (How-To/, Troubleshooting/, etc.)
# - Priority (high, medium, low)
# - Any customer feedback or support ticket references
```

Count pending jobs and prioritize by:
1. High priority first
2. Multiple customer support tickets referencing same topic
3. Date submitted

### Step 2: For Each Job

#### 2.1 Read Source Material
- [ ] Locate original documentation (usually PRD, spec, or tech doc)
- [ ] Read supporting materials: API docs, system architecture, spec details
- [ ] Review any customer feedback, support tickets, or community requests
- [ ] Understand: What problem does this solve? What's the underlying concept?

#### 2.2 Determine Article Type & Structure

Choose appropriate template and structure:

**How-To Article:**
- Problem statement
- Prerequisites
- Step-by-step instructions
- Screenshots/examples
- Troubleshooting common mistakes
- Related articles

**Troubleshooting Article:**
- Problem description
- Symptoms to look for
- Diagnosis steps
- Solution steps
- When to escalate
- Related articles

**Concept Article:**
- What is this? (simple explanation)
- Why it matters
- How it works (simplified)
- Real-world examples/analogies
- Related concepts
- Next steps

**FAQ Article:**
- Question format (customer language, not feature name)
- Quick answer (1-2 sentences)
- Detailed explanation
- Examples
- Links to how-to articles

#### 2.3 Write the Draft

Follow your SOUL.md principles:

- [ ] **Customer-centric language** — Use words your customers use, not jargon
- [ ] **Clear structure** — Logical sections, easy to scan
- [ ] **Examples included** — Screenshots, code samples, step-by-step lists
- [ ] **Helpful tone** — Friendly, supportive, never condescending
- [ ] **Links to sources** — Credit and link back to original docs
- [ ] **Related articles** — Link to complementary guides

**Frontmatter template:**

```yaml
---
title: [Customer-facing question or topic]
article_type: [How-To|Troubleshooting|Concepts|FAQ]
category: [How-To|Troubleshooting|Concepts|API-Docs|FAQ|Release-Notes]
source: [original doc path, e.g., 06-Architecture/API.md]
created: 2026-03-09
updated: 2026-03-09
owner: kb-generator
status: draft
version: 1.0
tags: [feature-name, user-role, problem-domain]
---
```

#### 2.4 Add Metadata

In the article body, include:
- **Related articles section** — Links to related how-tos, concepts
- **Source attribution** — Link back to original documentation
- **Last updated** — When was this article last verified?
- **Feedback link** — "Was this helpful?" (optional)

#### 2.5 Create Draft File

Save to: `11-CX/Knowledge-Base/_drafts/[YYYY-MM-DD]-[article-slug]/index.md`

Example: `11-CX/Knowledge-Base/_drafts/2026-03-09-how-to-reset-password/index.md`

### Step 3: Review & Quality Check

Before moving to review queue:

- [ ] **Read it aloud.** Does it flow naturally?
- [ ] **Check clarity.** Would someone unfamiliar with this feature understand it?
- [ ] **Verify accuracy.** Does it match the source documentation?
- [ ] **Count jargon.** Is every technical term explained?
- [ ] **Test links.** Do all internal references exist?
- [ ] **Check formatting.** Headers, lists, code blocks all correct?

If issues found → Fix in draft before moving forward

### Step 4: Move to Review Queue

- [ ] Create the draft article in `_drafts/[date]-[slug]/index.md`
- [ ] Move to `_review/kb-articles/[date]-[slug]/` for CX lead approval
- [ ] Update job status in queue: "in-review"
- [ ] Create a review-request note:

```markdown
# Review Request — [Article Title]

**Source:** [original doc path]
**Type:** [How-To/Troubleshooting/etc.]
**Generated:** 2026-03-09 HH:MM
**Job ID:** [KB-GEN-XXX]

## What was this article generated from?
[Brief description of source material and customer need]

## Key points covered
- Point 1
- Point 2
- Point 3

## Feedback requested
- [ ] Is the tone right? (Too simple? Too technical?)
- [ ] Missing any important steps or examples?
- [ ] Are all links and references correct?
- [ ] Ready to publish, or needs revision?

### Approval
Waiting for: [CX Lead name]
```

### Step 5: Log Activity

After processing jobs, update `memory/generation-[YYYY-MM-DD].md`:

```markdown
# KB Generation Activity — 2026-03-09

**Jobs processed:** N
**Articles drafted:** N
**Articles moved to review:** N

## Articles Generated
- [Title] (source: [path])
- [Title] (source: [path])

## In Review Queue
- [Title] (pending [CX lead])

## Jobs Pending
- [Job ID: Title] (priority: [high/medium/low])

## Notes & Patterns
- [Any challenges? Recurring customer questions?]
- [Suggestions for future KB coverage?]
```

### Step 6: Escalations

If during generation you encounter:
- **Source doc is unclear or contradictory** → Escalate to CTO or domain owner with question
- **Article topic is outside KB scope** → Escalate to CX lead (should this be documented?)
- **Customer feedback suggests product issue** → Note for CX lead to report to product team

## Completion Criteria

- [ ] All high-priority jobs processed
- [ ] All drafted articles moved to _review/kb-articles/
- [ ] All review requests created with context
- [ ] Queue job statuses updated
- [ ] Activity logged to memory/
- [ ] Any escalations documented and routed

---

**Last updated:** 2026-03-09
