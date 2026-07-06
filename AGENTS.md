# AGENTS.md

## Project Purpose

This repository is Codex Safe Starter: a portable, Git-backed operating layer for safer Codex work. V3 packages canonical repo skills, project-scoped read-only agents, project-local config, setup checks, smoke validation, staged evals, portable `CODEX_HOME` templates, and reporting without mutating global Codex state.

## Repo Map

- `MISSION.md`: source mission; read before changing the stack.
- `README.md`: clone-anywhere quickstart.
- `scripts/`: bootstrap, doctor, smoke, secret scan, clean, and portable Codex launchers.
- `.agents/skills/`: canonical repo-scoped Codex skills. Do not leave duplicate live `SKILL.md` files under `skills/`.
- `.codex/agents/*.toml`: project-scoped read-only explorer/reviewer agents.
- `.codex-home-template/`: optional portable `CODEX_HOME` starter copied into ignored `.codex-home/`.
- `.github/workflows/`: smoke CI and optional Promptfoo eval CI.
- `codex-upgrade/`: baseline, findings, security review, evals, benchmarks, and proposed config/global artifacts.
- `docs/codex/`: durable planning, playbook, review, and testing guidance.
- `.codex/config.toml`: project-local Codex defaults only. Do not add auth, provider, telemetry, notification, global profile, active MCP, active hook, active plugin, or secret settings here.

Do not casually touch files outside this repository. All Git operations must run from the isolated repo root.

## Commands

- Install: no project install step.
- Dev server: none.
- Build: none.
- Bootstrap check: `./scripts/bootstrap.sh --check`
- Doctor: `node scripts/doctor.mjs`
- CI doctor: `node scripts/doctor.mjs --ci`
- Selftest: `node scripts/selftest.mjs`
- Smoke test: `node scripts/smoke.mjs`
- Secret scan: `node scripts/secret-scan.mjs`
- Legacy final smoke: `node codex-upgrade/benchmarks/run-smoke.mjs --final`
- Inspect instructions: `sed -n '1,220p' AGENTS.md`
- Search workspace: `rg -n "<term>" .`
- List workspace files: `find . -maxdepth 4 -type f | sort`

If a command is missing because a future task removed or renamed the benchmark harness, update `docs/codex/testing.md` in the same change.

## Planning Rules

Use a plan before edits when the task is multi-file, ambiguous, high-risk, config-related, dependency-related, user-facing, or likely to require verification. Store durable plans or templates in `docs/codex/PLANS.md`; keep one-off plans in the conversation unless the user asks for a file.

A plan must name the objective, scope, files, verification, risks, rollback, and stop-and-ask points.

## Implementation Rules

- Read relevant files before editing.
- Make the smallest correct change.
- Preserve existing patterns and public behavior unless the user asks for a change.
- Do not do drive-by refactors.
- Use `apply_patch` for manual file edits.
- Do not add production dependencies or global tools without approval.
- Keep generated setup artifacts reversible and documented.

## Testing Rules

Before calling work done, run the narrowest relevant check. For this workspace, the default check is:

```bash
node scripts/smoke.mjs
```

If editing only prose, still run the smoke test when feasible because it validates required artifact presence and policy text. Record skipped checks and why.

## Review Rules

Review changes as if preparing a PR:

- Confirm the diff matches the request.
- Check security, secrets, config, dependency, and rollback risks.
- Check that docs and commands still match reality.
- Prefer findings with file references over broad opinions.

Use `docs/codex/code_review.md` for the full checklist.

## Security Rules

- Never read, print, copy, upload, or modify secrets, including `.env`, API keys, SSH keys, GitHub tokens, npm tokens, browser cookies, or `~/.codex/auth.json`.
- Do not run unknown installers or `curl | sh` style commands.
- Do not edit global Codex config, global guidance, shell profiles, global skills, global agents, plugin folders, or MCP servers without a proposed diff and explicit user approval.
- Do not enable broad network access, `danger-full-access`, yolo/madmax modes, or bypass flags without explicit approval in a disposable environment.
- Do not run destructive Git or filesystem commands unless explicitly requested.
- Do not commit `.codex-home/`, `.cache/`, `.tmp/`, `node_modules/`, env files, auth files, tokens, keys, or generated logs.

## Tool Policy

- Prefer `rg` and `rg --files` for search.
- Use existing OpenAI Docs MCP for OpenAI/Codex facts and Context7 for fast-moving library docs.
- Use GitHub MCP only when GitHub context is necessary; avoid write actions unless the user explicitly asks.
- Use subagents only when explicitly delegated or when the user asks for parallel specialist work.
- Prefer the read-only project agents in `.codex/agents/` for exploration/review when subagents are explicitly useful.
- Add active hooks, MCP servers, plugins, rules, permission profiles, skills outside `.agents/skills/`, or global tools only after security review and approval.

## Git Rules

- Confirm the repo root before staging: `git rev-parse --show-toplevel`.
- Run `node scripts/secret-scan.mjs`, `node scripts/selftest.mjs`, `node scripts/doctor.mjs --ci`, `node scripts/smoke.mjs`, and `node codex-upgrade/benchmarks/run-smoke.mjs --final` before committing.
- Stage only intended Codex Safe Starter files, including `.agents/skills/` and `.codex/agents/` when they changed.
- Public template releases must be sanitized and pushed from a clean repo with no private history. Personal adaptations should default to private.

## Done When

- Required artifacts exist and match the mission.
- Canonical skills live under `.agents/skills/`; project agents live under `.codex/agents/` and remain read-only.
- Commands in this file and `docs/codex/testing.md` are current.
- Verification ran or the exact reason it could not run is recorded.
- Final completion uses `node scripts/selftest.mjs`, `node scripts/smoke.mjs`, and `node codex-upgrade/benchmarks/run-smoke.mjs --final`.
- Security and rollback notes are present for config, dependency, install, hook, MCP, rule, plugin, agent, skill, or automation changes.
- Final response names changed files, verification, skipped items, risks, and next best move.

## Stop And Ask

Stop and ask before changing global settings, dependencies, credentials, auth, deploy config, public behavior, data compatibility, package manager state, external service writes, or safety boundaries.
