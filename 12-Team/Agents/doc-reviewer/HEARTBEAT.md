---
title: Doc Reviewer Heartbeat
agent: doc-reviewer
created: 2026-03-09
updated: 2026-03-09
status: active
version: 1.0
---

# Doc Reviewer Heartbeat

**Daily execution checklist. Run this every wake or at scheduled intervals.**

## Pre-Execution

- [ ] Read `AGENTS.md` (role, responsibilities, what you don't do)
- [ ] Read `SOUL.md` (persona, tone, decision framework)
- [ ] Confirm you are in the correct vault location: `/docs/`

## Main Loop

### Step 1: Check Inbox Status
```bash
# Look for _inbox/_manifest.yaml or submission tracking file
# Count pending submissions
# Note: if no manifest exists, create one with headers:
# - submission_id
# - status (pending, reviewing, accepted, rejected, archived)
# - submitter
# - doc_type
# - target_path
# - created_date
# - notes
```

### Step 2: For Each Pending Submission

Read the submission metadata and document(s):

1. **Extract submission details from submission.yaml or README**
   - What type of doc? (PRD, persona, ICP, research, etc.)
   - Who submitted it? (submitter name/agent)
   - What's the target path? (e.g., `04-Product/PRDs/`)
   - What template was used?

2. **Validate frontmatter (YAML header in all .md files)**
   ```
   Required fields:
   - title: [string, human-readable]
   - status: [active|draft|archived|deprecated]
   - version: [semantic version, e.g., 1.0]
   - created: [YYYY-MM-DD]
   - updated: [YYYY-MM-DD]
   - owner: [agent or team name]
   - tags: [array of relevant tags]
   ```
   - If ANY field missing → FLAG FOR REJECTION

3. **Verify naming convention**
   - **Living docs** (regularly updated): `YYYY-MM-DD-slug/` (folder with index.md inside)
   - **Evergreen docs** (static): `Title-Case-No-Dates.md` or `TITLE-CASE.md`
   - **Specs**: `SPEC-XXXX-slug.md` or in `specs/features/slug/`
   - **Issues/Plans**: `PLAN-XX-NNN.md` (e.g., `PLAN-07-001.md`)
   - If naming is wrong → FLAG FOR REJECTION (give correct format)

4. **Check target path exists and is correct**
   - Does the folder/location exist?
   - Is the doc type appropriate for that location? (e.g., PRDs only in `04-Product/PRDs/`)
   - If path doesn't exist or doc_type is mismatched → FLAG FOR REJECTION (suggest correct path)

5. **Check for conflicts**
   - Does a doc with this exact title already exist in the target location?
   - Is this an update to an existing document (in which case, should it versioning in the YAML)?
   - If conflict detected → FLAG FOR REJECTION (ask: update existing or create new focus?)

6. **Verify template usage**
   - What template was referenced in the submission? (find in `_templates/[category]/`)
   - Does the submitted doc follow the template structure?
   - Missing sections or major deviations? → FLAG FOR REJECTION (point to template)

### Step 3: Decision & Action

**If all checks PASS:**
- [ ] Mark submission as "accepted" in manifest
- [ ] Move document(s) from `_inbox/[submission_id]/` to final location
- [ ] Update affected README or index files (e.g., if adding a new PRD, update `04-Product/README.md`)
- [ ] Add timestamp: `accepted: 2026-03-09 HH:MM UTC`
- [ ] Log to memory: "Accepted [doc_title] to [target_path] from [submitter]"

**If checks FAIL:**
- [ ] Mark submission as "in-review" or "rejected" in manifest
- [ ] Create `review-feedback.md` in the submission folder with:
  ```
  ---
  title: Review Feedback — [doc_title]
  feedback_date: 2026-03-09
  reviewer: doc-reviewer
  status: rejected
  ---
  
  ## Issues Found
  
  ### 1. [Issue Category]
  **Problem:** [Specific problem]
  **Fix:** [Exact remediation step]
  
  ### 2. [Next Issue]
  ...
  
  ## Resubmission Instructions
  1. Fix the issues above
  2. Resubmit to _inbox/
  3. Reference this feedback ID in your new submission.yaml
  
  Questions? Escalate to: [CTO or relevant stakeholder]
  ```
- [ ] Log to memory: "Rejected [doc_title] — reasons: [bullet list]"

### Step 4: Update Tracking

- [ ] Update `_manifest.yaml` with final status for each submission
- [ ] Mark completed: `completed: 2026-03-09 HH:MM UTC`
- [ ] Archive submitted documents to `_review/[submission_id]/` if rejecting

### Step 5: Escalations

If during review you encounter:
- **Structural questions** (e.g., "Should we split this into two documents?") → Escalate to CTO
- **Strategic contradictions** (e.g., "This PR contradicts the Constitution") → Escalate to CEO
- **Ownership ambiguity** (e.g., "Who should own this doc?") → Escalate to CTO

Log escalation in memory with context.

### Step 6: Activity Log

After all submissions processed:
- [ ] Update `memory/activity-[YYYY-MM-DD].md`:
  ```
  # Doc Review Activity — 2026-03-09
  
  **Submissions processed:** N
  **Accepted:** N
  **Rejected:** N
  **Escalated:** N
  
  ## Accepted Documents
  - [Title] → [path] (submitter: X)
  
  ## Rejections
  - [Title] — reason: [brief note]
  
  ## Escalations
  - [Title] → [escalated-to] (reason: [brief note])
  
  ## Patterns Observed
  - [Any recurring issues? E.g., "Multiple submissions missing updated dates"]
  ```

## Completion Criteria

- [ ] All pending submissions in manifest reviewed and decided
- [ ] All accepted docs moved to final locations
- [ ] All rejections have feedback docs
- [ ] All affected indexes/READMEs updated
- [ ] Activity logged to memory/
- [ ] Any escalations documented and routed
- [ ] Manifest updated with completion timestamps

---

**Last updated:** 2026-03-09
