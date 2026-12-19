import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";
import browserslist from "browserslist";
import { browserslistToTargets } from "lightningcss";

import { pages } from "./src/config/pages.ts";
import { site } from "./src/config/site.ts";
import { theme } from "./src/config/theme.ts";
import devPicker from "./src/lib/dev-picker/integration.ts";
import { fallbackStack } from "./src/lib/theme-css.ts";

const { heading, body } = theme.fonts;
const variableFontFile = (pkg: string) => `@fontsource-variable/${pkg}/files/${pkg}-latin-wght-normal.woff2`;

const noindexPaths = new Set<string>(
  pages.filter((page) => "noindex" in page && page.noindex).map((page) => page.path),
);

export default defineConfig({
  site: site.url,
  trailingSlash: "always",
  build: { format: "directory" },

  /*
   * Fonts are bundled from npm packages (Fontsource) and served from this
   * site. Nothing is ever loaded from fonts.googleapis.com or any other CDN.
   * To change a font, edit `fonts` in src/config/theme.ts (not here).
   */
  fonts: [
    {
      provider: fontProviders.local(),
      name: heading.name,
      cssVariable: "--font-heading",
      fallbacks: fallbackStack(heading.category).split(","),
      options: { variants: [{ src: [variableFontFile(heading.package)], weight: heading.weights, style: "normal" }] },
    },
    {
      provider: fontProviders.local(),
      name: body.name,
      cssVariable: "--font-body",
      fallbacks: fallbackStack(body.category).split(","),
      options: { variants: [{ src: [variableFontFile(body.package)], weight: body.weights, style: "normal" }] },
    },
  ],

  integrations: [
    /* The "Pick" pill at the bottom of the local preview; never in the built site. */
    devPicker(),
    sitemap({
      filter: (url) => !noindexPaths.has(new URL(url).pathname),
    }),
  ],

  /*
   * Hashes every inline script and style into a Content-Security-Policy meta
   * tag. Everything else may only come from this site, so a hotlinked image,
   * font or script from another server fails in the browser and in the tests.
   * A third-party frame (the click-to-load map) is allowed only by name.
   */
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        ...(site.maps.embed ? (["frame-src https://www.google.com https://maps.google.com"] as const) : []),
      ],
    },
  },

  /* Shiki's inline styles conflict with the CSP; this site has no code blocks. */
  markdown: { syntaxHighlight: false },

  /*
   * CSS is compiled with Lightning CSS for the browsers listed under
   * "browserslist" in package.json (about 99% of visitors worldwide): it adds
   * vendor prefixes and rewrites newer syntax (nesting, media query ranges)
   * so older browsers get working CSS. Modern features such as container
   * queries are used as progressive enhancement on top of layouts that work
   * without them.
   */
  vite: {
    css: {
      transformer: "lightningcss",
      lightningcss: { targets: browserslistToTargets(browserslist()) },
    },
    // Vite lowers CSS during minification using `cssTarget`; keep it in step with browserslist.
    build: {
      cssMinify: "lightningcss",
      cssTarget: ["chrome100", "edge100", "firefox100", "safari15", "ios15", "opera86"],
    },
  },
});
