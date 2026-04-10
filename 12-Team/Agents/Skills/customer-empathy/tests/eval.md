---
skill_id: customer-empathy
test_type: evaluation
created: 2026-03-09
updated: 2026-03-09
owner: cpo
status: active
---

# Customer Empathy Skill — Evaluation Scenarios

## Scenario 1: Interview Synthesis & Pattern Identification

**Given:** 10 customer interview transcripts (2000+ words) with customers discussing their workflow challenges

**When:** The agent synthesizes interviews and identifies patterns

**Then:** The output should:

- [ ] Identify 4-6 recurring themes across customers
- [ ] For each theme, cite quotes from at least 2 customers (not just 1)
- [ ] Note how frequently each theme appears (% of customers mentioning it)
- [ ] Distinguish between widespread pain (8/10 customers) and niche concerns (2/10)
- [ ] Identify outlier comments that are important despite low frequency
- [ ] Include context: why does this matter? What's the job they're trying to do?
- [ ] Recognize contradictions (segment A wants feature X, segment B wants opposite Y)
- [ ] Develop at least 1 meta-insight (non-obvious pattern across themes)
- [ ] Provide recommendations grounded in evidence (not speculation)

**Success Criteria:** A product manager could use the synthesis to prioritize features, and every recommendation would be traceable to customer voice.

---

## Scenario 2: Pain Pattern Analysis & Root Cause Understanding

**Given:** Support ticket dataset showing 200+ tickets about "slow exports" and "export failures"

**When:** The agent analyzes the pattern and identifies root causes

**Then:** The output should:

- [ ] Quantify the pattern (how many tickets? frequency? trend over time?)
- [ ] Categorize the complaints (slowness vs. failures; data loss vs. format issues)
- [ ] Identify root causes (product limitation? user misunderstanding? infrastructure constraint?)
- [ ] Note the impact on customers (blocked workflows? data loss? workarounds needed?)
- [ ] Recognize affected segments (all customers or specific use cases?)
- [ ] Find verbatim frustration quotes
- [ ] Identify adjacent problems (e.g., "exports are slow so users settle for incomplete data")
- [ ] Recommend solution (product change, UX improvement, documentation, infrastructure upgrade?)
- [ ] Prioritize by business impact (revenue risk? churn risk? support load?)

**Success Criteria:** An engineer could use this analysis to understand what problem they should solve.

---

## Scenario 3: Segment Differentiation & Persona Development

**Given:** Customer data showing 3 distinct customer groups with very different needs (startup founders, enterprise operations teams, freelancers)

**When:** The agent develops personas and identifies segment-specific opportunities

**Then:** The output should:

- [ ] Create distinct persona for each segment (not one generic persona)
- [ ] For each persona, document: role, goals, current solution, constraints, frustrations
- [ ] Identify how segments' needs differ (what's priority 1 for founders is low-priority for enterprise?)
- [ ] Note segment size and business value (which segments matter most?)
- [ ] Recognize where needs conflict (feature that helps founders might hurt enterprise needs)
- [ ] Provide product recommendations per segment (MVP for founders, premium features for enterprise?)
- [ ] Identify go-to-market implications (different messaging, pricing, distribution?)
- [ ] Include segment-specific quotes that illustrate their perspective

**Success Criteria:** Product, sales, and marketing could align on segment strategy based on this empathy work.

---

**Last Updated:** 2026-03-09
