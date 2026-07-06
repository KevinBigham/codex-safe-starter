# Testing And Verification

## Current Project

This repository is not an application repo. It has no app dev server, build, lint, typecheck, or unit test suite.

The required local verification loop is:

```bash
./scripts/bootstrap.sh --check
node scripts/selftest.mjs
node scripts/secret-scan.mjs
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

These scripts validate helper-library fixtures, required artifacts, canonical `.agents/skills/`, read-only `.codex/agents/`, safe config, Git isolation where applicable, secret markers, staged eval shape, docs references, and a clean-copy portability run.

The legacy final mode also requires `codex-upgrade/benchmarks/SMOKE_TEST.md`, `codex-upgrade/benchmarks/RESULTS.md`, and `CODEX_STACK_REPORT.md`.

## When To Run

Run the smoke test before calling work done when changing:

- `AGENTS.md`
- `.agents/skills/*`
- `.codex/agents/*`
- `.codex/config.toml`
- `docs/codex/*.md`
- `codex-upgrade/findings/*.md`
- `codex-upgrade/SECURITY_REVIEW.md`
- `codex-upgrade/evals/*`
- `codex-upgrade/benchmarks/*`
- `CODEX_STACK_REPORT.md`
- `PORTABILITY_REPORT.md`
- `scripts/*`
- `.github/workflows/*`

For prose-only edits, run the smoke test unless the edit is trivial and the user explicitly asked for speed. Before the final mission report, run the final mission smoke command.

## Manual Checks

Use these when reviewing setup changes:

```bash
find . -maxdepth 4 -type f | sort
```

```bash
rg -n "danger-full-access|secret|approval|rollback|node scripts/smoke.mjs|node codex-upgrade/benchmarks/run-smoke.mjs" AGENTS.md docs codex-upgrade scripts
```

```bash
codex mcp list
```

Do not run commands that print token values, `.env` contents, cookies, or `~/.codex/auth.json`.

## Future App Repos

When this pattern is copied into a real app repo, replace this section with actual commands:

- install
- dev
- build
- lint
- typecheck
- unit tests
- integration tests
- browser smoke tests
- release gate

Keep the commands exact. If a command is intentionally absent, say so.

## Failure Handling

When a check fails:

1. Read the failure.
2. Fix the smallest relevant cause.
3. Re-run the same check.
4. Record the failure and fix in `codex-upgrade/benchmarks/RESULTS.md` when part of a benchmark or smoke run.

Do not hide failed checks behind vague language.
