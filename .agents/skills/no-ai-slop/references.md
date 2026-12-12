# References for the no-ai-slop and design skills

Researched on 2026-11-29. Dates are publication dates as shown by the
source. Community lists and agency blogs are opinion, not studies; they are
included because they show what designers currently read as "AI-made".

## Primary analyses of the AI look

- **Scoring Show HN submissions for AI design patterns**. Adrian Krebs,
  2026-04-20. https://adriankrebs.ch/blog/design-slop/
  Headless-browser DOM/CSS checks of about 1,400 to 1,590 Show HN landing
  pages. Named tells: Inter everywhere, Space Grotesk / Instrument Serif /
  Geist combos, serif-italic accent word, "VibeCode purple", permanent dark
  mode with gray text, gradients everywhere, colored glows, centered hero,
  badge above the h1, colored top/left card borders, identical icon cards,
  "1, 2, 3" steps, stat banners, emoji nav icons, all-caps labels,
  unmodified shadcn/ui, glassmorphism. 22% of sites showed 4+ tells.
  Caveats from the author: 5 to 10% false positives, patterns are not proof
  of AI, "before AI, all websites looked like Bootstrap".
- **Coverage of Krebs' study**. Gigazine, 2026-04-23.
  https://www.gigazine.net/gsc_news/en/20260423-design-slop
- **20 Signs a Design Is AI Slop**. Jonah West (jonahwest.ai), Instagram
  reel, 2026 (screenshot shared by the template owner 2026-12-12). Arrows on
  every button, little dots between words, overused eyebrows, cream
  backgrounds, one italic word in the headline, sparkle icons, everything in
  a card, the word "quiet", numbered sections, pulsing green dots, blurry
  glows behind the hero, Instrument Serif, colored left borders, three icon
  cards in a row, pills above the headline, the word "real", made-up stats,
  two-word sentences, sections fading in on scroll, dithering. "None of
  these are bad alone, the pile-up screams AI." The template owner made all
  twenty forbidden; see the table at the top of SKILL.md.
- **Improving frontend design through Skills**. Anthropic (Prithvi
  Rajasekaran, Justin Wei, Alexander Bricken), 2025-11-12.
  https://claude.com/blog/improving-frontend-design-through-skills
  Coins "distributional convergence": Inter, purple gradients on white,
  minimal motion. Notes models fall back to Space Grotesk when told to avoid
  Inter.
