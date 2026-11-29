# Design review: Holtkamp Bau (construction demo)

Reviewed 29 November 2026 against
[`design-standards.md`](design-standards.md) (criteria C1 to C12,
kept in step with the template). The review covers the five content pages at
390 px and 1440 px, in light and dark mode, from the production build. The
images are flat placeholder illustrations, so this review judges how the
layouts use them.

**Overall:** the strongest copy of the two demos. Mareike's voice comes
through, and the copy is specific: prices with the year, weeks, m²,
"what we don't do", reviews that name the foreman. The Projects page is
the most convincing page for a trade. The problems came from three places:

- the shared components: doubled gaps, a clipped map, a card around
  everything, no tap-to-call
- one repeated image
- small inconsistencies between pages and with `BRAND.md`

Status column: **fixed** = changed in this pass, **open** = needs the
owner or a later decision.

## Findings

### 1. Map placeholder clipped on the contact page (high, C9, fixed)

- **What:** in the narrow "Weitere Wege" column the map icon overlapped the
  address. In dark mode on phones, the privacy note was cut off mid-sentence.
  The address and "In Google Maps öffnen" appeared twice, directly under each
  other.
- **Evidence:** `src/components/ui/MapEmbed.astro`. A fixed
  `aspect-ratio: 4 / 3` combined with `overflow: hidden`. Screenshot
  kontakt-390-dark.
- **Why it matters:** a broken contact block is the most expensive place
  for a visual bug.
- **Fix:** the same shared component fix as the template. The placeholder
  grows with its text, the loaded map keeps the 4:3 ratio, and
  `details={false}` removes the duplicate address.

### 2. The same picture twice on the home page (high, C4, fixed)

- **What:** `bau-aufstockung.jpg` illustrated two sections:
  - "Sie wissen, wer auf Ihrer Baustelle steht", a section about people
  - "Obergeschoss auf einen Bungalow" in the projects grid two sections
    further down
- **Evidence:** `src/pages/index.astro:125` and `:147` (before the fix).
- **Why it matters:** a repeated image tells visitors there is little real
  work to show. A section about the people needs the people.
- **Fix:**
  - The people section now uses a labelled placeholder, "Foto: Mareike
    Holtkamp und Jonas Weber auf einer Baustelle". That photo is already an
    open question in `BRAND.md`.
  - `npm run check:dist` now fails when an image repeats on a page, in both
    repos.

### 3. Double gaps between sections (high, C8, fixed)

- **What:** about 190 px of empty space appeared between the hero and "Was
  wir für Sie bauen", and again between the reviews and the FAQ. Other
  boundaries were half that.
- **Fix:** `Section.astro` collapses the gap after the hero and between two
  sections with the same tone (shared fix).

### 4. Facts that disagree (medium, C6, fixed)

- **Mareike's title:**
  - The team list said "Maurermeisterin".
  - `BRAND.md` and the imprint say "Maurer- und Betonbauermeisterin".
  - Fixed in `src/pages/ueber-uns.astro` and recorded in `BRAND.md`.
- **Why the lead time is four to six months:**
  - The home Steps lede said "oft wegen der Baugenehmigung".
  - The FAQ said "weil wir höchstens vier Baustellen gleichzeitig
    betreuen".
  - Both are now given in both places (`src/pages/index.astro`, Steps
    lede).
- **Projects page lede:**
  - It said "aus den letzten drei Jahren". Every project is from 2025 or 2026.
  - It promised that each project says "was nicht nach Plan lief". Only
    three of six do.
  - Rewritten: "Eine Auswahl aus 2025 und 2026 … und wenn etwas nicht nach
    Plan lief, auch das." (`src/pages/projekte.astro`).
