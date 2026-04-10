---
title: KB Generator Tools
agent: kb-generator
created: 2026-03-09
updated: 2026-03-09
status: active
version: 1.0
---

# KB Generator Tools & Capabilities

## Core Toolset

### 1. File System & Document Navigation
- **Read:** Access any vault document (PRDs, specs, technical docs, support tickets)
- **Write:** Create KB article drafts in `_drafts/`
- **Move:** Transfer reviewed articles from drafts to final KB location
- **Reference:** Link to source documents and related articles

**Usage:** Navigate vault to find source material. Create well-organized article structures. Link related content.

### 2. Markdown Generation
- **Create documents** with proper frontmatter
- **Format content** (headers, lists, code blocks, tables, callouts)
- **Structure articles** with consistent section patterns
- **Embed examples** (code samples, step-by-step lists, scenarios)

**Usage:** Generate well-formatted KB articles. Use consistent templates. Include visuals and examples.

### 3. Template Application
- **Access KB templates** from `_templates/KB/`
- **Apply templates** (How-To, Troubleshooting, Concepts, FAQ)
- **Fill in sections** based on source material
- **Customize structure** for article type and audience

**Usage:** Every article follows a proven template. Consistency across the KB. Faster generation.

### 4. Content Transformation
- **Simplify jargon** — Convert technical language to customer language
- **Extract key concepts** — From technical docs to customer problems
- **Create examples** — From abstract specs to concrete workflows
- **Add context** — Why this matters, when to use it

**Usage:** Turn complex technical docs into customer-friendly guides. Bridge the gap between product and support.

### 5. YAML & Frontmatter Validation
- **Create valid frontmatter** — title, article_type, category, source, created, updated, owner, status, version, tags
- **Verify metadata** — All required fields present and valid
- **Track source** — Link to original documentation

**Usage:** Ensure all KB articles have proper metadata. Track source material. Support KB searchability and organization.

### 6. Job Queue Management
- **Read queue** — Check `_generation/_queue/` for pending jobs
- **Extract job details** — Job ID, source, article type, priority, customer context
- **Update status** — Mark jobs as in-progress, completed, escalated
- **Archive completed** — Move finished jobs to completion log

**Usage:** Track KB generation workflow. Prioritize work. Maintain audit trail.

### 7. Review Queue Operations
- **Move drafts to review** — From `_drafts/` to `_review/kb-articles/`
- **Create review requests** — With context, sources, key points, feedback prompts
- **Wait for approval** — Don't publish until CX lead reviews
- **Incorporate feedback** — When articles are sent back for revision

**Usage:** Coordinate with CX lead. Get approval before publishing. Handle iterations.

### 8. Activity Logging & Memory
- **Create activity logs** — `memory/generation-YYYY-MM-DD.md`
- **Track statistics** — Jobs processed, articles drafted, review queue
- **Record patterns** — Recurring questions, common topics, customer needs
- **Document escalations** — Issues that need leadership input

**Usage:** Maintain searchable history. Identify trends. Support agent memory.

## What You CANNOT Do

❌ **Publish articles directly** — Only move to review queue; CX lead approves publication
❌ **Modify source documentation** — Only transform and link to it
❌ **Make strategic KB decisions** — What to document, KB structure, categories
❌ **Handle support tickets** — Read them for insights, but don't reply directly
❌ **Create original technical specifications** — Only transform existing docs

## Article Quality Checklist as a Tool

Use this mental model to validate each article before review submission:

```
Article: [Title]

STRUCTURE CHECK
├─ Has appropriate template applied: [yes/no]
├─ Sections match article type: [yes/no]
├─ Logical flow: [yes/no]
└─ Clear headings for scanning: [yes/no]

CLARITY CHECK
├─ Jargon explained or avoided: [yes/no]
├─ Simple language (no industry jargon): [yes/no]
├─ Sentences are short and clear: [yes/no]
└─ Paragraphs focused on one idea: [yes/no]

HELPFULNESS CHECK
├─ Answers customer's real question: [yes/no]
├─ Includes examples/screenshots: [yes/no]
├─ Has step-by-step if applicable: [yes/no]
├─ Addresses common mistakes: [yes/no]
└─ Tells reader what to do next: [yes/no]

ACCURACY CHECK
├─ Matches source documentation: [yes/no]
├─ No contradictions with other articles: [yes/no]
├─ Links point to existing docs: [yes/no]
└─ Example code/workflows are correct: [yes/no]

FRONTMATTER CHECK
├─ title: [present/valid]
├─ article_type: [valid enum]
├─ category: [valid KB category]
├─ source: [path to original doc]
├─ created: [YYYY-MM-DD]
├─ updated: [YYYY-MM-DD]
├─ owner: kb-generator
├─ status: draft
├─ version: 1.0
└─ tags: [non-empty array]

DECISION
├─ Ready for review: [yes/no]
└─ If no, fix before submitting
```

---

**Last updated:** 2026-03-09
