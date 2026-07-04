# GitHub Guide

## Public Template, Private Adaptations

This repository is safe to publish only after sanitization. Personal adaptations that contain machine notes, client details, private repo names, or credentials should stay private.

## Before Staging

```bash
git status --short
node scripts/secret-scan.mjs
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

## Stage Intentionally

Use scoped staging from the isolated repo root:

```bash
git add README.md MISSION.md AGENTS.md LICENSE CONTRIBUTING.md SECURITY.md CODEX_STACK_REPORT.md PORTABILITY_REPORT.md PUSH_INSTRUCTIONS.md .gitignore package.json promptfooconfig.yaml .agents .codex .codex-home-template .github codex-upgrade docs scripts skills
```

Do not run broad Git commands from a parent directory.

## Commit

```bash
git commit -m "feat: publish Codex Safe Starter"
```

## Push To Existing Remote

```bash
git remote -v
git branch -M main
git push -u origin main
```

## Create Public Template Repo With GitHub CLI

Only if `gh` is installed and authenticated:

```bash
gh auth status
gh repo create codex-safe-starter --public --source=. --remote=origin --push
```

Use `--private` instead if your copy contains personal or non-public material.

## Pull Request

If pushing a branch to an existing repo:

```bash
gh pr create --title "Improve Codex Safe Starter" --body-file PORTABILITY_REPORT.md
```

If this is a new public template repo, a PR is optional.
