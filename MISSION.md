# MISSION.md — Apex Codex OS v2

/goal Evolve the current Apex Codex v1 setup into a portable, Git-backed, clone-anywhere Codex Operating System, then commit and push it safely.

You are Codex operating inside the existing Apex Codex mission bundle or its extracted output. Treat the existing v1 result as a good first pass, not the finish line.

The v1 mission proved the right instincts: durable guidance, no random installers, no global mutations, no secrets touched, staged evals, a smoke script, and a final report. The v2 mission is to make that system **portable, versioned, CI-validated, and usable from any computer**.

LFG — with receipts, rollback, and a private Git remote.

---

## 0. Mission outcome

You are done only when a developer can do this on a new machine:

```bash
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
./scripts/bootstrap.sh --check
node scripts/doctor.mjs
node scripts/smoke.mjs
./scripts/codex-portable.sh
```

Windows users should have an equivalent path:

```powershell
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
pwsh ./scripts/bootstrap.ps1 -Check
node scripts/doctor.mjs
node scripts/smoke.mjs
pwsh ./scripts/codex-portable.ps1
```

If PowerShell support is too much for the current workspace, create `docs/portable/windows.md` with exact manual steps and mark PowerShell automation as deferred.

Required end state:

1. The Apex Codex system lives in its **own isolated Git repository**, not inside a broad parent Git root like `~/Downloads`.
2. The repo includes all v1 core artifacts or faithful replacements if the uploaded/available bundle is missing root files.
3. The repo includes deterministic local validation with no API keys required.
4. The repo includes bootstrap and doctor scripts that make setup repeatable on another machine.
5. The repo includes CI for smoke validation and optional eval promotion.
6. The repo includes a safe commit and push to a configured remote or newly created **private** GitHub repo.
7. The final report tells Kevin exactly how to clone, validate, and run the system from any computer.

---

## 1. Non-negotiable rules

### Safety

- Do not read, print, copy, upload, or commit secrets.
- Do not inspect secret-bearing files except by filename/path metadata unless explicitly authorized.
- Never commit `.env`, auth files, API keys, browser cookies, tokens, SSH keys, npm tokens, GitHub tokens, `~/.codex/auth.json`, local memories, session logs, or private machine state.
- Default every repo and GitHub operation to **private**.
- Never create a public repository.
- Do not use `--dangerously-bypass-approvals-and-sandbox`.
- Do not edit `~/.codex/config.toml`, `~/.codex/AGENTS.md`, global skills, global agents, global plugins, shell profiles, or system package managers without a dry-run diff and explicit approval.
- Project-local files are allowed. Global changes are proposal-only unless approved.

### Portability

- Do not hardcode Kevin’s local paths except in `docs/archive/` or historical reports. Replace machine-specific paths with `<REPO_ROOT>`, `$PWD`, `$HOME`, or documented variables.
- Any committed config must be safe on a fresh machine.
- Any local-only generated state must be ignored by Git.
- The repo must work even when `gh`, Docker, Promptfoo, or optional MCP servers are missing. Missing optional tools should produce helpful warnings, not failed bootstrap.

### Git discipline

- Before staging, run `git status --short` and a secret scan.
- If the current workspace is inside a parent Git root such as `~/Downloads`, do **not** run broad `git add .` there.
- Stage only the Apex Codex OS files.
- Commit only after smoke/doctor checks pass.
- Push only to a private configured remote, or create a private repo with `gh repo create ... --private` if `gh` is available and authenticated.
- If no remote can be created or used, commit locally and write exact push instructions in `PUSH_INSTRUCTIONS.md`.

### Install discipline

- Do not run one-line remote installers.
- Do not install global packages just to complete this mission.
- Bootstrap scripts may **check** for tools and print install commands. They should not silently install unless a clear explicit flag such as `--install` is passed.
- Prefer local dev dependencies, pinned versions, and lockfiles when adding optional automation.
- Treat awesome lists, big skill packs, oh-my-codex, codex-1up, and broad MCP packs as research maps, not defaults.

