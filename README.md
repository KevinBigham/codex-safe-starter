# Codex Safe Starter

A safe starter template for Codex repos: repo-local guidance, one focused skill, read-only project agents, conservative config, portable home templates, and no-key validation.

Use it when you want Codex to understand how to work in a repo without giving it surprise global power.

Status: public template | License: MIT | Runtime checks: no secrets required

## Why This Exists

Codex gets better when a repository gives it durable operating rules, reusable skills, specialist review agents, and deterministic checks.

The risky version of that idea edits global config, shell profiles, hooks, MCP servers, plugins, auth files, or permission defaults before you understand the blast radius.

Codex Safe Starter keeps the useful parts repo-local and reviewable.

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

## Quickstart

Create a new repo from the template on GitHub, or clone it directly:

```bash
git clone https://github.com/KevinBigham/codex-safe-starter.git codex-safe-starter
cd codex-safe-starter
./scripts/bootstrap.sh --check
node scripts/selftest.mjs
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
./scripts/codex-portable.sh
```

Windows PowerShell:

```powershell
git clone https://github.com/KevinBigham/codex-safe-starter.git codex-safe-starter
cd codex-safe-starter
pwsh ./scripts/bootstrap.ps1 -Check
node scripts/doctor.mjs --ci
node scripts/selftest.mjs
node scripts/secret-scan.mjs
node scripts/smoke.mjs
pwsh ./scripts/codex-portable.ps1
```

## What Good Looks Like

A healthy checkout should end with output like this:

```text
doctor passed.
secret scan passed.
path check passed.
Final smoke test passed.
journey bundle passed: 79 source files, codex-safe-starter@1.0.0
clean-copy portability passed: <temporary-copy>/repo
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
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

## Optional Integrations

MCP, hooks, rules, plugins, permission profiles, and Promptfoo are documented as staged surfaces in `docs/codex/optional-integrations.md`. Activate them only after review, approval, and rollback planning.

## Journey Kit

This template includes `kit.md` and a dependency-free Journey bundle helper:

```bash
node scripts/journey-bundle.mjs --check
node scripts/journey-bundle.mjs --request --out .tmp/journey-import.json
```

The helper only prepares the publish payload. Publishing to Journey requires an existing Journey account API key with `kits:write` scope and a verified email; do not create a new Journey identity just to publish this kit.

## Public Launch Kit

If you want to share this repo, start with `docs/public/launch-kit.md`. It has short and long launch copy, a community post, and a lightweight reply for people asking whether this fits their setup.

## Contributing

Questions, fit checks, safety reviews, and small improvements are welcome. Use the issue templates so the conversation starts with the right context.
