# Code Review Checklist

Use this for local review, `/review`, or PR-style review.

## Findings First

Lead with bugs, regressions, security issues, missing tests, or broken commands. Order by severity and include file references.

Severity guide:

- P0: data loss, credential leak, destructive action, release blocker.
- P1: likely user-visible bug, security regression, broken core workflow.
- P2: edge-case bug, missing important test, maintainability risk.
- P3: low-risk cleanup or clarity issue.

## Checklist

### Scope

- Does the diff solve the stated request?
- Is anything unrelated changed?
- Are generated or downloaded artifacts intentional?
- Are docs updated when commands, config, or behavior changed?

### Correctness

- Are edge cases handled?
- Are errors surfaced clearly?
- Are async, concurrency, caching, and ordering assumptions valid?
- Are public behavior and compatibility preserved unless intentionally changed?

### Tests

- Is there a focused test or smoke check for the changed behavior?
- Did the relevant command run?
- If not run, is the exact reason recorded?
- Are test fixtures deterministic and minimal?

### Security

- No secrets read, printed, copied, uploaded, or modified.
- No new dependency, installer, hook, MCP server, plugin, or global tool without audit and approval.
- No broad network or filesystem expansion without explicit need.
- No unsafe shell interpolation or destructive command path.
- Auth, tokens, cookies, and local credentials stay out of logs and artifacts.

### Config And Tooling

- Project config uses supported keys.
- Global config changes have a proposed diff and approval.
- Rollback is clear.
- Tool versions are pinned or staged for approval when install is required.

### User Impact

- User-facing wording is truthful and current.
- Error messages and docs match actual behavior.
- Performance and reliability tradeoffs are intentional.

## Review Output Shape

When issues exist:

```md
Findings:
- [P1] Path/to/file:line - Concrete issue and impact.

Open questions:
- ...

Summary:
- ...

Verification:
- ...
```

When no issues are found:

```md
No blocking issues found.

Residual risk:
- ...

Verification:
- ...
```
