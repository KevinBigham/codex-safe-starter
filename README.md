# Apex Codex OS

Apex Codex OS is a portable, Git-backed Codex operating layer. V3 makes the layer discoverable from a fresh trusted repo by using canonical repo skills under `.agents/skills/`, read-only project agents under `.codex/agents/`, conservative project config, no-key validation, staged evals, and rollback notes without mutating global Codex state.

## Clone And Run

```bash
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
./scripts/codex-portable.sh
```

Windows PowerShell:

```powershell
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
pwsh ./scripts/bootstrap.ps1 -Check
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
pwsh ./scripts/codex-portable.ps1
```

## What This Repo Contains

- `AGENTS.md`: short durable working agreement for Codex.
- `.agents/skills/apex-codex-workflow/`: canonical repo skill for Apex Codex OS work.
- `.codex/config.toml`: safe project-local defaults with conservative `[agents]` caps.
- `.codex/agents/*.toml`: read-only project agents for exploration, review, security, portability, eval, and docs checks.
- `.codex-home-template/`: optional portable `CODEX_HOME` starter.
- `scripts/`: bootstrap, doctor, smoke, secret scan, clean, and portable Codex launchers.
- `docs/codex/`: planning, current behavior, operating layers, optional integrations, testing, review, security, GitHub, repo map, evals, goal contract, and portability guidance.
- `codex-upgrade/`: v1/v2/v3 findings, research synthesis, security review, eval plan, and benchmark history.
- `skills/README.md`: pointer only; no duplicate live skill.

## Safety Defaults

- No global config edits.
- No global installs.
- No unknown remote installers.
- No committed secrets.
- Network stays off in project-local Codex config.
- Optional MCP, hooks, rules, plugins, and permission-profile migration stay staged in docs unless Kevin approves activation.
- Optional tools produce warnings, not bootstrap failures.

## Daily Commands

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/selftest.mjs
node scripts/doctor.mjs
node scripts/smoke.mjs
node scripts/secret-scan.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

Use `./scripts/codex-portable.sh` when you want this repo's ignored `.codex-home/` as `CODEX_HOME`.
If bootstrap or doctor warns that ignored `.codex-home/` template-managed files are stale, run `./scripts/bootstrap.sh --check --refresh` or `pwsh ./scripts/bootstrap.ps1 -Check -Refresh`. Refresh skips identical files and backs up changed destination files before overwriting them.

## Update And Rollback

To update the operating layer, make small repo-local changes, run the validation ladder above, and stage only intended files. To roll back a committed update, run `git revert <COMMIT_SHA>` from the repo root, then rerun `node scripts/smoke.mjs`.
