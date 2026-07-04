# GitHub Guide

## Private By Default

All GitHub operations for this repo default to private. Never create a public repo for this bundle.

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
git add README.md MISSION.md AGENTS.md CODEX_STACK_REPORT.md PORTABILITY_REPORT.md PUSH_INSTRUCTIONS.md .gitignore package.json promptfooconfig.yaml .agents .codex .codex-home-template .github codex-upgrade docs scripts skills APEX_CODEX_OS_V3_MISSION.md APEX_CODEX_OS_V3_GOAL_PROMPT.md
```

Do not run broad Git commands from a parent directory.

## Commit

```bash
git commit -m "feat: evolve Apex Codex OS v3 discovery and validation"
```

## Push To Existing Private Remote

```bash
git remote -v
git checkout -b codex/apex-os-v3-discovery || git checkout codex/apex-os-v3-discovery
git push -u origin codex/apex-os-v3-discovery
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
gh pr create --title "Evolve Apex Codex OS v3 discovery and validation" --body-file PORTABILITY_REPORT.md
```

If this is a new private repo, a PR is optional.
