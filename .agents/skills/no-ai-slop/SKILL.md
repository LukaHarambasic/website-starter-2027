---
name: no-ai-slop
description: Always-on guard against the generic "AI-made website" look and sound. Use for EVERY task that touches design, layout, sections, components, colors, fonts, images, icons, motion, copy, headings, button labels or any page content, before the change and as the final review before showing anything to the owner. Lists the forbidden AI tells with alternatives, how to make the site the owner's own, and a slop-score checklist (target zero).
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
  business. Familiar header, sections, forms and footer (the list is in the
  design-components skill); unique content, photos, words, colors and type.
- **Never fix slop with novelty.** Parallax, custom cursors, odd navigation or
  experimental layouts are noise, not identity (925Studios 2026).
- **The swap test:** put a competitor's name in place of the business name.
  Anything that still reads as true is generic: rewrite it with a fact, a
  photo or the owner's own words.
  <!-- Source: hallmark (nutlope/hallmark, MIT) "mirror test", impeccable (pbakaus/impeccable, Apache-2.0) "could an unrelated product use it unchanged?", taste-skill (Leonxlnx/taste-skill, MIT) "nine other trades". -->
- **The mirror test, for design too:** would the same business two streets
  away (another bakery, another electrician) get these exact colors, fonts
  and page shape from you? If yes, change one decision and ground it in
  something only this business has (its shop front, van, materials, street).
- **Spend boldness in one place** (Anthropic frontend-design skill): the one
  bold thing recorded in `BRAND.md` (a color band, a photo treatment, a
  recurring detail), used consistently and once per page at most.
  Everything else stays calm and precise.
- **Authentic, not salesy.** Overselling is slop too. The rule is
  `AGENTS.md` section 0; the write-copy skill applies it to copy.
- **Make it unique** with the owner's story, real facts, photos, voice and
  local detail: [make-it-unique.md](make-it-unique.md).

## The 20 signs: forbidden on every site

<!-- Source: Jonah West (jonahwest.ai), "20 Signs a Design Is AI Slop", Instagram reel, 2026. -->

A widely shared list of the signs that give an AI-made design away. None
is terrible alone; the pile-up is what visitors recognise. On these sites
**every one of them is forbidden**, not only the pile-up. Each is described
with its alternative in the sections below, and most are blocked by
`npm run check:slop` (errors) or by the type check.

| #   | Sign                            | What blocks it                                           |
| --- | ------------------------------- | -------------------------------------------------------- |
| 1   | Arrows on every button          | `Button` accepts no arrow icon; check:slop (icon, "→")   |
| 2   | Little dots between words       | check:slop ("·", "•" in text and CSS `content`)          |
| 3   | Overusing eyebrows              | check:slop (at most one eyebrow per page, no all caps)   |
| 4   | Cream backgrounds               | check:slop (warm off-white `bg`/`surface` in `theme.ts`) |
| 5   | One italic word in the headline | check:slop (`<em>`, `<i>`, accent span, italic CSS)      |
| 6   | Sparkle icons                   | `Icon` has no sparkle names; check:slop (✨ ✦ ✧)         |
| 7   | Everything in a card            | check:slop (at most six boxed cards per page)            |
| 8   | The word "quiet"                | check:slop (quiet, quietly, unaufgeregt)                 |
| 9   | Numbered sections               | check:slop ("01", "02 /" markers and headings)           |
| 10  | Pulsing green dots              | check:slop (status-dot classes, pulse keyframes)         |
| 11  | Blurry glows behind the hero    | check:slop (blur, radial gradients, glow shadows)        |
| 12  | Instrument Serif                | check:slop (font ban in `theme.ts`)                      |
| 13  | Colored left borders            | check:slop (thick one-sided borders)                     |
| 14  | Three icon cards in a row       | check:slop (at most two icon-topped cards per page)      |
| 15  | Pills above the headline        | check:slop (badge right before any h1 to h3)             |
| 16  | The word "real"                 | check:slop (real, really, echt)                          |
| 17  | Made-up stats                   | You: only owner-confirmed figures; check:slop flags      |
|     |                                 | "500+", "99%" and counting animations                    |
| 18  | Two-word sentences              | check:slop (at most one per page)                        |
| 19  | Sections fading in on scroll    | check:slop (reveal keyframes, classes, scroll timelines) |
| 20  | Dithering                       | check:slop (pixelated images, dither and halftone)       |

