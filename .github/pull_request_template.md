## Summary

- 

## Safety Check

- [ ] No secrets, auth files, or local runtime state included.
- [ ] No global Codex config, shell profile, hook, MCP, plugin, rule, or permission activation.
- [ ] Optional integrations remain staged or include review and rollback notes.

## Validation

- [ ] `node scripts/secret-scan.mjs`
- [ ] `node scripts/doctor.mjs --ci`
- [ ] `node scripts/smoke.mjs`
- [ ] `node codex-upgrade/benchmarks/run-smoke.mjs --final`
