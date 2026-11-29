---
name: design-pages
description: Plans the site structure (1 to 10 pages), assembles each page from existing sections in a proven order with clear visual hierarchy and one primary call to action, and writes the copy in the brand's voice (specific, plain, benefit-led, readable for search engines and AI assistants). Use when creating, restructuring or rewriting any page, a one-page site, headlines, calls to action, FAQ, About story or any website text.
---

# Design pages and write the copy

A page has **one job** (usually: get the visitor to call, book or ask for a
quote) and leads to it in a familiar order. You plan the pages, pick the
sections, and write every word in the owner's voice from `BRAND.md`. The
owner approves; they shouldn't have to write.

Always also apply the **no-ai-slop** skill. Sources for the rules below:
NN/g homepage and contact page guidelines, Evil Martians' landing page study,
Web Anatomy's 2026 hero analysis, Vercel's writing guidelines (2026), Unbounce
conversion benchmarks, Google's and Bing's 2026 guidance on AI search.

## 1. Plan the pages

Propose a structure and let the owner adjust. Typical sets:

| Business                       | Pages                                                                            |
| ------------------------------ | -------------------------------------------------------------------------------- |
| Very small / single offer      | One page: Home (with services, about, FAQ, contact sections) + Imprint + Privacy |
| Local service, trade, practice | Home, Services, About, Contact (+ Pricing if prices are public)                  |
| Studio, agency, freelancer     | Home, Work, Services, About, Contact                                             |
| Restaurant, café, shop         | Home, Menu/Products, About, Visit (hours, map, contact)                          |

Rules: max 10 content pages (`npm run check:pages`). One topic per page and
one page per main service only if each has enough real content; otherwise
one Services page with a section per service. Every page needs a reason a
visitor would look for it.

To add a page:

1. Create `src/pages/<slug>.astro` (or `<slug>/index.astro`), wrapping
   sections in `<BaseLayout path="/<slug>/">`.
2. Register it in `src/config/pages.ts`: `title` (30 to 60 characters,
   describes the page, no business name: the layout adds it), `description`
   (70 to 160 characters, a factual summary with the place and the offer),
   `nav`/`footer` labels (1 to 2 words), `kind: "content"`.
3. To delete a page: remove the file, its registry entry, and links to it.

## 2. Assemble the page from sections

**Home page order** (small business version; drop what doesn't apply):

1. `Hero`: what you do, for whom, where; one primary CTA + at most one
   lighter secondary; a `reassurance` line under the button ("Free visit, no
   obligation. Reply within one working day."); 2 to 3 short proof points;
   a real photo of the work, place or people.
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
that says what it contains, followed by one summary sentence. Squint test:
headline, primary button and section groups must still read in order.

**Calls to action:** one primary action per section, the same primary
action across the page (repeated in hero, mid-page and final band). Label =
verb + object in the customer's words: "Get a free quote", "Book a table",
"Call 040 123 45 67". Never "Submit", "Learn more", "Click here", "Get
started" alone.

## 3. Write the copy

**Authentic first.** The goal is a personal, human connection, not a hard
sell (AGENTS.md section 0). Never exaggerate or push: no superlatives, no
fake urgency, no "limited offer", no claims without a fact behind them, no
pressure in calls to action ("Book now before it's too late"). A calm
invitation ("Call us, we're happy to advise") fits small businesses better
than a sales funnel. Let the owner's personality, story and real customers
carry the page. Test every sentence: would the owner say this to a customer
face to face?

Write in the website language from BRAND.md, in the voice described there.
Draft everything yourself, then show the owner the key texts (hero, About
story, CTA labels) and ask "Does this sound like you?"

**Headlines**

- Hero h1: the outcome for the customer + who/where, about 4 to 9 words.
  "Make your own electricity from your roof", "Sourdough baked overnight in
  Leipzig-Plagwitz". Not: "Welcome to …", "Excellence in …", "Your partner
  for …".
- Section headings: descriptive, so a reader can predict the content;
  sentence case.

**Body text**

- Short sentences (under 20 words), paragraphs of 2 to 4 sentences, everyday
  words (aim for a 12-year-old's reading level), active voice, "you".
- Specific beats general: numbers, places, names, timeframes, prices. "We
  reply within one working day" instead of "fast response".
- Lead with the customer's problem and its resolution, then the feature.
- No filler (easy, simple, just, very, really, seamless, unlock, empower,
  cutting-edge, world-class, passionate), no hedges, no rhetorical
  questions, no "Whether you're X or Y", no invented superlatives.
- Never invent facts, reviews, numbers or certifications. Missing facts:
  ask the owner, or mark `TODO:` and tell them.

**Proof and trust**

- Testimonials: real name (or initial), place or role, a specific outcome,
  ideally recent. One detailed quote beats five vague ones. Link to the
  review platform if they have one.
- Show the risk reducer next to the main button.
- About page: real people with names and roles, the owner's story with one
  concrete anecdote (see brand-onboarding/story-prompts.md).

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
