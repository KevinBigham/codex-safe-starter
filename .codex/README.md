# Project Codex Config

`.codex/config.toml` contains safe project-local defaults only.

Project-scoped custom agents live in `.codex/agents/*.toml`. They are read-only reviewer/explorer roles for this repo and are capped by `[agents]` in `.codex/config.toml`.

It intentionally does not contain:

- provider auth
- bearer tokens
- API keys
- telemetry exporters
- notification commands
- global profiles
- broad active MCP servers
- active hooks
- active plugins
- active rules

Future MCP examples should live in docs first. Add active repo-local MCP only after security review and explicit approval.
