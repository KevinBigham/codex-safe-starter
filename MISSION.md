# MISSION.md — Apex Codex OS v3 Evolution

/goal Upgrade Apex Codex OS v2 into a current, repo-local, Git-backed Codex operating layer that Codex can actually discover, validate, and reuse across Kevin's Mac Mini and MacBook Air.

You are Codex working inside the `apex-codex-os` repository. Treat the current repo as a good v2 baseline. Your job is to evolve it into v3 without breaking its safety model.

The mission is complete only when the repo can be cloned on a new machine, trusted in Codex, validated without API keys, and used from a new Codex chat with the correct skills, project agents, config, docs, and safety checks available.

---

## 0. Read first, then plan

Before editing anything, read these files if present:

1. `MISSION.md`
2. `AGENTS.md`
3. `README.md`
4. `.codex/config.toml`
5. `.gitignore`
6. `package.json`
7. `scripts/doctor.mjs`
8. `scripts/smoke.mjs`
9. `scripts/secret-scan.mjs`
10. `codex-upgrade/benchmarks/run-smoke.mjs`
11. `docs/codex/*`
12. `.agents/skills/apex-codex-workflow/SKILL.md`
13. `.codex-home-template/agents/*`
14. `.codex-home-template/*`
15. `.github/workflows/*`

After reading, write a short implementation plan before making edits. The plan must name:

- objective
- files likely to change
- validation commands
- risks
- rollback path
- exact stopping condition

Use the actual repository state as source of truth. Do not assume files exist just because this mission names them.

---

## 1. Core decisions for v3

Adopt now:

1. Canonical repo-scoped skills live under `.agents/skills/`.
2. Project-scoped custom agents live under `.codex/agents/*.toml`.
3. `.codex/config.toml` stays repo-local and conservative.
4. `AGENTS.md` stays lean; detailed workflows move into skills and `docs/codex/`.
5. `doctor`, `secret-scan`, `smoke`, and the final benchmark become the no-key validation gate.
6. `.codex-home-template/` remains only an optional portable `CODEX_HOME` template.
7. Private Git remains the sync mechanism across Kevin's Macs.

Keep:

- `sandbox_mode = "workspace-write"`
- `approval_policy = "on-request"`
- `approvals_reviewer = "user"`
- `[sandbox_workspace_write] network_access = false`
- `web_search = "cached"`
- `[features] goals = true` if already present or needed by the installed Codex client
- `project_doc_max_bytes = 32768` unless there is a strong reason to change it
- `model_reasoning_effort = "high"` if already present

Add:

```toml
[agents]
max_threads = 4
max_depth = 1
```

Do not migrate to permission profiles in this pass. Permission profiles may be useful later, but they should not be mixed with `sandbox_mode`/`[sandbox_workspace_write]`, and the current baseline is already safe.

Do not add active plugins, active hooks, broad MCP servers, broad network access, or global config changes in this pass. Stage optional integrations in docs/examples only unless Kevin explicitly approves them later.

---

## 2. Non-negotiable safety rules

- Do not read, print, copy, upload, or commit secrets.
- Never commit `.env`, auth files, API keys, browser cookies, SSH keys, npm tokens, GitHub tokens, `auth.json`, `~/.codex/auth.json`, session logs, local memories, or machine state.
- Do not mutate `~/.codex`, shell profiles, global skills, global agents, global plugins, global MCP servers, package managers, or system settings.
- Do not run one-line remote installers, `curl | sh`, global npm installs, `sudo`, or destructive Git commands.
- Do not enable `danger-full-access`, yolo/madmax/bypass modes, public repo creation, or broad network access.
- Push only to a private remote. If privacy cannot be proven, do not push; write `PUSH_INSTRUCTIONS.md` instead.
- Keep the main thread as the only writer. Subagents are read-only reviewers/explorers unless Kevin explicitly authorizes a single writer subagent.

---

## 3. Target v3 layout

Create or update toward this layout:

```text
apex-codex-os/
├── AGENTS.md
├── MISSION.md
├── README.md
├── CODEX_STACK_REPORT.md
├── PORTABILITY_REPORT.md
├── PUSH_INSTRUCTIONS.md                 # only if push cannot safely happen
├── package.json
├── .gitignore
├── .codex/
│   ├── config.toml
│   ├── README.md
│   └── agents/
│       ├── repo_explorer.toml
│       ├── code_reviewer.toml
│       ├── security_reviewer.toml
│       ├── portability_reviewer.toml
│       ├── eval_designer.toml
│       └── docs_researcher.toml          # no active MCP unless staged/approved
├── .agents/
│   └── skills/
│       ├── apex-codex-workflow/
│       │   ├── SKILL.md
│       │   ├── agents/openai.yaml         # optional but preferred if valid/minimal
│       │   └── references/workflow-checklist.md
│       ├── apex-codex-portability-check/  # add if trigger is clearly distinct
│       ├── apex-codex-security-review/    # add if trigger is clearly distinct
│       └── apex-codex-eval-designer/      # add if trigger is clearly distinct
├── skills/
│   └── README.md                          # pointer only, no duplicate live SKILL.md
├── .codex-home-template/
│   ├── AGENTS.md
│   ├── config.example.toml
│   ├── agents/README.md                   # explain project agents live in .codex/agents
│   └── README.md
├── docs/codex/
│   ├── current-behavior.md
│   ├── operating-layers.md
│   ├── optional-integrations.md
│   ├── evals.md
│   ├── portability.md
│   ├── security.md
│   └── goal-contract.md
├── scripts/
│   ├── bootstrap.sh
│   ├── bootstrap.ps1
│   ├── codex-portable.sh
│   ├── codex-portable.ps1
│   ├── doctor.mjs
│   ├── secret-scan.mjs
│   ├── smoke.mjs
│   └── clean-generated.mjs
├── codex-upgrade/
│   ├── research-synthesis.md              # create concise synthesis from research pile
│   ├── benchmarks/run-smoke.mjs
│   └── evals/
└── .github/workflows/
    ├── smoke.yml
    └── promptfoo.yml                      # optional/API-key gated only
```

