#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const targets = [".cache", ".tmp", ".promptfoo"];

for (const rel of targets) {
  const full = path.join(root, rel);
  if (fs.existsSync(full)) {
    fs.rmSync(full, { recursive: true, force: true });
    console.log(`removed ${rel}`);
  }
}

console.log("clean complete. .codex-home is left intact by default.");
