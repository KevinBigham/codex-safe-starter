# V2 Portability Findings

Captured: 2026-06-28

## What Changed From V1

- The bundle is moved into an isolated Git repository path.
- Root `MISSION.md` is the v2 mission contract.
- Root `README.md` gives clone-anywhere commands.
- Project-local config includes the required goals feature toggle.
- Bootstrap, doctor, smoke, secret-scan, clean, and portable Codex launcher scripts were added.
- GitHub Actions smoke and optional Promptfoo workflows were added.
- Portable `CODEX_HOME` templates were added under `.codex-home-template/`.
- Promptfoo remains staged and conditional rather than globally installed.
- A local skill source was added without installing it globally.

## Preserved From V1

- Lean stack.
- No global config edits.
- No unknown installers.
- No secrets touched.
- Durable `AGENTS.md` and docs.
- Security review and explicit skip/defer decisions.
- No-dependency smoke validation.

## Portability Decisions

| Decision | Rationale |
|---|---|
| Isolated repo under a project directory | Avoids broad parent Git roots and accidental staging. |
| `.codex-home/` ignored | Keeps machine-local Codex state out of Git. |
| Bootstrap checks only | Avoids silent global installs. |
| CI allows missing Codex CLI | GitHub-hosted runners are not expected to have authenticated Codex. Local doctor remains stricter. |
| Promptfoo workflow conditional | Avoids requiring provider secrets for normal CI. |
| Local skill source only | Preserves workflow portability without global skill mutation. |

## Remaining Approval Gates

- Creating or pushing to a remote requires a private configured remote or authenticated GitHub CLI/API path.
- Any global Codex config hardening remains proposal-only.
- Installing Promptfoo or optional CLI tools requires security review and approval.
