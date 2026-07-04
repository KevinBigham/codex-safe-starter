# Operating Layers

## Repo-Local And Committed

These files travel with the public Git repo and define the shared Codex Safe Starter behavior:

- `AGENTS.md`
- `.agents/skills/`
- `.codex/config.toml`
- `.codex/agents/`
- `docs/codex/`
- `scripts/`
- `codex-upgrade/`
- `.github/workflows/`

## Portable Home And Ignored

`.codex-home/` is machine-local runtime state created by bootstrap scripts or the portable launcher. It is ignored by Git.

Use it for local Codex state only. Do not commit credentials, sessions, logs, auth files, personal memories, or package cache contents from this folder.

`.codex-home-template/` is committed only as a starter template. It is intentionally minimal and points shared project agents back to `.codex/agents/`.

## Machine-Local And Out Of Scope

These remain outside the repo unless the maintainer explicitly approves a proposal:

- `~/.codex`
- shell profiles
- global skills, agents, plugins, hooks, and MCP servers
- package manager state
- credential stores
- browser cookies and local app data

## Boundary Rule

Put durable team behavior in the smallest shared layer that fits. Use `AGENTS.md` for repo rules, `.agents/skills/` for reusable workflow, `.codex/agents/` for read-only specialist roles, `.codex/config.toml` for safe project defaults, and docs for staged integrations.
