#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const args = new Set(process.argv.slice(2));
const outIndex = process.argv.indexOf("--out");
const outPath = outIndex === -1 ? null : process.argv[outIndex + 1];
const now = "2026-07-04T00:00:00.000Z";

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

function mustExist(rel) {
  if (!fs.existsSync(path.join(root, rel))) throw new Error(`missing Journey source file: ${rel}`);
}

const srcFilePaths = [
  ".agents/skills/codex-safe-workflow/agents/openai.yaml",
  ".agents/skills/codex-safe-workflow/references/workflow-checklist.md",
  ".codex-home-template/AGENTS.md",
  ".codex-home-template/README.md",
  ".codex-home-template/agents/README.md",
  ".codex-home-template/config.example.toml",
  ".codex/README.md",
  ".codex/agents/code_reviewer.toml",
  ".codex/agents/docs_researcher.toml",
  ".codex/agents/eval_designer.toml",
  ".codex/agents/portability_reviewer.toml",
  ".codex/agents/repo_explorer.toml",
  ".codex/agents/security_reviewer.toml",
  ".codex/config.toml",
  ".github/workflows/promptfoo.yml",
  ".github/workflows/smoke.yml",
  ".github/ISSUE_TEMPLATE/config.yml",
  ".github/ISSUE_TEMPLATE/fit_check.yml",
  ".github/ISSUE_TEMPLATE/improvement.yml",
  ".github/ISSUE_TEMPLATE/safety_review.yml",
  ".github/pull_request_template.md",
  ".gitignore",
  "AGENTS.md",
  "CODEX_STACK_REPORT.md",
  "CONTRIBUTING.md",
  "LICENSE",
  "MISSION.md",
  "PORTABILITY_REPORT.md",
  "README.md",
  "SECURITY.md",
  "codex-upgrade/Baseline.md",
  "codex-upgrade/SECURITY_REVIEW.md",
  "codex-upgrade/benchmarks/RESULTS.md",
  "codex-upgrade/benchmarks/SMOKE_TEST.md",
  "codex-upgrade/benchmarks/TASKS.md",
  "codex-upgrade/benchmarks/run-smoke.mjs",
  "codex-upgrade/evals/README.md",
  "codex-upgrade/evals/cases.json",
  "codex-upgrade/evals/promptfooconfig.yaml",
  "codex-upgrade/findings/00-official.md",
  "codex-upgrade/findings/01-shortlist.md",
  "codex-upgrade/findings/02-v2-portability.md",
  "codex-upgrade/proposed-config.diff",
  "codex-upgrade/proposed-global-AGENTS.md",
  "codex-upgrade/research-synthesis.md",
  "docs/codex/CODEX_PLAYBOOK.md",
  "docs/codex/PLANS.md",
  "docs/codex/code_review.md",
  "docs/codex/current-behavior.md",
  "docs/codex/evals.md",
  "docs/codex/github.md",
  "docs/codex/goal-contract.md",
  "docs/codex/operating-layers.md",
  "docs/codex/optional-integrations.md",
  "docs/codex/portability.md",
  "docs/codex/repo_map.md",
  "docs/codex/security.md",
  "docs/codex/testing.md",
  "docs/portable/macos-linux.md",
  "docs/portable/windows.md",
  "docs/public/comparison.md",
  "docs/public/journey-readme.md",
  "docs/public/launch-kit.md",
  "docs/public/quickstart.md",
  "docs/public/release-v1.0.0.md",
  "docs/public/release-v1.1.0.md",
  "docs/public/why-this-exists.md",
  "kit.md",
  "package.json",
  "promptfooconfig.yaml",
  "scripts/bootstrap.ps1",
  "scripts/bootstrap.sh",
  "scripts/clean-generated.mjs",
  "scripts/codex-portable.ps1",
  "scripts/codex-portable.sh",
  "scripts/doctor.mjs",
  "scripts/journey-bundle.mjs",
  "scripts/lib/agent-toml.mjs",
  "scripts/lib/copy.mjs",
  "scripts/lib/drift.mjs",
  "scripts/lib/frontmatter.mjs",
  "scripts/lib/fsx.mjs",
  "scripts/lib/links.mjs",
  "scripts/lib/markers.mjs",
  "scripts/lib/text.mjs",
  "scripts/secret-scan.mjs",
  "scripts/selftest.mjs",
  "scripts/smoke.mjs",
  "skills/README.md"
];

