# Layouts

What holds for every kind and platform. Structure first, then parts. Tags S, C, O, D, B: see `SKILL.md`. Sizes are for 402
pt phones and 1440 px desktop. The structure of a kind (landing page, dashboard, shop …) is in its file under
`directions/kind/`.

- [Choosing a structure](#choosing-a-structure)
- [Rules that hold everywhere](#rules-that-hold-everywhere)
- [Maps and models (Canvas)](#maps-and-models-canvas)
- [Settings](#settings)
- [Forms](#forms)
- [More than one platform](#more-than-one-platform)
- [Right-to-left](#right-to-left)

## Choosing a structure

Ask what the person came to do. The answer picks the structure; the product category does not.

| They came to | Structure | The loud thing |
|---|---|---|
| see how things stand | overview: one lead block, a list of what needs them, the rest small | a figure or the subject itself, on desktop also a chart |
| look at one thing closely: a patient, a building, a machine | the subject in the open, details in cards around it | the subject |
| find something in a place | a map or model with floating controls | the map |
| work through cases | queue, case, decision in three columns | the case |
| find or compare many | one table or board, filters with counts above, detail at the side | the item in question |
| enter something | one column, grouped, action at the end | the thing being entered: an amount, a name |
| set preferences | rows that show the current value | none: keep it even |
| choose and buy | the picture takes two thirds, choosing and paying stand in the last third; three columns only when all of it fits into one view | the product |
| understand and start | scenes: one claim and one piece of evidence each | an object or a line |
| feel better, dream, plan | one picture behind everything, few blocks | a sentence or a place |

## Rules that hold everywhere

- **Unequal parts.** Rows split 5 : 3 or 2 : 1. Three equal columns are for three equal things, and those are rare.
- **Shared edges.** The right edge of a wide block lines up with something above and below it. That is what lets widths
  differ without looking loose.
- **Title left, tools right,** on the page and in every block (seen often, not counted).
- **Order by need:** what is wrong, how it stands, everything else.
- **Something runs over the edge.** A row, a list or the next section is visibly cut, so people know there is more.
- **Empty is allowed.** A screen with one block and air beneath it is finished.

## Maps and models (Canvas)

Evidence: 12 references by 11 designers: travel, cycling, a clinic, a ship, a shop, a music
player, two games.

- The map or model fills the view, reduced to two or three pale tones, so that pins, route and photos carry the colour.
- Controls float over it in solid black or white, or in glass: search as a pill at the top, one row of filter chips below
  it, layers and position as discs at the lower right.
- Pins are pictures or facts, not drop shapes: a round photo with a ring, a price, a time. The chosen one is near-black or
  larger. A route is one thick line in the accent, dashed where it is still ahead.
- **Phone:** results live in a sheet with a handle that says how many there are ("42 places") and can be pulled up. The dock
  may stand inside that sheet. **Desktop:** results are a list of 320 to 380 at one side.
- Whatever the map shows exists as a list as well, for people who cannot use a map.

## Settings

No reference shows a full settings page. This is built from observed parts (D).

- **Desktop:** the section list at the left as in the sidebar, one section at the right, column 640–760 wide. **Phone:** the
  list of sections is the first screen; each opens its own, without dock and without a row of chips.
- **A row shows its current value:** name left, value right in `--ink-2`, then a chevron or a switch. The value says what a
  description would.
- Rows that belong together share one block with hairlines. Blocks sit 28–32 apart, each with a title of one or two words,
  17/500, on the ground.
- What people type (name, email) is a normal form in one block, as under [Forms](#forms). Everything else is a row.
- Switches act at once. Fields wait for a save bar: a near-black dock at the bottom, "2 changes", *Discard*, **Save**. A
  changed field says so with one word beside its label: "Edited".
- A grid of choices (events against channels) is one table with checks, not a list of twenty switches.
- People, invoices and keys are tables with one action per row.
- Leaving or deleting is the last section: one plain row, red text on the button only, and a dialog that repeats the verb
  and what will be lost.
- No loud thing is needed here. The accent does nothing, or marks what is on.

## Forms

Built from the few fields the references show (D).

- One column of 420–560, related fields in one block. Two fields share a line only when they are read as one: city and
  postcode, from and to.
- Lead with the thing itself: the amount in 45, the name as a title of 24 you type into (45 when it is alone on the screen).
  The rest is smaller.
- Offer likely answers as chips before asking people to type.
- Long forms become steps with one question each and a segmented bar that counts them.
- The button ends the form, names the object and stays reachable above the keyboard.
- Errors appear at the field after leaving it, and again as a count at the button if it is pressed too early. Nothing typed
  is ever lost.
- Mark the few optional fields, not the many required ones.

## More than one platform

Only 19 references show the same product at more than one width, so this is a default (D). The rule behind it is a house rule: do not scale
one design to another size (B). **For each platform ask again what the loud thing is.**

What stays the same everywhere: the loud thing's meaning, ground, accent and its jobs, type family, names, the shape of the
central object. What each platform decides for itself: navigation, sizes, input, system parts, how much is on one screen;
see its file under `directions/platform/`. Design the one that carries the main task first, then decide the others again.

### From desktop to phone

| Desktop | Phone |
|---|---|
| sidebar | dock for the three to five daily places; the rest behind the user disc |
| lead block beside the decision list | the list first if something in it is already late or failing: its count becomes the loud figure and the old lead drops to title size. Else the figure without its block. A picture of the subject stays first |
| row of small facts | two per row, or two facts in one line |
| table | rows with picture, name, one fact, value; everything else and the action by opening the row |
| three columns | one column at a time: queue, then case, then a sheet for the decision |
| hero with text beside the object | line, action, object cropped by the lower edge; or object above, half out of view |
| stepped lines | all lines at the left edge, sized so that the longest word fills the column, between 44 and 64 |
| hover | always visible, or one tap |
| button that finishes the task | full width at the foot, in place of the dock |
| button that creates something | the disc beside the dock |

- Let blocks react to their own width (container queries), pages to the window. One change of structure around 900 px and
  one around 600 px is usually enough.
- Between 600 and 900 keep the desktop order with the sidebar as a rail or a dock.
- Above 1600 let margins grow. Text columns stay under 65 characters.
- Targets are 44 or more on touch, with 8 between neighbours, about 12 on iOS.

## Right-to-left

A house rule asks for correct direction (B); no reference shows it, so the details are defaults (D).

- Set `dir="rtl"` and `lang`, and lay out with logical properties: `margin-inline`, `padding-inline-start`,
  `inset-inline-end`, `text-align: start`.
- Mirrored: the order of columns, back arrows, chevrons, progress, sliders, the disc at the end of a pill, the direction in
  which things enter.
- Not mirrored: digits, the order of a keypad, clocks, play buttons, logos, code, and pictures that do not mean a direction.
- Wrap Latin names, phone numbers and signed amounts in `<bdi dir="ltr">`, so that the minus stays at the left of the
  number. The currency word follows the figure, half its size, in `--ink-3` (in `--ink` where the amount is about to be paid).
- Persian and Arabic script takes **no negative letter-spacing**, because it breaks the joins. Set `--track-large: 0`, line
  height 1.25 for large lines and 1.7 for text, and emphasise by size, never by italics or capitals.
- Use the digits of the language, consistently in text and charts. Large Persian figures take normal digits, not tabular
  ones; keep tabular digits for columns. A long amount drops to 38 or 40 instead of wrapping.