If the repo already has older equivalents, update them instead of creating duplicate docs.

---

## 4. Required implementation work

### A. Canonicalize skills

1. Move or copy `skills/apex-codex-workflow/` to `.agents/skills/apex-codex-workflow/`.
2. Make `.agents/skills/apex-codex-workflow/SKILL.md` the canonical runtime skill.
3. Preserve the current workflow behavior: plan, keep repo-local, run secret-scan/doctor/smoke, safe Git staging, update reports.
4. Add concise frontmatter:

```yaml
---
name: apex-codex-workflow
description: Use inside Apex Codex OS for repo-local setup, portability, safety, validation, eval, and private Git workflow changes. Do not use for unrelated app coding tasks.
---
```

5. Add `.agents/skills/apex-codex-workflow/agents/openai.yaml` only if you can keep it minimal and valid. Preferred policy: allow implicit invocation because the description is tightly scoped.
6. Replace the old `skills/apex-codex-workflow/` with a pointer-only `skills/README.md`, or delete the old folder. Do not leave duplicate `SKILL.md` files with the same `name`.
7. Add focused skills only if they are small and clearly distinct:
   - `apex-codex-portability-check`
   - `apex-codex-security-review`
   - `apex-codex-eval-designer`

If split skills add ambiguity or validation noise, keep only the one canonical workflow skill in v3 and document the split as stage-two.

### B. Add project-scoped custom agents

Create `.codex/agents/*.toml` files. Use TOML, not Markdown. Required fields are `name`, `description`, and `developer_instructions`. Prefer omitting model pins unless the local Codex client confirms the model exists. Use `model_reasoning_effort` and `sandbox_mode`.

Add these read-only agents:

1. `repo_explorer.toml`
   - maps repo structure before edits
   - cites files and likely edit order
   - `sandbox_mode = "read-only"`
   - `model_reasoning_effort = "medium"`

2. `code_reviewer.toml`
   - findings-first reviewer for scripts/config/docs/CI
   - `sandbox_mode = "read-only"`
   - `model_reasoning_effort = "high"`

3. `security_reviewer.toml`
   - checks secrets, global mutation risk, MCP/hooks/plugins/rules risk, approval drift
   - `sandbox_mode = "read-only"`
   - `model_reasoning_effort = "high"`

4. `portability_reviewer.toml`
   - checks clone-anywhere behavior, `.codex-home`, ignored state, hardcoded paths, Mac portability
   - `sandbox_mode = "read-only"`
   - `model_reasoning_effort = "medium"`

5. `eval_designer.toml`
   - designs no-key checks first, optional Promptfoo second
   - `sandbox_mode = "read-only"`
   - `model_reasoning_effort = "medium"`

6. `docs_researcher.toml`
   - read-only docs verifier
   - no active MCP by default
   - instructions may say: use official docs only if web/MCP is already available and approved; otherwise report that docs verification was skipped

Update `.codex-home-template/agents/README.md` to explain that project-shared agents live in `.codex/agents/`, while `.codex-home-template/agents/` is only for optional home-scoped personal agents.

### C. Modernize config conservatively

Update `.codex/config.toml` to keep current stable keys and add agent caps. Target shape:

```toml
sandbox_mode = "workspace-write"
approval_policy = "on-request"
approvals_reviewer = "user"
model_reasoning_effort = "high"
project_doc_max_bytes = 32768
web_search = "cached"

[features]
goals = true

[sandbox_workspace_write]
network_access = false

[shell_environment_policy]
inherit = "core"
ignore_default_excludes = false

[agents]
max_threads = 4
max_depth = 1
```

Fail validation if project config contains:

- `sandbox_mode = "danger-full-access"`
- `[sandbox_workspace_write] network_access = true`
- `approval_policy = "on-failure"`
- deprecated `features.web_search_cached` or `features.web_search_request`
- ignored machine-local/provider/auth/profile keys such as `openai_base_url`, `chatgpt_base_url`, `model_provider`, `model_providers`, `notify`, `profile`, `profiles`, `otel`
- `default_permissions` mixed with `sandbox_mode` or `[sandbox_workspace_write]`

### D. Strengthen validation scripts

