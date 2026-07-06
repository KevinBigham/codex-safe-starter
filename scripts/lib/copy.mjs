import fs from "node:fs";
import path from "node:path";

export const DEFAULT_CLEAN_COPY_EXCLUDES = new Set([".git", ".codex-home", ".claude-home", ".cache", ".tmp", "node_modules", ".promptfoo"]);

export function copyCleanRepo(source, destination, options = {}) {
  const excludes = options.excludes ?? DEFAULT_CLEAN_COPY_EXCLUDES;
  fs.cpSync(source, destination, {
    recursive: true,
    dereference: false,
    filter: (src) => {
      const rel = path.relative(source, src);
      if (!rel) return true;
      return !rel.split(path.sep).some((segment) => excludes.has(segment));
    }
  });
}
