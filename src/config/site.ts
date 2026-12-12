/**
 * Everything about the business lives here: name, contact details, legal
 * entity, social profiles. Pages, SEO tags, structured data, social images,
 * llms.txt and the legal pages all read from this file, so change it once.
 *
 * Agents: the `brand-onboarding` skill fills this file in with the owner.
 */
import type { PagePath } from "./pages.ts";

export type SocialNetwork = "linkedin" | "instagram" | "facebook" | "x" | "youtube" | "tiktok" | "github";

export const site = {
  /** Public name of the business, as customers know it. */
  name: "IVO-BAU",
  /** Short line under the name, used in the footer and social images. */
  tagline: "Trockenbau und Altbausanierung in Ludwigshafen am Rhein",
  /**
   * Shown at the bottom of every page, for demo and example sites only.
   * Delete it for a real business (`npm run check:launch` reminds you).
   */
  demoNotice:
    "Entwurf für eine neue Website von IVO-BAU, erstellt aus den Inhalten von ivo-bau.de. Die Bilder sind Platzhalter für echte Fotos." as
      string | undefined,
  /** One or two sentences. Default meta description and llms.txt summary. */
  description:
    "IVO-BAU aus Ludwigshafen am Rhein saniert und baut seit 2003 Altbauten um und übernimmt den Innenausbau im Neubau: Trockenbau, Altbausanierung, Fliesen und venezianische Spachteltechnik.",
  /** Production URL without a trailing slash. Set this before going live. */
  url: "https://www.ivo-bau.de",
  /** BCP 47 language tag of the content, e.g. "en", "de", "en-GB". */
  locale: "de",
  /** Open Graph locale, e.g. "en_US", "de_DE". */
  ogLocale: "de_DE",

  contact: {
    email: "info@ivo-bau.de",
    phone: "+49 621 6579090",
    phoneDisplay: "0621 657 90 90",
    address: {
      street: "Edigheimer Straße 44",
      postalCode: "67069",
      city: "Ludwigshafen am Rhein",
      region: "Rheinland-Pfalz",
      country: "DE",
    },
    /**
     * `days` is the schema.org code (Mo-Fr, Mo-Sa, Sa, Su...), `label` how it is
     * shown to visitors. Shown on the contact page, footer and in structured data.
     */
    // TODO: Telefonzeiten beim Inhaber erfragen (auf ivo-bau.de stehen keine).
    openingHours: [] as { days: string; label: string; opens: string; closes: string }[],
  },

  /** Legal entity behind the site. Used by the imprint and privacy policy. */
  legal: {
    // TODO: Rechtsform beim Inhaber erfragen (auf ivo-bau.de steht keine).
    companyName: "IVO-BAU, Inhaber Ivo Harambasic",
    representative: "Ivo Harambasic",
    /** Only for companies in the commercial register; leave empty otherwise. */
    registerCourt: undefined as string | undefined,
    registerNumber: undefined as string | undefined,
    vatId: "DE227493639",
    /** Person responsible for editorial content (DE: § 18 Abs. 2 MStV). */
    contentResponsible: "Ivo Harambasic, Edigheimer Straße 44, 67069 Ludwigshafen am Rhein",
    /** Date the legal pages were last reviewed, ISO format. */
    lastReviewed: "2026-12-12",
    /**
     * Set to true only after the owner (ideally with a lawyer) has checked the
     * legal pages. While false, they show a visible "draft" notice and
     * `npm run check:launch` refuses to call the site ready.
     */
    approved: false as boolean,
    // TODO: Handwerksrolle klären. Fliesenleger ist seit 2020 wieder zulassungspflichtig; dann hier Berufsangaben ergänzen.
    /** DE: consumer dispute resolution statement (§ 36 VSBG). */
    consumerDisputeResolution:
      "Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
    /** Data protection supervisory authority responsible for you. */
    supervisoryAuthority: {
      name: "Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Rheinland-Pfalz",
      url: "https://www.datenschutz.rlp.de",
    },
  },

  /**
   * Google Maps. `url` is the link to your Google Business Profile or a maps
   * search for your address (shown as "Open in Google Maps"). With
   * `embed: true` the contact page shows a map that loads only after the
   * visitor clicks (no Google request before consent, GDPR-friendly), and the
   * privacy policy adds a Google Maps section automatically.
   */
  maps: {
    url: "https://g.page/ivo-bau?share",
    embed: true as boolean,
  },

  /**
   * The one main action, shown as the button in the header on every page.
   * Use the same wording for the main button in the hero and closing band.
   */
  primaryCta: { label: "Bauvorhaben anfragen", href: "/kontakt/" } satisfies { label: string; href: PagePath },

  /** Full profile URLs. Remove what you don't use. */
  social: {} as Partial<Record<SocialNetwork, string>>,

  /**
   * schema.org type for structured data. Use "LocalBusiness" (or a subtype
   * like "Electrician", "Restaurant", "Dentist") for businesses with a place
   * customers visit or a service area, "Organization" otherwise.
   */
  schemaType: "GeneralContractor",
  /** Regions you serve. Helps local search and AI answers. */
  // TODO: Einsatzgebiet beim Inhaber erfragen; bisher nur die Orte der Referenzen.
  areaServed: ["Ludwigshafen am Rhein", "Mannheim", "Frankenthal", "Lampertheim"],
  foundingYear: 2003,
} as const;
