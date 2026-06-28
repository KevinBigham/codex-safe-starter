# GitHub Guide

## Private By Default

All GitHub operations for this repo default to private. Never create a public repo for this bundle.

## Before Staging

```bash
git status --short
node scripts/secret-scan.mjs
node scripts/doctor.mjs
node scripts/smoke.mjs
```

## Stage Intentionally

Use scoped staging from the isolated repo root:

```bash
git add README.md MISSION.md AGENTS.md CODEX_STACK_REPORT.md PORTABILITY_REPORT.md .gitignore package.json promptfooconfig.yaml .codex .codex-home-template .github codex-upgrade docs scripts skills
```

Do not run broad Git commands from a parent directory.

## Commit

```bash
git commit -m "feat: make Apex Codex OS portable"
```

## Push To Existing Private Remote

```bash
git remote -v
git checkout -b codex/apex-os-v2-portable || git checkout codex/apex-os-v2-portable
git push -u origin codex/apex-os-v2-portable
```

## Create Private Repo With GitHub CLI

Only if `gh` is installed and authenticated:

```bash
gh auth status
gh repo create apex-codex-os --private --source=. --remote=origin --push
```

## Pull Request

If pushing a branch to an existing repo:

```bash
gh pr create --title "Make Apex Codex OS portable" --body-file PORTABILITY_REPORT.md
```

If this is a new private repo, a PR is optional.
