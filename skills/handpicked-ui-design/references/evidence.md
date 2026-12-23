# Evidence

What the rules rest on, how sure they are, and where more references would help. Read it when you doubt a rule. Nobody needs
it to build a screen.

- [Source and method](#source-and-method)
- [The most influential patterns](#the-most-influential-patterns)
- [Directions: what was seen together](#directions-what-was-seen-together)
- [Counts of the core](#counts-of-the-core)
- [Sizes](#sizes)
- [Component coverage](#component-coverage)
- [Confidence by area](#confidence-by-area)
- [Gaps: what to collect next](#gaps-what-to-collect-next)

## Source and method

133 analysed references from 77 designers, picked by one person: 130
interfaces and some identity boards. The analyses are not published: they describe other
people's work, and several of their single rules contradict this skill. This is version 2.0.0. 

- **Every designer counts once.** A share is the mean of the designers' own shares, so nobody's house style wins by volume.
- **What cannot be seen is not counted** for or against. "Refs 35/48" means 48 references show the area. Parts such as a
  search or a table are counted as shown or not shown.
- **Labels were fixed before counting.** Strong: 60 % or more, at least 20 designers, no context below 40 %. Context: 60 %
  or more in one context and at least 25 points less in another. Option: 20 to 60 %. Weak: below 20 %, or fewer than 5
  designers.
- **Directions** are compared with a matched group: a kind with the other work on the same device (on a wide screen mostly
  websites and shops), a platform with other products or sites, a style with other work on the same surface. "Sets it apart"
  means at least 5 designers, at least 25 points of difference and less than 1 % probability of chance; shuffled tags give
  about 3 such traits where the real ones give 66. Some marks of a style are part of its definition (glass in glassmorphism,
  large radii in soft, ruled lines in technical, dark ground in futuristic): they say what the style is, not what was
  discovered.
- **How far the codes were checked.** Colour of the main button and two-tone headlines were traced by hand through the first
  133 analyses. Sampled colours and main sizes were compared with the source text by script: 1,599 of 1,624 agree. Kind,
  platform and style were coded twice, independently: the first kind agreed in 116 of 133, the platforms in 127, the first
  style in 96; every difference was decided one by one. All other codes are one careful reading.
- **One known bias.** For "one element dominates" the coding had no way to say "not visible". Read its share as "nearly always".
- **What it cannot tell.** All references are concept or portfolio shots from one platform (Dribbble). They show what one person likes to look at. They hardly show long forms, errors, settings, dense daily use or real users. Some shares describe that platform as much as that person's taste: large balances in finance apps, for example.
- Sizes are measured on pictures and good to a few percent. Font names, hover, focus and exact timing are mostly unknown.

## The most influential patterns

1. **One element dominates** (96 %), and it is specific: a figure, a chart, a picture or a model of the subject.
2. **Black commits on light, the accent commits on dark.** The largest conflict in the collection disappears once the ground
   is known.
3. **Blocks part by tone and sit close,** with more room inside than between them, and without clear shadows (94 %).
4. **Units, cents and labels whisper** beside large quiet figures (77 % and 69 %).
5. **Pictures and interface share one palette** (89 %): colour comes from the content.
6. **Even rims:** 55 references set a shape into a shape with the same gap all around.

## Directions: what was seen together

Designers per pair. A dot means the pair has never been seen: both halves are known on their own, the combination is yours.

**kind × style**

| | minimal | editorial | luxury | brutalist | playful | futuristic | corporate | experimental | glassmorphism | material | soft | cinematic | technical | bold_graphic | natural |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **dashboard** | 1 | 2 | 1 | · | 2 | 4 | 2 | · | 3 | · | 22 | 1 | 5 | 5 | 2 |
| **landing_page** | 1 | 9 | 1 | · | 8 | 2 | 1 | 2 | 1 | · | 6 | 7 | 5 | 9 | 2 |
| **admin_panel** | 1 | · | · | · | · | · | 1 | · | 1 | · | 4 | · | · | 3 | 1 |
| **social_community** | · | · | · | · | 1 | · | · | · | · | · | 1 | · | · | · | 1 |
| **web_app** | 3 | 1 | 1 | · | 1 | 2 | 1 | 1 | 1 | · | 12 | · | 7 | 2 | 1 |
| **ecommerce** | 2 | 3 | 4 | · | 3 | · | · | · | · | · | 4 | 4 | 2 | 6 | 2 |
| **data_app** | 1 | 2 | · | · | · | 2 | · | · | 1 | · | 1 | · | 3 | 2 | · |
| **content_editorial** | · | · | · | · | 1 | · | · | 1 | · | · | 5 | 1 | 1 | 1 | · |
| **finance** | 1 | 1 | · | · | 3 | 2 | 2 | · | 2 | · | 13 | 1 | 2 | 3 | 3 |
| **tracker** | · | · | · | · | 2 | 2 | · | · | 1 | · | 6 | 1 | · | 2 | 1 |
| **booking_service** | · | · | 1 | · | 2 | · | · | · | 1 | · | 2 | 2 | 1 | 2 | 1 |
| **productivity** | 2 | · | · | · | 2 | · | · | · | · | · | 7 | · | 2 | · | · |
| **ai_assistant** | 1 | · | · | · | 2 | · | · | · | · | · | 8 | 1 | 1 | · | · |
| **device_utility** | · | · | · | · | · | · | · | · | · | · | 3 | · | · | · | 1 |
| **brand** | 1 | 2 | · | · | · | · | · | · | · | · | · | 1 | 2 | 1 | · |

**kind × platform**

| | desktop_web | mobile_web | ios | android | macos | windows | watchos |
|---|---|---|---|---|---|---|---|
| **dashboard** | 17 | · | 16 | · | · | · | · |
| **landing_page** | 24 | 4 | 1 | · | · | · | · |
| **admin_panel** | 5 | · | 3 | · | · | · | · |
| **social_community** | · | · | 2 | · | · | · | · |
| **web_app** | 18 | · | · | · | · | · | · |
| **ecommerce** | 11 | 1 | 7 | · | · | · | · |
| **data_app** | 4 | · | 3 | · | · | · | · |
| **content_editorial** | 2 | · | 4 | · | · | · | · |
| **finance** | 4 | · | 18 | · | · | · | · |
| **tracker** | 1 | · | 7 | · | · | · | · |
| **booking_service** | 2 | · | 6 | · | · | · | · |
| **productivity** | 4 | · | 4 | · | · | · | · |
| **ai_assistant** | 2 | 1 | 7 | · | · | · | · |
| **device_utility** | · | · | 3 | · | · | · | · |
| **brand** | 3 | 2 | · | · | · | · | · |

**style × platform**

| | desktop_web | mobile_web | ios | android | macos | windows | watchos |
|---|---|---|---|---|---|---|---|
| **minimal** | 4 | 1 | 4 | · | · | · | · |
| **editorial** | 10 | 1 | 1 | · | · | · | · |
| **luxury** | 3 | · | 3 | · | · | · | · |
| **brutalist** | · | · | · | · | · | · | · |
| **playful** | 10 | · | 9 | · | · | · | · |
| **futuristic** | 6 | · | 2 | · | · | · | · |
| **corporate** | 2 | · | 2 | · | · | · | · |
| **experimental** | 3 | · | · | · | · | · | · |
| **glassmorphism** | 2 | · | 4 | · | · | · | · |
| **material** | · | · | · | · | · | · | · |
| **soft** | 20 | 1 | 26 | · | · | · | · |
| **cinematic** | 9 | 2 | 5 | · | · | · | · |
| **technical** | 11 | 1 | 2 | · | · | · | · |
| **bold_graphic** | 11 | 2 | 10 | · | · | · | · |
| **natural** | 3 | · | 6 | · | · | · | · |

## Counts of the core

Share per context where at least three designers show the area.

| What | Label | Share | Refs | Designers | phone | desktop | landing | shop | light | dark | colour/photo |
|---|---|---|---|---|---|---|---|---|---|---|---|
| One element clearly dominates the view | Strong | 96 % | 126/130 | 73/76 | 95 % | 95 % | 100 % | 100 % | 94 % | 100 % | 91 % |
| Real, specific product data is the content | Strong | 97 % | 118/121 | 69/71 | 100 % | 100 % | 83 % | 100 % | 96 % | 100 % | 94 % |
| No clear shadow: none, or barely visible | Strong | 94 % | 121/128 | 72/75 | 90 % | 100 % | 95 % | 100 % | 91 % | 100 % | 100 % |
| Pictures share the palette of the interface | Strong | 89 % | 88/98 | 51/56 | 86 % | 100 % | 90 % | 94 % | 85 % | 100 % | 98 % |
| Large text is set tight | Strong | 85 % | 67/77 | 45/52 | 76 % | 92 % | 94 % | 100 % | 89 % | 72 % | 86 % |
| Cards have a radius of 16 or more | Context | 81 % | 87/117 | 62/72 | 90 % | 71 % | 66 % | 33 % | 81 % | 80 % | 88 % |
| Hairlines are few, not a grid of lines | Strong | 79 % | 94/129 | 66/76 | 81 % | 64 % | 73 % | 88 % | 81 % | 60 % | 92 % |
| Headline is left-aligned | Strong | 78 % | 88/125 | 64/75 | 84 % | 90 % | 50 % | 69 % | 80 % | 81 % | 42 % |
| At most one accent leads | Strong | 76 % | 102/130 | 60/76 | 67 % | 76 % | 87 % | 88 % | 67 % | 87 % | 91 % |
| A light ground is off-white, not pure white | Strong | 75 % | 56/73 | 44/57 | 72 % | 87 % | 65 % | 100 % | 73 % | – | – |
| Icons are outline | Strong | 73 % | 95/130 | 60/76 | 65 % | 86 % | 73 % | 81 % | 73 % | 72 % | 64 % |
| Padding inside is at least 1.25 x the gap outside | Strong | 70 % | 45/63 | 35/47 | 64 % | 75 % | 75 % | – | 74 % | 50 % | 50 % |
| Large figures are light to medium in weight | Strong | 69 % | 55/77 | 37/50 | 69 % | 73 % | 86 % | 40 % | 64 % | 73 % | 72 % |
| Unit or cents are smaller or greyer than the figure | Strong | 77 % | 40/51 | 30/38 | 78 % | 83 % | 67 % | 50 % | 70 % | 92 % | 73 % |
| The largest text of any kind is light to medium | Strong | 63 % | 82/130 | 54/76 | 59 % | 76 % | 64 % | 56 % | 51 % | 81 % | 67 % |
| The largest text is at least 2.8 x body size | Strong | 65 % | 83/126 | 53/75 | 51 % | 62 % | 93 % | 100 % | 57 % | 82 % | 71 % |
| The ground is light | Strong | 66 % | 73/130 | 57/76 | 65 % | 71 % | 51 % | 62 % | 93 % | 0 % | 9 % |
| One bar or point is lit, the rest stay quiet | Strong | 65 % | 29/44 | 24/34 | 58 % | 77 % | – | – | 60 % | 79 % | 100 % |
| The committing button is neutral | Context | 60 % | 70/116 | 46/70 | 59 % | 68 % | 58 % | 38 % | 73 % | 26 % | 73 % |
| The accent stays off the committing button | Context | 59 % | 58/101 | 42/66 | 58 % | 67 % | 56 % | 43 % | 71 % | 32 % | 46 % |
| Cards separate by a step in tone | Context | 61 % | 80/129 | 50/75 | 70 % | 81 % | 28 % | 43 % | 60 % | 73 % | 30 % |
| Cards have a faint edge | Context | 47 % | 53/129 | 42/75 | 38 % | 64 % | 43 % | 29 % | 43 % | 63 % | 17 % |
| Controls are full pills and circles | Context | 60 % | 72/130 | 50/76 | 70 % | 52 % | 43 % | 31 % | 59 % | 48 % | 65 % |
| One type family | Context | 64 % | 84/130 | 55/76 | 74 % | 81 % | 41 % | 25 % | 68 % | 63 % | 47 % |
| A large figure is one of the focal elements | Context | 57 % | 78/130 | 50/76 | 66 % | 71 % | 27 % | 62 % | 54 % | 57 % | 55 % |
| A figure is the loudest thing | Option | 22 % | 26/130 | 22/76 | 38 % | 21 % | 0 % | 0 % | 17 % | 28 % | 14 % |
| A chart is the loudest thing | Weak | 3 % | 6/130 | 5/76 | 0 % | 21 % | 0 % | 0 % | 3 % | 6 % | 3 % |
| A model or 3D object is the loudest thing | Weak | 12 % | 17/130 | 14/76 | 5 % | 14 % | 20 % | 19 % | 15 % | 13 % | 11 % |
| The phone tab bar floats | Strong | 63 % | 33/53 | 26/38 | 66 % | – | – | – | 66 % | 75 % | 40 % |
| A light, wash or texture lies behind the content | Context | 52 % | 68/130 | 46/76 | 47 % | 43 % | 68 % | 56 % | 46 % | 52 % | 74 % |
| Density is low | Context | 45 % | 65/130 | 37/76 | 36 % | 12 % | 86 % | 75 % | 45 % | 56 % | 70 % |
| Glass is used somewhere | Option | 39 % | 52/130 | 35/76 | 43 % | 21 % | 50 % | 31 % | 32 % | 57 % | 39 % |
| A small label sits above the headline | Option | 30 % | 29/100 | 23/62 | 14 % | 24 % | 52 % | 40 % | 31 % | 38 % | 19 % |
| A supporting sentence sits under the headline | Strong | 69 % | 75/102 | 46/64 | 75 % | 41 % | 88 % | 79 % | 68 % | 63 % | 88 % |
| A near-black block sits in a light interface | Option | 39 % | 33/84 | 26/60 | 49 % | 50 % | 8 % | 20 % | 37 % | – | – |
| One card of a set is inverted or coloured | Option | 36 % | 33/83 | 26/57 | 30 % | 58 % | 32 % | 25 % | 37 % | 33 % | 39 % |
| A notch, tab or bulge breaks the rectangle | Option | 32 % | 39/130 | 30/76 | 39 % | 10 % | 30 % | 31 % | 30 % | 29 % | 24 % |
| Disc set into a pill | Option | 34 % | 36/130 | 29/76 | 47 % | 26 % | 11 % | 19 % | 34 % | 19 % | 26 % |
| Two-tone headline | Weak | 16 % | 24/130 | 19/76 | 18 % | 0 % | 33 % | 19 % | 17 % | 17 % | 6 % |
| A picture or control stands inside the headline | Weak | 11 % | 13/130 | 12/76 | 9 % | 0 % | 27 % | 6 % | 9 % | 12 % | 17 % |
| The headline ends in a full stop | Weak | 14 % | 16/130 | 14/76 | 7 % | 0 % | 39 % | 12 % | 14 % | 11 % | 29 % |
| Serif as a second voice | Weak | 18 % | 19/130 | 18/76 | 12 % | 2 % | 31 % | 38 % | 16 % | 13 % | 30 % |
| A dark brand hue replaces black | Weak | 12 % | 15/130 | 14/76 | 15 % | 2 % | 12 % | 38 % | 13 % | 6 % | 27 % |
| One flat colour per item | Weak | 11 % | 11/130 | 11/76 | 20 % | 5 % | 1 % | 0 % | 16 % | 0 % | 0 % |
| Hatching in charts and bars | Weak | 9 % | 7/130 | 7/76 | 6 % | 14 % | 0 % | 12 % | 8 % | 6 % | 0 % |
| Monospace as a second voice | Weak | 6 % | 10/130 | 8/76 | 1 % | 12 % | 8 % | 12 % | 6 % | 12 % | 3 % |
| A mascot or character | Weak | 7 % | 7/130 | 7/76 | 4 % | 5 % | 14 % | 0 % | 7 % | 11 % | 5 % |
| Smooth (superellipse) corners | Weak | 5 % | 7/130 | 5/76 | 10 % | 0 % | 0 % | 0 % | 7 % | 0 % | 9 % |
| Script or handwriting | Weak | 1 % | 2/130 | 2/76 | 0 % | 0 % | 0 % | 12 % | 0 % | 0 % | 0 % |
| Cut corners | Weak | 0 % | 2/130 | 2/76 | 0 % | 0 % | 1 % | 0 % | 1 % | 0 % | 0 % |

*One element dominates* says that something leads, not what: the three rows on the loudest thing do. *No clear shadow* joins
references without any (48 %) and with barely visible ones (46 %). *Supporting sentence* is
strong in the references and still overruled by a house rule. *The phone tab bar floats* counts phones that show
a bar. *Even rim* is missing from the table because its absence is rarely recorded.

## Sizes

Phone in pt, the rest in px. Full pills are left out of `radius_control`.

| Size | phone median (middle half), designers | desktop median (middle half), designers | landing median (middle half), designers | shop median (middle half), designers |
|---|---|---|---|---|
| display_size | **45** (31.875–51.5), 41 | **48** (34.25–63.5), 21 | **89** (73.25–127.625), 20 | **102.5** (53–118.5), 8 |
| display_lh | **1.145** (1.0425–1.2), 16 | n=2 | **1** (0.96–1.05), 19 | **0.9575** (0.9–1.0975), 8 |
| title_size | **24** (21.125–26.75), 41 | **22** (18–24.5), 21 | **43.5** (31.5–58.25), 13 | **33** (20.375–80.25), 6 |
| body_size | **15.5** (14.5–16), 41 | **15.5** (13.25–16), 21 | **17** (15.5–18), 19 | **16.25** (14.25–18.625), 8 |
| label_size | **13** (12–14), 41 | **12.5** (11.5–14.125), 21 | **13.75** (12–16), 19 | **13.5** (13–17.0625), 8 |
| min_size | **11** (10–12), 41 | **11** (10–12.625), 21 | **12** (11–15), 20 | **13** (12–14.875), 8 |
| key_number_size | **45** (39–54), 31 | **50** (40–60), 15 | **70** (57–80), 7 | **80** (57.25–97.5), 5 |
| margin_page | **19** (16–21.75), 41 | **24** (18–34.5), 17 | **59** (40–80), 19 | **48** (29.375–64), 8 |
| pad_card | **16** (16–18), 31 | **24** (19.5–28), 17 | **25** (20.75–41), 6 | n=2 |
| gap_cards | **11** (8.75–14.25), 37 | **15** (11.875–18.625), 18 | **13.5** (8–16.75), 9 | **14** (5.75–16), 5 |
| gap_section | **20.75** (13.5–28.75), 14 | **32** (20–36), 9 | **132.5** (52.25–143.25), 8 | n=1 |
| radius_card | **24** (19.5–29.75), 41 | **23** (11.5–34.5), 21 | **20** (9.5–30), 17 | **11** (6–28), 6 |
| radius_control | **12** (7.5–17.5), 9 | **7** (6–15), 9 | **7** (0–12), 11 | **5.5** (1–15.25), 4 |
| radius_image | **26** (16–512), 19 | **20** (15–501.25), 10 | **17** (0–26.5), 12 | **10.5** (2–24.25), 4 |
| icon_size | **21.25** (20–22), 18 | **19** (17–23), 15 | n=1 | **20** (20–22), 3 |
| icon_button | **48.5** (44.5–55.75), 40 | **42.75** (39.25–56.875), 16 | **49.75** (35.25–60.5), 12 | **48** (42–58.5), 5 |
| accent_n | **1** (1–2), 41 | **1** (1–1.5), 21 | **1** (1–1), 21 | **1** (0.625–1), 8 |

## Component coverage

| Part | References that show it | Designers |
|---|---|---|
| Buttons, cards, icon discs | 118, 121, 106 | 72, 73, 67 |
| Navigation in general | 112 | 70 |
| List rows | 95 | 63 |
| Status and badges | 93 | 58 |
| Chips; switches and tabs | 84, 49 | 60, 37 |
| Charts; progress | 69, 53 | 48, 42 |
| Search; other fields | 56, 32 | 38, 26 |
| AI panels | 28 | 25 |
| Tooltips | 27 | 22 |
| Switches, checkboxes, radios | 26 | 25 |
| Sliders, steppers | 25 | 23 |
| Sheets | 23 | 20 |
| Footers | 17 | 13 |
| Dropdown triggers | 15 | 13 |
| Tables | 14 | 13 |
| Calendars | 14 | 12 |
| Alerts | 9 | 9 |
| Sidebars | 10 | 9 |
| Empty, loading, error | 8 | 7 |

Calendars are nearly always strips of seven days, sliders are few (about seven) and most of the 25 are steppers. No
reference shows a month picker, a desktop dialog, an open menu, a toast, a full settings page or a right-to-left layout. Six
show the same product on desktop and phone. Twenty-eight describe motion.

## Confidence by area

| Area | Confidence | Why |
|---|---|---|
| Attention, hierarchy, copy with facts | high | strong in every context |
| Phone apps: geometry, navigation, blocks | high | 64 references, 41 designers, narrow spread |
| Which button colour on which ground | high | clear split, traced by hand for all references |
| Depth, borders, spacing ratio | high for shadows, medium for the ratio | the ratio can be measured in 63 references |
| Dashboards and SaaS | medium | 24 references in several distinct layouts, few real work flows |
| Maps and models | low | 7 references |
| Landing pages | medium | 33 references, but they live from pictures an agent may not have |
| Colour choice | medium | clear on how many and where, open on which hue |
| Typography | medium | character and weights are clear, names mostly unknown |
| Dark ground | medium | 27 references |
| Photo grounds and glass | low | 9 references; their values are defaults |
| Kinds and styles | see the tables above and the first lines of each direction | from more than 30 designers down to none |
| Android, macOS, Windows, watchOS, brutalist, Material | conventions | no reference |
| Tables, sidebars, alerts | low | 14, 10 and 9 references |
| Forms, settings, dialogs, empty and error states, responsive, right-to-left | defaults | almost no evidence |
| Motion | order medium, timing default | stills dominate |

## Gaps: what to collect next

In this order, because these areas run on conventions or defaults today:

1. Native Mac apps, Android, watch and Windows apps; brutalist and Material designs.
2. Social feeds, messages and profiles; articles and magazines.
3. Settings pages and long forms, including a checkout with errors.
4. Desktop dialogs, menus, popovers and toasts.
5. Dense tables and boards from tools in daily use, not concept shots.
6. The same product on desktop and phone.
7. Right-to-left interfaces.
8. Empty, loading and error states.
9. Light and dark versions of one product.
10. A few **disliked** interfaces. Counts of liked work cannot show where the line is.
