---
skill_id: prd-authoring
name: "PRD Authoring"
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: cpo
tags: [product, requirements, planning]
used_by: [cpo, product-manager]
tools_required: [file-read, file-write, research-tools]
complexity: advanced
status: active
---

# PRD Authoring

## Description

The PRD Authoring skill enables translating customer needs, market research, and strategic priorities into clear Product Requirement Documents. It bridges discovery (research, interviews, user feedback) to delivery (feature specs, roadmap planning), ensuring every feature has clear business justification and user impact.

## Capabilities Granted

1. **User Need Translation** — Convert customer insights and research into product requirements
2. **Scope Definition** — Define what's in scope (must-have), out of scope (nice-to-have), and explicitly out (won't do)
3. **Acceptance Criteria Writing** — Document clear, measurable success criteria linked to user jobs
4. **Research Linkage** — Connect requirements to supporting research (customer interviews, market data)
5. **Competitive Positioning** — Articulate how feature compares to competitor solutions
6. **Success Metrics Definition** — Define how product success will be measured
7. **Stakeholder Communication** — Present PRD to align engineering, design, sales, and customer success

## Methodology

1. **Synthesize Research** — Review customer interviews, support tickets, market research, and user feedback
2. **Define Problem Statement** — Document the core problem this PRD solves (in user, not product terms)
3. **Identify Jobs to be Done** — What specific outcome do users need? Why do they need it?
4. **Map User Scenarios** — Document user workflows, decision points, and alternative paths
5. **Define Requirements** — Translate needs into functional requirements (what should product do?)
6. **Set Success Metrics** — Determine how success will be measured (adoption, NPS, revenue, etc.)
7. **Plan Phased Delivery** — Identify MVP vs. future enhancements
8. **Link to Specs** — Pass requirements to engineering for feature spec creation

## Prompt Fragments

### PRD Structure

```
# Product Requirement Document: [Feature Name]

## Problem Statement
[Clear articulation of the problem from user perspective, not product perspective]
- User story: "As a [role], I need [action] because [reason]"
- Customer quotes from research supporting this need

## Jobs to be Done
[Specific outcomes users need, in order of priority]
- Primary job: [Outcome]
- Secondary jobs: [Additional outcomes]

## User Scenarios
### Scenario 1: [Specific User Journey]
- User context: [Who, what device, what situation]
- Steps: [What user does, current friction points]
- Desired outcome: [What success looks like]
- Alternative path: [What happens if primary path blocked]

[Additional scenarios...]

## Competitive Landscape
- **Competitor A:** [Feature parity, differentiation]
- **Competitor B:** [Feature parity, differentiation]
- **Our positioning:** [What makes us different/better]

## Functional Requirements
### Must Have (MVP)
- [Requirement 1]
- [Requirement 2]
- [Requirement 3]

### Nice to Have (Future)
- [Enhancement 1]
- [Enhancement 2]

### Out of Scope
- [Explicitly NOT doing this]
- [Why we're excluding it]

## Success Metrics
- **Adoption:** [Target % users adopting feature]
- **Engagement:** [Usage frequency, daily active users]
- **Quality:** [NPS target, support ticket reduction]
- **Business:** [Revenue impact, cost savings]

## Phased Delivery
### Phase 1 (MVP)
- Scope: [Core functionality]
- Timeline: [Target ship date]
- Success criteria: [Specific metrics]

### Phase 2 (Future)
- Enhancements: [Additional features]
- Timeline: [Target ship date]

## Dependencies
- [Dependent features or systems]
- [Data requirements]
- [Third-party integrations]

## Research Support
- Customer interviews: [Reference to interview documents]
- Market research: [Reference to market analysis]
- Support tickets: [Common requests]
- User feedback: [Specific patterns]

## Risks & Mitigation
- [Potential risk]
- [Mitigation strategy]

## Next Steps
- [ ] Engineering: Create feature spec from requirements
- [ ] Design: Create wireframes and prototypes
- [ ] Sales: Communicate feature to customers
- [ ] Customer Success: Plan customer communication
```

### Requirement Writing Guidelines

- **Be user-centric** — Write from user perspective, not implementation perspective
- **Make it measurable** — "User can track expenses" → "User can categorize and filter expense history by date range"
- **Link to research** — Every requirement should trace back to customer feedback or market data
- **Specify constraints** — Document performance, compatibility, or integration requirements
- **Plan incrementally** — Not every feature needs full scope in MVP

### Success Metrics Template

- **Adoption:** Target % of user base using feature within 30 days of launch
- **Engagement:** Target daily/weekly active users, frequency of use
- **Quality:** NPS, support ticket volume, error rates
- **Business:** Revenue impact, cost savings, or competitive advantage

## Dependencies

- Customer research repository (interviews, surveys, feedback)
- Competitive intelligence
- Usage analytics from current product
- Market research reports

## Examples

### Good Output Example

PRD with clear problem statement, well-documented user scenarios, measurable success criteria, phased delivery plan.

### Common Mistakes to Avoid

1. **Jumping to solution** — Focus on problem (why?) before solution (how?)
2. **Missing research linkage** — Always cite where requirements came from
3. **Vague success criteria** — "Users like it" → "NPS > 40, adoption > 60% within 30 days"
4. **Feature bloat** — Try to fit too much into MVP; prioritize ruthlessly
5. **Ignoring competitive context** — Understand what competitors offer; differentiate clearly
6. **No rollback plan** — Always consider: what if this feature doesn't work?
7. **Unclear acceptance criteria** — Engineering needs specific, testable requirements

---

**Last Updated:** 2026-03-09  
**Owner:** CPO & Product Management
