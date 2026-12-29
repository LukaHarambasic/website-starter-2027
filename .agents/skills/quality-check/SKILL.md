---
name: quality-check
description: Runs and interprets the project's automated checks (types, lint, styles, contrast, page registry, built HTML, links, budgets, accessibility tests, Lighthouse) and fixes the causes without weakening any check. Use before telling the owner something is done, before deploying, and whenever a check, test or Netlify deploy fails.
---

# Quality check

Nothing is "done" until `npm run verify` passes. The owner never sees this
machinery; you tell them in one sentence ("Everything is checked: fast,
readable for everyone, and found by search engines").

## Commands, fastest first

| Command                  | Catches                                                                                                                                                                               | Typical fix                                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `npm run skills:check`   | `.claude/skills` differs from `.agents/skills`                                                                                                                                        | `npm run skills:sync` (edit skills only in `.agents/skills`)                                                   |
| `npm run check:pages`    | Page file not in `pages.ts` (or vice versa), >10 content pages, title/description length                                                                                              | Register or remove the page; rewrite the text                                                                  |
| `npm run check:contrast` | Text or control colors below WCAG AA in light or dark mode                                                                                                                            | Adjust the token in `theme.ts` (darker/lighter), never one component                                           |
| `npm run check:files`    | Invisible characters, and commands whose failure is hidden (`\|\| true`)                                                                                                              | Delete the character; let the command fail and fix the cause                                                   |
| `npm run check:secrets`  | Passwords, access keys and tokens in any file                                                                                                                                         | Remove it, and tell the owner to replace it with the provider: it counts as leaked once pushed                 |
| `npm run check:copies`   | The same code in two places                                                                                                                                                           | Move it into one shared component or helper                                                                    |
| `npm run typecheck`      | TypeScript and Astro errors, wrong icon names, wrong page paths                                                                                                                       | Fix the types; don't cast to `any`                                                                             |
| `npm run lint`           | ESLint (incl. accessibility rules, no inline styles, no import cycles, tests that check something), Stylelint (no raw colors, tokens only, prefix media queries), Prettier formatting | `npm run lint:fix`, then fix the rest by hand                                                                  |
| `npm run knip`           | Unused files, exports, dependencies                                                                                                                                                   | Delete what's unused                                                                                           |
| `npm run build`          | Build errors, missing images, bad imports                                                                                                                                             | Read the first error                                                                                           |
| `npm run check:dist`     | One h1, title, description, canonical, og:image, alt attributes, broken internal links, the same image twice on a page, third-party CDNs, JS (10 KB) and CSS (25 KB) budgets per page | Fix the page; lazy-load JS (`loadWhenNear`); a repeated image gets a different photo or a labelled placeholder |
| `npm run check:slop`     | Banned fonts, AI-typical CSS and markup, stock phrases and visible `TODO:` notes in the built pages (`no-ai-slop/banned-patterns.json`)                                               | Rewrite the copy or CSS (no-ai-slop skill); accept a literally true word in `slop-allow.json` with a reason    |
| `npm run check:html`     | Invalid HTML, accessibility markup errors                                                                                                                                             | Fix the markup in the component                                                                                |
| `npm run test:e2e`       | Axe accessibility scan of every page in light and dark mode on desktop and mobile, console/CSP errors, menu, FAQ, tabs, form validation                                               | Read the violation id and target; fix the component                                                            |
| `npm run lighthouse`     | Performance ≥95, accessibility/best practices/SEO = 100, LCP ≤2 s, CLS ≤0.02, TBT ≤100 ms                                                                                             | See below                                                                                                      |
| `npm run verify`         | All of the above                                                                                                                                                                      |                                                                                                                |
| `npm run check:launch`   | Placeholder data, demo content and images, open `TODO:` notes, legal pages not approved                                                                                               | Ask the owner for the missing facts                                                                            |

First run on a new machine: `npm run setup` (installs the test browser).

**While you work**, run the fast checks for what you changed (`npm run
check`, `npm run build`, `npm run check:slop`, `npm run check:dist`); run
`npm run verify` once at the end, since it takes minutes. If only
Lighthouse misses a timing budget by a hair, run `npm run lighthouse` once
more before changing code: a second miss is a real problem to fix.

## Fixing common failures

- **Contrast:** change the color token; re-run `check:contrast`; mention it
  to the owner if it changes a brand color visibly.
- **Axe `color-contrast` on a specific element:** the element sits on a
  background not covered by the token pairs; use a token pair that passes
  or add the pair to `scripts/check-contrast.ts`.
- **CLS (layout shift):** an element changes size after load: give images a
  ratio (`<Media ratio>`), server-render the initial state of ui-sdk
  components correctly (`hidden={x ? undefined : true}`), avoid inserting
  content above existing content.
- **LCP:** the hero image needs `priority` and a sensible `sizes`; keep it
  under ~200 KB; don't lazy-load it. A grid of photos right under a page's
  heading can miss the 2 s budget even with `priority` on the first one:
  put a short text or summary first, or fewer, smaller photos above the
  fold.
- **JS budget:** load ui-sdk modules with `loadWhenNear()`; never import
  heavy libraries site-wide.
- **CSP console errors in tests:** something inline or third-party was
  added. Move scripts into Astro `<script>` blocks (bundled and hashed), and
  only allow third-party frames via `security.csp.directives` together with
  a privacy policy update.
- **Netlify deploy fails:** the log shows which `ci:netlify` step failed; run
  it locally.

## Rules

- Never lower a threshold, disable a rule, add `eslint-disable`/
  `stylelint-disable`, skip a test, or delete a check to get green. If a rule
  is truly wrong for a case, explain why in a one-line comment next to a
  narrowly scoped exception and mention it in your summary.
- Fix root causes in shared components or tokens, not symptoms in pages.
- The tests in `tests/site.spec.ts` find components wherever they are used,
  so they survive new content. If you remove a component from every page,
  its test skips itself; that is expected. Updating a test that asserts
  replaced demo content is not weakening a check; deleting a test that
  fails on real content is.
- After fixing, re-run the failing command, then `npm run verify`.
