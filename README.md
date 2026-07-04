# Codex Safe Starter

A public, safety-first starter template for Codex Desktop, CLI, and app workflows.

It gives a repo a small operating layer: durable `AGENTS.md` guidance, one focused repo skill, read-only project agents, conservative Codex config, no-key validation, staged evals, and portable `CODEX_HOME` support. It does this without mutating global Codex state.

## Public Safety Promise

- No global installs.
- No global Codex config edits.
- No shell-profile edits.
- No secrets required.
- No active MCP, hooks, rules, or plugins by default.
- No broad network access by default.
- No full-access or bypass defaults.

## Quickstart

```bash
git clone <REPO_URL> codex-safe-starter
cd codex-safe-starter
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
./scripts/codex-portable.sh
```

Windows PowerShell:

```powershell
git clone <REPO_URL> codex-safe-starter
cd codex-safe-starter
pwsh ./scripts/bootstrap.ps1 -Check
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
pwsh ./scripts/codex-portable.ps1
```

## What You Get

- `AGENTS.md`: repo-level Codex working agreement.
- `.agents/skills/codex-safe-workflow/`: canonical repo-scoped skill.
- `.codex/agents/*.toml`: read-only project agents for exploration, review, security, portability, eval, and docs checks.
- `.codex/config.toml`: safe project-local defaults with conservative `[agents]` caps.
- `.codex-home-template/`: optional portable `CODEX_HOME` starter.
- `scripts/`: bootstrap, doctor, smoke, secret scan, clean, and portable launchers.
- `docs/codex/`: operating guidance and validation details.
- `docs/public/`: public-facing overview, comparison, and quickstart.

## Who This Is For

- Solo developers using Codex across multiple machines.
- Teams that want repo-local AI operating rules without global setup.
- People who want skills and project agents, but do not want a large agent framework.
- Maintainers who want deterministic, no-key checks before adding MCP, hooks, plugins, or eval providers.

## Who This Is Not For

- People who want a global installer.
- People who want agent swarms enabled out of the box.
- People who want active MCP/plugins/hooks by default.
- People who want model-scored evals without setting up provider credentials.

## Daily Checks

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

## Optional Integrations

MCP, hooks, rules, plugins, permission profiles, and Promptfoo are documented as staged surfaces in `docs/codex/optional-integrations.md`. Activate them only after review, approval, and rollback planning.

## Journey Kit

This template includes `kit.md` and a dependency-free Journey bundle helper:

```bash
node scripts/journey-bundle.mjs --check
node scripts/journey-bundle.mjs --request --out .tmp/journey-import.json
```

The helper only prepares the publish payload. Publishing to Journey requires an existing Journey account API key with `kits:write` scope and a verified email; do not create a new Journey identity just to publish this kit.
