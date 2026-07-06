# macOS And Linux Portable Setup

## Check Tools

```bash
./scripts/bootstrap.sh --check
```

If ignored `.codex-home/` template-managed files are stale:

```bash
./scripts/bootstrap.sh --check --refresh
```

Refresh writes a backup before replacing changed template-managed files.

Required tools:

- Git
- Node.js
- npm
- Codex CLI

Recommended tools:

- ripgrep
- uv
- GitHub CLI

## Validate

```bash
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
```

## Launch Portable Codex

```bash
./scripts/codex-portable.sh
```

Pass normal Codex arguments after the script name:

```bash
./scripts/codex-portable.sh --help
```

## Cleanup

```bash
node scripts/clean-generated.mjs
```
