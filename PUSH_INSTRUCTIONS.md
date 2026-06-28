# Push Instructions

Push was not completed automatically because this repo has no configured remote, `gh` is not installed, and no GitHub token is present in the shell environment.

Do not create a public repository for this project.

## Option A: GitHub CLI

Install and authenticate `gh`, then run from the isolated repo root:

```bash
gh auth login
gh repo create apex-codex-os --private --source=. --remote=origin --push
```

If you want a branch and PR instead:

```bash
git checkout codex/apex-os-v2-portable
gh repo create apex-codex-os --private --source=. --remote=origin
git push -u origin codex/apex-os-v2-portable
gh pr create --title "Make Apex Codex OS portable" --body-file PORTABILITY_REPORT.md
```

## Option B: Existing Private Remote

Create a private GitHub repo in the browser, then run:

```bash
git remote add origin <PRIVATE_REPO_URL>
git push -u origin codex/apex-os-v2-portable
```

## Verify After Push

```bash
git remote -v
git ls-remote --heads origin
node scripts/doctor.mjs
node scripts/smoke.mjs
```

Then clone into a new directory and run:

```bash
git clone <PRIVATE_REPO_URL> apex-codex-os
cd apex-codex-os
./scripts/bootstrap.sh --check
node scripts/doctor.mjs
node scripts/smoke.mjs
./scripts/codex-portable.sh
```
