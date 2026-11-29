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
- **Spend boldness in one place** (Anthropic frontend-design skill): the one
  bold thing recorded in `BRAND.md` (a color band, a photo treatment, a
  recurring detail), used consistently and once per page at most.
  Everything else stays calm and precise.
- **Authentic, not salesy.** Overselling is slop too. The rule is
  `AGENTS.md` section 0; the design-pages skill applies it to copy.
- **Make it unique** with the owner's story, real facts, photos, voice and
  local detail: [make-it-unique.md](make-it-unique.md).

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
- **Tracked ALL-CAPS eyebrow above every heading**, all-caps headings.
  Sentence case (typesetting skill); add a small label only where it adds
  information.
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
- **Accent sprinkled everywhere.** Color roles: design-theme skill.

### Layout and components

- **Centered hero, everything stacked, generic sans.** Use the `Hero`
  section: clear h1 saying what and where, one primary action, a real photo.
- **Pill badge above the h1** ("New", "Trusted by 500+", sparkles). Put
  proof next to the button as specific facts (the Hero `proof` list).
- **Three identical cards, each with an icon tile on top**, by default.
  Vary by content: photos of the real service, a price per item, a short
  list, or two items told properly instead of three thin ones.
- **Colored left or top border on cards or stats.** Plain cards; structure
  from spacing and headings. (A neutral rule beside a long quote is fine.)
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
- **Breadcrumbs, pop-ups, chat bubbles, carousels for key content.** Out by
  the standard patterns in the design-components skill. Keep content on the
  page.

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

## Final review: the slop score

Run this before you show the owner anything. Each "yes" is one point.
**Target: 0.** Fix every point, then check again.

1. Run `npm run build && npm run check:slop` (it reads
   `banned-patterns.json`). Every "error" is fixed. Every "warning" is fixed,
   or, if the word is literally true for this business (a locksmith
   "unlocks" doors), added to `slop-allow.json` with the reason.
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
