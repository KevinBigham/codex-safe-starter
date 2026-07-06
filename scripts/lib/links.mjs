import { exists, listFiles, read } from "./fsx.mjs";

export function checkReferencedPaths(rootDir, options) {
  const docs = options.docs.filter((rel) => exists(rootDir, rel));
  const prefixes = options.prefixes ?? new Set();
  const extensions = options.extensions ?? /\.(md|toml|mjs|js|json|yaml|yml|sh|ps1|diff)$/i;
  const allowMarker = options.allowMarker ?? "path-check: allow";
  const failures = [];
  const pathLike = /`([^`\n]+)`/g;
  for (const rel of docs) {
    const lines = read(rootDir, rel).split(/\r?\n/);
    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];
      if (line.includes(allowMarker) || (lines[index - 1] ?? "").includes(allowMarker)) continue;
      for (const match of line.matchAll(pathLike)) {
        const candidate = match[1].trim();
        if (
          !candidate ||
          candidate.includes(" ") ||
          candidate.includes("*") ||
          candidate.includes("{") ||
          candidate.includes("<") ||
          candidate.includes(">") ||
          candidate.includes("://") ||
          candidate.startsWith("/") ||
          candidate.startsWith("~") ||
          candidate.startsWith("-")
        ) {
          continue;
        }
        if (!extensions.test(candidate)) continue;
        if (!candidate.includes("/") && !candidate.startsWith(".")) continue;
        const top = candidate.split("/")[0];
        if (candidate.includes("/") && !prefixes.has(top)) continue;
        if (!exists(rootDir, candidate)) failures.push(`${rel} references missing path ${candidate}`);
      }
    }
  }
  return { failures };
}

export function docsUnder(rootDir, dir) {
  return listFiles(rootDir, dir).filter((rel) => rel.endsWith(".md"));
}
