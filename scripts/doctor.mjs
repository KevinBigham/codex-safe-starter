#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const ci = process.argv.includes("--ci") || process.env.CI === "true";
const allowMissingCodex = process.env.CODEX_SAFE_ALLOW_MISSING_CODEX === "1";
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
  "scripts/clean-generated.mjs",
  "docs/public/journey-readme.md",
  ".agents/skills/codex-safe-workflow/SKILL.md",
  ".agents/skills/codex-safe-workflow/references/workflow-checklist.md",
  "skills/README.md"
];

for (const rel of requiredFiles) checkFile(rel);

function listFiles(dir) {
  const absolute = path.join(root, dir);
  if (!fs.existsSync(absolute)) return [];
  const out = [];
  for (const entry of fs.readdirSync(absolute, { withFileTypes: true })) {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(rel));
    else out.push(rel);
  }
  return out;
}

function parseSkillMetadata(rel) {
  const text = read(rel);
  const match = text.match(/^---\s*\n([\s\S]*?)\n---\s*\n/);
  if (!match) {
    failures.push(`${rel} missing YAML frontmatter`);
    return {};
  }
  const metadata = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z0-9_-]+):\s*(.+?)\s*$/);
    if (field) metadata[field[1]] = field[2].replace(/^["']|["']$/g, "");
  }
  for (const key of ["name", "description"]) {
    if (!metadata[key]) failures.push(`${rel} frontmatter missing ${key}`);
  }
  return metadata;
}

function parseAgentToml(rel) {
  const text = read(rel);
  const lines = text.split(/\r?\n/);
  const data = {};
  for (let index = 0; index < lines.length; index += 1) {
    const raw = lines[index];
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    if (/^\[[^\]]+\]$/.test(line)) continue;

    const multiline = line.match(/^([A-Za-z0-9_]+)\s*=\s*"""$/);
    if (multiline) {
      const value = [];
      index += 1;
      while (index < lines.length && lines[index].trim() !== '"""') {
        value.push(lines[index]);
        index += 1;
      }
      if (index >= lines.length) failures.push(`${rel}: unterminated multiline value for ${multiline[1]}`);
      data[multiline[1]] = value.join("\n");
      continue;
    }

    const scalar = line.match(/^([A-Za-z0-9_]+)\s*=\s*"([^"]*)"\s*$/);
    if (scalar) {
      data[scalar[1]] = scalar[2];
      continue;
    }

    failures.push(`${rel}:${index + 1}: unsupported TOML shape for project agent`);
  }
  return data;
}

const skillFiles = listFiles(".agents/skills").filter((rel) => path.basename(rel) === "SKILL.md");
const skillNames = new Map();
if (!skillFiles.length) failures.push("no canonical repo skills found under .agents/skills");
for (const rel of skillFiles) {
  const metadata = parseSkillMetadata(rel);
  if (!metadata.name) continue;
  if (skillNames.has(metadata.name)) failures.push(`duplicate canonical skill name ${metadata.name}: ${skillNames.get(metadata.name)} and ${rel}`);
  skillNames.set(metadata.name, rel);
}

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
const agentFiles = listFiles(".codex/agents").filter((rel) => rel.endsWith(".toml"));
const agentNames = new Map();
for (const name of expectedAgents) checkFile(`.codex/agents/${name}.toml`);
for (const rel of agentFiles) {
  const agent = parseAgentToml(rel);
  for (const key of ["name", "description", "developer_instructions"]) {
    if (!agent[key]) failures.push(`${rel} missing required field ${key}`);
  }
  if (agent.name) {
    if (agentNames.has(agent.name)) failures.push(`duplicate project agent name ${agent.name}: ${agentNames.get(agent.name)} and ${rel}`);
    agentNames.set(agent.name, rel);
  }
  if (agent.sandbox_mode !== "read-only") failures.push(`${rel} must keep sandbox_mode = "read-only"`);
}
for (const name of expectedAgents) {
  if (!agentNames.has(name)) failures.push(`missing project agent name ${name}`);
}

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
  for (const marker of [
    'approval_policy = "on-request"',
    'sandbox_mode = "workspace-write"',
    'approvals_reviewer = "user"',
    "network_access = false",
    "[features]",
    "goals = true",
    "[agents]",
    "max_threads = 4",
    "max_depth = 1"
  ]) {
    if (!config.includes(marker)) failures.push(`.codex/config.toml missing ${marker}`);
  }
  for (const forbidden of [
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
  ]) {
    if (config.includes(forbidden)) failures.push(`.codex/config.toml contains forbidden marker ${forbidden}`);
  }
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
