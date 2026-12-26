# Working on this website

This is Alson Lam's portfolio, live at https://alsonlhy.github.io/personal-website/. It shows who Alson is, what they can do, what they have done and where they studied. Visitors are mostly recruiters, so a quick skim should be enough.

`README.md` lists the files and how to run the site. This file holds the rules to follow when changing it.

## How it works

- Plain HTML, CSS and JavaScript. No framework, build step or package manager. Keep it that way.
- GitHub Pages publishes `main`, so **anything pushed to `main` goes live** within a minute or so. Push there only when Alson asks for it.
- Fonts, icons and images are stored in the repo. Don't add outside scripts, fonts, icon services or trackers. The contact form (Web3Forms) is the only outside request.
- The repo is public, and so is everything in it, including this file and old commits. Never commit private details, passwords or secret keys. The Web3Forms `access_key` in `index.html` is meant to be public.

## Content rules

- **Projects are links, never demos.** The main page shows each project as a card with a picture, a short description, its tools and links. Don't embed or run a project on the page.
- Section order: intro, skills, experience and education, projects, leadership, certificates, contact.
- Club Manager belongs under Leadership, not Experience, on both the main page and the CV.
- Don't invent or inflate anything: no made-up numbers, skills, dates or results. Ask Alson if a fact is missing.
- Use British English, first person and short, plain sentences.
- When a role, date or figure changes, check that the main page and the CV still agree.

## Design rules

- Keep the calm, soft green look: cream and sage backgrounds, white rounded cards, Poppins, and plenty of space. Avoid loud colours, oversized type and heavy effects.
- Take colours from the variables in `:root` in `styles.css`. Don't add one-off colours. `cv/cv.html` has its own copy of a few of them, so update it too if they change.
- Reuse the existing pieces (`.card`, `.timeline`, `.tags`, `.btn`) before creating new ones.
- Show Alson a few options before changing the overall look.
- Save new photos as `.webp` at a sensible size, and set `width`, `height` and `alt`.
- Keep the site accessible: visible keyboard focus, labelled form fields, readable contrast, and support for `prefers-reduced-motion`.

## CV

The source is the Google Doc "Alson Lam – Resume (Website)". To update the CV:

1. Edit that Google Doc. Never edit the separate master resume for this, and never publish the master.
2. Export it as a PDF and replace `cv/Alson_Lam_CV.pdf`. Keep it to one page.
3. Make the same change in `cv/cv.html`, so that the page and the PDF say the same thing.

If the master and the Website version differ, the Website version is right for this site. Don't copy details across from the master without asking.

## Before pushing

Run the site locally (see `README.md`) and check:

- The layout at phone, tablet and desktop widths (about 320, 390, 768 and 1440 px), with no sideways scrolling.
- The phone menu opens, closes and jumps to the right section.
- New or changed links open the right page. External links use `target="_blank" rel="noopener"`.
- The contact form shows an error for missing fields, and says "sent" only after Web3Forms confirms it.
- "View CV", "Download PDF" and "Back to site" work.
- There are no errors in the browser console.

After pushing, open the live site and confirm that the change is there.

## Git

- Run `git pull` before starting and push when finished, because Alson works on several devices.
- Commit with Alson's own Git name and email (`git config user.name` and `git config user.email`). Don't add co-authors, tool credits or session links to commits or pull requests, and don't name tools in branch names.
- Write short commit messages that say what changed.
- Don't rewrite history or force-push unless Alson asks.
- `.claude/` and `CLAUDE.local.md` stay on each device and are ignored. This file is shared through Git.