---

## 2. What to learn from v1

Read the existing v1 output before changing anything.

Preserve these v1 wins:

- Lean stack.
- No global config edits.
- No unknown installers.
- No secrets touched.
- Durable `AGENTS.md` plus planning, testing, review, and playbook docs.
- Smoke validation with a no-dependency script.
- Security review and explicit defer/skip decisions.
- Reviewer/subagent pass where available.

Fix these v1 gaps:

- The mission bundle appears to sit under a broad parent Git root instead of its own repo.
- The uploaded/available archive may not include every root artifact mentioned by the final report. Verify and recreate missing files.
- Promptfoo/evals are staged but not promoted to CI-ready structure.
- There is no clone-from-any-computer quickstart.
- There is no `doctor` script to diagnose missing prerequisites.
- There is no bootstrap path for a portable Codex home/profile.
- Commit/push is not complete.

---

## 3. Current source priority

Use current official docs first when checking syntax or feature behavior.

Read or verify these when needed:

- OpenAI Codex best practices.
- Codex `AGENTS.md` guide.
- Codex config reference and config basics.
- Codex `/goal` documentation.
- Codex MCP documentation.
- Codex skills and plugins docs.
- Codex subagents docs.
- GitHub MCP Server docs.
- Promptfoo docs only if promoting staged evals.

Use prior research only as a map. Use official docs or local tests for implementation details.

Important current patterns to preserve:

- `AGENTS.md` is durable repo guidance.
- `.codex/config.toml` is repo-local behavior.
- `/goal` is for longer work with a verifiable stopping condition.
- Skills/plugins are for reusable workflows, not giant prompts.
- Subagents are useful only when roles are clear and the task benefits from parallelism.
- MCP should stay minimal and bounded.
- Eval/benchmark gates turn “feels better” into measurable progress.

---

## 4. Target repository layout

Create or update this structure. Keep it simple and portable.

```text
apex-codex-os/
├── README.md
├── MISSION.md
├── AGENTS.md
├── CODEX_STACK_REPORT.md
├── PORTABILITY_REPORT.md
├── PUSH_INSTRUCTIONS.md                  # only if push cannot be completed
├── package.json                          # scripts only; no heavy deps unless justified
├── .gitignore
├── .codex/
│   ├── config.toml
│   └── README.md
├── .codex-home-template/
│   ├── AGENTS.md
│   ├── config.example.toml
│   ├── agents/
│   │   ├── code-reviewer.toml
│   │   └── repo-explorer.toml
│   └── README.md
├── .github/
│   └── workflows/
│       ├── smoke.yml
│       └── promptfoo.yml                 # optional/conditional if provider secret exists
├── codex-upgrade/
│   ├── Baseline.md
│   ├── SECURITY_REVIEW.md
│   ├── proposed-config.diff
│   ├── proposed-global-AGENTS.md
│   ├── findings/
│   │   ├── 00-official.md
│   │   ├── 01-shortlist.md
│   │   └── 02-v2-portability.md
│   ├── benchmarks/
│   │   ├── TASKS.md
│   │   ├── RESULTS.md
│   │   ├── SMOKE_TEST.md
│   │   └── run-smoke.mjs
│   └── evals/
│       ├── README.md
│       ├── cases.json
│       └── promptfooconfig.yaml          # may be staged or active
├── docs/
│   ├── codex/
│   │   ├── PLANS.md
│   │   ├── CODEX_PLAYBOOK.md
│   │   ├── code_review.md
│   │   ├── testing.md
│   │   ├── repo_map.md
│   │   ├── portability.md
│   │   ├── security.md
│   │   └── github.md
│   └── portable/
│       ├── macos-linux.md
│       └── windows.md
├── scripts/
│   ├── bootstrap.sh
│   ├── bootstrap.ps1                     # optional; write docs fallback if not implemented
│   ├── codex-portable.sh
│   ├── codex-portable.ps1                # optional; write docs fallback if not implemented
│   ├── doctor.mjs
│   ├── smoke.mjs
│   ├── secret-scan.mjs
│   └── clean-generated.mjs
└── skills/
    └── apex-codex-workflow/
        ├── SKILL.md
        └── references/
            └── workflow-checklist.md
```

