---
schema: kit/1.0
slug: codex-safe-starter
title: Codex Safe Starter
summary: Clone a safe repo-local Codex operating layer with skills, read-only agents, portable home templates, and no-key validation.
version: 1.0.0
owner: kevin-bigham
license: MIT
tags:
  - codex
  - agent-skills
  - developer-tools
  - safety
  - template
tools:
  - git
  - node
  - bash
  - powershell
skills:
  - codex-safe-workflow
tech:
  - codex
  - node.js
  - toml
  - github-actions
testedHarnesses:
  - Codex Desktop
  - Codex CLI
model:
  provider: openai
  name: gpt-5
  hosting: "Codex session - requires user-provided OpenAI/Codex access"
services:
  - name: GitHub
    kind: git-hosting
    role: optional remote hosting, template publishing, and CI
    setup: "Optional for local use. Publishing or CI requires maintainer-controlled GitHub access."
parameters:
  - name: codex_network_access
    value: "false"
    description: Project config keeps network disabled by default.
  - name: project_agent_sandbox
    value: read-only
    description: Project-scoped agents are review/exploration helpers only.
  - name: agent_caps
    value: "max_threads=4,max_depth=1"
    description: Conservative project-local caps for current-discovery work.
memory:
  scope: none
resolverHints:
  - match: "When setting up the starter"
    load:
      - README.md
      - AGENTS.md
      - docs/codex/repo_map.md
    purpose: Load the quickstart, working agreement, and repository map before changing files.
  - match: "When validating or publishing changes"
    load:
      - docs/codex/testing.md
      - docs/codex/security.md
      - .agents/skills/codex-safe-workflow/SKILL.md
    purpose: Use the no-key validation ladder and repo-local safety workflow.
failures:
  - problem: Agent setup often drifts into global config, secrets, active hooks, or broad permissions.
    resolution: Keep the operating layer repo-local by default, stage optional integrations in docs, and validate with no-key checks.
    scope: general
  - problem: Portable Codex setups can accidentally depend on one machine's local home directory or ignored runtime state.
    resolution: Use an ignored portable CODEX_HOME template plus path and secret scans before commit.
    scope: environment
inputs:
  - name: target repository
    description: A Git repository where a maintainer wants safer Codex defaults, docs, and validation.
  - name: maintainer approval
    description: Explicit approval for any optional MCP, hook, plugin, rule, permission, dependency, or external-service activation.
outputs:
  - name: repo-local Codex operating layer
    description: AGENTS.md, canonical repo skill, read-only project agents, conservative project config, and portable-home templates.
  - name: validation report
    description: Bootstrap, doctor, secret-scan, smoke, and final benchmark results suitable for a PR or release note.
useCases:
  - scenario: Start a public or private Codex-friendly repository from a safe baseline.
    constraints:
      - Keep global machine state untouched.
      - Run no-key checks before enabling provider-backed integrations.
    notFor:
      - Turnkey global Codex installation.
      - Repositories that need active MCP or hooks on first clone.
prerequisites:
  - name: Git
    check: git --version
  - name: Node.js 20+
    check: node --version
  - name: Bash or PowerShell
    check: "bash --version or pwsh -Version"
dependencies:
  runtime:
    node: ">=20"
  npm: {}
  cli:
    - git
    - node
    - bash
    - powershell optional
    - codex optional for portable launcher
  secrets: []
  kits: []
verification:
  command: "node scripts/journey-bundle.mjs --check && node scripts/smoke.mjs"
  expected: exit 0
fileManifest:
  - path: AGENTS.md
    role: operating agreement
    description: Repo-local working rules for Codex and maintainers.
  - path: .agents/skills/codex-safe-workflow/SKILL.md
    role: skill
    description: Canonical repo-scoped skill for safe starter changes.
  - path: .codex/config.toml
    role: config
    description: Conservative project-local Codex defaults.
  - path: scripts/smoke.mjs
    role: validation
    description: Clean-copy smoke and current-discovery validation.
  - path: scripts/secret-scan.mjs
    role: validation
    description: Conservative secret and path scan.
  - path: docs/codex/testing.md
    role: documentation
    description: Validation ladder and expected checks.
