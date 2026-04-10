---
title: Agent Skills Library
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CEO
tags: [skills, capabilities, composable, library]
---

# Agent Skills Library

Reusable, composable skill definitions. Each skill describes a capability that can be assigned to one or more agents during hiring.

## How to Add a Skill

1. Create a folder: `[skill-slug]/`
2. Add `skill.md` using the template in `_templates/skill.md`
3. Add `tests/eval.md` with evaluation scenarios
4. Reference the skill in the agent's `Capabilities.md` and `Prompt.md`

## Skills vs. Capabilities vs. Tools

| Concept | What It Is | Where It Lives |
|---------|-----------|----------------|
| Skill | Reusable methodology/competency | Here (`Skills/`) |
| Capability | Agent's specific scope and boundary | `[agent-slug]/Capabilities.md` |
| Tool | Concrete API/integration | `[agent-slug]/TOOLS.md` |
