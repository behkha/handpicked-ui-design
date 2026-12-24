# Typography

One sans, quiet weights, one very large thing. Tags S, C, O, D, B: see `SKILL.md`.

- [Voice](#voice)
- [Choosing a font](#choosing-a-font)
- [Scale](#scale)
- [Figures](#figures)
- [Headlines](#headlines)
- [Body, labels, facts](#body-labels-facts)
- [Copy](#copy)
- [Setting it in CSS](#setting-it-in-css)

## Voice

- **The sans is geometric or a neutral grotesque** (geometric 39 %, neo-grotesque 29 % of display type, both
  about 45 % of running text). Round, open, even. Not humanist, not quirky, not a default system look by
  accident.
- **One family on work screens** (C: desktop 77 %, phone 74 %). Levels come from size and grey.
- **A second voice belongs on landing pages and in shops** (62 % and 75 % have one) or to a style that brings
  one (editorial, technical), and it has one job:

| Second voice | Its one job | Seen |
|---|---|---|
| Serif, often italic | one phrase of the headline that carries the promise, or all headlines of a calm, human product | 20 references, 18 designers |
| Monospace | what a machine recorded: codes, IDs, times, amounts in a ledger | 12 references (W) |
| Condensed or wide display | the poster line or the giant figure of a sport or tech product | 17 references as display type |
| Script | the brand's own hand, once | 3 references (W) |

Two voices are the maximum. A serif for "warmth" on a dashboard is not a voice, it is a costume.

## Choosing a font

Use the project's font if it has one. Otherwise pick by character. Names marked * were stated or read in the
references; the rest are suggestions of the same character (D).

| Character | Candidates |
|---|---|
| Geometric, friendly, clear digits | Figtree*, Urbanist*, Sora*, Outfit, Plus Jakarta Sans |
| Neutral grotesque | Instrument Sans, Hanken Grotesk, Geist, Host Grotesk (its 1 has slab feet: not for large prices); Inter* only when neutrality is the point |
| Serif as a second voice | Instrument Serif, Newsreader, Source Serif |
| Monospace for facts | Geist Mono, JetBrains Mono, IBM Plex Mono |
| Persian and Arabic | Vazirmatn or another family drawn for the script, with a matching Latin |

The order in a row is not a ranking (D): test builds kept taking the first name. Set the product's own loud figure and
longest name in two candidates and keep the better one. Check three things before you commit: the digits (the loud
thing is usually a number), weights from 400 to 600 (450 needs a variable font: without one take 400 for the loud size; a serif used only for headlines
may have a single weight), and the languages of the product.

## Scale

| Role | Phone | Desktop work | Landing page | Shop | Weight |
|---|---|---|---|---|---|
| Loud figure or line | 45 (39–54) | 48–60 | 88–128 | 80–104 | 400–500 |
| Screen or section title | 24 | 24 | 44 | 32–48 | 500 |
| Block title | 17 | 15–17 | 20–24 | 20 | 500 |
| Body, rows, buttons | 16 | 15 | 17 | 16 | 400, buttons 500 |
| Label, secondary | 13 | 13 | 14 | 14 | 400–500 |
| Smallest | 12 | 12 | 12 | 12 | 500 |

- **The jump matters more than the sizes.** Loud to body: about 2.8 : 1 on phones, 3.3 : 1 on desktop, 5.9 : 1 on
  landing pages (medians). Leave the space between them empty: no 28, 32 and 36 on one work screen.
- **Four sizes plus the loud one** per screen at most: title, block title, body, label. 12 is for the rare case below
  them.
- A page title on a work screen is a name, not the loud thing. 24 is plenty.

## Figures

A large figure stands on about seven of ten work screens (desktop 68 %, phones 66 %). It is the loudest thing on fewer:
two of ten desktop and four of ten phone screens. Where a chart, a picture or the case leads, set the figure at title
size or a little above.

- Weight 400 to 500, tight, proportional digits (D). Finance keeps the quiet weight most strictly (78 %).
- Tabular digits (`.num`) are for columns, and for a loud figure only while it counts up (`.figure.counting`).
- **Cents and units are quieter:** half the size, or the same size in `--ink-3`. Pick one way per product. In an
  amount about to be paid or sent, keep the cents at full strength.
- The currency sign sits close, at the same size or smaller, never spaced off.
- One line of context at most, made of facts: "↑ 3.1 % · since Monday". The change is a small chip or plain
  text, not a second figure.
- Put the name of the figure above it in `--ink-2` at label size (`SKILL.md` says why a name is not a secondary label).
- A figure may stand on the ground without a card. Often it should.

## Headlines

- Sentence case or title case (capitals: last point here), one to three lines, line height 0.95 to 1.05, tracking about −0.03 em (D; tight
  spacing is S 83 %).
- Work screens: no device. A name, or a sentence that states the situation: "9 deliveries are late".
- Landing pages: one device out of these (nine of ten use one). A full stop may join another one; more than that
  is noise:

| Device | How | On landing pages |
|---|---|---|
| Full stop | a short claim closed with a point: "Paper in. Data out." | O, 45 % |
| Two tones | the second half in `--ink-3` or the accent ink, same size and weight | O, 37 % |
| Object in the line | a picture or a control at cap height, in the place of a word | O, 35 % |
| One serif italic phrase (in the editorial style the whole line may be serif) | the word that turns the meaning | W, 10 % |
| Split around the object | first half top left, second half bottom right | W, 8 references in all |

- Capitals are an option for the loud line of a landing page (O there, 28 %; elsewhere W): one word or a
  short line, mostly bold or heavy, for a product with a poster voice: sport, food, learning, a gadget, a studio. Then set them really large and keep every other text
  regular.
- Break lines by meaning. Never let one word hang alone.

## Body, labels, facts

- Body 400, line height about 1.45, at most 65 characters wide.
- Labels in sentence case. Capitals only for tiny monospaced machine facts.
- Join two or three facts with a middle dot: "Van 07 · Tomás Ibarra". More than three facts need columns.
- Light text (`--ink-3`) is for units and axes. Names, amounts and states are in ink.

## Copy

- **Cut what explains** (B). No tagline, no small label above a headline, no helper text under a field. `SKILL.md`
  says what counts as content instead.
- A sentence under a landing headline stays only when nothing else in view says what the product is.
- Buttons say the verb and the object or the amount. "Send $240 to Lena" beats "Confirm".
- States are sentences: "Your connection is private", "Two drafts wait for you".
- Use the product's real words and plausible, consistent numbers. Totals add up; a name keeps its role.

## Setting it in CSS

```css
/* .figure and .headline come with tokens.css: loud size, 450, tight, and safe for Persian and Arabic */
.headline .quiet { color: var(--ink-3); }
.facts > * + *::before { content: "·"; margin-inline: .4em; color: var(--ink-3); }
```

```html
<p class="name">Balance</p>
<p class="figure">$12,480<small>.35</small></p>
```

Sizes in rem, so the reader's setting counts. Buttons and chips get a minimum height, not a fixed one. If a
split figure is read out badly, hide it with `aria-hidden` and put the full amount beside it as visually
hidden text.
