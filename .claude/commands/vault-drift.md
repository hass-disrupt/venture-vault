Check for documentation drift in the venture vault.

## Context

Read `docs/CLAUDE.md` for vault rules.

## Instructions

Follow the steps in `docs/skills/ops/detect-drift.md` — this command is a shortcut to the vault skill.

1. Read `docs/_drift/drift-map.yaml` for code→doc mappings
2. Check recent git commits for changes in mapped code paths
3. Flag potentially stale docs by creating drift files in `docs/_drift/`

Refer to the full skill for validation checklist.
