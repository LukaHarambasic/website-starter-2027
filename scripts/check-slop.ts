/**
 * Automated part of the no-ai-slop skill. Reads the rules from
 * .agents/skills/no-ai-slop/banned-patterns.json and checks:
 *   - fonts and colors configured in src/config/theme.ts
 *   - CSS in src/ (.css and <style> in .astro)
 *   - built HTML in dist/ (markup rules and visible copy)
 * Errors fail the check; warnings are listed for a human look.
 * Run after a build: npm run check:slop
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import { theme } from "../src/config/theme.ts";

interface Rule {
  pattern?: string;
  name?: string;
  message: string;
  severity: "error" | "warning";
  /**
   * Budget per file: a device that is fine once becomes a tell when
   * repeated, so the rule only reports when it matches more than `max`
   * times on one page. Idea from taste-skill's device budget
   * (github.com/Leonxlnx/taste-skill, MIT, references/copy-voice.md).
   */
  max?: number;
  /**
   * Match letter case exactly (the default ignores case). For rules that
   * need to tell a capital letter from a small one, e.g. a sentence start.
   */
  caseSensitive?: boolean;
  /** Where the rule's idea comes from (credit only, not used by the check). */
  source?: string;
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
    const regex = new RegExp(rule.pattern, rule.caseSensitive ? "g" : "gi");
    const matches = [...text.matchAll(regex)];
    if (rule.max !== undefined && matches.length <= rule.max) continue;
    for (const match of matches) {
      findings.push({ severity: rule.severity, where, message: rule.message, match: match[0].slice(0, 60) });
    }
  }
};

// Fonts: the two fonts set in src/config/theme.ts.
const fontNames = Object.values(theme.fonts).map((font) => font.name);
for (const rule of rules.fonts ?? []) {
  const banned = (rule.name ?? rule.pattern ?? "").toLowerCase();
  for (const font of fontNames) {
    if (banned && font.toLowerCase() === banned) {
      findings.push({ severity: rule.severity, where: "src/config/theme.ts", message: rule.message, match: font });
    }
  }
}

// Theme colors: the hex rules (e.g. default "AI purple") run on src/config/theme.ts,
// the only place colors are allowed.
const palette = Object.entries(theme.colors).flatMap(([mode, colors]) =>
  Object.entries(colors).map(([token, value]) => `${mode}.${token}: ${value};`),
);
scan(
  palette.join("\n"),
  "src/config/theme.ts",
  (rules.css ?? []).filter((rule) => rule.pattern?.startsWith("#")),
);

/*
 * Cream backgrounds: a warm off-white page or surface (beige, ivory, paper)
 * is one of the most common AI looks. Background tokens in light mode must be
 * a neutral white or carry a tint from the brand that is not warm yellow or
 * orange. Measured as hue 20-70 degrees with a visible tint (the spread
 * between the strongest and weakest channel) on a light color.
 * Source: Jonah West, "20 Signs a Design Is AI Slop" (2026); impeccable's
 * detector (pbakaus/impeccable, Apache-2.0) flags cream the same way.
 */
const isCream = (hex: string) => {
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!match) return false;
  const [r, g, b] = match.slice(1).map((part) => Number.parseInt(part, 16)) as [number, number, number];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const spread = max - min;
  if (min < 200 || spread < 6) return false;
  // Hue in degrees (HSV), only needed for the warm range.
  const hue =
    max === r
      ? (60 * ((g - b) / spread) + 360) % 360
      : max === g
        ? 60 * ((b - r) / spread) + 120
        : 60 * ((r - g) / spread) + 240;
  return hue >= 20 && hue <= 70;
};
const backgroundTokens = ["bg", "surface", "surfaceMuted"] as const;
for (const token of backgroundTokens) {
  const value = theme.colors.light[token];
  if (isCream(value)) {
    findings.push({
      severity: "error",
      where: "src/config/theme.ts",
      message:
        "Cream background (warm off-white, beige, ivory, paper). One of the most common AI looks. Use white or a light neutral, or a light tint of the brand's own color that is not warm yellow or orange.",
      match: `light.${token}: ${value}`,
    });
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

/**
 * Astro escapes ' and " in every expression (&#39;, &quot;), so copy rules
 * with an apostrophe ("we're excited") only match after decoding.
 */
const namedEntities: Record<string, string> = { nbsp: " ", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">" };
const decodeEntities = (value: string) =>
  value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code: string) => {
    if (code.startsWith("#x") || code.startsWith("#X")) return String.fromCodePoint(parseInt(code.slice(2), 16));
    if (code.startsWith("#")) return String.fromCodePoint(Number(code.slice(1)));
    return namedEntities[code.toLowerCase()] ?? entity;
  });

// Built HTML: markup rules on the raw HTML, copy rules on the visible text.
if (!existsSync("dist")) {
  console.error("dist/ is missing. Run `npm run build` first.");
  process.exit(1);
}
for (const file of walk("dist", [".html"])) {
  const html = readFileSync(file, "utf8");
  const where = `/${relative("dist", file)}`;
  scan(html, where, rules.html);
  // The <title> is checked on its own and without the per-page budgets: it
  // usually repeats the h1 by design, and visitors don't read it on the page.
  const title = /<title[^>]*>([\s\S]*?)<\/title>/.exec(html)?.[1] ?? "";
  scan(
    decodeEntities(title),
    where,
    rules.copy?.filter((rule) => rule.max === undefined),
  );
  // The meta description is what search engines and AI assistants quote, so
  // it gets the same copy rules (again without the per-page budgets).
  const description = /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i.exec(html)?.[1] ?? "";
  scan(
    decodeEntities(description),
    where,
    rules.copy?.filter((rule) => rule.max === undefined),
  );
  const text = html
    .replace(/<head[\s\S]*?<\/head>/, " ")
    .replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, "\n")
    .replace(/[ \t]+/g, " ");
  scan(decodeEntities(text), where, rules.copy);
}

/*
 * Accepted words: a warning that is literally true for this business (a
 * locksmith "unlocks" doors) can be accepted in slop-allow.json, with the
 * reason, e.g. {"allow": [{"match": "unlock", "reason": "we are locksmiths"}]}.
 * Errors cannot be accepted.
 */
const allowFile = "slop-allow.json";
const allowed = new Set(
  existsSync(allowFile)
    ? (JSON.parse(readFileSync(allowFile, "utf8")) as { allow: { match: string }[] }).allow.map((entry) =>
        entry.match.toLowerCase(),
      )
    : [],
);
const isAllowed = (finding: Finding) =>
  finding.severity === "warning" && allowed.has(finding.match.trim().toLowerCase());

const errors = findings.filter((finding) => finding.severity === "error");
const warnings = findings.filter((finding) => finding.severity === "warning" && !isAllowed(finding));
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
