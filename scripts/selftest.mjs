#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { validateProjectAgents } from "./lib/agent-toml.mjs";
import { copyCleanRepo } from "./lib/copy.mjs";
import { checkTemplateDrift } from "./lib/drift.mjs";
import { parseFrontmatter, validateSkillTree } from "./lib/frontmatter.mjs";
import { checkReferencedPaths } from "./lib/links.mjs";
import { checkMarkers } from "./lib/markers.mjs";

const repoRoot = process.cwd();
const failures = [];

function fail(name, detail) {
  failures.push(`${name}: ${detail}`);
}

function assert(name, condition, detail) {
  if (!condition) fail(name, detail);
}

function write(root, rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

function makeRoot(tmp, name) {
  const root = path.join(tmp, name);
  fs.mkdirSync(root, { recursive: true });
  return root;
}

function runSecretScan(root) {
  return spawnSync(process.execPath, [path.join(repoRoot, "scripts/secret-scan.mjs")], {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"]
  });
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "apex-codex-selftest-"));

try {
  {
    const root = makeRoot(tmp, "skill-missing-name");
    write(root, ".agents/skills/a/SKILL.md", "---\ndescription: test\n---\n");
    const result = validateSkillTree(root, ".agents/skills");
    assert("skill-missing-name", result.failures.some((item) => item.includes("name")), result.failures.join("; "));
  }
  {
    const root = makeRoot(tmp, "skill-duplicate-name");
    write(root, ".agents/skills/a/SKILL.md", "---\nname: same\ndescription: one\n---\n");
    write(root, ".agents/skills/b/SKILL.md", "---\nname: same\ndescription: two\n---\n");
    const result = validateSkillTree(root, ".agents/skills");
    assert("skill-duplicate-name", result.failures.some((item) => item.includes("duplicate")), result.failures.join("; "));
  }
  {
    const parsed = parseFrontmatter("plain markdown\n");
    assert("skill-no-frontmatter", parsed.error === "missing-frontmatter", JSON.stringify(parsed));
  }
  {
    const parsed = parseFrontmatter("\uFEFF---\nname: skill\ndescription: ok\n---\n");
    assert("skill-bom", parsed.fields.name === "skill", JSON.stringify(parsed));
  }
  {
    const root = makeRoot(tmp, "agent-not-read-only");
    write(root, ".codex/agents/a.toml", 'name = "a"\ndescription = "d"\nsandbox_mode = "workspace-write"\ndeveloper_instructions = """\nread\n"""\n');
    const result = validateProjectAgents(root, ".codex/agents", ["a"], { requireReadOnly: true });
    assert("agent-not-read-only", result.failures.some((item) => item.includes("read-only")), result.failures.join("; "));
  }
  {
    const root = makeRoot(tmp, "agent-missing-devinstr");
    write(root, ".codex/agents/a.toml", 'name = "a"\ndescription = "d"\nsandbox_mode = "read-only"\n[instructions]\nbody = "old"\n');
    const result = validateProjectAgents(root, ".codex/agents", ["a"], { requireReadOnly: true });
    assert("agent-missing-devinstr", result.failures.some((item) => item.includes("developer_instructions")), result.failures.join("; "));
  }
  {
    const root = makeRoot(tmp, "agent-unterminated");
    write(root, ".codex/agents/a.toml", 'name = "a"\ndescription = "d"\nsandbox_mode = "read-only"\ndeveloper_instructions = """\nread\n');
    const result = validateProjectAgents(root, ".codex/agents", ["a"], { requireReadOnly: true });
    assert("agent-unterminated", result.failures.some((item) => /:\d+:/.test(item) && item.includes("unterminated")), result.failures.join("; "));
  }
  {
    const root = makeRoot(tmp, "agent-duplicate-name");
    write(root, ".codex/agents/a.toml", 'name = "same"\ndescription = "d"\nsandbox_mode = "read-only"\ndeveloper_instructions = """\nread\n"""\n');
    write(root, ".codex/agents/b.toml", 'name = "same"\ndescription = "d"\nsandbox_mode = "read-only"\ndeveloper_instructions = """\nread\n"""\n');
    const result = validateProjectAgents(root, ".codex/agents", ["a", "b"], { requireReadOnly: true });
    assert("agent-duplicate-name", result.failures.some((item) => item.includes("duplicate")), result.failures.join("; "));
  }
  {
    const result = checkMarkers('sandbox_mode = "danger-full-access"\nnetwork_access = true\n[mcp_servers]\n', {
      forbidden: ['danger-full-access', "network_access = true", "[mcp_servers"]
    });
    assert("markers-forbidden", result.failures.length === 3, result.failures.join("; "));
  }
  {
    const result = checkMarkers("sandbox_mode = \"workspace-write\"\n", { required: ["[agents]"] });
    assert("markers-required-missing", result.failures.some((item) => item.includes("[agents]")), result.failures.join("; "));
  }

  const alphabet = "abcdefghijklmnopqrst";
  const upper = "ABCDEFGHIJKLMNOP";
  const secretCases = [
    ["OpenAI sk token", ["sk", alphabet.slice(0, 16)].join("-")],
    ["GitHub ghp token", ["ghp", alphabet.slice(0, 16)].join("_")],
    ["GitHub gho token", ["gho", alphabet.slice(0, 16)].join("_")],
    ["GitHub fine-grained PAT", ["github", "pat", alphabet].join("_")],
    ["AWS access key id", ["AK", "IA", upper].join("")],
    ["Slack token", ["xoxb", alphabet.slice(0, 12)].join("-")],
    ["npm token", ["npm", alphabet.slice(0, 16)].join("_")],
    ["OpenSSH private key", ["BEGIN", "OPENSSH", "PRIVATE", "KEY"].join(" ")]
  ];
  for (const [name, token] of secretCases) {
    const root = makeRoot(tmp, `secret-${name.replace(/\W+/g, "-")}`);
    write(root, "secrets.txt", token);
    const result = runSecretScan(root);
    assert(`secret-${name}`, result.status === 1 && result.stderr.includes(name), result.stderr || result.stdout);
  }
  {
    const root = makeRoot(tmp, "secret-env-path");
    write(root, ".env", "SAFE=1\n");
    const result = runSecretScan(root);
    assert("secret-env-path", result.status === 1 && result.stderr.includes("env file path"), result.stderr || result.stdout);
  }
  {
    const root = makeRoot(tmp, "secret-extensionless");
    write(root, "credentials", ["AK", "IA", upper].join(""));
    const result = runSecretScan(root);
    assert("secret-extensionless", result.status === 1 && result.stderr.includes("AWS access key id"), result.stderr || result.stdout);
  }
  {
    const root = makeRoot(tmp, "secret-binary-skip");
    fs.writeFileSync(path.join(root, "binary"), Buffer.from([65, 75, 73, 65, 65, 66, 67, 68, 0, 69, 70]));
    const result = runSecretScan(root);
    assert("secret-binary-skip", result.status === 0, result.stderr || result.stdout);
  }
  {
    const root = makeRoot(tmp, "secret-allow-marker");
    write(root, "allowed.txt", `secret-scan: allow\n${["AK", "IA", upper].join("")}\n`);
    const result = runSecretScan(root);
    assert("secret-allow-marker", result.status === 0, result.stderr || result.stdout);
  }
  {
    const root = makeRoot(tmp, "deadlink-missing");
    write(root, "docs/codex/testing.md", "See `scripts/ghost.mjs`.\n");
    const result = checkReferencedPaths(root, {
      docs: ["docs/codex/testing.md"],
      prefixes: new Set(["scripts"])
    });
    assert("deadlink-missing", result.failures.some((item) => item.includes("scripts/ghost.mjs")), result.failures.join("; "));
  }
  {
    const root = makeRoot(tmp, "deadlink-allow");
    write(root, "docs/codex/testing.md", "Same line `scripts/a.mjs` path-check: allow\npath-check: allow\nPrev `scripts/b.mjs`\n");
    const result = checkReferencedPaths(root, {
      docs: ["docs/codex/testing.md"],
      prefixes: new Set(["scripts"])
    });
    assert("deadlink-allow", result.failures.length === 0, result.failures.join("; "));
  }
  {
    const root = makeRoot(tmp, "deadlink-bare-root-skip");
    write(root, "docs/codex/testing.md", "See `MISSING.md`.\n");
    const result = checkReferencedPaths(root, {
      docs: ["docs/codex/testing.md"],
      prefixes: new Set(["scripts"])
    });
    assert("deadlink-bare-root-skip", result.failures.length === 0, result.failures.join("; "));
  }
  {
    const root = makeRoot(tmp, "copy-nested-exclude");
    write(root, "source/deep/.git/HEAD", "ref\n");
    write(root, "source/deep/keep.txt", "keep\n");
    const dest = path.join(root, "dest");
    copyCleanRepo(path.join(root, "source"), dest);
    assert("copy-nested-exclude", !fs.existsSync(path.join(dest, "deep/.git/HEAD")) && fs.existsSync(path.join(dest, "deep/keep.txt")), "nested exclude failed");
  }
  {
    const root = makeRoot(tmp, "copy-symlink");
    write(root, "source/target.txt", "target\n");
    try {
      fs.symlinkSync("target.txt", path.join(root, "source/link.txt"));
      const dest = path.join(root, "dest");
      copyCleanRepo(path.join(root, "source"), dest);
      assert("copy-symlink", fs.lstatSync(path.join(dest, "link.txt")).isSymbolicLink(), "symlink was not preserved");
    } catch (error) {
      assert("copy-symlink", process.platform === "win32", error.message);
    }
  }
  {
    const root = makeRoot(tmp, "drift");
    write(root, ".codex-home-template/AGENTS.md", "template\n");
    write(root, ".codex-home/AGENTS.md", "local\n");
    const stale = checkTemplateDrift(root, {
      templateDir: ".codex-home-template",
      homeDir: ".codex-home",
      refreshHint: "run bootstrap with --refresh"
    });
    assert("drift-stale", stale.warnings.some((item) => item.includes("run bootstrap with --refresh")), stale.warnings.join("; "));
    const none = checkTemplateDrift(makeRoot(tmp, "drift-none"), {
      templateDir: ".codex-home-template",
      homeDir: ".codex-home",
      refreshHint: "run bootstrap with --refresh"
    });
    assert("drift-none", none.warnings.length === 0, none.warnings.join("; "));
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

if (failures.length) {
  console.error("selftest failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("selftest passed.");
