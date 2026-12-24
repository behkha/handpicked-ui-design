# Design tokens

The values live in [`../assets/tokens.css`](../assets/tokens.css). This file says how to choose among them.
`(obs)` is the median or cluster of the references, `(def)` a recommended default that needs checking on
the real product. Tags S, C, O, D, B: see `SKILL.md`.

- [Using them in a project](#using-them-in-a-project)
- [Colour roles](#colour-roles)
- [Choosing the ground](#choosing-the-ground)
- [Choosing the accent](#choosing-the-accent)
- [Status, gain and loss, categories](#status-gain-and-loss-categories)
- [Light, gradients, glass](#light-gradients-glass)
- [Space](#space)
- [Radius](#radius)
- [Depth](#depth)
- [Motion](#motion)
- [Where the values come from](#where-the-values-come-from)

## Using them in a project

- **The project has tokens:** keep its names, map them to the roles below, and change a value only when the user asked for a new look. Note roles that have no counterpart instead of inventing a parallel set.
- **It has none:** copy `tokens.css`, set `data-ground` and `data-accent` on the root element (and
  `data-size="page"` for landing pages and shops), and replace
  `--accent`, `--on-accent` and `--accent-ink` with the product's colour as soon as you know it. Set `--font`.
- **Mock-ups:** put `data-size="phone"` on each phone frame. Without it a phone screen on a wide page takes desktop
  sizes. A phone app shown inside a landing page takes `data-size="app"`.
- **Native or another framework:** the roles stay, the format changes (theme object, asset catalogue).
  Phone values are in points at a 402 pt screen.

## Colour roles

| Role | Used for | Not for |
|---|---|---|
| `--ground` | the page | blocks |
| `--block` | cards, sheets, the active part of a switch | the page |
| `--inset` | tracks, idle discs, tiles inside a block, filled header rows | text |
| `--ink`, `--ink-2`, `--ink-3` | main text; secondary text; units, cents, axis labels | anything paler: there is no fourth grey |
| `--hairline` | rows inside a block; a faint edge around blocks on dark ground and on desktop | the only thing that parts a block from the page |
| `--data-quiet` | bars, ticks and segments that are not lit | text |
| `--field-line` | the edge of a form field | decoration |
| `--commit`, `--on-commit` | the one button that changes something | links, selection |
| `--accent`, `--on-accent` | choice, data, status or AI: two or three of these | everything at once |
| `--accent-ink` | the accent as text or thin line on light ground | large fills |

Keep three neutrals visible at most: ground, block, inset. When two of them are closer than about 1.1 : 1,
add a hairline or make the shape larger.

## Choosing the ground

| `data-ground` | Take it when | Note |
|---|---|---|
| `neutral` (default) | tools, finance, data, anything with strong content colours | `#F3F3F1`; references cluster at `#F1F1F1`–`#F7F7F7` (obs) |
| `warm` | food, craft, wellness, paper, people | `#F4F1EA`; keep inks warm as well |
| `cool` | travel, health tools, clinical or technical products | `#EFF1F4` |
| `dark` | pages about AI, finance and trading (three of ten), media, a dark room or the user's wish; the AI assistants themselves are light or stand on a picture | `#0B0B0C`; blocks one or two steps lighter |
| your own | the product's own world gives a better tint | keep the steps: block/ground about 1.1 : 1, inset/block about 1.2 : 1 |

- Pure white is right when photos or drawings need to melt into the page (25 % of light grounds).
- Dark is not a style upgrade. None of the travel, insurance, HR, logistics or education references is dark. Take it
  only for a reason from the table, or for code watched for hours. Being open all day is not a reason: a tool for
  operations or office work stays light (D).
- **A dark brand hue instead of black** (W, 16 references; four of ten shops): forest, plum, navy, burgundy or olive
  may take every place `--ink` has, including the button. Use it for products with one strong brand hue, and then use
  no black at all. It must still read as dark: 12 : 1 or more on the ground.
- For both themes, keep the same anatomy and swap roles. Do not design the dark one separately.

### Near-black blocks, photo grounds, shops

- **A near-black block in a light page:** `data-ground="ink"` on the block itself. It brings its own greys, edges, status
  colours, white buttons and a white focus outline. A white work block on a dark page or a photo is
  `data-ground="neutral"` on that block.
- **Photo grounds and photo-led landing pages:** `data-ground="air"` for light and mid-tone pictures, `air-dark` for dark ones. You
  supply the picture or wash. The glass values are defaults (D); check the text at the brightest or darkest spot.
- **A saturated page:** `data-ground="air"` or `air-dark`, whichever ink reaches 4.5 : 1, and `--wash` set to the colour
  (D). Then measure `--ink-2` and `--ink-3`, with a light or gradient on top at the worst spot. On strong blue, violet,
  red, orange and pink they fail: set both to `--ink` there and let size make the difference. White work blocks take the
  class `block` and `data-ground="neutral"`.
- **Shops:** set `--commit` and `--on-commit` on the buying button to the strong colour of the product.
- **Dark landing pages:** the main button is white there (D), the accent stays in the scene.

## Choosing the accent

1. **From the product:** the drink, the bike, the packaging, the photo's light, the brand mark. This is
   what nine of ten references with pictures do (S 90 %).
   A thing the name means counts too, when it is drawn on the screen (D).
2. **From the brand guide.** A brand colour stays, even near a status colour; then show the status by a word or a shape.
3. **From the subject,** only if 1 and 2 give nothing. What led in the references, by number of products:

The table counts what the references did. It is a record, not a menu.

| Subject | Led most often by | Also |
|---|---|---|
| Finance, trading | lime or green 11, blue 8 | orange 3, violet 5 |
| Health, wellness | green 6, orange 5 | yellow, teal, blue |
| AI tools | orange 5 | lime 2, pink 2 |
| Food | green 4, orange 2 | |
| Shopping | none 5, orange 5 | green 2 |
| Mobility, logistics | orange 4 | yellow 2, lime 1 |
| Productivity, HR, SaaS | green or lime 5 | orange 2, violet 2 |

Vary it between products (D). Lime and amber yellow are the accents that test builds reached for whatever the product was,
so ask for a reason in the product before you take one. Check the accent beside the status colours in use: orange next to
"late" and yellow next to "waiting" read as a status. Check `--accent-tint` too: a red, orange or copper tint is almost
`--bad-tint`, so a block filled with it reads as an error; keep that block white or near-black.

**Give it two or three jobs and write them down.** Allowed jobs: the choice, the leading data series, a status, the AI
mark, the commit button on dark ground, one block filled with it, for example the recommended plan when the page
already has its near-black area. On light ground the committing button is not on that list (C).

**Text on the accent** is chosen by contrast. Near-black on lime, yellow, orange, green, pink. White only on
blue, violet and red that reach 4.5 : 1. The references often put white on orange, at about 3 : 1; do not.

**A pale accent cannot be a thin line.** Lime on white is 1.3 : 1. Use it as a fill with ink on it, or take
`--accent-ink` for lines, dots and text.

**Your own accent** needs three partners, and all three are computed, not guessed:

| Token | How |
|---|---|
| `--on-accent` | `#141413` or `#FFFFFF`, whichever reaches 4.5 : 1. If neither does, move the accent's lightness |
| `--accent-ink` | the same hue, darker (on dark ground lighter) until it reaches 4.5 : 1 on ground, block and inset |
| `--accent-tint` | 16 % of the accent mixed into the block colour, with ink text on it |

## Status, gain and loss, categories

- **Status** (O): a tinted pill, dark text of the same hue on a pale ground, always with a word. On dark
  ground: a dark tint with bright text.
- **Gain and loss:** colour the gain, leave ordinary spending in ink with a minus sign. Red is for something
  that needs an action, not for money that was spent as planned.
- **Missing, unused, planned:** a dash "—" for a missing value, a dashed outline for an empty place that can
  be filled, hatching for planned or unused capacity. Never red.
- **Categories:** at most five, fixed for the whole product, the same in icon, bar and list. By default shades from
  ink to pale grey with the accent on the one being discussed. Fixed pastels with ink text in friendly products.

## Light, gradients, glass

About half of the references put a light or a wash behind the content (C: landing pages and photo-led apps
yes, tools rarely).

- One light source per view, behind or beside the loud thing, in the accent or the product's colour. It says
  something: heat, charge, progress, the product's own glow.
- A gradient belongs in a block that holds the key figure, in a picture or in the page ground. Not in text,
  not in every button.
- Glass needs something behind it: a photo, a wash, scrolling content. Keep text on it at 4.5 : 1 against the
  worst spot, which usually means more tint than blur.
- Grain, dots or halftone only as the one texture of a landing page.

## Space

| Token | Phone | Desktop | Use |
|---|---|---|---|
| `--joint` | 4 | 4 | parts that read as one object: tiles of a set, button and field |
| `--seam` | 12 | 14 | between blocks |
| `--pad` | 16 | 24 | inside blocks |
| `--margin` | 20 | 24 | page edge; 56–64 on landing pages |
| `--group` | 28 | 32 | between groups on a work screen |
| `--section` | 88 | 132 | between sections of a landing page |

Other steps: 8, 20, 40, 56, 72, 96. The proof is the ratio, not the numbers: padding ÷ gap is 1.5 in the
median reference and at least 1.2 in three of four. A set of tiles may close up to 4 (a joint) while its
padding stays at 20 or more; it then reads as one instrument (O).

Desktop does not get looser by growing the gaps. It gets wider blocks and more padding.

## Radius

| Part | Phone | Desktop |
|---|---|---|
| Sheet, large panel | 32 on top | 24–28 |
| Block | 24 | 24 |
| Tile or picture inside a block | 16 | 14–16 |
| Field, small tile | 14–16 | 12 |
| Tooltip, label, table header band | 8–12 | 8–12 |
| Data marks | half their width, or 4 | the same |
| Buttons, chips, search, status, discs | full | full, or 12 with a rectangular family |

- **Nested corners:** inner radius = outer radius − the gap between them, never below 4.
  `border-radius: calc(var(--r-block) - var(--rim));`
- **One family per product** (the style picks it). Full pills with round blocks, or rounded rectangles for everything (radius 12
  to 16 on controls), or square for everything. The second family exists in the references for finance, AI
  and SaaS tools; the third only on landing pages, in shops and in a
  style that asks for it. `data-shape="tight"` and `data-shape="square"` switch the whole set.
- Smooth corners (`corner-shape: squircle`) appear in seven references (W). A harmless extra where supported.

## Depth

No clear shadows (S 93 %). Half of the references have none at all, the other half a barely visible one on a chosen
segment, a control or a floating bar; something like `0 1px 2px rgb(20 20 19 / .07)` is enough there (D). `--float`
belongs to parts that lie over moving content: dock, sheet, dialog, menu. If a block seems to need a shadow, the tone
step is too small or the ground too white.

## Motion

Seen in 34 references. The order and the feel are observed, the milliseconds are defaults (D).

- **Order:** the subject first, then its sentence or figure, then the evidence, controls last. A page builds
  itself in reading order, once.
- **Direction:** every part comes from its nearest edge: header from above, tabs and sheets from below, chips
  from the side.
- **By nature:** figures count up and slow down, bars rise, lines draw, rings fill, photos open from a smaller
  frame. No bounce.
- **Time:** `--t-state` 160 ms for hover, toggles and selection, `--t-move` 320 ms for sheets and pushes,
  `--t-enter` 560 ms per block with 60 ms between blocks. A work screen is usable within a second and does not
  replay its entrance.
- **One physical answer:** one important action may have a visible consequence, such as an item dropping into
  the bag. The rest stays plain (O).
- With reduced motion, show the final state at once. Nothing loops beside text people read.

## Where the values come from

| Value | Observed median (middle half), designers | Chosen |
|---|---|---|
| Phone margin / padding / gap | 19 (16–22), 41 / 16 (16–18), 31 / 11 (9–14), 37 | 20 / 16 / 12 |
| Desktop margin / padding / gap | 25 (19–34), 18 / 24 (20–27), 18 / 15 (12–19), 18 | 24 / 24 / 14 |
| Landing margin / section gap | 59 (38–77), 23 / 140 (115–175), 13 | 56–64 / 132 |
| Block radius: phone, desktop, landing, shop | 24, 23, 16, 11 (landing pages without the square ones: 22) | 24, 24, 20–28 or 0, 0–12 or 28 |
| Main button height: phone, desktop | 56 (50–63), 45 references / 40 (32–47), 16 references | 56 / 44 |
| Icon disc: phone, desktop | 49 (45–56), 40 / 44 (40–59), 17 | 48 / 40 |
| Floating dock | 66 (60–70), 30 references | 66 |
| Ink on light | cluster `#000000`–`#1F1F1F` | `#141413` |
| Secondary grey | median about `#707070`; 52 of 124 fail 4.5 : 1 | `#555553`, `#686865` |
| Dark ground / block | clusters `#050505`–`#14171C` / `#13151B`–`#202020` | `#0B0B0C` / `#17181A` |
| Lime | hue 67–86°, for example `#C8F542`, `#D3F36B` | `#C8F24A` |
| Orange | hue 10–25°, for example `#FF5A1F`, `#FF7022` | `#FF6A1F` |
| Status colours, field line, curve, durations | not measurable in stills | defaults |