Don't work around a check (a renamed class, a dot drawn with a border, a
synonym like "calm" used the way "quiet" was): the sign is banned, not the
spelling.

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
- **One italic, serif or colored "accent word" in a headline.** Let the
  whole headline carry the meaning; emphasis comes from size and weight.
- **Gradient text** (`background-clip: text`). Solid text color, always.
- **Eyebrows** (a small label above a heading), tracked ALL-CAPS labels,
  all-caps headings. At most one eyebrow per page, in sentence case, and
  only where it adds information the heading doesn't (typesetting skill).
  Usually the heading alone is better.
- **Monospace for non-code text** as a "tech" look. Use the body face.

### Color

- **"VibeCode purple"**: indigo, violet or lavender accents, Tailwind's
  default indigo, purple-to-blue or blue-to-cyan gradients. Derive color
  from the business (van, sign, shop front, materials, product).
- **Cream backgrounds**: warm off-white, beige, ivory, "paper" or sand as
  the page or surface color. Use white, a light neutral, or a light tint of
  the brand's own color that isn't warm yellow or orange. (`check:slop`
  tests the light `bg`, `surface` and `surfaceMuted` in `theme.ts`.)
- **The 2026 stock palettes**: warm cream with terracotta, near-black with
  acid green or vermilion, cyan on dark (Anthropic skill). Only if the brand
  truly owns them.
- **Gradients as decoration** (backgrounds, buttons, borders, blobs). Flat
  brand colors with clear roles; a photo provides depth.
- **Glows, colored shadows, neon text shadows, a blurry glow or light blob
  behind the hero.** Elevation by surface color, at most one soft neutral
  shadow; the hero stands on its photo or a flat surface.
- **Glassmorphism** (blurred translucent panels). Opaque surfaces.
- **Permanent dark mode with mid-gray text**, barely passing contrast. Light
  and dark both composed, contrast checked (`npm run check:contrast`).
- **Accent sprinkled everywhere.** Color roles: design-theme skill.

### Layout and components

- **Centered hero, everything stacked, generic sans.** A hero posture
  chosen for this business (design-sections): clear h1 saying what and
  where, one primary action, the strongest real thing it can show.
- **The generated skeleton**: hero with text left and photo right, three
  icon cards, a split with check marks, a number row, steps, three boxed
  reviews, FAQ, closing band, in that order. The design-sections skill
  calls it "the rut"; build the site's own sections instead.
- **Pill badge above a headline** ("New", "Trusted by 500+", sparkles), on
  the hero or any section. Put proof next to the button as specific facts.
- **Three cards in a row, each with an icon on top.** Never, not even
  with different text (`check:slop` allows two icon cards per page). Vary
  by content: photos of the actual service, a price per item, a short list,
  or two items told properly instead of three thin ones.
- **Colored left or top border on cards, stats, notes or callouts.** Plain
  cards; structure from spacing and headings. (A thin neutral rule beside a
  long quote is fine.)
- **Stat banner row of round numbers** under the hero. Put specific,
  sourced numbers where they prove a claim ("212 kitchens fitted since 2014").
  A row of numbers is fine once, with real figures not shown elsewhere.
- **Numbered sections**: "01 / 02 / 03" markers, "01 Services" headings,
  zero-padded counters. Numbers only for actual steps the customer goes
  through, as plain numbers in an ordered list (legal texts keep their
  usual "1." numbering).
- **Made-up stats**: a number nobody gave you, "500+", "99%", "10 years of
  experience" guessed from a founding date, counters that count up. Every
  figure comes from the owner, is recorded with its source in `BRAND.md`
  and sits in the sentence it proves. No figures yet: no stats.
