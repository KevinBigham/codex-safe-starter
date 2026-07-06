import { exists, listFiles, read } from "./fsx.mjs";

export function checkTemplateDrift(rootDir, options) {
  const templateDir = options.templateDir;
  const homeDir = options.homeDir;
  const refreshHint = options.refreshHint ?? "run bootstrap with --refresh";
  const warnings = [];
  if (!exists(rootDir, homeDir)) return { warnings };
  for (const rel of listFiles(rootDir, templateDir).filter((item) => !item.endsWith(".bak"))) {
    const homeRel = rel.replace(new RegExp(`^${templateDir.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/`), `${homeDir}/`);
    if (!exists(rootDir, homeRel)) {
      warnings.push(`portable home missing template file: ${homeRel}`);
      continue;
    }
    if (read(rootDir, rel) !== read(rootDir, homeRel)) warnings.push(`portable home template drift: ${homeRel}; ${refreshHint}`);
  }
  return { warnings };
}

export function checkHomeAgents(rootDir, options) {
  const agentsDir = options.agentsDir;
  const warnings = [];
  if (!exists(rootDir, agentsDir)) return { warnings };
  for (const rel of listFiles(rootDir, agentsDir).filter((item) => item.endsWith(".toml") && !item.endsWith(".bak"))) {
    const text = read(rootDir, rel);
    if (!/\bdeveloper_instructions\s*=/.test(text)) warnings.push(`stale non-template portable-home agent; delete manually if unused: rm ${rel}`);
    if (/\bsandbox_mode\s*=\s*"(?!(?:read-only)")/.test(text)) warnings.push(`portable home agent is not read-only: ${rel}`);
  }
  return { warnings };
}
