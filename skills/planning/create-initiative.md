---
skill: create-initiative
command: /create-initiative
version: "1.0"
target: 07-Engineering/Planning/initiatives.md
---

# Skill: Create Initiative

## When to Use

When adding a new strategic initiative (P0-P3 priority tier) to the planning hierarchy.

## Steps

1. **Open `07-Engineering/Planning/initiatives.md`**
2. **Determine priority tier:** P0 (Foundation) → P3 (Future)
3. **Add a new section** under the appropriate tier:
   ```markdown
   ## P[N] — [Initiative Name]

   **ID:** initiative-[slug]
   **Linear ID:** null
   **Description:** [What this initiative accomplishes and why it matters]
   **Projects:** [comma-separated project slugs]
   **Team:** [Team name]
   **Status:** Not Started
   **Depends On:** [Other initiative IDs, or "None"]
   ```
4. **Update `_checkpoint.md`** — add projects to the "Remaining" section
5. **Create project folders** for each project listed using `/create-project`

## Validation Checklist

- [ ] Initiative ID is unique (initiative-[slug])
- [ ] Priority tier is correct
- [ ] Projects are listed (even if not yet created)
- [ ] Dependencies are bidirectional (if A depends on B, B should list A as a dependent)
