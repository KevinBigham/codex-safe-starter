#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const noCleanCopy = process.argv.includes("--no-clean-copy");
const child = process.env.APEX_SMOKE_CHILD === "1";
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

if (exists("codex-upgrade/benchmarks/run-smoke.mjs")) {
  run("legacy benchmark smoke", process.execPath, ["codex-upgrade/benchmarks/run-smoke.mjs", "--final"]);
}

const cases = readJson("codex-upgrade/evals/cases.json");
if (Array.isArray(cases) && cases.length < 10) failures.push(`expected at least 10 eval cases, found ${cases.length}`);

for (const rel of [
  "README.md",
  "AGENTS.md",
  "docs/codex/testing.md",
  "docs/codex/portability.md",
  "docs/codex/security.md",
  "docs/codex/github.md",
  "PORTABILITY_REPORT.md",
  "CODEX_STACK_REPORT.md"
]) {
  if (!exists(rel)) failures.push(`missing core doc: ${rel}`);
}

run("secret scan", process.execPath, ["scripts/secret-scan.mjs"]);
run("portable path check", process.execPath, ["scripts/secret-scan.mjs", "--path-check"]);

if (!noCleanCopy && !child) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "apex-codex-os-"));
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
      env: { APEX_SMOKE_CHILD: "1", APEX_CODEX_ALLOW_MISSING_CODEX: "1" }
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
