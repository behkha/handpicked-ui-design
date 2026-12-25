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

What the 189 chosen interfaces share is not a look but a **distribution of attention**. A pastel wallet and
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

- One element clearly dominates (94 %, probably a little high, see `evidence.md`). Realistic, specific data is the
  content (97 %).
- No clear shadows (88 %: 53 % none at all, 35 % barely visible). Few hairlines (74 %).
- Pictures and interface share one palette (83 %).
- Large figures are light to medium in weight (64 %).
- At most one accent leads (79 %); 19 % have none at all.
- Light ground is off-white rather than pure white (73 %).
- Outline icons (62 %), with a filled one where something is chosen or pressed (27 % mix them).
- More padding inside blocks than gap between them (66 %).

### Context-dependent: strong in one place, wrong in another

| Trait | Holds in | Does not hold in |
|---|---|---|
| Neutral committing button | light ground 74 %; photo or colour under the button 74 % (by page 63 %); all 30 interfaces without an accent | near-black ground 30 %; light shops: four of nine |
| Light to medium in the largest text | desktop 70 %, dark ground 71 % | phone 54 %, landing pages 55 %, shops 43 % |
| Units and cents quieter than the figure | phone 65 %, desktop 62 % | landing pages 28 %, web shops 29 %: figure and price stand in one size |
| Shapes nest with an even rim | desktop 75 %, phone 72 % | landing pages 45 %, shops 33 % |
| Large text set visibly tight | landing pages 57 % | phone 36 % |
| Facts joined by a middle dot | desktop 47 %, though nearly gone from the newest | phone 12 %, landing pages 19 % |
| Radius of 16 or more on blocks | phone 91 %, desktop 70 %, landing pages 62 % | shops 40 %, technical style 36 % |
| Cards that part by tone | desktop 78 %, phone 66 % | landing pages 38 %: they mostly have no cards |
| A faint edge around cards, mostly on top of the tone step | desktop 65 %, dark ground 51 % | phone 35 % |
| Full pills and circles | phone 69 %; travel, food, health, logistics | shops 36 %, landing pages 48 % |
| Square corners | landing pages, brand sites, some shops | phone apps: 0 of 91 |
| One type family | desktop 78 %, phone 71 % | landing pages 45 %, shops 43 %: a second voice is welcome |
| A large figure somewhere on the screen | desktop 74 %, phone 63 % | landing pages 29 % |
| A figure as the loudest thing | phone 33 % | desktop 20 %, as often as a chart; landing pages 0 %: there an object or a line leads |
| Low density | landing pages 89 %, shops 82 % | desktop 13 %: work screens are medium |
| Headlines on the left edge | phone 84 %, desktop 89 %, shops 57 % | landing pages 46 %, photo or colour ground 43 % |
| A device in the headline (two tones, object, full stop) | landing pages 91 % | desktop 19 % |
| A light, wash or texture behind the content | photo or colour ground 61 %, landing pages 60 %; AI products 28 of 44 | logistics none of 5, food 2 of 8 |
| One card of the set inverted or coloured | desktop 66 % | phone 24 % |
| Dark ground | trackers 44 %, the technical style 44 %, a third of the finance products, landing pages of AI products | travel, insurance, HR, logistics, education: none |
| A floating tab bar | phone apps 58 %, most others dock it | desktop |

### Options: liked, never required

A light ground (60 %: the default all the same), a near-black block in a light interface (41 %), glass somewhere (36 %, mostly on dark or photo ground), a
disc set into a pill (31 %), one broken outline such as a notch or a tab (30 %), a soft glow from an edge
(20 %), a four-point star as the sign for AI (26 of the 37 designers whose product has AI), a set of items that lies as a
deck, wheel or rail (17 designers). On landing pages only: a
headline that ends in a full stop (41 %), changes tone (30 %) or holds an object (32 %). On desktop only: the subject
standing in the open with carded details around it (7 designers).

### Weak or uncertain: do not treat these as preferences

Seen rarely, or by too few designers to tell taste from accident: hatching as a meaning (9 references),
smooth superellipse corners (15), cut corners (5), a serif (20)
or monospace (15) as a second voice, mascots (12), handwriting
(3), one flat colour per item (23), a dark brand hue in place of black
(19), grain (11), yellow as the lead (8). Each can be the right idea
for one product. None is a house style.

## Conflicts and rulings

The references contradict each other, and in places they contradict the house rules. A conflict
is settled by context where the counts show one, by the house rule where one exists, and is never
averaged.

