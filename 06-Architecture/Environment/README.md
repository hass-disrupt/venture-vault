---
title: Environment Variable Management
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CTO
tags: [env, environment, secrets, configuration]
---

# Environment Variables

## Rules

1. Never commit actual env values to docs — only describe what each var is and where to get it
2. Keep `Registry.md` and `.env.example` in sync
3. `SECRET` vars are never logged
4. `PUBLIC` vars are prefixed (`NEXT_PUBLIC_`, `EXPO_PUBLIC_`)
5. New env vars require a Registry.md update (Husky enforced)

## Contents

- `Registry.md` — Master registry of all env vars across all apps
- `[app-name].env.md` — Per-app env documentation
