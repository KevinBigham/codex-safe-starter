# Ecosystem Shortlist

Captured: 2026-06-27

Decision vocabulary:

- `INSTALL_NOW`: install in this mission.
- `STAGE_FOR_APPROVAL`: useful enough to propose, but requires user approval or credentials.
- `LEARN_ONLY`: extract patterns, do not install.
- `DEFER`: potentially useful later, not needed for this workspace now.
- `SKIP`: not appropriate for this stack.

## Decision Table

| Item | Source | Category | Decision | Why | Risk | Install scope | Version/SHA | Verify command | Rollback |
|---|---|---|---|---|---|---|---|---|---|
| OpenAI Docs MCP | https://developers.openai.com/mcp | MCP | `DEFER` | Already enabled globally and is the right official-doc source. | Low; external docs access only. | Existing global MCP. | enabled in `codex mcp list` | `openaiDeveloperDocs` appears in `codex mcp list` | Disable/remove MCP entry after approval. |
| Context7 MCP | https://github.com/upstash/context7 | MCP | `DEFER` | Already enabled and useful for current library docs. | Current config uses floating `npx -y`; not pinned in visible config. | Existing global MCP. | npm `@upstash/context7-mcp@3.2.2`, integrity `sha512-qWq0...` | `codex mcp list`; future `codex mcp get context7` | Disable/remove MCP entry after approval. |
| GitHub MCP | https://github.com/github/github-mcp-server | MCP | `STAGE_FOR_APPROVAL` | Already enabled as remote GitHub MCP and valuable for issues/PRs. | Token scope and side-effecting tools need strict policy. | Existing global MCP; no new install. | repo HEAD `8cd03c018525ae0bafc9b3cdb84ec2133e01bac2` | `codex mcp list` | Disable/remove MCP entry after approval. |
| Promptfoo | https://github.com/promptfoo/promptfoo | Eval CLI | `STAGE_FOR_APPROVAL` | Best fit for future prompt/agent regression tests and CI thresholds. | Needs Node >=20.20 or >=22.22; many dependencies; real evals require provider credentials. | Proposed project dev tool only, not global. | repo HEAD `370c7a0c33a5154762deabbbaf8f4effdd6e0988`; npm `0.121.17` | `npx promptfoo@0.121.17 --version` in approved run | Remove package/config and `promptfooconfig.yaml`. |
| Local markdown benchmark harness | Project-local artifact | Benchmark | `INSTALL_NOW` | Gives a zero-dependency validation loop for this repo. | Low; local scripts/docs only. | Workspace only. | n/a | `node codex-upgrade/benchmarks/run-smoke.mjs` | Delete `codex-upgrade/benchmarks/`. |
| GitHub CLI `gh` | https://cli.github.com/ | CLI | `STAGE_FOR_APPROVAL` | Useful for GitHub PR/Actions workflows, but GitHub MCP is already present. | Global install and auth surface. | Global/user tool only after approval. | missing locally | `gh --version` | Uninstall through chosen package manager. |
| `ast-grep` | https://github.com/ast-grep/ast-grep | CLI | `STAGE_FOR_APPROVAL` | High-value syntax-aware search/replace for large code repos. | npm package uses `postinstall`; global install not justified in this docs-only bundle. | Global/user tool only after approval. | npm `@ast-grep/cli@0.44.0`, integrity `sha512-Jf4...` | `ast-grep --version` | Uninstall through chosen package manager. |
| `fd` | https://github.com/sharkdp/fd or npm `fd-find` | CLI | `DEFER` | Nice-to-have file finder; `rg --files` covers current need. | Package-manager choice matters. | Global/user tool only after approval. | npm `fd-find@1.2.0`, integrity `sha512-GE5...` | `fd --version` | Uninstall through chosen package manager. |
| `fzf` | https://github.com/junegunn/fzf | CLI | `DEFER` | Useful interactively, not required for Codex automation. | Shell integration can mutate profiles. | Global/user only after approval. | missing locally | `fzf --version` | Uninstall through chosen package manager and remove shell hooks. |
| `bat` | https://github.com/sharkdp/bat | CLI | `DEFER` | Nice-to-have output viewer; not required for mission. | Global install overhead. | Global/user only after approval. | missing locally | `bat --version` | Uninstall through chosen package manager. |
| `git-delta` | https://github.com/dandavison/delta | CLI | `DEFER` | Useful diff viewer; not required while parent Git root is messy. | Git config integration can affect all repos. | Global/user only after approval. | missing locally | `delta --version` | Uninstall and revert git config if added. |
| `yq` | https://github.com/mikefarah/yq | CLI | `DEFER` | Useful YAML processor; current artifacts are simple Markdown/TOML/YAML. | Global install overhead. | Global/user only after approval. | missing locally | `yq --version` | Uninstall through chosen package manager. |
| Model Context Protocol reference servers | https://github.com/modelcontextprotocol/servers | MCP examples | `LEARN_ONLY` | Good reference for MCP patterns, but README says reference implementations, not production defaults. | Installing generic filesystem/git/memory servers adds capability surface. | None. | HEAD `7b1170d1da1e36bc9f553f51e76e64cbfd652b3e` | n/a | n/a |
| SWE-bench | https://github.com/SWE-bench/SWE-bench | Benchmark | `LEARN_ONLY` | Real issue-to-patch benchmark pattern. | Docker/storage heavy; not suited to mission bundle. | None. | HEAD `f7bbbb2ccdf479001d6467c9e34af59e44a840f9` | n/a | n/a |
| mini-swe-agent | https://github.com/SWE-agent/mini-swe-agent | Agent harness | `LEARN_ONLY` | Useful patterns: simple trajectories, independent shell actions, benchmark runs. | Adds another agent runtime and model/key setup. | None. | HEAD `d0e3c19fb584f1a547cf5655bc5ebc536b6c601a` | n/a | n/a |
| HumanEval | https://github.com/openai/human-eval | Code eval | `LEARN_ONLY` | Useful warning about executing untrusted generated code. | Execution harness deliberately warns against unsafe use. | None. | HEAD `6d43fb980f9fee3c892a914eda09951f772ad10d` | n/a | n/a |
| OpenAI Agents SDK Python | https://github.com/openai/openai-agents-python | Agent SDK | `LEARN_ONLY` | Good concepts: tracing, guardrails, handoffs, human-in-loop. | API keys and app-building scope not needed here. | None. | HEAD `81fe6ab348d30d051e2c36d65882e57ec4d21e3c` | n/a | n/a |
| Aider | https://github.com/Aider-AI/aider | Coding agent | `LEARN_ONLY` | Good patterns: repo map, git-native edits, auto lint/test loop. | Another full coding agent would duplicate Codex. | None. | HEAD `5dc9490bb35f9729ef2c95d00a19ccd30c26339c` | n/a | n/a |
| Cline | https://github.com/Cline/Cline | Coding agent | `LEARN_ONLY` | Good patterns: Plan/Act separation, checkpoints, approval-first edits. | Another agent plus IDE/CLI install surface. | None. | HEAD `92806c60ca4a0087513bf1e72fe9cd8724a11f2a` | n/a | n/a |
| OpenHands | https://github.com/OpenHands/OpenHands | Agent control plane | `SKIP` | Too heavy for current setup; README warns direct local mode has full filesystem access. | Long-running backend, Docker/cloud, external integrations. | None. | HEAD `de4e2eb26541f00b0ab1e08fdea2e337335cdf88` | n/a | n/a |
| PR-Agent | https://github.com/The-PR-Agent/pr-agent | PR review bot | `DEFER` | Useful PR review pattern, but Codex GitHub review and local `/review` cover the need. | Needs Git provider tokens and LLM keys. | None. | HEAD `bd09b6cf89c6d6f3d16b159fa7603fa0e7768cf2` | n/a | n/a |
| DSPy | https://github.com/stanfordnlp/dspy | Prompt optimization | `DEFER` | Useful after stable metrics exist. | Premature without eval data and API setup. | None. | HEAD `498760149b230f402c56bece2aa45df6e1ba946b` | n/a | n/a |
| Awesome Codex CLI | https://github.com/RoggeOhta/awesome-codex-cli | Discovery map | `LEARN_ONLY` | Good index, but includes stale/conflicting claims and many unvetted resources. | Star/list bias and unverified install suggestions. | None. | HEAD `d23a32088dd2a7e502bee99737ac6f42d67f132d` | n/a | n/a |
| Awesome Codex Plugins | https://github.com/hashgraph-online/awesome-codex-plugins | Discovery map | `LEARN_ONLY` | Useful plugin scanner idea and marketplace examples. | Marketplace install adds large third-party plugin surface. | None. | HEAD `594defd1c9345f9e6b461a5b0d248dd569745d81` | n/a | n/a |
| Awesome Codex Skills | https://github.com/ComposioHQ/awesome-codex-skills | Discovery map | `SKIP` | Raw README fetch returned no useful content in this pass; skill packs are too broad for this mission. | Unbounded SaaS/tooling surface. | None. | HEAD `9c9da64cf1bbea611d43dd14a10788d55369b353` | n/a | n/a |
| Awesome Codex Subagents | https://github.com/VoltAgent/awesome-codex-subagents | Discovery map | `LEARN_ONLY` | Confirms narrow read-only agents are the right shape. | 171+ agents would bloat routing/context if copied wholesale. | None. | HEAD `034fccb3049ce48009d1f8d34e9f560eb4aac159` | n/a | n/a |
| Spec Kit | https://github.com/github/spec-kit | Spec-driven workflow | `DEFER` | Good spec/plan/tasks discipline; this mission can implement a smaller PLANS template. | CLI install from Git plus self-upgrade behavior is unnecessary. | None. | HEAD `b7e67f55bf7a937aaa57dbe0a8198774e285de3a` | n/a | n/a |
| codex-1up | https://github.com/regenrek/codex-1up | Bootstrapper | `SKIP` | Broad installer duplicates existing setup and mutates global Codex/tooling. | Includes global config, skills, shell/tool installs, and a `yolo` profile. | None. | repo HEAD `64e2b8e0469220ff39dc8222720966c8a364a842`; npm `0.3.22` | n/a | n/a |
| oh-my-codex | https://github.com/Yeachan-Heo/oh-my-codex | Workflow layer | `SKIP` | Powerful but heavy; current mission wants a lean native Codex stack. | Global npm install, postinstall, hooks, `.omx` state, worktrees, and `madmax`/yolo paths. | None. | repo HEAD `d96b698c5f2fabc85c890f7b8fcdc6e02f253ec7`; npm `0.18.16` | n/a | n/a |

## Net Decision

No new global third-party tools should be installed during this mission.

The high-ROI stack for this workspace is:

- Keep existing OpenAI Docs MCP, Context7 MCP, GitHub MCP, Node REPL, and first-party plugin surfaces.
- Add project-local durable guidance and docs.
- Add project-local benchmark/eval artifacts that require no API key.
- Stage Promptfoo and selected CLI utilities for later approval only if a real code repo needs them.

## Why No New Install

- The workspace is a documentation/mission bundle, not an application repo.
- Current global Codex already has the most valuable MCP surfaces.
- The missing CLI tools are nice-to-have and require global package-manager decisions.
- Promptfoo is valuable but needs provider credentials for meaningful runs.
- Heavy agent control planes would duplicate Codex and increase risk.
- The safest immediate improvement is durable instructions plus a runnable smoke loop.
