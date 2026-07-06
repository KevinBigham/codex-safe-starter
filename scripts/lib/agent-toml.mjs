import { exists, listFiles, read } from "./fsx.mjs";

export function parseAgentToml(text) {
  const fields = {};
  const errors = [];
  const lines = text.split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line || line.startsWith("#")) continue;
    if (/^\[[^\]]+\]$/.test(line)) continue;

    const multiline = line.match(/^([A-Za-z0-9_]+)\s*=\s*"""$/);
    if (multiline) {
      const value = [];
      const start = index + 1;
      index += 1;
      while (index < lines.length && lines[index].trim() !== '"""') {
        value.push(lines[index]);
        index += 1;
      }
      if (index >= lines.length) errors.push({ line: start, message: `unterminated multiline value for ${multiline[1]}` });
      fields[multiline[1]] = value.join("\n");
      continue;
    }

    const scalar = line.match(/^([A-Za-z0-9_]+)\s*=\s*"([^"]*)"\s*$/);
    if (scalar) {
      fields[scalar[1]] = scalar[2];
      continue;
    }

    errors.push({ line: index + 1, message: "unsupported TOML shape for project agent" });
  }
  return { fields, errors };
}

export function validateProjectAgents(rootDir, dir, expectedNames, options = {}) {
  const failures = [];
  const requiredFields = options.requiredFields ?? ["name", "description", "developer_instructions"];
  const agentNames = new Map();
  for (const name of expectedNames) {
    const rel = `${dir}/${name}.toml`;
    if (!exists(rootDir, rel)) failures.push(`missing project agent: ${rel}`);
  }
  for (const rel of listFiles(rootDir, dir).filter((item) => item.endsWith(".toml"))) {
    const { fields, errors } = parseAgentToml(read(rootDir, rel));
    for (const error of errors) failures.push(`${rel}:${error.line}: ${error.message}`);
    for (const key of requiredFields) {
      if (!fields[key]) failures.push(`${rel} missing required field ${key}`);
    }
    if (fields.name) {
      if (agentNames.has(fields.name)) failures.push(`duplicate project agent name ${fields.name}: ${agentNames.get(fields.name)} and ${rel}`);
      agentNames.set(fields.name, rel);
    }
    if (options.requireReadOnly && fields.sandbox_mode !== "read-only") failures.push(`${rel} must keep sandbox_mode = "read-only"`);
  }
  for (const name of expectedNames) {
    if (!agentNames.has(name)) failures.push(`missing project agent name ${name}`);
  }
  return { failures };
}
