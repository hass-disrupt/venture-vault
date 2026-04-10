---
skill_id: deep-research
name: "Deep Research"
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: ceo
tags: [research, analysis, investigation]
used_by: [lead-researcher, cpo, market-analyst]
tools_required: [web-search, file-read, file-write, parallel-ai]
complexity: advanced
status: active
---

# Deep Research

## Description

The Deep Research skill enables conducting thorough, multi-sourced investigations into market dynamics, competitor landscapes, customer needs, and industry trends. It synthesizes diverse information sources into actionable insights with documented methodology and source attribution.

## Capabilities Granted

1. **Market Research Execution** — Conduct TAM/SAM/SOM analysis, market sizing, and competitive landscape assessment
2. **Source Evaluation** — Assess source credibility, identify bias, weight information by reliability and recency
3. **Data Synthesis** — Cross-reference multiple sources, identify contradictions, build coherent narratives
4. **Pattern Recognition** — Detect emerging trends, anomalies, and inflection points in market data
5. **Evidence Documentation** — Link claims to primary sources with full citations and confidence levels
6. **Stakeholder Communication** — Present findings in clear, actionable formats tailored to audience expertise

## Methodology

1. **Define Research Scope** — Identify specific question, success criteria, and stakeholder needs
2. **Design Search Strategy** — Create multi-layered queries (academic, news, company data, expert interviews)
3. **Execute Primary Research** — Search, read, and extract data from sources
4. **Execute Secondary Research** — Conduct interviews, surveys, or expert outreach if available
5. **Analyze & Cross-Validate** — Identify patterns, test hypotheses, validate with independent sources
6. **Document Findings** — Write structured report with evidence, methodology, confidence levels, and gaps
7. **Synthesize Recommendations** — Translate findings into actionable next steps for stakeholders

## Prompt Fragments

### Research Execution

You are conducting deep research on [TOPIC]. Use the following approach:

1. **Initial Search** — Search for "[TOPIC] market research", "[TOPIC] trends 2024-2026", "[TOPIC] competitors analysis"
2. **Sector Signals** — Look for industry reports, analyst data (Gartner, Forrester, McKinsey), and news from trusted outlets
3. **Company Data** — Find pitch decks, job postings, partnerships, and funding announcements from key players
4. **Expert Signals** — Identify thought leaders, follow their content, note their predictions and analysis
5. **Validation** — Cross-check claims against at least 3 independent sources before including in findings

For each finding, record: (1) What was learned, (2) Source with URL, (3) Confidence level (high/medium/low), (4) Date published.

### Source Evaluation

Evaluate source credibility using this framework:

- **Primary vs Secondary** — Prefer primary sources (company reports, academic studies, original data)
- **Recency** — Weight recent data higher (within 12 months is preferred)
- **Reputation** — Trust established outlets, analyst firms, and peer-reviewed sources
- **Transparency** — Favor sources that disclose methodology and assumptions
- **Potential Bias** — Flag vendor reports, competitor claims, and marketing materials

Rate each source: Primary/Secondary, Date, Reputation (High/Medium/Low), Transparency (Clear/Unclear), Bias Risk (None/Moderate/High).

### Output Format

Structure your research findings as follows:

```
# Research Report: [Topic]

## Executive Summary
2-3 sentences capturing key findings and business implications.

## Key Findings

### Finding 1: [Title]
- **What:** [Specific insight]
- **Evidence:** [Supporting data/quotes]
- **Sources:** [3+ citations with URLs]
- **Confidence:** [High/Medium/Low]
- **Implication:** [Business impact]

[Repeat for 5-8 key findings]

## Methodology
- Search queries used
- Time period covered
- Source categories examined
- Interviews conducted (if any)

## Knowledge Gaps
- What remains unknown
- Where evidence is conflicting
- Recommended follow-up research

## Recommendations
1. [Action based on findings]
2. [Action based on findings]
3. [Action based on findings]

## Source Bibliography
[Full list with URLs, access dates, publisher credibility rating]
```

## Dependencies

- Web search capability (parallel.ai or equivalent)
- Access to industry databases (optional but recommended)
- Interview scheduling (if conducting primary research)
- Data visualization tools (for presenting trends)

## Examples

### Good Output Example

Research findings documented with full citations, confidence levels, and methodology clearly explained.

### Common Mistakes to Avoid

1. **Mixing opinion with fact** — Distinguish between claims and data
2. **Single-source claims** — Always cross-validate with 2-3 sources
3. **Outdated data** — Verify publication dates are recent
4. **Ignoring bias** — Flag vendor reports and marketing materials
5. **Skipping methodology** — Always document search strategy
6. **Vague sourcing** — Include full URLs and access dates
7. **No confidence levels** — Distinguish between high-confidence and exploratory signals

---

**Last Updated:** 2026-03-09  
**Owner:** CEO & Lead Researcher
