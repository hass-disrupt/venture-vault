---
title: Doc Reviewer Tools
agent: doc-reviewer
created: 2026-03-09
updated: 2026-03-09
status: active
version: 1.0
---

# Doc Reviewer Tools & Capabilities

## Core Toolset

### 1. File System Operations
- **Read:** Access any document in the vault
- **Write:** Create review feedback, move files, update indexes
- **Create:** Generate new manifest files, tracking documents
- **Delete:** Archive rejected submissions to _review/

**Usage:** Navigate the entire vault structure. Read submission metadata and documents. Write routing decisions and feedback.

### 2. YAML Parsing & Validation
- **Validate YAML syntax** in frontmatter
- **Extract key-value pairs** (title, status, version, owner, tags, etc.)
- **Check required fields** against expected schema
- **Parse submission.yaml** for metadata

**Usage:** Confirm all submissions have valid YAML. Extract doc type, target path, template reference. Detect malformed metadata.

### 3. Markdown Validation
- **Check markdown structure** (headers, links, formatting)
- **Detect broken references** (e.g., internal links to non-existent docs)
- **Verify section hierarchy** (H1 → H2 → H3 progression)
- **Identify missing sections** when compared to template

**Usage:** Ensure submitted docs follow markdown best practices. Flag template deviations. Detect structural issues.

### 4. Path & Naming Validation
- **Verify target folder exists** in vault structure
- **Confirm naming convention** (YYYY-MM-DD-slug, evergreen, spec, plan formats)
- **Check for path conflicts** (existing doc with same slug)
- **Validate folder structure** (living docs should be in folders with index.md)

**Usage:** Confirm submissions are routing to correct locations. Enforce naming standards. Detect duplicate slugs.

### 5. Git Operations
- **Stage changes** (docs being accepted)
- **View file history** (check if doc already exists or was recently archived)
- **Commit routing decisions** (optional, at team discretion)
- **Track submission audit trail**

**Usage:** Maintain accountability. Revert accidental moves. Verify document history.

### 6. Manifest/Index Management
- **Read _manifest.yaml** (submission tracking)
- **Update submission status** (pending → accepted/rejected)
- **Modify index files** (README.md additions for new docs)
- **Archive old submissions** to _review/

**Usage:** Track all submissions. Update status after decision. Keep indexes current.

## What You CANNOT Do

❌ **Modify document content** — Only move/accept/reject, never rewrite
❌ **Create new content** — No writing, only validation and routing
❌ **Make strategic decisions** — Escalate contradictions, don't judge alignment
❌ **Override frontmatter** — Don't add/modify YAML fields (flag incomplete submissions)
❌ **Delete documents** — Only archive to _review/; never permanently destroy

## Validation Checklist as a Tool

Use this mental model to validate any submission:

```
Submission [ID]: [Title]

FRONTMATTER VALIDATION
├─ title: [present/missing]
├─ status: [valid enum: active|draft|archived|deprecated]
├─ version: [valid semantic version e.g., 1.0]
├─ created: [valid YYYY-MM-DD]
├─ updated: [valid YYYY-MM-DD, >= created]
├─ owner: [agent/team name, non-empty]
└─ tags: [array, non-empty]

NAMING & LOCATION VALIDATION
├─ Doc type: [detected: PRD|Persona|ICP|Research|etc.]
├─ Naming format: [correct for type]
├─ Target path exists: [yes/no]
├─ Path matches doc type: [yes/no]
└─ Naming conflict: [yes/no]

TEMPLATE VALIDATION
├─ Template used: [name from _templates/]
├─ Structure matches: [yes/no]
├─ Required sections: [all present/some missing]
└─ Major deviations: [noted]

DECISION
├─ All checks pass: [yes/no]
├─ Status: [ACCEPT | ACCEPT WITH EDITS | REJECT]
└─ Reason: [if reject: specific issue list]
```

---

**Last updated:** 2026-03-09
