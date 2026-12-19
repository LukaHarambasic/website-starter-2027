---
name: design-sections
description: Designs and builds this site's own page sections (hero, offer, story, proof, visit, contact, closing band...) from the shared ui blocks, so no two sites built from the template look alike. Picks a hero posture and compositions from familiar patterns, varies them by the business's content and job, and checks the result against the generic skeleton every generated site has. Use when building a new site (right after design-theme), when the demo's sections are still in place, when a page needs a new section, when the owner wants a different layout, or when a site looks like other sites or like the demo.
---

# Design this site's sections

<!-- Merged from: hallmark (github.com/nutlope/hallmark, MIT) references/layout.md (hero postures, the compositions, "a section is one piece of content shown at its best", mass, variety and pace rules), references/macrostructures.md ("a vocabulary, not a menu"), references/anatomy.md (the job decides the anatomy); taste-skill (github.com/Leonxlnx/taste-skill, MIT) references/sections.md § 4 (place pages: photo compositions bleed/pair/trio/strip, "never two sections built round one picture", one type moment, rhythm options); impeccable (github.com/pbakaus/impeccable, Apache-2.0) skill/reference/layout.md and bolder.md (squint test, skeleton test, group before you contain). Cut down to familiar patterns for 1 to 10 page small-business sites. -->

**Each site gets its own sections.** The template shares the building blocks
(`src/components/ui/`), the header and footer (`src/components/layout/`) and
the rules. The sections in `src/components/sections/` belong to the site
being built. When you build a new site, the demo's sections (marked
`@demo-section` at the top) are deleted and you design new ones here.
Never reuse them for another business: that is exactly how every site ended
up with the same skeleton.

**Familiar, not generic.** Every composition below is a pattern visitors
already know (design-components, "Standard patterns only"). What makes the
site its own is which compositions you pick for which content, their
proportions, the hero, how sections are separated, how photos are arranged
and how big things are set. Never novelty for its own sake: no carousels,
no sideways scrolling, no scroll effects, no parallax, no hover lifts.

## 1. Material first

Read `BRAND.md`: "Material on hand" (real facts, pictures, absent), the
visitor's job (design-pages table), "Vibe" (identity sentence, "it is not",
principles: let them decide the hero posture, the pace and what a section
may leave out), "Visual direction" and the voice. Then
list what this business can actually _show_: its photos (what each one
really shows), its numbers, its price list, its menu or timetable, its
reviews, its people, its place. Sections are built around this list, never
around a default page.

## 2. Plan the sections

For each page, write one line per section: **content → composition → why**.
"Price list for the four services → Rows with prices on the right → people
compare before they call." Then add to `BRAND.md` under "Layout" (create it
next to "Visual direction"):

- the **hero posture** and why,
- the **separator language** (below),
- the **signature section**: the one composition visitors will remember
  (it shows the business's strongest real thing; usually the same idea as
  the "one bold thing" in "Visual direction"),
- what you deliberately did **not** do (the rut you avoided).

### The rut: the generated small-business skeleton

This is the page models build for every business. If your plan matches it
on most lines, change at least three decisions before building:

1. Hero: text left, photo right, two buttons, a row of three proof icons.
2. Three equal cards with an icon on top (services).
3. Photo beside text with a check-mark list ("why us").
4. A row of three or four big numbers.
5. Numbered steps "how it works".
6. Three boxed testimonials.
7. FAQ accordion.
8. A colored closing band with two buttons and a restated slogan.

Each item alone can be right. All of them, in this order, is the
template look. A colored band at the end is fine when it does the job (the
request, the phone, the opening hours) and is the site's one bold thing. **Mirror test:** would the same trade in the next town get
this exact plan from you? If yes, change one decision and say which.

### The second rut: what agents build once they avoid the first

Two eval sites built from these skills in one day (a bakery and a physio
practice, `evals/`) skipped the first rut and still matched each other:

- Hero: h1 and button on the left, a **boxed card of facts on the right**
  (the hours, the prices). Fine once; on every site it is a new skeleton.
- **Every section the same split**: heading and a short paragraph on the
  left, the list or table on the right, a hairline between sections. Five
  of six sections alike reads as one long form.
- **A small `h2` above a big statement** ("Why the practice exists", then
  the story set large). That is an eyebrow in heading markup; no-ai-slop
  counts it as one.

Use the split for at most half the sections of a page; give the others a
full-width heading over their content, a showcase, a statement or a table
across the width.

## 3. Hero postures

Pick by the job and by the strongest material, not by habit. Text beside a
photo is the most generated hero there is: take it only when that photo is
the strongest thing the business has.

