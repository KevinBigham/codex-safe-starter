# V3 Research Synthesis

Date: 2026-07-04

## Sources Used

- Repo `MISSION.md`, `AGENTS.md`, scripts, docs, reports, skill source, and portable-home templates.
- Fresh OpenAI Codex manual fetch covering config basics, skills, MCP, hooks, rules, plugins, environment variables, and custom agents.

## Adopted

- Canonical repo skills under `.agents/skills/`.
- Project-scoped read-only agents under `.codex/agents/*.toml`.
- Conservative project config with `sandbox_mode = "workspace-write"`, `approval_policy = "on-request"`, cached search, network off, and `[agents]` caps.
- No-key validation gates in doctor, smoke, secret-scan, and final benchmark.
- Optional integrations documented as staged rather than silently activated.

## Deferred

- Permission-profile migration. Current sandbox keys are safe and should not be mixed with `default_permissions` in the same pass.
- Active repo-local MCP, hooks, rules, and plugins.
- Promptfoo execution. Config remains staged and API-key gated.
- Additional split skills. One focused `codex-safe-workflow` skill is enough for v3.

## Rejected For This Pass

- Global Codex config mutation.
- Broad network access or full-access/bypass modes.
- Global package installs or one-line remote installers.
- Duplicate live skills under `skills/`.

## Validation Implication

The v3 validators must fail if canonical skills or read-only project agents disappear, if config drifts into forbidden keys, or if optional integration surfaces become active without a documented approval path.
