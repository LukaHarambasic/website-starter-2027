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
    title: "Rooftop solar and batteries in Hamburg",
    description:
      "Brightfield Solar designs and installs rooftop solar and home batteries in Hamburg. Fixed prices, our own installers and a 25-year performance guarantee.",
    kind: "content",
    footer: "Home",
  },
  {
    path: "/solutions/",
    title: "Solar, batteries and EV charging in Hamburg",
    description:
      "Rooftop solar, home batteries, wallboxes and maintenance plans for homes and small businesses in Hamburg, planned and installed by our own team.",
    nav: "Solutions",
    footer: "Solutions",
    kind: "content",
  },
  {
    path: "/pricing/",
    title: "Solar prices in Hamburg with fixed quotes",
    description:
      "Transparent prices for solar systems, batteries and maintenance. Every quote is fixed, itemised and includes installation, permits and grid registration.",
    nav: "Pricing",
    footer: "Pricing",
    kind: "content",
  },
  {
    path: "/about/",
    title: "About our solar electricians in Hamburg",
    description:
      "Since 2016 our electricians have installed 1,812 solar systems in Hamburg. Meet the founders and the team, and learn how we work.",
    nav: "About",
    footer: "About",
    kind: "content",
  },
  {
    path: "/contact/",
    title: "Contact and free solar consultation in Hamburg",
    description:
      "Tell us about your roof and we will send a fixed quote within five working days. Call, email or use the form to book a free on-site visit.",
    nav: "Contact",
    footer: "Contact",
    kind: "content",
  },
  {
    path: "/legal/imprint/",
    title: "Imprint",
    description: "Legal information about Brightfield Solar GmbH: address, register entry, VAT ID and contact.",
    footer: "Imprint",
    kind: "legal",
  },
  {
    path: "/legal/privacy/",
    title: "Privacy policy",
    description: "How Brightfield Solar GmbH processes personal data on this website and when you contact us.",
    footer: "Privacy",
    kind: "legal",
  },
  {
    path: "/contact/thanks/",
    title: "Thank you for your message",
    description: "We received your message and will reply within one working day.",
    kind: "utility",
    noindex: true,
  },
  {
    path: "/404/",
    title: "Page not found",
    description:
      "The page you are looking for does not exist. Find our solar services, prices and contact details here.",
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
  contact: "/contact/",
  thanks: "/contact/thanks/",
  privacy: "/legal/privacy/",
  imprint: "/legal/imprint/",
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
