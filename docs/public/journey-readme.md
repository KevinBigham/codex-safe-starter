# Codex Safe Starter

Codex Safe Starter gives a repository the kind of calm operating layer that makes AI-assisted development feel less improvised: clear repo rules, one canonical workflow skill, read-only project agents, conservative project config, portable home templates, and validation that works without secrets.

## Quick Start

After installing the kit, run the bootstrap check, doctor, secret scan, and smoke test from the repository root. The successful path leaves global Codex state untouched and confirms the starter can survive a clean-copy portability check.

## When to Use

Use this kit when you want a repo to be Codex-ready without turning first clone into a global setup event. It fits public templates, private product repos, solo projects, and team workspaces where AI guidance should be versioned, reviewable, and reversible.

It is not a global Codex installer, an agent swarm framework, or a shortcut for enabling hooks, MCP, plugins, provider credentials, or broad permissions on day one.

## How It Works

1. The repository starts with `MISSION.md`, `AGENTS.md`, and a durable docs map so future agents know the safety boundary.
2. The canonical skill lives under `.agents/skills/`, which keeps workflow instructions repo-local and Git-backed.
3. Project agents live under `.codex/agents/` with read-only sandbox settings for exploration and review.
4. The project `.codex/config.toml` keeps defaults conservative and leaves auth, providers, hooks, MCP, plugins, telemetry, and global profiles out.
5. Bootstrap, doctor, secret scan, smoke, and final benchmark checks verify the operating layer before release.
6. Optional integrations stay staged in documentation until a maintainer approves activation and rollback.

## Setup

| Requirement | Tested | Flexible? | Notes |
| --- | --- | --- | --- |
| Model | GPT-5 in Codex | Comparable coding model may work | The bundled workflow is Codex-oriented. |
| Runtime | Node.js 20+ | Node 20 or newer | Used by doctor, smoke, secret scan, and bundle generation. |
| Shell | Bash and PowerShell | Use the launcher for your OS | macOS/Linux and Windows paths are included. |
| Git hosting | GitHub | Any Git remote for private use | GitHub workflows are included for template publishing and CI. |

No secrets are required for local validation. Publishing the kit to Journey requires an existing Journey API key with `kits:write` scope and a verified email on that Journey account.

## Inputs & Outputs

| Input | What it means |
| --- | --- |
| Target repository | The Git workspace that should receive the safe Codex operating layer. |
| Maintainer approval | Required before activating optional integrations or changing safety boundaries. |
| Optional GitHub remote | Used only for public template publishing or CI. |

| Output | What you get |
| --- | --- |
| Repo-local operating layer | AGENTS.md, canonical skill, read-only agents, conservative config, and portable home templates. |
| Validation report | Repeatable checks for bootstrap, doctor, secret scan, smoke, and final benchmark status. |
| Journey bundle | A generated publish payload from `scripts/journey-bundle.mjs`. |

## Safety Contract

The starter keeps global state out of scope. It does not install packages, write shell profiles, create auth files, enable MCP servers, activate hooks, install plugins, or turn on broad network access by default.

Optional power tools are still supported, but only as staged decisions with security notes and rollback. That is the whole point: useful AI infrastructure, without surprise side effects.
