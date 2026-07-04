# Security Review

Captured: 2026-06-27

## Summary

No new third-party artifact was installed in this mission.

The security decision is to keep the stack lean and use project-local guidance, config proposals, and benchmarks instead of adding global tools. Items below were considered because they can install code, expose external actions, execute generated code, or mutate Codex behavior.

## Review Method

Safe checks performed:

- Read official OpenAI Codex docs through the fresh OpenAI docs manual cache.
- Read repository README excerpts from GitHub for listed source repos.
- Recorded HEAD SHAs with `git ls-remote`.
- Queried npm package metadata with `npm view` for packages that might be installed later.
- Checked local tool availability with `command -v`.
- Did not run installer scripts.
- Did not run package binaries from uninstalled packages.
- Did not read or print secret files.
- Did not edit global Codex config, global guidance, shell profiles, global skills, global agents, plugins, or MCP servers.

Because no third-party package was installed, full clone-and-grep preinstall gates were not triggered. If any `STAGE_FOR_APPROVAL` item moves to install, first fetch it under `codex-upgrade/research/<owner>-<repo>` and run a risky-pattern grep for installers, hooks, auth, tokens, network expansion, and destructive commands.

## Reviewed Candidates

### Existing OpenAI Docs MCP

- Source: https://developers.openai.com/mcp
- Current state: already enabled globally as `openaiDeveloperDocs`.
- Decision: keep existing; no install.
- Risk: low. It is official OpenAI documentation access.
- Verification: `codex mcp list` shows `openaiDeveloperDocs` enabled.
- Rollback: after approval, remove or disable the MCP entry in Codex config.

### Existing Context7 MCP

- Source: https://github.com/upstash/context7
- Current state: already enabled globally as `context7`.
- npm metadata: `@upstash/context7-mcp@3.2.2`, integrity `sha512-qWq0K4oHiByZSWpRfzlhmltRpUCjA8kSFFgGbvli1C+XGRL+qaflbbAzoHXOr2lOtknXK88NRH8GWHfnLy51Dw==`.
- Dependencies include `@modelcontextprotocol/sdk`, `@upstash/redis`, `commander`, `express`, `jose`, `undici`, and `zod`.
- Decision: keep existing; do not add another docs MCP.
- Risk: medium-low. The visible global config uses `npx -y @upstash/context7-mcp`, which is convenient but appears floating unless Codex pins it elsewhere.
- Install notes: no install performed.
- Verification: `codex mcp list` shows `context7` enabled.
- Rollback: after approval, disable/remove the MCP entry or replace it with an approved pinned version.

### Existing GitHub MCP

- Source: https://github.com/github/github-mcp-server
- Repo HEAD: `8cd03c018525ae0bafc9b3cdb84ec2133e01bac2`.
- Current state: already enabled globally as remote `github` at `https://api.githubcopilot.com/mcp/`.
- Decision: keep existing; stage any policy tightening for approval.
- Risk: medium. It can expose repository, issue, PR, workflow, and possibly write capabilities depending on token scopes and tool policy.
- Install notes: no install performed.
- Verification: `codex mcp list` shows `github` enabled and references bearer token environment variable name only.
- Rollback: after approval, disable/remove the MCP entry or narrow tool allowlists/approval modes.

### Promptfoo

- Source: https://github.com/promptfoo/promptfoo
- Repo HEAD: `370c7a0c33a5154762deabbbaf8f4effdd6e0988`.
- npm metadata: `promptfoo@0.121.17`, integrity `sha512-xrUCe9ff+5eLjrAa8Nyzsjl8Ca/+v0ai+mdhjXWQwRnz9ilCv4qdUfwQpO5ld0G+y8Qsg2lZlbIkfvBbzdeUeQ==`.
- Scripts inspected through npm metadata. Notable scripts include build, test, lint, dev, release, and package scripts. No `postinstall` or `preinstall` script was reported by `npm view promptfoo scripts`.
- Dependencies are broad and include provider SDKs, telemetry libraries, web server packages, database libraries, Playwright-related optional packages, and parsers.
- Decision: `STAGE_FOR_APPROVAL`, not installed.
- Risk: medium. It is a powerful eval tool, but meaningful use needs provider credentials and a stable eval target. Global install is not necessary.
- Approved future scope: project-local dev dependency or pinned `npx promptfoo@0.121.17`, never blind latest.
- Verification if approved: `npx promptfoo@0.121.17 --version`, then run only non-secret sample evals first.
- Rollback if approved later: remove `promptfoo` package/config, delete generated eval result files, and remove any CI job.

### `@ast-grep/cli`

