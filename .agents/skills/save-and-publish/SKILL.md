---
name: save-and-publish
description: Everything git and GitHub for owners who have never used them, in plain words: one-time GitHub setup, then preview locally, owner confirms, save to main, live on the website; sync, safe undo, template updates. Use at the start of every session (sync check), whenever the owner wants to publish, save, undo or go back to an earlier version, mentions GitHub, git, commits, branches, pull requests or "it's not online", and before ending a session with unpublished changes.
---

# Save and publish (git and GitHub without the jargon)

The owner should never have to learn git. **You** do all the git work, quietly
and safely. They only see three ideas: **preview**, **publish**, **undo**.
Talk to them in their language, with no technical terms unless they ask.

## The mental model to give the owner

Explain it once, at setup or when they first ask, in their language and your
own words, something like:

> Your website lives in three places:
>
> 1. **On this computer:** your working copy. We make changes here and look
>    at them in the preview, like a draft.
> 2. **On GitHub:** a safe online copy with the full history of every saved
>    version. Think of it as a backup with "track changes".
> 3. **On Netlify:** the live website your customers see.
>
> When you say "publish", I save the changes as a new version on GitHub, and
> Netlify automatically puts that version online within a minute or two. Every
> version is kept, so we can always go back.

Translations to use, never the other way round:

| Git term             | Say instead                                       |
| -------------------- | ------------------------------------------------- |
| repository / repo    | "your website's project on GitHub"                |
| commit               | "a saved version"                                 |
| push                 | "publish" or "send to GitHub"                     |
| pull / fetch         | "get the latest version"                          |
| main branch          | "the published version"                           |
| merge conflict       | "two changes to the same spot; I'll combine them" |
| revert               | "undo that change"                                |
| pull request, branch | don't mention them (not used in this workflow)    |
| CI / checks          | "the automatic quality check"                     |

## The publishing loop (every change, every time)

**No branches and no pull requests.** Everything goes straight to `main`, but
**only after the owner has looked at the change in the local preview and said
yes.** Netlify deploys `main` automatically.

1. **Sync first** (see "Stay in sync"): get the latest version before
   editing.
2. **Make the change.**
3. **Run the checks** (`npm run verify`, or at least `npm run check`,
   `npm run build` and `npm run check:slop` for text-only edits). Fix anything that fails. Never show
   the owner something broken.
4. **Show it in the preview.** Start `npm run dev`. Tell them exactly where
   to look ("Open the Prices page and scroll to the packages"). If you can,
   send a screenshot as well. For anything they want different, remind them
   of the **Pick** button at the bottom of the preview (brand-onboarding,
   "Show and iterate").
5. **Ask for a clear yes**, for example: "Does this look right? If yes, I'll
   publish it." Wait for an explicit confirmation like "yes", "publish",
   "looks good, go". Silence, a question, or "nice" with more wishes is
   **not** a yes. Make the changes they ask for and show them again.
6. **Publish**:
   ```bash
   git add -A
   git commit -m "Update prices for 2027 packages"
   git pull --rebase origin main
   git push origin main
   ```
   Write commit messages in plain language that describe what changed for
   the visitor, in the owner's language if they might ever read them ("Add
   summer opening hours", "New photos of the team"). One saved version per
   confirmed change.
7. **Confirm it's live.** Netlify needs 1 to 3 minutes. Then open the live
   address and check the change is there. Tell the owner: "It's live: <link>".
   If the deploy failed, the old version stays online. Read the deploy log
   (deploy-netlify skill), fix the cause, and publish again. Tell the owner
   plainly: "The update didn't go through yet; I'm fixing it. Your site is
   still showing the previous version."

Group small edits. If the owner asks for five text tweaks, do them all,
preview once, and publish once.

