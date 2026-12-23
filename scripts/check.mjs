// Checks every skill has name/description frontmatter, and that every BlabJet tool a skill names
// is one the BlabJet MCP server really has (listed in scripts/tools.txt, or read from BlabJet's source).
import { readdirSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const src = process.env.BLABJET_MCP_SOURCE; // optional: path to BlabJet's src/lib/mcp.ts to refresh the list
const known = new Set(
  (src && existsSync(src) ? [...readFileSync(src, "utf8").matchAll(/name: "(blabjet_[a-z_]+)"/g)].map((m) => m[1]) : readFileSync(path.join(root, "scripts/tools.txt"), "utf8").split(/\s+/)).filter(Boolean),
);
let failures = 0;
const fail = (m) => { failures++; console.error("✗ " + m); };
const dirs = readdirSync(path.join(root, "skills"), { withFileTypes: true }).filter((d) => d.isDirectory());
for (const d of dirs) {
  const file = path.join(root, "skills", d.name, "SKILL.md");
  if (!existsSync(file)) { fail(`${d.name}: no SKILL.md`); continue; }
  const text = readFileSync(file, "utf8");
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!fm) { fail(`${d.name}: no frontmatter`); continue; }
  const name = /^name:\s*(.+)$/m.exec(fm[1])?.[1].trim();
  const desc = /^description:\s*(.+)$/m.exec(fm[1])?.[1].trim();
  if (name !== d.name) fail(`${d.name}: name is "${name}", should match the folder`);
  if (!desc || desc.length < 20) fail(`${d.name}: description missing or too short`);
  for (const [, tool] of text.matchAll(/\b(blabjet_[a-z_]+)\b/g)) if (!known.has(tool)) fail(`${d.name}: unknown tool ${tool}`);
}
console.log(failures ? `${failures} problem(s) in ${dirs.length} skills` : `✓ ${dirs.length} skills OK, ${known.size} BlabJet tools known`);
process.exit(failures ? 1 : 0);
