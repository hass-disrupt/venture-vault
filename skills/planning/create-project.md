---
skill: create-project
command: /create-project
version: "1.0"
target: 07-Engineering/Planning/[project-slug]/
---

# Skill: Create Project

## When to Use

When creating a new project within an initiative. Projects are scoped domains of work (e.g., "agent-framework", "data-architecture").

## Prerequisites

- The initiative must exist in `07-Engineering/Planning/initiatives.md`
- Read the initiative to understand the project's context

## Steps

1. **Create the project folder:** `07-Engineering/Planning/[project-slug]/`
2. **Copy the template:** `07-Engineering/Planning/_templates/project.md` → `[project-slug]/_project.md`
3. **Fill in `_project.md`:**
   - **Frontmatter:** project slug, initiative reference, priority, team
   - **Sub-Domains table:** Break the project into logical sub-domains with issue counts and points
   - **Phase Breakdown:** List issues by phase with PLAN-XX-NNN IDs
   - **Human-Assigned Issues:** Flag issues that need human involvement with reasons
4. **Update `07-Engineering/Planning/initiatives.md`** — add the project slug to the initiative's Projects list
5. **Update `07-Engineering/Planning/_checkpoint.md`** — move the project from "Remaining" to "In Progress"
6. **Create individual issues** using `/create-issue`

## Naming Convention

- Project prefix: 2-letter abbreviation (e.g., AF for agent-framework, DA for data-architecture)
- This prefix is used in issue IDs: PLAN-AF-001, PLAN-DA-001

## Validation Checklist

- [ ] _project.md has complete frontmatter
- [ ] Sub-domains table is filled in
- [ ] Phase breakdown lists all issues
- [ ] initiatives.md references this project
- [ ] _checkpoint.md is updated
