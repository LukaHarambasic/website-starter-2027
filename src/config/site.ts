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
  name: "Brightfield Solar",
  /** Short line under the name, used in the footer and social images. */
  tagline: "Solar power for homes and small businesses in Hamburg",
  /**
   * Shown at the bottom of every page, for demo and example sites only.
   * Delete it for a real business (`npm run check:launch` reminds you).
   */
  demoNotice:
    "This is a demo website. Brightfield Solar, its people, reviews and figures are invented, and the photos are AI-generated." as
      string | undefined,
  /** One or two sentences. Default meta description and llms.txt summary. */
  description:
    "Brightfield Solar plans, installs and maintains rooftop solar systems and home batteries for homeowners and small businesses in Hamburg and Schleswig-Holstein.",
  /** Production URL without a trailing slash. Set this before going live. */
  url: "https://brightfield-solar.netlify.app",
  /** BCP 47 language tag of the content, e.g. "en", "de", "en-GB". */
  locale: "en",
  /** Open Graph locale, e.g. "en_US", "de_DE". */
  ogLocale: "en_GB",

  contact: {
    email: "hello@brightfield-solar.example",
    phone: "+49 40 1234567",
    phoneDisplay: "040 123 45 67",
    address: {
      street: "Hafenstraße 12",
      postalCode: "20459",
      city: "Hamburg",
      region: "Hamburg",
      country: "DE",
    },
    /**
     * `days` is the schema.org code (Mo-Fr, Tu-Sa, Mo,We,Fr, Sa...), `label` how it is
     * shown to visitors. Shown on the contact page, footer and in structured data.
     */
    openingHours: [{ days: "Mo-Fr", label: "Mon–Fri", opens: "08:00", closes: "17:00" }],
  },

  /** Legal entity behind the site. Used by the imprint and privacy policy. */
  legal: {
    companyName: "Brightfield Solar GmbH",
    representative: "Jana Petersen (Managing Director)",
    registerCourt: "Amtsgericht Hamburg",
    registerNumber: "HRB 000000",
    vatId: "DE000000000",
    /** Person responsible for editorial content (DE: § 18 Abs. 2 MStV). */
    contentResponsible: "Jana Petersen, Hafenstraße 12, 20459 Hamburg",
    /** Date the legal pages were last reviewed, ISO format. */
    lastReviewed: "2026-11-29",
    /**
     * Set to true only after the owner (ideally with a lawyer) has checked the
     * legal pages. While false, they show a visible "draft" notice and
     * `npm run check:launch` refuses to call the site ready.
     */
    approved: false as boolean,
    /**
     * Regulated professions only (DE: § 5 (1) no. 5 DDG), e.g. trades in the
     * Handwerksrolle, doctors, lawyers, architects. Remove for other businesses.
     */
    profession: {
      title: "Elektrotechnikermeister (master electrician), awarded in Germany",
      chamber: "Handwerkskammer Hamburg, Holstenwall 12, 20355 Hamburg",
      register: "Entered in the Handwerksrolle (register of craftsmen) of the Handwerkskammer Hamburg",
      rules: "Handwerksordnung (HwO), www.gesetze-im-internet.de/hwo",
    },
    /** DE: consumer dispute resolution statement (§ 36 VSBG), required from 11 employees. */
    consumerDisputeResolution:
      "We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.",
    /** Data protection supervisory authority responsible for you. */
    supervisoryAuthority: {
      name: "Der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit",
      url: "https://datenschutz-hamburg.de",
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
    url: "https://www.google.com/maps/search/?api=1&query=Hafenstra%C3%9Fe+12%2C+20459+Hamburg",
    embed: true as boolean,
  },

  /**
   * The one main action, shown as the button in the header on every page.
   * Use the same wording for the main button in the hero and closing band.
   */
  primaryCta: { label: "Get a free quote", href: "/contact/" } satisfies { label: string; href: PagePath },

  /** Full profile URLs. Remove what you don't use. */
  social: {
    linkedin: "https://www.linkedin.com/company/brightfield-solar-example",
    instagram: "https://www.instagram.com/brightfield.solar.example",
  } as Partial<Record<SocialNetwork, string>>,

  /**
   * schema.org type for structured data. Use "LocalBusiness" (or a subtype
   * like "Electrician", "Restaurant", "Dentist") for businesses with a place
   * customers visit or a service area, "Organization" otherwise.
   */
  schemaType: "Electrician",
  /** Regions you serve. Helps local search and AI answers. */
  areaServed: ["Hamburg", "Schleswig-Holstein"],
  foundingYear: 2016,
} as const;
