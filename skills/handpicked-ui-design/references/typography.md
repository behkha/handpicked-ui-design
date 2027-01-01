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

- **The sans is geometric or a neutral grotesque** (display type 39 % and
  32 %, running text 41 % and 46 %). Round, open, even. Not
  humanist, not quirky, not a default system look by accident.
- **One family on work screens** (C: desktop 78 %, phone 72 %). Levels come from size and grey.
- **A second voice belongs on landing pages and in shops** (61 % and 54 % have one) or to a style that brings
  one (editorial, technical), and it has one job:

| Second voice | Its one job | Seen |
|---|---|---|
| Serif, often italic | one phrase of the headline that carries the promise, or all headlines of a calm, human product | 21 references, 18 designers (W) |
| Monospace | what a machine recorded: codes, IDs, times, amounts in a ledger | 16 references (W) |
| Condensed or wide display | the poster line or the giant figure of a sport or tech product | 13 and 10 references as display type |
| Script | the brand's own hand, once | 4 references (W) |

Two voices are the maximum. A serif for "warmth" on a dashboard is not a voice, it is a costume. 2 % of the newest
interfaces have a serif as second voice: use one where the style asks for it, never by habit.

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
| Loud figure or line | 45 (31–64) | 48–60 | 88–128 | 80–104 for a headline, if there is one; the price stays at 32–56 | 400–500 |
| Screen or section title | 24 | 24 | 44 | 32–48 | 500 |
| Block title | 17 | 15–17 | 20–24 | 20 | 500 |
| Body, rows, buttons | 16 | 15 | 17 | 16 | 400, buttons 500 |
| Label, secondary | 13 | 13 | 14 | 14 | 400–500 |
| Smallest | 12 | 12 | 12 | 12 | 500 |

- **The jump matters more than the sizes.** Loud to body: about 2.9 : 1 on phones, 3.4 : 1 on desktop, 6 : 1 on
  landing pages (medians). Leave the space between them empty: no 28, 32 and 36 on one work screen.
- **Four sizes plus the loud one** per screen at most: title, block title, body, label. 12 is for the rare case below
  them.
- A page title on a work screen is a name, not the loud thing. 24 is plenty.

## Figures

A large figure stands on 74 % of desktop and 64 % of phone screens. It is the
loudest thing on fewer: 20 % and 33 %. Where a chart, a picture or the
case leads, the figure takes the title size.

- Weight 400 to 500, tight, proportional digits (D). Finance keeps large figures quiet in 69 %.
- Tabular digits (`.num`) are for columns, and for a loud figure only while it counts up (`.figure.counting`).
- **Cents and units are quieter** in the loud figure and in the figure of a block: half the size, or the same size in `--ink-3`.
  Pick one way per product. In rows, tables and buttons the amount stands whole (D), and so it does when it is about to be paid
  or sent. A price in a web shop and a figure on a landing page mostly stand in one size altogether.
- **A figure with a limit shows it** (W, 12 designers): "29 /30", "7,240 / 9,000", the limit at half size or in `--ink-3` on
  the same baseline.
- The currency sign sits close, at the same size or smaller, never spaced off.
- One line of context at most, made of facts: "↑ 3.1 % since Monday". The change is a small chip or plain
  text, not a second figure.
- Put the name of the figure above it in `--ink-2` at label size (`SKILL.md` says why a name is not a secondary label).
- A figure may stand on the ground without a card. Often it should.

## Headlines

- Sentence case or title case (capitals: last point here), one to three lines, line height 0.95 to 1.05. Tracking about −0.035 em on
  landing pages, where 68 % are visibly tight, and −0.02 em on work screens, where the font's own
  spacing is more common (tight on phones 36 %). Shops have changed: the older ones are tight, the
  newest mostly keep the font's own spacing (tight 29 % against 100 %). A shop sets `--track-large: -.02em`
  on its root, which stands between the two. The exact values are D.
- Work screens: no device. A name, or a sentence that states the situation: "9 deliveries are late".
- Landing pages: one device out of these (nine of ten use one or more). A full stop may join another one; more than that
  is noise:

| Device | How | On landing pages |
|---|---|---|
| Full stop | a short claim closed with a point: "Paper in. Data out." | O, 36 % |
| Two tones | the second half in `--ink-3` or the accent ink, same size and weight | O, 29 % |
| Object in the line | a picture or a control at cap height, in the place of a word | O, 32 % |
| One serif italic phrase (in the editorial style the whole line may be serif) | the word that turns the meaning | W, 5 % |
| Split around the object | first half top left, second half bottom right | W, 11 references in all |
| Hollow word | one word or line stands only as an outline of 2 px, the rest is solid; one per headline, on calm ground | W, 3 references in all |

- Capitals are an option for the loud line of a landing page (O there, 22 %; elsewhere W): one word or a
  short line, mostly bold or heavy, for a product with a poster voice: sport, food, learning, a gadget, a studio. Then set them really large and keep every other text
  regular.
- Break lines by meaning. Never let one word hang alone.

## Body, labels, facts

- Body 400, line height about 1.45, at most 65 characters wide.
- Labels in sentence case. Capitals only for tiny monospaced machine facts, and for the small labels of the technical style.
- Two or three facts may share a line: the second in `--ink-2`, or at the other end. A middle dot between them ("Van 07 ·
  Tomás Ibarra") is an option of dense desktop screens (44 %, phones 28 %) and
  nearly gone from the newest references: one per line at most, elsewhere none. More than three facts need columns.
- Light text (`--ink-3`) is for units and axes. Names, amounts and states are in ink.

## Copy

- **Cut what explains** (B). No tagline, no small label above a headline, no helper text under a field. `SKILL.md`
  says what counts as content instead.
- A sentence under a landing headline stays only when nothing else in view says what the product is.
- Buttons say the verb and the object or the amount. "Send $240 to Lena" beats "Confirm".
- States are sentences: "Your connection is private", "Two drafts wait for you". In a longer one only the figure or the key
  words stand in `--ink`, the rest in `--ink-2` (W, 5 designers).
- Use the product's real words and plausible, consistent numbers. Totals add up; a name keeps its role.

## Setting it in CSS

```css
/* .figure and .headline come with tokens.css: loud size, 450, tight, and safe for Persian and Arabic */
.headline .quiet { color: var(--ink-3); }
.headline .hollow { color: transparent; -webkit-text-stroke: 2px var(--ink); }
.facts { display: flex; gap: .75em; }
.facts > * + * { color: var(--ink-2); }
.facts.dots { gap: 0; }   /* dense work screens */
.facts.dots > * + *::before { content: "·"; margin-inline: .4em; color: var(--ink-3); }
```

```html
<p class="name">Balance</p>
<p class="figure">$12,480<small>.35</small></p>
```

Sizes in rem, so the reader's setting counts. Buttons and chips get a minimum height, not a fixed one. If a
split figure is read out badly, hide it with `aria-hidden` and put the full amount beside it as visually
hidden text.
