---
skill_id: prd-authoring
test_type: evaluation
created: 2026-03-09
updated: 2026-03-09
owner: cpo
status: active
---

# PRD Authoring Skill — Evaluation Scenarios

## Scenario 1: Problem Statement & Research Linkage

**Given:** A customer feedback summary with 20+ support tickets requesting "better reporting" and 5 customer interviews expressing frustration with current analytics

**When:** The agent authors a PRD for enhanced reporting features

**Then:** The output should:

- [ ] Articulate the core problem from customer perspective (not product perspective)
- [ ] Include specific quotes from interviews showing the pain point
- [ ] Distinguish between "reporting doesn't exist" vs. "reporting isn't usable" vs. "reporting isn't fast enough"
- [ ] Document user scenarios showing current workflows and friction points
- [ ] Cite which interviews/tickets support each requirement
- [ ] Explain why this problem matters to business (customer satisfaction? churn? upsell opportunity?)
- [ ] Include at least 3 distinct user personas with different reporting needs
- [ ] Make it clear to stakeholders why this feature is important, not just what it does

**Success Criteria:** A skeptical stakeholder reading the PRD would understand the customer pain and agree the feature is worth building.

---

## Scenario 2: Requirements Definition & Measurable Success Criteria

**Given:** A PRD for "Advanced filtering and saved searches"

**When:** The agent defines functional requirements and success metrics

**Then:** The output should:

- [ ] Separate must-have (MVP) from nice-to-have (future) clearly
- [ ] Each must-have requirement is testable/measurable (not vague)
- [ ] Explicitly state what's out of scope (and why)
- [ ] Include acceptance criteria: "User can save and load 5+ filters" not just "User can save filters"
- [ ] Success metrics are specific and trackable (% adoption, daily active filters, NPS increase)
- [ ] Link metrics to business outcome (e.g., "Reduce support tickets about filtering by X%")
- [ ] Performance constraints specified if applicable (filter load time < 500ms)
- [ ] Include competitive positioning (how is this better than Competitor X?)
- [ ] Phased delivery documented (MVP in 4 weeks, enhancements in 8)

**Success Criteria:** Engineering could build the MVP without asking clarification questions, and success/failure would be objectively measurable.

---

## Scenario 3: User Scenarios & Phased Delivery

**Given:** A request to write a PRD for "Collaboration features in a project management tool"

**When:** The agent documents user scenarios and phased approach

**Then:** The output should:

- [ ] Include 3-5 distinct user scenarios (manager assigning work, team member collaborating, stakeholder reviewing, etc.)
- [ ] Each scenario documents current workflow, friction points, desired outcome, and alternative paths
- [ ] Scenarios reveal scope: do we need real-time collaboration? Comments? @ mentions? Permissions?
- [ ] MVP phase is clearly scoped (e.g., "Comments and mentions, no real-time co-editing")
- [ ] Future phases are documented with rationale for deferral
- [ ] Identified dependencies (user roles/permissions system? notification system?)
- [ ] Risk mitigation plan (e.g., "If real-time sync proves complex, MVP uses refresh model")
- [ ] Clear handoff to design and engineering (wireframes needed, feature spec needed, database changes needed)

**Success Criteria:** A team could execute the phased plan without debate about scope, and each phase would deliver measurable value.

---

**Last Updated:** 2026-03-09
