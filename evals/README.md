# Evals for the agent setup

The checks in `npm run verify` test the site. These evals test the
instructions: do `AGENTS.md` and the skills make a fresh coding agent do the
right thing? They run Claude Code in headless mode (`claude -p`, signed in)
in a throwaway copy of this project, so they cost API credits. They are for
the template's maintainers, never part of `verify` or the Netlify build.

| Command                               | What it measures                                                                                                                                                                      | Cost              |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `npm run eval:triggers`               | 18 owner-style requests (`triggers.json`): does the agent load the right skill, and no-ai-slop for visual and copy work?                                                              | About $6, minutes |
| `npm run eval:build -- bakery-de`     | A whole site from a finished owner brief (`scenarios/`), graded by the project's checks plus signals the checks don't cover: demo sections left, generic section names, BRAND.md gaps | About $10–30, 1 h |
| `node scripts/eval-skills.ts grade …` | Re-grades a finished build copy                                                                                                                                                       | Free              |

Results and transcripts go to `evals/results/` (git-ignored). A build
prints the path of its copy: run `npm run dev` there and look at the site,
because a site can pass every check and still look generated.

**When to run:** after changing `AGENTS.md` or a skill, run the triggers and
compare the score with the last run. After a bigger change to the design or
copy skills, run one build scenario.

**Writing cases:** a trigger case is a sentence an owner would type, with
every skill that is a right answer in `expect`. Give the facts the request
needs: an agent that asks for a missing price instead of inventing one is
right, and the case would measure the wrong thing. A scenario is a complete
brief (all onboarding answers), so the agent never needs to ask.

## Results so far

| Date       | Run                                                           | Result                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-19 | triggers, before the fixes                                    | 12/18 routed; no-ai-slop loaded in 0 of 8 visual/copy cases                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 2026-12-19 | triggers, after "load the skill before your first edit"       | 18/18 routed (case 11 after adding the prices it needs); no-ai-slop in 7 of 8                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 2026-12-19 | build bakery-de and physio-en (instructions before the fixes) | Both pass check, build, check:dist, check:slop and check:html; all demo sections replaced by content-named ones; own fonts; 0 slop warnings. check:launch open only for demo items (demo notice, placeholder photos, TODOs for facts the brief lacked). Looking at them: specific copy, real structure, but both share a new skeleton (boxed fact card beside the hero, heading-left split in most sections, small h2 used as an eyebrow), now in design-sections as "the second rut". About $15 for both. |
