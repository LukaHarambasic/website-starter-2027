import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";
import browserslist from "browserslist";
import { browserslistToTargets } from "lightningcss";

import { pages } from "./src/config/pages.ts";
import { site } from "./src/config/site.ts";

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
   * To change a font: `npm install @fontsource-variable/<name>`, then update
   * `name` and `src` below. Keep `cssVariable` as it is.
   */
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Archivo",
      cssVariable: "--font-heading",
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
      options: {
        variants: [
          {
            src: ["@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2"],
            weight: "100 900",
            style: "normal",
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Atkinson Hyperlegible Next",
      cssVariable: "--font-body",
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
      options: {
        variants: [
          {
            src: [
              "@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2",
            ],
            weight: "200 800",
            style: "normal",
          },
        ],
      },
    },
  ],

  integrations: [
    sitemap({
      filter: (url) => !noindexPaths.has(new URL(url).pathname),
    }),
  ],

  /* Hashes every inline script and style into a Content-Security-Policy meta tag. */
  security: {
    csp: site.maps.embed ? { directives: ["frame-src https://www.google.com https://maps.google.com"] } : true,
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
