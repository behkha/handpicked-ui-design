---
name: handpicked-ui-design
description: Open this first whenever the result is something people see on a screen - a page, dashboard, overview, settings, form, table, component or app, in HTML, CSS, React, Vue, SwiftUI, Compose or anything else - before the first line is written, however small the request. A request that lists what to show still leaves open how it looks, and this decides it - what comes first, layout, type, colour, spacing and tokens, as buildable rules learned from 213 hand-picked interfaces, with separate directions for 15 kinds of product, 7 platforms and 15 styles. Use it too for "make it look better", "this looks generic" and design reviews. Load it as well when another skill does a part of the work, such as dataviz for the charts of a dashboard or frontend-design for the process. Not for work without an interface.
license: MIT
metadata:
  version: "5.0.0"
---

# Handpicked

**Quiet surfaces, one loud thing.** The ground is off-white or near-black. Soft blocks sit close together with plenty of
room inside them, parted by tone before lines and never by clear shadows. Black commits, and one vivid colour has a job. One
figure, chart, object, picture or sentence dominates each view; everything else stays small, regular and grey. Colour comes
from the content. Data is drawn like an object, not like a default chart.

Before any mock-up or code, quick ones included:

1. If the user's or the project's rules name a design skill for this surface, such as `impeccable` for app screens, load it
   too. It runs the work, this one sets the look. Otherwise go on with this skill alone.
