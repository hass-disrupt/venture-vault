---
skill: generate-adr
command: /generate-adr
version: "1.0"
template: _templates/architecture/adr.md
target: 06-Architecture/ADRs/YYYY-MM-DD-ADR-NNN-[slug]/adr.md
---

# Skill: Generate Architecture Decision Record

## When to Use

When a significant technical decision is being made: framework choices, database design, API patterns, authentication strategy, infrastructure decisions.

## Prerequisites

- Identify the decision to be made
- Research alternatives
- Check existing ADRs in `06-Architecture/ADRs/` for context and numbering

## Steps

1. **Determine the ADR number:** Check the highest existing ADR number and increment by 1
2. **Read the template:** Copy `_templates/architecture/adr.md`
3. **Create the target folder:** `06-Architecture/ADRs/YYYY-MM-DD-ADR-NNN-[slug]/`
4. **Fill in each section:**
   - **Context:** What forces are at play? Technical constraints, business requirements, team capabilities, timeline pressure
   - **Options Considered:** Minimum 2 options, each with concrete pros/cons. Include "do nothing" if applicable
   - **Decision:** State clearly what was chosen and why
   - **Consequences:** Separate positive, negative, and risks. Be honest about trade-offs
5. **Set frontmatter:** `status: proposed`, `owner: CTO`
6. **Submit via _inbox/:** target_path: `06-Architecture/ADRs/YYYY-MM-DD-ADR-NNN-[slug]/`

## Post-Creation

- After the ADR is accepted, update `status: accepted` in frontmatter
- If the ADR affects the SDD spec, create a change proposal using `/create-change`
- If the ADR introduces new env vars, update the registry using 06-Architecture/Environment/Registry.md

## Validation Checklist

- [ ] ADR number is sequential and unique
- [ ] At least 2 options were considered
- [ ] Pros AND cons listed for each option
- [ ] Decision is clearly stated
- [ ] Negative consequences and risks are honestly assessed
- [ ] References to related docs are included
