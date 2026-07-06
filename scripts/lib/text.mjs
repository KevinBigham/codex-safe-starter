import fs from "node:fs";

export function isTextLike(buffer) {
  if (buffer.length === 0) return true;
  if (buffer.includes(0)) return false;
  let printable = 0;
  for (const byte of buffer) {
    if (byte === 9 || byte === 10 || byte === 13 || (byte >= 32 && byte <= 126) || byte >= 128) printable += 1;
  }
  return printable / buffer.length > 0.9;
}

export function sniffTextFile(absPath, options = {}) {
  const sampleBytes = options.sampleBytes ?? 4096;
  if (!fs.existsSync(absPath) || !fs.statSync(absPath).isFile()) return false;
  return isTextLike(fs.readFileSync(absPath).subarray(0, sampleBytes));
}