2. Answer the [three questions](#three-questions) and **open the file of every answer.** From this page alone the result is
   tidy but looks like a template.
3. Load [assets/tokens.css](assets/tokens.css). It holds values, not parts: **the classes `.block`, `.tray`, `.commit`,
   `.switch`, `.bars` and `.wheel` stand in [components](references/components.md),** copy those you need. Read the other
   references when you reach their part (map at the end).

## Three questions

They are independent: no answer to one excludes an answer to another. A finance dashboard can be a Mac app, a landing page
can be editorial or playful, a productivity app can run on a phone and a Mac.

| | Question | Take | It decides |
|---|---|---|---|
| **Kind** | What do people come to do? | one or two, the reason they come first | structure, density, what is loud, where the main action sits |
| **Platform** | Where does it run? | every one it ships on | navigation, sizes, input, system parts, what floats |
| **Style** | How should it look? | one; a second may lend one touch | ground, colour, type voice, shape, depth, pictures |

Take the answers from the request, then from the project's own design, then from the content. Ask only when two answers
would lead to different designs and nothing decides between them. A phone app without a named platform is an iPhone app (D). **No style named:** an existing product keeps the one it
has. A new one takes the default style named in the file of the kind that gives the structure; where that file says "none",
find the object or the product first and take the style that carries it. If two styles would, go by what is loud (D). A photo
or a scene: cinematic. One product standing free: luxury, or bold_graphic when its
colour is loud. A creature: playful. A giant word: bold_graphic. Something that
glows: futuristic. A figure or a card: soft, or technical when a machine measured it.

**How they fit together**

- **The kind settles what is loud, the platform sets the limits, the style chooses inside them.** A natural finance app for
  the watch: the figure is loud (kind), the ground is black and there is one block (platform), so the warmth lives in the
  hue and in the words (style).
- **Two kinds:** the one that names the screen (dashboard, landing page, brand, admin panel, web app, data app) gives the
  structure, the one that names the subject (finance, tracking, booking …) gives the parts and their manners. With dashboard
  and web app the first arranges its page, the second the frame around it. Never blend a landing page and its app into a
  middle: they may look different, and should. **Two platforms:** design the one that carries the main task, then
  [decide the others again](references/layouts.md#more-than-one-platform).
- **Where two files give different values** for the same thing, the axis that decides it wins (table above): the weight and
  size of type from the style, the height of a button from the platform, the order of blocks from the kind.
- Rules tagged S and B hold in every direction. A direction may bend rules tagged C and O, and says so where it does.
- "88 % against 42 %" in a direction means: this trait here, against others in the collection. For a kind these are the
  other designs on the same device, and for work on a wide screen that is mostly websites and shops; for a platform other
  products or sites; for a style other designs on the same surface. Follow it like a C.
- **How much a direction knows** stands in its first lines, with the four styles or kinds it was seen with most often.
  "Thin" means few references or none that agree, "conventions only" means none at all. Use it all the same, say so in your report, and ask for a few
  examples the user likes when much depends on it. The same goes for a pair of directions that never
  met in the collection; [evidence](references/evidence.md#directions-what-was-seen-together) shows all that did.

| Asked for | Kind | Platform | Style | What follows |
|---|---|---|---|---|
| a SaaS dashboard in the browser | dashboard, web_app | desktop_web | not named: soft | one lead block and one list of decisions inside a sidebar workspace; one near-black button at the right end of the title row |
| a finance dashboard as a Mac app | finance, dashboard | macos | named: technical | the balance is loud; source list, toolbar, menus and compact text come from the Mac; hairlines instead of cards |
| a landing page | landing_page | desktop_web, mobile_web | the one that carries its object | one composition on the wide page, decided again for the phone |
| a planner for iPhone and Mac | productivity | ios, macos | named: minimal | the task at hand is loud on both; dock and sheets on the phone, sidebar and keys on the Mac |

### Kinds

| Value | It is | References by designers |
|---|---|---|
| [dashboard](directions/kind/dashboard.md) | People see how things stand at a glance. | **53** by 44 |
| [landing_page](directions/kind/landing_page.md) | Visitors understand an offer and start. | **82** by 48 |
| [admin_panel](directions/kind/admin_panel.md) | Staff run an operation: they manage records of many people, orders, goods or rights. | **10** by 8 |
| [social_community](directions/kind/social_community.md) | People meet people. | 5 by 4, thin |
| [web_app](directions/kind/web_app.md) | People work for a while inside one tool in the browser: a SaaS workspace, an editor, a board, a player. | **25** by 21 |
| [ecommerce](directions/kind/ecommerce.md) | People choose and buy goods, food included. | **37** by 28 |
| [data_app](directions/kind/data_app.md) | People explore or watch data; the chart, table or map is the work itself. | **7** by 7 |
| [content_editorial](directions/kind/content_editorial.md) | People read, watch, listen or learn. | **10** by 10 |
| [finance](directions/kind/finance.md) | People hold, move, grow or insure their own money and things. | **31** by 24 |
| [tracker](directions/kind/tracker.md) | People log and follow themselves: body, food, mood, sport, habits. | **18** by 17 |
| [booking_service](directions/kind/booking_service.md) | People find a service, book it and follow it. | 20 by 15, thin |
| [productivity](directions/kind/productivity.md) | People plan and do: tasks, calendar, notes, focus, meetings, documents. | **13** by 12 |
| [ai_assistant](directions/kind/ai_assistant.md) | People ask, and get an answer or finished work back. | **10** by 9 |
| [device_utility](directions/kind/device_utility.md) | People control or check one thing: a connection, a device, a sensor, a scan. | **7** by 7 |
| [brand](directions/kind/brand.md) | Someone shows who they are. | **12** by 11 |

### Platforms

| Value | It is | References by designers |
|---|---|---|
| [desktop_web](directions/platform/desktop_web.md) | A browser on a computer. | **120** by 71 |
| [mobile_web](directions/platform/mobile_web.md) | A browser on a phone. | 19 by 18, thin |
| [ios](directions/platform/ios.md) | An iPhone app. | **91** by 63 |
| [android](directions/platform/android.md) | An Android phone app. | nothing, conventions only |
| [macos](directions/platform/macos.md) | A native Mac app. | 1 by 1, thin |
| [windows](directions/platform/windows.md) | A native Windows app. | nothing, conventions only |
| [watchos](directions/platform/watchos.md) | An Apple Watch app, widget or complication. | 1 by 1, thin |

### Styles

| Value | It is | References by designers |
|---|---|---|
| [minimal](directions/style/minimal.md) | As little as the job allows; space and type do the work. | 15 by 15, thin |
| [editorial](directions/style/editorial.md) | It looks typeset, like a magazine or a book. | **18** by 14 |
| [luxury](directions/style/luxury.md) | Restraint that signals price. | **15** by 9 |
| [brutalist](directions/style/brutalist.md) | Raw structure on show. | nothing, conventions only |
| [playful](directions/style/playful.md) | It wants to make people smile. | **38** by 31 |
| [futuristic](directions/style/futuristic.md) | Tomorrow's machine. | **21** by 17 |
| [corporate](directions/style/corporate.md) | Sober and institutional: trust before charm. | 6 by 4, thin |
| [experimental](directions/style/experimental.md) | It breaks a convention of interfaces on purpose. | 12 by 11, thin |
| [glassmorphism](directions/style/glassmorphism.md) | See-through, blurred panels over a photo or a gradient are the main material. | **14** by 11 |
| [material](directions/style/material.md) | It follows Google's Material Design. | nothing, conventions only |
| [soft](directions/style/soft.md) | Rounded, gentle and calm; shapes nest into each other. On light ground or on dark. | **91** by 69 |
| [cinematic](directions/style/cinematic.md) | A photo, a film still or a 3D scene fills the view and sets its light. | **54** by 27 |
| [technical](directions/style/technical.md) | It feels like an instrument. | **32** by 23 |
| [bold_graphic](directions/style/bold_graphic.md) | Poster thinking. | **50** by 41 |
| [natural](directions/style/natural.md) | Earth, paper, plants, skin, craft. | **14** by 13 |

## Tags

Each rule carries a tag that says how firmly it is known, so you know what you may bend:

| Tag | Meaning | You may |
|---|---|---|
| **S** | strong: most designers in the collection, in every context | break it only when told to |
| **C** | depends on context: strong in one place, not in another | follow it there |
| **O** | option: recurs often enough to be liked, not expected | use it when it serves the screen |
| **W** | weak: seen a few times, by few designers | use it only when the product itself asks for it |
| **D** | recommended default: the references show little or nothing | replace it if the project knows better |
| **B** | house rule: set by hand, not counted | never break it for looks. The user outranks it; the project's design system does too, except on accessibility |

A percentage is the share of designers, one vote each. A tag can hold in one place only: "O on landing pages".

## What outranks what

1. What the user says now, then what the user's or the project's written rules say.
2. The project's own design system, components and brand. Map them to the roles used here; do not replace them unasked.
3. The house rules (B). The main ones:
   - No taglines, helper text or secondary labels. If a screen needs them to make sense, fix the layout.
   - No predictable card grids, arbitrary gradients, excess rounding or ornaments without a purpose.
   - Contrast, keyboard use, visible focus, target size, reduced motion and recovery from errors come before looks, the project's own
     included. Fix or drop what fails in what you build; report what already fails.
   - Real product words and data, never lorem ipsum. Correct text direction, right-to-left included.
   - Keep what already works.

   How this skill reads the first rule: the name of a figure, a field or a column is content, and so are errors, prices,
   conditions and legal facts. A sentence under a landing headline is content only when nothing else in view says what the
   product is. Whatever explains, introduces or repeats goes. When a line is doubtful, cut it.
4. The rest of this skill: the core on this page, then the directions.
5. Other design skills and your own habits. Where such a skill would pick a look, this one does.

If the user's or the project's rules ask for options and an approval before UI code, this skill supplies the direction for
those options. It does not replace the approval.

## The run

1. **Read what exists:** tokens, components, real data, real strings, pictures. Reuse before you add.
2. **Answer the three questions** and read those files. Choose a composition or recipe from the file of the kind, by name.
   On the web and on the desktop light is the default (60 % of the collection); dark needs a reason:
   trading, media, a page for an AI tool, a page that stands on a dark picture, a dark room, the user's wish. The assistant itself
   is light. **On a phone neither is the default** (house rule;  33 % are dark, trackers and
   shop apps about half the time): decide each time by the content, and say in your report what decided it.
3. **Decide the loud thing.** Write one line before any code: *"First they see ___. Then ___. The rest is quiet."* If you
   cannot fill it in, the content is not understood yet. If you want to name two things, the screen is two screens or one of
   them is second. Settings and plain lists have no loud thing: keep them even and write down what must be found quickly
   instead.
4. **Find the colour in the content:** the product, its photos, its brand, or the thing its name or its work is about: the
   cardboard of the parcels, the bird the product is named after (D). Best when that thing is also drawn on the screen,
   plainly enough to be named without a label, and shows a value or a state there. If the content is a set of colourful things (goods, photos, art), or if the subject has no
   colour while the states already need red, amber and green, the interface takes none: `data-accent="none"`. Only without any of these, take an accent from
   [design-tokens](references/design-tokens.md). A brand colour stays: if it looks like a status here, change how the status
   is shown. An accent you picked yourself has to pass two tests (D): would you have picked it for another product too, with
   another story to justify it? And can it be told apart at a glance from the status colours on this screen (late, waiting,
   failed)? If it fails one, choose again. Then list the accent's jobs, two or three at most.
5. **Set the tokens.** Start from [assets/tokens.css](assets/tokens.css), or map the project's names to its roles. Load the
   font with every weight from 400 to 600, and the loud one of your style: the loud line takes `--weight-loud`, 450 unless
   the style says otherwise.
6. **Choose one or two signature moves** from the list below. Each reference has one or two; a screen with five has none.
   What the kind, the platform or the style asks for anyway (the amount on a pay button, the dock, a colour per item in the
   playful style) does not count, though it is listed.
7. **If an approval is required, stop here.** Show as many directions as the decision needs, as mock-ups, and run steps 2 to
   6 once for each. They differ in structure, such as the loud thing, the composition or the style, never only in colour.
   Give the name of the composition behind each one, mark one as recommended, and wait.
8. **Build:** frame, loud thing, main action, then the rest.
9. **Look at it** at the sizes it ships, run the check at the end of this file, fix, look again.

## Core rules

1. **One thing dominates** (S 95 %). It need not be a number. A large figure is in view on
   74 % of the desktop and 64 % of the phone screens, but it is the loudest
   thing on only 20 % and 33 %. Otherwise the subject's picture leads there, or
   one card; a chart does so on desktop (17 %), on phones at most on a screen of statistics (W). The
   median jump from the largest type to body size is 2.9 : 1 on phones, 3.4 : 1 on
   desktop and 6 : 1 on landing pages, and more where type is the loud thing. Most generic screens
   fail here: four things at the same medium size.
2. **Size makes the hierarchy, weight stays quiet** (C 54 %: desktop 70 %,
   phones and landing pages about half; large figures S 63 %). Where the counts are even, this decides: **loud only when it fits.** Large figures and headlines in regular to medium (400–500). Block titles 500–600.
   Bold only as the voice of a sporty, playful or poster-like product, and then for the loud thing alone.
3. **Black commits, colour means.** On light ground the button that changes something has no colour
   (C 73 %; 53 % of all are dark): make it near-black. The accent marks the choice, the
   data, the status or the AI. On near-black ground it turns around: the accent commits (C 58 %);
   without an accent white does (D). On a photo or a colour the button has no colour either
   (C 72 %): solid black or white. Two exceptions: a shop may colour the buy button on light ground, and
   a dark landing page commits in white (D: the few there are split), so that the accent belongs to the scene. Actions
   repeated in rows stay quiet, white or outlined.
4. **One accent, two or three jobs** (S 79 % have one at most). If it marks gain, selection, links
   and AI at once, the main action drowns. Text on lime, yellow, orange, green and pink is near-black. **None is an equal
   choice** where goods, photos or art bring the colour (house rule;  19 % in all, web shops
   43 %): then the interface stays black, white and grey.
5. **Separate by tone first** (C: desktop 78 %, phone 66 %). White
   on off-white, or one grey step on black. A faint edge is a good second cue, above all on desktop (67 %) and on dark ground. No clear shadows (S 88 %): at most a barely visible lift on a
   chosen segment or a floating bar. Drawn or photographed objects keep their own light and shadow (D).
6. **Tight outside, roomy inside** (S 66 %). Padding is 1.25 to 2 × the gap between blocks:
   16 against 12 on phones, 24 against 14 on desktop. Parts of one object sit 4 apart. Generic layouts do the opposite.
7. **Round by size, nest by rule.** Blocks 24 (C 79 % have 16 or more; shops and the technical style
   go their own way), inner tiles 16, small parts 12 to 8, controls full. A shape set into another, such as a disc in a
   pill, keeps the same thin rim on all sides (C: phones 81 %, desktop 81 %, landing
   pages 54 %) and takes the outer radius minus that rim.
8. **Off-white, not white** (S 72 % of light grounds), and tint greys towards the ground.
9. **Pictures and interface share one palette** (S 85 %). Take the colours from the picture, or choose
   and grade pictures to match.
10. **Figures lead, units whisper** (C 56 %: phones 66 %, desktop
    67 %). There cents, units and currency are smaller or greyer than the figure. On landing pages
    (22 %) and in web shops (29 %) figure and price mostly stand in one
    size. A loud figure takes proportional digits (D); tabular ones are for columns.
11. **Words carry facts** (S 96 % show real, specific data). Buttons name the object or the amount (O): "Pay
    $11.60", "Start 25 min of focus". Filters carry counts: "Inbox 3". Two facts on one line part by place or by a quieter
    tone. A middle dot between them ("Van 07 · 42 min late") is an option on dense desktop screens
    (O: 44 % there, phones 28 %) and nearly gone from the newest references.
12. **Left edge where people work** (C 84 % on phones, 89 % on
    desktop, 54 % in shops). Headlines, labels and figures start on one shared left line; tools and
    values sit right. A view that says one short thing may centre it or split it around its object. That is usual on landing
    pages (43 % start left) and on a photo or strong colour
    (39 %). Text that explains stays left.
13. **Outline icons** of one weight (S 62 %), 20–22 (24 on Android), in a plain disc when they can be pressed.
14. **One light to a view, if any** (O). A glow or wash lies behind or beside the loud thing and means something (heat,
    status, the product's own light). Further down the page the same light may return (W, 6 designers),
    never one of another colour.

## Signature moves: choose one or two

| Move | How | Fits | Seen | Tag |
|---|---|---|---|---|
| **The odd one out** | in a set of equal cards, one is near-black or in the accent; same size | dashboards, planners | 47 refs, desktop 64 % | C on desktop |
| **Subject in the open** | the thing the work is about stands on the page without a card; details sit in cards around it, a thin line may join a point to its data | dashboards with one clear subject | 5 desktop refs | W |
| **Dark dock** | a near-black floating pill as tab bar in a light app; every place has its name, the active one sits in a light or accent pill | phone apps; it is a control, so it does not count as the view's one near-black block (D) | 15 refs | O |
| **Disc in a pill** | an icon disc set into a longer pill with an even 4–8 rim | main action, search, active tab | 58 refs | O |
| **Chart as object** | capsules in pale tracks, ticks, dots or separate rounded pieces, with one part lit. The lit part is the strongest mark (D): on light ground light it in ink when the accent is as pale as lime or yellow, and pale the other bars when it is a middle tone | work screens | 62 % of charts light one part | O; one part lit is S |
| **Amount in the button** | the label states what will happen and how much | wherever something is paid, sent or started for a time | 16 refs | W |
| **Corner disc** | an arrow in a disc in the same corner of every card that opens | sets of cards, on phones and work screens | 15 refs | W |
| **Deck, wheel or rail** | the items of a set lie as one thing you can turn, fan or slide; one stands level, sharp and whole and carries the words, the others tilt, shrink or darken with their distance. [How to build it](references/components.md#decks-wheels-and-rails) | small sets: works, covers, services, cards, about ten goods | 22 refs | O |
| **One broken outline** | a single notch, tab or bulge, which best holds something (D): a logo, a handle, a rating. Or one control on the seam of two blocks, cut free by a rim in the ground's colour (W, 5 designers) | photo heroes, sheets, tickets | 60 refs | O |
| **The picture runs out** | a photo ends in mist, blur, black or the card's own tone, and the text stands there; no panel, no gradient laid over it | heroes, profiles, media | 14 designers | W |
| **Leaving the frame** | a cut-out person or product crosses the edge of its block, or the line between two grounds | shops, landing pages, phone apps | 10 refs out of a block, 5 across two grounds | W |
| **The brand's own shape** | the outline of the logo or of the product comes back as a working part: the marker on a route, a letter, the corner of a button, the window of a picture | products with a sign or a form of their own | 8 refs with the sign, 5 with the product | W |
| **Two voices** | the headline ends in a quieter tone, or one word in an italic serif or the accent | landing pages | 41 refs | O there, else W |
| **Object in the line** | a small picture or control stands inside the headline like a word | landing pages | 26 refs | O there, else W |
| **A colour of its own** | in a small, fixed set each item has one flat colour, as the ground of its row, its scene or one card at a time; never the whole set in one grid of equal cards (B); ink on pale ones, white on deep ones; buttons repeated in rows stay quiet, as in core rule 3 | sites and apps that show a set: helpers, works, habits, moods | 28 refs | W |
| **Hatching** | diagonal stripes mean unused, past or planned, and nothing else | bars, timelines | 9 refs | W |

## Sizes at a glance

| | Phone (402 pt) | Desktop work (1440 px) | Landing page (1440 px) |
|---|---|---|---|
| Page margin | 20 | 24 | 56–64 |
| Gap between blocks / padding inside | 12 / 16 | 14 / 24 | 14 / 24 |
| Loud figure or headline | 45 | 48–60 | 88–128, line height 1.0 |
| Title / body / label | 24 / 16 / 13 | 24 / 15 / 13 | 44, once up to 64 / 17 / 14 |
| Block radius | 24 | 24 | 20–28, or 0 |
| Main button / field / icon disc | 56, full width at the foot; a creating one is the disc by the dock / 52 / 48 | 44 / 44 / 40 | 52 |
| Navigation | floating dock 60–70 | sidebar about 240, rows 38–40 | plain links, one action |

Native windows, Android and the watch have sizes of their own, in the file of the platform. Shops have their own type column
in [typography](references/typography.md) and corners taken from the product, 0–12 or 28; margins are 48 to 56, controls
those of a landing page. The picture is the loud thing there and the price stays at 32–56 (class `price`). 12 is the smallest text
(D: the references go to 11, and it is a weakness there); 11 in a native Mac window.

## Components in one line

Details, states and code: [components](references/components.md).

- **Main button:** full pill, no shadow, label at body size in 500 (16 on phones, 15 on desktop, 17 on landing pages). One
  per view.
- **Second button:** same height and shape, outlined or white. Third: plain text.
- **Field:** label above, filled or white, edge at 3 : 1 in forms, focus ring in ink.
- **Card:** a block with one title, one figure, graphic or list, one tool at its top right.
- **Tabs and switches:** grey track, 4 rim, active part white or near-black. Counts inside the label.
- **Table:** no zebra, no vertical lines, 52–60 rows, hairline or space between them, figures right-aligned.
- **Status:** tinted pill with a word. Never colour alone.
- **Sheet (phone), dialog (desktop):** radius 32 on top or 24, one question, one main action.
- **Alert:** one tinted band that names the problem and holds its fix.
- **AI:** one four-point star, one sentence with a finding, one button that does it.

## What generic looks like

These came out of test builds by several Claude models. If you see one, stop and decide again. The list is not complete:
whatever you would have given any product is generic too, even when it is missing here.

- Amber yellow (about `#FFC83D`) or lime as the accent, explained afterwards with a lamp, a safety vest or "energy". It is
  right only when the screen shows the thing that has it, or the brand does.
- Cream page, forest green buttons and a rust accent for a product that has nothing to do with them.
- Bold 28 px numbers in a row of four equal outlined cards.
- A small capital label above every section title.
- Outlined cards with radius 8–12, a soft shadow and the same padding as the gap around them.
- Three equal steps, three equal prices with the middle one coloured, a closing banner in the accent that only repeats the
  button.
- Every icon in its own tinted square.

More, with the repair for each: [anti-patterns](references/anti-patterns.md).

## When no rule covers it

1. Ask what keeps one loud thing, uses fewer tones and shapes, and shows the real content more directly.
2. For behaviour (focus, dialogs, validation, gestures), follow the platform. The taste is about looks.
3. Take the plainer option, and name it in your report as decided without evidence.
4. One reference is an idea, not a rule. Do not turn a single screen the user liked into a habit.

## Check before you show it

Look at the rendered screen, not at the code.

- [ ] Squint: is there exactly one loud thing, and is it the one you wrote down?
- [ ] Is anything bold that does not need to be? Any text below 12?
- [ ] Can you name the accent's jobs in three words? Is the main button the clearest thing to press?
- [ ] Cover the gaps with your hand: is the space inside blocks larger than the space between them?
- [ ] Any outline that only repeats what a step in tone already says? Any clear shadow?
- [ ] Read every line of text. Delete each one that explains, introduces or repeats. Does the screen still work?
- [ ] Do figures, dates, names and totals agree with each other across the screen?
- [ ] Contrast 4.5 : 1 for text and 3 : 1 for edges you need to see; focus visible; targets 44 or more on phones; names on
  icon-only buttons.
- [ ] Does it hold with the longest name, an empty list and an error?
- [ ] On every platform it ships on, was the layout decided again, or only squeezed? Would somebody who knows that platform
  notice a foreign part?
- [ ] Does any block enclose empty space only because its neighbour is taller?
- [ ] Could this screen belong to any other product? If yes, the loud thing or its colour is not from the subject.

Then report in a few lines, inside whatever report format the task sets: the three answers, the loud thing, the accent's
jobs, and what you decided without evidence.

## Reference map

| Read | When |
|---|---|
| `directions/kind/`, `directions/platform/`, `directions/style/` | always, one file per answer to the [three questions](#three-questions) |
| [assets/tokens.css](assets/tokens.css) | always, before writing CSS. It covers light, warm, cool and dark pages, near-black blocks, photo grounds, landing pages, three shape families, mock-ups of other platforms, Persian and Arabic, and reduced motion. For native apps copy the values |
| [references/layouts.md](references/layouts.md) | before the first sketch: choosing a structure, maps, settings, forms, more than one platform, right-to-left |
| [references/components.md](references/components.md) | building any component |
| [references/typography.md](references/typography.md) | headlines, figures, font choice |
| [references/design-tokens.md](references/design-tokens.md) | colour, accent choice, depth, motion |
| [references/anti-patterns.md](references/anti-patterns.md) | reviewing, or when something looks generic |
| [references/design-philosophy.md](references/design-philosophy.md) | two rules pull apart, or a case is new |
| [references/evidence.md](references/evidence.md) | doubting a rule |
