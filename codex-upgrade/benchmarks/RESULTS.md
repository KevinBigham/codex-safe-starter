# Benchmark Results

## 2026-06-27 - Required Artifact Smoke

Command:

```bash
node codex-upgrade/benchmarks/run-smoke.mjs
```

Result: pass.

Notes:

- The smoke script verified required artifacts, project-local safety config markers, eval case shape, and core guidance text.

## 2026-06-27 - Phase 9 Workflow Smoke

Command:

```bash
node codex-upgrade/benchmarks/run-smoke.mjs
```

Result: pass.

Reviewer:

- `code-reviewer` subagent completed a read-only review.
- Findings were addressed in `AGENTS.md`, `docs/codex/testing.md`, and this smoke record.

Notes:

- The final smoke command is intentionally deferred until `CODEX_STACK_REPORT.md` exists.

## 2026-06-27 - Final Mission Smoke

Command:

```bash
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

Result: pass.

Notes:

- Final mode verified the report, Phase 9 smoke record, benchmark results ledger, required artifacts, safety config markers, and eval case shape.

## 2026-06-28 - V2 Portability Work

Commands:

```bash
node scripts/doctor.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

Result: pass.

Notes:

- `node scripts/doctor.mjs` passed with warnings for missing optional `gh` and no remote configured.
- `node scripts/smoke.mjs` passed, including clean-copy portability validation.
- `node codex-upgrade/benchmarks/run-smoke.mjs --final` passed.
- `PUSH_INSTRUCTIONS.md` was created because no remote, GitHub CLI, or shell GitHub token was available.

## 2026-06-28 - Clean Clone Validation

Commands:

```bash
git clone <LOCAL_REPO_PATH> <TEMP_DIR>/apex-codex-os
cd <TEMP_DIR>/apex-codex-os
git checkout codex/apex-os-v2-portable
./scripts/bootstrap.sh --check
node scripts/doctor.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

Result: pass.

Notes:

- Bootstrap copied `.codex-home-template/` into ignored `.codex-home/`.
- Doctor passed with documented warnings for missing optional `gh` and remote privacy not locally provable.
- Smoke passed, including nested clean-copy portability validation.

## 2026-07-04 - V3 Current Discovery Validation

Commands:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

Result: pass.

Notes:

- Bootstrap passed and copied only the portable-home agent README into ignored `.codex-home/`.
- Doctor passed with a warning that no Git remote is configured.
- Secret scan passed.
- Smoke passed, including clean-copy portability validation.
- Final benchmark passed with v3 canonical `.agents/skills/` and read-only `.codex/agents/` checks.
