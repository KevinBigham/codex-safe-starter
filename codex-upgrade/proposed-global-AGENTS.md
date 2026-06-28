# Proposed Global AGENTS.md Refresh

No global guidance was changed during this mission.

The current global `$CODEX_HOME/AGENTS.md` should remain concise. If a future global refresh is approved, keep it small and add only these deltas:

## Proposed Additions

- For non-trivial work, use a short plan before edits and name verification up front.
- Before changing global Codex config, global guidance, shell profiles, skills, agents, plugins, MCP servers, hooks, or automations, write a proposed diff and ask for approval.
- When a workflow repeats, prefer a repo rule, local skill, hook, or eval over longer prompt boilerplate.
- For install requests, record source, exact version or SHA, reason, verification, and rollback before installing.

## Proposed Non-Additions

- Do not add project-specific commands globally.
- Do not add yolo/full-access defaults.
- Do not add broad plugin, MCP, skill, or subagent packs globally.
- Do not store secrets or credential routing in global guidance.
