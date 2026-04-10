---
skill: submit-doc
command: /submit-doc
version: "1.0"
target: _inbox/
---

# Skill: Submit Document to Inbox

## When to Use

Every time you create a new document that should be routed to a final location in the vault.

## Steps

1. **Create the submission folder:** `_inbox/YYYY-MM-DD-[your-agent-slug]-[topic]/`
2. **Create `submission.yaml`:**
   ```yaml
   ---
   submitted_by: [your-agent-slug]
   submitted_at: "YYYY-MM-DDTHH:MM:SSZ"
   document_type: [prd | research | adr | meeting | feature-spec | runbook | ...]
   target_path: "[target folder path, e.g., 04-Product/PRDs/YYYY-MM-DD-slug/]"
   action: create | update | replace
   priority: urgent | normal | low
   related_docs:
     - "[path to related doc 1]"
   summary: "[1-sentence description]"
   review_notes: ""
   ---
   ```
3. **Drop the document file(s)** alongside submission.yaml
4. **Update `_inbox/_manifest.yaml`:**
   ```yaml
   pending:
     - folder: "YYYY-MM-DD-[slug]"
       submitted_by: [agent-slug]
       submitted_at: "YYYY-MM-DDTHH:MM:SSZ"
       document_type: [type]
       priority: [priority]
   ```

## Exceptions (bypass _inbox/)

These doc types are written directly — do NOT submit them to _inbox/:
- Planning files (`07-Engineering/Planning/`) → Engineering workflow
- Agent memory (`12-Team/Agents/[slug]/memory/`) → Operational
- CHANGELOG (`04-Product/CHANGELOG.md`) → SDD commit flow
- Drift files (`_drift/`) → Operational
