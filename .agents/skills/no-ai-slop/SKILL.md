---
name: no-ai-slop
description: Always-on guard against the generic "AI-made website" look and sound. Use it for EVERY task on this site that touches design, layout, sections, components, colors, fonts, images, icons, motion, copy, headings, button labels or any page content, before making the change and again as a final review before showing anything to the owner. Lists the forbidden 2025-2026 AI tells (fonts, palettes, layouts, icons, imagery, motion, copy) with better alternatives, shows how to make a conventional small-business site unmistakably the owner's own, and ends with a slop-score checklist (target zero).
---

# No AI slop

AI tools converge on the same "average" website: Inter or Space Grotesk, a
purple gradient, a centered hero with a pill badge, three identical icon
cards, a stat row, fade-ups everywhere and copy that could sell anything
(Anthropic calls this "distributional convergence", 2025). Visitors and
designers now recognise that look at a glance and read it as "nobody made a
decision here" (Krebs 2026, Canatselis 2026). For a small business that costs
trust. This skill keeps every site free of those tells.

Use it **before** any visual or copy change, **while** building, and as the
**final review** before you show the owner anything. Read `BRAND.md` first.

## The principle: conventional but unmistakably theirs

- **Structure is standard. Identity is specific.** Visitors should never have
  to learn how the site works, but they should instantly recognise _this_
  business. Familiar header, sections, forms and footer; unique content,
  photos, words, colors and type.
- **Never fix slop with novelty.** Parallax, custom cursors, odd navigation or
  experimental layouts are noise, not identity (925Studios 2026). The owner
  requires standard UX patterns on every site.
- **The swap test:** put a competitor's name in place of the business name.
  Anything that still reads as true is generic: rewrite it with a fact, a
  photo or the owner's own words.
- **Spend boldness in one place** (Anthropic frontend-design skill): the one
  bold thing recorded in `BRAND.md`. Everything else stays calm and precise.

## Authentic, not salesy

Small businesses win through trust and personal connection. Overselling is
slop too: superlatives ("best", "leading", "premium"), invented urgency
("only 3 slots left"), pushy calls to action, inflated numbers and claims the
owner can't prove all read as fake. Prefer modest, specific, true statements
in the owner's own voice; when unsure, tone it down and ask the owner whether
they'd say it to a customer face to face.

## Forbidden

Each line: the tell, then what to do instead. `banned-patterns.json` holds the
machine-checkable versions; "error" there means fix before showing anyone.

### Type

- **Bricolage Grotesque, anywhere.** Banned by the template owner. Pick
  another face with the design-theme skill.
- **Inter, Geist, Space Grotesk, Instrument Serif as brand fonts** (Krebs
  2026; Anthropic 2025). Use a face chosen for this trade and record why.
- **Other reflex picks** (Roboto, Open Sans, Lato, Poppins, Montserrat, DM
  Sans, Manrope, Outfit, Satoshi, Syne, Playfair Display, Fraunces, Plus
  Jakarta Sans): only with a reason written in `BRAND.md`.
- **Serif-italic or colored "accent word" in a headline.** Let the whole
  headline carry the meaning; emphasis comes from size and weight.
- **Gradient text** (`background-clip: text`). Solid text color, always.
- **Tracked ALL-CAPS eyebrow above every heading**, all-caps headings. Use
  sentence case; add a small label only where it adds information.
- **Monospace for non-code text** as a "tech" look. Use the body face.

### Color

- **"VibeCode purple"**: indigo, violet or lavender accents, Tailwind's
  default indigo, purple-to-blue or blue-to-cyan gradients. Derive color
  from the business (van, sign, shop front, materials, product).
- **The 2026 stock palettes**: warm cream with terracotta, near-black with
  acid green or vermilion, cyan on dark (Anthropic skill). Only if the brand
  truly owns them.
- **Gradients as decoration** (backgrounds, buttons, borders, blobs). Flat
  brand colors with clear roles; a photo provides depth.
- **Glows, colored shadows, neon text shadows.** Elevation by surface color,
  at most one soft neutral shadow.
- **Glassmorphism** (blurred translucent panels). Opaque surfaces.
- **Permanent dark mode with mid-gray text**, barely passing contrast. Light
  and dark both composed, contrast checked (`npm run check:contrast`).
- **Accent sprinkled everywhere.** The strongest color owns one role.

### Layout and components

- **Centered hero, everything stacked, generic sans.** Use the `Hero`
  section: clear h1 saying what and where, one primary action, a real photo.
- **Pill badge above the h1** ("New", "Trusted by 500+", sparkles). Put
  proof next to the button as specific facts (the Hero `proof` list).
- **Three identical cards, each with an icon tile on top**, by default.
  Vary by content: photos of the real service, a price per item, a short
  list, or two items told properly instead of three thin ones.
- **Colored left or top border on cards, quotes or stats.** Plain cards;
  structure from spacing and headings.
- **Stat banner row of round numbers** under the hero. Put specific,
  sourced numbers where they prove a claim ("1,812 systems since 2016").
  The Stats section is fine once, with real figures.
