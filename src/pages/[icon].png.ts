import type { APIRoute, GetStaticPaths } from "astro";

import { markPng } from "../lib/icons.ts";

const sizes = { "apple-touch-icon": 180, "icon-192": 192, "icon-512": 512 } as const;

export const getStaticPaths = (() =>
  Object.entries(sizes).map(([icon, size]) => ({ params: { icon }, props: { size } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const { size } = props as { size: number };
  return new Response(markPng(size), { headers: { "Content-Type": "image/png" } });
};
