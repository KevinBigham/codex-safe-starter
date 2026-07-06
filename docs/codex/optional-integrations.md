# Optional Integrations

V3 documents optional surfaces without activating them. Any activation needs security review, explicit approval, validation, and rollback notes.

| Surface | Decision | Risk | Future activation path | Rollback |
|---|---|---|---|---|
| OpenAI Docs MCP | Staged | Low, but still external tool access | User-approved `codex mcp add openaiDeveloperDocs --url https://developers.openai.com/mcp` | Remove the MCP entry from the approved config layer |
| Context7 MCP | Staged | Floating package or docs injection risk if unpinned | Add only after a package/version review and tool-scope decision | Disable or remove the MCP server |
| GitHub MCP | Staged | Repo, issue, PR, workflow, and possible write exposure depending on auth scopes | Prefer read-only or least-required scopes; use env var placeholders only | Disable/remove MCP and revoke token if needed |
| Repo-local hooks | Deferred | Command execution during Codex lifecycle | Start with a docs proposal and a tiny hook under review; never bypass hook trust | Delete hook file/config and rerun smoke |
| Rules | Deferred | Experimental syntax and command-policy drift | Add staged `.rules` examples only after `codex execpolicy check` validation | Remove rules file |
| Plugins | Deferred | Bundled skills, apps, MCP, and hooks can expand behavior | Package only after skill behavior stabilizes and marketplace path is private/reviewed | Uninstall/disable plugin and remove marketplace entry |
| Permission profiles | Deferred | Mixing with legacy sandbox keys can create confusing policy | Migrate in a dedicated change; do not combine with `sandbox_mode` in one pass | Restore current `.codex/config.toml` |
| Promptfoo | Staged | Provider secrets and model-scored eval output | Use the existing API-key-gated workflow and pinned command after approval | Remove dependency/config/output and disable workflow |

## Safe Snippet Pattern

Keep examples disabled or in docs until approved:

```toml
# Example only. Do not paste into .codex/config.toml without review.
# [mcp_servers.example]
# enabled = false
# url = "https://example.invalid/mcp"
# default_tools_approval_mode = "prompt"
```

If a staged documentation example names a future repo path that intentionally does not exist yet, place `path-check: allow` on that line or the line immediately above it so doctor does not treat it as a dead link.
