---
name: apex-codex-workflow
description: Use inside Apex Codex OS for repo-local setup, portability, safety, validation, eval, and private Git workflow changes. Do not use for unrelated app coding tasks.
---

# Apex Codex Workflow

Use this skill for changes to the Apex Codex OS repo. It is the canonical repo-scoped skill and should stay under `.agents/skills/apex-codex-workflow/`.

1. Read `AGENTS.md` and `docs/codex/repo_map.md`.
2. Plan non-trivial edits with objective, scope, files, verification, risks, and rollback.
3. Keep changes project-local unless Kevin explicitly approves a global change.
4. Do not install tools by default. Stage install proposals in `codex-upgrade/SECURITY_REVIEW.md`.
5. Run:
   - `node scripts/secret-scan.mjs`
   - `node scripts/selftest.mjs`
   - `node scripts/doctor.mjs --ci`
   - `node scripts/smoke.mjs`
   - `node codex-upgrade/benchmarks/run-smoke.mjs --final`
6. Before commit, stage only intended files and run `node scripts/secret-scan.mjs --staged`.
7. Update `PORTABILITY_REPORT.md` and `CODEX_STACK_REPORT.md` when portability, validation, Git, agent, skill, or install decisions change.
8. Keep MCP, hooks, rules, plugins, and permission-profile migrations staged in docs unless Kevin explicitly approves activating them.

For the detailed checklist, read `references/workflow-checklist.md`.
