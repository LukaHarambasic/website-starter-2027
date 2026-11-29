import type { APIRoute } from "astro";

import { site } from "../config/site.ts";
import { theme } from "../config/theme.ts";

export const GET: APIRoute = () =>
  Response.json({
    name: site.name,
    short_name: site.name,
    description: site.description,
    lang: site.locale,
    start_url: "/",
    display: "browser",
    background_color: theme.colors.light.bg,
    theme_color: theme.colors.light.primary,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  });
