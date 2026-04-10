---
skill_id: customer-empathy
name: "Customer Empathy"
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: cpo
tags: [research, customer, insight]
used_by: [cpo, cx-lead, lead-researcher]
tools_required: [interview-synthesis, text-analysis, mapping-tools]
complexity: advanced
status: active
---

# Customer Empathy

## Description

The Customer Empathy skill enables deep understanding of customer needs, motivations, and pain points through systematic synthesis of customer data (interviews, feedback, usage patterns). It translates raw customer voice into actionable product insights, personas, and strategic direction.

## Capabilities Granted

1. **Interview Synthesis** — Extract themes and patterns from customer interviews
2. **Pain Pattern Identification** — Recognize recurring problems across customers and segments
3. **Motivation Discovery** — Understand why customers need what they need (jobs to be done)
4. **Feedback Translation** — Convert customer complaints into product opportunities
5. **Insight Generation** — Develop second-order insights (non-obvious patterns)
6. **Persona Development** — Build realistic customer archetypes with needs and constraints
7. **Segment Identification** — Recognize distinct customer groups with different needs

## Methodology

1. **Gather Customer Data** — Collect interviews, surveys, feedback, support tickets, usage data
2. **Organize by Theme** — Group feedback into categories (pain points, needs, motivations)
3. **Identify Patterns** — Find recurring themes across multiple customers/segments
4. **Distinguish Signal from Noise** — Separate high-confidence patterns from outliers
5. **Map Jobs to be Done** — What outcomes do customers need? In what context?
6. **Develop Insights** — What meta-patterns emerge? What's the deeper need?
7. **Build Recommendations** — How should product strategy change based on insights?
8. **Communicate Findings** — Share empathy narrative with product/engineering teams

## Prompt Fragments

### Interview Synthesis Process

1. **Read all interviews** — Look for verbatim customer quotes about problems, workarounds, needs
2. **Extract themes** — Group quotes by topic (pain points, workflows, tools they use, constraints)
3. **Tally frequency** — How many customers mentioned each theme? What's consistent vs. outlier?
4. **Understand context** — Why do they need this? What's the business context? Job context?
5. **Note contradictions** — Are different segments' needs conflicting? Why?
6. **Find quotes** — Save best quotes that illustrate each theme (for communication)
7. **Develop hypothesis** — What meta-pattern explains these individual needs?

### Pain Pattern Identification

Look for patterns like:

- **Workarounds:** What are customers doing manually? What process should be automated?
- **Friction points:** Where do customers struggle? What takes too long?
- **Switching costs:** Why do they stay with competitors? What would pull them away?
- **Feature gaps:** What do they ask for repeatedly? Why is it important?
- **Unmet segment needs:** Are there customer groups with different needs than current product serves?

### Output Format

```
# Customer Empathy Report: [Topic]

## Overview
[2-3 sentence summary of key insight and implications]

## Core Needs
### Need 1: [What customer needs, stated simply]
- **Evidence:** [Quotes from interviews]
- **Frequency:** [How many customers mentioned this?]
- **Urgency:** [How important to them? How often do they struggle?]
- **Job to be Done:** [What outcome do they need?]

[Additional needs...]

## Pain Patterns
### Pattern 1: [Recurring problem]
- **Manifestation:** [How it shows up for customers]
- **Root cause:** [Why is this happening?]
- **Impact:** [What's the business cost? (time, money, frustration)]
- **Affected segments:** [Which customer groups experience this?]
- **Customer quotes:** [Verbatim frustrations]

[Additional patterns...]

## Segment Differences
### Segment A: [Profile]
- **Size:** [How many customers like this?]
- **Unique needs:** [What's different about their needs?]
- **Current solution:** [How are they solving this today?]
- **Opportunity:** [What should product do for them?]

[Additional segments...]

## Insights & Implications
### Insight 1: [Meta-pattern]
- **What:** [Pattern observed across customers]
- **Why it matters:** [Business implication]
- **Recommendation:** [How should product/strategy change?]

[Additional insights...]

## Opportunities
1. [Product opportunity based on unmet needs]
2. [Competitive opportunity based on pain patterns]
3. [Segment opportunity based on differentiated needs]

## Data Source Summary
- Interviews conducted: [How many, which segments]
- Date range: [When were interviews conducted]
- Support tickets analyzed: [How many, date range]
- Feedback channels: [Features requests, surveys, etc.]

## Caveats & Limitations
- [Sample size limitations]
- [Timing of data (trends may have shifted)]
- [Potential biases (early adopters vs. mainstream users)]
```

### Persona Development Template

```
# Persona: [Name & Title]

## Profile
- **Role:** [Their job title and function]
- **Organization size:** [Typical company size they work at]
- **Experience level:** [Expert, intermediate, new]
- **Goals:** [What does success look like for them?]

## Needs & Motivations
- **Primary need:** [Top job to be done]
- **Secondary needs:** [Additional outcomes they need]
- **Current solution:** [How they solve this today]
- **Frustrations:** [What's broken with current approach]

## Constraints & Context
- **Budget:** [What they can spend]
- **Time:** [How much time do they have?]
- **Technical ability:** [Can they implement custom solutions?]
- **Tools/systems:** [What else do they use?]

## Quotes
- "[Customer quote illustrating pain]"
- "[Customer quote illustrating need]"

## How to Reach Them
- [Where do they hang out? Online communities? Conferences?]
- [What conferences do they attend?]
- [What publications do they read?]
```

## Dependencies

- Customer interview repository
- Support ticket system
- Usage analytics
- Customer feedback channels (surveys, feature requests)

## Examples

### Good Output Example

Comprehensive empathy report with clearly identified pain patterns, segment differences, and actionable insights tied to customer evidence.

### Common Mistakes to Avoid

1. **Cherry-picking quotes** — Use representative, not exceptional, feedback
2. **Confusing needs with solutions** — "Users want a dashboard" → understand why (need to track progress? benchmark?)
3. **Ignoring outliers** — Sometimes minority segments have important needs
4. **Skipping context** — Always understand business context of customer need
5. **Not hearing what's unsaid** — Workarounds often reveal unmet needs
6. **Treating all feedback equally** — Tally frequency; distinguish signal from noise
7. **No recommendations** — Insights should inform strategy; what should we do?

---

**Last Updated:** 2026-03-09  
**Owner:** CPO, Customer Experience Lead, Lead Researcher
