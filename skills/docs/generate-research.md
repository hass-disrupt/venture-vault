---
skill: generate-research
command: /generate-research
version: "1.0"
template: _templates/research/research.md
target: 14-Research/[type]/YYYY-MM-DD-[topic-slug]/research.md
---

# Skill: Generate Research Document

## When to Use

When conducting any type of research: market analysis, competitive intelligence, product research, technical evaluation, brand research.

## Steps

1. **Determine the research type:** market | competitor | product | technical | brand
2. **Read the template:** Copy `_templates/research/research.md`
3. **Create the target folder:** `14-Research/[type]/YYYY-MM-DD-[topic-slug]/`
4. **Optionally create companion files:**
   - `questions.md` — Research questions driving the investigation
   - `answers.md` — Structured answers to those questions
5. **Fill in each section:**
   - **Objective:** What question are we trying to answer?
   - **Methodology:** How was this research conducted? Sources, tools, approaches
   - **Findings:** Organized by theme or question. Use data and evidence
   - **Implications:** So what? How does this affect our venture decisions?
   - **Next Steps:** What actions follow from these findings?
6. **Submit via _inbox/:** target_path: `14-Research/[type]/YYYY-MM-DD-[topic-slug]/`

## Validation Checklist

- [ ] Research type is set in frontmatter
- [ ] Objective is a clear, answerable question
- [ ] Findings cite sources
- [ ] Implications connect to venture decisions
- [ ] Next steps are actionable
