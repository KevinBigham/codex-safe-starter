# Project Codex Config

`.codex/config.toml` contains safe project-local defaults only.

It intentionally does not contain:

- provider auth
- bearer tokens
- API keys
- telemetry exporters
- notification commands
- global profiles
- broad active MCP servers

Future MCP examples should live in docs first. Add active repo-local MCP only after security review and explicit approval.
