# Codex Stack Report

Date: 2026-06-28

## Executive Summary

Apex Codex OS v2 turns the v1 mission bundle into a portable, Git-backed Codex operating system. It preserves v1 safety wins while adding clone-anywhere docs, isolated repo structure, bootstrap/doctor/smoke scripts, CI, staged Promptfoo promotion, optional portable `CODEX_HOME`, a local workflow skill source, and clean-copy portability validation.

## Installed

None.

No third-party packages, global tools, MCP servers, plugins, hooks, global skills, global agents, shell integrations, or global Codex config changes were installed.

## Changed Files

Major v2 additions and updates:

- `README.md`
- `MISSION.md`
- `AGENTS.md`
- `.gitignore`
- `package.json`
- `.codex/config.toml`
- `.codex/README.md`
- `.codex-home-template/`
- `.github/workflows/smoke.yml`
- `.github/workflows/promptfoo.yml`
- `scripts/`
- `docs/codex/repo_map.md`
- `docs/codex/portability.md`
- `docs/codex/security.md`
- `docs/codex/github.md`
- `docs/portable/`
- `skills/apex-codex-workflow/`
- `codex-upgrade/findings/02-v2-portability.md`
- `codex-upgrade/evals/promptfooconfig.yaml`
- `promptfooconfig.yaml`
- `PORTABILITY_REPORT.md`

Inherited v1 artifacts were updated to be portable and to remove machine-specific absolute paths.

## Skipped And Deferred

- Promptfoo install: deferred. Config and CI are staged, but model-scored evals run only when provider secrets are configured.
- Global CLI tools such as `gh`, `ast-grep`, `fd`, `fzf`, `bat`, `git-delta`, and `yq`: deferred because global installs require approval.
- Extra MCP servers: skipped. Existing user-level MCP can be useful, but this repo does not add active MCP.
- Hooks: deferred until a short, inspectable hook proves necessary.
- Plugin packaging: deferred. A local skill source is enough for v2.
- Heavy workflow layers such as codex-1up, oh-my-codex, and OpenHands: skipped to keep the stack lean.

## Security Review Result

- Secret scan is implemented in `scripts/secret-scan.mjs`.
- `.gitignore` protects local runtime state, env files, auth files, keys, caches, archives, logs, Promptfoo output, and `node_modules`.
- Project config contains no provider auth, tokens, telemetry exporters, notification commands, or global profiles.
- Bootstrap scripts check tools and create local ignored runtime folders; they do not install global packages by default.
- GitHub and Promptfoo paths are optional and documented.

## Verified

Final validation commands are recorded here and in `codex-upgrade/benchmarks/RESULTS.md`.

Clean local clone validation passed with:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

## Validation Commands

Required local validation:

```bash
node scripts/secret-scan.mjs
node scripts/doctor.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

CI validation:

- `.github/workflows/smoke.yml` runs doctor in CI mode and smoke validation.
- `.github/workflows/promptfoo.yml` skips gracefully when `OPENAI_API_KEY` is absent.

## Portability Result

The repo is designed to run from a fresh clone:

```bash
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
./scripts/bootstrap.sh --check
node scripts/doctor.mjs
node scripts/smoke.mjs
./scripts/codex-portable.sh
```

PowerShell equivalents are included.

`scripts/smoke.mjs` performs a clean-copy portability check by copying the repo to a temp directory without `.git`, `.codex-home`, `.cache`, `.tmp`, or `node_modules`, then running smoke checks from the copy.

## Git Commit And Push Result

To be finalized after validation, commit, and push:

- Branch: `codex/apex-os-v2-portable`
- Core portable commit: `a9cc3f1`
- Metadata commit: `111e03e`
- Final commit: recorded in final response after clean-clone validation evidence is committed
- Remote: not configured locally
- PR: not created
- Push status: local commit only; see `PUSH_INSTRUCTIONS.md`

## Risks Remaining

- GitHub remote privacy must be verified through GitHub before pushing sensitive work.
- Push was not completed automatically because no remote, GitHub CLI, or shell GitHub token was available.
- CI cannot require an authenticated Codex CLI on hosted runners, so `doctor --ci` allows missing Codex when `APEX_CODEX_ALLOW_MISSING_CODEX=1`.
- Promptfoo evals are staged until provider secrets are configured.
- Existing user-global MCP/tooling can still be powerful; this repo does not mutate or constrain it.

## Rollback

To remove project-local v2 behavior:

1. Delete `.codex/config.toml`.
2. Delete `.codex-home-template/` and ignored `.codex-home/`.
3. Delete `scripts/`, `.github/`, and `skills/` if the automation layer is not wanted.
4. Revert docs and reports to the prior committed revision.

No global rollback is required because no global files or tools were changed.

## Next Recommended Step

After push, clone the private remote into a separate directory and run the portable command sequence from `README.md`.
