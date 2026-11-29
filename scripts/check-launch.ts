/**
 * Pre-launch checklist. Not part of `npm run verify` (the template itself is
 * never "ready"); run it before going live: npm run check:launch
 */
import { readFileSync } from "node:fs";

import { site } from "../src/config/site.ts";

const problems: string[] = [];
const raw = readFileSync("src/config/site.ts", "utf8");

if (site.url.endsWith(".netlify.app"))
  problems.push("site.url still points to a netlify.app address. Set your own domain in src/config/site.ts.");
if (/example|000000/.test(raw))
  problems.push('src/config/site.ts still contains placeholder values ("example", "000000").');
if (!site.legal.approved)
  problems.push(
    "The legal pages are not approved yet (site.legal.approved is false). Have them checked, then set it to true.",
  );
if (raw.includes("Brightfield")) problems.push('The demo company "Brightfield" is still in src/config/site.ts.');

const pagesWithDemo = ["src/pages/index.astro", "src/pages/about.astro"].filter((file) =>
  readFileSync(file, "utf8").includes("Brightfield"),
);
for (const file of pagesWithDemo) problems.push(`${file} still contains demo content.`);

if (problems.length > 0) {
  console.error(`Not ready to launch yet:\n${problems.map((problem) => `  ✗ ${problem}`).join("\n")}`);
  process.exit(1);
}
console.log("✓ Ready to launch.");
