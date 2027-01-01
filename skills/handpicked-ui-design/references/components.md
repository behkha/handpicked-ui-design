# Components

How each part looks and behaves. Sizes are phone / desktop. "Pill" and "disc" mean the full radius of the style: with
`data-shape="tight"` or `square` they become small or square corners, everywhere at once. If the project has the component already, keep it
and change its tokens. Tags S, C, O, D, B: see `SKILL.md`. "Thin" means fewer than ten references show the
part, so most of its rule is a default.

- [Buttons](#buttons)
- [Fields and choices](#fields-and-choices)
- [Blocks and cards](#blocks-and-cards)
- [Decks, wheels and rails](#decks-wheels-and-rails)
- [Navigation](#navigation)
- [Tabs, switches, chips](#tabs-switches-chips)
- [Days, calendars, sliders, keypads](#days-calendars-sliders-keypads)
- [Lists and tables](#lists-and-tables)
- [Status, badges, tooltips](#status-badges-tooltips)
- [Alerts and messages](#alerts-and-messages)
- [Sheets, dialogs, menus](#sheets-dialogs-menus)
- [Charts and progress](#charts-and-progress)
- [AI parts](#ai-parts)
- [People and logos](#people-and-logos)
- [Empty, loading, error](#empty-loading-error)
- [Footer](#footer)

## Buttons

| | Look | Size |
|---|---|---|
| **Main** | full pill (C: phones 68 %, desktop 42 %, where a rectangle with small corners is as common), `--commit` fill, label at body size in 500 (16 / 15), no shadow, no gradient | 56, full width at the foot of a phone screen / 44, as wide as its label |
| **Second** | same height and shape; 1 px outline in ink at about 20 %, or white fill on ground | the same |
| **Third** | plain text in ink, no underline until hover | 44 target |
| **Icon disc** | circle, `--inset` on white or `--block` on ground, outline icon | 48 / 40 |

- One main button per view. A real alternative of equal value stands beside it at the same size: outlined, or
  the opposite tone.
- **Actions repeated in rows are quiet:** white or outlined, 32–36 high (on phones with 44 to touch), even when each row matters. A filled one in
  every row is four main buttons. If one row is the urgent one, only that row gets the filled button, and only when no
  labelled main button is in view (D). The disc by the dock does not count as one.
- Inside a near-black block buttons are white or outlined, at most one in the accent.
- Two buttons side by side in a dialog or sheet: 48 high, equal width on phones. If a label would wrap, stack them,
  the main one on top.
- The label names the object or the amount (O; 16 refs put the amount in, W). An icon before it helps on phones; an
  arrow means "go on".
- **Disc in a pill,** here as the main button (W, 20 refs; 58 have one in some pill): the icon sits
  in a disc at the end of the pill, same gap on three sides, disc in the accent or in the opposite tone. With tight or square corners the sign gets a tile or a cell of its own behind a
  hairline (9 designers). Good for the one step everyone takes. A swipe-to-confirm has the disc
  at the start and is only for irreversible phone actions, with a tap alternative.
- **A word with a disc beside it** (W, 6 designers): the word stands bare, about 10 beside it a disc of 37 to 72 with the
  arrow, play or search sign, no pill around the two; both are one link. Good for a second action, because nobody takes it for
  a second button (D).
- **One height for everything that is held** (W, 6 designers, mostly phone apps): button, field, bar and round control share
  it, 56 to 66 (D), and unlike parts line up as one instrument. Set `--h-commit`, `--h-field` and `--h-control` to one value.
- States (D): hover shifts the fill by one step, pressed scales to .98, disabled is `--inset` with `--ink-3`
  text. While working, the label says what happens: "Sending…". Width stays the same.

```css
.commit { display: inline-flex; align-items: center; justify-content: center; gap: 12px; min-block-size: var(--h-commit);
  padding-inline: 24px; border: 0; border-radius: var(--r-full); font: inherit; font-weight: 500;
  background: var(--commit); color: var(--on-commit); transition: background var(--t-state); }
.commit:hover { background: color-mix(in oklab, var(--commit) 86%, var(--block)); }
.commit .disc { display: grid; place-items: center; inline-size: calc(var(--h-commit) - 12px); aspect-ratio: 1;
  margin-inline: auto -18px; border-radius: var(--r-full); background: var(--accent); color: var(--on-accent); }
[data-ground="dark"] .commit .disc, [data-accent="none"] .commit .disc { background: var(--on-commit); color: var(--commit); }  /* pill and accent are one tone */
@media (prefers-reduced-motion: no-preference) {
  .commit { transition: background var(--t-state), scale var(--t-state); }
  .commit:active { scale: .98; }
}
```

## Fields and choices

Forms are thin in the references: 51 show a field besides the search: amounts, questions to an AI, e-mail, codes. The look below is
extended from those; behaviour follows the platform (D).

- **Field:** label above in 13/`--ink-2`, value in 16/`--ink`, height 52 / 44, radius 14–16 / 12, white on ground
  or `--ground` on a white block, 1 px `--field-line`. A placeholder shows a format, never the label. Only search and the
  one-line input of a thread or an assistant have no label in view: the placeholder says what goes in ("Message Lena"), its spoken name too (D).
- **Focus:** 2 px ink outline, no glow. **Error:** outline in `--bad`, one line below that says how to fix it,
  linked with `aria-describedby`. Check a field after the user leaves it, not while typing.
- **Group:** fields that belong together share one block (O). Then choose one of two ways, never both: each field has
  its own edge and space around it, or the fields are rows without an edge, parted by hairlines, and the whole row
  takes the focus outline.
- **Search:** pill, 48–56 / 40, icon at the start, filter or scan disc set into the end. No visible outline
  needed: icon and text identify it.
- **Amount** (O): shown as the loud figure itself, with a thin cursor; digits not yet typed wait in `--ink-3`. On
  phones the keypad and the main button form one block at the bottom.
- **Stepper:** one pill holding minus disc, number, plus disc. The minus dims at the limit.
- **Option card:** the whole card is the radio; name, one fact, price. The chosen one gets a 2 px ink outline and
  a filled disc with a check, and may open to show its details.
- **Switch, checkbox, radio:** ink when on, `--inset` with a `--field-line` edge when off, white knob or check. The
  accent only when a switch is the point of the screen.
- **Several values** are chips you tap, not a long select. A select is a field with a chevron.

## Blocks and cards

A card is a block of `--block` on `--ground`: radius 24, padding 16 / 24, parted by tone. A faint edge in `--hairline` is
a good second cue on desktop (67 % have one) and always on dark ground. No clear shadow.

- **Four corners:** every card of a set keeps the same places (W, 9 designers). Name top left, tool or arrow disc top right,
  figure bottom left, change or period bottom right; the middle belongs to one graphic (D).
- One figure and one graphic, or one list. A second figure of equal size needs a second card or a smaller size. What answers
  the same question shares the card: the budget is the limit in the graphic of the week (D).
- **Unequal widths.** Let the important block be two thirds or five eighths of the row. If the content is a set
  of equals, give one of them the near-black fill (C, desktop 64 %).
- **Card in a tray** (O): an `--inset` tray carries title and summary; a white card inside it, 4 from the edge,
  carries the detail. Summary on grey, detail on white.
- **Near-black block** in a light page: put `data-ground="ink"` on the block. It turns text, greys, edges, status
  colours, focus outline and buttons at once. One per view, on a landing page one per page; dock, buttons and chips
  are controls and do not count.
- **Coloured block:** the accent fills one block per view at most: `data-ground="accent"` on it. What is quiet on it (discs and
  tracks; on lime, yellow and green also secondary text) is a darker or paler step of its own hue, never grey (W, 8 designers).
- **Picture card:** picture to the edges or inset by 8 with its own radius. The name sits below the picture or on
  a calm part of it, not on a black gradient by reflex. Or the picture runs out (W, 14 designers): towards the text it blurs
  and sinks into its own darkest tone, or into the tone of the card, and no edge of a panel shows.
- **A control on the seam** (W, 5 designers): one disc sits on the joint of two blocks that belong together (swap, add, play),
  with a rim of 4 to 6 in the ground's colour that cuts it free.
- Do not put a card inside a card inside a card. Two levels.

```css
.block { background-color: var(--block); border-radius: var(--r-block); padding: var(--pad); }   /* call it .card in a Tailwind project, where .block is taken */
.block.edge, [data-ground="dark"] .block { box-shadow: inset 0 0 0 1px var(--hairline); }
.tray  { background: var(--inset); border-radius: var(--r-block); padding: var(--rim); }
.tray > .block { border-radius: calc(var(--r-block) - var(--rim)); }
[data-ground="dark"] .tray { background: var(--block); }            /* on dark each step inwards gets lighter */
[data-ground="dark"] .tray > .block { background: var(--inset); }
.glass { background: var(--glass); backdrop-filter: blur(22px); box-shadow: inset 0 0 0 1px var(--glass-edge); }
```

```html
<section class="block" data-ground="ink"> … </section>
```

## Decks, wheels and rails

(O. By count it is a W, 22 references by 20 designers; it stands higher because two of them were singled out as favourites.) The items of a set lie
as one physical thing that people turn, fan or slide. It suits 4 to 12 equals that are nice to look at: works, covers, cards,
services, garments. It does not suit anything people search, compare or need in a hurry.

| Form | How it lies | Good for |
|---|---|---|
| **Wheel** | cards of one size around a hub outside the view, a little over two card widths away; 15° from card to card for wide cards, so that two centres lie just under one card height apart: they overlap on the hub's side and part at the rim | works, slides, covers |
| **Pile** | the section holds still while people scroll; each card arrives over the last and leaves a lip of about 45 of it; a covered card shrinks by 5 % and is one tone away from the next | three to five services or steps |
| **Fan** | the front one upright, the others turned by 4 to 10° behind it, cut by the edge of the screen; a tap opens it into the full list | cards of a wallet, events, favourites |
| **Rail** | things hang or stand side on, all photographed from the same side; one is turned to the front from the start, then the one under the pointer; its neighbours slide aside, each about half as far as the one before: 90, 55, 28, 12, 4 px. On a phone the finger pulls the rail and the one in the middle turns | a shop with about ten goods |

- **One item is level, sharp and whole, and only it carries the words;** in a shop the others keep name and price in small
  type. Distance shows in one or two ways: tilt, size, blur or
  shade. The shade falls on the covered card, never on the ground. Two neighbours never share a colour.
- **It moves as one body,** in whole steps, with an exact stop and no bounce: slow, fast, slow
  (`cubic-bezier(.75, 0, .25, 1)`), about 480 ms when a key or a button asks for a step (D). With the wheel or a finger it
  follows the reader's own movement and settles on the nearest card. It never takes the scrolling away.
- **It is a list as well** (B): arrow keys and Tab step through it, every item is a link with its name, a counter says "3 / 10",
  previous and next are visible buttons. On touch the first tap turns an item to the front, the second opens it. With reduced
  motion the cards change without turning.
- On a phone push the hub farther out and lower the angle; do not shrink the level card.

```css
/* a wheel: --i is the distance from the level card (…, -1, 0, 1, …), set again at every step */
.wheel { position: relative; block-size: 40rem; overflow-y: clip;   /* a height of its own, about 2.4 cards; cut above and below, so the focus ring stays whole at the sides */
  --hub: 2.2; --step: 15deg; }   /* hub in card widths, at the left; portrait cards need a larger step */
.wheel > * { position: absolute; inset-block-start: 50%; translate: 0 -50%; transform-origin: calc(50% - var(--hub) * 100%) 50%; rotate: calc(var(--i) * var(--step)); }
.wheel > [aria-current] { z-index: 1; }   /* the level card is whole */
.wheel > :not([aria-current]) { filter: brightness(.86); }
@media (prefers-reduced-motion: no-preference) { .wheel > * { transition: rotate 480ms cubic-bezier(.75, 0, .25, 1), filter var(--t-move); } }
```

## Navigation

**Phone: floating dock** (O by now: 59 % of phone apps with a bar; most others dock it, usually with all names). A pill 60–70 high, inset from the edges, 16–24 above the
bottom, three to five places, content scrolling out under it. Near-black in a light app (15 refs) or white with
`--float`. The active place is a pill 4–6 smaller than the bar on every side, in white or the accent (on a white dock in `--inset`
or near-black), with its icon **and name**. Idle places are outline icons with their names too (12 px below); an icon alone, with a spoken
name, is enough only for home, search and the person. If the names do not fit at 12, there are too many places: take four
and put the rest behind the person's disc. With five places there is no room for the creating disc: it becomes a round
action on the screen or stands in the title row. A creating action is a separate disc, as high as the dock, beside it or in its middle; it
commits, so it is near-black on light ground and in the accent on dark; in the middle of a near-black dock it is
white. If a near-black block scrolls under the dock, use the white dock and give the disc a white rim (D). On dark ground
the dock is one or two steps lighter than the page, or glass, with a white active pill. A docked
bar with all names written out is the right choice for five equal places or first-time users.

**One bar, several roles** (W, 7 designers): the dock keeps its place, height and shape, and only its content changes with the
task: places, then the button, the price, the player or the input. First-level places keep the places in it, one's own
profile included; a thread, a cart, an entry or somebody else's profile puts its input or its button there (D).

**Desktop: sidebar** (13 refs). About 240 wide, standing directly on the ground with no line beside it. Rows 38–40,
outline icon and name. The current row is a white pill on the ground, or near-black; on dark ground an `--inset`
pill. Counts at the end of the row. Headings only when there are more than seven places. The user sits at the foot.
In a frame-and-panel layout (see `directions/kind/dashboard.md`) the same sidebar is the frame.
**Or a top pill** for up to five places: words in a pill, the current one near-black.

**Landing page:** logo left, three to five plain links, one outlined or plain action right, no bar behind them. By default no
capsule per link; the exception stands in [desktop web](../directions/platform/desktop_web.md#navigation).

**Header of a phone screen:** back disc, centred or left title, one tool disc; on a first-level screen the user disc
stands beside it, unless the dock has a place for the person or the settings. No second row; search is that disc, or the first row of the content on screens where
people search all the time.

## Tabs, switches, chips

- **Segmented switch:** track in `--inset`, full pill, 48 / 40 high, rim 4, active part white with ink text, or
  near-black with white text when the choice changes data or is an entry in a form; on dark ground the active part is white. A barely visible
  shadow under the active part is fine. Two to five parts. Build it from radio inputs.
- **Text tabs:** words on the ground, active in ink with a short thick line, idle in `--ink-2`.
- **Filter chips:** pill 36–40, idle white or `--inset`, chosen near-black (dark fill is the most common choice). The
  accent may mark the choice instead, but then everywhere in the product. Same size in both states, so nothing
  jumps. Counts inside: "Late 9".
- **Period switch** stands at the top right of the chart it changes; in the title row only when it changes every block of the
  page.

```css
.switch { display: inline-flex; padding: var(--rim); border-radius: var(--r-full); background: var(--inset); }
.switch label { display: grid; place-items: center; min-block-size: calc(var(--h-control) - 2 * var(--rim));
  position: relative; padding-inline: 16px; border-radius: inherit; color: var(--ink-2); font-weight: 500; }
.switch label::after { content: ""; position: absolute; inset: calc(-1 * var(--rim)) 0; }   /* the rim is touchable too: 48 on phones */
.switch label:has(:checked) { background: var(--block); color: var(--ink); }
[data-ground="dark"] .switch label:has(:checked), [data-ground="ink"] .switch label:has(:checked) { background: var(--ink); color: var(--ground); }
.switch input { position: absolute; opacity: 0; }
.switch label:has(:focus-visible) { outline: 2px solid var(--ink); outline-offset: 2px; }
```

## Days, calendars, sliders, keypads

- **Day strip** (O, the usual calendar of the references): seven equal capsules 42–47 wide and 64–87 high, weekday over
  date. The chosen one is near-black, or the accent with the date in a near-black disc. A dot or a short bar shows
  that the day holds something.
- **Schedule:** people or hours on one axis, events as blocks with time and name, days off hatched, one line in the
  accent for "now".
- **Month picker** (D, seen once): cells of 44, weekday names once, a range as one joined `--inset` pill
  with near-black ends, today with a ring. Always with a typed date as the other way in.
- **Slider** (thin, about ten refs): a thin or thick track in `--inset`, the filled part in ink or the accent, a
  disc of 28 as thumb, the value in a near-black pill above it, the end values at the ends. Use a native range input.
- **Keypad** (O): three by four blocks of about 120 × 75, 4 to 8 apart, digits 24 to 40 in regular, standing 12 above
  the main button as one block with it.

## Lists and tables

**Row of a list** (136 references show one): picture or icon disc 44–48, name over one quiet fact, value at the right
over its state. 64–72 / 56–60 high. Space separates rows, or a hairline that starts at the text. Group by day or state
with a small heading in the row's own language: "Today", "Late".

**Table** (17 refs):

- No zebra, no vertical lines, no outer frame. Hairlines between rows, or only space. Rows 52–60, compact 40–44.
- Header in 13/`--ink-2`, sentence case; as a filled rounded band in `--inset` when the table sits on white.
- First column is the thing itself, with its picture. Figures right-aligned with tabular digits. State as a
  tinted pill. One action per row, named by a verb, at the end.
- The row that needs someone stands out by its action or a tint, not by a red outline.
- Selected row: `--inset` fill with rounded ends.
- On phones a table becomes a list of rows with the two facts that matter. Keep a real table with sideways
  scrolling only where people compare columns.

## Status, badges, tooltips

- **Status pill:** full pill, 24–28 high, tint and text of one hue, a word, at most five states in a product. Put it where
  the eye checks for it: beside the name or at the end of the row.
- **Count badge:** small disc, near-black or accent, tabular digit. Not on everything.
- **Tooltip:** near-black, radius 8–10, value first and largest, date in a paler tone, small pointer. In a chart it
  comes with a ring marker on the point.
- **Tag on a picture:** a small solid or frosted pill, one per picture.

## Alerts and messages

Only 15 references show one, so this is mostly default with one clear idea (W, 4 of 15): **the alert holds its own fix.**

- One tinted band across the thing it concerns, not a floating box: icon, the problem as a sentence, the one
  button that solves it. "Van 07 is 42 min behind. **Call the customer**".
- One at a time. Several problems become a list with a count.
- **Toast** (D): near-black pill at the bottom, one sentence, one undo, gone after six seconds, announced politely. On a
  screen with a keypad or a full-width button it stands above them, never on them.
  Not for errors that need an answer.

## Sheets, dialogs, menus

- **Phone: bottom sheet** (28 phone refs): radius 32 on top (on iOS inset, see its file), short handle, title, close disc (on iOS *Cancel* at the
  start instead when something is entered), one main button at the foot. It covers a third to nine tenths of the screen and leaves the thing it is about visible. Use `<dialog>`.
- **Desktop: dialog** (D): radius 24, 420–560 wide, page dimmed, title names the decision: "Remove Lena from the team?".
  Buttons at the lower right, the verb repeated: "Remove Lena". Focus starts on the first field, or on the safe
  button when something will be lost.
- **Menu** (D): block with `--float`, radius 16, padding 4, rows 40 with radius 12, current value with a check.
- Close with Escape, the close disc and a tap outside, except when something unsaved would be lost.

## Charts and progress

Draw data like an object with parts (O in each form; 62 % light one part). Pick the form by what the reader must see:

| Question | Form |
|---|---|
| How do a few periods compare? | thick capsules or blocks, each in a full-height `--inset` track, 4–12 apart |
| What is the pattern over many values? | thin ticks or dot columns, one range lit |
| Where is it heading? | one line of 2 px, no grid or two faint guides, a dot with a halo at the end, maybe a fading fill |
| How is the whole divided? | one bar or ring of separate rounded pieces, gaps of 3–4, total in the middle, names beside |
| How far along? | a segmented bar where one piece is one step, or a thick bar in its track; or the thing itself fills: the card, the picture, the frame (W, 6 designers) |
| How regular? | a grid of small rounded squares, two or three steps of one colour |
| What does a device measure, how much is left? | a ring or a scale of 24 to 40 separate dots, what is gone in `--inset`, the present one lit and larger. In SVG: a circle with `pathLength="25"`, `stroke-dasharray="0 1"` and round caps |
| What came in against what went out? | bars up and down from one line, or pairs side by side (D) |
| What was on or off meanwhile? | a strip of its own under the chart on the same time axis, filled where it was on (D) |

- **Light one part** (S 62 %): the current, best or chosen bar in the accent or ink, the rest in a quiet tone.
  On a line with a limit it is the stretch beyond the limit.
- Write values at the marks. Two or three series are named once in the title line, each with its dot; a legend of its own only
  for more.
- **The lit part always carries its value in ink,** above the bar or at its end, never inside a dark one. A bright accent has almost the brightness of its track (lime on light
  grey is 1.06 : 1), so colour alone does not show where the bar ends. The quiet parts use `--data-quiet`.
- **The lit part is the strongest mark** (D). An accent is pale when it stays under about 1.6 : 1 against its track. On dark ground and with blue, violet or red it mostly is; where the grey bars
  still outweigh it, take `.bars.pale`. On light ground lime and yellow are paler than any grey bar: light the part in ink with `.bars.in-ink`, and in every block with `data-ground="accent"`. Orange, copper, gold, pink and green are about
  as dark as `--data-quiet`: use `.bars.pale` and print the value on every bar, because the paler bars no longer reach
  3 : 1.
- A period still running shows what is done as the lit part and the rest as hatching or empty track (D). A failed or
  late share may take its status colour.
- Hatching for planned, past or unused (W). Dashed for a limit or a forecast.
- Two tones and the accent are enough. Compare with last week in a paler tone, not in a second colour: a slim pale bar
  beside each capsule, or a line of 2 px in `--ink` at last week's height inside its track. Name it once in words beside the title:
  "Last week".
- Two series of equal weight, such as in and out: `--data-quiet` as a fill for the first and as an outline for the second, the
  accent on the current period of both (D).
- Shares of a whole: shades from ink to pale grey, and the accent on the one part the screen is about.
- Bars start at zero, shares add up to 100, the tooltip repeats the drawn value.
- Radius 4 to half the width of the bar. Bars and tracks round the same way.
- A text line or a table carries the same numbers for people who cannot see the drawing.

```css
.bars { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 8px; block-size: 200px;
  padding-block-start: 24px; }   /* room for the value of a full bar */
.bars > * { position: relative; display: flex; align-items: end; border-radius: 14px; background: var(--inset); }
.bars i { inline-size: 100%; block-size: var(--v); border-radius: inherit; background: var(--data-quiet); }
.bars .now i { background: var(--accent); }
.bars.pale i { background: color-mix(in oklab, var(--data-quiet) 50%, var(--inset)); }   /* accent of a middle tone; print every value */
.bars.pale .now i { background: var(--accent); }
.bars.in-ink .now i { background: var(--ink); }   /* lime or yellow on light ground */
.bars b { position: absolute; inset-inline: 0; inset-block-end: calc(var(--v) + 6px); text-align: center;
  font-size: var(--text-label); font-weight: 400; color: var(--ink-2); }
.bars .now b { font-weight: 500; color: var(--ink); }
```

```html
<div class="bars in-ink"><span style="--v: 88%"><i></i><b>184</b></span><span class="now" style="--v: 66%"><i></i><b>121</b></span></div>
```

## AI parts

52 references have AI in the product.

- **One sign:** a four-point star, in a near-black disc or beside the title (28 of 42 designers). No robot, no
  purple gradient by habit, no "AI" in every label.
- **An insight** is a finding, a proposal and its benefit in one or two sentences, with one button that names what
  it does: "Eating out cost €90 less this month. Put it towards Lisbon?" **Move €90**, *Not now*.
- **Read-out results** show what was read, how sure it is, and let the user correct each field before saving.
- **Asking** is one pill: field, voice disc, send disc. Two or three suggestions as chips, taken from the user's
  own data.
- **In a chat,** answers are plain text or white blocks with their own buttons; the user's words sit in a
  near-black or tinted bubble. Name sources beside the answer.
- A character as the face of the AI (10 designers) only when the whole product has that voice.

## People and logos

- Round photos 40–48 beside names (desktop: 91 % show faces). No photo: initials on `--inset`.
- Groups overlap by about a quarter with a ring in the ground colour, and end in "+4".
- Partner logos in one tone on landing pages; in lists, their own colours inside equal discs.

## Empty, loading, error

Few references show these (19, half of them loaders), so they are defaults that borrow the look:

- **Empty place:** a dashed outline in the shape of the missing thing, with the action inside it: "+ Add a card".
- **Empty screen:** the frame stays; the loud thing becomes a sentence and the main button. No drawing of a sad box.
- **Loading:** blocks in `--inset` at their final size. After two seconds, words: "Reading 3 receipts".
- **Missing value:** "—", not 0.
- **Error:** what happened, what was kept, what to press. In place, next to the cause.

## Footer

Landing pages only. Two or three short link columns, the legal line, and one closing gesture: the brand name or the
claim very large across the page (O). No newsletter box by default.
