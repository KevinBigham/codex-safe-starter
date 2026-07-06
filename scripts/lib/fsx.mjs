import fs from "node:fs";
import path from "node:path";

function normalize(rel) {
  return rel.split(path.sep).join("/");
}

export function listFiles(rootDir, subDir = ".", options = {}) {
  const skipDirs = options.skipDirs ?? new Set();
  const absolute = path.join(rootDir, subDir);
  if (!fs.existsSync(absolute)) return [];
  const out = [];
  for (const entry of fs.readdirSync(absolute, { withFileTypes: true })) {
    if (entry.isDirectory() && skipDirs.has(entry.name)) continue;
    const full = path.join(absolute, entry.name);
    const rel = normalize(path.relative(rootDir, full));
    if (entry.isDirectory()) out.push(...listFiles(rootDir, rel, options));
    else out.push(rel);
  }
  return out;
}

export function exists(rootDir, rel) {
  return fs.existsSync(path.join(rootDir, rel));
}

export function read(rootDir, rel) {
  return fs.readFileSync(path.join(rootDir, rel), "utf8");
}

export function readJson(rootDir, rel) {
  try {
    return { value: JSON.parse(read(rootDir, rel)) };
  } catch (error) {
    return { error };
  }
}
