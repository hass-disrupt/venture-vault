---
skill: generate-problem
command: /generate-problem
version: "1.0"
template: _templates/concept/problem.md
target: 01-Concept/Problem.md
---

# Skill: Generate Problem Statement

## When to Use

When the venture needs a Problem Statement document, or the existing one needs a full rewrite.

## Prerequisites

- Check if `01-Concept/Problem.md` already exists — if so, this is an update
- Review any existing research in `14-Research/` for evidence
- Review `Constitution.md` for venture context

## Steps

1. **Read the template:** Copy `_templates/concept/problem.md`
2. **Gather context:**
   - Read `Constitution.md` for mission/vision
   - Read any customer interviews in `14-Research/Customer/`
   - Read any market research in `14-Research/Market/`
   - If personas exist, read `01-Concept/Target-Audience/Personas/`
3. **Fill in each section:**
   - **The Problem:** Be specific and quantifiable. Bad: "Communication is hard." Good: "Remote teams lose 5+ hours/week to misaligned priorities because async tools lack structured decision flows."
   - **Who Feels This Pain:** Name the segments. Reference ICPs/ECPs if they exist.
   - **Current Alternatives:** List 3-5 alternatives with specific weaknesses.
   - **Why Now:** Connect to market shifts, technology changes, or cultural moments.
   - **Evidence:** Cite specific data, interviews, or research docs.
   - **Impact of Not Solving:** Quantify the cost of inaction.
4. **Set frontmatter:**
   - `status: draft`
   - `created:` today's date
   - `owner: CEO`
5. **Submit via _inbox/:**
   - Create folder: `_inbox/YYYY-MM-DD-[your-slug]-problem-statement/`
   - Add `submission.yaml` with `target_path: "01-Concept/Problem.md"`, `action: create` (or `update`)
   - Drop the filled-in document

## Validation Checklist

- [ ] YAML frontmatter is complete
- [ ] The Problem section is specific and quantifiable
- [ ] Evidence section references actual docs or data
- [ ] "Why Now" is compelling and current
- [ ] No section is left with only HTML comment placeholders
