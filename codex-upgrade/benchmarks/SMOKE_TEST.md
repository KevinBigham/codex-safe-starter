# Smoke Test

Date: 2026-06-27

## Task Description

Run the upgraded Codex workflow on a small real task in this workspace: clarify rollback guidance for benchmark tasks without changing global config, installing tools, or touching secrets.

## Plan

Objective: make benchmark rollback guidance explicit.

Scope:

- Edit `codex-upgrade/benchmarks/TASKS.md`.
- Run the local smoke test.
- Use a configured reviewer subagent for read-only review.
- Record results.

Verification:

- `node codex-upgrade/benchmarks/run-smoke.mjs`
- Reviewer pass with findings-first output.

Risks:

- Documentation drift between `AGENTS.md`, `docs/codex/testing.md`, and the benchmark command.
- Mistaking ordinary smoke success for final mission completion.

Rollback:

- Revert the rollback paragraphs added to `codex-upgrade/benchmarks/TASKS.md`.
- Revert any follow-up docs changes made from reviewer findings.
- Re-run the smoke command.

## Files Touched

- `codex-upgrade/benchmarks/TASKS.md`: added rollback notes for each benchmark task.
- `AGENTS.md`: clarified final mission smoke command and file-list command wording after reviewer feedback.
- `docs/codex/testing.md`: clarified ordinary smoke versus final mission smoke after reviewer feedback.
- `codex-upgrade/benchmarks/RESULTS.md`: recorded smoke outcomes.
- `codex-upgrade/benchmarks/SMOKE_TEST.md`: recorded this Phase 9 loop.

## Commands Run

```bash
sed -n '1,220p' AGENTS.md
```

Result: read the active repo guidance before editing.

```bash
node codex-upgrade/benchmarks/run-smoke.mjs
```

Result: passed after adding rollback notes.

Reviewer subagent:

- Role: `code-reviewer`
- Scope: read-only review of mission artifacts.
- Result: found missing final artifacts expected before Phase 10, ordinary-versus-final smoke ambiguity, missing consolidated final rollback, and one misleading command label.

## Failures And Fixes

- Finding: ordinary smoke could be mistaken for final mission completion.
  - Fix: added `node codex-upgrade/benchmarks/run-smoke.mjs --final` to `AGENTS.md` and `docs/codex/testing.md`.
- Finding: `List tracked mission files` was misleading because `find` lists filesystem files, not Git-tracked files.
  - Fix: renamed it to `List workspace files`.
- Finding: final artifacts were missing.
  - Fix: this file is the Phase 9 artifact; `CODEX_STACK_REPORT.md` is created in Phase 10.

## Final Result

The setup successfully exercised:

- Reading repo guidance before editing.
- Writing a compact plan before a docs change.
- Applying a smallest safe patch.
- Running a local smoke check.
- Using a read-only reviewer subagent.
- Acting on reviewer findings.
- Recording verification and rollback notes.

## What Improved

- The repo now has a concrete no-dependency validation loop.
- The smoke test distinguishes normal artifact checks from final mission completion.
- Reviewer output caught a real wording issue and a completion-state ambiguity before final report.

## Still Needs Work

- Final mission completion requires `CODEX_STACK_REPORT.md`.
- Promptfoo remains staged, not automated.
- No global config hardening was applied because approval is required.
