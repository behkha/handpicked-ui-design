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
  `--accent`, `--on-accent` and `--accent-ink` with the product's colour as soon as you know it. An interface without a colour
  takes `data-accent="none"`. Set `--font`.
- **Mock-ups:** put `data-size="phone"` on each phone frame. Without it a phone screen on a wide page takes desktop
  sizes. A phone app or a card of it shown inside a landing page takes `data-size="app"`.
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
| `dark` | pages for AI tools (4 of 9), trading and money (a third of them), training and breathing (trackers 41 %), media, a page that stands on a dark picture, a dark room or the user's wish; the AI assistants themselves are light or stand on a picture | `#0B0B0C`; blocks one or two steps lighter |
| your own | the product's own world gives a better tint | keep the steps: block/ground about 1.1 : 1, inset/block about 1.2 : 1 |

- Pure white is right when photos or drawings need to melt into the page (27 % of light grounds).
- On a phone light and dark are equal (house rule): decide by the content and name the reason.
- Elsewhere dark is not a style upgrade. Of the travel, insurance, HR, logistics and education references 2 of 35 are dark. Take it
  only for a reason from the table, or for code watched for hours. Being open all day is not a reason: a tool for
  operations or office work stays light (D).
- **A dark brand hue instead of black** (W, 26 references, 6 of them web shops): forest, plum, navy, burgundy or olive
  may take every place `--ink` has, including the button. Use it for products with one strong brand hue, and then use
  no black at all. It must still read as dark: 12 : 1 or more on the ground.
- For both themes, keep the same anatomy and swap roles. Do not design the dark one separately.

### Near-black blocks, photo grounds, shops

- **A near-black block in a light page:** `data-ground="ink"` on the block itself. It brings its own greys, edges, status
  colours, white buttons and a white focus outline with a near-black rim around it. A white work block on a dark page or a photo is
  `data-ground="neutral"` on that block.
- **A block, a section or a first view in the accent:** `data-ground="accent"` on it. Text takes `--on-accent`, the button turns
  round, tracks and discs are a deeper step of the same hue. It counts as the one filled block of the view, on a landing page
  as its one full scene. With `data-accent="none"` it turns near-black, on dark ground white.
- **Photo grounds and photo-led landing pages:** `data-ground="air"` for light and mid-tone pictures, `air-dark` for dark ones. You
  supply the picture or wash. The glass values are defaults (D); check the text at the brightest or darkest spot.
- **A saturated page:** `data-ground="air"` or `air-dark`, whichever ink reaches 4.5 : 1, and `--wash` set to the colour
  (D). Then measure `--ink-2`, `--ink-3` and `--accent-ink`, with a light or gradient on top at the worst spot. On strong blue,
  violet, red, orange and pink they fail: set them to `--ink` there and let size make the difference. White work blocks take
  the class `block` and `data-ground="neutral"`.
- **Shops:** `--commit` and `--on-commit` on the buying button may take the strong colour of the product; in the luxury style
  its darkest tone, or black.
- **Dark landing pages:** the main button is white there (D), the accent stays in the scene.

## Choosing the accent

1. **From the product:** the drink, the bike, the packaging, the photo's light, the brand mark. In most
   references with pictures both share one palette (S 85 %), and at least 28 took a colour of the interface from the picture.
   A thing the name means counts too, when it is drawn on the screen (D). Where you make or choose the picture it works the
   other way round as well: the subject wears the accent, in its clothes, its package or as a mascot (W, 16 designers).
2. **From the brand guide.** A brand colour stays, even near a status colour; then show the status by a word or a shape.
3. **None,** an equal choice (house rule) where goods, photos or art are colourful themselves, or where the subject has no colour and the states already
   need red, amber and green: black, white and grey for the interface, and what the accent
   would mark (choice, lit bar, link) stands in ink. In shops as common as any colour. States keep their status colours.
4. **From the subject,** only if 1 to 3 give nothing. What led in the references, by number of products:

The table counts what the references did. It is a record, not a menu.

| Subject | Leads most often | Also |
|---|---|---|
| Finance, trading | lime or green 13, blue 9, none 7, violet 6 | orange 3 |
| Health, wellness | lime or green 7, orange 7, none 4 | blue 2, yellow 2 |
| AI tools | orange 5, lime or green 2, pink 2 |  |
| Food | lime or green 3, none 3 |  |
| Shopping | none 14, orange 7 | lime or green 4, blue 2 |
| Mobility, logistics | orange 4, none 4, yellow 2, lime or green 2 |  |
| Productivity, HR, SaaS | lime or green 8, orange 4 | none 3, violet 3, blue 2 |

Vary it between products (D). Lime and amber yellow are the accents that test builds reached for whatever the product was,
so ask for a reason in the product before you take one. Check the accent beside the status colours in use: orange next to
"late" and yellow next to "waiting" read as a status. Where the product itself is about alarms, the accent may be the alarm,
and no other state has a colour (D). Check `--accent-tint` too: a red, orange or copper tint is almost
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

About half of the references put a light, a wash or a texture behind the content (landing pages 60 %, phones
45 %, desktop 41 %).

