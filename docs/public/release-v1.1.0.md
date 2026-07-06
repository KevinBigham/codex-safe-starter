# Codex Safe Starter v1.1.0

This release makes the starter easier to trust before you customize it.

## Highlights

- Shared validation helpers under `scripts/lib/`.
- `scripts/selftest.mjs` proves the validators with temp-dir fixtures.
- `scripts/smoke.mjs` no longer depends on `rsync` and now prints cleaner clean-copy output.
- Secret scanning covers more token markers and extensionless text files.
- Portable-home refresh warns on drift, backs up changed files, and leaves non-template local state alone.
- GitHub Actions now runs the smoke workflow on Linux and Windows.

## Verify

```bash
./scripts/bootstrap.sh --check
node scripts/selftest.mjs
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
```

No API key or package install is required.
