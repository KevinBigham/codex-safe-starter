# Portability Report

Date: 2026-07-04

## What Changed From V2 To V3

- Promoted the v3 mission to root `MISSION.md`.
- Moved the canonical workflow skill to `.agents/skills/apex-codex-workflow/`.
- Replaced the old live `skills/` package with pointer-only `skills/README.md`.
- Added read-only project agents under `.codex/agents/*.toml`.
- Added conservative `[agents]` caps to `.codex/config.toml`.
- Updated doctor, smoke, secret-scan, and final benchmark checks for v3 discovery paths.
- Removed the `rsync` assumption from smoke clean-copy validation; Node.js 20+ performs the copy directly, excludes ignored runtime directories at any depth, and removes the temp copy after validation.
- Added stale portable-home drift warnings for ignored `.codex-home/` state.
- Added current behavior, operating layers, optional integrations, evals, and goal-contract docs.
- Documented MCP, hooks, rules, plugins, Promptfoo, and permission profiles as staged rather than active.

## Clone On A New Computer

```bash
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/selftest.mjs
node scripts/smoke.mjs
./scripts/codex-portable.sh
```

PowerShell:

```powershell
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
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

## Optional And Recommended Tools

Recommended:

- ripgrep (`rg`)
- uv
- GitHub CLI (`gh`)

Optional:

- Docker
- Promptfoo
- MCP servers
- Plugins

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
- `.github/workflows/`
- `codex-upgrade/`

Machine-local and ignored:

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

`scripts/codex-portable.sh` and `scripts/codex-portable.ps1` set `CODEX_HOME` to the repo-local ignored `.codex-home/` directory, create it if needed, then launch Codex.

Shared project behavior stays in committed `.agents/skills/`, `.codex/agents/`, `.codex/config.toml`, and `AGENTS.md`. Portable home is only for machine-local state.

## Optional Integrations

This repo does not activate MCP, hooks, rules, plugins, Promptfoo, or permission profiles by default.

See `docs/codex/optional-integrations.md` for staged decisions, risks, future snippets, approval requirements, and rollback.

## Updating Later

1. Pull latest private repo changes.
2. Run `./scripts/bootstrap.sh --check`.
3. Run `node scripts/doctor.mjs --ci`.
4. Run `node scripts/smoke.mjs`.
5. Run `node codex-upgrade/benchmarks/run-smoke.mjs --final`.
6. Run `node scripts/secret-scan.mjs --staged` before committing.

## Known Risks

- Reports cannot contain their own final commit SHA without changing that SHA; final response records the exact final commit SHA.
- CI cannot assume authenticated Codex CLI is installed, so CI doctor mode allows missing Codex with a warning.
- Promptfoo model-scored evals require approved provider secret handling.
- Existing user-global MCP/tooling can still be powerful; this repo does not mutate or constrain it.

## Validation Evidence

Required validation for this v3 update:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/selftest.mjs
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

Result: pass.

Notes:

- Doctor passed with warnings for ignored stale `.codex-home/` runtime files and unproven remote privacy.
- Selftest passed from temp-dir fixtures.
- Smoke passed, including clean-copy portability validation from a temp copy.
- Smoke clean-copy validation does not require `rsync`.
- Portable-home refresh skips identical files, backs up changed destination files, and does not delete non-template ignored home files.

## Rollback

To roll back this v3 layer after commit:

```bash
git revert <V3_COMMIT_SHA>
```

Before commit, restore the previous Git state for:

- `MISSION.md`
- `.agents/skills/`
- `.codex/agents/`
- `.codex/config.toml`
- `scripts/`
- `docs/`
- `codex-upgrade/`
- `skills/`
- reports

Then rerun `node scripts/smoke.mjs`.

## Git Metadata

- Current branch: `codex/apex-os-v3-discovery`
- Initial v3 commit SHA: `8e767316029b04e56dca919033d9d31f369a2bba`
- Final commit SHA: recorded in final response after this report update
- Remote URL: `https://github.com/KevinBigham/apex-codex-os.git`
- Remote visibility: private, verified with GitHub CLI
- PR: not created
- Push status: pushed to `origin/codex/apex-os-v3-discovery`
