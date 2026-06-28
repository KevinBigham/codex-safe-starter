# Security Guide

## Secrets

Never commit:

- env files
- API keys
- SSH keys
- browser cookies
- npm tokens
- GitHub tokens
- Codex auth files
- local memories or session logs

Run before staging and before committing:

```bash
node scripts/secret-scan.mjs
```

The scanner reports only file path and marker type. It does not print suspected secret values.

## Installs

- Do not run unknown one-line installers.
- Bootstrap scripts check and explain; they do not install by default.
- Global installs require explicit approval.
- Prefer pinned local dev tools only after security review.
- Record source, version/SHA, reason, verification, and rollback.

## Codex Config

Project-local `.codex/config.toml` may contain safe repo defaults only. Do not commit provider auth, bearer tokens, telemetry exporters, notification commands, or global profiles.

Global config changes require a proposed diff and explicit approval.

## MCP

Keep MCP minimal and bounded.

- Use OpenAI Docs MCP for OpenAI/Codex documentation.
- Use Context7 only when current library docs matter.
- Use GitHub MCP only when repository/issue/PR context is needed.
- Prefer read-only or least-required scopes.
- Do not commit tokens. Use environment variable placeholders in docs only.

## Network And Sandbox

Default posture:

- workspace write
- on-request approvals
- network off
- user-reviewed approvals

Do not use full-access, bypass, yolo, or madmax modes without explicit approval in a disposable environment.
