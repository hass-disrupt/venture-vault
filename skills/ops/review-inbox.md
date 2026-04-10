---
skill: review-inbox
command: /review-inbox
version: "1.0"
---

# Skill: Review Inbox (Doc Reviewer)

## When to Use

When processing pending submissions in `_inbox/`. This skill is primarily for the Doc Reviewer agent.

## Steps

1. **Read `_inbox/_manifest.yaml`** for pending submissions
2. **For each pending submission:**
   a. Read `submission.yaml` for metadata
   b. Read the submitted document(s)
   c. **Validate:**
      - [ ] YAML frontmatter is complete (title, status, version, dates, owner, tags)
      - [ ] `target_path` is correct per the vault navigation guide
      - [ ] Naming conventions are followed (Kebab-Case, YYYY-MM-DD for living docs)
      - [ ] No conflicts with existing docs at the target path
      - [ ] No broken references to other docs
      - [ ] Content doesn't contradict Constitution.md or existing approved docs
   d. **Decide:**
      - **ACCEPT:** Move to `target_path`. Update folder README/index if needed. Remove from _inbox/
      - **ACCEPT WITH EDITS:** Fix minor issues (frontmatter, naming), then route. Note edits
      - **REJECT:** Move to `_review/Rejected/` with `review-feedback.md`. Remove from _inbox/
3. **Update `_inbox/_manifest.yaml`** — remove processed submissions
4. **If rejecting**, create `review-feedback.md` with:
   - Specific, actionable feedback
   - Checklist of required changes
   - Resubmission instructions

## Validation Checklist

- [ ] All pending submissions processed
- [ ] _manifest.yaml is up to date
- [ ] Rejected submissions have review-feedback.md
- [ ] Target folder READMEs updated for accepted docs
