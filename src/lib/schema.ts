/**
 * schema.org structured data (JSON-LD). Search engines and AI assistants use
 * it to understand who the business is, where it operates and what it offers.
 * Validate the output at https://validator.schema.org.
 */
import { site } from "../config/site.ts";
import { absoluteUrl, ogImagePath } from "./urls.ts";

export type SchemaNode = Record<string, unknown>;

const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const dayCodes = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

/**
 * Turns a schema.org day code ("Mo-Fr", "Tu-Sa", "Mo,We,Fr", "Sa") into day
 * names. Fails the build on a code it can't read, instead of publishing
 * opening hours without days.
 */
function daysOfWeek(code: string): string[] {
  return code.split(",").flatMap((part) => {
    const [from = "", to = from] = part.trim().split("-");
    const start = dayCodes.indexOf(from);
    const end = dayCodes.indexOf(to);
    if (start < 0 || end < start)
      throw new Error(`Unknown opening days "${code}" in site.ts (use e.g. "Mo-Fr", "Tu-Sa", "Mo,We,Fr").`);
    return weekdays.slice(start, end + 1);
  });
}

export function organization(): SchemaNode {
  const { contact } = site;
  return {
    "@type": site.schemaType,
    "@id": orgId,
    name: site.name,
    legalName: site.legal.companyName,
    description: site.description,
    url: `${site.url}/`,
    logo: absoluteUrl("/icon-512.png"),
    image: absoluteUrl("/og/home.png"),
    email: contact.email,
    telephone: contact.phone,
    foundingDate: String(site.foundingYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      postalCode: contact.address.postalCode,
      addressLocality: contact.address.city,
      addressRegion: contact.address.region,
      addressCountry: contact.address.country,
    },
    areaServed: site.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
    openingHoursSpecification: contact.openingHours.map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: daysOfWeek(hours.days),
      opens: hours.opens,
      closes: hours.closes,
    })),
    hasMap: site.maps.url,
    sameAs: Object.values(site.social),
  };
}

export function website(): SchemaNode {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${site.url}/`,
    name: site.name,
    description: site.description,
    inLanguage: site.locale,
    publisher: { "@id": orgId },
  };
}

export function webPage(input: { path: string; title: string; description: string; type?: string }): SchemaNode {
  const url = absoluteUrl(input.path);
  return {
    "@type": input.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: input.title,
    description: input.description,
    inLanguage: site.locale,
    isPartOf: { "@id": websiteId },
    about: { "@id": orgId },
    primaryImageOfPage: absoluteUrl(ogImagePath(input.path)),
  };
}

export function faqPage(items: readonly { title: string; content: readonly string[] }[]): SchemaNode {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.title,
      acceptedAnswer: { "@type": "Answer", text: item.content.join(" ") },
    })),
  };
}

export function service(input: { name: string; description: string; price?: number; currency?: string }): SchemaNode {
  return {
    "@type": "Service",
    name: input.name,
    description: input.description,
    provider: { "@id": orgId },
    areaServed: site.areaServed,
    ...(input.price === undefined
      ? {}
      : {
          offers: {
            "@type": "Offer",
            price: input.price,
            priceCurrency: input.currency ?? "EUR",
          },
        }),
  };
}

/** Wraps nodes in one @graph so entities can reference each other by @id. */
export function graph(nodes: readonly SchemaNode[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replaceAll("<", "\\u003c");
}
