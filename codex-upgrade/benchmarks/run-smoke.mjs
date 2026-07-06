#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { exists, read } from "../../scripts/lib/fsx.mjs";

const root = process.cwd();
const finalMode = process.argv.includes("--final");
const skipDelegate = process.env.CODEX_SAFE_RUN_SMOKE_SKIP_DELEGATE === "1";
const failures = [];

function requireFile(rel) {
  if (!exists(root, rel)) failures.push(`missing required file: ${rel}`);
}

function requireIncludes(rel, marker) {
  if (!exists(root, rel)) {
    failures.push(`cannot inspect missing file: ${rel}`);
    return;
  }
  if (!read(root, rel).includes(marker)) failures.push(`${rel} does not include ${JSON.stringify(marker)}`);
}

if (!skipDelegate) {
  const result = spawnSync(process.execPath, ["scripts/smoke.mjs", "--no-clean-copy"], {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"]
  });
  if (result.status !== 0) {
    process.stdout.write(result.stdout);
    process.stderr.write(result.stderr);
    failures.push("delegated smoke failed");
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
