---
skill: detect-drift
command: /detect-drift
version: "1.0"
---

# Skill: Detect Doc Drift

## When to Use

Periodically, or when you notice a document that doesn't match the current state of the code/specs.

## Automated Detection

1. **Read `_drift/drift-map.yaml`** for code→doc mappings
2. **For each mapping,** check if the code/spec has changed more recently than the doc
3. **If potential drift found,** create a drift file:
   ```
   _drift/YYYY-MM-DD-[drift-slug].md
   ```
   With frontmatter: detected_at, trigger, code_changed, docs_potentially_stale, assigned_to, status: open

## Manual Detection

If you're reading a doc and notice it contradicts what you know from code or specs:

1. **Create a drift file** in `_drift/` following the same format
2. **Set trigger:** `manual-[your-agent-slug]`
3. **Assign to the doc owner** from drift-map.yaml (or the doc's frontmatter `owner` field)

## Resolution

1. Assigned agent reads the drift file
2. Updates the stale doc(s) via `_inbox/` (use `/submit-doc`)
3. Doc Reviewer routes the updated doc
4. Agent marks drift file `status: resolved` with resolution notes
