---
skill: generate-kb
command: /generate-kb
version: "1.0"
---

# Skill: Run KB Generation Pipeline

## When to Use

When the Knowledge Base needs new or updated customer-facing articles. Triggers:
1. Product CHANGELOG.md updated
2. Drift detected on a source doc mapped in _sources.yaml
3. Support Runbook added/updated
4. PRD marked as shipped
5. Manual trigger

## Steps

1. **Check for pending jobs:** Read `11-Customer-Experience/Knowledge-Base/_generation/_queue/`
2. **If no pending jobs, check for triggers:**
   - Read `_sources.yaml` for source→article mappings
   - Compare `updated` dates of source docs vs. target articles
   - If source is newer → create a job in `_queue/`
3. **For each job:**
   a. Read the source doc(s) listed in the job
   b. Read the appropriate template from `_templates/` (how-to, troubleshooting, concept, faq, release-note)
   c. Read `_generation/config.yaml` for tone, audience, and format settings
   d. Generate the article draft following the template structure
   e. Add proper KB frontmatter (title, slug, category, template, status: draft, source_docs, generated: true)
   f. Place the draft in `Knowledge-Base/_review/`
   g. Update the job status to `completed`
4. **Log the run:** Create `_generation/_log/YYYY-MM-DD-[slug].md` with results

## Article Quality Guidelines

- Write for the audience defined in config.yaml (default: end-user, grade-8 reading level)
- Use the tone from config.yaml (default: friendly-professional)
- Stay under max_length_words from config.yaml (default: 1500)
- Never expose internal doc paths, agent names, or SDD terminology to customers
- Always include a "Related Articles" section

## Validation Checklist

- [ ] Draft has complete KB frontmatter
- [ ] source_docs accurately lists all internal docs used
- [ ] Article follows the template structure
- [ ] Tone matches config.yaml settings
- [ ] No internal/technical jargon exposed to customers
- [ ] Run is logged in _generation/_log/
