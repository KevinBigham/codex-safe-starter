# Baseline Inventory

Captured: 2026-06-28

## Scope

- Repository: Codex Safe Starter v3
- Intended repo root: `<REPO_ROOT>`
- Mission file: `MISSION.md`
- This v3 repo is designed to be its own isolated Git repository, not a subfolder staged from a broad parent directory.

## Host And Shell

The original v1 capture ran on macOS with zsh and Codex CLI available. For portability, committed guidance uses placeholders such as `<REPO_ROOT>`, `$HOME`, and `$CODEX_HOME` instead of machine-specific paths.

Fresh clone requirements:

- Git
- Node.js 20+
- npm
- Codex CLI

Recommended:

- ripgrep (`rg`)
- uv
- GitHub CLI (`gh`)

Optional:

- Docker
- Promptfoo
- GitHub MCP

## Workspace Codex Surfaces

- `AGENTS.md`: repo-level durable instructions.
- `.codex/config.toml`: project-local Codex defaults only.
- `.codex/agents/`: project-scoped read-only agents.
- `.agents/skills/codex-safe-workflow/`: canonical repo-scoped skill source.
- `.codex/README.md`: rules for project-local config.
- `.codex-home-template/`: portable local Codex home template.
- `skills/README.md`: pointer only; no duplicate live skill.

## Global Codex Surfaces

No global Codex files are modified by this repo.

If a future run inspects global Codex state, it must not print auth files, token values, cookies, env files, local memories, session logs, or other secret-bearing content.

## Safety Posture

Project-local defaults:

- `sandbox_mode = "workspace-write"`
- `approval_policy = "on-request"`
- `approvals_reviewer = "user"`
- network access off under `[sandbox_workspace_write]`
- goals feature enabled

Global config changes remain proposal-only unless the maintainer explicitly approves a dry-run diff.

## Git State Requirement

The repo must pass:

```bash
git rev-parse --show-toplevel
```

The returned path must equal the current repo root. If it points at a parent folder, move/copy the repo into an isolated directory and initialize Git there before staging.

## Project Commands

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
node scripts/secret-scan.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

## Baseline Risks

- Existing global MCP servers can be useful but may have broad capabilities depending on token scope and tool policy.
- Promptfoo evals are staged and optional until provider secret handling is approved.
- GitHub remote privacy cannot be proven from local Git alone; verify in GitHub before pushing sensitive work.
- `.codex-home/` is ignored and machine-local; never commit it.
