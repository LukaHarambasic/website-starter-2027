---
name: design-pages
description: Plans the site structure (1 to 10 pages), assembles each page from existing sections with one primary call to action, and hands the wording to the write-copy skill. Use when creating, restructuring or reordering any page or a one-page site, choosing sections, calls to action or images for a page.
---

# Design pages and write the copy

A page has **one job** (usually: get the visitor to call, book or ask for a
quote) and leads to it in a familiar order. You plan the pages, pick the
sections, and write every word in the owner's voice from `BRAND.md`. The
owner approves; they shouldn't have to write.

Always also apply the **no-ai-slop** skill. Sources:
[no-ai-slop/references.md](../no-ai-slop/references.md).

## 1. Plan the pages

Propose a structure and let the owner adjust. **Recommend one page** for
most small businesses (everything on one scrolling page, no clicking
around, less to maintain); suggest a few pages only when the content
clearly needs the room. Typical sets:

| Business                     | Pages                                                                            |
| ---------------------------- | -------------------------------------------------------------------------------- |
| Very small / single offer    | One page: Home (with services, about, FAQ, contact sections) + Imprint + Privacy |
| Local service, practice      | Home, Services, About, Contact (+ Pricing if prices are public)                  |
| Trade, builder, craftsperson | Home, Services, Projects (real photos with place and year), About, Contact       |
| Studio, agency, freelancer   | Home, Work, Services, About, Contact                                             |
| Restaurant, café, shop       | Home, Menu/Products, About, Visit (hours, map, contact)                          |

Renaming or moving the contact, thank-you or legal pages? Also update
`paths` at the bottom of `src/config/pages.ts`: the contact form, map
notice, 404 page and robots.txt link there. The header button comes from
`site.primaryCta` in `src/config/site.ts`.

Rules: max 10 content pages (`npm run check:pages`). One topic per page and
one page per main service only if each has enough real content; otherwise
one Services page with a section per service. Every page needs a reason a
visitor would look for it.

To add a page:

1. Create `src/pages/<slug>.astro` (or `<slug>/index.astro`), wrapping
   sections in `<BaseLayout path="/<slug>/">`. Use slugs in the website's
   language (`/leistungen/`, not `/services/`, on a German site).
2. Register it in `src/config/pages.ts`: `title` (30 to 60 characters,
   describes the page, no business name: the layout adds it), `description`
   (70 to 160 characters, a factual summary with the place and the offer),
   `nav`/`footer` labels (1 to 2 words), `kind: "content"`.
3. To delete a page: remove the file, its registry entry, and links to it.

## 2. Assemble the page from sections

**First, name the visitor's job.** The job decides where the action sits,
which sections are the trade's own and how the page ends. Proof comes in the
trade's own form (a menu with prices, a project list with years and
streets), never a generic band of numbers.

<!-- Source: hallmark (nutlope/hallmark, MIT) references/anatomy.md (jobs book/visit/buy/hire/join, "how pages end", gate 85 the stock close); taste-skill (Leonxlnx/taste-skill, MIT) SKILL.md § 1 "the kind of business decides" and references/sections.md § 4 (visit block on screen two for places). Condensed to this template's sections. -->

| Job                                           | The action                                                                  | The trade's own sections                                                               | Ends with                              |
| --------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------- |
| **Visit** (café, shop, bakery, gallery)       | Opening hours and address, high on the home page                            | What's on the counter or shelves, with prices; the place; getting there                | Hours, address, map, phone             |
| **Book** (restaurant, salon, practice, class) | "Book a table/appointment" in header, hero and beside the menu or timetable | Menu or treatments with prices; timetable; the room; the people                        | The booking again, hours, address      |
| **Hire** (trade, builder, studio, consultant) | "Get a quote", "Call", a named person who answers                           | Services with a price signal; recent work (place, year, what was done); how a job runs | The quote request and the phone number |
| **Buy** (maker, small shop with web orders)   | The product with its price                                                  | The range with prices; how it's made; delivery and returns as plain facts              | The offer again, or delivery facts     |
| **Join** (club, gym, school, choir)           | "Your first visit" or "Join"                                                | What a session is like; when and where; membership prices                              | The first-visit details                |

