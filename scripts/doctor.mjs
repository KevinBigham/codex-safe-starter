#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const ci = process.argv.includes("--ci") || process.env.CI === "true";
const allowMissingCodex = process.env.APEX_CODEX_ALLOW_MISSING_CODEX === "1";
const failures = [];
const warnings = [];

function exists(rel) {
  return fs.existsSync(path.join(root, rel));
}

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

function checkFile(rel) {
  if (!exists(rel)) failures.push(`missing required file: ${rel}`);
}

function command(name) {
  const result = spawnSync(name, ["--version"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  return result.status === 0;
}

function git(args) {
  return spawnSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}

const requiredFiles = [
  "README.md",
  "MISSION.md",
  "AGENTS.md",
  "CODEX_STACK_REPORT.md",
  "package.json",
  ".gitignore",
  ".codex/config.toml",
  ".codex/README.md",
  ".codex-home-template/README.md",
  ".github/workflows/smoke.yml",
  ".github/workflows/promptfoo.yml",
  "codex-upgrade/Baseline.md",
  "codex-upgrade/SECURITY_REVIEW.md",
  "codex-upgrade/findings/00-official.md",
  "codex-upgrade/findings/01-shortlist.md",
  "codex-upgrade/findings/02-v2-portability.md",
  "codex-upgrade/evals/cases.json",
  "codex-upgrade/evals/promptfooconfig.yaml",
  "docs/codex/repo_map.md",
  "docs/codex/portability.md",
  "docs/codex/security.md",
  "docs/codex/github.md",
  "scripts/bootstrap.sh",
  "scripts/bootstrap.ps1",
  "scripts/codex-portable.sh",
  "scripts/codex-portable.ps1",
  "scripts/doctor.mjs",
  "scripts/smoke.mjs",
  "scripts/secret-scan.mjs",
  "scripts/clean-generated.mjs",
  "skills/apex-codex-workflow/SKILL.md"
];

for (const rel of requiredFiles) checkFile(rel);

if (exists("AGENTS.md")) {
  const lines = read("AGENTS.md").trimEnd().split(/\r?\n/).length;
  if (lines > 300) failures.push(`AGENTS.md has ${lines} lines; expected <= 300`);
}

if (exists(".codex/config.toml")) {
  const config = read(".codex/config.toml");
  for (const marker of [
    'approval_policy = "on-request"',
    'sandbox_mode = "workspace-write"',
    'approvals_reviewer = "user"',
    "network_access = false",
    "[features]",
    "goals = true"
  ]) {
    if (!config.includes(marker)) failures.push(`.codex/config.toml missing ${marker}`);
  }
  for (const forbidden of ["openai_base_url", "bearer_token", "env_key", "[otel]", "notify ="]) {
    if (config.includes(forbidden)) failures.push(`.codex/config.toml contains forbidden marker ${forbidden}`);
  }
}

if (exists(".gitignore")) {
  const ignore = read(".gitignore");
  for (const marker of [".codex-home/", ".cache/", ".tmp/", "node_modules/", ".env", "auth.json", "*.pem"]) {
    if (!ignore.includes(marker)) failures.push(`.gitignore missing ${marker}`);
  }
}

const pathScan = spawnSync(process.execPath, ["scripts/secret-scan.mjs", "--path-check"], { cwd: root, encoding: "utf8" });
if (pathScan.status !== 0) {
  failures.push("portable path check failed; run node scripts/secret-scan.mjs --path-check");
}

for (const tool of ["git", "node", "npm"]) {
  if (!command(tool)) failures.push(`required tool missing: ${tool}`);
}
if (!command("codex")) {
  if (ci || allowMissingCodex) warnings.push("codex missing in CI/allowed environment; install Codex for local use");
  else failures.push("required tool missing: codex");
}
for (const tool of ["rg", "uv", "gh", "docker"]) {
  if (!command(tool)) warnings.push(`optional/recommended tool missing: ${tool}`);
}

const top = git(["rev-parse", "--show-toplevel"]);
if (top.status !== 0) {
  failures.push("not inside an isolated Git repository");
} else {
  const actual = fs.realpathSync(top.stdout.trim());
  const expected = fs.realpathSync(root);
  if (actual !== expected) failures.push(`Git top-level is ${actual}; expected ${expected}`);
}

const remotes = git(["remote", "-v"]);
if (remotes.status === 0 && remotes.stdout.trim()) {
  warnings.push("remote privacy cannot be proven locally; confirm the GitHub repo is private before pushing sensitive work");
} else {
  warnings.push("no Git remote configured yet");
}

console.log(`doctor: ${os.platform()} ${os.arch()}`);
for (const warning of warnings) console.warn(`warning: ${warning}`);
if (failures.length) {
  console.error("doctor failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log("doctor passed.");
