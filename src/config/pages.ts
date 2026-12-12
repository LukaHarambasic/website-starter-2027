/**
 * The page registry. Every page of the site is listed here exactly once.
 * Navigation, footer, sitemap, llms.txt, social images and the page checks
 * are all generated from this list, so a page that is not here does not
 * exist as far as the site is concerned.
 *
 * This template is built for small sites: 1 to 10 content pages.
 * `npm run check:pages` fails when there are more.
 */
type PageKind = "content" | "legal" | "utility";

export interface PageEntry {
  /** URL path with a trailing slash, e.g. "/about/". */
  path: `/${string}`;
  /** `<title>` and social image headline. Aim for 30 to 60 characters. */
  title: string;
  /** Meta description. Aim for 70 to 160 characters. */
  description: string;
  /** Label in the header navigation. Omit to keep the page out of it. */
  nav?: string;
  /** Label in the footer. Omit to keep the page out of it. */
  footer?: string;
  kind: PageKind;
  /** Keep search engines away (thank-you pages, 404). */
  noindex?: boolean;
}

export const pages = [
  {
    path: "/",
    title: "Trockenbau und Altbausanierung in Ludwigshafen",
    description:
      "IVO-BAU saniert seit 2003 Altbauten in Ludwigshafen und Umgebung und übernimmt den Innenausbau im Neubau: Trockenbau, Fliesen, Spachteltechnik.",
    kind: "content",
    footer: "Start",
  },
  {
    path: "/leistungen/",
    title: "Trockenbau, Altbausanierung und Fliesen",
    description:
      "Decken, Trennwände, Dachausbau, Renovierung, Bad- und Terrassensanierung und venezianische Spachteltechnik von IVO-BAU aus Ludwigshafen.",
    nav: "Leistungen",
    footer: "Leistungen",
    kind: "content",
  },
  {
    path: "/referenzen/",
    title: "Referenzen: Schulen, Banken und Betriebe",
    description:
      "Eine Auswahl unserer Arbeiten: Decken und Trockenbau an vier Schulen der Stadt Ludwigshafen, Renovierungen in Mannheim, Frankenthal und Lampertheim.",
    nav: "Referenzen",
    footer: "Referenzen",
    kind: "content",
  },
  {
    path: "/kontakt/",
    title: "Kontakt und Anfrage für Ihr Bauvorhaben",
    description:
      "Beschreiben Sie Ihr Bauvorhaben oder rufen Sie Ivo Harambasic an: 0621 657 90 90. IVO-BAU, Edigheimer Straße 44, Ludwigshafen am Rhein.",
    nav: "Kontakt",
    footer: "Kontakt",
    kind: "content",
  },
  {
    path: "/impressum/",
    title: "Impressum",
    description: "Anbieterkennzeichnung von IVO-BAU, Inhaber Ivo Harambasic, Ludwigshafen am Rhein.",
    footer: "Impressum",
    kind: "legal",
  },
  {
    path: "/datenschutz/",
    title: "Datenschutzerklärung",
    description: "Wie IVO-BAU auf dieser Website und bei Anfragen personenbezogene Daten verarbeitet.",
    footer: "Datenschutz",
    kind: "legal",
  },
  {
    path: "/kontakt/danke/",
    title: "Danke für Ihre Anfrage",
    description: "Ihre Anfrage ist angekommen. Ivo Harambasic meldet sich bei Ihnen.",
    kind: "utility",
    noindex: true,
  },
  {
    path: "/404/",
    title: "Seite nicht gefunden",
    description: "Diese Seite gibt es nicht. Hier finden Sie unsere Leistungen, Referenzen und den Kontakt.",
    kind: "utility",
    noindex: true,
  },
] as const satisfies readonly PageEntry[];

export type PagePath = (typeof pages)[number]["path"];

/**
 * Pages that components link to on their own (the contact form, the map
 * notice, the 404 page, robots.txt). Rename a page above? Update it here
 * too; the type check makes sure every path exists.
 */
export const paths = {
  home: "/",
  contact: "/kontakt/",
  thanks: "/kontakt/danke/",
  privacy: "/datenschutz/",
  imprint: "/impressum/",
} as const satisfies Record<string, PagePath>;

export const MAX_CONTENT_PAGES = 10;

export function getPage(path: PagePath): PageEntry {
  const page = pages.find((entry) => entry.path === path);
  if (!page) throw new Error(`Page ${path} is missing from src/config/pages.ts`);
  return page;
}

export const navPages = pages.filter((page): page is Extract<(typeof pages)[number], { nav: string }> => "nav" in page);
export const footerPages = pages.filter(
  (page): page is Extract<(typeof pages)[number], { footer: string }> => "footer" in page,
);
