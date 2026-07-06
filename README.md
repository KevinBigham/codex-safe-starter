# Codex Safe Starter

![Smoke](https://github.com/KevinBigham/codex-safe-starter/actions/workflows/smoke.yml/badge.svg) ![License: MIT](https://img.shields.io/badge/license-MIT-green) ![Dependencies: 0](https://img.shields.io/badge/dependencies-0-brightgreen)

A safe starter template for Codex repos: repo-local guidance, one focused skill, read-only project agents, conservative config, portable home templates, and no-key validation.

Use it when you want Codex to understand how to work in a repo without giving it surprise global power.

Status: public template | License: MIT | Runtime checks: no secrets required

## Why This Exists

Codex gets better when a repository gives it durable operating rules, reusable skills, specialist review agents, and deterministic checks.

The risky version of that idea edits global config, shell profiles, hooks, MCP servers, plugins, auth files, or permission defaults before you understand the blast radius.

Codex Safe Starter keeps the useful parts repo-local and reviewable.

## Before / After

| | Fresh repo | With Codex Safe Starter |
| --- | --- | --- |
| Operating rules | None; Codex improvises | `AGENTS.md` working agreement |
| Project config | Whatever your global config says | Network off, on-request approvals, agent caps |
| Review help | Ad hoc | Six read-only explorer/reviewer agents |
| Secrets | Hope | Pattern + path scanner, staged-commit mode |
| Validation | None | `doctor` / `smoke` / `selftest`, no API keys |
| Blast radius | Global machine state | This folder, revert with `git revert` |

## Public Safety Promise

This template does not:

- edit global Codex config
- edit shell profiles
- install global packages
- require secrets or API keys
- enable active MCP servers by default
- enable active hooks, rules, or plugins by default
- enable broad network access by default
- set `danger-full-access`, yolo, madmax, or bypass defaults

Optional integrations are documented as staged surfaces, not silently activated.

## What Is Enforced vs. What Is Guidance

- **Enforced by Codex** (once you trust the repo): `.codex/config.toml` — workspace-write sandbox, network off, on-request approvals, subagent caps.
- **Strong guidance, not a sandbox**: `AGENTS.md`, the skill, and agent instructions steer the model; they are not OS-level enforcement.
- **Deterministic**: the scripts. `doctor`, `smoke`, `secret-scan`, and `selftest` check files and exit codes — no model, no keys, no judgment calls.

If a tool tells you prompt files alone make an agent "safe," be skeptical. This template is honest about which layer does what.

## Verify It Yourself

Every promise maps to something you can check in under a minute:

- No dependencies → `package.json` (`"dependencies": {}`), no install step anywhere.
- Network off, no bypass modes → `.codex/config.toml` plus forbidden-marker checks in `scripts/doctor.mjs`.
- Read-only agents → `sandbox_mode = "read-only"` enforced by doctor, covered by `scripts/selftest.mjs`.
- No secrets → `node scripts/secret-scan.mjs` over the whole tree.
- The validators themselves are tested → `node scripts/selftest.mjs` (temp-dir fixtures, ~0.4s).

Total: roughly 1,400 lines of plain Node you can read in one sitting.

## Quickstart

Use "Use this template" on GitHub, or clone directly:

```bash
git clone https://github.com/KevinBigham/codex-safe-starter.git my-repo
cd my-repo
node scripts/smoke.mjs      # runs secret scan, config checks, clean-copy validation
./scripts/codex-portable.sh # launch Codex with a repo-local, ignored CODEX_HOME
```

Windows PowerShell:

```powershell
git clone https://github.com/KevinBigham/codex-safe-starter.git my-repo
cd my-repo
node scripts/smoke.mjs       # runs secret scan, config checks, clean-copy validation
pwsh ./scripts/codex-portable.ps1
```

Full validation (what CI runs, plus local tool checks):

```bash
./scripts/bootstrap.sh --check
node scripts/selftest.mjs
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
```

PowerShell:

```powershell
pwsh ./scripts/bootstrap.ps1 -Check
node scripts/selftest.mjs
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
```

## First Codex Session

1. Run `./scripts/codex-portable.sh` (or plain `codex`) inside the repo.
2. Codex will ask whether to trust this folder. Say yes — project-level `.codex/config.toml`, skills, and agents are ignored until the repo is trusted. That is a Codex safety feature, and it means nothing in this template can affect Codex before you have read it and opted in.
3. Try a first prompt: "Read AGENTS.md and summarize how to work in this repo."
4. From there, Codex has the working agreement, one workflow skill, and six read-only reviewer agents available.

## What Good Looks Like

A healthy checkout should end with output like this:

```text
Final smoke test passed.
journey bundle passed: 89 source files, codex-safe-starter@1.1.0
secret scan passed.
path check passed.
clean-copy portability passed.
smoke passed.
```

That means the operating layer is present, the project agents are read-only, the config is conservative, no obvious secret markers were found, and the repo survives a clean-copy validation pass.

## What You Get

| Surface | Purpose |
| --- | --- |
| `AGENTS.md` | Repo-level Codex working agreement. |
| `.agents/skills/codex-safe-workflow/` | Canonical repo-scoped workflow skill. |
| `.codex/agents/*.toml` | Read-only project agents for exploration, review, security, portability, eval, and docs checks. |
| `.codex/config.toml` | Safe project-local defaults with conservative `[agents]` caps. |
| `.codex-home-template/` | Optional portable `CODEX_HOME` starter copied into ignored `.codex-home/`. |
| `scripts/` | Bootstrap, doctor, smoke, secret scan, clean, Journey bundle, and portable launchers. |
| `docs/codex/` | Operating guidance, testing, security, portability, eval, and GitHub notes. |
| `docs/public/` | Public positioning, quickstart, comparison, launch copy, and Journey README. |

## Who This Is For

- Solo developers using Codex across multiple machines.
- Teams that want repo-local AI operating rules without global setup.
- Maintainers who want deterministic no-key checks before adding MCP, hooks, plugins, or eval providers.
- People who want skills and project agents, but do not want a large agent framework.
- Curious builders who want to customize Codex without gambling on their machine state.

## Who This Is Not For

- People who want a global installer.
- People who want agent swarms enabled out of the box.
- People who want active MCP, plugins, hooks, or rules by default.
- People who want model-scored evals without setting up provider credentials.
- People who want permissive defaults instead of reviewable safety boundaries.

## Daily Checks

```bash
./scripts/bootstrap.sh --check
node scripts/selftest.mjs
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

## Optional Integrations

MCP, hooks, rules, plugins, permission profiles, and Promptfoo are documented as staged surfaces in `docs/codex/optional-integrations.md`. Activate them only after review, approval, and rollback planning.

## Journey Kit

This template includes `kit.md` and a dependency-free Journey bundle helper:

Journey is an optional publishing surface for sharing a reusable kit. If you do not use Journey, you can ignore `kit.md` and `scripts/journey-bundle.mjs`; nothing else depends on them beyond a packaging check.

```bash
node scripts/journey-bundle.mjs --check
node scripts/journey-bundle.mjs --request --out .tmp/journey-import.json
```

The helper only prepares the publish payload. Publishing to Journey requires an existing Journey account API key with `kits:write` scope and a verified email; do not create a new Journey identity just to publish this kit.

## Public Launch Kit

If you want to share this repo, start with `docs/public/launch-kit.md`. It has short and long launch copy, a community post, and a lightweight reply for people asking whether this fits their setup.

## Contributing

Questions, fit checks, safety reviews, and small improvements are welcome. Use the issue templates so the conversation starts with the right context.
