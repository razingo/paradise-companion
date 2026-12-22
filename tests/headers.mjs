// Reads the file _headers: a path at the start of a line, and below it, set in, its headers. A line with ! takes one away again.
export function headerRules(text) {
  const rules = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || line.startsWith('#')) continue;
    if (!/^\s/.test(line)) rules.push({ path: line.trim(), headers: {} });
    else if (!line.trim().startsWith('!')) {
      const [, name, value] = line.match(/^\s+([\w-]+): (.+)$/);
      rules.at(-1).headers[name.toLowerCase()] = value;
    }
  }
  return rules;
}
