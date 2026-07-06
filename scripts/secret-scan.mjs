#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { listFiles } from "./lib/fsx.mjs";
import { sniffTextFile } from "./lib/text.mjs";

const root = process.cwd();
const staged = process.argv.includes("--staged");
const pathCheck = process.argv.includes("--path-check");
const failures = [];

const skipDirs = new Set([".git", "node_modules", ".codex-home", ".cache", ".tmp", ".promptfoo"]);
const textExtensions = new Set([
  ".md", ".txt", ".json", ".toml", ".yaml", ".yml", ".mjs", ".js", ".sh", ".ps1", ".gitignore"
]);

const allowedPathFiles = new Set([
  "MISSION.md"
]);
const allowedContentFiles = new Set([
  "MISSION.md",
  "scripts/secret-scan.mjs"
]);

const patterns = [
  { name: "OPENAI_API_KEY assignment", regex: /\bOPENAI_API_KEY\s*=\s*[^<\s][^\s"']*/ },
  { name: "GITHUB_TOKEN assignment", regex: /\bGITHUB_TOKEN\s*=\s*[^<\s][^\s"']*/ },
  { name: "GITHUB_PAT assignment", regex: /\bGITHUB_PAT[A-Z_]*\s*=\s*[^<\s][^\s"']*/ },
  { name: "OpenAI sk token", regex: /\bsk-[A-Za-z0-9_-]{16,}/ },
  { name: "GitHub ghp token", regex: /\bghp_[A-Za-z0-9_]{16,}/ },
  { name: "GitHub gho token", regex: /\bgho_[A-Za-z0-9_]{16,}/ },
  { name: "GitHub fine-grained PAT", regex: /\bgithub_pat_[A-Za-z0-9_]{20,}/ },
  { name: "AWS access key id", regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "Slack token", regex: /\bxox[baprs]-[A-Za-z0-9-]{10,}/ },
  { name: "npm token", regex: /\bnpm_[A-Za-z0-9_]{16,}/ },
  { name: "OpenSSH private key", regex: /BEGIN OPENSSH PRIVATE KEY/ },
  { name: "RSA private key", regex: /BEGIN RSA PRIVATE KEY/ },
  { name: "unsafe CODEX_HOME assignment", regex: /(?:^|\s)(?:export\s+)?CODEX_HOME\s*=\s*["']?(?:\/|~)/ },
  { name: "unsafe PowerShell CODEX_HOME assignment", regex: /\$env:CODEX_HOME\s*=\s*["']?(?:\/|~)/ }
];

function stagedFiles() {
  const result = spawnSync("git", ["diff", "--cached", "--name-only", "--diff-filter=ACMRT"], {
    cwd: root,
    encoding: "utf8"
  });
  if (result.status !== 0) return [];
  return result.stdout.split(/\r?\n/).filter(Boolean);
}

function isText(rel) {
  if (rel === ".gitignore") return true;
  const ext = path.extname(rel);
  if (textExtensions.has(ext)) return true;
  if (ext) return false;
  const full = path.join(root, rel);
  return sniffTextFile(full);
}

function allowedLine(line) {
  return line.includes("secret-scan: allow");
}

const files = staged ? stagedFiles() : listFiles(root, ".", { skipDirs });
const localHome = process.env.HOME || "";
const legacyBundleName = ["Codex", "Safe", "Starter", "Bundle"].join("_");

for (const rel of files) {
  const base = path.basename(rel);
  if (rel === ".codex-home" || rel.startsWith(".codex-home/")) failures.push(`${rel}: committed portable CODEX_HOME state`);
  if (rel === ".cache" || rel.startsWith(".cache/")) failures.push(`${rel}: committed cache state`);
  if (rel === ".tmp" || rel.startsWith(".tmp/")) failures.push(`${rel}: committed temp state`);
  if (base === ".env" || base.startsWith(".env.")) failures.push(`${rel}: env file path`);
  if (base === "auth.json") failures.push(`${rel}: auth.json path`);
  if (base === "codex-tui.log" || base === "history.jsonl" || rel.startsWith("sessions/")) failures.push(`${rel}: Codex session/log path`);
  if (pathCheck && !allowedPathFiles.has(rel)) {
    const text = isText(rel) && fs.existsSync(path.join(root, rel)) ? fs.readFileSync(path.join(root, rel), "utf8") : "";
    if ((localHome && text.includes(localHome)) || text.includes(legacyBundleName)) {
      failures.push(`${rel}: machine-specific absolute path`);
    }
  }
  if (!isText(rel) || !fs.existsSync(path.join(root, rel))) continue;
  if (allowedContentFiles.has(rel)) continue;
  const lines = fs.readFileSync(path.join(root, rel), "utf8").split(/\r?\n/);
  lines.forEach((line, index) => {
    if (allowedLine(line) || allowedLine(lines[index - 1] ?? "")) return;
    for (const pattern of patterns) {
      if (pattern.regex.test(line)) failures.push(`${rel}:${index + 1}: ${pattern.name}`);
    }
  });
}

if (failures.length) {
  console.error("secret scan failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(pathCheck ? "path check passed." : "secret scan passed.");
