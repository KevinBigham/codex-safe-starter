# Apex Codex OS

Apex Codex OS is a portable, Git-backed operating layer for safer Codex work. It packages durable repo guidance, project-local Codex defaults, setup checks, smoke validation, staged evals, and rollback notes without mutating global Codex state.

## Clone And Run

```bash
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
./scripts/bootstrap.sh --check
node scripts/doctor.mjs
node scripts/smoke.mjs
./scripts/codex-portable.sh
```

Windows PowerShell:

```powershell
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
pwsh ./scripts/bootstrap.ps1 -Check
node scripts/doctor.mjs
node scripts/smoke.mjs
pwsh ./scripts/codex-portable.ps1
```

## What This Repo Contains

- `AGENTS.md`: short durable working agreement for Codex.
- `.codex/config.toml`: safe project-local defaults.
- `.codex-home-template/`: optional portable `CODEX_HOME` starter.
- `scripts/`: bootstrap, doctor, smoke, secret scan, clean, and portable Codex launchers.
- `docs/codex/`: planning, testing, review, security, GitHub, repo map, and portability guidance.
- `codex-upgrade/`: v1/v2 findings, security review, eval plan, and benchmark history.
- `skills/apex-codex-workflow/`: local skill package source; not auto-installed globally.

## Safety Defaults

- No global config edits.
- No global installs.
- No unknown remote installers.
- No committed secrets.
- Network stays off in project-local Codex config.
- Optional tools produce warnings, not bootstrap failures.

## Daily Commands

```bash
node scripts/doctor.mjs
node scripts/smoke.mjs
node scripts/secret-scan.mjs
```

Use `./scripts/codex-portable.sh` when you want this repo's ignored `.codex-home/` as `CODEX_HOME`.
