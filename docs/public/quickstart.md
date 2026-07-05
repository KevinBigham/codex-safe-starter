# Public Quickstart

## Clone

```bash
git clone https://github.com/KevinBigham/codex-safe-starter.git codex-safe-starter
cd codex-safe-starter
```

## Check Setup

```bash
./scripts/bootstrap.sh --check
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
```

Expected result:

```text
doctor passed.
secret scan passed.
smoke passed.
```

## Use Portable Codex Home

```bash
./scripts/codex-portable.sh
```

This sets `CODEX_HOME` to ignored `.codex-home/` for this repo only.

## Inspect The Operating Layer

```bash
find .agents .codex docs/codex scripts -maxdepth 3 -type f | sort
```

## Customize Safely

Start with docs and staged examples. Activate MCP, hooks, rules, plugins, or provider-backed evals only after you understand the required credentials and rollback path.
