import type { APIRoute, GetStaticPaths } from "astro";

import { pages } from "../../config/pages.ts";
import { site } from "../../config/site.ts";
import { renderOgImage } from "../../lib/og.ts";
import { ogSlug } from "../../lib/urls.ts";

export const getStaticPaths = (() =>
  pages.map((page) => ({
    params: { slug: ogSlug(page.path) },
    props: {
      title: page.path === "/" ? site.tagline : page.title,
      eyebrow: page.path === "/" ? undefined : "nav" in page ? page.nav : "footer" in page ? page.footer : undefined,
    },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { title, eyebrow } = props as { title: string; eyebrow?: string };
  const png = await renderOgImage({ title, eyebrow });
  return new Response(png, { headers: { "Content-Type": "image/png" } });
};
