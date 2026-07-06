# Portability Guide

## Fresh Machine Path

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

- `git`
- `node`
- `npm`
- `codex`

## Recommended Tools

- `rg`
- `uv`
- `gh`

## Optional Tools

- Docker
- Promptfoo
- GitHub MCP

Missing optional tools should warn, not fail setup.

## Project-Local Vs Machine-Local

Project-local and committed:

- `AGENTS.md`
- `.agents/skills/`
- `.codex/config.toml`
- `.codex/agents/`
- `.codex-home-template/`
- `docs/`
- `scripts/`
- `codex-upgrade/`
- `skills/README.md`

Machine-local and ignored:

- `.codex-home/`
- `.cache/`
- `.tmp/`
- `node_modules/`
- local env/auth files

## Portable CODEX_HOME

`./scripts/codex-portable.sh` sets:

```bash
CODEX_HOME="$PWD/.codex-home"
```

Then it launches `codex` with the arguments you pass. This isolates local Codex state for this repo without changing global `~/.codex`.

If bootstrap or doctor warns that ignored `.codex-home/` template-managed files are stale, refresh only those template files:

```bash
./scripts/bootstrap.sh --check --refresh
```

PowerShell:

```powershell
pwsh ./scripts/bootstrap.ps1 -Check -Refresh
```

Refresh skips identical files. When a destination file differs, bootstrap writes a `.bak` file before replacing the template-managed copy. Non-template files under `.codex-home/` are never deleted automatically.

## Updating The System

1. Pull the latest public template repo changes.
2. Run `./scripts/bootstrap.sh --check`.
3. Run `node scripts/doctor.mjs --ci`.
4. Run `node scripts/smoke.mjs`.
5. Review `PORTABILITY_REPORT.md` for known risks.
