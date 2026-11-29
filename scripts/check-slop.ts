/**
 * Automated part of the no-ai-slop skill. Reads the rules from
 * .agents/skills/no-ai-slop/banned-patterns.json and checks:
 *   - fonts configured in astro.config.ts
 *   - CSS in src/ (.css and <style> in .astro)
 *   - built HTML in dist/ (markup rules and visible copy)
 * Errors fail the check; warnings are listed for a human look.
 * Run after a build: npm run check:slop
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

interface Rule {
  pattern?: string;
  name?: string;
  message: string;
  severity: "error" | "warning";
}

interface Rules {
  copy?: Rule[];
  fonts?: Rule[];
  css?: Rule[];
  html?: Rule[];
}

const rulesFile = ".agents/skills/no-ai-slop/banned-patterns.json";
if (!existsSync(rulesFile)) {
  console.log(`- ${rulesFile} not found; skipping.`);
  process.exit(0);
}
const rules = JSON.parse(readFileSync(rulesFile, "utf8")) as Rules;

const walk = (dir: string, extensions: string[]): string[] =>
  existsSync(dir)
    ? readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) return walk(path, extensions);
        return extensions.some((extension) => name.endsWith(extension)) ? [path] : [];
      })
    : [];

interface Finding {
  severity: Rule["severity"];
  where: string;
  message: string;
  match: string;
}
const findings: Finding[] = [];

const scan = (text: string, where: string, list: Rule[] | undefined) => {
  for (const rule of list ?? []) {
    if (!rule.pattern) continue;
    // No "u" flag: the emoji rules use surrogate-pair ranges.
    const regex = new RegExp(rule.pattern, "gi");
    for (const match of text.matchAll(regex)) {
      findings.push({ severity: rule.severity, where, message: rule.message, match: match[0].slice(0, 60) });
    }
  }
};

// Fonts: names in astro.config.ts `fonts` entries.
const config = readFileSync("astro.config.ts", "utf8");
const fontNames = [...config.matchAll(/name:\s*"([^"]+)"/g)].map((match) => match[1] ?? "");
for (const rule of rules.fonts ?? []) {
  const banned = (rule.name ?? rule.pattern ?? "").toLowerCase();
  for (const font of fontNames) {
    if (banned && font.toLowerCase() === banned) {
      findings.push({ severity: rule.severity, where: "astro.config.ts", message: rule.message, match: font });
    }
  }
}

// CSS: global stylesheets and <style> blocks in components.
for (const file of walk("src", [".css", ".astro"])) {
  const source = readFileSync(file, "utf8");
  const css = file.endsWith(".css")
    ? source
    : [...source.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((match) => match[1] ?? "").join("\n");
  scan(css, file, rules.css);
}

// Built HTML: markup rules on the raw HTML, copy rules on the visible text.
if (!existsSync("dist")) {
  console.error("dist/ is missing. Run `npm run build` first.");
  process.exit(1);
}
for (const file of walk("dist", [".html"])) {
  const html = readFileSync(file, "utf8");
  const where = `/${relative("dist", file)}`;
  scan(html, where, rules.html);
  const text = html
    .replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/[ \t]+/g, " ");
  scan(text, where, rules.copy);
}

const errors = findings.filter((finding) => finding.severity === "error");
const warnings = findings.filter((finding) => finding.severity === "warning");
const print = (list: Finding[], symbol: string) => {
  const grouped = new Map<string, Finding[]>();
  for (const finding of list) grouped.set(finding.message, [...(grouped.get(finding.message) ?? []), finding]);
  for (const [message, items] of grouped) {
    const places = [...new Set(items.map((item) => `${item.where} ("${item.match.trim()}")`))].slice(0, 4);
    console.log(
      `${symbol} ${message}\n    ${places.join("\n    ")}${items.length > 4 ? `\n    …and ${String(items.length - 4)} more` : ""}`,
    );
  }
};

print(warnings, "⚠");
print(errors, "✗");
if (errors.length > 0) {
  console.error(`\n${String(errors.length)} AI-slop error(s). See the no-ai-slop skill for better alternatives.`);
  process.exit(1);
}
console.log(`✓ No AI-slop errors${warnings.length > 0 ? ` (${String(warnings.length)} warning(s) to review)` : ""}.`);