- Source: https://github.com/ast-grep/ast-grep
- npm metadata: `@ast-grep/cli@0.44.0`, integrity `sha512-Jf4PuP7XjzsMa3m9gYxmzV8KyWZc4w1ZzKe/t0+90wWxmSasQJe6AtMkJxHEi98MGgfAF1nWziqjDd0/6EsBjA==`.
- Scripts: `postinstall = node postinstall.js`.
- Optional dependencies include platform-specific binary packages.
- Decision: `STAGE_FOR_APPROVAL`, not installed.
- Risk: medium. Syntax-aware search is high value, but postinstall binary setup should be audited before any install.
- Approved future scope: user/global tool only after package-manager choice and postinstall audit.
- Verification if approved: `ast-grep --version` and a read-only search.
- Rollback if approved later: uninstall through npm/Homebrew/etc. and remove any shell aliases.

### `fd` / `fd-find`

- Source checked: npm `fd-find`.
- npm metadata: `fd-find@1.2.0`, integrity `sha512-GE5ZIacn0qKIl6lGgE7GBcjvccFLLgm8r0vfU2ZsAEhG63PvwziQuLyt5K8CPGu0CcIUMQU5BL2xglYmFNj9Mg==`.
- Decision: `DEFER`, not installed.
- Risk: low to medium depending on package source. Prefer OS package manager or Homebrew over less-common npm wrapper if installing later.
- Verification if approved: `fd --version`.
- Rollback if approved later: uninstall through chosen package manager.

### GitHub CLI `gh`

- Source: https://cli.github.com/
- Current state: missing locally.
- Decision: `STAGE_FOR_APPROVAL`, not installed.
- Risk: medium. Adds GitHub auth and write-capable CLI workflows.
- Verification if approved: `gh --version` and `gh auth status` without printing tokens.
- Rollback if approved later: uninstall through chosen package manager and revoke/clear auth if needed.

### Shell Convenience Tools

- Items: `fzf`, `bat`, `git-delta`, `yq`.
- Current state: missing locally.
- Decision: `DEFER`, not installed.
- Risk: mostly low, but `fzf` and `git-delta` can mutate shell or Git config if installed with integrations.
- Verification if approved: `tool --version`.
- Rollback if approved later: uninstall through chosen package manager and remove shell/Git config changes.

### Model Context Protocol Reference Servers

- Source: https://github.com/modelcontextprotocol/servers
- Repo HEAD: `7b1170d1da1e36bc9f553f51e76e64cbfd652b3e`.
- Decision: `LEARN_ONLY`.
- Risk: medium. The README says these are reference implementations and not production-ready defaults. Generic filesystem/git/memory servers would expand Codex's capability surface.
- Install notes: no install performed.
- Rollback: n/a.

### SWE-bench

- Source: https://github.com/SWE-bench/SWE-bench
- Repo HEAD: `f7bbbb2ccdf479001d6467c9e34af59e44a840f9`.
- Decision: `LEARN_ONLY`.
- Risk: high for this workspace. It uses Docker, large datasets/images, and significant disk/CPU.
- Install notes: no install performed.
- Pattern kept: issue -> patch -> verify benchmark design.

### mini-swe-agent

- Source: https://github.com/SWE-agent/mini-swe-agent
- Repo HEAD: `d0e3c19fb584f1a547cf5655bc5ebc536b6c601a`.
- Decision: `LEARN_ONLY`.
- Risk: medium. It is another agent runtime and may require model/API configuration.
- Install notes: no install performed.
- Pattern kept: simple trajectories, independent shell actions, minimal control flow.

### HumanEval

- Source: https://github.com/openai/human-eval
- Repo HEAD: `6d43fb980f9fee3c892a914eda09951f772ad10d`.
- Decision: `LEARN_ONLY`.
- Risk: high if execution is enabled. The README warns that it runs untrusted model-generated code and deliberately requires users to read the warning before enabling execution.
- Install notes: no install performed.
- Pattern kept: explicit safety warning for any code execution eval.

### OpenAI Agents SDK Python

- Source: https://github.com/openai/openai-agents-python
- Repo HEAD: `81fe6ab348d30d051e2c36d65882e57ec4d21e3c`.
- Decision: `LEARN_ONLY`.
- Risk: medium if installed; it is an app-building SDK that needs API credentials and introduces more orchestration than this workspace needs.
- Pattern kept: tracing, guardrails, handoffs, and human-in-the-loop as concepts.

### Aider

- Source: https://github.com/Aider-AI/aider
- Repo HEAD: `5dc9490bb35f9729ef2c95d00a19ccd30c26339c`.
- Decision: `LEARN_ONLY`.
- Risk: medium. It is a full coding agent and can auto-commit or operate on Git state.
- Pattern kept: repo maps, git-native review, lint/test repair loops.

### Cline

