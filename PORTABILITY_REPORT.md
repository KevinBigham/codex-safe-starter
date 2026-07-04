# Portability Report

Date: 2026-07-04

## Fresh Clone Path

```bash
git clone <REPO_URL> codex-safe-starter
cd codex-safe-starter
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
./scripts/codex-portable.sh
```

PowerShell:

```powershell
git clone <REPO_URL> codex-safe-starter
cd codex-safe-starter
pwsh ./scripts/bootstrap.ps1 -Check
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
pwsh ./scripts/codex-portable.ps1
```

## Required Tools

- Git
- Node.js 20+
- npm
- Codex CLI for real local use

## Optional Tools

- ripgrep
- uv
- GitHub CLI
- Docker
- Promptfoo
- MCP servers
- Plugins

Optional tools should warn, not fail setup.

## Project-Local Vs Machine-Local

Committed:

- `AGENTS.md`
- `.agents/skills/`
- `.codex/config.toml`
- `.codex/agents/`
- `.codex-home-template/`
- `docs/`
- `scripts/`
- `.github/workflows/`
- `codex-upgrade/`

Ignored and machine-local:

- `.codex-home/`
- `.cache/`
- `.tmp/`
- `node_modules/`
- `.promptfoo/`
- env files
- auth files
- local logs and archives
- session/history files

## Portable CODEX_HOME

`scripts/codex-portable.sh` and `scripts/codex-portable.ps1` set `CODEX_HOME` to ignored `.codex-home/`, then launch Codex. Shared project behavior stays in committed repo files.

## Validation Evidence

Run:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

## Rollback

If you copied this template into another repo, remove the copied operating-layer folders and rerun your own repo checks.
