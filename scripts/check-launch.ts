/**
 * Pre-launch checklist. Not part of `npm run verify` (the template itself is
 * never "ready"); run it before going live: npm run check:launch
 *
 * Looks for everything that marks a site as not finished yet: demo content,
 * placeholder values and images, open TODO notes, unapproved legal pages.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import { site } from "../src/config/site.ts";

/** Words that only appear in the template's demo company. */
const DEMO_MARKERS = [
  "Brightfield",
  ...[
    "battery",
    "consultation",
    "family-home",
    "founders",
    "hero",
    "small-business",
    "team",
    "visit",
    "wallbox",
    "why",
  ].map((name) => `solar-${name}.jpg`),
];

const problems: string[] = [];
const walk = (dir: string): string[] =>
  existsSync(dir)
    ? readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        return statSync(path).isDirectory() ? walk(path) : [path];
      })
    : [];
const sources = walk("src").filter((file) => /\.(astro|ts|md|mdx|css)$/.test(file));

if (site.url.endsWith(".netlify.app"))
  problems.push("site.url still points to a netlify.app address. Set your own domain in src/config/site.ts.");
if (site.demoNotice)
  problems.push("site.demoNotice is set: the footer says this is a demo. Delete it in src/config/site.ts.");
if (!site.legal.approved)
  problems.push(
    "The legal pages are not approved yet (site.legal.approved is false). Have them checked, then set it to true.",
  );

const config = readFileSync("src/config/site.ts", "utf8");
if (/\.example\b|000000/.test(config))
  problems.push('src/config/site.ts still contains placeholder values (".example" addresses or "000000").');

for (const file of sources) {
  const text = readFileSync(file, "utf8");
  const demo = DEMO_MARKERS.find((marker) => text.includes(marker));
  if (demo) problems.push(`${file} still contains demo content ("${demo}").`);
  if (text.includes("@demo-section"))
    problems.push(`${file} is a demo section. Design this site's own sections (design-sections skill) and delete it.`);
  const todos = text.split("\n").filter((line) => /\bTODO:/.test(line)).length;
  if (todos > 0) problems.push(`${file} has ${String(todos)} open TODO note(s). Resolve them with the owner.`);
}

for (const image of DEMO_MARKERS.filter((marker) => marker.endsWith(".jpg"))) {
  if (existsSync(join("src/assets/images", image)))
    problems.push(`src/assets/images/${image} is a demo placeholder. Delete it once nothing uses it.`);
}
for (const file of walk("src/assets/images").filter((path) => /\/placeholder-[^/]+$/.test(path))) {
  problems.push(`${file} is a placeholder photo. Replace it with the owner's real photo.`);
}

if (existsSync("BRAND.md") && /Onboarding:\s*demo/i.test(readFileSync("BRAND.md", "utf8")))
  problems.push("BRAND.md still describes the demo company. Run the brand-onboarding skill.");

if (problems.length > 0) {
  console.error(`Not ready to launch yet:\n${problems.map((problem) => `  ✗ ${problem}`).join("\n")}`);
  process.exit(1);
}
console.log("✓ Ready to launch.");
