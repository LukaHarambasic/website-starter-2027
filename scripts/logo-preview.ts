/**
 * Renders a logo SVG at favicon to poster sizes on light and dark backgrounds
 * into one PNG sheet, so you can judge legibility before showing the owner.
 *
 *   node scripts/logo-preview.ts [src/assets/brand/logo-mark.svg] [--out=logo-preview.png]
 */
import { readFileSync, writeFileSync } from "node:fs";

import { Resvg } from "@resvg/resvg-js";

import { theme } from "../src/config/theme.ts";

const args = process.argv.slice(2);
const file = args.find((arg) => !arg.startsWith("--")) ?? "src/assets/brand/logo-mark.svg";
const out = args.find((arg) => arg.startsWith("--out="))?.split("=")[1] ?? "logo-preview.png";
const source = readFileSync(file, "utf8");
const uri = `data:image/svg+xml;base64,${Buffer.from(source).toString("base64")}`;

const sizes = [16, 32, 48, 96, 180];
const backgrounds = [
  theme.colors.light.bg,
  theme.colors.light.surfaceMuted,
  theme.colors.dark.bg,
  theme.colors.light.primary,
];
const cell = 220;
const rows = backgrounds
  .map(
    (bg, row) =>
      `<rect x="0" y="${String(row * cell)}" width="${String(sizes.length * cell)}" height="${String(cell)}" fill="${bg}"/>` +
      sizes
        .map((size, col) => {
          const x = col * cell + (cell - size) / 2;
          const y = row * cell + (cell - size) / 2;
          return `<image href="${uri}" x="${String(x)}" y="${String(y)}" width="${String(size)}" height="${String(size)}" preserveAspectRatio="xMidYMid meet"/>`;
        })
        .join(""),
  )
  .join("");

const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="${String(sizes.length * cell)}" height="${String(backgrounds.length * cell)}">${rows}</svg>`;
writeFileSync(out, new Resvg(sheet).render().asPng());
console.log(
  `✓ Wrote ${out}: ${String(sizes.length)} sizes (${sizes.join(", ")} px) on ${String(backgrounds.length)} backgrounds. Look at it before showing the owner, then delete it.`,
);
