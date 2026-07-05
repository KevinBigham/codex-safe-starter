# Public Release Report

Date: 2026-07-04

## Summary

Codex Safe Starter is a sanitized public template derived from a private Codex operating-layer experiment. This public repo has a clean Git history, generic docs, no personal machine assumptions, and no active external integrations.

## Installed

None.

No third-party packages, global tools, active MCP servers, active plugins, active hooks, shell integrations, package manager state, or global Codex config were installed or mutated.

## Public Template Contents

- `.agents/skills/codex-safe-workflow/`
- `.codex/agents/*.toml`
- `.codex/config.toml`
- `.codex-home-template/`
- `AGENTS.md`
- `MISSION.md`
- `README.md`
- `LICENSE`
- `CONTRIBUTING.md`
- `SECURITY.md`
- `docs/public/`
- `docs/codex/`
- `scripts/`
- `.github/workflows/`
- `.github/ISSUE_TEMPLATE/`
- `.github/pull_request_template.md`
- `kit.md`

## Public Readiness Additions

- README first-screen positioning, safety promise, quickstart, and validation snapshot.
- Public launch copy in `docs/public/launch-kit.md`.
- GitHub issue templates for fit checks, safety reviews, and improvements.
- Pull request template with safety and validation prompts.
- Journey package metadata via `kit.md` and `scripts/journey-bundle.mjs`.

## Staged, Not Active

- MCP servers
- hooks
- rules
- plugins
- permission-profile migration
- Promptfoo execution

## Skipped / Deferred

- Global installs were skipped.
- Global Codex config edits were skipped.
- Active external integrations were deferred.
- Provider-backed eval execution was deferred.

## Validation

Required public-template validation:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
node scripts/journey-bundle.mjs --check
```

Results are recorded in `codex-upgrade/benchmarks/RESULTS.md`.

## Verified

The public template is verified by the no-key validation ladder above before publication.

## Risks

- This template cannot make global user config safe; it only avoids mutating it.
- Public users must review optional integrations before activation.
- Promptfoo requires provider credentials if promoted beyond the staged config.

## Rollback

Remove the operating layer by deleting `.agents/`, `.codex/`, `.codex-home-template/`, `scripts/`, `.github/workflows/`, and the Codex docs copied from this template.
