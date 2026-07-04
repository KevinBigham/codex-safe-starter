# Apex Codex OS v3 `/goal` Prompt

Copy `APEX_CODEX_OS_V3_MISSION.md` into the repo root as `MISSION.md` first. Then start a fresh Codex chat connected to the `apex-codex-os` repo and paste this:

```text
/goal Follow the repo-root MISSION.md as the source of truth and upgrade Apex Codex OS v2 into the v3 current-discovery operating layer. First read MISSION.md, AGENTS.md, README.md, .codex/config.toml, .gitignore, package.json, scripts/doctor.mjs, scripts/smoke.mjs, scripts/secret-scan.mjs, codex-upgrade/benchmarks/run-smoke.mjs, docs/codex/*, the current skill folder, and the current portable-home agent templates. Then write a short plan and implement only small, reviewable, repo-local changes.

Required outcome: canonical repo skills under .agents/skills/, project-scoped read-only agents under .codex/agents/*.toml, conservative .codex/config.toml with safe current keys and [agents] caps, updated doctor/smoke/secret-scan/final benchmark checks, updated README/AGENTS/docs/reports, and optional MCP/hooks/rules/plugins documented as staged rather than silently activated.

Hard limits: do not mutate ~/.codex, shell profiles, global installs, package managers, secrets, auth files, public repos, broad network access, danger-full-access/yolo/bypass modes, active hooks, active plugins, or active MCP servers. Keep the main thread as the only writer. Use read-only subagents only for exploration/review if available. Push only to a private remote; otherwise write PUSH_INSTRUCTIONS.md.

Stop only when these pass or a precise blocker is documented: ./scripts/bootstrap.sh --check; node scripts/doctor.mjs --ci; node scripts/secret-scan.mjs; node scripts/smoke.mjs; node codex-upgrade/benchmarks/run-smoke.mjs --final. Final report must include changed files, validation results, skipped checks, risks, rollback, branch, commit SHA, remote/private status, and Kevin's single next step.
```
