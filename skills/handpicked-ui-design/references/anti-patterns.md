# Anti-patterns

Use this for reviews and whenever a screen looks like anyone's. Each entry has its repair. The last column says
where it comes from:

- **T** seen in test builds of four screens made without this skill
- **R** rare or absent in the 213 interfaces of the collection
- **F** present in the references, but flagged as a weakness there; do not copy it
- **B** a house rule
- **D** a default of this skill; the references do it too

- [The generic look](#the-generic-look)
- [Hierarchy](#hierarchy)
- [Colour](#colour)
- [Shape and depth](#shape-and-depth)
- [Type and text](#type-and-text)
- [Data](#data)
- [Use](#use)
- [Too much of a good thing](#too-much-of-a-good-thing)
- [Review in five minutes](#review-in-five-minutes)

## The generic look

| You see | Do instead | From |
|---|---|---|
| Cream page, forest green buttons, rust accent, whatever the product is | Take the colour from the product. That trio is right only when the product itself has it, such as a food brand with green and orange packaging | T |
| Amber yellow or lime as the accent, with the reason found afterwards | Name a thing on the screen that has a colour, and take that one: the cardboard of the parcels, the copper of a penny | T |
| Purple-to-blue gradient, glowing blobs, stars everywhere to say "AI" | One star, one finding, one action | R B |
| Landing page with text at the left, an app card at the right, plain ground | A composition from the recipes in `directions/kind/landing_page.md`: word as architecture, split, framed scene, colour field | T |
| Icon in a tinted square, title, two lines of text, three or six times | One claim with one piece of evidence: the product, a figure, the object | R B |
| Three numbered steps in three equal columns | Show the thing going through its steps | T |
| Three equal prices, the middle one coloured, with a badge | The recommended plan is larger and near-black; the others stay quiet | T |
| A full-width coloured banner with rounded corners before the footer | Repeat the claim in a new form, large, with the same button | T |
| High-contrast serif headline plus sans body plus mono labels on every kind of product | One sans. A second voice only on landing pages, in shops or in a style that brings one, with one job | T |

## Hierarchy

| You see | Do instead | From |
|---|---|---|
| Four equal figures in a first row | One lead block with its graphic; the rest small, or one of the equals inverted | T |
| The same figure-led grid for every product | Choose by subject: the day in one block, the subject in the open, or frame and panel (`directions/kind/dashboard.md`) | R |
| Everything between 14 and 28 px | One thing at three times body size, the rest at body size | T R |
| Semibold on names, amounts, titles, buttons and labels | Regular and size; 500 for block titles and buttons | T |
| A filled button in every row of a list | Quiet row actions; filled only for the urgent one, and only when no labelled main button is in view | T |
| Two buttons of equal strength for one step | One near-black, one outlined. Equal only for a real choice between equals | F |
| A block as tall as its neighbour with nothing in the lower half | Let blocks have their own height, or give the space to the graphic | T |
| Helper text, taglines, a small label over each heading | Delete them. If something is now unclear, change the layout or the words of the main label | T B |

## Colour

| You see | Do instead | From |
|---|---|---|
| Brand colour on every button on a light screen | Near-black commits; the accent marks choice, data or status | T R |
| One accent for gain, link, selection, AI and action | Two or three jobs; the rest is ink | F |
| Pale grey text because it looks refined | `--ink-3` at the least: it is quiet and passes | F (190 references have a contrast weakness) |
| White text on orange or lime | Near-black text | F |
| White cards on a white page, held together by a grey outline alone | Off-white ground and white blocks. A faint edge may join the tone step, it does not replace it | T R |
| Meaning carried by colour alone | Add a word, a shape or a position | F (36) |
| Red for money that was spent as planned | Ink with a minus sign | R |
| Every category in a bright colour of its own | Shades of one hue, or up to five fixed pastels in content | R |
| An accent invented for a shop or a gallery whose goods are colourful already | No accent: ink marks and commits, the goods bring the colour | R |

## Shape and depth

| You see | Do instead | From |
|---|---|---|
| Outline, shadow and tint on one card | The tone step, on desktop with a faint edge | T R (88 % show no clear shadow) |
| Gaps of 24 around cards padded with 16 | Gap 14, padding 24 | T |
| The same radius on card, tile and button | Radius falls with size; inner radius = outer − gap | T |
| A card in a card in a card | Two levels, then hairlines or space | R |
| Everything rounded, tables and bars included | Round what is held or pressed. Rows and cells stay square; only a filled header band or the chosen row takes a small radius, and data marks follow their chart form | B |
| Glass on a plain ground | A solid block | R |
| A black gradient over every photo | Choose or crop the photo so that a calm area carries the text, or let the photo itself run out into mist, blur or its own darkest tone | F |

## Type and text

| You see | Do instead | From |
|---|---|---|
| Text at 9 to 11 px in tables, charts, tab bars | 12 at the least; leave something out | F (73) |
| Capitals with wide spacing as a style | Sentence case. Capitals only for tiny machine facts, for the small labels of the technical style, or for the one loud line of a landing page | T R |
| Cents and units as loud as the figure | Half size, or `--ink-3`. Not for a price in a web shop or a figure on a landing page, which mostly stand in one size | core rule 10 |
| "Submit", "Learn more", "Get started" on every button | Verb plus object or amount | D |
| Lorem ipsum, "John Doe", round numbers | The product's real words; numbers that add up | B |
| Sample data that contradicts itself | Check names, sums, dates and shares across the whole screen | F (132) |
| A middle dot between any two words, three of them in one line | Place or a quieter tone parts facts; one dot per line on a dense desktop screen, none on a landing page | R (landing pages 20 %) |

## Data

| You see | Do instead | From |
|---|---|---|
| Library defaults: five grid lines, a legend at the side, eight colours | One form per question, values at the marks, one part lit | T R |
| A donut because there is a percentage | The figure alone, or a segmented bar | R |
| Two series in two bright colours | The current one in ink or accent, the earlier one in a pale tone | T |
| Bars that do not start at zero | Start at zero, or use a line | T |
| A chart without its meaning | A sentence as its title: "Friday was the best day" | F |

## Use

| You see | Do instead | From |
|---|---|---|
| Tab bars and rails with icons only | Name all places; an icon alone only for home, search and the person; spoken names always | F (72 flagged for icons without a name) |
| Controls that look like decoration, or the reverse | Everything that can be pressed is a pill, a disc or a row with a chevron; nothing else has those shapes | F (108) |
| Targets under 44 on phones | Enlarge the target even when the drawing stays small | F (24) |
| Focus outline removed | 2 px ink outline with an offset of 2 | B |
| No empty, loading or error state | Build them with the screen, see `components.md` | F |
| A carousel or deck that only the mouse can turn, or that turns by itself | Arrow keys, visible previous and next, a counter, a plain list with reduced motion | F |
| Entrance animation on every visit to a tool | Once, under a second, off with reduced motion | F |
| Desktop squeezed into 390 px | Decide the loud thing again and rebuild the order | B |

## Too much of a good thing

The taste itself can be overdone. These are its own failure modes:

- **Everything is a pill.** If every fact sits in a capsule, none of them is a control any more. Facts are text.
- **A near-black block in each corner.** One per view, on a landing page one per page. Two compete with the main button.
- **A giant figure that nobody asked about.** The loud thing answers the question people came with.
- **All signature moves at once.** One or two.
- **Lime as a reflex.** Green, mostly lime, leads 44 references, and it is still only right when the product
  allows it.
- **So quiet that it is empty.** Cutting text is half of the work. The other half is making the loud thing worth
  looking at.

## Review in five minutes

1. Blur the screenshot or step back three metres. Name the loud thing. If you need a second, note "hierarchy".
2. Count font weights, text sizes, greys, accent jobs and shape families. More than 3, 5, 3, 3 and 1 is a finding;
   the loud line of a bold or playful style may bring a fourth weight, and 12 as the rare smallest size is a sixth.
3. Compare the space inside and between blocks.
4. Read all words aloud. Mark every line that explains the interface instead of the subject.
5. Check contrast of the palest text and the focus outline with the keyboard.
6. Ask whether the screen could belong to a competitor.

Report the finding, its place and the repair from this file. Do not restyle beyond what was asked.
