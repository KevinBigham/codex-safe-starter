# Official Codex Ground Truth

Captured: 2026-06-27

## Sources Read

Official Codex docs were fetched through the OpenAI docs route into a fresh local manual cache on 2026-06-27.

| Source | Use |
|---|---|
| https://developers.openai.com/codex | Codex surface map and current product concepts. |
| https://developers.openai.com/codex/learn/best-practices | Durable guidance, plan-first work, testing, review, MCP, skills, and automation patterns. |
| https://developers.openai.com/codex/guides/agents-md | `AGENTS.md` discovery, layering, verification, fallback names, and troubleshooting. |
| https://developers.openai.com/codex/config-reference | Configuration key reference. |
| https://developers.openai.com/codex/config-advanced | Profiles, project `.codex/config.toml`, hooks, MCP config, project root markers, sandbox, approvals, and shell environment policy. |
| https://developers.openai.com/codex/concepts/sandboxing | Sandbox and approval model. |
| https://developers.openai.com/codex/agent-approvals-security | Safe local approval and network posture. |
| https://developers.openai.com/codex/mcp | MCP configuration, tool allowlists, and approval controls. |
| https://developers.openai.com/codex/skills | Skill format, progressive disclosure, and skill locations. |
| https://developers.openai.com/codex/plugins | Plugin role and installation model. |
| https://developers.openai.com/codex/plugins/build | Plugin structure and marketplace pattern. |
| https://developers.openai.com/codex/subagents | Subagent setup and delegation model. |
| https://developers.openai.com/codex/concepts/subagents | Subagent tradeoffs and when to use them. |
| https://developers.openai.com/codex/hooks | Hook locations, trust review, events, and command hook behavior. |
| https://developers.openai.com/codex/cli/slash-commands | `/goal`, `/plan`, `/review`, `/status`, `/permissions`, `/mcp`, `/hooks`, and related commands. |
| https://github.com/openai/codex | Official Codex CLI repository, HEAD `e2398d0b1667f0ae71ecb4f86ceb9fcc88b315e4`. |
| https://github.com/openai/openai-cookbook | Official examples and eval-related cookbook source, HEAD `abd1e286b3b9dc472c8e050c94321559f2b36420`. |
| https://github.com/openai/plugins | Official Codex plugin examples, HEAD `3fdeeb4970a1fa176ccabf873ae64fd6053cb2b0`. |
| https://github.com/openai/role-specific-plugins | Official role-specific plugin templates, HEAD `ebf5795abb95c18ee17e90bc56c83820d998eecd`. |

## Core Pattern

The official pattern is not "install many things." It is:

1. Put durable repo behavior in `AGENTS.md`.
2. Keep repo-specific Codex settings in `.codex/config.toml` only when the repo is trusted and the setting is supported there.
3. Use skills for repeatable workflows that need richer instructions, examples, references, or scripts.
4. Use plugins as the distribution unit when bundling skills, apps, MCP, hooks, or assets for reuse.
5. Use MCP only for live external tools or context that the local repo cannot provide.
6. Use subagents only when the user explicitly requests delegation or the work is large, noisy, and separable.
7. Use hooks only for simple, inspectable lifecycle checks that are worth the trust overhead.
8. Run a plan, implementation, verification, and review loop for non-trivial work.

## Mission Questions

### 1. What should go in `AGENTS.md`?

Put durable repository working agreements in `AGENTS.md`: repo map, commands, conventions, planning expectations, implementation rules, test expectations, review expectations, security constraints, tool policy, done criteria, and stop-and-ask conditions.

Use `AGENTS.md` for rules Codex should apply every time in this workspace. Keep it concise and move long templates into `docs/codex/*.md`.

Discovery rules to preserve:

- Global `~/.codex/AGENTS.md` or `AGENTS.override.md` loads first.
- Codex then walks from project root to current working directory and loads one guidance file per directory.
- Closer files override broader files because they appear later in the combined instruction chain.
- Project guidance is capped by `project_doc_max_bytes`, 32 KiB by default.

Decision: `COPY_ADAPT`.

### 2. What should go in `config.toml`?