selfContained: true
orgRequired: false
requiredResources: []
environment:
  runtime: node
  os:
    - macos
    - linux
    - windows
  platforms:
    - Codex Desktop
    - Codex CLI
  notes: "No project install step and no secrets are required for local validation."
  adaptationNotes: "Use the PowerShell bootstrap and portable launcher on Windows; keep optional integrations staged until reviewed."
---

# Codex Safe Starter

## Goal

Give a repository a safe, portable Codex operating layer that another maintainer can clone, inspect, validate, and adapt without mutating global Codex state.

## When to Use

Use this kit when a repo needs durable Codex guidance, a canonical repo skill, project-scoped read-only agents, conservative project config, portable home templates, and deterministic no-key checks before optional integrations are activated.

It is best for public templates, private team repos, and personal projects where the maintainer wants Codex to have a clear working agreement without adding a large agent framework.

## Setup

### Models

The workflow was built and verified in Codex sessions using GPT-5. Comparable coding-capable models may work, but the bundled validation assumes the Codex file layout and command flow.

### Services

GitHub is optional for local use. It is only needed when publishing the starter as a remote template or running the included GitHub Actions workflows.

### Environment

Install Git and Node.js 20 or newer. Bash is used by the macOS/Linux bootstrap and portable launcher. PowerShell equivalents are included for Windows.

No API keys, package installs, global Codex edits, active hooks, active MCP servers, active plugins, or broad network defaults are required.

## Steps

1. Clone or copy the bundled source files into a fresh repository.
2. Read `MISSION.md`, `AGENTS.md`, and `docs/codex/repo_map.md` before editing the operating layer.
3. Run `./scripts/bootstrap.sh --check` on macOS/Linux or `pwsh ./scripts/bootstrap.ps1 -Check` on Windows.
4. Run `node scripts/doctor.mjs --ci`, `node scripts/secret-scan.mjs`, and `node scripts/smoke.mjs`.
5. Use `.agents/skills/codex-safe-workflow/SKILL.md` as the repo-local workflow skill for future edits.
6. Keep `.codex/agents/*.toml` as read-only project agents unless a future reviewed change explicitly expands their role.
7. Stage optional MCP, hooks, rules, plugins, permission-profile changes, and provider-backed evals in docs before activation.
8. For public release work, run `node scripts/journey-bundle.mjs --check` and the final benchmark command before committing.

## Constraints

The kit is intentionally conservative. It does not install Codex, create auth files, configure model providers, enable MCP servers, activate hooks, install plugins, or change shell profiles.

The portable CODEX_HOME path is created from `.codex-home-template/` into ignored `.codex-home/` at runtime. Do not commit generated runtime state, logs, sessions, caches, env files, or auth files.

Some bundled workflows mention Codex-specific files because Codex is the target harness. Keep those references when using Codex, and adapt them deliberately when porting the pattern to another agent environment.

## Safety Notes

Treat all credentials and auth files as out of scope for this kit. The validation scripts intentionally scan for common token markers, unsafe CODEX_HOME assignments, committed runtime state, and machine-specific paths.

Do not enable optional integrations silently. MCP servers, hooks, rules, plugins, permission-profile migrations, network access changes, dependencies, provider-backed evals, and external service writes need a documented security review and rollback path first.

## Inputs

- A target Git repository.
- Maintainer approval for any behavior that leaves the repo-local safety boundary.
- Optional GitHub remote access for template publishing or CI.

## Outputs

- A repo-local Codex operating layer with docs, config, skill, project agents, portable-home templates, and validation scripts.
- A repeatable validation result from bootstrap, doctor, secret scan, smoke, and final benchmark checks.
- A Journey bundle generated by `scripts/journey-bundle.mjs` when publishing the kit.

## Failures Overcome

- Global-state drift is prevented by keeping config, skills, agents, and portable home templates inside the repository.
- Secret and auth leakage is reduced by ignored runtime paths plus deterministic secret and path scans.
- Optional integration risk is managed by documenting MCP, hooks, rules, plugins, and provider-backed evals as staged surfaces.

## Validation

Run:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
node scripts/journey-bundle.mjs --check
```