- Source: https://github.com/Cline/Cline
- Repo HEAD: `92806c60ca4a0087513bf1e72fe9cd8724a11f2a`.
- Decision: `LEARN_ONLY`.
- Risk: medium. It is another agent ecosystem with CLI/IDE installs and command execution.
- Pattern kept: Plan/Act separation, checkpoints, approval-first edits.

### OpenHands

- Source: https://github.com/OpenHands/OpenHands
- Repo HEAD: `de4e2eb26541f00b0ab1e08fdea2e337335cdf88`.
- Decision: `SKIP`.
- Risk: high for this mission. README warns that non-sandbox local mode gives the agent full filesystem access; Docker/cloud setup is a much larger control plane.
- Install notes: no install performed.

### PR-Agent

- Source: https://github.com/The-PR-Agent/pr-agent
- Repo HEAD: `bd09b6cf89c6d6f3d16b159fa7603fa0e7768cf2`.
- Decision: `DEFER`.
- Risk: medium. It needs Git provider tokens and LLM keys and can write PR comments.
- Pattern kept: PR summarize/review/improve as second-line review, not a replacement for tests.

### DSPy

- Source: https://github.com/stanfordnlp/dspy
- Repo HEAD: `498760149b230f402c56bece2aa45df6e1ba946b`.
- Decision: `DEFER`.
- Risk: medium. Prompt/program optimization requires metrics, datasets, and provider setup.
- Pattern kept: optimize only after a metric exists.

### Spec Kit

- Source: https://github.com/github/spec-kit
- Repo HEAD: `b7e67f55bf7a937aaa57dbe0a8198774e285de3a`.
- Decision: `DEFER`.
- Risk: medium. Its install path uses `uv tool install` from Git and includes self-upgrade commands. Good workflow ideas can be recreated locally without installing.
- Pattern kept: spec -> plan -> tasks -> implementation discipline.

### codex-1up

- Source: https://github.com/regenrek/codex-1up
- Repo HEAD: `64e2b8e0469220ff39dc8222720966c8a364a842`.
- npm metadata: `codex-1up@0.3.22`, integrity `sha512-TUa3R2RnOa6Vf/J+pNduqFlc0QS4r7PnjptgdpHgVdQEwzOpHw3V79yfpOpDuIyCUNik7lRo5u8KngVyUoNBfg==`.
- Decision: `SKIP`.
- Risk: high for this mission. It is a broad bootstrapper that can install tools, write global Codex config, write skills, modify notification hooks, and introduce a `yolo` profile.
- Install notes: no install performed.

### oh-my-codex

- Source: https://github.com/Yeachan-Heo/oh-my-codex
- Repo HEAD: `d96b698c5f2fabc85c890f7b8fcdc6e02f253ec7`.
- npm metadata: `oh-my-codex@0.18.16`, integrity `sha512-p5OiNrFku1dWSzhI7afBuf2Pu4/TpFKNGr1My6nsOblGm71b1OeH0LGOhvJ2lswkZ4z29EspzbABTtrXPCJJMg==`.
- Scripts include `postinstall`, setup, doctor, build, plugin sync, native-agent verification, hooks-related tests, team/worktree tests, and multiple runtime checks.
- Decision: `SKIP`.
- Risk: high for this mission. It is a full workflow/runtime layer with global npm install, project/user setup, hooks, `.omx` state, worktrees, and `madmax`/yolo paths. The mission asks for lean native Codex improvements.
- Install notes: no install performed.

## Approval Requirements For Future Installs

Before installing any staged item:

1. Create `codex-upgrade/research/<owner>-<repo>`.
2. Fetch or clone the exact tag/SHA.
3. Inspect README, install docs, manifests, lockfiles, scripts, hooks, MCP configs, skills, agent files, plugin manifests, and examples.
4. Run the risky-pattern grep described above.
5. Record exact version/SHA, install command, verification command, and rollback command.
6. Ask the user for approval before any global config, global install, shell profile, secret, MCP, plugin, hook, or credential change.

## Final Security Decision

Use existing trusted surfaces and add only workspace-local artifacts in this mission. Stage third-party installs for later approval only after a real application repository shows a specific need.

## 2026-07-04 V3 Discovery Update

No new third-party artifact was installed for v3.

Added repo-local discovery surfaces:

- `.agents/skills/codex-safe-workflow/`: canonical repo skill.
- `.codex/agents/*.toml`: read-only project agents.
- `[agents] max_threads = 4` and `max_depth = 1` in project config.

Staged but not activated:

- repo-local MCP servers
- hooks
- rules
- plugins
- permission-profile migration
- Promptfoo execution

Security decision: keep these optional integrations documented in `docs/codex/optional-integrations.md` until the maintainer approves a specific activation plan with validation and rollback.
