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
  name: "Holtkamp Bau",
  /** Short line under the name, used in the footer and social images. */
  tagline: "Anbau, Umbau und Rohbau in Lüneburg und Umgebung",
  /**
   * Shown at the bottom of every page, for demo and example sites only.
   * Delete it for a real business (`npm run check:launch` reminds you).
   */
  demoNotice:
    "Dies ist eine Demo-Website. Holtkamp Bau, die Personen, Bewertungen und Zahlen sind erfunden, die Fotos sind KI-generiert." as
      string | undefined,
  /** One or two sentences. Default meta description and llms.txt summary. */
  description:
    "Holtkamp Bau ist ein Maurer- und Betonbaubetrieb in Lüneburg. Seit 1987 bauen wir Anbauten, Aufstockungen und Rohbauten und sanieren Häuser im Bestand, im Umkreis von 35 km.",
  /** Production URL without a trailing slash. Set this before going live. */
  url: "https://holtkamp-bau.netlify.app",
  /** BCP 47 language tag of the content, e.g. "en", "de", "en-GB". */
  locale: "de",
  /** Open Graph locale, e.g. "en_US", "de_DE". */
  ogLocale: "de_DE",

  contact: {
    email: "buero@holtkamp-bau.example",
    phone: "+49 4131 000000",
    phoneDisplay: "04131 00 00 00",
    address: {
      street: "Am Hasenburger Bach 14",
      postalCode: "21335",
      city: "Lüneburg",
      region: "Niedersachsen",
      country: "DE",
    },
    /**
     * `days` is the schema.org code (Mo-Fr, Mo-Sa, Sa, Su...), `label` how it is
     * shown to visitors. Shown on the contact page, footer and in structured data.
     */
    openingHours: [{ days: "Mo-Fr", label: "Mo–Fr", opens: "07:00", closes: "16:00" }],
  },

  /** Legal entity behind the site. Used by the imprint and privacy policy. */
  legal: {
    companyName: "Holtkamp Bau GmbH",
    representative: "Mareike Holtkamp (Geschäftsführerin)",
    registerCourt: "Amtsgericht Lüneburg",
    registerNumber: "HRB 000000",
    vatId: "DE000000000",
    /** Person responsible for editorial content (DE: § 18 Abs. 2 MStV). */
    contentResponsible: "Mareike Holtkamp, Am Hasenburger Bach 14, 21335 Lüneburg",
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
      title: "Maurer- und Betonbauermeisterin (verliehen in der Bundesrepublik Deutschland)",
      chamber: "Handwerkskammer Braunschweig-Lüneburg-Stade, Burgstraße 2, 38100 Braunschweig",
      register: "Eingetragen in die Handwerksrolle der Handwerkskammer Braunschweig-Lüneburg-Stade",
      rules: "Handwerksordnung (HwO), www.gesetze-im-internet.de/hwo",
    },
    /** DE: consumer dispute resolution statement (§ 36 VSBG), required from 11 employees. */
    consumerDisputeResolution:
      "Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
    /** Data protection supervisory authority responsible for you. */
    supervisoryAuthority: {
      name: "Die Landesbeauftragte für den Datenschutz Niedersachsen",
      url: "https://www.lfd.niedersachsen.de",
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
    url: "https://www.google.com/maps/search/?api=1&query=Am+Hasenburger+Bach+14%2C+21335+L%C3%BCneburg",
    embed: true as boolean,
  },

  /**
   * The one main action, shown as the button in the header on every page.
   * Use the same wording for the main button in the hero and closing band.
   */
  primaryCta: { label: "Bauvorhaben besprechen", href: "/kontakt/" } satisfies { label: string; href: PagePath },

  /** Full profile URLs. Remove what you don't use. */
  social: {
    instagram: "https://www.instagram.com/holtkamp.bau.example",
  } as Partial<Record<SocialNetwork, string>>,

  /**
   * schema.org type for structured data. Use "LocalBusiness" (or a subtype
   * like "Electrician", "Restaurant", "Dentist") for businesses with a place
   * customers visit or a service area, "Organization" otherwise.
   */
  schemaType: "GeneralContractor",
  /** Regions you serve. Helps local search and AI answers. */
  areaServed: ["Lüneburg", "Landkreis Lüneburg", "Landkreis Harburg", "Uelzen"],
  foundingYear: 1987,
} as const;
