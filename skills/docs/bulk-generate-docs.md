---
skill: bulk-generate-docs
command: /bulk-generate-docs
version: "1.0"
status: active
created: 2026-03-09
updated: 2026-03-09
owner: Operations
tags: [skill, docs, generation, bulk]
---

# Skill: Bulk Generate Documents

Generate multiple documents at once (e.g., all ICPs, all personas, all runbooks).
Useful when starting a project or creating a full suite of documents.

## When to Use

- Planning phase: Need multiple ICPs and personas
- Launch prep: Need all support runbooks
- Competitive analysis: Need multiple competitor profiles
- Team setup: Need all agent profiles
- Content production: Need content/case studies in bulk

## What It Does

1. **Identifies** document type and templates needed
2. **Reads** all relevant templates from `_templates/`
3. **Generates** documents for each item in your list
4. **Submits** all docs to `_inbox/` as a batch
5. **Creates** submission manifest
6. **Notifies** doc reviewer of batch

## Prerequisites

- Know which document type you need (ICP, persona, runbook, etc.)
- Have template available in `_templates/[category]/`
- Have list of items to generate (customer segments, agents, etc.)

## Steps

### Step 1: Identify Document Type

Choose which type of doc to generate:

| Type | Template | Target Folder | Count |
|------|----------|---------------|-------|
| **Ideal Customer Profile (ICP)** | `_templates/concept/icp.md` | `01-Concept/Target-Audience/ICPs/` | Usually 3-5 |
| **Early Customer Profile (ECP)** | `_templates/concept/ecp.md` | `01-Concept/Target-Audience/ECPs/` | Usually 1-3 |
| **User Persona** | `_templates/concept/persona.md` | `01-Concept/Target-Audience/Personas/` | Usually 3-5 |
| **Support Runbook** | `_templates/cx/runbook.md` | `11-Customer-Experience/Support/Runbooks/` | As needed |
| **Sales Playbook** | `_templates/sales/playbook.md` | `10-Sales/Playbooks/` | As needed |
| **Interview Template** | `_templates/research/interview.md` | `14-Research/Customer/` or `Expert/` | Per interview |
| **Competitor Profile** | `_templates/concept/competitor-analysis.md` | `01-Concept/Competitors/` | Per competitor |

### Step 2: Gather Your List

Create a list of items to generate. Format as YAML or JSON:

**Example: Generating 4 ICPs**

```yaml
doc_type: icp
template: _templates/concept/icp.md
target_folder: 01-Concept/Target-Audience/ICPs
items:
  - id: icp-enterprise-finance
    name: "Enterprise Finance Manager"
    company_size: 1000+
    industry: Financial Services
    pain_points:
      - Compliance requirements
      - Multi-currency complexity
      - Audit trail requirements
```

### Step 3: Generate Documents

Create document file for each item. Template processing:

```
Read: _templates/concept/icp.md
For each item in list:
  1. Copy template
  2. Replace placeholders with item data
  3. Fill in frontmatter (title, created, owner, etc.)
  4. Save to: [target_folder]/[slug].md
```

### Step 4: Submit All Docs to Inbox

Create batch submission:

```yaml
submission_id: SUB-BATCH-001
batch_name: "4 Ideal Customer Profiles"
date_submitted: 2026-03-09
submitted_by: Product Team
doc_type: icp
target_folder: 01-Concept/Target-Audience/ICPs
priority: high
```

### Step 5: Create Batch Manifest

Create index of all documents in batch. Include:

- Document titles and filenames
- TAM estimates for each
- Review priorities
- Reviewer checklist

### Step 6: Notify Reviewer

Update inbox with notification so doc team knows batch is ready.

## Variations by Document Type

### Generating Multiple Support Runbooks

```yaml
doc_type: support_runbook
template: _templates/cx/runbook.md
items:
  - id: runbook-account-recovery
    title: "Account Recovery Procedure"
    scenario: "User locked out of account"
    priority: high
```

### Generating Competitor Profiles

```yaml
doc_type: competitor_analysis
template: _templates/concept/competitor-analysis.md
items:
  - id: competitor-slack
    name: "Slack"
    market_position: "Market leader in team communication"
    strengths: [integrations, ux, funding, team size]
    weaknesses: [pricing, feature bloat, no offline]
```

## Automation Tip

Create a script to batch-generate from CSV. Store in `scripts/bulk-generate-docs.sh`.

## Common Mistakes

❌ **Don't:** Generate without checking templates exist
✓ **Do:** Read templates first, understand structure

❌ **Don't:** Submit 20 docs expecting instant review
✓ **Do:** Start with smaller batches (3-5 docs)

❌ **Don't:** Leave generated docs with placeholder content
✓ **Do:** Ensure each doc is complete before submitting

❌ **Don't:** Forget submission.yaml metadata
✓ **Do:** Complete batch manifest so reviewers understand context

## Tips

1. **Start small:** Generate 3-5 docs first, iterate
2. **Gather data:** Have detailed list before generating
3. **Quality over quantity:** Better to have 3 great ICPs than 10 mediocre ones
4. **Get feedback:** Submit batch for review, refine based on comments
5. **Build library:** Keep completed docs as templates for future rounds

## Related Skills

- `/generate-icp` — Create single ICP
- `/generate-persona` — Create single persona
- `/generate-runbook` — Create single runbook
- `/submit-doc` — Submit documents to inbox

---

**Next:** Submit batch for review. Iterate based on feedback. Build documentation culture.

