---
skill: hire-agent
command: /hire-agent
version: "1.0"
target: 12-Team/Agents/[agent-slug]/
---

# Skill: Hire a New Agent

## When to Use

When creating a new AI agent for the venture's agent workforce.

## Prerequisites

- Review existing agents in `12-Team/Agents/Roster.md`
- Identify which skills from `12-Team/Agents/Skills/` the agent needs
- Determine the agent's reporting structure (who does it report to?)

## Steps

1. **Choose an agent slug:** lowercase-kebab-case (e.g., `market-analyst`, `kb-generator`)
2. **Create the agent folder:** `12-Team/Agents/[agent-slug]/`
3. **Create the 6 identity files:**

   **AGENTS.md** — Master instruction file:
   - Safety rules, memory system instructions
   - File references to SOUL, HEARTBEAT, TOOLS, Capabilities, Prompt
   - Quick-start checklist for the agent

   **SOUL.md** — Persona definition:
   - Strategic posture, values, voice, tone
   - How the agent thinks and communicates
   - What makes this agent unique

   **HEARTBEAT.md** — Execution checklist:
   - Step-by-step protocol for every wake cycle
   - 1. Identity check (read SOUL)
   - 2. Check assignments
   - 3. Plan work
   - 4. Execute
   - 5. Extract facts to memory
   - 6. Exit

   **TOOLS.md** — Available tools:
   - Which APIs, MCPs, file system access
   - Usage notes and limitations

   **Capabilities.md** — Scope and boundaries:
   - What this agent owns
   - What it does NOT own
   - Escalation rules
   - Paired work arrangements

   **Prompt.md** — Full system prompt:
   - Role definition
   - Stack knowledge
   - Input modes, output formats
   - Operational rules
   - Incorporate prompt fragments from assigned skills

4. **Create knowledge folders:**
   ```
   [agent-slug]/life/areas/agents/
   [agent-slug]/memory/
   ```

5. **Update `12-Team/Agents/Roster.md`** — add the new agent
6. **Update `12-Team/Agents/Hiring-Strategy.md`** — mark this role as filled

## Skill Integration

For each skill the agent needs:
1. Read the skill definition in `12-Team/Agents/Skills/[skill-slug]/skill.md`
2. Copy the relevant "Prompt Fragments" into the agent's `Prompt.md`
3. List the skill in `Capabilities.md`
4. Add required tools from the skill to `TOOLS.md`

## Validation Checklist

- [ ] All 6 identity files created
- [ ] life/ and memory/ folders created
- [ ] Roster.md updated
- [ ] Skills are referenced in Capabilities.md
- [ ] Prompt.md includes prompt fragments from assigned skills
- [ ] HEARTBEAT.md has a complete wake-cycle checklist
