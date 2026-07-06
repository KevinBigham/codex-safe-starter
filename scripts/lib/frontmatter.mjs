import path from "node:path";
import { listFiles, read } from "./fsx.mjs";

export function parseFrontmatter(text) {
  const clean = text.replace(/^\uFEFF/, "");
  const match = clean.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n/);
  if (!match) return { fields: {}, error: "missing-frontmatter" };
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z0-9_-]+):\s*(.+?)\s*$/);
    if (field) fields[field[1]] = field[2].replace(/^["']|["']$/g, "");
  }
  return { fields };
}

export function validateSkillTree(rootDir, dir) {
  const failures = [];
  const names = new Map();
  const skillFiles = listFiles(rootDir, dir).filter((rel) => path.basename(rel) === "SKILL.md");
  if (!skillFiles.length) failures.push(`no canonical repo skills found under ${dir}`);
  for (const rel of skillFiles) {
    const { fields, error } = parseFrontmatter(read(rootDir, rel));
    if (error) {
      failures.push(`${rel} missing YAML frontmatter`);
      continue;
    }
    for (const key of ["name", "description"]) {
      if (!fields[key]) failures.push(`${rel} frontmatter missing ${key}`);
    }
    if (fields.name) {
      if (names.has(fields.name)) failures.push(`duplicate canonical skill name ${fields.name}: ${names.get(fields.name)} and ${rel}`);
      names.set(fields.name, rel);
    }
  }
  return { failures, names };
}
