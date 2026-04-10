---
skill: generate-solution
command: /generate-solution
version: "1.0"
template: _templates/concept/solution.md
target: 01-Concept/Solution.md
---

# Skill: Generate Solution Overview

## When to Use

When the venture needs a Solution document that describes the product concept at a high level.

## Prerequisites

- `01-Concept/Problem.md` MUST exist — the solution responds to the problem
- Review `01-Concept/JTBD.md` if it exists
- Review `Constitution.md` for vision alignment

## Steps

1. **Read the template:** Copy `_templates/concept/solution.md`
2. **Gather context:**
   - Read `01-Concept/Problem.md` — the solution must directly address every pain point
   - Read `01-Concept/JTBD.md` if it exists — the solution must serve the primary job
   - Read `Constitution.md` for vision/mission alignment
   - Read competitor analysis in `01-Concept/Competitor-Analysis.md` if it exists
3. **Fill in each section:**
   - **One-Line Summary:** Use the format: "[Product Name] helps [target user] [achieve outcome] by [mechanism]."
   - **How It Works:** Describe the user experience, not the technology. What does the user DO?
   - **Key Differentiators:** Must directly counter the weaknesses of alternatives from Problem.md
   - **Core Assumptions:** List testable hypotheses. Each should have a validation method.
   - **What This Is NOT:** Prevent scope creep. Be explicit about boundaries.
   - **Success Criteria:** Tie metrics back to the problem's impact numbers.
4. **Set frontmatter:** `status: draft`, `owner: CEO`
5. **Submit via _inbox/:** target_path: `01-Concept/Solution.md`

## Validation Checklist

- [ ] One-Line Summary follows the template format
- [ ] Every pain from Problem.md is addressed (or explicitly deferred in "What This Is NOT")
- [ ] Differentiators are specific and verifiable, not vague
- [ ] Core Assumptions are testable
- [ ] Success Criteria are measurable
