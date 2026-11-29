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
    title: "Anbau, Umbau und Rohbau in Lüneburg",
    description:
      "Maurerbetrieb aus Lüneburg seit 1987: Anbauten, Aufstockungen, Umbau im Bestand und Rohbau. Feste Ansprechpartnerin, eigene Leute, ehrliche Termine.",
    kind: "content",
    footer: "Start",
  },
  {
    path: "/leistungen/",
    title: "Leistungen: Anbau, Umbau, Rohbau, Maurerarbeiten",
    description:
      "Anbau und Aufstockung, Umbau und Sanierung im Bestand, Rohbau für Einfamilienhäuser und kleinere Maurerarbeiten im Raum Lüneburg, mit Preisbeispielen.",
    nav: "Leistungen",
    footer: "Leistungen",
    kind: "content",
  },
  {
    path: "/projekte/",
    title: "Projekte aus Lüneburg und Umgebung",
    description:
      "Anbauten, Aufstockungen und Sanierungen, die wir in den letzten Jahren rund um Lüneburg gebaut haben, mit Größe, Bauzeit und dem, was schwierig war.",
    nav: "Projekte",
    footer: "Projekte",
    kind: "content",
  },
  {
    path: "/ueber-uns/",
    title: "Über uns: ein Familienbetrieb seit 1987",
    description:
      "Heinrich Holtkamp gründete den Betrieb 1987, seit 2019 führt ihn seine Tochter Mareike. Heute bauen 14 Leute und 2 Azubis mit uns.",
    nav: "Über uns",
    footer: "Über uns",
    kind: "content",
  },
  {
    path: "/kontakt/",
    title: "Kontakt und Termin vor Ort in Lüneburg",
    description:
      "Erzählen Sie uns von Ihrem Vorhaben. Wir melden uns innerhalb von zwei Werktagen und kommen für eine erste Einschätzung kostenlos vorbei.",
    nav: "Kontakt",
    footer: "Kontakt",
    kind: "content",
  },
  {
    path: "/impressum/",
    title: "Impressum",
    description: "Angaben zur Holtkamp Bau GmbH: Anschrift, Handelsregister, Umsatzsteuer-ID, Kammer und Kontakt.",
    footer: "Impressum",
    kind: "legal",
  },
  {
    path: "/datenschutz/",
    title: "Datenschutzerklärung",
    description: "Wie die Holtkamp Bau GmbH personenbezogene Daten auf dieser Website und bei Anfragen verarbeitet.",
    footer: "Datenschutz",
    kind: "legal",
  },
  {
    path: "/kontakt/danke/",
    title: "Danke für Ihre Nachricht",
    description: "Ihre Nachricht ist angekommen. Wir melden uns innerhalb von zwei Werktagen.",
    kind: "utility",
    noindex: true,
  },
  {
    path: "/404/",
    title: "Seite nicht gefunden",
    description: "Diese Seite gibt es nicht. Hier finden Sie unsere Leistungen, Projekte und den Weg zu uns.",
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
