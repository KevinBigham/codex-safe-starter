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
  return metadata;
}

function parseAgentToml(rel) {
  const text = read(rel);
  const fields = {};
  const lines = text.split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line || line.startsWith("#")) continue;
    const multiline = line.match(/^([A-Za-z0-9_]+)\s*=\s*"""$/);
    if (multiline) {
      const value = [];
      index += 1;
      while (index < lines.length && lines[index].trim() !== '"""') {
        value.push(lines[index]);
        index += 1;
      }
      if (index >= lines.length) failures.push(`${rel}: unterminated multiline value for ${multiline[1]}`);
      fields[multiline[1]] = value.join("\n");
      continue;
    }
    const scalar = line.match(/^([A-Za-z0-9_]+)\s*=\s*"([^"]*)"\s*$/);
    if (scalar) {
      fields[scalar[1]] = scalar[2];
      continue;
    }
    failures.push(`${rel}:${index + 1}: unsupported TOML shape for project agent`);
  }
  return fields;
}

function requireCurrentDiscovery() {
  const skillFiles = listFiles(".agents/skills").filter((rel) => path.basename(rel) === "SKILL.md");
  if (!skillFiles.length) failures.push("no canonical repo skill under .agents/skills");
  const skillNames = new Set();
  for (const rel of skillFiles) {
    const metadata = parseSkillMetadata(rel);
    for (const key of ["name", "description"]) {
      if (!metadata[key]) failures.push(`${rel} missing ${key}`);
    }
    if (metadata.name) {
      if (skillNames.has(metadata.name)) failures.push(`duplicate skill name ${metadata.name}`);
      skillNames.add(metadata.name);
    }
  }
  for (const rel of listFiles("skills").filter((item) => path.basename(item) === "SKILL.md")) {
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
  for (const name of expectedAgents) {
    const rel = `.codex/agents/${name}.toml`;
    requireFile(rel);
    if (!exists(rel)) continue;
    const agent = parseAgentToml(rel);
    for (const key of ["name", "description", "developer_instructions"]) {
      if (!agent[key]) failures.push(`${rel} missing ${key}`);
    }
    if (agent.name !== name) failures.push(`${rel} name must be ${name}`);
    if (agent.sandbox_mode !== "read-only") failures.push(`${rel} must keep sandbox_mode = "read-only"`);
  }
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
  "docs/codex/current-behavior.md",
  "docs/codex/operating-layers.md",
  "docs/codex/optional-integrations.md",
  "docs/codex/evals.md",
  "docs/codex/goal-contract.md",
  "docs/codex/portability.md",
  "docs/codex/security.md",
  "docs/codex/github.md",
  "scripts/bootstrap.sh",
  "scripts/doctor.mjs",
  "scripts/smoke.mjs",
  "scripts/secret-scan.mjs",
  ".agents/skills/codex-safe-workflow/SKILL.md",
  ".agents/skills/codex-safe-workflow/references/workflow-checklist.md",
  "skills/README.md",
  "codex-upgrade/research-synthesis.md"
];

for (const rel of requiredFiles) requireFile(rel);
requireCurrentDiscovery();

if (exists("AGENTS.md")) {
  const lines = read("AGENTS.md").trimEnd().split(/\r?\n/).length;
  if (lines > 300) failures.push(`AGENTS.md has ${lines} lines; expected <= 300`);
  requireIncludes("AGENTS.md", "Do not edit global Codex config");
  requireIncludes("AGENTS.md", "node codex-upgrade/benchmarks/run-smoke.mjs");
  requireIncludes("AGENTS.md", ".agents/skills/");
  requireIncludes("AGENTS.md", ".codex/agents/");
}

if (exists(".codex/config.toml")) {
  const config = read(".codex/config.toml");
  const mustHave = [
    'sandbox_mode = "workspace-write"',
    'approval_policy = "on-request"',
    'approvals_reviewer = "user"',
    "network_access = false",
    "[features]",
    "goals = true",
    "[agents]",
    "max_threads = 4",
    "max_depth = 1"
  ];
  for (const marker of mustHave) {
    if (!config.includes(marker)) failures.push(`.codex/config.toml missing ${marker}`);
  }
  const forbidden = [
    'sandbox_mode = "danger-full-access"',
    "network_access = true",
    'approval_policy = "on-failure"',
    "web_search_cached",
    "web_search_request",
    "openai_base_url",
    "chatgpt_base_url",
    "model_provider",
    "model_providers",
    "experimental_bearer_token",
    "bearer_token",
    "env_key",
    "default_permissions",
    "[otel]",
    "[mcp_servers",
    "[hooks",
    "[plugins"
  ];
  for (const marker of forbidden) {
    if (config.includes(marker)) failures.push(`.codex/config.toml contains forbidden key marker ${marker}`);
  }
}

requireIncludes("codex-upgrade/SECURITY_REVIEW.md", "No new third-party artifact was installed");
requireIncludes("codex-upgrade/findings/01-shortlist.md", "No new global third-party tools should be installed");
requireIncludes("docs/codex/testing.md", "node scripts/smoke.mjs");
requireIncludes("docs/codex/code_review.md", "Findings First");
requireIncludes("docs/codex/optional-integrations.md", "staged");
requireIncludes("docs/codex/current-behavior.md", ".agents/skills");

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