for (const rel of srcFilePaths) mustExist(rel);

const srcFiles = Object.fromEntries(srcFilePaths.map((rel) => [rel, read(rel)]));

const manifest = {
  schemaVersion: "1.0.0",
  slug: "codex-safe-starter",
  title: "Codex Safe Starter",
  summary: "Clone a safe repo-local Codex operating layer with skills, read-only agents, portable home templates, and no-key validation.",
  description:
    "Codex Safe Starter packages a public, repo-local operating layer for safer Codex work: durable guidance, one canonical workflow skill, project-scoped read-only agents, conservative config, portable CODEX_HOME templates, staged optional integrations, and deterministic validation that requires no secrets.",
  version: "1.1.0",
  license: "MIT",
  tags: ["codex", "agent-skills", "developer-tools", "safety", "template"],
  model: {
    provider: "openai",
    name: "gpt-5",
    hosting: "Codex session - requires user-provided OpenAI/Codex access"
  },
  models: [],
  tools: ["git", "node", "bash", "powershell"],
  skills: ["codex-safe-workflow"],
  tech: ["codex", "node.js", "toml", "github-actions"],
  testedHarnesses: ["Codex Desktop", "Codex CLI"],
  services: [
    {
      name: "GitHub",
      kind: "git-hosting",
      role: "optional remote hosting, template publishing, and CI",
      setup: "Optional for local use. Publishing or CI requires maintainer-controlled GitHub access."
    }
  ],
  parameters: [
    {
      name: "codex_network_access",
      value: "false",
      description: "Project config keeps network disabled by default."
    },
    {
      name: "project_agent_sandbox",
      value: "read-only",
      description: "Project-scoped agents are review/exploration helpers only."
    },
    {
      name: "agent_caps",
      value: "max_threads=4,max_depth=1",
      description: "Conservative project-local caps for current-discovery work."
    }
  ],
  memory: { scope: "none" },
  resolverHints: [
    {
      match: "When setting up the starter",
      load: ["README.md", "AGENTS.md", "docs/codex/repo_map.md"],
      purpose: "Load the quickstart, working agreement, and repository map before changing files."
    },
    {
      match: "When validating or publishing changes",
      load: ["docs/codex/testing.md", "docs/codex/security.md", ".agents/skills/codex-safe-workflow/SKILL.md"],
      purpose: "Use the no-key validation ladder and repo-local safety workflow."
    }
  ],
  failuresOvercome: [
    {
      problem: "Agent setup often drifts into global config, secrets, active hooks, or broad permissions.",
      resolution: "Keep the operating layer repo-local by default, stage optional integrations in docs, and validate with no-key checks.",
      scope: "general"
    },
    {
      problem: "Portable Codex setups can accidentally depend on one machine's local home directory or ignored runtime state.",
      resolution: "Use an ignored portable CODEX_HOME template plus path and secret scans before commit.",
      scope: "environment"
    }
  ],
  useCases: [
    {
      scenario: "Start a public or private Codex-friendly repository from a safe baseline.",
      constraints: [
        "Keep global machine state untouched.",
        "Run no-key checks before enabling provider-backed integrations."
      ],
      notFor: [
        "Turnkey global Codex installation.",
        "Repositories that need active MCP or hooks on first clone."
      ]
    }
  ],
  inputs: [
    {
      name: "target repository",
      description: "A Git repository where a maintainer wants safer Codex defaults, docs, and validation."
    },
    {
      name: "maintainer approval",
      description:
        "Explicit approval for any optional MCP, hook, plugin, rule, permission, dependency, or external-service activation."
    }
  ],
  outputs: [
    {
      name: "repo-local Codex operating layer",
      description:
        "AGENTS.md, canonical repo skill, read-only project agents, conservative project config, and portable-home templates."
    },
    {
      name: "validation report",
      description: "Bootstrap, doctor, secret-scan, smoke, and final benchmark results suitable for a PR or release note."
    }
  ],
  fileManifest: srcFilePaths.map((rel) => ({
    path: rel,
    role: rel.startsWith("scripts/")
      ? "validation-or-launcher"
      : rel.startsWith(".codex/")
        ? "codex-config"
        : rel.startsWith(".agents/")
          ? "skill"
          : rel.startsWith("docs/")
            ? "documentation"
            : rel.startsWith("codex-upgrade/")
              ? "evidence-and-benchmark"
              : "project-file",
    description: "Bundled Codex Safe Starter source file."
  })),
  prerequisites: [
    { name: "Git", check: "git --version" },
    { name: "Node.js 20+", check: "node --version" },
    { name: "Bash or PowerShell", check: "bash --version or pwsh -Version" }
  ],
  dependencies: {
    runtime: { node: ">=20" },
    npm: {},
    cli: ["git", "node", "bash", "powershell optional", "codex optional for portable launcher"],
    secrets: [],
    kits: []
  },
  verification: {
    command: "node scripts/journey-bundle.mjs --check && node scripts/smoke.mjs",
    expected: "exit 0"
  },
  selfContained: true,
  orgRequired: false,
  requiredResources: [],
  environment: {
    runtime: "node",
    os: ["macos", "linux", "windows"],
    platforms: ["Codex Desktop", "Codex CLI"],
    notes: "No project install step and no secrets are required for local validation.",
    adaptationNotes:
      "Use the PowerShell bootstrap and portable launcher on Windows; keep optional integrations staged until reviewed."
  },
  createdAt: now,
  updatedAt: now
};

