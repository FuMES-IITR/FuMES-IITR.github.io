# FuMES landing page — content & layout map

Orientation document. Describes what is currently on the FuMES landing page: the
layout it sits in, and every word of copy, transcribed verbatim. One page only —
no other pages exist yet.

---

## 1. Layout at a glance

The page is a single screen-width column made of four stacked bands. There is no
centred container; content runs to the edges with generous side margins.

```
┌─────────────────────────────────────────────────────────┐
│  HERO — dark navy                                       │
│                        nav (right-aligned) ───────────► │
│   Big two-line title                        [ logo ]    │
│   short deck paragraph                                  │
├───────────────────────────────┬─────────────────────────┤
│  ESSAY — cream                │  WHAT'S ON — sand        │
│                               │                         │
│   drop-cap essay,             │   three dated items,     │
│   three paragraphs,           │   newest first,          │
│   two buttons                 │   separated by rules     │
│                               │                         │
├───────────────────────────────┴─────────────────────────┤
│  FOOTER — dark navy      left tag ......... right motto │
└─────────────────────────────────────────────────────────┘
```

The middle band is a two-column split, roughly **62% essay / 38% sidebar**,
divided by a thin vertical rule. On narrow screens the two columns stack,
essay first, sidebar below.

**Tone of the design:** warm editorial print. Cream and sand paper, deep navy
ink, a burnt-orange accent. Serif display type, a paper-grain texture over
everything, hairline rules rather than boxes. It reads like a printed
broadsheet or a journal cover, not a product landing page.

---

## 2. Band-by-band content

### Band 1 — Hero (dark navy, full width)

**Navigation** (top right, three small uppercase links):

- Reading
- Sessions
- Join Us  *(set apart in an outlined pill, the accent colour)*

**Headline** — very large serif, deliberately broken across two lines:

> Foundational Models for
> Engineering and Science

**Deck** — one paragraph under the headline:

> Papers are the input, not the output. A paper a week — the mathematics by
> hand, then the thing the paper only described. Five tracks, twenty entries,
> one evening.

**Logo** — the FuMES mark, sitting to the right of the headline.

---

### Band 2, left — The essay (cream)

Three paragraphs, opening with a large decorative drop-cap **F**. This is the
main body of the page — the argument for what the group is.

**Paragraph 1 — what we are:**

> FuMES is a student-run group at IIT Roorkee building foundation models for
> engineering and science. We are a build group. We train, fine-tune and
> evaluate models; papers are the input, not the output. We work where the data
> is physical — proteins, weather, materials, mechanics, chemistry, power
> systems.

**Paragraph 2 — why it's possible (the longest, and the argumentative core):**

> The premise is that this is buildable by people in this room. That is not
> encouragement; it is an observation about how the last five years went.
> AlphaFold came from a team focused on a 50-year problem in structural
> biology. GraphCast produces a ten-day global forecast on a single machine in
> under a minute. TabPFN came out of a university machine learning lab in
> Freiburg, trained on synthetic data with no frontier compute. The methods are
> published. The weights are downloadable tonight. What remains is the decision
> to try.

**Paragraph 3 — who runs it** (set in a lighter grey, visually quieter):

> Undergraduates, first through third year, run it, break it, and fix it.
> Faculty advise. It survives only if each year teaches the year below, and
> that is the whole succession plan.

**Two calls to action**, side by side at the bottom:

- **Read the list** — filled navy pill button (the primary action)
- **Apply to join** — plain underlined text link (the secondary action)

---

### Band 3, right — "What's on" (sand sidebar)

A small uppercase heading, **What's on**, then three dated items stacked newest
first and separated by hairline rules. Each item is: a date + category line, a
serif title, and a one-sentence description.

**Item 1** *(the only one in accent colour — this is the highlighted, upcoming one)*

- **16 Aug · next session**
- Linear algebra, week 1 — vectors, bases, change of basis
- Bring a laptop. We work through Track 01's first set by hand before touching code.

**Item 2**

- **12 Aug · reading**
- Reading list is live
- Twenty entries across five tracks, seeded and ready.

**Item 3**

- **2 Aug · notice**
- Orientation — recording and slides posted
- AlphaFold, GraphCast and TabPFN, and the case for building rather than reading.

---

### Band 4 — Footer (dark navy, full width)

Two items on one line, pushed to opposite edges:

- Left: **FuMES — VSC @ IITR** *(small uppercase)*
- Right: *Papers are the input, not the output* *(serif italic — the tagline)*

---

## 3. Page metadata

- **Browser title:** FuMES — Foundation Models for Engineering & Science
- **Meta description:** FuMES — Foundation Models for Engineering & Science. A research reading-and-replication group at IIT Roorkee.

---

## 4. Recurring phrases and motifs

These repeat across the page and act as the group's refrain:

- **"Papers are the input, not the output"** — appears twice (hero deck and
  footer tagline), and is echoed a third time in the essay's first paragraph.
  This is the closest thing to a slogan.
- **"Five tracks, twenty entries"** — the reading list's shape, mentioned in the
  hero and again in the sidebar.
- **AlphaFold / GraphCast / TabPFN** — the three worked examples, named in the
  essay and again in the orientation notice.
- **Build, not read** — the central positioning, stated in several forms.
- **Track 01**, **§5.6** — implies a numbered track-and-section scheme that
  exists somewhere but is not shown on this page.

---

## 5. Notes for whoever curates this copy

Things that are unresolved or inconsistent in the current text — worth deciding
on before or during a rewrite.

1. **"Foundational" vs "Foundation".** The headline says *Foundational Models
   for Engineering and Science*; the browser title, meta description and the
   essay all say *Foundation Models*. The acronym FuMES fits either. Pick one.

2. **The meta description contradicts the page.** It calls FuMES *"a research
   reading-and-replication group"*, while the essay states plainly *"We are a
   build group... papers are the input, not the output."* The description is
   describing an older positioning.

3. **The three nav links have nowhere to go.** *Reading*, *Sessions* and *Join
   Us* point to sections that do not exist on this page and to pages that do not
   exist on the site. The same is true of both buttons — *Read the list* and
   *Apply to join*. Everything the page promises is currently unwritten.

4. **The sidebar dates are stale.** They read 2, 12 and 16 August. "16 Aug ·
   next session" is only correct for a short window and will silently go wrong.

5. **Two sources of truth for the sidebar.** The three "What's on" items also
   exist as separate notice files, with slightly *different* wording — the file
   versions are longer and carry links the page version drops:

   - *Reading list is live* — file adds: "see /reading. Start with whatever your
     track marks `START HERE`."
   - *Orientation* — file adds: "If you missed it: the deck covered... Ask in the
     group for the link."
   - *Next session* — file adds a cross-reference to "§5.6".

   The page currently shows the shorter wording. If the copy is rewritten, both
   versions need updating, or the duplication needs resolving.

6. **Unexplained references.** *"VSC @ IITR"* in the footer is never expanded.
   *"§5.6"* and *"Track 01"* assume a numbering scheme the reader has not seen.

7. **The essay carries all the weight.** It is the only real prose on the site.
   Everything else is a label, a date, or a link. Any expansion of the site's
   content will most likely mean pulling material *out* of this essay into
   pages of its own.
