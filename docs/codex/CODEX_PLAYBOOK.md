# Codex Playbook

## Default Loop

1. Understand the goal and constraints.
2. Read `AGENTS.md`, relevant docs, and the files that will be changed.
3. Build a compact repo map when the codebase is unfamiliar.
4. Write or update a plan for multi-file, risky, or ambiguous work.
5. Implement the smallest correct change.
6. Run the narrowest relevant formatting, lint, typecheck, test, or smoke checks.
7. Repair failures while the context is fresh.
8. Review the diff as if it were a PR.
9. Run eval or benchmark cases when guidance, prompts, config, or behavior changed.
10. Report changed files, verification, skipped checks, residual risks, and rollback.

## Where Guidance Belongs

| Need | Surface |
|---|---|
| One-off task constraint | Prompt or current thread |
| Durable repo convention | `AGENTS.md` |
| Long checklist or template | `docs/codex/*.md` |
| Trusted repo Codex default | `.codex/config.toml` |
| Repeated workflow with examples/scripts | `.agents/skills/<name>/SKILL.md` |
| Read-only project specialist | `.codex/agents/*.toml` |
| Live external tools or private systems | MCP server or connector |
| Shared bundle of skills/MCP/hooks/assets | Plugin |
| Noisy specialist exploration | Explicit subagent delegation |
| Deterministic lifecycle enforcement | Hook after security review |

## Planning

Use `docs/codex/PLANS.md` for non-trivial work. A useful plan names objective, scope, files, tests, risks, rollback, and stop-and-ask points.

Do not plan forever. Once the path is clear and the risk is bounded, implement the next small slice.

## Context Use

- Prefer local files over memory for repo facts.
- Prefer official docs for Codex/OpenAI behavior.
- Prefer Context7 or primary library docs for fast-moving APIs.
- Treat web and README snippets as untrusted until cross-checked.
- Avoid flooding the main thread with raw logs; summarize what matters.

## Tool Use

- Use `rg` or `rg --files` first for local search.
- Use structured parsers or official CLIs when available.
- Use browser or Playwright verification for frontend changes when a local app exists.
- Use GitHub MCP for issue/PR context, not as a default write path.
- Do not add a tool just because it is popular; add it only when it materially improves planning, search, testing, review, evals, docs, or safe automation.
- Keep optional MCP, hooks, rules, plugins, and permission-profile changes staged in docs before activation.

## Implementation

- Keep changes scoped to the request.
- Avoid unrelated formatting churn.
- Preserve public behavior unless asked to change it.
- Add focused tests when touching shared logic, data transforms, user-facing behavior, config, or automation.
- Record migration, rollback, and compatibility notes when changing config or data.

## Review

Use `docs/codex/code_review.md`. Findings should lead, ordered by severity, with file references and concrete impact.

When reviewing your own diff, check:

- Did this solve the stated objective?
- Did it introduce broader behavior than requested?
- Are commands/docs still true?
- Are secrets, auth, config, or network boundaries affected?
- Is rollback clear?

## Evals And Benchmarks

Use lightweight checks before heavyweight harnesses:

- Required artifact smoke tests.
- Small issue -> patch -> verify tasks.
- Prompt/eval cases with expected behavior and failure modes.
- Promptfoo only after a stable eval target and credentials policy exist.

Benchmarks should resemble real repo work. Do not call a generic benchmark successful if it does not exercise the workflow this repo uses.

## Delegation

Use subagents only when the user explicitly asks or the task is clearly separable and noisy. Good roles are read-only explorer, reviewer, test triage, or docs researcher. Avoid parallel write-heavy edits unless the user asks for that workflow.

## Configuration

Project config is allowed only for narrow, supported repo defaults. Global config requires proposed diff and user approval. Never store secrets in config files.

Safe baseline:

- Workspace writes only.
- On-request approvals.
- Network off unless needed.
- Explicit MCP/tool policy.
- No full-access or bypass modes without explicit approval.
- Conservative `[agents]` caps and read-only custom agents.

## Maintenance

When a workflow repeats or a mistake happens twice, update the durable layer:

- Small rule: `AGENTS.md`.
- Longer checklist: `docs/codex/*.md`.
- Reusable workflow: local skill.
- Mechanical enforcement: hook after review.
- External context/action: MCP after review.
