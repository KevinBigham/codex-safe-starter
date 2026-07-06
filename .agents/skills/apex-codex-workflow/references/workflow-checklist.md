# Apex Codex Workflow Checklist

## Before Edits

- Confirm the repo root with `git rev-parse --show-toplevel`.
- Read `AGENTS.md`.
- Read the relevant docs under `docs/codex/`.
- Identify whether the change touches config, scripts, CI, evals, docs, canonical skills, project agents, or GitHub publishing.

## During Edits

- Keep root docs portable.
- Avoid absolute machine paths.
- Keep `.codex-home/`, `.cache/`, `.tmp/`, and credentials out of Git.
- Preserve no-install-by-default behavior.
- Keep Promptfoo optional and conditional on provider secrets.
- Keep canonical skills under `.agents/skills/`.
- Keep project agents under `.codex/agents/` and read-only unless a future plan explicitly justifies otherwise.
- Stage MCP, hooks, rules, plugins, and permission-profile migrations in docs before activation.

## Verification

Run:

```bash
node scripts/secret-scan.mjs
node scripts/selftest.mjs
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
```

For final mission state, also run:

```bash
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

## Commit

- Run `git status --short`.
- Stage only intended files.
- Run `node scripts/secret-scan.mjs --staged`.
- Review `git diff --cached --stat` and `git diff --cached --name-only`.
- Commit with a focused message.

## Report

Final reporting needs:

- clone/use commands
- validation results
- commit SHA
- branch
- remote URL
- PR link or explanation
- skipped/deferred items
- remaining risks
