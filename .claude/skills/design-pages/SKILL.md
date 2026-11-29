---
name: design-pages
description: Plans the site structure (1 to 10 pages), assembles each page from existing sections with one primary call to action, and writes the copy in the brand's voice. Use when creating, restructuring or rewriting any page, a one-page site, headlines, calls to action, FAQ, About story or any website text.
---

# Design pages and write the copy

A page has **one job** (usually: get the visitor to call, book or ask for a
quote) and leads to it in a familiar order. You plan the pages, pick the
sections, and write every word in the owner's voice from `BRAND.md`. The
owner approves; they shouldn't have to write.

Always also apply the **no-ai-slop** skill. Sources:
[no-ai-slop/references.md](../no-ai-slop/references.md).

## 1. Plan the pages

Propose a structure and let the owner adjust. Typical sets:

| Business                     | Pages                                                                            |
| ---------------------------- | -------------------------------------------------------------------------------- |
| Very small / single offer    | One page: Home (with services, about, FAQ, contact sections) + Imprint + Privacy |
| Local service, practice      | Home, Services, About, Contact (+ Pricing if prices are public)                  |
| Trade, builder, craftsperson | Home, Services, Projects (`ProjectGrid` with real photos), About, Contact        |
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

**Home page order** (small business version; drop what doesn't apply):

1. `Hero`: what you do, for whom, where; a lede of at most about 30 words
   (4 lines at 1440 px); one primary CTA + at most one lighter secondary; a
   `reassurance` line under the button ("Free visit, no obligation. Reply
   within one working day."); 2 to 3 short proof points that don't repeat
   the lede (a rating with its count, a count of jobs, a guarantee); a real
   photo of the work, place or people.
2. `Stats` (only with real numbers that matter to customers) or a short
   proof strip.
3. `FeatureGrid`: services/products, each card linking to its detail.
4. `Split`: why choose you, with a real photo; the owner's story in one
   paragraph if strong.
5. `Steps`: how it works (only if it's a real sequence).
6. `Testimonials`: real, attributable, specific, recent.
7. `Faq`: the 4 to 6 questions customers actually ask (cost, time,
   process, guarantees, area).
8. `CtaBand`: the main action again, plus phone.

**Inner pages:** `PageHeader` (h1 + one-sentence lede), then content
sections, then `CtaBand`.

- Services: one `Split` per service (who it's for, what's included, price
  signal, proof), alternating `reverse`, then FAQ or CTA.
- About: the story first (`Split`), then values/facts, team, recent work
  (`InstagramGallery`), CTA.
- Pricing: `PricingPlans` (3 options, exactly one highlighted, all prices
  stated with what's included), pricing FAQ, CTA.
- Contact: `ContactSection` (form with 3 to 5 fields, phone, email, address,
  hours, response time, map). Never a form as the only channel.

**Hierarchy:** alternate section `tone` (default / muted) for rhythm; one
inverse band at most (the closing CTA). Every section starts with a heading
that says what it contains, followed by one summary sentence. The page
must pass the squint test (no-ai-slop final review).

**Images:** each image shows what its section is about: the battery in the
battery section, the people in the "who you deal with" section. Never the
same image twice on a page (`npm run check:dist` fails on it), and avoid
repeating the home page's images on inner pages. Without the right photo,
use a labelled placeholder (`node scripts/placeholder-image.ts "Photo: …"`)
and tell the owner. A pretty but unrelated picture is filler, and filler
makes zigzag layouts slower to scan (NN/g). Use at most three `Split` rows
in a row. Yardstick: `docs/design-standards.md` C4.

**Calls to action:** one primary action per section, the same primary
action across the page (repeated in hero, mid-page and final band), with
a risk reducer next to the main button (like the Hero `reassurance`). Label =
verb + object in the customer's words: "Get a free quote", "Book a table",
"See prices", "Send message", "Call 040 123 45 67". Never a generic label
alone (the list is in no-ai-slop, Copy).

## 3. Write the copy

**Authentic first.** The goal is a personal, human connection, not a hard
sell: follow `AGENTS.md` section 0 for every sentence. In copy that also
means no "limited offer" and no pressure in calls to action ("Book now
before it's too late"). A calm invitation ("Call us, we're happy to
advise") fits small businesses better than a sales funnel. Let the owner's
personality, story and real customers carry the page.

Write in the website language from BRAND.md, in the voice described there.
Draft everything yourself, then show the owner the key texts (hero, About
story, CTA labels) and ask "Does this sound like you?"

**Headlines**

- Hero h1: the outcome for the customer + who/where, about 4 to 9 words.
  "Make your own electricity from your roof", "Sourdough baked overnight in
  Leipzig-Plagwitz". Not: "Welcome to …", "Excellence in …", "Your partner
  for …".
- Section headings: descriptive, so a reader can predict the content.

**Body text**

- Short sentences (under 20 words), paragraphs of 2 to 4 sentences, everyday
  words (aim for a 12-year-old's reading level), active voice, "you".
- Specific beats general: numbers, places, names, timeframes, prices. "We
  reply within one working day" instead of "fast response".
- Lead with the customer's problem and its resolution, then the feature.
- No buzzwords, filler, hedges, rhetorical questions or template phrases:
  the lists are in no-ai-slop (Copy).
- Never invent anything (`AGENTS.md` hard rule 10).

**Proof and trust**

- Testimonials: real and verbatim, with name (or initial, as permitted),
  place or role, date and platform, a specific outcome, ideally recent. One
  detailed quote beats five vague ones. Link to the review platform if they
  have one; show a rating with its count and date. Keep different lengths
  and small imperfections.
- About page: real people with names and roles, the owner's story with one
  concrete anecdote (see brand-onboarding/story-prompts.md).
- Each fact appears where it does its job, once per page. A `Stats` row
  never repeats the lede above it, and a founding year is not a stat. Use
  figures the visitor can't see elsewhere on the page.
- The contact page names who replies ("Aylin Demir or one of our energy
  consultants replies within one working day").
- The same fact uses the same wording on every page and in `BRAND.md`
  (titles, prices, lead times and the reason for them). A lede that
  promises something ("every project says what went wrong") must be true
  for every item below it. Prices for consumers include VAT (German PAngV).
  "Plus VAT" is only for business prices. Before finishing, list every
  number and job title and compare (design standard C6).

**Search engines and AI assistants (GEO)** (details in the seo-geo skill)

- The first paragraph of the home and About page states in one plain
  sentence: what the business is, what it does, for whom, where.
- Use the same business name, address and phone everywhere (they come from
  `site.ts`).
- Answer real questions in FAQ sections with direct, factual first
  sentences.
- Critical facts (prices or price ranges, service area, opening hours,
  credentials) are stated in text, not only in images.

**Microcopy**

- Contact details are clickable (phone, email); opening hours and the reply
  time are stated.
- Form labels are plain nouns ("Name", "Email", "Message"); optional fields
  say "(optional)"; helper text explains why you ask ("If you prefer a call
  back.").
- Error messages say what's wrong and how to fix it, no apology, no blame.
- The thank-you page says what happens next and when.
- Alt text describes what the photo shows, specifically.

## 4. Finish

1. `npm run check:pages`, `npm run build`, look at every changed page in
   light and dark mode on a phone width (375 px) and desktop.
2. Read the page out loud in your head as a customer: is the main action
   obvious within 5 seconds? Is anything vague, repeated or invented?
3. Run the no-ai-slop final checklist and the quality-check skill.
4. Show the owner one page at a time and ask for feedback on content, not
   technology.