Use `config.toml` for durable behavior that is truly configuration: model defaults, reasoning effort, sandbox mode, approval policy, project root markers, MCP servers, hooks, rules, shell environment policy, and feature flags.

Use project `.codex/config.toml` for trusted repo-specific settings only. Do not put provider auth, credential redirection, notification commands, telemetry export, or profile selection in project config because official docs list those as ignored or user-level only.

For this mission bundle, project config should be proposed but not blindly applied unless it is scoped to safe, supported settings.

Decision: `STAGE_FOR_APPROVAL` for global config changes; `COPY_ADAPT` for a project-local proposal.

### 3. What should be a skill?

A skill should be a focused reusable workflow with clear trigger words and boundaries. It can include `SKILL.md`, scripts, references, and assets. Skills use progressive disclosure: Codex initially sees metadata, then reads full instructions only when the skill is selected.

Use a skill when a workflow repeats and needs richer procedure than `AGENTS.md`, such as a release audit, repo-specific smoke test, or Codex stack health check. Start instruction-only unless deterministic scripts are necessary.

Decision: `DEFER` custom skill creation until the first repeatable workflow proves useful. Stage an optional `codex-upgrade-check` concept in the final report rather than installing it now.

### 4. What should be a plugin?

A plugin is the installable distribution unit. It can bundle skills, app mappings, MCP config, hooks, assets, and marketplace metadata.

Use a plugin only when sharing, packaging, or bundling multiple surfaces is necessary. For this single mission bundle, a plugin would add overhead.

Decision: `LEARN_ONLY` from `openai/plugins` and `openai/role-specific-plugins`; do not create or install a plugin now.

### 5. What should be an MCP server?

An MCP server belongs in the stack when Codex needs external tools, live docs, or authorized private systems. Configure with explicit server entries, narrow tool allowlists where possible, and approval modes for side-effecting tools.

Current high-value MCP already present:

- `openaiDeveloperDocs` for official OpenAI docs.
- `context7` for current library docs.
- `github` for GitHub context, subject to token scope and approval posture.
- `node_repl` for tool runtime.

Decision: `SKIP` adding more MCP now; `STAGE_FOR_APPROVAL` a later tightening proposal for pinning or tool allowlists if global config changes are approved.

### 6. What should be a subagent?

A subagent should be a narrow delegated role for noisy, read-heavy, or parallelizable work. Official docs emphasize that Codex does not spawn subagents automatically and should use them only when explicitly requested.

Good candidates:

- `codebase-explorer`: read-only repo mapping.
- `code-reviewer`: read-only diff/risk review.
- `test-runner`: command execution and failure triage.
- `docs-researcher`: current docs/context extraction.

This machine already has global `code-reviewer` and `repo-explorer` agent files. For this repo, document delegation policy rather than adding more global agents.

Decision: `COPY_ADAPT` policy only; no new subagents installed.

### 7. What should be a hook?

Hooks are lifecycle command integrations. They can run on events such as `PreToolUse`, `PostToolUse`, `PermissionRequest`, `SessionStart`, `Stop`, and subagent events.

Hooks are useful for deterministic checks such as dangerous command detection, secret scanning, or done-state reminders. They also add trust-review and maintenance overhead, and multiple matching hooks run concurrently.

For this mission bundle, hooks should be documented and staged, not installed. A hook is justified only after the baseline workflow is working and the command is short, local, inspectable, and easy to remove.

Decision: `DEFER`.

### 8. How should `/goal` be used?

Use `/goal` to attach a persistent target to the active thread for larger work. Keep the objective under 4,000 characters; for longer details, place instructions in a file and point the goal at the file. Use `/goal` to view, pause, resume, or clear the active objective.

Use `/goal` with phase reports and verification checkpoints. Do not use it as a substitute for durable repo guidance.

Decision: `COPY_ADAPT`.

### 9. What approval/sandbox posture is safest but still useful?

The safest useful local coding posture is:

- `sandbox_mode = "workspace-write"`
- `approval_policy = "on-request"`
- `approvals_reviewer = "user"` by default
- command network off unless a task requires scoped access
- no `danger-full-access` or bypass flags except in disposable isolated environments with explicit user approval

Use `read-only` for audits and planning. Use rules or granular approvals for specific exceptions rather than broad access expansion.

