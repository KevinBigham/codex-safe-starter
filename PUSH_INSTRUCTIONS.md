# Publishing Instructions

This file is for template maintainers and people publishing their own copy.

## Public Template Publish

Use a clean repo with no private history:

```bash
git init
git branch -M main
node scripts/secret-scan.mjs
node scripts/smoke.mjs
git add README.md MISSION.md AGENTS.md LICENSE CONTRIBUTING.md SECURITY.md CODEX_STACK_REPORT.md PORTABILITY_REPORT.md .gitignore package.json promptfooconfig.yaml .agents .codex .codex-home-template .github codex-upgrade docs scripts skills
node scripts/secret-scan.mjs --staged
git commit -m "feat: publish Codex Safe Starter"
gh repo create codex-safe-starter --public --source=. --remote=origin --push
```

## Personal Adaptation

If your copy contains personal setup notes, private repo names, client data, secrets, or machine-specific paths, publish it as private or sanitize it first.
