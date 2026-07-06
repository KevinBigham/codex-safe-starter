# Public Quickstart

## Clone

```bash
git clone https://github.com/KevinBigham/codex-safe-starter.git codex-safe-starter
cd codex-safe-starter
```

## Check Setup

```bash
./scripts/bootstrap.sh --check
node scripts/selftest.mjs
node scripts/smoke.mjs
```

Expected result:

```text
Final smoke test passed.
journey bundle passed: 89 source files, codex-safe-starter@1.1.0
secret scan passed.
path check passed.
clean-copy portability passed.
smoke passed.
```

## Use Portable Codex Home

```bash
./scripts/codex-portable.sh
```

This sets `CODEX_HOME` to ignored `.codex-home/` for this repo only.

Codex will ask whether to trust the folder. Say yes only after you inspect the repo. Project-level `.codex/config.toml`, skills, and agents are ignored until the repo is trusted.

## Inspect The Operating Layer

```bash
find .agents .codex docs/codex scripts -maxdepth 3 -type f | sort
```

## Customize Safely

Start with docs and staged examples. Activate MCP, hooks, rules, plugins, or provider-backed evals only after you understand the required credentials and rollback path.
