---
name: apex-codex-workflow
description: Use when working in Apex Codex OS to plan changes, preserve portability, run doctor/smoke/secret-scan, prepare safe commits, and update final reports without global mutations.
---

# Apex Codex Workflow

Use this skill for changes to the Apex Codex OS repo.

1. Read `AGENTS.md` and `docs/codex/repo_map.md`.
2. Plan non-trivial edits with objective, scope, files, verification, risks, and rollback.
3. Keep changes project-local unless Kevin explicitly approves a global change.
4. Do not install tools by default. Stage install proposals in `codex-upgrade/SECURITY_REVIEW.md`.
5. Run:
   - `node scripts/secret-scan.mjs`
   - `node scripts/doctor.mjs`
   - `node scripts/smoke.mjs`
6. Before commit, stage only intended files and run `node scripts/secret-scan.mjs --staged`.
7. Update `PORTABILITY_REPORT.md` and `CODEX_STACK_REPORT.md` when portability, validation, Git, or install decisions change.

For the detailed checklist, read `references/workflow-checklist.md`.
