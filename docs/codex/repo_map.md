# Repo Map

## Root

- `README.md`: clone-anywhere quickstart.
- `MISSION.md`: v2 mission contract.
- `AGENTS.md`: concise Codex working agreement.
- `.gitignore`: protects local runtime state, secrets, generated caches, and archives.
- `package.json`: script aliases only; no production dependencies.
- `CODEX_STACK_REPORT.md`: stack history and validation report.
- `PORTABILITY_REPORT.md`: final portability report after commit/push.

## Codex Configuration

- `.codex/config.toml`: safe project-local defaults.
- `.codex/README.md`: what belongs in project config and what stays out.
- `.codex-home-template/`: optional ignored portable `CODEX_HOME` starter copied into `.codex-home/`.

## Scripts

- `scripts/bootstrap.sh`: dry-run setup check and local runtime directory/template creation.
- `scripts/bootstrap.ps1`: PowerShell equivalent.
- `scripts/codex-portable.sh`: launches Codex with `CODEX_HOME=<repo>/.codex-home`.
- `scripts/codex-portable.ps1`: PowerShell equivalent.
- `scripts/doctor.mjs`: prerequisite, layout, Git, config, and portability diagnostics.
- `scripts/smoke.mjs`: full local validation and clean-copy portability check.
- `scripts/secret-scan.mjs`: conservative secret marker scan.
- `scripts/clean-generated.mjs`: removes ignored generated runtime/cache directories.

## Durable Guidance

- `docs/codex/PLANS.md`: plan template.
- `docs/codex/CODEX_PLAYBOOK.md`: daily Codex loop.
- `docs/codex/code_review.md`: findings-first review checklist.
- `docs/codex/testing.md`: verification ladder.
- `docs/codex/portability.md`: clone/setup/use details.
- `docs/codex/security.md`: secret, install, MCP, and config rules.
- `docs/codex/github.md`: commit, push, PR, and private repo rules.

## Upgrade Evidence

- `codex-upgrade/Baseline.md`: portable baseline summary.
- `codex-upgrade/SECURITY_REVIEW.md`: install/security decisions.
- `codex-upgrade/findings/`: official, shortlist, and v2 portability findings.
- `codex-upgrade/evals/`: staged eval cases and Promptfoo config.
- `codex-upgrade/benchmarks/`: benchmark tasks, smoke record, and results.

## Local Skill Source

- `skills/apex-codex-workflow/`: local skill source for this workflow. It is not installed globally by default.
