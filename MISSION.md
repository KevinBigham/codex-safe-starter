# MISSION.md - Codex Safe Starter

Codex Safe Starter is a public template for a safe, repo-local Codex operating layer.

The goal is simple: let someone clone a repo, trust it in Codex, and get reusable guidance, repo-scoped skills, read-only project agents, conservative config, and no-key validation without mutating global Codex state.

## Public Template Promise

- No global Codex config edits.
- No shell profile edits.
- No global package installs.
- No secrets or API keys required.
- No active MCP servers by default.
- No active hooks, rules, or plugins by default.
- No broad network access by default.
- No `danger-full-access`, yolo, madmax, or bypass defaults.

## What This Template Provides

- `AGENTS.md`: concise repo rules for Codex.
- `.agents/skills/codex-safe-workflow/`: canonical repo-scoped skill.
- `.codex/agents/*.toml`: read-only project agents for exploration and review.
- `.codex/config.toml`: conservative project-local defaults.
- `.codex-home-template/`: optional portable `CODEX_HOME` starter.
- `scripts/`: bootstrap, doctor, smoke, secret scan, clean, and portable launchers.
- `docs/codex/`: operating guidance, staged integrations, testing, security, and eval docs.
- `.github/workflows/`: no-key smoke CI and API-key-gated optional Promptfoo workflow.

## Required Validation

Before claiming a change is done, run:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

## Keep Staged By Default

Document these before activating them:

- MCP servers
- hooks
- rules
- plugins
- permission-profile migrations
- Promptfoo execution

## Done Means

- Canonical skills live under `.agents/skills/`.
- Project agents live under `.codex/agents/` and remain read-only.
- Config stays conservative and repo-local.
- No-key validation passes.
- Secret scan passes.
- Optional integrations remain staged unless a maintainer explicitly approves activation.
