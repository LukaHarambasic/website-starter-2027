import { site } from "../config/site.ts";

/** Absolute URL for a site path, e.g. "/about/" -> "https://example.com/about/". */
export function absoluteUrl(path: string): string {
  return new URL(path, `${site.url}/`).toString();
}

/** File name of a page's social image, e.g. "/about/" -> "about", "/" -> "home". */
export function ogSlug(path: string): string {
  const slug = path.replace(/^\/|\/$/g, "").replaceAll("/", "-");
  return slug === "" ? "home" : slug;
}

export function ogImagePath(path: string): string {
  return `/og/${ogSlug(path)}.png`;
}
