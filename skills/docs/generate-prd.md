---
skill: generate-prd
command: /generate-prd
version: "1.0"
template: _templates/product/prd.md (or 04-Product/PRDs/_templates/prd.md)
target: 04-Product/PRDs/YYYY-MM-DD-[feature-slug]/prd.md
---

# Skill: Generate Product Requirement Document

## When to Use

When a new feature or product area needs a formal requirements document.

## Prerequisites

- Clear understanding of what's being built and why
- Review `04-Product/Roadmap.md` for phase context
- Review relevant personas in `01-Concept/Target-Audience/Personas/`
- Check if related PRDs already exist in `04-Product/PRDs/`

## Steps

1. **Read the template:** Copy `_templates/product/prd.md`
2. **Create the target folder:** `04-Product/PRDs/YYYY-MM-DD-[feature-slug]/`
3. **Gather context:**
   - Read `01-Concept/Problem.md` and `Solution.md` for venture alignment
   - Read `01-Concept/JTBD.md` — which job does this feature serve?
   - Read relevant personas for user context
   - Check `07-Engineering/Planning/initiatives.md` — which initiative does this support?
   - Read existing specs in `specs/features/` for technical context
4. **Fill in each section:**
   - **Problem Statement:** Specific to THIS feature (not the whole venture)
   - **Target Users:** Name specific personas
   - **Proposed Solution:** Describe the user experience
   - **Success Metrics:** Measurable outcomes with targets
   - **Scope:** Be explicit about In Scope AND Out of Scope
   - **Technical Considerations:** Reference ADRs, tech stack constraints
   - **Open Questions:** List unresolved decisions
5. **Set frontmatter:** `status: draft`, `owner: CPO`
6. **Submit via _inbox/:** target_path: `04-Product/PRDs/YYYY-MM-DD-[feature-slug]/`

## Validation Checklist

- [ ] Problem is feature-specific, not venture-level
- [ ] Target Users reference actual personas
- [ ] Success Metrics have numeric targets
- [ ] Out of Scope is explicitly defined
- [ ] Open Questions are listed (don't pretend everything is decided)
