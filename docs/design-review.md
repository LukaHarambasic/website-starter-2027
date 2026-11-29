# Design review: Brightfield Solar (template demo)

Reviewed 29 November 2026 against
[`design-standards.md`](design-standards.md) (criteria C1 to C12).
The review covers the five content pages at 390 px and 1440 px, in light and
dark mode, from the production build. The images are placeholder
illustrations, so this review judges how the layouts treat imagery, not the
artwork itself.

**Overall:** a calm, competent site that is already clearly better than the
average AI-built page. The copy is specific (kWp, euros, weeks, named grid
operator), the proof is sourced and dated, and the structure is familiar.
The weak spots were systemic rather than in the content:

- doubled gaps and boxes around everything gave the pages a template rhythm
- the strongest proof was set in the smallest type
- English text hyphenated mid-word, and pricing and contact had layout bugs
- several images did not show what their section was about
- a few facts disagreed between pages

Status column: **fixed** = changed in this pass, **open** = needs the
owner or a later decision.

## Findings

### 1. The map placeholder clips its own text (high, C9, fixed)

- **What:** on the contact page the "Show map" box overlapped the map icon
  with "Brightfield Solar" and cut off the privacy note. The same address
  and "Open in Google Maps" link appeared twice, directly above each other.
- **Evidence:** `src/components/ui/MapEmbed.astro` (the `.map` rule) had a
  fixed `aspect-ratio: 4 / 3` with `overflow: hidden`, so the content
  overflowed in the narrow sidebar column. Screenshot contact-1440-light: the
  icon sits on top of the business name. Contact-390-dark: the note ends
  mid-sentence.
