# Public Launch Kit

Use these snippets to share Codex Safe Starter without sounding like a pitch deck.

## One-Line Description

Codex Safe Starter is a public template for adding safe, repo-local Codex guidance, skills, read-only project agents, conservative config, portable home templates, and no-key validation to a repository.

## Short Post

I made a public Codex Safe Starter template for people who want to customize Codex without giving it surprise global power.

It gives a repo:

- durable `AGENTS.md` guidance
- one repo-scoped skill
- read-only project agents
- conservative `.codex/config.toml`
- portable `CODEX_HOME` templates
- bootstrap, doctor, secret scan, smoke, and final benchmark checks
- staged docs for MCP, hooks, plugins, rules, and evals

No secrets required. No global config edits. No active MCP/hooks/plugins by default.

Repo: https://github.com/KevinBigham/codex-safe-starter

## Longer Post

I built Codex Safe Starter because I wanted the useful parts of a Codex operating layer without the scary parts.

The repo gives you a small, Git-backed baseline: `AGENTS.md`, one canonical repo skill, read-only project agents, conservative project config, an optional portable `CODEX_HOME`, and validation scripts that run without provider keys.

The safety promise is the point. It does not edit global Codex config, shell profiles, auth files, active MCP servers, hooks, plugins, or broad permission defaults. Those are documented as staged decisions with review and rollback instead.

If you are experimenting with Codex Desktop or CLI and want a repo that teaches the agent how to work while staying easy to inspect, copy, and undo, this is for you.

Repo: https://github.com/KevinBigham/codex-safe-starter

## Community Post

I made a template repo for safer Codex setup and would love feedback from people who are also experimenting with repo-local AI workflows.

The goal is modest: give a repo enough structure that Codex can work better, without touching global config or enabling powerful integrations by surprise.

What it includes:

- repo-local `AGENTS.md`
- canonical skill under `.agents/skills/`
- read-only project agents under `.codex/agents/`
- conservative `.codex/config.toml`
- portable home template
- no-key doctor, secret scan, smoke, and clean-copy validation
- staged docs for MCP/hooks/plugins/evals

I am especially interested in feedback on whether the safety boundary is clear and whether the quickstart works on your setup.

Repo: https://github.com/KevinBigham/codex-safe-starter

## Quick Reply To "Is This For Me?"

Use it if you want Codex to have repo-local instructions, skills, review agents, and validation without changing global machine state. Skip it if you want a global installer, active hooks/MCP/plugins on first clone, or an agent-team framework.

## Launch Checklist

- [ ] GitHub repo is public.
- [ ] Repo is marked as a template.
- [ ] README explains the safety promise in the first screen.
- [ ] `node scripts/smoke.mjs` passes.
- [ ] `node codex-upgrade/benchmarks/run-smoke.mjs --final` passes.
- [ ] GitHub release exists.
- [ ] Journey kit is published or blocked only by missing account API key.
