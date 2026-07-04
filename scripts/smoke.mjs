#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const noCleanCopy = process.argv.includes("--no-clean-copy");
const child = process.env.CODEX_SAFE_SMOKE_CHILD === "1";
const failures = [];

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
  try {
    return JSON.parse(fs.readFileSync(path.join(root, rel), "utf8"));
  } catch (error) {
    failures.push(`${rel} JSON parse failed: ${error.message}`);
    return null;
  }
}

function exists(rel) {
  return fs.existsSync(path.join(root, rel));
}

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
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

function requireIncludes(rel, needle) {
  if (!exists(rel)) {
    failures.push(`cannot inspect missing file: ${rel}`);
    return;
  }
  if (!read(rel).includes(needle)) failures.push(`${rel} missing ${JSON.stringify(needle)}`);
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
  const single = /^([A-Za-z0-9_]+)\s*=\s*"([^"]*)"\s*$/;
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
    const scalar = line.match(single);
    if (scalar) {
      fields[scalar[1]] = scalar[2];
      continue;
    }
    failures.push(`${rel}:${index + 1}: unsupported TOML shape for project agent`);
  }
  return fields;
}

function validateCurrentDiscovery() {
  const skillFiles = listFiles(".agents/skills").filter((rel) => path.basename(rel) === "SKILL.md");
  if (!skillFiles.length) failures.push("no canonical skill under .agents/skills");
  const names = new Set();
  for (const rel of skillFiles) {
    const metadata = parseSkillMetadata(rel);
    for (const key of ["name", "description"]) {
      if (!metadata[key]) failures.push(`${rel} missing skill ${key}`);
    }
    if (metadata.name) {
      if (names.has(metadata.name)) failures.push(`duplicate skill name ${metadata.name}`);
      names.add(metadata.name);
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
  const agentNames = new Set();
  for (const name of expectedAgents) {
    const rel = `.codex/agents/${name}.toml`;
    if (!exists(rel)) {
      failures.push(`missing project agent: ${rel}`);
      continue;
    }
    const fields = parseAgentToml(rel);
    for (const key of ["name", "description", "developer_instructions"]) {
      if (!fields[key]) failures.push(`${rel} missing ${key}`);
    }
    if (fields.name) agentNames.add(fields.name);
    if (fields.sandbox_mode !== "read-only") failures.push(`${rel} must be read-only`);
  }
  for (const name of expectedAgents) {
    if (!agentNames.has(name)) failures.push(`missing project agent name ${name}`);
  }
}

if (exists("codex-upgrade/benchmarks/run-smoke.mjs")) {
  run("legacy benchmark smoke", process.execPath, ["codex-upgrade/benchmarks/run-smoke.mjs", "--final"]);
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

if (!noCleanCopy && !child) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "codex-safe-starter-"));
  const copyRoot = path.join(tmp, "repo");
  fs.mkdirSync(copyRoot);
  const rsync = spawnSync("rsync", [
    "-a",
    "--delete",
    "--exclude=.git",
    "--exclude=.codex-home",
    "--exclude=.cache",
    "--exclude=.tmp",
    "--exclude=node_modules",
    "--exclude=.promptfoo",
    `${root}/`,
    `${copyRoot}/`
  ], { encoding: "utf8", stdio: "inherit" });
  if (rsync.status !== 0) {
    failures.push("clean-copy rsync failed");
  } else {
    const result = run("clean-copy smoke", process.execPath, ["scripts/smoke.mjs", "--no-clean-copy"], {
      cwd: copyRoot,
      env: { CODEX_SAFE_SMOKE_CHILD: "1", CODEX_SAFE_ALLOW_MISSING_CODEX: "1" }
    });
    if (result.status === 0) console.log(`clean-copy portability passed: ${copyRoot}`);
  }
}

if (failures.length) {
  console.error("smoke failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("smoke passed.");