- **Why it matters:** this is the page where people decide to get in touch.
  Visibly broken layout there reads as carelessness ("typos signal
  disregard", NN/g "Trust or bust").
- **Fix:** the placeholder now grows with its content, and the ratio applies
  only once the map has loaded (`.map--loaded`). There is a new
  `details={false}` prop, which `ContactSection.astro` uses so the address
  isn't shown twice.

### 2. Two sections with the same background stacked into a double gap (high, C8, fixed)

- **What:** the gaps were uneven. Hero to services measured about 190 px,
  and testimonials to FAQ on the German demo were the same. Muted-to-default
  boundaries measured about 96 px. The big gaps read as "the page ends here".
- **Evidence:** `src/components/ui/Section.astro` gives every section full
  top and bottom padding. `Hero.astro` adds its own bottom padding.
  Screenshot home-1440-light: a large blank band under the hero proof list.
- **Why it matters:** an even rhythm is what makes a page feel designed. A
  false floor stops people from scrolling to the reviews and FAQ (NN/g
  homepage principles 2024).
- **Fix:** `Section.astro` removes the top padding when a section follows
  the hero or a section with the same tone.

### 3. The strongest proof was the smallest text (medium, C3/C7, fixed)

- **What:** "4.9 / 5 from 310 reviews" and the guarantee were set at 14 px
  in muted grey under the buttons. "No subcontractors" repeated the lede
  ("our own electricians").
- **Evidence:** `src/components/sections/Hero.astro` `.proof` used
  `--text-sm` and `--color-text-muted`. `src/pages/index.astro:64-68`.
- **Why it matters:** proof next to the button is what lowers the risk of
  clicking it. Whispered proof does not do that.
- **Fix:** the proof is now body size in full text colour. The redundant
  point was replaced with "1,812 systems since 2016".

### 4. English text hyphenated mid-word, including the hero lede (medium, C7, fixed)

- **What:** examples: "small busi- nesses", "elec- tricians",
  "registra- tion", "subcon- tracted". At 390 px the hero lede alone broke
  three words.
- **Evidence:** in `src/styles/global.css`, `hyphens: auto` applied to every
  paragraph in every language. The typesetting skill assumed
  `hyphenate-limit-chars` keeps English hyphenation rare; in Chromium it
  doesn't. Screenshot home-390-light, lede lines 4 to 6.
- **Why it matters:** broken words in the first paragraph slow reading and
  look sloppy.
- **Fix:** English text is no longer hyphenated (`:lang(en)` rule). Ledes
  are never hyphenated in any language. German body text keeps automatic
  hyphenation for long compounds.

### 5. Images that don't show their section (medium, C4, fixed for the demo)

- **What:**
  - "Use your sunshine after sunset" (battery) showed solar panels.
  - "Charge your car" showed panels again.
  - The founders' story ("Why we started") showed panels.
  - The about page used `solar-grid.jpg` twice (story and Instagram).
  - Three zigzag rows of near-identical panel pictures on Solutions
    slowed scanning.
- **Evidence:** `src/pages/solutions.astro:3-5, 65-66, 83-84` and
  `src/pages/about.astro:3, 27-28` (before the fix).
- **Why it matters:** NN/g finds that decorative images in zigzag layouts
  make scanning slower. Customers look closely at real photos of people
  and work and skip filler.
- **Fix:** labelled placeholders made with `scripts/placeholder-image.ts`
  ("Photo: home battery and inverter in a utility room", "Photo: wallbox
  …", "Photo: Jana Petersen and Tom Albers on a Hamburg roof"), with
  honest alt text. `check:dist` now fails when a page shows the same image
  twice.

### 6. Prices: misaligned cards, and the care plan hidden and without VAT (medium, C6/C8, fixed)

- **What:**
  - The "Most chosen" badge pushed the featured price lower than its
    neighbours, so the three prices didn't line up.
  - Its description repeated the badge ("Our most chosen package").
  - The care plan, "for any system", appeared only under the Businesses
    tab as "€89 … plus VAT".
  - Solutions said "from €89 per year" with no VAT note. Consumer prices in
    Germany must include VAT (PAngV).
- **Evidence:** `src/components/sections/PricingPlans.astro` placed the
  badge in the card body. Also `src/pages/pricing.astro:60, 97-102` and
  `src/pages/solutions.astro:101`.
- **Fix:**
  - The badge sits in a new `tag` slot on the card's title row
    (`Card.astro`).
  - The description now says who the package is for.
  - Solutions shows "€105.91 per year including VAT".
  - A pricing FAQ gives both figures.
  - The fact is recorded in `BRAND.md`.

### 7. A box around everything (medium, C8, fixed)

- **What:** the three "We stay with you" items (Monitoring, Maintenance,
  Repairs) were bordered cards with icons, though nothing was clickable or
  compared. This produced the identical three-tile look that the no-ai-slop
  skill warns about.
- **Evidence:** `src/components/sections/FeatureGrid.astro` always used
  boxed `Card`s. `src/pages/solutions.astro:87-109`.
- **Fix:** `Card` has a `plain` variant (hairline above, no box), and
  `FeatureGrid` uses it automatically when no item links anywhere. Service
  cards that link keep their boxes.

### 8. About page: a stat row that repeats the sentence above it (medium, C3, fixed)

- **What:** the stats were "2016, founded in Hamburg" and "24 employees",
  both already in the page lede two screens up. A year is not a
  performance figure. On phones the four stats stacked into one tall column
  that filled a whole screen.
- **Evidence:** `src/pages/about.astro:59-68`.
  `src/components/sections/Stats.astro` had `minmax(12rem, 1fr)`.
- **Fix:** the stats are now 1,812 systems, 4.9 / 5 from 310 reviews, four
  employed installation teams (from Lukas Brandt's bio), and the 25-year
  guarantee. They sit two per row on phones.

### 9. No tap-to-call on phones (medium, C2, fixed)

- **What:** at 390 px the header showed only the logo and "Menu". The
  phone number was in the closing band and footer. Local customers often
  call straight from their phone (web.dev "Click to call").
- **Fix:** `Header.astro` shows a 44 px phone button next to "Menu" below
  56rem, labelled "Call us: 040 123 45 67" for screen readers.
  On phones narrower than 336 px only the logo and "Menu" fit, so the phone
  button is hidden there. The logo mark no longer shrinks on narrow screens. The label
  text lives in `ui-text.ts` (`callUs`, English and German).

### 10. Hero image floated in white space on desktop (low, C1, fixed)

- **What:** at 1440 px the 4:3 image was about 300 px shorter than the copy
  and vertically centred, leaving empty bands above and below.
- **Fix:** a square crop on wide containers (`Hero.astro`). The lede was
  shortened from 37 to 30 words. It no longer repeats the region list that
  the FAQ and footer already give.

### 11. Small layout polish (low, C7/C10, fixed)

- **What:**
  - Split bullets (sizes, prices, times) were smaller than the paragraphs
    above them.
  - Card padding was 32 px on 390 px screens.
  - Step numbers were tiny.
- **Fix:**
  - Bullets inherit the paragraph size (`Split.astro`).
  - Cards and quotes use 24 px padding below 40rem (`Card.astro`,
    `Testimonials.astro`).
  - Step numbers use the heading font at `--text-lg` (`Steps.astro`).

### 12. Contact page names no person (low, C3, fixed)

- **What:** "We reply within one working day" did not say who replies.
- **Fix:** the lede now names Aylin Demir, the energy consultant from the
  team section.

### 13. Slashed zeros in body text (low, C7, open)

- **What:** Atkinson Hyperlegible Next draws zero with a slash ("2Ø26",
  "€9,9ØØ", "Ø40"). This is deliberate in a legibility face, but it gives
  prices and phone numbers a technical look. The font has no OpenType
  alternative; this was tested with zero, ss01–ss06, salt and cv01–cv04.
- **Recommendation:** keep it for now, because it is a recorded brand
  decision. If the owner finds it cold, set prices in the heading face (as
  `PricingPlans` already does) or choose a body face with a plain zero.

### 14. Dark mode turns the deep field green into mint (low, C11, open)

- **What:** `primary` in dark mode is `#7fd4a2`, a light mint. It passes
  contrast and the dark surfaces are well composed, but the buttons lose
  the "deep field green" of the brand.
- **Recommendation:** try a less saturated sage (lower OKLCH chroma) the
  next time the theme is touched. Not changed in this pass, so the brand
  decision isn't reopened without the owner.

### 15. Instagram gallery links all go to the profile (low, C4, open)

- **What:** every tile links to the profile, not to a post. The tiles reuse
  the panel images. There is a `TODO:` in `src/data/instagram.ts`.
- **Recommendation:** replace with four real posts at launch.

## Prioritised recommendations

1. Fix the broken map block on the contact page (done).
2. Even out the section rhythm: no double gaps, plain items unless they
   are clickable (done).
3. Give proof its weight: body-size proof under the button, a stat row
   with figures that aren't repeated elsewhere, and a named person on the
   contact page (done).
4. Show the subject in every image, never the same image twice on a page,
   and honest placeholders until the real photos arrive (done; real photos
   are still needed from the owner).
5. Make the facts agree: VAT-inclusive consumer prices, the care plan
   visible to homeowners, and the figures recorded in `BRAND.md` (done).
6. Stop English hyphenation and hyphenated ledes (done).
7. Add tap-to-call in the mobile header (done).
8. Later, with the owner: a dark-mode green closer to the brand, a decision
   on the slashed zero, and real Instagram posts.