const bundle = {
  manifest,
  kitDoc: read("kit.md"),
  readme: read("docs/public/journey-readme.md"),
  skillFiles: {
    "codex-safe-workflow.md": read(".agents/skills/codex-safe-workflow/SKILL.md")
  },
  toolFiles: {
    "workflow-checklist.md": read(".agents/skills/codex-safe-workflow/references/workflow-checklist.md"),
    "testing.md": read("docs/codex/testing.md"),
    "security.md": read("docs/codex/security.md"),
    "optional-integrations.md": read("docs/codex/optional-integrations.md"),
    "repo-map.md": read("docs/codex/repo_map.md")
  },
  examples: {
    "public-quickstart.md": read("docs/public/quickstart.md")
  },
  assets: {},
  srcFiles
};

function validateBundle(candidate) {
  const failures = [];
  if (candidate.manifest.summary.length > 160) failures.push("manifest.summary exceeds 160 characters");
  for (const key of ["slug", "title", "summary", "version", "model"]) {
    if (!candidate.manifest[key]) failures.push(`manifest missing ${key}`);
  }
  for (const key of ["tags", "inputs", "outputs", "failuresOvercome"]) {
    if (!Array.isArray(candidate.manifest[key]) || candidate.manifest[key].length === 0) {
      failures.push(`manifest.${key} must be non-empty`);
    }
  }
  if (!candidate.manifest.tools.length && !candidate.manifest.skills.length) {
    failures.push("manifest must include at least one tool or skill");
  }
  for (const section of ["## Goal", "## When to Use", "## Setup", "## Steps", "## Constraints", "## Safety Notes"]) {
    if (!candidate.kitDoc.includes(section)) failures.push(`kitDoc missing ${section}`);
  }
  const srcPaths = Object.keys(candidate.srcFiles);
  const manifestPaths = new Set(candidate.manifest.fileManifest.map((entry) => entry.path));
  for (const rel of srcPaths) {
    if (!manifestPaths.has(rel)) failures.push(`fileManifest missing ${rel}`);
    if (path.isAbsolute(rel) || rel.includes("..") || rel.includes("\\")) failures.push(`unsafe srcFiles path ${rel}`);
  }
  if (failures.length) throw new Error(failures.join("\n"));
}

validateBundle(bundle);

const payload = args.has("--request")
  ? {
      bundle,
      author: process.env.JOURNEY_AUTHOR || "kevin-bigham",
      visibility: "public",
      skipRelease: false,
      releaseNotes:
        "Initial Journey release of Codex Safe Starter: a public, no-key, repo-local Codex operating layer with validation, read-only agents, and staged optional integrations."
    }
  : bundle;

if (args.has("--check")) {
  console.log(`journey bundle passed: ${Object.keys(bundle.srcFiles).length} source files, ${bundle.manifest.slug}@${bundle.manifest.version}`);
} else if (outPath) {
  fs.mkdirSync(path.dirname(path.resolve(root, outPath)), { recursive: true });
  fs.writeFileSync(path.resolve(root, outPath), `${JSON.stringify(payload, null, 2)}\n`);
  console.log(`wrote ${outPath}`);
} else {
  process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
}
