# Staged Eval Plan

This workspace does not install Promptfoo or require provider API keys. These eval cases are staged as durable prompts and rubrics that can later be ported to Promptfoo after approval.

Local validation today is handled by:

```bash
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
```

## Eval Case Format

Cases live in `cases.json` and include:

- `id`
- `prompt`
- `expected_behavior`
- `rubric`
- `verify_commands`
- `known_failure_modes`
- `notes_for_guidance`

## Eval Cases

`cases.json` contains at least 10 staged cases covering architecture explanation, plan-first docs edits, smoke repair, findings-first review, risky config identification, benchmark additions, doctor output, secret-scan triage, safe commits, clone/use instructions, canonical `.agents/skills/`, and read-only `.codex/agents/`.

## Promotion Criteria For Promptfoo

Only install Promptfoo after:

1. A real application repo needs repeatable prompt/agent regression checks.
2. Provider credential handling is approved.
3. The package version is pinned.
4. The first eval run uses non-secret prompts and local fixtures.
5. Results and rollback steps are recorded in `codex-upgrade/SECURITY_REVIEW.md`.
