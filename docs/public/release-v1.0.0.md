# Codex Safe Starter v1.0.0

Initial public release of Codex Safe Starter.

## Highlights

- Repo-local `AGENTS.md` working agreement.
- Canonical skill under `.agents/skills/codex-safe-workflow/`.
- Read-only project agents under `.codex/agents/`.
- Conservative project-local `.codex/config.toml`.
- Optional portable `CODEX_HOME` template.
- Bootstrap, doctor, secret scan, smoke, and final benchmark validation.
- Staged docs for MCP, hooks, rules, plugins, permission-profile changes, and provider-backed evals.
- Journey kit metadata and bundle generator.

## Safety Promise

No global installs, no global Codex config edits, no shell-profile edits, no secrets required, no active MCP/hooks/plugins by default, and no broad permission defaults.

## Validation

The release should pass:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
node scripts/journey-bundle.mjs --check
```
