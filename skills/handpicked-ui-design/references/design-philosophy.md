# Design philosophy

Read this when two rules pull apart or a case is new. It explains the taste behind the rules, sorts it by
certainty, and records how each conflict in the references was settled. Tags (S, C, O, D, B) are defined in
`SKILL.md`; shares count every designer once and come from `evidence.md`.

- [The identity](#the-identity)
- [Principles and their reasons](#principles-and-their-reasons)
- [Strong, context-dependent, uncertain](#strong-context-dependent-uncertain)
- [Conflicts and rulings](#conflicts-and-rulings)
- [Treat with caution](#treat-with-caution)

## The identity

A quiet room with one loud object in it.

The room is calm because little in it asks for attention: off-white or near-black ground, soft blocks that
differ from it by one step of tone, one typeface at regular weight, greys that stay grey. The object is
loud because it is allowed to be: a balance at 48 px beside labels at 13, a tooth in the middle of a clinic
screen, a receipt that runs through a whole website, a jet that pulls the visitor from scene to scene.

What the 130 chosen interfaces share is not a look but a **distribution of attention**. A pastel wallet and
a black trading desk have nothing in common in colour or shape. Both give one thing the stage, both let
size do the work instead of weight, both spend colour only where it says something, and both would survive
with their decoration removed.

It is **tactile rather than flat or glossy**. Shapes nest into each other with an even rim, as if they
were machined: a disc in a pill, a tile in a strip, a card in a tray. Charts are made of parts you could
pick up. That is where the pleasure sits, not in shadows or effects.

It is **specific**. Real amounts, real names, objects that belong to the subject. A generic interface could
be relabelled for another product by lunchtime. These could not.

It is not neutral corporate, not uniformly friendly, not decorated, not dense for its own sake.

## Principles and their reasons

| Principle | Why it holds | How it goes wrong |
|---|---|---|
| **One loud thing** | People decide where to look in a moment. One answer beats four suggestions. | Four KPI cards of one size. A hero with headline, badge, illustration and two buttons at equal strength. |
| **Size speaks, weight stays quiet** | A thin 48 px figure reads as confident, a bold 28 px one as shouting. Size leaves room for only one winner; weight invites many. | Semibold everywhere, so nothing is emphasised. |
| **Black commits, colour means** | If the accent is not spent on buttons, it is free to carry information: this is chosen, this is up, this is the AI. | Every button in brand colour, so the coloured status next to it says nothing. |
| **Blocks, not boxes** | A tone step groups without drawing a line. Fewer lines, less noise. | An outline, a shadow and a tint on the same card. |
| **Tight outside, roomy inside** | Close blocks read as one instrument; space inside gives each its calm. | Wide gutters around cramped cards, the usual default. |
| **Shapes nest** | An even rim makes parts look fitted, which reads as care. | A 12 px radius inside a 12 px radius: corners that do not follow each other. |
| **Content brings the colour** | Colour taken from the product looks inevitable. Colour taken from a palette site looks applied. | A pleasant scheme that three other products could wear. |
| **Data is an object** | A chart the reader remembers is a chart the reader reads. | Default bars, a legend at the side, eight equal colours. |
| **Words carry facts** | "Pay $11.60" answers the question a tooltip would have to explain. | "Submit", with helper text underneath. |
| **One surprise** | A single unexpected move makes a page someone's. Several make it nobody's. | Tilted cards, gradient text, glass and grain on one screen. |

## Strong, context-dependent, uncertain

### Strong: central to the taste

Present with most designers in every context.

- One element clearly dominates (96 %, probably a little high, see `evidence.md`). Realistic, specific data is the
  content (97 %).
- No clear shadows (94 %: half of them none at all, half barely visible). Few hairlines (79 %).
- Pictures and interface share one palette (89 %).
- Large text is set tight (85 % where it can be judged) and starts at the left (78 %).
- Units and cents are quieter than the figure (77 %). Large figures are light to medium in weight (69 %).
- At most one accent leads (76 %).
- Light ground is off-white rather than pure white (75 %), and most interfaces are light (66 %).
- Outline icons (73 %).
- More padding inside blocks than gap between them (70 %).

### Context-dependent: strong in one place, wrong in another

| Trait | Holds in | Does not hold in |
|---|---|---|
| Neutral committing button | light ground 73 %, photo or colour ground 73 % | near-black ground 26 %; light shops: none of four |
| Radius of 16 or more on blocks | phone 90 %, desktop 71 %, landing pages 66 % | shops 33 %, technical style 35 % |
| Cards that part by tone | desktop 81 %, phone 70 % | landing pages 28 %: they mostly have no cards |
| A faint edge around cards, mostly on top of the tone step | desktop 64 %, dark ground 63 % | phone 38 % |
| Full pills and circles | phone 70 %; travel, food, health, logistics | shops 31 %, landing pages 43 % |
| Square corners | landing pages, brand sites, some shops | phone apps: one of 64 |
| One type family | desktop 81 %, phone 74 % | landing pages 41 %, shops 25 %: a second voice is welcome |
| A large figure somewhere on the screen | desktop 71 %, phone 66 % | landing pages 27 % |
| A figure as the loudest thing | phone 38 % | desktop 21 %, as often as a chart; landing pages 0 %: there an object or a line leads |
| Low density | landing pages 86 %, shops 75 % | desktop 12 %: work screens are medium |
| A device in the headline (two tones, object, full stop) | landing pages 90 % | desktop 10 % |
| A light, wash or texture behind the content | photo or colour ground 74 %, landing pages 68 %; AI products 80 % | logistics none of 4, food 2 of 8 |
| One card of the set inverted or coloured | desktop 58 % | phone 30 % |
| Dark ground | landing pages of AI products, three of ten finance products | travel, insurance, HR, logistics, education: none |
| A floating tab bar | phone apps 66 % | desktop |

### Options: liked, never required

A near-black block in a light interface (39 %), glass somewhere (39 %, mostly on dark or photo ground), a
disc set into a pill (34 %), one broken outline such as a notch or a tab (32 %), a soft glow from an edge
(23 %), a four-point star as the sign for AI (22 of the 31 designers whose product has AI). On landing pages only: a
headline that ends in a full stop (39 %), changes tone (33 %) or holds an object (27 %). On desktop only: the subject
standing in the open with carded details around it (6 designers).

### Weak or uncertain: do not treat these as preferences

Seen rarely, or by too few designers to tell taste from accident: hatching as a meaning (7 references),
smooth superellipse corners (7), cut corners (2), monospace as a second voice (10), mascots (7),
handwriting (2), one flat colour per item (11), a dark brand hue in place of black (15), grain (9), yellow
as the lead (6). Each can be the right idea for one product. None is a house style.

## Conflicts and rulings

The references contradict each other, and in places they contradict the house rules. A conflict
is settled by context where the counts show one, by the house rule where one exists, and is never
averaged.

| # | The conflict | What the evidence says | Ruling |
|---|---|---|---|
| 1 | Neutral or coloured main button | 70 neutral, 43 coloured. Split by ground it is clear: light 73 % neutral, near-black 68 % coloured | Ground decides. Light: near-black button. Dark: accent button. Photo or colour: solid black or white |
| 2 | Light shops use coloured buttons | All four light shops colour the buy button, each in a tone taken from the product | In a shop the buy button may take the product's own strong colour. Elsewhere on light, no |
| 3 | Pills or square corners | Pills rule apps; square corners appear in 13 references, nearly all landing pages, brand sites and shops | One shape family per product, chosen by the style. Apps are round unless the style says otherwise (technical, brutalist); landing pages and shops may choose square, for controls and pictures alike. Never mix by accident |
| 4 | Large radii and pills, against the house rule on excess rounding (B) | 81 % of card radii are 16 or more | Rounding follows a system: radius falls with size, nested corners follow each other, rows and cells stay square, data marks follow their chart form. A shape that is round for no reason goes |
| 5 | Taglines, small labels and helper text, against the house rule to cut them (B) | A sentence under the headline appears in 69 %, a small label above it in 52 % of landing pages | The house rule wins. No small label above headlines. A sentence under a headline only when it states a fact the visitor needs to act and the headline cannot hold. No helper text; errors and legal facts are not helper text |
| 6 | Bold or quiet headlines | 37 % set their largest text semibold to heavy: sporty, playful and poster-like products | Quiet by default. Bold when the product's character is loud, and then only the loud thing |
| 7 | Unlabelled tab bars | 58 % of phone tab bars leave some tabs without a name; unlabelled icons are flagged as a weakness in 36 references | Show the name of the active tab at least, and of all tabs when an icon is not obvious. Every tab has a spoken name |
| 8 | Pale grey text | The look depends on quiet text, but it reaches 4.5 : 1 in only 67 of 119 measured cases | Keep it quiet through size and weight, not through failing contrast. Use `--ink-2` and `--ink-3`, which pass |
| 9 | White text on orange | Of 30 orange-led references, 16 put white text on the accent, at about 3 : 1 | Near-black text on orange, or a darker orange. White only on accents that reach 4.5 : 1 |
| 10 | Which accent? | Green, mostly lime, leads 35 references, orange 31, blue 16, yellow 6 | The product decides. Lime and orange are common in the references, so they need a reason in the product |
| 11 | One accent or several | 24 % use more, usually a closed set of pastels for categories in friendly phone apps | One accent for the interface. A second set of colours only for categories in content, fixed and small |
| 12 | Glass or flat | No glass on 64 % of light references; some on 57 % of dark ones | Glass only where something lies behind it: over photos, washes, or scrolling content under a dock. On plain ground it is an ornament |
| 13 | Edges around cards or none | 47 % use hairlines around or between cards (desktop 64 %, phone 38 %), most of them together with a tone step; only two references rely on the line alone | Tone first, and the edge as a faint second cue: usual on desktop and on dark ground, rarely needed on phones |
| 14 | Cards or no cards | Work screens are built from blocks, landing pages mostly are not | Work screens: blocks. Landing pages: no card grids; a claim and one piece of evidence per section |
| 15 | Centre or left in a hero | Landing pages: 17 left, 13 centred, 3 split around an object | Left when text explains, centred for one short statement, split when an object stands between the two halves |
| 16 | Main button on a dark landing page | Split and too few to settle it: of eight dark pages five use the accent and three white; two more pages use white in their dark scenes | The skill's own choice (D): white, so that the accent belongs to the scene. The accent when it appears nowhere else in the view |
| 17 | A number, a chart or the subject as the loud thing | Figures lead two of ten desktop screens, charts two, pictures or models of the subject three | The product decides. Three recipes in `directions/kind/dashboard.md`, none of them the standard |
| 18 | Blocks on the ground, or one white panel in a frame | Most desktop tools set white blocks on off-white; three put one white panel with edged blocks into an off-white frame | Blocks for overviews, frame and panel for documents, tables and records |

## Treat with caution

Recurring in the references and still not worth copying: text under 12, icons without a name, targets
under 44 on phones, one accent with five meanings, two buttons of equal strength for the main step, light
text over busy photos, sample data that contradicts itself, motion that delays the first use. They are
listed with repairs in `anti-patterns.md`.