- One light to a view (core rule 14), in the accent or the product's colour. It says something: heat, charge, progress, the
  product's own glow.
- A gradient belongs in a block that holds the key figure, in a picture or in the page ground. Not in text (only a title in the
  [futuristic](../directions/style/futuristic.md) style may take the light), not in every button.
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
median reference, 1.1–2 in the middle half. A set of tiles may close up to 4 (a joint) while its
padding stays at 20 or more; it then reads as one instrument (W, 10 designers).

Desktop does not get looser by growing the gaps. It gets wider blocks and more padding.

On a phone what has an edge may reach further out than the text (W, 3 designers): blocks 8 from the screen, and all text,
inside a block or on the ground, on one line at 24 (D). So the shared left line holds across both.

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

- **Nested corners:** a shape set into another with a thin rim takes the outer radius − that rim, never below 4. A tile in the
  padding of a block has its own radius from the table.
  `border-radius: calc(var(--r-block) - var(--rim));`
- **One family per product** (the style picks it). Full pills with round blocks, or rounded rectangles for everything (radius 12
  to 16 on controls), or square for everything. The second family exists in the references for finance, AI
  and SaaS tools; the third only on landing pages, in shops and in a
  style that asks for it. `data-shape="tight"` and `data-shape="square"` switch the whole set.
- Smooth corners (`corner-shape: squircle`) appear in 16 references (W). A harmless extra where supported.

## Depth

No clear shadows (S 88 %). 52 % have none at all, 36 % a barely visible one on a chosen
segment, a control or a floating bar; something like `0 1px 2px rgb(20 20 19 / .07)` is enough there (D). `--float`
belongs to parts that lie over moving content: dock, sheet, dialog, menu. If a block seems to need a shadow, the tone
step is too small or the ground too white.

## Motion

Seen in 77 references. The order and the feel are observed, the milliseconds are defaults (D).

- **Order:** the subject first, then its sentence or figure, then the evidence, controls last. A page builds
  itself in reading order, once.
- **Direction:** every part comes from its nearest edge: header from above, tabs and sheets from below, chips
  from the side.
- **By nature:** figures count up and slow down (W, 11 designers), bars rise, lines draw, rings fill, photos open from a smaller
  frame. No bounce. A line of text need not travel: it sharpens from a blur (W, 7 designers) or appears in its
  place, letter by letter or from left to right (W, 6), once, within about a second (D).
- **What is opened grows** (W, 12 designers): the card, photo or tile enlarges into the view it opens, without a cut; the
  rest comes in around it, and closing runs back the same way (D). On the web the two share a `view-transition-name`, on iOS
  it is the zoom transition.
- **A running scene moves only its object** (W, 5 designers): slowly, in a loop without a seam, while text and buttons
  stand still. It does not end by itself, so it has a pause button (D).
- **Colour as an event** (W, 6 designers of landing pages): the page is neutral, and the accent comes with the
  pointer or the movement, on the button, on the card or as a light. For a finger the card in view shows it (D).
- **Time:** `--t-state` 160 ms for hover, toggles and selection, `--t-move` 320 ms for sheets and pushes,
  `--t-enter` 560 ms per block with 60 ms between blocks. A work screen is usable within a second and does not
  replay its entrance.
- **One physical answer:** one important action may have a visible consequence, such as an item dropping into
  the bag. The rest stays plain (O).
- With reduced motion, show the final state at once, and every loop stands still. Nothing loops behind text people read.

## Where the values come from

| Value | Observed median (middle half), designers | Chosen |
|---|---|---|
| Phone margin / padding / gap | 19 (16–22), 65 / 17 (16–20), 56 / 11 (8–15), 56 | 20 / 16 / 12 |
| Desktop margin / padding / gap | 25 (20–32), 23 / 24 (19–30), 23 / 15.5 (12–20), 23 | 24 / 24 / 14 |
| Landing margin / section gap | 59.5 (42–84), 42 / 141 (120–174), 27 | 56–64 / 132 |
| Block radius: phone, desktop, landing, shop | 24, 23, 20, 12 (landing pages without the square ones: larger) | 24, 24, 20–28 or 0, 0–12 or 28 |
| Main button height: phone, desktop | 56 (49–62), 52 / 41 (32–47), 16 | 56 / 44 |
| Icon disc: phone, desktop | 48 (44–55), 60 / 44 (40–58), 23 | 48 / 40 |
| Floating dock | 65.5 (59–70), 30 | 66 |
| Ink on light | cluster `#000000`–`#1F1F1F` | `#141413` |
| Secondary grey | median about `#707070`; 95 of 189 fail 4.5 : 1 | `#555553`, `#686865` |
| Dark ground / block | clusters `#050505`–`#14171C` / `#13151B`–`#202020` | `#0B0B0C` / `#17181A` |
| Lime | hue 67–86°, for example `#C8F542`, `#D3F36B` | `#C8F24A` |
| Orange | hue 10–25°, for example `#FF5A1F`, `#FF7022` | `#FF6A1F` |
| Status colours, field line, curve, durations | not measurable in stills | defaults |
