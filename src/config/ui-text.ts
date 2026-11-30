/**
 * The small fixed texts of the site's interface: menu, form labels, error
 * messages, map notice, footer headings, screen reader hints. They follow
 * the website language (`site.locale`), so a German site never shows an
 * English "Menu" or "Send message".
 *
 * Business copy (headlines, services, calls to action) does NOT belong here:
 * it lives in the pages and in src/config/site.ts.
 *
 * Need another language? Copy the `en` block, translate every string, and add
 * it under its language code (the part of `site.locale` before the dash).
 */
import { site } from "./site.ts";

const en = {
  skipToContent: "Skip to content",
  home: "home",
  menu: "Menu",
  closeMenu: "Close menu",
  callUs: (number: string) => `Call us: ${number}`,
  mainNav: "Main",
  mainNavMobile: "Main (mobile)",
  footerNav: "Footer",
  footerPages: "Pages",
  footerContact: "Contact",
  socialMedia: "Social media",
  onNetwork: (name: string, network: string) => `${name} on ${network} (opens in a new tab)`,
  newTab: "(opens in a new tab)",
  colorTheme: "Color theme",
  themeSystem: "System",
  themeLight: "Light",
  themeDark: "Dark",
  optional: "(optional)",
  fieldMissing: (label: string) => `Please fill in “${label}”.`,
  fieldInvalid: (label: string) => `Please check the format of “${label}”.`,
  formName: "Name",
  formEmail: "Email",
  formEmailInvalid: "Please enter an email address like name@example.com.",
  formPhone: "Phone",
  formPhoneHelp: "If you prefer a call back.",
  formPostcode: "Postcode",
  formPostcodeHelp: "So we can check that you're within our area.",
  formTopic: "What can we help with?",
  formMessage: "Message",
  formPhotos: "Photos",
  formPhotosHelp: "One photo per field, up to 8 MB together. Larger photos are welcome by email.",
  formAddress: "Address of the building",
  formSend: "Send message",
  formTitle: "Send us a message",
  formPrivacyBefore: "We only use your details to answer your request. Read our",
  privacyPolicy: "privacy policy",
  honeypot: "Leave this empty:",
  otherWays: "Other ways to reach us",
  openInMaps: "Open in Google Maps",
  showMap: "Show map",
  mapNote: "Showing the map loads it from Google, which receives your IP address. See our",
  mapTitle: "Map showing our location",
  faqTitle: "Frequently asked questions",
  featured: "Our recommendation",
  allReviews: "Read all reviews",
  recentWork: "Recent work",
  followInstagram: "Follow on Instagram",
  followHandle: (handle: string) => `Follow @${handle} on Instagram for new projects.`,
  opensInstagram: "(opens Instagram in a new tab)",
  portraitOf: (name: string) => `Portrait of ${name}`,
  legalDraft: "Draft.",
  legalDraftText: "This text is a template and has not been checked by a lawyer yet.",
  lastUpdated: "Last updated:",
};

type UiText = typeof en;

const de: UiText = {
  skipToContent: "Zum Inhalt springen",
  home: "Startseite",
  menu: "Menü",
  closeMenu: "Menü schließen",
  callUs: (number: string) => `Anrufen: ${number}`,
  mainNav: "Hauptmenü",
  mainNavMobile: "Hauptmenü (mobil)",
  footerNav: "Fußzeile",
  footerPages: "Seiten",
  footerContact: "Kontakt",
  socialMedia: "Soziale Medien",
  onNetwork: (name, network) => `${name} auf ${network} (öffnet in neuem Tab)`,
  newTab: "(öffnet in neuem Tab)",
  colorTheme: "Farbschema",
  themeSystem: "System",
  themeLight: "Hell",
  themeDark: "Dunkel",
  optional: "(optional)",
  fieldMissing: (label) => `Bitte füllen Sie „${label}“ aus.`,
  fieldInvalid: (label) => `Bitte prüfen Sie das Format von „${label}“.`,
  formName: "Name",
  formEmail: "E-Mail",
  formEmailInvalid: "Bitte geben Sie eine E-Mail-Adresse wie name@beispiel.de ein.",
  formPhone: "Telefon",
  formPhoneHelp: "Falls Sie lieber zurückgerufen werden möchten.",
  formPostcode: "Postleitzahl",
  formPostcodeHelp: "Damit wir prüfen können, ob Sie in unserem Einsatzgebiet liegen.",
  formTopic: "Worum geht es?",
  formMessage: "Nachricht",
  formPhotos: "Fotos",
  formPhotosHelp: "Ein Foto pro Feld, zusammen bis 8 MB. Größere Fotos gern per E-Mail.",
  formAddress: "Adresse des Hauses",
  formSend: "Nachricht senden",
  formTitle: "Schreiben Sie uns",
  formPrivacyBefore: "Wir nutzen Ihre Angaben nur, um Ihre Anfrage zu beantworten. Mehr in unserer",
  privacyPolicy: "Datenschutzerklärung",
  honeypot: "Bitte leer lassen:",
  otherWays: "So erreichen Sie uns außerdem",
  openInMaps: "In Google Maps öffnen",
  showMap: "Karte anzeigen",
  mapNote: "Beim Anzeigen wird die Karte von Google geladen; Google erhält dabei Ihre IP-Adresse. Siehe unsere",
  mapTitle: "Karte mit unserem Standort",
  faqTitle: "Häufige Fragen",
  featured: "Unsere Empfehlung",
  allReviews: "Alle Bewertungen lesen",
  recentWork: "Aktuelle Arbeiten",
  followInstagram: "Auf Instagram folgen",
  followHandle: (handle) => `Neue Projekte zeigen wir auf Instagram unter @${handle}.`,
  opensInstagram: "(öffnet Instagram in neuem Tab)",
  portraitOf: (name) => `Porträt von ${name}`,
  legalDraft: "Entwurf.",
  legalDraftText: "Dieser Text ist eine Vorlage und wurde noch nicht anwaltlich geprüft.",
  lastUpdated: "Stand:",
};

const texts: Record<string, UiText> = { en, de };

/** Interface texts in the website's language (falls back to English). */
export const ui: UiText = texts[site.locale.split("-")[0] ?? "en"] ?? en;