The header button (`site.primaryCta`) carries the job's own verb. A
newsletter sign-up is never the closing section unless the job is
subscribing; end on what the visitor came to do.

**What a page needs, not a fixed order.** The job's row above decides which
sections the page is built around; the design-sections skill decides how
each one looks. Don't fall back on the generated skeleton (hero, three
cards, split, numbers, steps, three reviews, FAQ, band in that order;
design-sections lists it as "the rut").

The **home page** must have:

- **A first screen** that says what, for whom and where (h1 plus a lede of
  at most about 30 words), one primary action and at most one lighter
  secondary, a risk reducer by the button when one is true for this
  business (a free first visit, a reply time the owner keeps; write-copy,
  "the plain zone"), tap-to-call on phones, and the strongest real
  thing the business can show (design-sections, "Hero postures").
- **The offer in the trade's own form**: services with a price signal, the
  menu, the range, the timetable. Each linking to its detail page if there
  is one.
- **Proof** where it does its job: real, attributable reviews; specific
  numbers only when confirmed and not already in the first screen; recent
  work with place and year.
- **The people**: the owner's story in a few lines or the person who
  answers, with a real photo or in type.
- **Questions customers really ask** (4 to 6: cost, time, process,
  guarantees, area), when there are real answers.
- **A close** that does the job: the main action again, plus the phone (and
  hours and address for places people visit).

Steps only for a process the customer really goes through; a row of numbers
only for confirmed figures not shown elsewhere on the page.

**Inner pages:** a first section with the page's h1 and a one-sentence lede
(a short "Banner" posture usually fits), then the content, then the close.

- Services: each service told properly (who it's for, what's included, a
  price signal, proof). Vary how: rows with prices, one split per main
  service, or a table, depending on how many there are and what customers
  compare.
- About: the story first, then the people, facts and recent work.
- Pricing: every price with what's included, one option marked only when
  the owner really recommends it, pricing FAQ, the close.
- Contact: a mailto button ("Write us an email", `mailto:` link with the
  address), phone, address, hours, the reply time and who answers, a map
  that loads on click. The shared `ContactForm` (3 to 5 fields) only when
  the owner wants a form **and** its emails are set up and tested
  (deploy-netlify, "Contact form emails"); most small businesses have no
  way to receive form messages, and a form nobody reads loses customers.
  Never a form as the only channel.

**Hierarchy:** one way of separating sections across the site (design-
sections, "Separator language"); one inverse band at most (usually the
close). Every section starts with a heading that says what it contains. The
page must pass the squint test (no-ai-slop final review).

**Images:** each image shows what its section is about: the battery in the
battery section, the people in the "who you deal with" section. Never the
same image twice on a page (`npm run check:dist` fails on it), and avoid
repeating the home page's images on inner pages. Without the right photo,
use a labelled placeholder (`node scripts/placeholder-image.ts "Photo: …"`)
and tell the owner. A pretty but unrelated picture is filler, and filler
makes zigzag layouts slower to scan (NN/g). Never more than two image-and-
text rows in a row. Yardstick: `docs/design-standards.md` C4.

**Calls to action:** one primary action per section, the same primary
action across the page (repeated in hero, mid-page and final band), with
a risk reducer next to the main button (like the first screen's). Label =
verb + object in the customer's words: "Get a free quote", "Book a table",
"See prices", "Send message", "Call 040 123 45 67". Never a generic label
alone (the list is in no-ai-slop, Copy).

## 3. Write the copy

Every word on the page follows the **write-copy** skill: fact sheet first,
then the voice register from `BRAND.md`, then the move for each part (hero,
headings, services, About story, proof, prices and FAQ, buttons, microcopy,
footer), then its review tests. Draft everything yourself; show the owner
the hero, the About story and the button labels and ask "Does this sound
like you?"

## 4. Finish

1. `npm run check:pages`, `npm run build`, look at every changed page in
   light and dark mode at 390 px and 1440 px.
2. Read the page out loud in your head as a customer: is the main action
   obvious within 5 seconds? Is anything vague, repeated or invented?
   Run the write-copy review tests.
3. Run the no-ai-slop final checklist, the design-critique skill for a
   finished page, and the quality-check skill.
4. Show the owner one page at a time and ask for feedback on content, not
   technology.