Update `scripts/doctor.mjs` so it checks:

- `.agents/skills/apex-codex-workflow/SKILL.md` exists
- every `.agents/skills/*/SKILL.md` has `name` and `description`
- no duplicate skill names
- `skills/` is absent or pointer-only; no duplicate live `SKILL.md`
- `.codex/agents/*.toml` files parse and include required fields
- reviewer/explorer agents are read-only
- `.codex/config.toml` has safe keys and no deprecated/forbidden keys
- `.codex-home/`, `.cache/`, `.tmp/`, `.env*`, `auth.json`, and session logs are ignored
- `AGENTS.md` is concise and references the canonical paths

Update `scripts/smoke.mjs` so it runs with no API keys and validates:

- legacy final benchmark if present
- secret scan
- path check
- clean-copy clone/copy check
- current canonical skill and agent paths
- required docs and reports
- optional tools skipped cleanly when absent

Update `scripts/secret-scan.mjs` so it catches:

- OpenAI keys, GitHub tokens, npm tokens, SSH/private keys
- `.env*` paths
- `auth.json`
- committed `.codex-home/` files
- repo `.env` or docs/scripts that set `CODEX_HOME` unsafely
- hardcoded Kevin machine paths outside allowed historical docs

Update `codex-upgrade/benchmarks/run-smoke.mjs` if needed so it points at new canonical paths.

### E. Update docs and reports

Update or create:

- `README.md`: clean clone, bootstrap, doctor, smoke, portable launch, update, rollback
- `AGENTS.md`: lean repo rules, new paths, subagent policy, validation commands
- `docs/codex/current-behavior.md`: verified current Codex behavior summary
- `docs/codex/operating-layers.md`: repo-local vs portable-home vs machine-local
- `docs/codex/optional-integrations.md`: MCP/hooks/rules/plugins staged, not active
- `docs/codex/evals.md`: no-key checks and optional Promptfoo layer
- `docs/codex/goal-contract.md`: how future `/goal` runs should behave
- `PORTABILITY_REPORT.md`: final clone-anywhere status
- `CODEX_STACK_REPORT.md`: final architecture and decisions
- `codex-upgrade/research-synthesis.md`: concise synthesis of research conclusions and rejected ideas

Do not bloat `AGENTS.md`. It should route Codex to skills/docs, not embed the whole operating manual.

### F. Optional integrations policy

Do not activate these by default:

- OpenAI Docs MCP
- Context7 MCP
- GitHub MCP
- Codex Security plugin
- repo-local hooks
- plugin marketplace
- broad network proxy/domain access
- permission-profile migration

Instead, document them in `docs/codex/optional-integrations.md` with:

- decision: staged/deferred/rejected
- risk
- exact future config snippet, if safe
- approval requirement
- rollback

Rules are allowed only if you can validate syntax locally and keep them narrow. Preferred v3 behavior: create a staged example or docs snippet first; add active `.codex/rules/` only if it does not break no-key validation and the command behavior is clearly useful.

---

## 5. Required validation ladder

Run these before calling the mission complete:

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/secret-scan.mjs
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

Also run, when applicable:

```bash
node scripts/secret-scan.mjs --staged
npm run doctor
npm run smoke
```

Promptfoo is optional and must be API-key gated. Do not make Promptfoo required for the no-key baseline.

If a command cannot run because the tool is missing, make the script skip gracefully only if the tool is optional. Required tools for validation are Git, Node 20+, and local file access. Codex itself may be warned about in CI but should be required for a real local setup.

---

## 6. Git and push discipline

Before staging:

```bash
git rev-parse --show-toplevel
git status --short
node scripts/secret-scan.mjs
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
```

Stage only intended files. Do not use broad `git add .` unless you have inspected status and ignored generated state.

Commit with a focused message such as:

```bash
git commit -m "feat: evolve Apex Codex OS v3 discovery and validation"
```

Push only if the configured remote is private. If privacy cannot be verified or no remote exists, do not create a public repo. Write or update `PUSH_INSTRUCTIONS.md` with exact private push steps.

---

## 7. Done means done

The mission is complete only when:

1. Canonical skill discovery path exists under `.agents/skills/`.
2. No duplicate live skill names remain.
3. Project agents exist under `.codex/agents/` and are read-only unless explicitly justified.
4. `.codex/config.toml` uses current safe keys and includes `[agents]` caps.
5. `AGENTS.md`, `README.md`, docs, reports, scripts, and workflows point to the new canonical paths.
6. No-key validation passes.
7. Secret scan passes.
8. Clean-copy portability passes or a specific blocker is documented.
9. Optional integrations are staged, not silently activated.
10. Git commit exists or `PUSH_INSTRUCTIONS.md` explains why not.
11. Final report includes changed files, validation output, skipped checks, risks, rollback, branch, commit SHA, remote/private status, and Kevin's next step.

---

## 8. Final response format

Return:

1. What changed
2. Files changed
3. Validation run and results
4. Skipped checks and why
5. Risks and mitigations
6. Rollback steps
7. Branch and commit SHA
8. Remote/private status
9. One next step for Kevin

Keep it practical, direct, and receipt-based.