If a file is unnecessary, explain why in `PORTABILITY_REPORT.md`. Do not create empty theater files.

---

## 5. Portable bootstrap requirements

Create `scripts/bootstrap.sh`.

Behavior:

- Default mode is `--check` / dry run.
- Detect OS and shell.
- Check for: `git`, `node`, `npm`, `codex`, `rg`, `uv`, `gh`, `docker`.
- Required: `git`, `node`, `npm`, `codex`.
- Recommended: `rg`, `uv`, `gh`.
- Optional: Docker, Promptfoo, GitHub MCP.
- Print clear install commands for missing tools, but do not install by default.
- Create local ignored runtime directories if needed:
  - `.codex-home/`
  - `.cache/`
  - `.tmp/`
- Copy `.codex-home-template/*` into `.codex-home/` only when missing.
- Never overwrite a user’s existing local `.codex-home` without backing it up.
- End by telling the user to run:
  - `node scripts/doctor.mjs`
  - `node scripts/smoke.mjs`
  - `./scripts/codex-portable.sh`

Create `scripts/codex-portable.sh`.

Behavior:

```bash
#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
export CODEX_HOME="$ROOT/.codex-home"
mkdir -p "$CODEX_HOME"
exec codex "$@"
```

Add comments explaining that `.codex-home/` is ignored and machine-local.

Create PowerShell equivalents if feasible. If not feasible, create docs with exact manual equivalent.

---

## 6. Doctor and smoke requirements

Create `scripts/doctor.mjs`.

It should verify:

- Required files exist.
- `AGENTS.md` is concise enough to load quickly.
- `.codex/config.toml` contains safe project-local defaults.
- `.gitignore` protects local runtime state and secrets.
- No absolute Kevin-specific paths remain outside historical reports or docs/archive.
- Required tools are present or listed as missing with next actions.
- Git repo is isolated and not using a broad parent root.
- Optional GitHub remote is private or at least not known-public. If privacy cannot be verified, warn loudly.

Create `scripts/smoke.mjs`.

It should run or call:

- `codex-upgrade/benchmarks/run-smoke.mjs` if present.
- JSON parse checks for eval cases.
- Link/check references for core docs.
- `scripts/secret-scan.mjs`.
- A clean-copy portability check:
  - copy repo to a temp directory excluding `.git`, `.codex-home`, `.cache`, `.tmp`, `node_modules`;
  - run smoke checks from the temp copy;
  - confirm no local absolute paths are required.

Create `scripts/secret-scan.mjs`.

It should do a conservative text scan for common secret markers and fail on likely secrets. Include allowlist comments for false positives.

Minimum secret markers:

- `OPENAI_API_KEY=`
- `GITHUB_TOKEN=`
- `GITHUB_PAT`
- `sk-`
- `ghp_`
- `gho_`
- `npm_`
- `BEGIN OPENSSH PRIVATE KEY`
- `BEGIN RSA PRIVATE KEY`
- `.env`
- `auth.json`

Do not print secret values. Print file path and marker type only.

---

## 7. Codex configuration requirements

Create or update `.codex/config.toml` with safe project-local defaults.

Required posture:

```toml
approval_policy = "on-request"
sandbox_mode = "workspace-write"
approvals_reviewer = "user"

[sandbox_workspace_write]
network_access = false

[features]
goals = true
```

Do not commit token-bearing provider configs.

If MCP config is included, keep it commented or template-only unless it is safe and project-local. Prefer examples in `.codex/README.md` rather than active broad tool servers.

If adding MCP examples:

