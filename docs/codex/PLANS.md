# Planning Template

Use this for non-trivial work. Keep the plan short enough to execute.

## Plan

### Objective

State the requested outcome in one sentence.

### Constraints

- User constraints:
- Repo constraints:
- Security constraints:
- Time or scope limits:

### Context To Read

- Files:
- Docs:
- Commands:
- External sources:

### Scope

In scope:

-

Out of scope:

-

### Proposed Changes

| Step | Files or surfaces | Why |
|---|---|---|
| 1 |  |  |
| 2 |  |  |
| 3 |  |  |

### Verification

| Check | Command | Expected result |
|---|---|---|
| Smoke | `node scripts/smoke.mjs` | Required artifacts, canonical skills, project agents, path checks, and clean-copy portability pass. |
| Final benchmark | `node codex-upgrade/benchmarks/run-smoke.mjs --final` | Final reports, v3 paths, and policy text pass. |

### Risks

- Behavior risk:
- Data or compatibility risk:
- Security risk:
- Tooling/config risk:

### Rollback

Describe how to reverse each file/config/dependency change.

### Stop-And-Ask Points

Ask before changing:

- Dependencies or package managers
- Global Codex config or global guidance
- Secrets, auth, deploy, billing, or external services
- User-facing behavior or data compatibility
- Broad network, filesystem, or sandbox permissions

### Completion Report

- Changed:
- Verified:
- Skipped:
- Risks:
- Rollback:
