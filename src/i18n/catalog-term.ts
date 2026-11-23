export function catalogTermKey(value: string): string {
  const key = value
    .toLowerCase()
    .replace(/#/g, "_sharp")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
  return `catalogTerms.${key}`;
}
