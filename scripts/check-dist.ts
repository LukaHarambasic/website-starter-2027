/**
 * Checks the built site in dist/ the way a strict reviewer would:
 * broken internal links, SEO basics on every page, no photo shown twice on
 * one page, no third-party requests
 * (fonts, scripts, styles), and a JavaScript budget. Run after a build:
 * npm run check:dist
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

import { site } from "../src/config/site.ts";

const dist = "dist";
const INITIAL_JS_BUDGET = 10 * 1024;
const CSS_BUDGET = 25 * 1024;

const htmlFiles: string[] = [];
const walk = (dir: string) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith(".html")) htmlFiles.push(path);
  }
};
if (!existsSync(dist)) {
  console.error("dist/ is missing. Run `npm run build` first.");
  process.exit(1);
}
walk(dist);

const errors: string[] = [];
const gz = (file: string) => gzipSync(readFileSync(join(dist, file))).length;
const exists = (path: string) => {
  const clean = decodeURIComponent(path.split(/[?#]/)[0] ?? "");
  const target = join(dist, clean);
  return existsSync(target) && (statSync(target).isFile() || existsSync(join(target, "index.html")));
};

for (const file of htmlFiles) {
  const page = `/${relative(dist, file)}`;
  const html = readFileSync(file, "utf8");
  const count = (pattern: RegExp) => (html.match(pattern) ?? []).length;

  if (count(/<h1[\s>]/g) !== 1) errors.push(`${page}: needs exactly one <h1>, found ${String(count(/<h1[\s>]/g))}.`);
  if (!/<html lang="[a-z]{2}/.test(html)) errors.push(`${page}: <html> has no lang attribute.`);
  if (!/<title>[^<]{10,}<\/title>/.test(html)) errors.push(`${page}: missing or very short <title>.`);
  if (!/<meta name="description" content="[^"]{50,}"/.test(html))
    errors.push(`${page}: missing or short meta description.`);
  if (!html.includes('rel="canonical"')) errors.push(`${page}: missing canonical link.`);
  if (!html.includes('property="og:image"')) errors.push(`${page}: missing og:image.`);
  if (/<img(?![^>]*\salt=)[^>]*>/.test(html)) errors.push(`${page}: an <img> has no alt attribute.`);
  if (html.includes("dev-picker") || html.includes("data-astro-source-file")) {
    errors.push(`${page}: contains the dev-only element picker. It must only run in \`npm run dev\`.`);
  }
  // Anything the page itself loads must come from this site: scripts, styles,
  // fonts, images and media. Plain links (<a href>) and the map's click-to-load
  // iframe (no src until the visitor clicks) are fine.
  const loaded = [
    ...html.matchAll(/<(?:script|img|source|video|audio|iframe|embed)\b[^>]*\s(?:src|srcset|poster)="([^"]+)"/g),
    ...html.matchAll(
      /<link\b(?=[^>]*\srel="(?:stylesheet|preload|modulepreload|icon|apple-touch-icon)")[^>]*\shref="([^"]+)"/g,
    ),
    ...html.matchAll(/url\(\s*['"]?([^'")]+)/g),
  ].map((match) => match[1] ?? "");
  const external = loaded.filter((url) => /^(?:https?:)?\/\//.test(url) && !url.startsWith(site.url));
  if (external.length) {
    errors.push(`${page}: loads from another server (${external[0] ?? ""}). Bundle it or self-host it.`);
  }

  // The same photo twice on one page reads as filler and tells visitors there is little real work to show.
  const photos = [...html.matchAll(/<img\b[^>]*\ssrc="\/_astro\/([^./"]+)\./g)].map((match) => match[1] ?? "");
  for (const photo of new Set(photos.filter((name, index) => photos.indexOf(name) !== index))) {
    errors.push(
      `${page}: the image "${photo}" is shown more than once. Use a different photo (or a labelled placeholder).`,
    );
  }

  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    if (href && !href.startsWith("//") && !exists(href)) errors.push(`${page}: broken link ${href}`);
  }
  for (const [, srcset] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const candidate of (srcset ?? "").split(",")) {
      const url = candidate.trim().split(" ")[0];
      if (url?.startsWith("/") && !exists(url)) errors.push(`${page}: broken image ${url}`);
    }
  }

  const scripts = [...html.matchAll(/<script type="module" src="(\/[^"]+)"/g)].map((match) => match[1] ?? "");
  const jsBytes = scripts.reduce((total, src) => total + gz(src), 0);
  if (jsBytes > INITIAL_JS_BUDGET) {
    errors.push(
      `${page}: ${String(Math.round(jsBytes / 1024))} KB of JavaScript loads up front (budget ${String(INITIAL_JS_BUDGET / 1024)} KB). Load components lazily.`,
    );
  }
  const styles = [...html.matchAll(/<link rel="stylesheet" href="(\/[^"]+)"/g)].map((match) => match[1] ?? "");
  const cssBytes = styles.reduce((total, href) => total + gz(href), 0);
  if (cssBytes > CSS_BUDGET)
    errors.push(`${page}: ${String(Math.round(cssBytes / 1024))} KB of CSS (budget ${String(CSS_BUDGET / 1024)} KB).`);
}

for (const required of [
  "robots.txt",
  "sitemap-index.xml",
  "llms.txt",
  "favicon.ico",
  "favicon.svg",
  "manifest.webmanifest",
  "404.html",
]) {
  if (!existsSync(join(dist, required))) errors.push(`dist/${required} is missing.`);
}

if (errors.length > 0) {
  console.error(errors.map((error) => `✗ ${error}`).join("\n"));
  process.exit(1);
}
console.log(
  `✓ ${String(htmlFiles.length)} pages checked: links, SEO tags, repeated images, no CDNs, JS and CSS budgets.`,
);
