# Codex Stack Report

Date: 2026-07-04

## Executive Summary

Apex Codex OS v3 evolves the portable v2 baseline into a current-discovery operating layer. The repo now exposes one canonical workflow skill under `.agents/skills/`, project-scoped read-only agents under `.codex/agents/`, conservative project config with `[agents]` caps, and no-key validation that proves those paths are present.

## Installed

None.

No third-party packages, global tools, active MCP servers, active plugins, active hooks, global skills, global agents, shell integrations, package manager state, or global Codex config were installed or mutated.

## Changed Files

Major v3 additions and updates:

- `MISSION.md`
- `APEX_CODEX_OS_V3_GOAL_PROMPT.md`
- `README.md`
- `AGENTS.md`
- `.agents/skills/apex-codex-workflow/`
- `.codex/config.toml`
- `.codex/README.md`
- `.codex/agents/*.toml`
- `.codex-home-template/`
- `.gitignore`
- `package.json`
- `scripts/doctor.mjs`
- `scripts/smoke.mjs`
- `scripts/secret-scan.mjs`
- `scripts/bootstrap.sh`
- `scripts/bootstrap.ps1`
- `docs/codex/`
- `docs/portable/`
- `codex-upgrade/benchmarks/run-smoke.mjs`
- `codex-upgrade/evals/`
- `codex-upgrade/research-synthesis.md`
- `PORTABILITY_REPORT.md`
- `PUSH_INSTRUCTIONS.md`

The old `skills/apex-codex-workflow/` live skill was replaced with pointer-only `skills/README.md` so duplicate skill names do not remain.

## Skipped And Deferred

- Promptfoo execution: skipped. Config and CI remain staged and API-key gated.
- Active repo-local MCP: staged in docs only.
- Active hooks and rules: deferred until a narrow rule or hook has a reviewed use case and local syntax validation.
- Plugin packaging: deferred. One repo skill is enough for v3.
- Permission-profile migration: deferred to avoid mixing `default_permissions` with legacy sandbox keys.
- Global installs and global Codex mutations: skipped by policy.
- Push: skipped unless a private remote can be verified; see `PUSH_INSTRUCTIONS.md`.

## Security Review Result

- Secret scanning remains local and value-redacting, including common GitHub fine-grained PAT, AWS access-key-id, Slack token, and extensionless text-file markers.
- Project config contains no provider auth, bearer tokens, telemetry exporters, notification commands, profiles, active MCP, active hooks, active plugins, or permission profiles.
- Project agents are read-only and cap fan-out through `[agents]`.
- Optional integrations are documented in `docs/codex/optional-integrations.md` rather than activated.

## Verified

Validated from the isolated repo:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/selftest.mjs
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

Result: pass.

Notes:

- `node scripts/doctor.mjs --ci` passed with warnings for ignored stale `.codex-home/` runtime files and unproven remote privacy.
- `node scripts/selftest.mjs` passed, validating shared script helper fixtures from temp directories.
- `node scripts/smoke.mjs` passed, including clean-copy portability validation.
- Clean-copy validation uses Node filesystem APIs instead of requiring `rsync`, excludes ignored runtime directories at any depth, and removes the temp copy after the check.

## Validation Commands

Required no-key validation:

```bash
npm run doctor:ci
npm run selftest
npm run smoke
npm run final-smoke
node scripts/secret-scan.mjs
```

CI validation:

- `.github/workflows/smoke.yml` runs doctor in CI mode and smoke validation.
- `.github/workflows/promptfoo.yml` skips gracefully when `OPENAI_API_KEY` is absent.

## Portability Result

V3 is designed to run from a fresh clone:

```bash
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
./scripts/codex-portable.sh
```

`scripts/smoke.mjs` performs a clean-copy portability check without `.git`, `.codex-home`, `.cache`, `.tmp`, `.promptfoo`, or `node_modules`.

## Git Commit And Push Result

- Branch: `codex/apex-os-v3-discovery`.
- Initial v3 commit SHA: `8e767316029b04e56dca919033d9d31f369a2bba`.
- Latest commit SHA: recorded in final response after this report update.
- Remote: `https://github.com/KevinBigham/apex-codex-os.git`.
- Remote visibility: private, verified with GitHub CLI.
- PR: not created.
- Push status: pushed to `origin/codex/apex-os-v3-discovery`.

## Risks

- Reports cannot contain their own final commit SHA without changing that SHA; final response records the exact commit.
- Remote privacy was verified after private repo creation with GitHub CLI.
- Promptfoo and plugin paths remain staged and need separate approval before activation.
- User-global MCP/tools can still exist outside this repo; v3 does not mutate or constrain them.

## Rollback

To remove v3 behavior after commit:

```bash
git revert <V3_COMMIT_SHA>
```

Before commit, restore the v2 paths by deleting `.agents/skills/` and `.codex/agents/`, restoring `skills/apex-codex-workflow/` from Git, and reverting the changed docs/scripts/config.

No global rollback is required because no global files or tools were changed.

## Next Recommended Step

Clone the private remote into a separate directory and run the portable command sequence from `README.md`.
