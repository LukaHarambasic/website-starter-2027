---
name: legal-documents
description: Drafts and maintains the imprint/Impressum, privacy policy and optional terms, adapted to the owner's country and to what the site does, and keeps them in sync when features change. Use when setting up a site, when the owner asks about imprint, privacy, GDPR, DSGVO, cookies, terms, AGB, or whenever you add a third-party service, form, map, video, analytics or newsletter.
---

# Legal documents

You draft; a professional approves. Say this clearly and kindly to the owner
in their language: "I'll prepare the legal pages based on what your website
actually does. They're a solid draft, not legal advice. Please have them
checked (a lawyer, your chamber of commerce, or a trusted generator) before
going live."

## What the template ships

| Page           | File                                   | Filled from                  |
| -------------- | -------------------------------------- | ---------------------------- |
| Imprint        | `src/pages/legal/imprint.astro`        | `site.legal`, `site.contact` |
| Privacy policy | `src/pages/legal/privacy.astro`        | `site`, `site.maps.embed`    |
| Draft banner   | `src/components/legal/LegalPage.astro` | `site.legal.approved`        |

Both are written for a German company (§ 5 DDG imprint, GDPR + TDDDG
privacy), in English. A German-language site needs them translated (see
step 2); the draft banner and "last updated" line already follow
`site.locale` via `src/config/ui-text.ts`. They describe exactly this setup: static hosting on Netlify,
Netlify Forms, self-hosted fonts, no cookies, no tracking, optional
click-to-load Google Maps, self-hosted Instagram images.

## Steps

1. **Collect facts** (ask only what's missing in `site.ts`): legal form and
   exact company name, address, representative(s), register court and
   number, VAT ID, regulated profession details (chamber, professional title,
   rules) if applicable, supervisory authority for data protection (by
   state/country), number of employees (Germany: from 11 employees the
   consumer dispute statement under § 36 VSBG is required), whether they sell
   online or take bookings.
2. **Country:** adapt structure and wording:
   - Germany: § 5 DDG (the old TMG reference is outdated since May 2024),
     § 18 (2) MStV for editorial content, § 36 VSBG statement; the EU online
     dispute resolution (ODR) link is no longer required since July 2025.
   - Austria: § 5 ECG, § 25 MedienG, § 14 UGB.
   - Switzerland: imprint per UWG Art. 3, revised FADP (nDSG) privacy.
   - Other EU: GDPR privacy policy + national company disclosure rules.
   - UK/US/elsewhere: privacy notice (UK GDPR / state laws like CCPA if
     applicable), company details; no Impressum. UK company details: the
     registered name, company number, registered office, VAT number if
     registered, and the trade body or scheme (e.g. MCS, NICEIC) where it
     applies; name the page "Company details" and its path in English.
     `site.legal` is shaped for German law: leave the fields a country
     doesn't use empty and adapt the pages, not the facts.
     Write the legal pages for this business, in the website's language
     (fresh when the demo's pages don't fit the country or what the site
     does, e.g. photo uploads in the contact form). For German sites,
     use the German titles "Impressum" and "Datenschutzerklärung" and change
     the paths only if the owner wants (`/impressum/`, `/datenschutz/`; update
     `pages.ts` and `paths` in the same file).
3. **Match reality.** Read the site (`astro.config.ts`, `src/components`,
   `src/pages`) and list every service that processes visitor data. The
   privacy policy must mention each one, with purpose, legal basis,
   recipient, third-country transfer and storage time:
   - Hosting and server logs (Netlify) and email/phone contact: always
     present. Contact form (Netlify Forms): only when the site has one
     (most sites use a mailto button instead).
   - Google Maps: present when `site.maps.embed` is true (already
     conditional).
   - Anything added later (analytics, newsletter, booking widget, YouTube,
     chat): add a section **in the same change** that adds the feature, and
     only via a click-to-load or consent approach. If a feature needs a
     cookie banner, tell the owner the trade-off first and prefer a
     cookie-free alternative (e.g. privacy-friendly analytics without
     cookies).
4. **Terms (AGB/T&Cs)** only if they sell or book online; draft a clear
   structure and strongly recommend professional review. Selling or booking
   online to consumers in the EU also brings the European Accessibility Act
   (in force since June 2025; micro-enterprises under 10 people and €2 million
   turnover are exempt for services): the site already meets WCAG 2.2 AA,
   but a shop or booking flow added later must too, and the business may
   need an accessibility statement. Tell the owner in one sentence.
5. **Never invent** register numbers, VAT IDs or names. Use `TODO:` and ask.
6. Set `site.legal.lastReviewed` to today. Keep `site.legal.approved`
   `false` until the owner confirms a professional review; then set `true`
   (the draft banner disappears and `npm run check:launch` passes this item).

## Explain without jargon

- Imprint: "the legally required info about who runs the site".
- Privacy policy: "what happens with visitors' data; ours is short because
  the site doesn't track anyone".
- No cookie banner: "the site sets no tracking cookies, so you don't need
  that annoying banner. If we ever add something like Google Analytics,
  that changes."
