# Current Codex Behavior

Verified on 2026-07-04 with a fresh OpenAI Codex manual fetch.

## Config

- Codex reads user config from `~/.codex/config.toml` and trusted project config from `.codex/config.toml`.
- Project `.codex/` layers are ignored until the project is trusted.
- `sandbox_mode = "workspace-write"` with `[sandbox_workspace_write] network_access = false` keeps command network access off by default.
- `approval_policy = "on-request"` is the conservative interactive approval posture for local repo work.
- Top-level `web_search = "cached"` is the current key for cached web search. Deprecated `[features]` toggles such as `web_search_cached` and `web_search_request` should not be used.
- Permission profiles can replace older sandbox keys, but this repo intentionally does not mix `default_permissions` with `sandbox_mode` or `[sandbox_workspace_write]` in v3.

## Skills

- Codex discovers repo skills under `.agents/skills` from the current working directory up to the repo root.
- Each skill directory must include `SKILL.md` with `name` and `description`.
- Duplicate skill names are not merged, so this repo keeps one live `apex-codex-workflow` skill under `.agents/skills/apex-codex-workflow/`.
- Optional `agents/openai.yaml` metadata can guide app presentation and implicit invocation policy.

## Project Agents

- Custom agents can live under `.codex/agents/*.toml` for project-scoped use.
- Required fields are `name`, `description`, and `developer_instructions`.
- Supported agent config includes `model_reasoning_effort` and `sandbox_mode`.
- V3 keeps project agents read-only and caps subagent fan-out with `[agents] max_threads = 4` and `max_depth = 1`.

## Portable Home

- `CODEX_HOME` controls user-local Codex state such as config, auth, logs, sessions, skills, and package metadata.
- This repo's portable launcher points `CODEX_HOME` at ignored `.codex-home/` without touching global `~/.codex`.
- Shared project behavior belongs in committed `.agents/skills/`, `.codex/agents/`, `.codex/config.toml`, `AGENTS.md`, and docs.

## Optional Surfaces

- MCP can be configured in user or trusted project config, but this repo does not activate repo-local MCP by default.
- Hooks are enabled by Codex as a capability, but repo-local hooks require review/trust and are staged here as docs only.
- Rules are experimental and load from `rules/` next to active config layers; v3 does not add active rules.
- Plugins can bundle skills, apps, and MCP servers; v3 keeps plugin packaging deferred.
