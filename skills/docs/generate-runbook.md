---
skill: generate-runbook
command: /generate-runbook
version: "1.0"
template: _templates/cx/runbook.md
target: 11-Customer-Experience/Support/Runbooks/[issue-slug].md
---

# Skill: Generate Support Runbook

## When to Use

When a recurring support issue needs a documented resolution procedure.

## Steps

1. **Read the template:** Copy `_templates/cx/runbook.md`
2. **Fill in each section:**
   - **Symptoms:** What the customer reports (their words, not technical jargon)
   - **Diagnosis:** Step-by-step triage. Use if/then decision tree format
   - **Resolution:** Separate by root cause. Each root cause gets its own fix
   - **Customer Communication:** Draft message template
   - **Prevention:** How to prevent recurrence — may reference a planning issue
3. **Set severity and estimated resolution time in frontmatter**
4. **Submit via _inbox/:** target_path: `11-Customer-Experience/Support/Runbooks/[issue-slug].md`

## Post-Creation

- Check if this runbook should trigger a KB article: add a mapping to `11-Customer-Experience/Knowledge-Base/_sources.yaml`
