# Benchmark Results

## 2026-07-04 - Public Template Preparation

Commands:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

Result: pass.

Notes:

- Public docs were sanitized.
- The repo skill path is `.agents/skills/codex-safe-workflow/`.
- Project agents remain read-only under `.codex/agents/`.
- Optional integrations remain staged, not active.
- Smoke passed, including clean-copy portability validation.