- **frontend-design skill**. Anthropic, anthropics/skills repository
  (current version read 2026-11-29).
  https://github.com/anthropics/skills/tree/main/skills/frontend-design
  Avoid: cream (#F4F1EA) plus terracotta, near-black plus acid green or
  vermilion, the "SaaS-card kit" (one radius, one gray shadow, gradient
  washes), big-number hero with stats, single accented headline word,
  tracked all-caps eyebrows, "A · B · C" meta strings, "(01 / 02 / 03)" for
  non-sequences, fade-and-slide-up on every section, hover transitions on
  every card, "→" appended to links. "Spend your boldness in one place."
- **Impeccable**. Paul Bakaus, GitHub pbakaus/impeccable (v2.x, 2026).
  https://github.com/pbakaus/impeccable and https://impeccable.style
  Anti-pattern library with "do this instead" guidance and a deterministic
  detector (`npx impeccable detect`). Tells: Inter for everything,
  purple-to-blue gradients, cyan on dark, cards in cards, gray text on color,
  icon tile above every heading, every button primary, bounce easing,
  modals by default.
- **Impeccable, re-read 2026-11-30** (commit `e133001`, Apache-2.0).
  Adopted: color strategy before colors, "the rut" and the spent warm look
  (cream, serif italic, terracotta), "Evidence on hand" with stated
  absences, the isolated fresh reviewer, hard offset shadows and SVG grain
  as tells, four more reflex fonts. Full analysis:
  `docs/inspiration-report.md`.
- **taste-skill (tasteskill 2.5)**. Leonxlnx, GitHub Leonxlnx/taste-skill
  (commit `952435f`, MIT, read 2026-11-30).
  https://github.com/Leonxlnx/taste-skill
  Second-generation copy tells (virtue words, invented specifics, origin
  template, process talk, contrast-frame substitutes), the over-correction
  table, per-page device budgets, twelve copy registers with a trade table,
  copy moves for heroes and About pages, an owner's photo shot list.
- **Hallmark**. nutlope, GitHub nutlope/hallmark (v2.0.0, commit
  `04977e1`, MIT, read 2026-11-30). https://github.com/nutlope/hallmark
  Page anatomy by visitor job (book, visit, buy, hire, join), "the stock
  close", themes described as materials, the mirror test, imagery rules
  (deletion test, a photo never stands in for a customer), numbered gates
  for a lint (`100vw`, the named look, the echo).
- **Spot the Slop: A UI Designer's Guide to Fixing AI Defaults**. Kosta
  Canatselis, 2026-07-23.
  https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c
  Typography with no opinion, decorative color, generic headlines, uniform
  everything, missing states, identical motion. Test: "Would I notice if it
  disappeared?"
- **AI Slop Fonts and Gradients: The Tells That Give Away AI Design** and
  **AI Slop Web Design: Complete Guide** (2026). 925Studios (design agency,
  marketing content).
  https://www.925studios.co/blog/ai-slop-design-tells
  https://www.925studios.co/blog/ai-slop-web-design-guide
  Tailwind indigo-500 as the default button color, "Build faster. Ship
  smarter." headlines, stock diverse teams, floating 3D blobs. Warns that
  overcorrecting with parallax and custom cursors is noise.
- **Interrogating Design Homogenization in Web Vibe Coding**. Donghoon
  Shin, Alice Gao, Rock Yuren Pang, Jaewook Lee, Katharina Reinecke, Emily
  Tseng. arXiv:2603.13036, 2026-03-13. https://arxiv.org/abs/2603.13036
  Conceptual paper: frictionless generation pipes model biases straight into
  finished sites; recommends deliberate friction (our token plan and review).
- **Everything looks the same. Now what?** Creative Bloq, 2026.
  https://www.creativebloq.com/ai/everything-looks-the-same-now-what

## Community catalogs (used for the machine rules)

- **Anti AI slop ban list**. Laith0003, ux-skill wiki (2026).
  https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list
- **AI Slop Pattern Catalog**. pixelslop npm package v0.3.8 (2026).
  https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md
  26 visual heuristics with thresholds (one-sided accent border at 3px+,
  `background-clip: text`, `backdrop-filter`, cubic-bezier overshoot >= 1.3,
  uniform hover zoom) plus source greps (generic CTA labels repeated, stock
  alt text). States that dark mode, generic fonts and centered layouts can
  be legitimate on their own.

## Writing tells

- **Wikipedia: Signs of AI writing**. Wikipedia editors (living page, read
  2026-11-29). https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing
  Vocabulary (delve, tapestry, testament, pivotal, vibrant, showcase,
  foster, leverage), "serves as / stands as" instead of "is", negative
  parallelisms, rule of three, inflated significance, vague attributions,
  em dash overuse (now marked as a mostly historical sign).
- **Which Signs of AI Writing Disengage People Most?** PRSA, 2026-04.
  https://www.prsa.org/article/which-signs-of-ai-writing-disengage-people-most-APRIL26
  and **AI writing tics engagement study**, Search Engine Land, 2026.
  https://searchengineland.com/ai-writing-tics-engagement-study-470051
  Most tells did not measurably hurt engagement; "not only... but also" did.
- **Wondering If AI Wrote That Document? These Are the Surprising New
  Clues**. Chris Morris, Inc. (Graphite study), 2026.
  https://www.inc.com/chris-morris/wondering-if-ai-wrote-that-document-these-are-the-surprising-new-clues/91413963
  Latest Claude and ChatGPT models use far fewer em dashes; new tells vary
  by model family.

## Quality guidance that shapes the "allowed" side

- **Web Interface Guidelines**. Vercel (living document, 2026).
  https://vercel.com/design/guidelines and
  https://github.com/vercel-labs/web-interface-guidelines
  Curly quotes, the ellipsis character, tabular numbers for comparisons,
  non-breaking spaces in units, locale formatting, animate only transform
  and opacity, never `transition: all`, honor reduced motion.
- **Top 10 things AI gets wrong in web development**. Philip Walton,
  Chrome for Developers, 2026-11-11.
  https://developer.chrome.com/blog/top-10-things-ai-gets-wrong-in-web-dev
  Technical rather than visual: focus management, reduced motion, form
  validation, native dialogs and popovers, dark mode, layout shifts.
- **Modern Web Guidance 1.0**. Chrome for Developers, 2026-11-10.
  https://developer.chrome.com/blog/modern-web-guidance-v1 and
  https://developer.chrome.com/docs/modern-web-guidance

## Trust, photos and uniqueness

- **AI-Generated Images Can Perform as Well as Stock Photography**. Rachel
  Banawa, Nielsen Norman Group, 2026-08-21.
  https://www.nngroup.com/articles/ai-generated-images/
  77 participants, one fictional consulting site: AI hero images did not
  lower trust versus stock when undisclosed. Participants who suspected AI
  rated the site lower.
- **Photos Improve Website Usability and Credibility**. Jakob Nielsen,
  2023-11-22. https://jakobnielsenphd.substack.com/p/photography
  "When image veracity is paramount", only genuine photography works.
- **Consumer survey on images and trust on local business websites**.
  BrightLocal, 2014 (dated vendor survey).
  https://www.brightlocal.com/research/images-inspire-trust-local-business-website/
  Real owner photos were trusted more than generic images.
- **Website Credibility: A 39-Point Checklist**. CXL.
  https://cxl.com/blog/website-credibility/
  Concrete claims over superlatives, real people and premises, identifiable
  testimonials.

## EU AI Act labelling

- **Not Delayed, Not Deferred: EU AI Act Transparency Obligations Are Now in
  Force**. Goodwin, 2026-08.
  https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force
- **Operationalising the EU AI Act's transparency obligations**. Ropes &
  Gray, 2026-08.
  https://www.ropesgray.com/en/insights/viewpoints/102nfqm/you-talkin-to-me-operationalising-the-eu-ai-acts-transparency-obligations
- **Digital AI Omnibus delays key deadlines**. Cooley, 2026.
  https://cdp.cooley.com/digital-ai-omnibus-delays-key-deadlines-introduces-new-rules/
  Summary: deployers must disclose deepfakes (realistic AI image, audio or
  video resembling real persons, places or events) from 2 August 2026 under
  Article 50 (the deepfake duty is 50(4) in the original text; sources
  number it inconsistently). The Digital Omnibus (Regulation (EU) 2026/1744)
  only gave providers of systems already on the market until 2 December
  2026 for machine-readable marking. Not legal advice; the legal-documents
  skill owns legal wording.

## Sources for the design-theme, design-pages and typesetting skills

These skills link here instead of citing sources inline.

- **design-theme:** grounded in 2026 guidance from Anthropic's
  frontend-design skill, Chrome's Modern Web Guidance, Vercel's Web
  Interface Guidelines, Paul Bakaus' Impeccable and the 2026 "design slop"
  analyses (all listed above).
- **design-pages:** NN/g homepage and contact page guidelines, Evil
  Martians' landing page study, Web Anatomy's 2026 hero analysis, Vercel's
  writing guidelines (2026), Unbounce conversion benchmarks, Google's and
  Bing's 2026 guidance on AI search.
- **write-copy:** taste-skill's copy system (fact sheet, voice card,
  registers, moves, rival test), hallmark's "three tests a line", impeccable's
  clarify reference, plus the design-pages sources above (it took over that
  skill's copy section).
- **design-critique:** impeccable's critique, audit, polish, bolder,
  quieter, distill and clarify references, hallmark's fresh-context
  reviews and closing material ask, taste-skill's capped
  gate rounds; scored against `docs/design-standards.md`.
- **typesetting:** Chrome Modern Web Guidance (typography, text layout,
  2026), web.dev "Responsive typography" (2025), Vercel Web Interface
  Guidelines (2026), Bringhurst's "Elements of Typographic Style", WCAG 2.2
  (1.4.4, 1.4.8, 1.4.10, 1.4.12).

## Disagreements and how this skill resolves them

- **Bold layouts vs. conventional UX.** Anthropic's 2025 blog recommends
  "unexpected layouts", layered gradient backgrounds and staggered page-load
  reveals. The template owner requires standard, familiar patterns, and
  the newer frontend-design skill itself warns against fade-ups and gradient
  washes. We follow the owner: uniqueness from content and brand, never from
  layout or interaction.
- **Bricolage Grotesque.** 925Studios recommends it as an escape from Inter;
  it has since become a reflex pick itself, and the template owner banned it.
  Lesson: any "escape font" everyone recommends becomes the next default, so
  every font choice needs a reason tied to the business.
- **Are AI images harmful?** NN/g (2026) found no trust penalty for
  undisclosed AI images versus stock in one study. We still use real photos:
  stock and AI both fail the question "is this really them?", suspicion of
  AI lowered ratings in the same study, and realistic AI images now need a
  label in the EU.
- **Em dashes.** Wikipedia now marks them as a mostly historical sign and
  newer models use fewer (Inc./Graphite 2026). Kept as a warning, not an
  error: readers still associate them with AI, and periods read better on a
  small-business site. German spaced en dashes are correct typography and are
  not flagged.
- **Do tells matter at all?** Search Engine Land (2026) found most writing
  tells do not hurt engagement; Krebs and pixelslop stress that single
  patterns are not proof. That is why most machine rules are warnings and
  the review counts combinations. The aim is a site that looks decided and
  specific, not one that passes a detector.
- **Numbered steps and stat rows.** Krebs counts both as tells; Anthropic
  allows numbers for true sequences. This template keeps the Steps section
  for real processes and the Stats section for confirmed figures, without
  colored side borders.
- **impeccable, taste-skill and hallmark vs this template.** taste-skill
  requires hover lifts, image zoom and hero entrances; we keep state
  feedback only. hallmark and taste-skill deal themes at random and fill
  pages with stock photos; we derive variety from the owner's real business
  and use labelled placeholders. hallmark flags the standard header as
  "chrome by reflex" and fails every en dash; we keep the standard header
  (AGENTS.md rule 0) and correct German dashes. taste-skill pairs Fraunces
  with bakeries while impeccable lists it as a reflex font; we keep it as a
  warning that needs a reason in `BRAND.md`. Details:
  `docs/inspiration-report.md`.
- **Not found:** no Smashing Magazine or Developers Digest article on this
  topic turned up in the searches; they are not cited.