| Posture       | What it is                                                                                                                                       | Fits                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| **Split**     | Text and one photo side by side (vary the ratio: 5/7, 7/5, 6/6; photo left or right)                                                             | A strong photo of the work or the people                    |
| **Poster**    | One full-width photo, the h1 and action below it (or on a calm part over a solid scrim)                                                          | A place, a shop front, a striking finished job              |
| **Statement** | A large h1 and one sentence across the width, no photo on the first screen; a fact set big (keep the main action above the fold at 390 px)       | No strong photo yet; a service whose difference is a fact   |
| **Counter**   | The action is the visual: the opening hours and address, how to book, a short quote form                                                         | Visit and book jobs; trades that get called                 |
| **Index**     | The list is the hero: the menu, the price list, the services with prices, set as the lead (on phones: h1 and action first, the list right after) | Cafés, bakeries, salons, practices with a public price list |
| **Banner**    | A short hero (about half a screen) so the first real section shows above the fold; keep the main action or tap-to-call in it on phones           | Inner pages; sites whose content is the point               |

Every hero: an h1 that says what and where (write-copy), one primary
action, a tap-to-call link on phones, and the first big image with
`priority`. A short lede: one or two sentences, about 30 words at most
(write-copy).

**The first screen at 1440 × 900 is one picture.** Judge it as a screenshot,
not part by part. A hero can pass every rule above and still look empty and
dull:

- **The strongest photo is on it.** When the business has a strong photo,
  it shows on the first screen at 1440 px, not under the headline and a
  fact list. `npm run test:e2e` fails when a page's `priority` image starts
  below the first screen at 1440 × 900.
- **Pick the posture again when the material changes.** Statement is for a
  business without a strong photo yet. When photos arrive, choose again
  (usually Split or Poster); never append the photo under a Statement hero.
- **No empty quarter.** A heading in one column with nothing beside it, or
  a small block alone in a corner, leaves part of the screen blank and
  reads as unfinished. Fill the width (a photo, a list, a fact set large)
  or let the heading run across it.
- **Very large type only for short headlines.** `--text-display` suits two
  or three short lines. A what-and-where h1 (often 40 to 60 characters) at
  that size breaks into four or five lines and pushes the rest off the
  screen: set it at `--text-4xl`.
- **Each fact once.** A phone number in the hero button does not appear
  again in a fact list beside it.

## 4. Compositions

A section is one piece of the business's content shown at its best: the
price list, the room, the team, the finished job, the hours. Decide the
content, then the composition that shows it best.

| Composition   | Shape                                                                                                                                                            | Good for                                                                   |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| **Split**     | Text beside one visual; vary the ratio and side                                                                                                                  | A story, one service told properly                                         |
| **Showcase**  | Heading, then one photo across the full width, at most two smaller photos below (not three equal)                                                                | A finished job, the room, the shop                                         |
| **Pair**      | Two photos of the same ratio side by side, tops level, heading above                                                                                             | Before and after, inside and outside                                       |
| **Trio**      | Three photos in three sizes of one subject family (the room, its table, a cup)                                                                                   | A place, a craft in detail                                                 |
| **Strip**     | Four or more small photos in one row, each with its fact as a caption                                                                                            | Recent jobs, products, dishes                                              |
| **Grid**      | Two to four items across, each with its own photo, a big figure or a title that carries it                                                                       | Services that link, plans, rooms                                           |
| **Rows**      | Full-width rows parted by hairlines: title on the left, line, price or figure on the right                                                                       | Price lists, FAQ, services, a timeline                                     |
| **Table**     | A real table, tabular numbers, the naming column a step heavier                                                                                                  | Prices with options, opening hours, specs                                  |
| **Index**     | A dense list of the business's own items with facts in columns (year, place, size)                                                                               | Projects, menus, a reference list                                          |
| **Schedule**  | Times against days, as a table                                                                                                                                   | Hours, classes, market days                                                |
| **Steps**     | A real ordered list, three to five stages, a visual where there is one                                                                                           | Only a process the customer really goes through                            |
| **Figures**   | Two to four real numbers set large, labels under them                                                                                                            | Only confirmed figures not shown elsewhere on the page                     |
| **Statement** | One sentence set large across most of the width, with its attribution or one action                                                                              | The owner's line, one review that says it all                              |
| **Quote**     | One review large, or several as a plain list with name, place, date (no boxes)                                                                                   | Proof                                                                      |
| **People**    | Portraits with name, role and one line; or names and roles in type until photos arrive                                                                           | Team, "who answers"                                                        |
| **Visit**     | Address, opening hours, phone, how to get there, a map that loads on click                                                                                       | Anything people come to                                                    |
| **Form**      | `ContactForm` beside the head and two to four facts (who answers, when); it can ask for photos (`photos`), the address (`address`) or a postcode (`askPostcode`) | Only when form emails are set up; otherwise a mailto button with the facts |
| **Offer**     | The product or package with its options, price and the action                                                                                                    | A shop item, a fixed-price package                                         |
| **Tabs**      | One area with two to four real states (`Tabs` block)                                                                                                             | Prices for homes / businesses, lunch / dinner                              |
| **Band**      | A change of background edge to edge, holding what the job needs at the end                                                                                       | The close: the action, hours, phone                                        |

