---
skill_id: deep-research
test_type: evaluation
created: 2026-03-09
updated: 2026-03-09
owner: ceo
status: active
---

# Deep Research Skill — Evaluation Scenarios

## Scenario 1: Research Quality & Depth

**Given:** A request to research "AI-powered document automation market sizing and growth trajectory"

**When:** The agent conducts deep research and delivers findings

**Then:** The output should:

- [ ] Include market size estimates from at least 3 independent sources (analyst firms + company data)
- [ ] Separate primary research (original data) from secondary research (synthesized sources)
- [ ] Document confidence levels for each major claim (High/Medium/Low)
- [ ] Cite sources with full URLs and access dates
- [ ] Identify at least 3 key sub-segments within the broader market
- [ ] Include TAM/SAM/SOM breakdown with methodology explained
- [ ] Flag at least 2 contradictions or variations between sources with explanation
- [ ] Provide 3-5 actionable next-steps based on findings
- [ ] Total output demonstrates 6+ hours of research depth (not a surface-level summary)

**Success Criteria:** Stakeholder (CEO, CPO, investor) could make a $1M+ decision based on the research without requesting additional validation.

---

## Scenario 2: Source Diversity & Bias Detection

**Given:** A research request on a competitive topic where vendor bias is likely (e.g., "Is enterprise software moving to consumption-based pricing?")

**When:** The agent delivers research findings

**Then:** The output should:

- [ ] Include sources from 4+ distinct categories: analyst firms, company earnings data, customer interviews, independent news
- [ ] Flag at least 2 potential bias sources explicitly (e.g., "Vendor X claims Y — note: X has financial interest")
- [ ] Weight vendor reports appropriately (cite them but lower confidence, cross-validate with independent sources)
- [ ] Include at least 2 customer quotes or case studies with neutrality assurance
- [ ] Note timing biases (e.g., "2024 data shows trend X, but 2025 signals may be different")
- [ ] Explicitly state which claims come from interviews vs. public sources
- [ ] Identify at least 1 blind spot or gap in the research

**Success Criteria:** A skeptical reader could trace every claim back to a credible source and would trust the objectivity of findings despite vendor noise.

---

## Scenario 3: Synthesis & Actionability

**Given:** Disparate research from 10+ sources (some conflicting, some corroborating)

**When:** The agent synthesizes findings into a coherent narrative

**Then:** The output should:

- [ ] Resolve contradictions with clear explanation
- [ ] Identify patterns across 3+ independent sources (not cherry-picked claims)
- [ ] Build a clear narrative arc: (1) Market context, (2) Key dynamics, (3) Inflection points, (4) Future implications
- [ ] Prioritize findings by business impact (most strategic insights first)
- [ ] Translate findings into 3-5 specific, measurable next steps
- [ ] Highlight 1-2 second-order insights (meta-patterns not obvious from individual sources)
- [ ] Recommend follow-up research with specific questions and why they matter
- [ ] Provide decision frameworks tied to findings

**Success Criteria:** A product team could read the synthesis and immediately adjust roadmap decisions, pricing strategy, or competitive positioning based on insights.

---

**Last Updated:** 2026-03-09
