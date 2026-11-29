/**
 * Turns the business name into an SVG wordmark with the letters as vector
 * paths (no font needed to display it). Uses the static heading font.
 *
 *   node scripts/logo-wordmark.ts "Brand Name" [--color=#17201b] [--weight=700]
 *     [--font=node_modules/@fontsource/<font>/files/<font>-latin-700-normal.woff]
 *     [--tracking=-0.02] [--out=src/assets/brand/logo-wordmark.svg]
 */
import { readFileSync, writeFileSync } from "node:fs";

import satori from "satori";

const args = process.argv.slice(2);
const text = args.find((arg) => !arg.startsWith("--"));
const option = (name: string, fallback: string) =>
  args.find((arg) => arg.startsWith(`--${name}=`))?.split("=")[1] ?? fallback;

if (!text) {
  console.error('Usage: node scripts/logo-wordmark.ts "Brand Name" [--color=#hex] [--font=path.woff] [--out=file.svg]');
  process.exit(1);
}

const font = option("font", "node_modules/@fontsource/archivo/files/archivo-latin-700-normal.woff");
const color = option("color", "#17201b");
const weight = Number(option("weight", "700")) as 700;
const tracking = Number(option("tracking", "-0.02"));
const out = option("out", "src/assets/brand/logo-wordmark.svg");
const size = 120;

const svg = await satori(
  {
    type: "div",
    props: {
      style: {
        display: "flex",
        fontFamily: "Wordmark",
        fontSize: size,
        fontWeight: weight,
        color,
        letterSpacing: `${String(tracking)}em`,
        lineHeight: 1,
      },
      children: text,
    },
  },
  {
    width: Math.ceil(text.length * size * 0.75),
    height: Math.ceil(size * 1.25),
    fonts: [{ name: "Wordmark", data: readFileSync(font), weight }],
  },
);

writeFileSync(out, svg);
console.log(`✓ Wrote ${out}. Check it with: node scripts/logo-preview.ts ${out}`);