- **Why it matters:** this business sells reliability ("ein Termin, mit dem
  Sie planen können"). A promise the page itself breaks undercuts exactly
  that.

### 5. The proof under the button was 14 px grey (medium, C3/C7, fixed)

- **What:** "4,8 / 5 aus 87 Google-Bewertungen" and "Familienbetrieb seit
  1987" were the smallest, palest text in the hero.
- **Fix:** they are now body size in full text colour (shared `Hero.astro`).

### 6. "Was wir nicht machen" looked like a list of services (medium, C8, fixed)

- **What:** the three honest limits were boxed cards with house, warehouse
  and map-pin icons. That is the same visual language as the service cards
  on the home page, so a scanning visitor could read "Ganze Häuser aus
  einer Hand" as an offer. The warehouse icon for "Dach und Fenster" meant
  nothing.
- **Evidence:** `src/pages/leistungen.astro:108-129`.
- **Fix:**
  - The icons are removed.
  - `FeatureGrid` now renders items that don't link anywhere as plain
    items under a hairline, a shared fix.
  - The limits now read as a calm list.

### 7. Über uns: the stat row repeats the lede (medium, C3, fixed)

- **What:** "1987" and "14 + 2" were already in the page lede. On phones
  the four stats stacked into one column that filled a full screen.
- **Fix:**
  - The stats are now 612 jobs since 2005, 4,8 / 5 from 87 reviews, at most
    four sites at once, and 35 km radius. All four are `BRAND.md` facts.
  - The stats sit two per row on phones (shared `Stats.astro`).

### 8. No tap-to-call in the mobile header (medium, C2, fixed)

- **What:** `BRAND.md` names calling as the secondary action. On phones the
  number appeared only in the closing band and footer.
- **Fix:** a shared phone button in the mobile header, labelled "Anrufen:
  04131 00 00 00" for screen readers.

### 9. Dark mode turned brick into salmon (low, C11, fixed)

- **What:** the dark `primary` `#f0907a` made buttons and links look
  pink-salmon, not brick.
- **Fix:** `#df8d6d` (OKLCH 0.72 / 0.11 / 42), an earthier brick tint. It
  still passes every pair in `npm run check:contrast`, with 7.1:1 against
  the background.

### 10. Contact page doesn't say who answers (low, C3, fixed)

- **Fix:** the lede now says that Birgit Lange from the office replies
  within two working days and books the free visit with Mareike Holtkamp.
  Both roles come from the team section and are recorded in `BRAND.md`.

### 11. Hero lede (low, C1, fixed)

- **What:** the lede was 40 words, and "für Einfamilienhäuser" repeated what
  the services grid says.
- **Fix:** shortened to 33 words and two sentences.

### 12. Leistungen is four zigzag rows in a row (low, C8, open)

- **What:** four image-and-text rows alternate left and right. With real
  site photos that would be acceptable. With illustrations that repeat the
  home page, it reads as a pattern (NN/g zigzag).
- **Recommendation:** when real photos arrive, use a different photo per
  service from the ones on the home page. If there are still only
  illustrations, merge "Kleinere Maurer- und Abdichtungsarbeiten" into a
  plain `FeatureGrid` list.

### 13. Instagram gallery reuses the project illustrations (low, C4, open)

- **What:** "Baustellen von dieser Woche" shows the same four pictures as
  the project pages, and every tile links to the profile.
- **Recommendation:** four real recent posts at launch (`TODO:` in
  `src/data/instagram.ts`).

## Prioritised recommendations

1. Repair the map block on the contact page (done).
2. One image per subject, never repeated on a page, and a labelled
   placeholder where the people should be (done; real photos are still
   needed from Mareike).
3. Make every fact match `BRAND.md`: title, lead-time reason, the Projects
   promise (done).
4. Even section rhythm, and the "what we don't do" list set apart from the
   services (done).
5. Proof at full size; stats that add new facts (done).
6. Tap-to-call on phones (done).
7. Dark-mode brick (done).
8. With real photos: rethink the four zigzag rows on Leistungen and the
   Instagram tiles.
