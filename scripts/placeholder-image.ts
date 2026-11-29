/**
 * Makes an honest placeholder photo while the owner's real photos are on
 * their way: a calm image in the brand colors with an icon and a line that
 * says which photo belongs here. Visitors can tell it is a placeholder, and
 * `npm run check:launch` lists every one still in use.
 *
 *   node scripts/placeholder-image.ts "Team on the building site" --icon=hard-hat [--name=team] [--ratio=4/3]
 *
 * Writes src/assets/images/placeholder-<name>.jpg (1600 px wide). Icon names:
 * phosphoricons.com.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import sharp from "sharp";

import { theme } from "../src/config/theme.ts";

const args = process.argv.slice(2);
const label = args.find((arg) => !arg.startsWith("--"));
const option = (name: string, fallback: string) =>
  args.find((arg) => arg.startsWith(`--${name}=`))?.split("=")[1] ?? fallback;

if (!label) {
  console.error('Usage: node scripts/placeholder-image.ts "What the photo will show" --icon=camera [--name=file-name]');
  process.exit(1);
}

const icon = option("icon", "camera");
const name = option(
  "name",
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, ""),
);
const [rw, rh] = option("ratio", "4/3").split("/").map(Number);
const width = 1600;
const height = Math.round((width * (rh ?? 3)) / (rw ?? 4));
const { surfaceMuted, textMuted } = theme.colors.light;
const pkg = theme.fonts.body.package;
const font = readFileSync(join("node_modules", `@fontsource/${pkg}`, "files", `${pkg}-latin-400-normal.woff`));
const iconSvg = readFileSync(
  join("node_modules/@phosphor-icons/core/assets/duotone", `${icon}-duotone.svg`),
  "utf8",
).replace(/currentColor/g, textMuted);

const svg = await satori(
  {
    type: "div",
    props: {
      style: {
        width,
        height,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        background: surfaceMuted,
        color: textMuted,
        fontFamily: "Body",
        fontSize: 64,
        textAlign: "center",
      },
      children: [
        {
          type: "img",
          props: {
            src: `data:image/svg+xml;base64,${Buffer.from(iconSvg).toString("base64")}`,
            width: 220,
            height: 220,
          },
        },
        { type: "div", props: { style: { maxWidth: width * 0.75 }, children: label } },
      ],
    },
  },
  { width, height, fonts: [{ name: "Body", data: font, weight: 400 }] },
);

const out = `src/assets/images/placeholder-${name}.jpg`;
const png = new Resvg(svg).render().asPng();
writeFileSync(out, await sharp(png).jpeg({ quality: 82 }).toBuffer());
console.log(`✓ Wrote ${out}. Replace it with the real photo before launch.`);
