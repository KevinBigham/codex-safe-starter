#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { validateProjectAgents } from "./lib/agent-toml.mjs";
import { copyCleanRepo } from "./lib/copy.mjs";
import { checkHomeAgents, checkTemplateDrift } from "./lib/drift.mjs";
import { exists as fsxExists, read as fsxRead, readJson as fsxReadJson, listFiles as fsxListFiles } from "./lib/fsx.mjs";
import { validateSkillTree } from "./lib/frontmatter.mjs";

const root = process.cwd();
const noCleanCopy = process.argv.includes("--no-clean-copy");
const child = process.env.CODEX_SAFE_SMOKE_CHILD === "1";
const failures = [];
const warnings = [];

function run(label, command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd ?? root,
    encoding: "utf8",
    stdio: options.capture ? ["ignore", "pipe", "pipe"] : "inherit",
    env: { ...process.env, ...(options.env ?? {}) }
  });
  if (result.status !== 0) failures.push(`${label} failed`);
  return result;
}

function readJson(rel) {
  const { value, error } = fsxReadJson(root, rel);
  if (error) {
    failures.push(`${rel} JSON parse failed: ${error.message}`);
    return null;
  }
  return value;
}

function exists(rel) {
  return fsxExists(root, rel);
}

function read(rel) {
  return fsxRead(root, rel);
}

function listFiles(dir) {
  return fsxListFiles(root, dir);
}

function requireIncludes(rel, needle) {
  if (!exists(rel)) {
    failures.push(`cannot inspect missing file: ${rel}`);
    return;
  }
  if (!read(rel).includes(needle)) failures.push(`${rel} missing ${JSON.stringify(needle)}`);
}

function validateCurrentDiscovery() {
  failures.push(...validateSkillTree(root, ".agents/skills").failures);
  for (const rel of listFiles("skills").filter((item) => item.split("/").pop() === "SKILL.md")) {
    failures.push(`legacy live skill remains outside .agents/skills: ${rel}`);
  }
  const expectedAgents = [
    "repo_explorer",
    "code_reviewer",
    "security_reviewer",
    "portability_reviewer",
    "eval_designer",
    "docs_researcher"
  ];
  failures.push(...validateProjectAgents(root, ".codex/agents", expectedAgents, { requireReadOnly: true }).failures);
}

if (exists("codex-upgrade/benchmarks/run-smoke.mjs")) {
  run("legacy benchmark smoke", process.execPath, ["codex-upgrade/benchmarks/run-smoke.mjs", "--final"], {
    env: { CODEX_SAFE_RUN_SMOKE_SKIP_DELEGATE: "1" }
  });
}

validateCurrentDiscovery();

const cases = readJson("codex-upgrade/evals/cases.json");
if (Array.isArray(cases) && cases.length < 10) failures.push(`expected at least 10 eval cases, found ${cases.length}`);

for (const rel of [
  "README.md",
  "kit.md",
  "AGENTS.md",
  ".agents/skills/codex-safe-workflow/SKILL.md",
  ".codex/agents/repo_explorer.toml",
  ".codex/agents/code_reviewer.toml",
  ".codex/agents/security_reviewer.toml",
  ".codex/agents/portability_reviewer.toml",
  ".codex/agents/eval_designer.toml",
  ".codex/agents/docs_researcher.toml",
  "docs/codex/current-behavior.md",
  "docs/codex/operating-layers.md",
  "docs/codex/optional-integrations.md",
  "docs/codex/evals.md",
  "docs/codex/goal-contract.md",
  "docs/codex/testing.md",
  "docs/codex/portability.md",
  "docs/codex/security.md",
  "docs/codex/github.md",
  "docs/public/journey-readme.md",
  "PORTABILITY_REPORT.md",
  "CODEX_STACK_REPORT.md"
]) {
  if (!exists(rel)) failures.push(`missing core doc: ${rel}`);
}

requireIncludes("README.md", ".agents/skills/");
requireIncludes("README.md", ".codex/agents/");
requireIncludes("AGENTS.md", "node scripts/doctor.mjs --ci");
requireIncludes(".codex/config.toml", "[agents]");
requireIncludes(".codex/config.toml", "max_threads = 4");
requireIncludes(".codex/config.toml", "max_depth = 1");
requireIncludes(".codex/README.md", ".codex/agents/");
requireIncludes("kit.md", "schema: kit/1.0");

const journeyBundle = run("journey bundle", process.execPath, ["scripts/journey-bundle.mjs", "--check"], { capture: true });
if (journeyBundle.stdout) process.stdout.write(journeyBundle.stdout);
if (journeyBundle.stderr) process.stderr.write(journeyBundle.stderr);

run("secret scan", process.execPath, ["scripts/secret-scan.mjs"]);
run("portable path check", process.execPath, ["scripts/secret-scan.mjs", "--path-check"]);
warnings.push(...checkTemplateDrift(root, {
  templateDir: ".codex-home-template",
  homeDir: ".codex-home",
  refreshHint: "run bootstrap with --refresh"
}).warnings);
warnings.push(...checkHomeAgents(root, { agentsDir: ".codex-home/agents" }).warnings);

if (!noCleanCopy && !child) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "codex-safe-starter-"));
  const copyRoot = path.join(tmp, "repo");
  try {
    copyCleanRepo(root, copyRoot);
    const result = run("clean-copy smoke", process.execPath, ["scripts/smoke.mjs", "--no-clean-copy"], {
      cwd: copyRoot,
      env: { CODEX_SAFE_SMOKE_CHILD: "1", CODEX_SAFE_ALLOW_MISSING_CODEX: "1" },
      capture: true
    });
    if (result.status === 0) console.log("clean-copy portability passed.");
    else {
      if (result.stdout) process.stdout.write(result.stdout);
      if (result.stderr) process.stderr.write(result.stderr);
    }
  } catch (error) {
    failures.push(`clean-copy portability failed: ${error.message}`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

for (const warning of warnings) console.warn(`warning: ${warning}`);
if (failures.length) {
  console.error("smoke failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("smoke passed.");