- **Numbered "01 / 02 / 03" for things that are not a sequence.** Numbers
  only for real steps (the Steps section).
- **Bento grids, cards inside cards, everything in a card**, one radius and
  one shadow on everything. Use the grid and spacing scale; cards only for
  clickable or comparable items.
- **Fake proof**: logo walls, "as seen in", invented reviews, initials-only
  avatars, round "10,000+ happy customers". Only real, verifiable proof with
  permission, or nothing yet (add a `TODO:` and tell the owner).
- **Generic product mockups**, floating UI fragments, decorative sparklines,
  gradient blobs, floating shapes, grain overlays. Show the real thing.
- **Breadcrumbs.** Banned on these 1 to 10 page sites: the header navigation
  is enough. No breadcrumb nav and no `BreadcrumbList` structured data.
- **Pop-ups, modals on load, chat bubbles, cookie walls for nothing**, and
  carousels for key content. Keep content on the page.

### Icons and imagery

- **Emoji as icons**, in headings, buttons or navigation. Phosphor via
  `<Icon>`, one weight per context (AGENTS.md rule 5).
- **"→" appended to every link and button.** Clear label text; an icon only
  where it adds meaning (phone, download, external).
- **Stock people**: smiling teams, handshakes, headset agents, "diverse team
  in office". Real photos of the owner, team, premises and work.
- **AI-generated people, places or products standing in for the real
  business**, plastic 3D renders, isometric or flat "corporate" illustrations,
  AI artefacts (odd hands, garbled text, waxy skin, too-perfect symmetry).
  Realistic AI images of people, places or events need a visible
  "AI-generated" label for EU visitors (EU AI Act Art. 50, from 2 Aug 2026).
- **Decorative hero image that says nothing.** The hero photo shows the
  product, the work, the place or the people.

### Motion

- **Fade-up or slide-in on every section**, staggered reveals. Content is
  simply there.
- **Hover lift or scale on every card**, the same zoom on every image. Hover
  feedback is a color or border change on things that are clickable.
- **Animated gradients, shimmer, pulsing, floating, bounce or elastic
  easing.** No looping decoration.
- **Parallax, scroll-jacking, page-level scroll snapping, custom cursors,
  typewriter headlines, logo marquees, autoplaying sliders.** Normal
  scrolling, normal cursor.
- Allowed: state feedback (press, focus, accordion, menu), 100 to 200 ms,
  `transform`/`opacity` only, reduced motion respected (Vercel guidelines;
  Walton 2026).

### Copy

- **Buzzwords**: unlock, empower, seamless, elevate, supercharge,
  revolutionize, game-changer, cutting-edge, state-of-the-art, next-level,
  world-class, leverage, robust, streamline, holistic, tailored solutions,
  one-stop shop, hassle-free, effortless, journey, delve, testament. Say the
  concrete thing ("installed in two days", "fixed price on the quote").
- **Templates**: "Whether you're X or Y", "It's not just X, it's Y",
  "Not only... but also" (the one tell shown to hurt engagement, Search
  Engine Land 2026), "In today's fast-paced world", "Look no further",
  "Welcome to our website", "Ready to...?" and other rhetorical questions.
- **Reflex rule of three** ("fast, reliable, affordable"). Use as many items
  as are true, usually one strong one.
- **Em dashes.** Use a period, comma or colon. (Newer models use fewer, but
  readers still associate them with AI; Wikipedia "Signs of AI writing".)
- **Vague claims and superlatives** ("leading", "high-quality", "the best").
  Replace with a fact, a number with a unit, or a named example.
- **Invented or round numbers.** Only figures the owner confirmed.
- **Generic labels**: "Learn more", "Read more", "Get started", "Submit",
  "Click here". Verb plus object: "Get a fixed quote", "See prices", "Send
  message", "Call the workshop".
- **Weightless taglines** (two parallel fragments that could fit any
  company). One plain sentence that says what they do, for whom, where.
- **Inflated significance**: pivotal, landscape, crucial, vibrant, "plays a
  key role", "stands as". Plain verbs: is, has, does.
- **Headline restated by the paragraph under it**, Title Case headings (in
  English), "A · B · C" meta strings, placeholder names (John Doe, Acme).

## Make it unique (within standard patterns)

1. **The owner's personal story.** The strongest differentiator a small
   business has. Ask for the real founder story, real people and real
   anecdotes: why they started, the first job, a customer they remember, a
   mistake that changed how they work, what they refuse to do. Use their own
   words (short quotes), their name and their face on the About page and in
   a Split section on the home page.
2. **Specific facts everywhere.** Prices or price ranges, lead times,
   response times, years, counts, service area by district or town,
   certifications with the issuer. Numbers with units.
3. **Real photography.** Owner, team, premises, work in progress, finished
   jobs, products, vehicle, tools. Only real photos can show _this_
   business (Nielsen 2023), and visitors who suspect AI images rate a site
   lower (NN/g 2026). Same crop ratios and a consistent light treatment.
