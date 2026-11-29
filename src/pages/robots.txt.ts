import type { APIRoute } from "astro";

import { absoluteUrl } from "../lib/urls.ts";

/*
 * Search engines and AI assistants are welcome: being quotable by ChatGPT,
 * Claude, Perplexity and Google's AI answers is part of being found (GEO).
 * To keep your content out of AI training while staying visible in AI search,
 * add for example:
 *   User-agent: GPTBot
 *   Disallow: /
 *   User-agent: Google-Extended
 *   Disallow: /
 */
export const GET: APIRoute = () =>
  new Response(
    [
      "User-agent: *",
      "Allow: /",
      "Disallow: /contact/thanks/",
      "",
      `Sitemap: ${absoluteUrl("/sitemap-index.xml")}`,
      "",
    ].join("\n"),
    {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    },
  );
