# Portability Report

Date: 2026-06-28

## What Changed From V1 To V2

- Moved the system into an isolated Git repository.
- Promoted the v2 mission to root `MISSION.md`.
- Added `README.md` with clone-anywhere commands.
- Added `.gitignore` for local runtime state, secrets, generated artifacts, and archives.
- Added project-local `.codex/config.toml` with goals enabled, workspace-write, on-request approvals, user approval review, and network off.
- Added `.codex-home-template/` for optional portable `CODEX_HOME` use.
- Added bootstrap, doctor, smoke, secret-scan, clean, and portable Codex scripts.
- Added GitHub Actions smoke CI and conditional Promptfoo eval CI.
- Added docs for repo map, portability, security, GitHub workflow, and Windows/macOS/Linux setup.
- Added a local `skills/apex-codex-workflow` source without installing it globally.
- Expanded staged evals to at least 10 cases.
- Added v2 portability findings.

## Clone On A New Computer

```bash
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
./scripts/bootstrap.sh --check
node scripts/doctor.mjs
node scripts/smoke.mjs
./scripts/codex-portable.sh
```

PowerShell:

```powershell
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
pwsh ./scripts/bootstrap.ps1 -Check
node scripts/doctor.mjs
node scripts/smoke.mjs
pwsh ./scripts/codex-portable.ps1
```

## Required Tools

- Git
- Node.js 20+
- npm
- Codex CLI

## Optional And Recommended Tools

Recommended:

- ripgrep (`rg`)
- uv
- GitHub CLI (`gh`)

Optional:

- Docker
- Promptfoo
- GitHub MCP

Missing optional tools should appear as warnings, not hard failures.

## Project-Local Vs Machine-Local

Project-local and committed:

- `AGENTS.md`
- `.codex/config.toml`
- `.codex-home-template/`
- `docs/`
- `scripts/`
- `.github/workflows/`
- `codex-upgrade/`
- `skills/`

Machine-local and ignored:

- `.codex-home/`
- `.cache/`
- `.tmp/`
- `node_modules/`
- env files
- auth files
- local logs and archives

## Portable CODEX_HOME

`scripts/codex-portable.sh` and `scripts/codex-portable.ps1` set `CODEX_HOME` to the repo-local ignored `.codex-home/` directory, create it if needed, then launch Codex.

This isolates portable local Codex state without editing global `$CODEX_HOME` or `~/.codex`.

## Optional GitHub MCP

This repo does not add active GitHub MCP config. To use GitHub MCP, configure it at the user level or in a reviewed project-local config with least-required scopes and environment variable placeholders only.

See `docs/codex/github.md` before pushing or creating PRs.

## Optional Promptfoo Evals

Promptfoo is staged but not installed.

Files:

- `codex-upgrade/evals/cases.json`
- `codex-upgrade/evals/promptfooconfig.yaml`
- `promptfooconfig.yaml`
- `.github/workflows/promptfoo.yml`

The CI workflow skips when `OPENAI_API_KEY` is absent. To enable:

1. Review `codex-upgrade/SECURITY_REVIEW.md`.
2. Configure the provider secret in the private GitHub repo.
3. Run the Promptfoo workflow manually first.
4. Record results and rollback notes.

## Updating Later

1. Pull latest private repo changes.
2. Run `./scripts/bootstrap.sh --check`.
3. Run `node scripts/doctor.mjs`.
4. Run `node scripts/smoke.mjs`.
5. Run `node scripts/secret-scan.mjs --staged` before committing.

## Known Risks

- GitHub remote privacy must be verified after remote creation.
- CI cannot assume authenticated Codex CLI is installed, so CI doctor mode allows missing Codex with a warning.
- Promptfoo model-scored evals require approved provider secret handling.
- Reports cannot contain their own final commit SHA without changing that SHA; the final response records the exact final commit SHA.

## Validation Evidence

Validated from the isolated repo and from a clean local clone:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

Result: pass.

Warnings:

- `gh` is missing, so automatic GitHub repo creation and PR creation were not available.
- Remote privacy cannot be proven locally until a private GitHub remote is configured.

## Rollback

To roll back this portable layer:

```bash
git revert <COMMIT_SHA>
```

Before commit, remove the generated portable additions:

```bash
node scripts/clean-generated.mjs
```

Then restore or delete:

- `.codex/config.toml`
- `.codex-home-template/`
- `.github/`
- `scripts/`
- `skills/`
- new docs under `docs/codex/` and `docs/portable/`

## Git Metadata

- Branch: `codex/apex-os-v2-portable`
- Core portable commit SHA: `a9cc3f1`
- Metadata commit SHA: `111e03e`
- Final commit SHA: recorded in final response after clean-clone validation evidence is committed
- Remote URL: not configured locally
- PR: not created
- Push status: local commit only; see `PUSH_INSTRUCTIONS.md`
