# Push Instructions

This repo has been pushed to the private GitHub repository:

```text
https://github.com/KevinBigham/apex-codex-os
```

Current pushed branch:

```text
codex/apex-os-v3-discovery
```

Keep the instructions below for future recovery or repushes.

Do not create a public repository for this project.

## Option A: GitHub CLI

Install and authenticate `gh`, then run from the isolated repo root:

```bash
gh auth login
gh repo create apex-codex-os --private --source=. --remote=origin --push
```

If you want a branch and PR instead:

```bash
git checkout codex/apex-os-v3-discovery
gh repo create apex-codex-os --private --source=. --remote=origin
git push -u origin codex/apex-os-v3-discovery
gh pr create --title "Evolve Apex Codex OS v3 discovery and validation" --body-file PORTABILITY_REPORT.md
```

## Option B: Existing Private Remote

Create a private GitHub repo in the browser, then run:

```bash
git remote add origin <PRIVATE_REPO_URL>
git push -u origin codex/apex-os-v3-discovery
```

## Verify After Push

```bash
git remote -v
git ls-remote --heads origin
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
node codex-upgrade/benchmarks/run-smoke.mjs --final
```

Then clone into a new directory and run:

```bash
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
./scripts/codex-portable.sh
```
