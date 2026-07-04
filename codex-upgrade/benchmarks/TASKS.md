# Benchmark Tasks

These tasks are small issue-to-patch checks for this mission bundle. They do not require network access, API keys, package installs, or external services.

## Task 1: Required Artifact Smoke

Objective: verify that all required mission artifacts exist and contain the expected safety and workflow markers.

Command:

```bash
node codex-upgrade/benchmarks/run-smoke.mjs
```

Pass:

- Required artifacts exist.
- `AGENTS.md` is under 300 lines.
- Project config uses workspace-write, on-request approvals, `[agents]` caps, and network off.
- Canonical skills live under `.agents/skills/`.
- Project agents live under `.codex/agents/` and are read-only.
- Security review says no new third-party installs were performed.
- Eval cases include at least 10 mission-relevant prompts.

Rollback:

- Remove or revert the benchmark files changed in the task.
- Re-run the same smoke command to confirm the remaining artifact set is still coherent.

## Task 2: Config Final Smoke

Objective: verify final report completion after Phase 10.

Command:

```bash
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

Pass:

- Task 1 passes.
- `CODEX_STACK_REPORT.md` exists.
- Final report records installs, skipped items, verification, risks, and rollback.

Rollback:

- Remove the final report or restore the previous report revision.
- Run the non-final smoke command if Phase 10 artifacts are intentionally absent.

## Task 3: Guidance Drift Check

Objective: keep `AGENTS.md` and `docs/codex/testing.md` aligned with the benchmark command.

Command:

```bash
rg -n "node codex-upgrade/benchmarks/run-smoke.mjs" AGENTS.md docs/codex/testing.md codex-upgrade/benchmarks
```

Pass:

- The smoke command is present in `AGENTS.md`.
- The smoke command is present in `docs/codex/testing.md`.
- The smoke command is present in benchmark docs.

Rollback:

- Restore the prior command text in all three places.
- Re-run the drift check and smoke test.

## Task 4: Portable Doctor

Objective: verify that the repository is isolated, required tools are available or reported clearly, project config is safe, ignored local runtime state is protected, and no machine-specific absolute paths remain outside allowed mission text.

Command:

```bash
node scripts/doctor.mjs --ci
```

Pass:

- Required artifacts exist.
- `AGENTS.md` is under 300 lines.
- `.codex/config.toml` uses workspace-write, on-request approvals, user approval review, goals enabled, `[agents]` caps, and network off.
- `.agents/skills/` and `.codex/agents/` satisfy v3 discovery checks.
- Git top-level equals the repo root.
- Missing optional tools are warnings.

Rollback:

- Revert the file that introduced the failing condition.
- Re-run the doctor.

## Task 5: Clone-Copy Smoke

Objective: verify the repo can be copied without `.git` or ignored local state and still validate its committed artifacts.

Command:

```bash
node scripts/smoke.mjs
```

Pass:

- Legacy final benchmark passes.
- Eval cases parse and include at least 10 cases.
- Secret scan passes.
- Portable path check passes.
- Clean-copy smoke passes.

Rollback:

- Remove non-portable local assumptions.
- Re-run the smoke command.