| # | The conflict | What the evidence says | Ruling |
|---|---|---|---|
| 1 | Neutral or coloured main button | 99 neutral, 57 coloured. Split by ground it is clear: light 74 % neutral, near-black 59 % coloured. The four dark ones without an accent use a neutral button, one of them cream | Ground decides. Light: near-black button. Dark: accent button; white where there is no accent (D). Photo or colour: solid black or white |
| 2 | Light shops use coloured buttons | Five of nine light shops colour the buy button, each in a tone taken from the product; four stay neutral | In a shop the buy button may take the product's own strong colour. Elsewhere on light, no |
| 3 | Pills or square corners | Pills rule phone apps (69 %). On desktop pills (37 %) and small rounded rectangles (30 %) are about as common, the rest mix both. Square corners appear in 12 references, nearly all landing pages and brand sites | One shape family per product, chosen by the style. Apps are round unless the style says otherwise (technical, brutalist); landing pages and shops may choose square, for controls and pictures alike. Never mix by accident |
| 4 | Large radii and pills, against the house rule on excess rounding (B) | 79 % of card radii are 16 or more | Rounding follows a system: radius falls with size, nested corners follow each other, rows and cells stay square, data marks follow their chart form. A shape that is round for no reason goes |
| 5 | Taglines, small labels and helper text, against the house rule to cut them (B) | A sentence under the headline appears in 44 %, a small label above it in 67 % of landing pages | The house rule wins. No small label above headlines. A sentence under a headline only when nothing else in view says what the product is. No helper text; errors, prices, conditions and legal facts are not helper text |
| 6 | Bold or quiet headlines | 45 % set their largest text semibold to heavy: sporty, playful and poster-like products. The count is nearly even | House rule: loud only when it fits. Quiet by default. Bold when the product's character is loud, and then only the loud thing |
| 7 | Unlabelled tab bars | 65 % of phone tab bars leave some tabs without a name; unlabelled icons are flagged as a weakness in 66 references | Name all tabs; an icon alone only for home, search and the person. Every tab has a spoken name |
| 8 | Pale grey text | The look depends on quiet text, but it reaches 4.5 : 1 in only 87 of 168 measured cases | Keep it quiet through size and weight, not through failing contrast. Use `--ink-2` and `--ink-3`, which pass |
| 9 | White text on orange | Of 37 orange-led references, 19 put white text on the accent, at about 3 : 1 | Near-black text on orange, or a darker orange. White only on accents that reach 4.5 : 1 |
| 10 | Which accent? | Green, mostly lime, leads 40 references, orange 37, blue 24, yellow 8; no hue leads in 42 | The product decides. Lime and orange are common in the references, so they need a reason in the product |
| 11 | One accent, several or none | One in five uses more, usually a closed set of pastels for categories in friendly phone apps. 19 % use none, in web shops 43 %, and it is growing: more than a third of the newest picks | One accent for the interface where data, states or choices need it. None is an equal choice where goods, photos or art bring the colour (house rule). A second set of colours only for categories in content, fixed and small |
| 12 | Glass or flat | No glass on 69 % of light references; some on 51 % of dark ones | Glass only where something lies behind it: over photos, washes, or scrolling content under a dock. On plain ground it is an ornament |
| 13 | Edges around cards or none | 41 % use hairlines around or between cards (desktop 65 %, phone 35 %), most of them together with a tone step; few rely on the line alone | Tone first, and the edge as a faint second cue: usual on desktop and on dark ground, rarely needed on phones |
| 14 | Cards or no cards | Work screens are built from blocks, landing pages mostly are not | Work screens: blocks. Landing pages: no card grids; a claim and one piece of evidence per section |
| 15 | Centre or left in a hero | Landing pages, counted by reference: 24 left, 21 centred, 6 split around an object | Left when text explains, centred for one short statement, split when an object stands between the two halves |
| 16 | Main button on a dark landing page | Split and too few to settle it: of ten dark pages with a button six use the accent and four white; two more pages use white in their dark scenes | The skill's own choice (D): white, so that the accent belongs to the scene. The accent when it appears nowhere else in the view |
| 17 | A number, a chart or the subject as the loud thing | Figures lead 6 of 31 desktop screens, charts 6, pictures or models of the subject nine | The product decides. Three recipes in `directions/kind/dashboard.md`, none of them the standard |
| 18 | Blocks on the ground, or one white panel in a frame | Most desktop tools set white blocks on off-white; three put one white panel with edged blocks into an off-white frame | Blocks for overviews, frame and panel for documents, tables and records |
| 19 | Light or dark on a phone | 33 % of the phone designs are dark, more than half of the newest | House rule: no default. The content decides, and the report names why |

## Treat with caution

Recurring in the references and still not worth copying: text under 12, icons without a name, targets
under 44 on phones, one accent with five meanings, two buttons of equal strength for the main step, light
text over busy photos, sample data that contradicts itself, motion that delays the first use. They are
listed with repairs in `anti-patterns.md`.
