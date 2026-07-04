# Contributing

Thanks for helping improve Codex Safe Starter.

## Ground Rules

- Keep the template no-key and no-install by default.
- Do not add active MCP, hooks, rules, plugins, or broad network access without a documented staged proposal.
- Do not commit secrets, auth files, local sessions, logs, or machine-specific paths.
- Keep public docs generic and reusable.

## Local Checks

Run before opening a PR:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

## Preferred Changes

- Small docs improvements.
- Better no-key validation.
- Safer staged integration examples.
- Clearer instructions for Codex skills and project agents.

## Avoid

- Global installers.
- Secret-bearing examples.
- Full-access/yolo defaults.
- Large agent frameworks bundled by default.
