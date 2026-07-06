export function checkMarkers(text, options = {}) {
  const failures = [];
  for (const marker of options.required ?? []) {
    if (!text.includes(marker)) failures.push(`missing ${marker}`);
  }
  for (const marker of options.forbidden ?? []) {
    if (text.includes(marker)) failures.push(`contains forbidden marker ${marker}`);
  }
  return { failures };
}