**Never publish without the owner's yes**, not even "small fixes", unless
they explicitly said earlier in this conversation that you may publish a
specific kind of change on your own (for example "fix typos and publish
without asking"). That permission covers only what they named.

## Stay in sync (start of every session, and before publishing)

You're responsible for keeping this computer and GitHub identical. Changes
can also arrive from elsewhere: another computer, another agent session, or
someone editing on github.com.

At the start of every session, before any edit (if `git remote -v` shows
no `origin`, the site is not on GitHub yet: skip to "One-time setup"):

```bash
git status --short
git fetch origin
git status -sb
```

- **Clean and up to date:** carry on silently.
- **GitHub is ahead** (`behind N`): `git pull --rebase origin main`, then
  `npm install` if `package-lock.json` changed. Mention it in one line if it
  matters ("I got the latest version first; someone changed the opening hours
  on GitHub").
- **Unpublished local changes** (from an earlier session): tell the owner
  what they are in plain words, and ask whether to publish them (show the
  preview), keep working on them, or throw them away. Never silently discard
  work. Before throwing anything away, `git stash` it so it can be recovered.
- **Both changed** (diverged): `git pull --rebase origin main`. If the same
  lines changed (conflict), resolve it yourself by keeping both intentions
  where possible, run the checks, and show the owner the result before
  publishing. Only ask them if the two changes truly contradict each other
  ("GitHub says closing time 18:00, your draft says 17:00. Which is right?").

Before ending a session with unpublished changes, remind the owner in one
sentence: "These changes are not online yet. Shall I publish them?"

## Undo and going back

Every published version is kept. Undo never deletes history.

- **Undo the last change:** `git revert --no-edit HEAD`, run checks,
  preview, and publish after the owner's yes. Explain: "I've undone the price
  change. The old prices are back."
- **Go back to how it looked on a certain day:** find the version with
  `git log --since/--until --oneline`, show the owner what that version
  looked like (check it out in a temporary folder with `git worktree add`
  and preview it), then revert the commits after it and publish after a
  yes.
- **Emergency (live site broken right now):** Netlify can instantly switch
  back to a previous deploy (Deploys → pick the last good one → "Publish
  deploy"). Do this first if you have access or guide the owner, then fix
  `main` with a revert so the next publish doesn't bring the problem back.
- **Draft changes not published yet:** `git restore .` (after `git stash`
  for safety) discards them.

**Never** use `git push --force`, `git reset --hard` on published versions,
rewrite history, delete the GitHub project, or change GitHub settings without
the owner's explicit request. These can lose work for good.

## One-time setup (with the owner)

Do this once, in their language, step by step. Each step says why.

1. **GitHub account** (free): "GitHub keeps a safe copy and the history of
   your website." Guide them to github.com/signup if they don't have one.
   Recommend turning on two-factor sign-in. You never handle their password.
2. **Sign this computer in:** run `gh auth login` (GitHub CLI; install it
   with the system's package manager if missing). Choose GitHub.com, HTTPS,
   and "Login with a web browser". The owner confirms the one-time code in the
   browser. Then `gh auth setup-git` so publishing works without passwords.
3. **Create their project on GitHub** (if this copy isn't connected yet; check
   with `git remote -v`):
   ```bash
   git init -b main   # only if this folder isn't a git project yet
   git add -A && git commit -m "First version of the website"
   gh repo create <business-name>-website --private --source . --push
   ```
   Private is the default, because nobody else needs to see the code. If they
   started from the template on GitHub with "Use this template", the project
   already exists; just `git clone` it and work there.
4. **Connect Netlify to GitHub** so every publish goes live automatically
   (deploy-netlify skill, Option A). After that, the owner never needs to open
   GitHub for normal work.
5. Tell them: "Setup done. From now on, just tell me what to change. I'll show
   you a preview, and when you say yes, it goes online."

When they do need GitHub (rare): inviting a second person, billing, or
looking at the history themselves. Then give exact click paths in their
language (for example "github.com → your project → Settings → Collaborators →
Add people").

## Template updates (optional, when the owner asks or every few months)

This website started from a template that keeps improving (skills, checks,
components). Bring improvements in without touching the owner's content:

```bash
git remote add template https://github.com/LukaHarambasic/website-starter-2027.git  # once
git fetch template
git diff HEAD template/main --stat -- .agents scripts tests eslint.config.js .stylelintrc.json knip.json playwright.config.ts lighthouserc.json netlify.toml
```

- Only take **tooling**: `.agents/skills`, `scripts/`, `tests/`, config files,
  and component fixes after reviewing them. **Never** take `BRAND.md`,
  `src/config/site.ts`, `src/config/theme.ts`, `src/config/pages.ts`, page
  files, images or legal pages: those are the owner's.
- Apply file by file with `git checkout template/main -- <path>`, run
  `npm run skills:sync`, `npm install`, `npm run verify`, fix anything that
  now fails, preview, explain the benefit in one sentence ("The template got
  a better check for readable text; your site passes it"), and publish after
  a yes.

Keep dependencies current the same way: every few months `npm outdated`,
update with `npm update` (minor versions) or deliberately for majors, run
`npm run verify`, preview, publish after a yes. ui-sdk is pinned (beta):
update it only deliberately, reading its changelog.

## Examples

**Owner:** "Can you change our phone number to 040 987 65 43?"
**You:** (sync, edit `site.ts`, checks, start preview) "Done. The new number
is now in the header, the footer, the contact page and the legal page. Have
a look at the contact page in the preview. Shall I publish it?"
**Owner:** "Yes."
**You:** (commit "Update phone number", push, wait, check live) "It's live:
https://brightfield-solar.de/contact/"

**Owner:** "Publish it, but also make the heading bigger."
**You:** That's not a clean yes yet. Make the change, show it again: "The
heading is bigger now, see the home page. Publish both changes?"

**Owner:** "The site looks wrong since yesterday!"
**You:** Check the live site and the last saved versions. "Yesterday's update
moved the prices table. I've put back the previous version on the live site
right away, and I'm fixing the table now. I'll show you the fix before
publishing."

**Owner:** "What's GitHub and why do I need it?"
**You:** "It's a safe online copy of your website with every version you've
ever published, like a backup with 'track changes'. Netlify takes the newest
version from there and puts it online. You don't need to open it; I handle
it."

**Owner:** "Someone told me to make a pull request."
**You:** "That's a way for teams to review changes. You don't need it. I show
you every change in the preview first, and only publish when you say yes."