- **Everything in a card**: bento grids, cards inside cards, every text
  block boxed, one radius and one shadow on everything. Use the grid and
  spacing scale; boxed cards only for clickable or compared items (at most
  six per page), the rest as `Card plain` or plain text.
- **Fake proof**: logo walls, "as seen in", invented reviews, initials-only
  avatars, round "10,000+ happy customers". Only real, verifiable proof with
  permission, or nothing yet (add a `TODO:` and tell the owner).
- **Generic product mockups**, floating UI fragments, decorative sparklines,
  gradient blobs, floating shapes, grain overlays. Show the real thing.
- **Breadcrumbs, pop-ups, chat bubbles, carousels for key content.** Out by
  the standard patterns in the design-components skill. Keep content on the
  page.

### Icons and imagery

- **Emoji as icons**, in headings, buttons or navigation. Phosphor via
  `<Icon>`, one weight per context (AGENTS.md rule 5).
- **Sparkle icons** (✨, sparkle, star-four, magic wand, shooting star):
  the "AI magic" symbol. The `Icon` type doesn't offer them. Use an icon
  that names the thing, or none.
- **Arrows on buttons and links**: "→", an arrow or caret icon after the
  label. `Button` accepts no arrow icons. Clear label text; an icon only
  where it adds meaning (phone, download, `arrow-square-out` for another
  site).
- **Little dots between words**: "Repairs · Service · Sales", "Open •
  Mon to Fri", dots drawn with CSS between nav or footer items. Write a
  short sentence, a comma list or a real list; separate items with space.
- **Stock people**: smiling teams, handshakes, headset agents, "diverse team
  in office". Real photos of the owner, team, premises and work.
- **AI-generated people, places or products standing in for the real
  business**, plastic 3D renders, isometric or flat "corporate" illustrations,
  AI artefacts (odd hands, garbled text, waxy skin, too-perfect symmetry).
  Realistic AI images of people, places or events need a visible
  "AI-generated" label for EU visitors (EU AI Act Art. 50, from 2 Aug 2026).
- **Decorative hero image that says nothing.** The hero photo shows the
  product, the work, the place or the people.
  <!-- Source: hallmark references/imagery.md (deletion test, one subject a frame, F9, gate 68); taste-skill references/photos.md (one light across the set, trade clichés). -->
- **A picture that fails the deletion test:** take it away in your head; if
  the section says the same thing, the picture is too weak, too small or off
  subject. One subject per frame, cropped tight, one light and color
  treatment across the whole set.
- **A photo standing in for a person it isn't**: a stock face next to a
  review, a model as "our team". A review stands on its words and name.
- **A row of empty frames** for things there are no photos of yet (six team
  portraits, ten products): one labelled placeholder is honest, a grid of
  them is a wireframe. Set the team in type (names, roles, one line each)
  until the photos arrive.
- **Dithering, halftone, pixel or ASCII effects** on photos or as
  backgrounds, film grain and noise overlays. Show the photos as they are.
- **The trade's stock shot**: latte art from above, coffee beans filling the
  frame, flour thrown on black, a hard hat on blueprints, a stethoscope on a
  desk. Show this café's counter, this workshop's bench.

### Motion

- **Sections fading or sliding in on scroll**, on any section, staggered
  reveals, counters that count up. Content is simply there.
- **Pulsing dots**: a green "open now" or "available" dot, ping rings, a
  blinking status light. Write the opening hours as text.
- **Hover lift or scale on every card**, the same zoom on every image. Hover
  feedback is a color or border change on things that are clickable.
- **Animated gradients, shimmer, pulsing, floating, bounce or elastic
  easing.** No looping decoration (a spinner while a form sends is the
  only loop).
- **Page-level scroll snapping, typewriter headlines, logo marquees.**
  Parallax, scroll-jacking, custom cursors and autoplay are already out by
  the standard patterns (design-components skill).
- Allowed: state feedback only, as the motion rule in the design-components
  skill describes (Vercel guidelines; Walton 2026).

### Copy

