# Repo Map

## Root

- `README.md`: clone-anywhere quickstart.
- `MISSION.md`: v3 mission contract.
- `APEX_CODEX_OS_V3_GOAL_PROMPT.md`: archived v3 goal prompt used for this upgrade.
- `AGENTS.md`: concise Codex working agreement.
- `.gitignore`: protects local runtime state, secrets, generated caches, and archives.
- `package.json`: script aliases only; no production dependencies.
- `CODEX_STACK_REPORT.md`: stack history and validation report.
- `PORTABILITY_REPORT.md`: final portability report after commit/push.

## Codex Configuration

- `.codex/config.toml`: safe project-local defaults.
- `.codex/README.md`: what belongs in project config and what stays out.
- `.codex/agents/*.toml`: project-scoped read-only agents for exploration, review, security, portability, eval design, and docs verification.
- `.codex-home-template/`: optional ignored portable `CODEX_HOME` starter copied into `.codex-home/`.
- `.agents/skills/apex-codex-workflow/`: canonical repo-scoped workflow skill.
- `skills/README.md`: pointer only; no duplicate live skill.

## Scripts

- `scripts/bootstrap.sh`: dry-run setup check and local runtime directory/template creation.
- `scripts/bootstrap.ps1`: PowerShell equivalent.
- `scripts/codex-portable.sh`: launches Codex with `CODEX_HOME=<repo>/.codex-home`.
- `scripts/codex-portable.ps1`: PowerShell equivalent.
- `scripts/doctor.mjs`: prerequisite, layout, Git, config, and portability diagnostics.
- `scripts/smoke.mjs`: full local validation and clean-copy portability check.
- `scripts/secret-scan.mjs`: conservative secret marker scan.
- `scripts/selftest.mjs`: temp-dir fixture checks for shared validation helpers.
- `scripts/lib/`: pure helper modules shared by validation scripts.
- `scripts/clean-generated.mjs`: removes ignored generated runtime/cache directories.

## Durable Guidance

- `docs/codex/PLANS.md`: plan template.
- `docs/codex/CODEX_PLAYBOOK.md`: daily Codex loop.
- `docs/codex/code_review.md`: findings-first review checklist.
- `docs/codex/testing.md`: verification ladder.
- `docs/codex/current-behavior.md`: verified current Codex behavior used by v3.
- `docs/codex/operating-layers.md`: repo-local, portable-home, and machine-local boundaries.
- `docs/codex/optional-integrations.md`: staged MCP, hooks, rules, plugins, and permission-profile policy.
- `docs/codex/evals.md`: no-key checks and optional Promptfoo promotion path.
- `docs/codex/goal-contract.md`: future `/goal` execution contract.
- `docs/codex/portability.md`: clone/setup/use details.
- `docs/codex/security.md`: secret, install, MCP, and config rules.
- `docs/codex/github.md`: commit, push, PR, and private repo rules.

## Upgrade Evidence

- `codex-upgrade/Baseline.md`: portable baseline summary.
- `codex-upgrade/SECURITY_REVIEW.md`: install/security decisions.
- `codex-upgrade/research-synthesis.md`: concise v3 synthesis of current docs and rejected/staged ideas.
- `codex-upgrade/findings/`: official, shortlist, and v2 portability findings.
- `codex-upgrade/evals/`: staged eval cases and Promptfoo config.
- `codex-upgrade/benchmarks/`: benchmark tasks, smoke record, and results.