Current session posture is broader than this mission wants, so the durable guidance must compensate and a config proposal should recommend safer defaults.

Decision: `COPY_ADAPT` into docs and proposed config only.

### 10. What should Codex ask before doing?

Codex should stop and ask before:

- Editing global Codex config, global guidance, shell profiles, global skills, global agents, plugins, or MCP servers.
- Adding dependencies, package managers, installers, hooks, MCP servers, plugins, or subagents.
- Running destructive commands or broad Git operations.
- Reading, printing, copying, uploading, or modifying secrets.
- Changing user-facing behavior, data compatibility, migrations, auth, deploy settings, public APIs, billing, or performance-critical paths.
- Enabling broad network access or external-service writes.
- Using `danger-full-access`, bypass flags, or equivalent unrestricted modes.

Decision: `COPY_ADAPT`.

## Official Repo Takeaways

### `openai/codex`

- It is the authoritative open-source CLI implementation and references the official docs.
- Its README includes remote installer commands, but this mission explicitly forbids blind remote installers.
- Use it as source and implementation reference, not an install path during this mission.

Decision: `LEARN_ONLY`.

### `openai/openai-cookbook`

- It contains examples and guides for OpenAI API workflows and often assumes an `OPENAI_API_KEY`.
- This mission should not read or create secret files or require an API key.
- Use it as a conceptual source for eval and closed-loop patterns; do not run notebooks here.

Decision: `LEARN_ONLY`.

### `openai/plugins`

- It demonstrates current Codex plugin packaging with `.codex-plugin/plugin.json`, skills, app files, MCP files, commands, hooks, assets, and marketplace metadata.
- This mission does not need plugin distribution; use the structure as a reference only.

Decision: `LEARN_ONLY`.

### `openai/role-specific-plugins`

- It shows role-specific plugin templates with connector bindings and placeholders that must be customized before install.
- Because this workspace is a local mission bundle, not a team role environment, installing a role plugin would add unnecessary connector and routing surface.

Decision: `SKIP_INSTALL`.

## Patterns Kept

- Short, operational `AGENTS.md` with links to longer docs.
- Plan-first rule for multi-file, risky, or ambiguous work.
- Explicit done criteria and verification commands.
- Safe default posture: workspace-write, on-request approvals, network off unless needed.
- MCP allowlist mindset.
- Learn from plugin examples without installing them.
- Subagents only by explicit delegation.
- Hooks staged after trust review, not added by default.
- Evals/benchmarks as the feedback loop for improving guidance.

## Patterns Rejected

- Blind remote installers from README snippets.
- Installing an "awesome" list or role plugin pack.
- Adding global config changes without proposed diff and approval.
- Adding more MCP servers when the current stack already has docs, GitHub, and runtime access.
- Creating a plugin before a reusable distribution need exists.
- Heavy long-running orchestration before simple plans, tests, and review are measured.

## Copy/Adapt/Skip Summary

| Pattern | Decision | Reason |
|---|---|---|
| Repo `AGENTS.md` | `COPY_ADAPT` | Officially recommended durable guidance surface. |
| `docs/codex/*.md` playbooks | `COPY_ADAPT` | Keeps `AGENTS.md` short while preserving detailed workflows. |
| Project `.codex/config.toml` | `STAGE_FOR_APPROVAL` | Useful but should be based on current config docs and trusted project status. |
| Global config edit | `STAGE_FOR_APPROVAL` | User explicitly requires proposed diff and approval first. |
| More MCP servers | `SKIP` | Existing stack already covers official docs, Context7, GitHub, and runtime tools. |
| Custom skill | `DEFER` | Useful only after a repeated workflow emerges from this mission. |
| Plugin creation/install | `LEARN_ONLY` | Distribution overhead is unnecessary for one local mission bundle. |
| Subagents | `COPY_ADAPT` policy only | Existing global agents already cover review/exploration. |
| Hooks | `DEFER` | Good future safety layer, but trust overhead is not justified before baseline workflow proves out. |
| Promptfoo-style evals | `COPY_ADAPT` as staged/local eval plan | Useful feedback loop without immediate API-key requirement. |