Not available here (they break the standard patterns): carousels, sideways
rails, sticky scroll scenes, bento grids, auto-playing anything. The pages
are built once and served as they are, so nothing on them can know today's
date or what is open right now: show the week's hours, never "open now" or
"today" (and no script to fake it).

## 5. Variety, mass and pace

- **Three to six different compositions per page**, never the same one in
  neighbouring sections. Mirror a split at most once; no zigzag of three.
- **Never two sections in a row built around one photo each.** Follow a
  photo-led section with one carried by type, a list, a table or numbers.
- **Every section has mass:** a photo of real height, a set of three or
  more items, a list or table of three or more rows, or a statement set
  large. A heading and a paragraph alone are not a section: merge them or
  give them something to show.
- **Pace:** a dense section (rows, table, grid, index) is followed by a
  calmer one (statement, showcase, quote). The page ends on what the
  visitor came to do (design-pages, "how pages end").
- **Separator language:** pick one main way for the site and vary it at
  most once per page: space only; thin rules (`rule` on `Section`; a list
  that ends in its own border needs no extra rule); alternating tones (`tone` on
  `Section`); or one color band for the close. Never every section a
  different background.
- **Heading blocks** sit left-aligned by default; center one only over a
  symmetric body, and never more centered headings than left-aligned ones.
- **Scale:** section headings are clearly bigger than item titles (use the
  upper `--text-*` steps), and the hero heading clearly bigger again. If the
  brand needs a larger display size, add a token to `src/styles/global.css`
  (typesetting skill); never a raw value in a section.
- **Across pages too:** inner pages share the site's language but not one
  identical shape. Vary at least the first section or the close between
  them, by what each page holds.
- **Thin material:** with few photos, carry sections with type, rows, a
  table or a statement instead of a split with an off-subject picture. A
  photo may appear on two pages when it is the best fit for both (never
  twice on one page).
- **Reviews link:** a "read all reviews" link goes to the real review
  profile, never to a map search; without a profile URL, leave it out.
- **One type moment** per site may carry the signature (`--text-display`): the street name or
  the price set very large, the owner's sentence as a statement.

## 6. Build

- One file per section in `src/components/sections/`, named after its
  **content**, not its shape: `PriceList.astro`, `OpeningHours.astro`,
  `RecentRoofs.astro`, `RoofSurvey.astro`. Not `Section3.astro`, not
  `FeatureGrid.astro`.
- Sections take their content as props (or read `src/config/site.ts` and
  `src/data/`), so facts stay in one place. They own the layout and styling.
  Visible labels that belong to this site (table headings, a "per year"
  unit) come from the page or `src/data/`, in the site's language;
  `src/config/ui-text.ts` is only for shared interface texts.
- Give every section an `id` on `Section` when anything links to it
  (`/prices/#batteries`), and check those links on the built page.
- The first section of a page gets the class `hero` on its root, so the
  `Section` that follows doesn't add a double gap.
- A heading beside its content, text beside a photo: use `Columns` with a
  ratio that suits this section; don't copy the same grid into every file.
- Facts stay at body size in the full text color, including the line by
  the main button and the labels under numbers (design standard C7).
- Build only from the blocks in `src/components/ui/` (`Section`,
  `Container`, `SectionHeading`, `Grid`, `Media`, `Button`, `Icon`, `Prose`,
  `Columns`, `Card`, `Badge`, `Accordion`, `Tabs`, `MapEmbed`,
  `ContactForm`, `FormField`) and the styling rules in design-components: tokens only,
  container queries, the one-column phone layout first, accessible headings
  (`h2` per section, `h3` for items), 44 px touch targets, no inline styles.
  A missing block is added to `ui/` as a reusable block, never styled ad hoc.
- Images through `Media`, each showing what its section is about, none twice
  on a page.
- Delete every demo section; `npm run check:launch` lists the ones still
  marked `@demo-section`. Then delete what only they used (for example
  `src/data/instagram.ts`; `npm run knip` names unused files).

## 7. Check

1. `npm run check`, `npm run build`, `npm run check:dist`, then look at
   every page at 390 px and 1440 px, light and dark.
2. **First-screen test:** a screenshot of each page at 1440 × 900 and at
   390 × 844. Is the strongest photo on the desktop one, is no quarter of
   it empty, and does the main action show on both?
3. **Squint test:** blur your eyes. Each section still has a shape, and the
   page a rhythm of heavy and light.
4. **Skeleton test:** blur the words away. Does each section's shape say
   what it holds (a price list looks like a price list, the team looks like
   people)?
5. **The rut and the mirror test** from step 2, against the finished pages.
6. The design-critique skill for the finished site.