- **Buzzwords**: unlock, empower, seamless, elevate, supercharge,
  revolutionize, game-changer, cutting-edge, state-of-the-art, next-level,
  world-class, leverage, robust, streamline, holistic, tailored solutions,
  one-stop shop, hassle-free, effortless, journey, delve, testament,
  passionate. Say the concrete thing ("installed in two days", "fixed price
  on the quote").
- **Filler and hedges**: easy, simple, just, very, really. Cut them.
- **Templates**: "Whether you're X or Y", "It's not just X, it's Y",
  "Not only... but also" (the one tell shown to hurt engagement, Search
  Engine Land 2026), "In today's fast-paced world", "Look no further",
  "Welcome to our website", "Ready to...?" and other rhetorical questions.
- **Reflex rule of three** ("fast, reliable, affordable"). Use as many items
  as are true, usually one strong one.
- **Em dashes.** Use a period, comma or colon. (Newer models use fewer, but
  readers still associate them with AI; Wikipedia "Signs of AI writing".)
- **Vague claims** ("high-quality") and the superlatives `AGENTS.md`
  section 0 rules out. Replace with a fact, a number with a unit, or a named
  example.
- **Invented or round numbers.** Only figures the owner confirmed.
- **Generic labels**: "Learn more", "Read more", "Get started", "Submit",
  "Click here". Use verb plus object, as in the design-pages skill ("Calls
  to action").
- **Weightless taglines** (two parallel fragments that could fit any
  company). One plain sentence that says what they do, for whom, where.
- **Inflated significance**: pivotal, landscape, crucial, vibrant, "plays a
  key role", "stands as". Plain verbs: is, has, does.
- **Headline restated by the paragraph under it**, Title Case headings (in
  English), "A · B · C" meta strings, placeholder names (John Doe, Acme).

### Copy: the newer tells

<!-- Source: taste-skill (Leonxlnx/taste-skill, MIT) references/copy-tells.md "Second generation" and "Over-correction", references/copy-voice.md device budget. Rewritten for small-business sites. -->

These look like good copy, which is why they survive review. One proves
little; clusters and repeats are the signal. Several are machine rules with
a per-page budget (`max` in `banned-patterns.json`).

- **"Quiet" and "real"**: "quiet confidence", "quietly good", "real
  people, real results", "real craftsmanship", "echte Handarbeit". Both
  claim a feeling instead of showing it, and both are signature AI words.
  Banned outright, also literally (a "quiet room" becomes "rooms face the
  courtyard"; "real wood" becomes "solid oak"). Don't swap in a synonym
  ("calm", "authentic", "genuine"): say the fact.
- **Two-word sentences**: "Built to last." "Simple. Honest." "No fuss."
  At most one per page; write the full sentence with the fact in it. (A
  "Yes." or "No." opening an FAQ answer is fine.)
- **Virtue words about yourself**: "we're honest", "genuinely", "truly",
  "transparent", "reliable", "caring". The site never calls itself honest;
  it shows it with a fact or an admission ("We don't do flat roofs").
  Literal uses stay ("calm water"). This is the trap of
  `AGENTS.md` section 0: be authentic, never say it.
- **Invented specifics**: "Batch No. 047", "6:12 a.m. from the window of
  Room 9", a customer's first name. Detail persuades, so models invent it.
  Only details from the owner or `BRAND.md`; without them, a plainer line.
- **The origin template**: "In [year], [two first names] found [an old
  workshop] and kept [one original detail]." Use the owner's real story with
  its odd specifics; with no story, no story section.
- **Process talk**: "Below you'll find", "In this section", "Here are 3
  reasons", "Scroll down". The page never talks about itself.
- **The reveal**: "The result? Three hours saved." "One thing changed:
  everything." State it.
- **The -ing rider**: ", ensuring a smooth start", ", giving you peace of
  mind". End the sentence at the fact.
- **Contrast frames and their substitutes**: "not X but Y" comes back as
  "rather than", "instead of", "without the". At most two per page; state
  the positive fact.
- **Negation runs**: "No forms, no waiting, no surprises." Once per page at
  most, and only when each item is a refusal the customer can check.
- **Two-fragment headings**: "Twelve rooms. Three ways to stay." Once per
  page at most. Name what the section holds instead.
- **The stat strip**: three or four numbers over one-word labels under the
  hero. Each number goes into the sentence it proves.
- **Repeats of the same line**: "since 2011", "reply within one working
  day" on every section. Once, where it does its job, worded the same. (An
  FAQ answer may restate a fact; the write-copy skill says when.)
- **Footer sign-offs and puns on the name**: "Baked with love in Leipzig",
  a brand called Kiln that "fires" every section. The footer is facts.
- **Perfect evenness**: every card the same length, every paragraph the
  same arc. Spend words where the owner knows the most.
- **Exclamation marks** in body copy. One per page at most.

**Over-correction.** Every ban breeds a new habit. Check for these too:

| Rule applied         | Habit it breeds                      | Counter                                 |
| -------------------- | ------------------------------------ | --------------------------------------- |
| No em dashes         | Comma splices, only full stops       | Colons and brackets where natural       |
| No "not X but Y"     | "rather than", "instead of"          | State the positive fact alone           |
| No buzzwords         | "calm", "honest", "carefully"        | A fact in place of any adjective        |
| No "real", "quiet"   | "genuine", "authentic", "calm"       | Name the material, the person, the fact |
| Avoid lists of three | Everything in pairs                  | As many items as are true               |
| Be specific          | Invented numbers and anecdotes       | Facts from the owner, or a plainer line |
| Short sentences      | A drumbeat of fragments              | One sentence per section may run long   |
| Add personality      | A joke at the end of every paragraph | End on information; humour in microcopy |

**Not tells** (leave them): plain "is" and "has", a list of three when there
are three things, a narrow superlative the owner can prove ("the only
bakery on our street that opens at six"), the owner's own words, a refrain
used on purpose.

## Final review: the slop score

Run this before you show the owner anything. Each "yes" is one point.
**Target: 0.** Fix every point, then check again.

1. Run `npm run build && npm run check:slop` (it reads
   `banned-patterns.json`). Every "error" is fixed. Every "warning" is fixed,
   or, if the word is literally true for this business (a locksmith
   "unlocks" doors), added to `slop-allow.json` with the reason.
2. Then answer, page by page:
   - [ ] Any of the 20 signs in the table at the top of this skill?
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
   - [ ] A design the same trade next door would get too (mirror test)?
   - [ ] A virtue word about the business, an invented detail, process
         talk, or a device used more often than its budget (newer tells)?
   - [ ] A picture that fails the deletion test, or a stock trade shot?
   - [ ] A section without one specific fact, photo or quote from this
         business?
   - [ ] An image that doesn't show what its section is about, or the
         same image twice on a page?
   - [ ] Boxes around items that are neither clickable nor compared, or
         an uneven gap between sections?
   - [ ] A fact that differs between pages or from `BRAND.md`?
   - [ ] Anything bold besides the one signature element?
3. **Squint test:** blur your eyes. Headline, primary button and section
   groups still read in that order.
4. **Owner test:** would the owner recognise their business in every
   section, and say every sentence out loud?
5. **Fresh eyes** (when your tools can start a subagent): give a new
   reviewer with no conversation history the screenshots at 390 px and
   1440 px, `BRAND.md` and `docs/design-standards.md`, and ask for the
   three weakest points. A reviewer that has read your conversation shares
   your optimism. Use the brief in the design-critique skill (it tells the
   reviewer that missing material listed in `BRAND.md` is not a finding).
   Fix what it finds that holds up; don't argue it away.
   <!-- Source: impeccable reference/critique.md (isolated reviewer) and hallmark references/gates.md § 6 (fresh-context finish review). -->

## Explaining changes to the owner

- As `AGENTS.md` section 1 says: their language, plain words, one sentence
  per change, framed as what it means for their visitors. Never say "AI
  slop", "tokens" or "pattern".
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
[banned-patterns.json](banned-patterns.json). The full review rubric (12
criteria with tests) is `docs/design-standards.md`.
