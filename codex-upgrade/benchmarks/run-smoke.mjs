#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const finalMode = process.argv.includes("--final");
const failures = [];

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

function exists(rel) {
  return fs.existsSync(path.join(root, rel));
}

function requireFile(rel) {
  if (!exists(rel)) failures.push(`missing required file: ${rel}`);
}

function requireIncludes(rel, needle) {
  if (!exists(rel)) {
    failures.push(`cannot inspect missing file: ${rel}`);
    return;
  }
  const text = read(rel);
  if (!text.includes(needle)) failures.push(`${rel} does not include ${JSON.stringify(needle)}`);
}

const requiredFiles = [
  "README.md",
  "MISSION.md",
  "AGENTS.md",
  ".codex/config.toml",
  ".codex/README.md",
  ".codex-home-template/README.md",
  "codex-upgrade/Baseline.md",
  "codex-upgrade/findings/00-official.md",
  "codex-upgrade/findings/01-shortlist.md",
  "codex-upgrade/findings/02-v2-portability.md",
  "codex-upgrade/SECURITY_REVIEW.md",
  "codex-upgrade/proposed-config.diff",
  "codex-upgrade/evals/README.md",
  "codex-upgrade/evals/cases.json",
  "codex-upgrade/evals/promptfooconfig.yaml",
  "codex-upgrade/benchmarks/TASKS.md",
  "codex-upgrade/benchmarks/run-smoke.mjs",
  "docs/codex/PLANS.md",
  "docs/codex/CODEX_PLAYBOOK.md",
  "docs/codex/code_review.md",
  "docs/codex/testing.md",
  "docs/codex/repo_map.md",
  "docs/codex/portability.md",
  "docs/codex/security.md",
  "docs/codex/github.md",
  "scripts/bootstrap.sh",
  "scripts/doctor.mjs",
  "scripts/smoke.mjs",
  "scripts/secret-scan.mjs",
  "skills/apex-codex-workflow/SKILL.md"
];

for (const rel of requiredFiles) requireFile(rel);

if (exists("AGENTS.md")) {
  const lines = read("AGENTS.md").trimEnd().split(/\r?\n/).length;
  if (lines > 300) failures.push(`AGENTS.md has ${lines} lines; expected <= 300`);
  requireIncludes("AGENTS.md", "Do not edit global Codex config");
  requireIncludes("AGENTS.md", "node codex-upgrade/benchmarks/run-smoke.mjs");
}

if (exists(".codex/config.toml")) {
  const config = read(".codex/config.toml");
  const mustHave = [
    'sandbox_mode = "workspace-write"',
    'approval_policy = "on-request"',
    'approvals_reviewer = "user"',
    "network_access = false",
    "[features]",
    "goals = true"
  ];
  for (const marker of mustHave) {
    if (!config.includes(marker)) failures.push(`.codex/config.toml missing ${marker}`);
  }
  const forbidden = [
    "openai_base_url",
    "chatgpt_base_url",
    "model_provider",
    "model_providers",
    "experimental_bearer_token",
    "bearer_token",
    "env_key",
    "[otel]"
  ];
  for (const marker of forbidden) {
    if (config.includes(marker)) failures.push(`.codex/config.toml contains forbidden key marker ${marker}`);
  }
}

requireIncludes("codex-upgrade/SECURITY_REVIEW.md", "No new third-party artifact was installed");
requireIncludes("codex-upgrade/findings/01-shortlist.md", "No new global third-party tools should be installed");
requireIncludes("docs/codex/testing.md", "node scripts/smoke.mjs");
requireIncludes("docs/codex/code_review.md", "Findings First");

if (exists("codex-upgrade/evals/cases.json")) {
  try {
    const cases = JSON.parse(read("codex-upgrade/evals/cases.json"));
    if (!Array.isArray(cases)) failures.push("eval cases file is not an array");
    if (Array.isArray(cases) && cases.length < 10) failures.push(`expected at least 10 eval cases, found ${cases.length}`);
    for (const item of Array.isArray(cases) ? cases : []) {
      for (const key of ["id", "prompt", "expected_behavior", "rubric", "verify_commands", "known_failure_modes", "notes_for_guidance"]) {
        if (!(key in item)) failures.push(`eval case ${item.id ?? "<unknown>"} missing key ${key}`);
      }
    }
  } catch (error) {
    failures.push(`eval cases JSON parse failed: ${error.message}`);
  }
}

if (finalMode) {
  requireFile("CODEX_STACK_REPORT.md");
  requireFile("PORTABILITY_REPORT.md");
  requireFile("codex-upgrade/benchmarks/SMOKE_TEST.md");
  requireFile("codex-upgrade/benchmarks/RESULTS.md");
  for (const marker of ["Installed", "Skipped", "Verified", "Rollback", "Risks"]) {
    requireIncludes("CODEX_STACK_REPORT.md", marker);
  }
}

if (failures.length) {
  console.error("Smoke test failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(finalMode ? "Final smoke test passed." : "Smoke test passed.");
