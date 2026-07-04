# Portable Codex Home Guidance

These are local portable defaults for this repo's ignored `.codex-home/`.

- Prefer project `AGENTS.md` for repo-specific rules.
- Do not store secrets in `.codex-home/`.
- Ask before global config, shell profile, MCP, plugin, hook, dependency, or credential changes.
- Shared project agents live in `.codex/agents/`; do not duplicate them in portable home templates.
- Run `node scripts/doctor.mjs --ci` and `node scripts/smoke.mjs` before committing changes to this repo.
