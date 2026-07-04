# Portable CODEX_HOME Template

This folder is copied into `.codex-home/` by `scripts/bootstrap.sh --check` or `scripts/bootstrap.ps1 -Check` when local files are missing.

`.codex-home/` is ignored by Git and machine-local. It can safely hold local Codex state, but it must never be committed.

To launch Codex with this portable home:

```bash
./scripts/codex-portable.sh
```

PowerShell:

```powershell
pwsh ./scripts/codex-portable.ps1
```

The template is intentionally minimal. It does not include credentials, provider auth, global plugins, global skills, or machine-specific paths.

Shared v3 project agents are committed under `.codex/agents/`. The template `agents/` folder is only a pointer for optional personal, machine-local agent examples.
