/**
 * Social share images (Open Graph), rendered at build time with Satori and
 * resvg: one 1200x630 PNG per page, in the brand colors and fonts, with the
 * logo mark. Shown when a page is shared on LinkedIn, WhatsApp, Slack, etc.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { Resvg } from "@resvg/resvg-js";
import satori from "satori";

import { site } from "../config/site.ts";
import { theme } from "../config/theme.ts";

const fontFile = (pkg: string, file: string) => readFileSync(join(process.cwd(), "node_modules", pkg, "files", file));

/*
 * Satori needs static (non-variable) .woff or .ttf files. These packages are
 * the static versions of the site fonts; change them together with the fonts
 * in astro.config.ts.
 */
const fonts = [
  {
    name: "Heading",
    data: fontFile("@fontsource/archivo", "archivo-latin-700-normal.woff"),
    weight: 700 as const,
  },
  {
    name: "Body",
    data: fontFile("@fontsource/atkinson-hyperlegible-next", "atkinson-hyperlegible-next-latin-400-normal.woff"),
    weight: 400 as const,
  },
  {
    name: "Body",
    data: fontFile("@fontsource/atkinson-hyperlegible-next", "atkinson-hyperlegible-next-latin-700-normal.woff"),
    weight: 700 as const,
  },
];

const mark = readFileSync(join(process.cwd(), "src/assets/brand/logo-mark.svg"), "utf8");
const markUri = `data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}`;

type Node = { type: string; props: Record<string, unknown> & { children?: Node | string | (Node | string)[] } };
const h = (
  type: string,
  style: Record<string, unknown>,
  children?: Node["props"]["children"],
  extra: Record<string, unknown> = {},
): Node => ({
  type,
  props: { style, children, ...extra },
});

export async function renderOgImage({
  title,
  eyebrow,
}: {
  title: string;
  eyebrow?: string | undefined;
}): Promise<Uint8Array<ArrayBuffer>> {
  const c = theme.colors.light;
  const host = new URL(site.url).host;

  const tree = h(
    "div",
    {
      width: 1200,
      height: 630,
      display: "flex",
      position: "relative",
      background: c.bg,
      color: c.text,
      fontFamily: "Body",
    },
    [
      h("div", {
        position: "absolute",
        right: -180,
        top: -220,
        width: 460,
        height: 460,
        borderRadius: 9999,
        background: c.accent,
      }),
      h("div", { position: "absolute", left: 0, bottom: 0, width: 1200, height: 16, background: c.primary }),
      h(
        "div",
        {
          position: "absolute",
          top: 72,
          left: 80,
          right: 80,
          bottom: 88,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        },
        [
          h("div", { display: "flex", alignItems: "center", gap: 20 }, [
            h("img", { width: 72, height: 72 }, undefined, { src: markUri, width: 72, height: 72 }),
            h("div", { fontFamily: "Heading", fontSize: 36, fontWeight: 700 }, site.name),
          ]),
          h("div", { display: "flex", flexDirection: "column", gap: 20, maxWidth: 880 }, [
            ...(eyebrow
              ? [
                  h(
                    "div",
                    { fontSize: 28, fontWeight: 700, color: c.primary, textTransform: "uppercase", letterSpacing: 2 },
                    eyebrow,
                  ),
                ]
              : []),
            h(
              "div",
              {
                fontFamily: "Heading",
                fontSize: title.length > 40 ? 68 : 80,
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: -2,
              },
              title,
            ),
          ]),
          h("div", { display: "flex", justifyContent: "space-between", gap: 40, fontSize: 24, color: c.textMuted }, [
            h("div", { flex: 1 }, site.tagline),
            h("div", { fontWeight: 700, color: c.text, whiteSpace: "nowrap" }, host),
          ]),
        ],
      ),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts });
  return new Uint8Array(new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng());
}
