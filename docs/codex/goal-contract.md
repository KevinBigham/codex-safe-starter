# Goal Contract

Use `/goal` for multi-step Apex Codex OS changes with a verifiable stopping condition.

## Required Shape

A goal should include:

- objective
- required files to read
- expected artifacts
- hard safety limits
- validation commands
- Git/push policy
- final report fields

## Execution Rules

- Read `MISSION.md` and `AGENTS.md` before edits.
- Write a short plan for multi-file, config, validation, docs, security, or Git changes.
- Keep the main thread as the only writer.
- Use project agents only as read-only explorers/reviewers when explicitly useful.
- Do not mutate global Codex state, shell profiles, package managers, credentials, active MCP, hooks, rules, or plugins.
- Push only to a private remote. If privacy cannot be proven, update `PUSH_INSTRUCTIONS.md`.

## Completion Gate

Do not mark a goal complete until these pass or a precise blocker is documented:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

The final report must include changed files, validation results, skipped checks, risks, rollback, branch, commit SHA, remote/private status, and Kevin's single next step.