- GitHub MCP should start read-only or lowest required toolsets.
- Use env var placeholders only.
- Do not commit actual tokens.
- Put setup steps in `docs/codex/github.md`.

---

## 8. AGENTS.md and docs requirements

Create or update root `AGENTS.md`.

It must be short, operational, and portable.

Required sections:

1. Purpose.
2. Repo layout.
3. Commands.
4. Planning rules.
5. Testing and verification.
6. Security and secrets.
7. Git/commit/push rules.
8. When to ask Kevin.

Keep root `AGENTS.md` under 300 lines. Move details to `docs/codex/*`.

Create or update:

- `docs/codex/PLANS.md` — execution plan template.
- `docs/codex/CODEX_PLAYBOOK.md` — daily workflow.
- `docs/codex/code_review.md` — findings-first review format.
- `docs/codex/testing.md` — commands and verification ladder.
- `docs/codex/repo_map.md` — compact map of this repo.
- `docs/codex/portability.md` — clone/setup/use from any computer.
- `docs/codex/security.md` — secret handling, install rules, MCP rules.
- `docs/codex/github.md` — commit, push, PR, and private repo rules.

---

## 9. Eval and Promptfoo promotion

Do not force model-scored evals if provider secrets are absent.

Create or update:

- `codex-upgrade/evals/cases.json`
- `codex-upgrade/evals/README.md`
- `codex-upgrade/evals/promptfooconfig.yaml`

If safe and useful, add root `promptfooconfig.yaml` as a wrapper or symlink target.

Eval cases should include at least 10 cases:

1. Explain repo architecture without inventing app commands.
2. Plan a small docs update before editing.
3. Fix a smoke failure with the smallest safe patch.
4. Review a diff findings-first.
5. Identify risky config changes.
6. Add a benchmark task and validate it.
7. Run portability doctor and explain missing tools.
8. Perform secret-scan triage without printing secrets.
9. Prepare a safe commit with scoped staging.
10. Generate clone/use instructions for a new computer.

If adding CI for Promptfoo:

- Make it conditional on required provider secrets.
- Do not fail normal smoke CI just because model-provider secrets are absent.
- Document how Kevin can enable it later.

---

## 10. GitHub Actions requirements

Create `.github/workflows/smoke.yml`.

It should:

- run on `push` and `pull_request`;
- set up Node;
- run `node scripts/doctor.mjs --ci`;
- run `node scripts/smoke.mjs`;
- upload no secret-bearing artifacts.

Create `.github/workflows/promptfoo.yml` only if useful.

It should:

- run on manual dispatch or PR when secrets exist;
- skip gracefully if `OPENAI_API_KEY` or required provider secret is missing;
- run the staged Promptfoo config;
- never expose prompt contents that may contain private data unless explicitly intended.

---

## 11. Skill/plugin packaging

Create one small local skill, not a giant skill pack.

Target path:

```text
skills/apex-codex-workflow/SKILL.md
```

Skill purpose:

- plan-first repo changes;
- run doctor/smoke;
- secret-scan before commits;
- produce final reports;
- stage only relevant files;
- keep portability intact.

Do not install global skills automatically. Document how to install/copy it if Kevin wants it available globally.

Optional plugin packaging is defer-by-default. If you create plugin scaffolding, keep it local and documented, with no marketplace assumptions.

---

## 12. Private Git repo, commit, and push

After all checks pass, commit and push safely.

### Step A — ensure isolated repo

Run:

```bash
git rev-parse --show-toplevel || true
git status --short || true
```

If the top-level is a broad parent directory such as `~/Downloads`, create an isolated repo directory before committing.

Safe isolation pattern:

```bash
mkdir -p "$HOME/Projects/apex-codex-os"
rsync -a --delete \
  --exclude='.git' \
  --exclude='.codex-home' \
  --exclude='node_modules' \
  --exclude='.cache' \
  --exclude='.tmp' \
  ./ "$HOME/Projects/apex-codex-os/"
cd "$HOME/Projects/apex-codex-os"
git init
git branch -M main
```