4. **Local detail.** Neighbourhoods, landmarks, local rules and authorities
   (the demo names Stromnetz Hamburg), local customers in reviews.
5. **The owner's voice.** Write how they talk on the phone; keep their
   phrases and the words their customers use (`BRAND.md`). Read-aloud test:
   would the owner say this sentence to a customer?
6. **Brand-grounded color and type.** Colors taken from something real in
   the business; a typeface that fits the trade (sturdy grotesk for a
   workshop, bookish serif for a bookshop). Reasons recorded in `BRAND.md`.
7. **One signature element.** The single bold thing in `BRAND.md` (a color
   band, a photo treatment, a recurring detail). Used consistently, once per
   page at most.
8. **Real reviews.** Verbatim, with name (as permitted), place, date and
   platform, linked to the source; rating with count and date. Keep
   different lengths and small imperfections.
9. **Helpful microcopy.** Reassurance under buttons ("Free visit, no
   obligation"), what happens after the form is sent, when they reply,
   opening hours, clickable phone and email, plain error messages.
10. **Craft details.** Tabular numerals in prices and tables, real quotes
    and ellipsis characters, non-breaking spaces between number and unit,
    local formats for dates, money and phone numbers, the same term for the
    same thing everywhere (Vercel guidelines).
11. **Honest limits.** Who they are not right for, what they do not do,
    what it really costs. Honesty is rare and memorable.
12. **Rhythm from content.** Sections differ because their content differs:
    a price list looks like a list, a team looks like faces, an FAQ is an
    accordion. Never add decoration to create variety.

## Standard UX patterns we always keep

- Header: logo left, up to 6 nav items, one primary action; menu button on
  small screens only. Footer: contact, hours, address, legal links, theme.
- Hero with an h1 that says what and where, one primary action (an optional
  secondary one is visibly weaker), a real image.
- Conventional sections from `src/components/sections`: services, about and
  team, reviews, FAQ accordion, closing call to action, contact form.
- Forms: visible labels above fields, few fields, specific button label,
  inline errors, a thank-you page.
- Links look like links, buttons look like buttons, normal scrolling,
  normal cursor, no breadcrumbs, no pop-ups, everything per `AGENTS.md`.

## Final review: the slop score

Run this before you show the owner anything. Each "yes" is one point.
**Target: 0.** Fix every point, then check again.

1. Run the project's automated slop check if it exists (it reads
   `banned-patterns.json`). Every "error" is fixed; every "warning" is fixed
   or has a reason you could explain to the owner.
2. Then answer, page by page:
   - [ ] A banned or reflex font without a reason in `BRAND.md`?
   - [ ] Purple, a decorative gradient, a glow or a blurred glass panel?
   - [ ] Gradient text, an italic or colored accent word in a headline?
   - [ ] An all-caps label above a heading that adds no information?
   - [ ] Centered generic hero, or a pill badge above the h1?
   - [ ] Three or more identical icon-topped cards with interchangeable text?
   - [ ] A colored side or top border on cards, quotes or stats?
   - [ ] Numbers that are round, unsourced or not confirmed by the owner?
   - [ ] Numbered markers on something that is not a sequence?
   - [ ] Breadcrumbs, a pop-up, a carousel or any unfamiliar navigation?
   - [ ] Emoji, or "→" tacked onto links and buttons?
   - [ ] Stock or AI people, 3D renders, isometric art, a placeholder left
         without a `TODO:`?
   - [ ] Entrance animations, hover lifts, looping or bouncy motion?
   - [ ] A buzzword, a template phrase, an em dash, a rhetorical question?
   - [ ] A generic button or link label ("Learn more", "Submit")?
   - [ ] A sentence that passes the swap test (true for any competitor)?
   - [ ] A section without one specific fact, photo or quote from this
         business?
   - [ ] Anything bold besides the one signature element?
3. **Squint test:** blur your eyes. Headline, primary button and section
   groups still read in that order.
4. **Owner test:** would the owner recognise their business in every
   section, and say every sentence out loud?

## Explaining changes to the owner

- Their language, plain words, one sentence per change, framed as what it
  means for their visitors. Never say "AI slop", "tokens" or "pattern".
- Good: "I replaced the purple with the green of your van, so the site looks
  like your business and not like a template." "I swapped 'Learn more' for
  'See prices': people click more when they know where a button leads."
- When something real is missing, ask for it concretely and say why: "Could
  you send 3 or 4 phone photos of your team on a job? Real photos make
  people trust you much faster than stock pictures." "What made you start
  the business? Two or three sentences in your own words are enough."
- If the owner asks for something on the forbidden list, explain the
  trade-off in one sentence and offer a familiar alternative that gets the
  feeling they want. If they still want it, do it unless it breaks
  accessibility, honesty or `AGENTS.md`, and note the decision in `BRAND.md`.

Sources and disagreements: [references.md](references.md). Machine rules:
[banned-patterns.json](banned-patterns.json).
