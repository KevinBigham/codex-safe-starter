#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { validateProjectAgents } from "./lib/agent-toml.mjs";
import { checkHomeAgents, checkTemplateDrift } from "./lib/drift.mjs";
import { exists as fsxExists, listFiles as fsxListFiles, read as fsxRead } from "./lib/fsx.mjs";
import { validateSkillTree } from "./lib/frontmatter.mjs";
import { checkReferencedPaths, docsUnder } from "./lib/links.mjs";
import { checkMarkers } from "./lib/markers.mjs";

const root = process.cwd();
const ci = process.argv.includes("--ci") || process.env.CI === "true";
const allowMissingCodex = process.env.CODEX_SAFE_ALLOW_MISSING_CODEX === "1";
const failures = [];
const warnings = [];

function exists(rel) {
  return fsxExists(root, rel);
}

function read(rel) {
  return fsxRead(root, rel);
}

function listFiles(dir) {
  return fsxListFiles(root, dir);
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
  "kit.md",
  "MISSION.md",
  "AGENTS.md",
  "CODEX_STACK_REPORT.md",
  "PORTABILITY_REPORT.md",
  "package.json",
  ".gitignore",
  ".codex/config.toml",
  ".codex/README.md",
  ".codex/agents/repo_explorer.toml",
  ".codex/agents/code_reviewer.toml",
  ".codex/agents/security_reviewer.toml",
  ".codex/agents/portability_reviewer.toml",
  ".codex/agents/eval_designer.toml",
  ".codex/agents/docs_researcher.toml",
  ".codex-home-template/README.md",
  ".codex-home-template/agents/README.md",
  ".github/workflows/smoke.yml",
  ".github/workflows/promptfoo.yml",
  "codex-upgrade/Baseline.md",
  "codex-upgrade/SECURITY_REVIEW.md",
  "codex-upgrade/research-synthesis.md",
  "codex-upgrade/findings/00-official.md",
  "codex-upgrade/findings/01-shortlist.md",
  "codex-upgrade/findings/02-v2-portability.md",
  "codex-upgrade/evals/cases.json",
  "codex-upgrade/evals/promptfooconfig.yaml",
  "docs/codex/current-behavior.md",
  "docs/codex/operating-layers.md",
  "docs/codex/optional-integrations.md",
  "docs/codex/evals.md",
  "docs/codex/goal-contract.md",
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
  "scripts/journey-bundle.mjs",
  "scripts/secret-scan.mjs",
  "scripts/selftest.mjs",
  "scripts/lib/agent-toml.mjs",
  "scripts/lib/copy.mjs",
  "scripts/lib/drift.mjs",
  "scripts/lib/frontmatter.mjs",
  "scripts/lib/fsx.mjs",
  "scripts/lib/links.mjs",
  "scripts/lib/markers.mjs",
  "scripts/lib/text.mjs",
  "scripts/clean-generated.mjs",
  "docs/public/journey-readme.md",
  ".agents/skills/codex-safe-workflow/SKILL.md",
  ".agents/skills/codex-safe-workflow/references/workflow-checklist.md",
  "skills/README.md"
];

for (const rel of requiredFiles) checkFile(rel);

const skillResult = validateSkillTree(root, ".agents/skills");
failures.push(...skillResult.failures);

const legacyLiveSkills = listFiles("skills").filter((rel) => path.basename(rel) === "SKILL.md");
for (const rel of legacyLiveSkills) {
  failures.push(`legacy live skill is not allowed in v3 pointer folder: ${rel}`);
}

const expectedAgents = [
  "repo_explorer",
  "code_reviewer",
  "security_reviewer",
  "portability_reviewer",
  "eval_designer",
  "docs_researcher"
];
const agentResult = validateProjectAgents(root, ".codex/agents", expectedAgents, { requireReadOnly: true });
failures.push(...agentResult.failures);

warnings.push(...checkTemplateDrift(root, {
  templateDir: ".codex-home-template",
  homeDir: ".codex-home",
  refreshHint: "run bootstrap with --refresh"
}).warnings);
warnings.push(...checkHomeAgents(root, { agentsDir: ".codex-home/agents" }).warnings);
failures.push(...checkReferencedPaths(root, {
  docs: ["AGENTS.md", "README.md", "MISSION.md", ...docsUnder(root, "docs")],
  prefixes: new Set([".agents", ".codex", ".codex-home-template", ".github", "codex-upgrade", "docs", "scripts", "skills"])
}).failures);

if (exists("AGENTS.md")) {
  const lines = read("AGENTS.md").trimEnd().split(/\r?\n/).length;
  if (lines > 300) failures.push(`AGENTS.md has ${lines} lines; expected <= 300`);
  const agentsText = read("AGENTS.md");
  for (const marker of [".agents/skills/", ".codex/agents/", "node scripts/doctor.mjs --ci"]) {
    if (!agentsText.includes(marker)) failures.push(`AGENTS.md missing v3 marker ${marker}`);
  }
}

if (exists(".codex/config.toml")) {
  const config = read(".codex/config.toml");
  const requiredMarkers = [
    'approval_policy = "on-request"',
    'sandbox_mode = "workspace-write"',
    'approvals_reviewer = "user"',
    "network_access = false",
    "[features]",
    "goals = true",
    "[agents]",
    "max_threads = 4",
    "max_depth = 1"
  ];
  const forbiddenMarkers = [
    'sandbox_mode = "danger-full-access"',
    "network_access = true",
    'approval_policy = "on-failure"',
    'approval_policy = "never"',
    "features.web_search_cached",
    "features.web_search_request",
    "web_search_cached",
    "web_search_request",
    "openai_base_url",
    "chatgpt_base_url",
    "model_provider",
    "model_providers",
    "bearer_token",
    "env_key",
    "[otel]",
    "notify =",
    "profile =",
    "[profiles",
    "[mcp_servers",
    "[hooks",
    "[plugins"
  ];
  const markerResult = checkMarkers(config, { required: requiredMarkers, forbidden: forbiddenMarkers });
  for (const failure of markerResult.failures) failures.push(`.codex/config.toml ${failure}`);
  if (/\bdefault_permissions\s*=/.test(config) && (/\bsandbox_mode\s*=/.test(config) || config.includes("[sandbox_workspace_write]"))) {
    failures.push(".codex/config.toml mixes default_permissions with legacy sandbox_mode/sandbox_workspace_write");
  }
}

for (const rel of [".codex/hooks.json", ".codex/rules", ".agents/plugins"]) {
  if (exists(rel)) failures.push(`${rel} would activate an optional integration; keep it staged in docs for v3`);
}

if (exists(".gitignore")) {
  const ignore = read(".gitignore");
  for (const marker of [".codex-home/", ".cache/", ".tmp/", "node_modules/", ".env", ".env.*", "auth.json", "*.pem", "codex-tui.log", "history.jsonl", "sessions/"]) {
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
  warnings.push("remote visibility cannot be proven from local Git alone; confirm it matches the intended public-template or private-adaptation release");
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
