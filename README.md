# FuMES — fumes-iitr.github.io

The FuMES site. Astro, static, no framework.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

Note that `astro dev` daemonizes: the command returns immediately and the server
keeps running detached. Use `npx astro dev status`, `npx astro dev logs` and
`npx astro dev stop` to manage it.

## Notices are edited in one place, and it is not the page

**The files in `src/content/notices/` are the single source of truth for the
"What's on" block. The page renders them. Never edit notice copy inside a
component.**

This used to be untrue — the sidebar hard-coded the same three notices that
existed as files, and the two versions had already drifted apart in wording.
That is the failure this rule exists to prevent.

To add or change a notice, add or edit a file. Nothing else.

```
src/content/notices/2026-08-16-next-session.md
```

```markdown
---
date: 2026-08-16
label: Session
title: Linear algebra, week one
---

Vectors, bases, change of basis. Bring a laptop, though we do the first set by hand.
```

- **`date`** — sorts the list, newest first, and drives the label below. Name the
  file for the same date so the directory stays readable.
- **`label`** — the category shown after the date. `Session` is special: it
  renders as **next session** while the date is still in the future and plain
  **session** once it has passed, decided at build time. Any other label
  (`Reading`, `Notice`, …) is shown as written.
- **`title`** — one line, sentence case.
- **body** — one or two plain sentences. Keep it plain text; the block renders
  the body as-is, so markdown links and formatting will not render.

The upcoming notice is the only one that carries the accent colour, so the eye
lands on what is next rather than scanning three equal items. That is automatic
— it follows from the date.

Because the label is derived, a session does not go stale on its own. But the
site is statically built, so **the label only updates when the site is rebuilt.**
A page built in August and never redeployed will still say "next session" in
October.

## Content

`content-map.md` describes the landing page's layout and copy, and is meant to be
handed to whoever is writing for the site.