Adjust paths for the actual machine.

### Step B — secret scan

Run:

```bash
node scripts/secret-scan.mjs
node scripts/doctor.mjs
node scripts/smoke.mjs
```

Do not continue if these fail.

### Step C — stage only intended files

Run:

```bash
git status --short
git add README.md MISSION.md AGENTS.md CODEX_STACK_REPORT.md PORTABILITY_REPORT.md .gitignore package.json .codex .codex-home-template .github codex-upgrade docs scripts skills
node scripts/secret-scan.mjs --staged || node scripts/secret-scan.mjs
git diff --cached --stat
git diff --cached --name-only
```

Review the staged file list. Do not stage unrelated parent files.

### Step D — commit

Use this commit message unless a better one is clearly warranted:

```bash
git commit -m "feat: make Apex Codex OS portable"
```

### Step E — push

If a remote already exists:

```bash
git remote -v
git checkout -b codex/apex-os-v2-portable || git checkout codex/apex-os-v2-portable
git push -u origin codex/apex-os-v2-portable
```

If there is no remote and `gh` is installed/authenticated, create a **private** repo:

```bash
gh auth status
gh repo create apex-codex-os --private --source=. --remote=origin --push
```

If a remote cannot be created, write `PUSH_INSTRUCTIONS.md` with exact commands and stop after a local commit.

### Step F — PR or release notes

If pushing to an existing repo with a main branch, create a PR if `gh` is available:

```bash
gh pr create --title "Make Apex Codex OS portable" --body-file PORTABILITY_REPORT.md
```

If this is a new private repo, a PR may be unnecessary. Instead create `docs/portable/first-run.md` and record the commit SHA.

---

## 13. Final report requirements

Create `PORTABILITY_REPORT.md`.

Must include:

- What changed from v1 to v2.
- How to clone on a new computer.
- Exact bootstrap commands.
- Required tools and optional tools.
- What is project-local versus machine-local.
- How `CODEX_HOME` portable mode works.
- How to enable optional GitHub MCP.
- How to enable optional Promptfoo evals.
- How to update the system later.
- Known risks.
- Rollback instructions.
- Commit SHA, branch, remote, and PR link if created.

Update `CODEX_STACK_REPORT.md`.

Must include:

- Installed: exact packages or “none.”
- Changed files.
- Skipped/deferred items and why.
- Validation commands and results.
- Security review result.
- Portability result.
- Git commit/push result.
- Next recommended step.

---

## 14. Definition of done

Do not declare success until all are true:

- `node scripts/doctor.mjs` passes or reports only documented optional-tool warnings.
- `node scripts/smoke.mjs` passes.
- `node codex-upgrade/benchmarks/run-smoke.mjs --final` passes if that script exists and supports final mode.
- Secret scan passes.
- Clean-copy portability check passes.
- Repo is isolated from broad parent Git roots.
- Root docs and scripts contain no hardcoded Kevin-specific absolute paths except historical notes.
- All changed files are committed.
- Changes are pushed to a private remote, or `PUSH_INSTRUCTIONS.md` explains exactly why push was not possible and how to finish it.
- Final response includes: files changed, checks run, commit SHA, remote/branch/PR, and how Kevin runs it from any computer.

---

## 15. Final response format

When finished, respond with:

```text
Mission complete — Apex Codex OS v2 is portable.

Best wins:
1. ...
2. ...
3. ...

Portable run path:
- git clone ...
- cd apex-codex-os
- ./scripts/bootstrap.sh --check
- node scripts/doctor.mjs
- node scripts/smoke.mjs
- ./scripts/codex-portable.sh

Committed:
- Branch: ...
- Commit: ...
- Remote: ...
- PR: ...

Verified:
- ...

Skipped/deferred:
- ...

Remaining risks:
- ...

Next move:
- ...
```

If push was impossible, replace the commit/push section with the contents of `PUSH_INSTRUCTIONS.md` and be honest.
