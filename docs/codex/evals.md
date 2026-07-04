# Evals

## No-Key Baseline

The required v3 validation does not need API keys:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

This checks required artifacts, canonical skills, project agents, safe config, secret markers, staged eval case shape, docs references, and clean-copy portability.

## Staged Eval Cases

`codex-upgrade/evals/cases.json` holds prompt/rubric cases for repo architecture, planning, smoke repair, findings-first review, risky config changes, benchmark additions, portability doctor output, secret-scan triage, safe commits, and clone/use instructions.

These are durable design cases first. They do not require Promptfoo or provider secrets.

## Optional Promptfoo Layer

Promptfoo remains optional and API-key gated:

- Config: `codex-upgrade/evals/promptfooconfig.yaml`
- Wrapper: `promptfooconfig.yaml`
- CI: `.github/workflows/promptfoo.yml`

Enable only in a public template repo after provider secret handling is approved. Run manually first, record results in `codex-upgrade/benchmarks/RESULTS.md`, and keep rollback instructions in `codex-upgrade/SECURITY_REVIEW.md`.
