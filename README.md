# Your business website, built with an AI assistant

A starter kit for a small, fast, professional website (1 to 10 pages) that
you can build **without technical knowledge**: you talk to an AI coding
assistant (Claude Code, Codex, Cursor, Copilot, Gemini CLI or another
agent) about your business, and it builds the site
in your colors, your words and with your photos.

The demo inside is a made-up solar installer, "Brightfield Solar". Your
assistant replaces it with your business. A second demo, a German building
company called "Holtkamp Bau", lives on the
[`demo/construction`](https://github.com/LukaHarambasic/website-starter-2027/tree/demo/construction) branch: the same
template, set up for a different trade and language.

## What you get

- **Your brand:** colors, fonts and logo chosen with you; a logo designed
  for you if you don't have one.
- **Your words:** the assistant interviews you about your business and your
  story and writes the texts in your voice, in your language.
- **Fast:** pages load in under a second, even on phones.
- **Accessible:** readable for everyone, including people with low vision or
  who use a keyboard or screen reader; light and dark mode.
- **Easy to find:** set up for Google and for AI assistants like ChatGPT,
  with share images for social media.
- **Privacy-friendly:** no tracking, no cookie banner needed, fonts served
  from your own site, maps load only when a visitor asks.
- **Contact form** that emails you, without any server.
- **Legal pages** drafted for you (imprint and privacy policy, to be checked
  by a professional).
- **Free hosting** on Netlify with your own web address.

## How to start

1. **Make your own copy.** On GitHub, click **"Use this template" → "Create a
   new repository"** (this makes an independent copy, not a fork). No GitHub
   account? Click **"Code" → "Download ZIP"** and unzip it.
2. **Install two things** (one time):
   - [Node.js](https://nodejs.org) (the "LTS" version)
   - an AI coding assistant: [Claude Code](https://claude.com/claude-code),
     [Codex](https://openai.com/codex) or any agent that reads `AGENTS.md`
3. **Open the folder in your assistant** and write, in your own language:

   > Let's build my website.

The assistant will ask you about your business, your customers, your story,
how the site should sound and look, and for your photos. It handles
everything technical. Answer roughly; it will suggest wording and you
correct it.

**Tip:** have these ready: your logo (if you have one), 5 to 10 photos of
your team, your place and your work (phone photos are perfect), your
opening hours and contact details, and a few customer reviews.

## When you're happy

Ask your assistant: **"Put my website online."** It guides you through a free
GitHub account (a safe online copy of your site) and a free Netlify account
(the hosting), connects your web address, and turns on email notifications
for the contact form.

After that, changes work like this: you ask for a change, look at it in the
preview, say "publish", and it's online a minute later. To change something
specific, click **Pick** at the bottom of the preview, click the thing you
mean, and paste what it copied into the chat with what should change. That
tells your assistant exactly where it is, which a screenshot can't. Every version is
kept, so you can always say "undo that" or "go back to last week's version".
You won't need to open GitHub for everyday changes.

---

## For developers

Astro 7, fully static, no client framework. Plain CSS with design tokens
(no Tailwind), ui-sdk web components for interactive parts (lazy-loaded),
Phosphor icons inlined at build time, fonts self-hosted via Astro's font API
from Fontsource, OG images and favicons generated at build time with Satori
and resvg, Netlify Forms, CSP with hashes.

Agent instructions live in one file, [AGENTS.md](AGENTS.md), for every agent
([CLAUDE.md](CLAUDE.md) and [GEMINI.md](GEMINI.md) only import it), the brand memory in [BRAND.md](BRAND.md), and
the skills in [.agents/skills](.agents/skills) (mirrored to `.claude/skills`
by `npm run skills:sync`). The design rubric both demos are reviewed against
is [docs/design-standards.md](docs/design-standards.md). Ideas adopted from
impeccable, taste-skill and hallmark (with credits) are listed in
[docs/inspiration-report.md](docs/inspiration-report.md).

**Two demos.** `main` holds Brightfield Solar (English). The
`demo/construction` branch holds Holtkamp Bau (German, `/leistungen/`,
Impressum, Datenschutz). It differs from `main` in content: config,
pages, sections, `BRAND.md`, images, fonts and legal texts. Each site,
demos included, has its own sections in `src/components/sections` (the
demo's are marked `@demo-section` and get replaced for a new business).
Shared code (the blocks in `src/components/ui`, layout, scripts, tests,
skills) is changed on `main` and merged into the branch:

```bash
git worktree add ../website-demo-construction demo/construction
cd ../website-demo-construction && git merge main && npm install && npm run verify
```

The `construction-demo` entry in `.claude/launch.json` previews that
worktree on port 4402.

| Command                | Purpose                                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `npm run setup`        | Install dependencies and the test browser                                                                                 |
| `npm run dev`          | Dev server at http://localhost:4321                                                                                       |
| `npm run check`        | Skills sync, page registry, contrast, types, ESLint, Stylelint, Prettier, Knip                                            |
| `npm run build`        | Static build into `dist/`                                                                                                 |
| `npm run verify`       | Everything: checks, build, built-HTML checks, html-validate, Playwright + axe (light/dark, desktop/mobile), Lighthouse CI |
| `npm run check:launch` | Pre-launch checklist                                                                                                      |

**Quality gates:** TypeScript strict, ESLint (typescript-eslint strict, Astro,
jsx-a11y), Stylelint (no raw colors, tokens only), Prettier, Knip, WCAG AA
contrast for every token pair in both themes, html-validate, link checker,
per-page JS (10 KB) and CSS (25 KB) budgets, axe on every page, Lighthouse
≥95 performance and 100 accessibility / best practices / SEO.

**Browser support:** full design in Chrome/Edge 100+, Firefox 100+, Safari
15+ (about 97% of users worldwide); older browsers get the readable,
single-column layout. CSS is compiled with Lightning CSS against the
`browserslist` in `package.json`; container queries are a progressive
enhancement.
