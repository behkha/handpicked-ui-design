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

140 analysed references from 82 designers, picked by one person: 137
interfaces and some identity boards. The analyses are not published: they describe other
people's work, and several of their single rules contradict this skill. This is version 3.0.0. 

- **Every designer counts once.** A share is the mean of the designers' own shares, so nobody's house style wins by volume.
- **What cannot be seen is not counted** for or against. "Refs 35/48" means 48 references show the area. Parts such as a
  search or a table are counted as shown or not shown.
- **Labels were fixed before counting.** Strong: 60 % or more, at least 20 designers, no context below 40 %. Context: 60 %
  or more in one context and at least 25 points less in another. Option: 20 to 60 %. Weak: below 20 %, or fewer than 5
  designers.
- **Directions** are compared with a matched group: a kind with the other work on the same device (on a wide screen mostly
  websites and shops), a platform with other products or sites, a style with other work on the same surface. "Sets it apart"
  means at least 5 designers, at least 25 points of difference and less than 1 % probability of chance; shuffled tags give
  about 2 such traits where the real ones give 75. Some marks of a style are part of its definition (glass in glassmorphism,
  large radii in soft, ruled lines in technical, dark ground in futuristic): they say what the style is, not what was
  discovered.
- **How far the codes were checked.** Colour of the main button and two-tone headlines were traced by hand through the first
  133 analyses. Sampled colours and main sizes were compared with the source text by script: 1,599 of 1,624 agree. Kind,
  platform and style were coded twice, independently: the first kind agreed in 116 of 133, the platforms in 127, the first
  style in 96; every difference was decided one by one. All other codes are one careful reading.
- **One known bias.** For "one element dominates" the coding had no way to say "not visible". Read its share as "nearly always".
- **What it cannot tell.** Nearly all references are concept or portfolio shots from one platform (Dribbble), four are live
  pages. They show what one person likes to look at. They hardly show long forms, errors, settings, dense daily use or real users. Some shares describe that platform as much as that person's taste: large balances in finance apps, for example.
- Sizes are measured on pictures and good to a few percent. Font names, hover, focus and exact timing are mostly unknown.

## The most influential patterns

1. **One element dominates** (96 %), and it is specific: a figure, a chart, a picture or a model of the subject.
2. **Black commits on light, the accent commits on dark.** The largest conflict in the collection disappears once the ground
   is known.
3. **Blocks part by tone and sit close,** with more room inside than between them, and without clear shadows (93 %).
4. **Units, cents and labels whisper** beside large quiet figures (73 % and 65 %).
5. **Pictures and interface share one palette** (90 %): colour comes from the content.
6. **Even rims:** 58 references set a shape into a shape with the same gap all around.

## Directions: what was seen together

Designers per pair. A dot means the pair has never been seen: both halves are known on their own, the combination is yours.

**kind × style**

| | minimal | editorial | luxury | brutalist | playful | futuristic | corporate | experimental | glassmorphism | material | soft | cinematic | technical | bold_graphic | natural |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **dashboard** | 1 | 2 | 1 | · | 2 | 4 | 2 | · | 3 | · | 22 | 1 | 5 | 5 | 2 |
| **landing_page** | 1 | 10 | 1 | · | 11 | 2 | 1 | 4 | 1 | · | 8 | 8 | 5 | 12 | 2 |
| **admin_panel** | 1 | · | · | · | · | · | 1 | · | 1 | · | 4 | · | · | 3 | 1 |
| **social_community** | · | · | · | · | 1 | · | · | · | · | · | 1 | · | · | · | 1 |
| **web_app** | 3 | 1 | 1 | · | 1 | 2 | 1 | 1 | 1 | · | 12 | · | 7 | 2 | 1 |
| **ecommerce** | 2 | 4 | 4 | · | 3 | · | · | · | · | · | 5 | 4 | 2 | 7 | 2 |
| **data_app** | 1 | 2 | · | · | · | 2 | · | · | 1 | · | 1 | · | 3 | 2 | · |
| **content_editorial** | · | · | · | · | 1 | · | · | 1 | · | · | 5 | 1 | 1 | 1 | · |
| **finance** | 1 | 1 | · | · | 3 | 2 | 2 | · | 2 | · | 13 | 1 | 2 | 3 | 3 |
| **tracker** | · | · | · | · | 2 | 2 | · | · | 1 | · | 6 | 1 | · | 2 | 1 |
| **booking_service** | · | · | 1 | · | 3 | · | · | · | 1 | · | 2 | 2 | 1 | 3 | 1 |
| **productivity** | 2 | · | · | · | 2 | · | · | · | · | · | 7 | · | 2 | · | · |
| **ai_assistant** | 1 | · | · | · | 2 | · | · | · | · | · | 8 | 1 | 1 | · | · |
| **device_utility** | · | · | · | · | · | · | · | · | · | · | 3 | · | · | · | 1 |
| **brand** | 1 | 3 | · | · | 1 | · | · | 2 | · | · | · | 2 | 2 | 2 | · |

**kind × platform**

| | desktop_web | mobile_web | ios | android | macos | windows | watchos |
|---|---|---|---|---|---|---|---|
| **dashboard** | 17 | · | 16 | · | · | · | · |
| **landing_page** | 28 | 7 | 1 | · | · | · | · |
| **admin_panel** | 5 | · | 3 | · | · | · | · |
| **social_community** | · | · | 2 | · | · | · | · |
| **web_app** | 18 | · | · | · | · | · | · |
| **ecommerce** | 12 | 1 | 7 | · | · | · | · |
| **data_app** | 4 | · | 3 | · | · | · | · |
| **content_editorial** | 2 | · | 4 | · | · | · | · |
| **finance** | 4 | · | 18 | · | · | · | · |
| **tracker** | 1 | · | 7 | · | · | · | · |
| **booking_service** | 3 | 1 | 6 | · | · | · | · |
| **productivity** | 4 | · | 4 | · | · | · | · |
| **ai_assistant** | 2 | 1 | 7 | · | · | · | · |
| **device_utility** | · | · | 3 | · | · | · | · |
| **brand** | 5 | 4 | · | · | · | · | · |

**style × platform**

| | desktop_web | mobile_web | ios | android | macos | windows | watchos |
|---|---|---|---|---|---|---|---|
| **minimal** | 4 | 1 | 4 | · | · | · | · |
| **editorial** | 12 | 2 | 1 | · | · | · | · |
| **luxury** | 3 | · | 3 | · | · | · | · |
| **brutalist** | · | · | · | · | · | · | · |
| **playful** | 14 | 3 | 9 | · | · | · | · |
| **futuristic** | 6 | · | 2 | · | · | · | · |
| **corporate** | 2 | · | 2 | · | · | · | · |
| **experimental** | 5 | 2 | · | · | · | · | · |
| **glassmorphism** | 2 | · | 4 | · | · | · | · |
| **material** | · | · | · | · | · | · | · |
| **soft** | 22 | 1 | 26 | · | · | · | · |
| **cinematic** | 11 | 4 | 5 | · | · | · | · |
| **technical** | 11 | 1 | 2 | · | · | · | · |
| **bold_graphic** | 15 | 5 | 10 | · | · | · | · |
| **natural** | 3 | · | 6 | · | · | · | · |

## Counts of the core

Share per context where at least three designers show the area.

| What | Label | Share | Refs | Designers | phone | desktop | landing | shop | light | dark | colour/photo |
|---|---|---|---|---|---|---|---|---|---|---|---|
| One element clearly dominates the view | Strong | 96 % | 133/137 | 78/81 | 95 % | 95 % | 100 % | 100 % | 94 % | 100 % | 93 % |
| Real, specific product data is the content | Strong | 97 % | 125/128 | 74/76 | 100 % | 100 % | 87 % | 100 % | 96 % | 100 % | 96 % |
| No clear shadow: none, or barely visible | Strong | 93 % | 127/135 | 76/80 | 90 % | 95 % | 96 % | 100 % | 91 % | 100 % | 93 % |
| Pictures share the palette of the interface | Strong | 90 % | 95/105 | 56/61 | 86 % | 100 % | 92 % | 94 % | 85 % | 100 % | 99 % |
| Large text is set tight | Strong | 83 % | 72/84 | 48/57 | 76 % | 85 % | 90 % | 100 % | 90 % | 72 % | 80 % |
| Cards have a radius of 16 or more | Context | 77 % | 89/123 | 63/77 | 90 % | 68 % | 58 % | 33 % | 82 % | 80 % | 64 % |
| Hairlines are few, not a grid of lines | Strong | 78 % | 99/136 | 69/81 | 81 % | 66 % | 70 % | 88 % | 82 % | 60 % | 87 % |
| Headline is left-aligned | Context | 72 % | 88/132 | 64/80 | 84 % | 86 % | 40 % | 62 % | 78 % | 81 % | 33 % |
| At most one accent leads | Strong | 75 % | 107/137 | 63/81 | 67 % | 73 % | 85 % | 88 % | 67 % | 87 % | 79 % |
| A light ground is off-white, not pure white | Strong | 75 % | 58/76 | 46/59 | 72 % | 87 % | 67 % | 100 % | 73 % | – | – |
| Icons are outline | Strong | 70 % | 98/137 | 61/81 | 65 % | 82 % | 66 % | 81 % | 72 % | 72 % | 50 % |
| Padding inside is at least 1.25 x the gap outside | Strong | 71 % | 48/67 | 38/51 | 64 % | 75 % | 75 % | – | 73 % | 50 % | 60 % |
| Large figures are light to medium in weight | Strong | 65 % | 56/82 | 37/53 | 69 % | 73 % | 60 % | 50 % | 62 % | 73 % | 57 % |
| Unit or cents are smaller or greyer than the figure | Strong | 73 % | 42/56 | 31/41 | 78 % | 83 % | 50 % | 40 % | 71 % | 92 % | 52 % |
| The largest text of any kind is light to medium | Strong | 60 % | 83/137 | 55/81 | 59 % | 73 % | 57 % | 50 % | 50 % | 81 % | 52 % |
| The largest text is at least 2.8 x body size | Strong | 67 % | 90/133 | 58/80 | 51 % | 64 % | 95 % | 100 % | 57 % | 82 % | 77 % |
| The ground is light | Strong | 64 % | 76/137 | 59/81 | 65 % | 68 % | 51 % | 56 % | 93 % | 0 % | 14 % |
| One bar or point is lit, the rest stay quiet | Strong | 65 % | 29/44 | 24/34 | 58 % | 77 % | – | – | 60 % | 79 % | 100 % |
| The committing button is neutral | Context | 57 % | 73/123 | 47/75 | 59 % | 65 % | 53 % | 44 % | 71 % | 26 % | 56 % |
| The accent stays off the committing button | Context | 56 % | 60/107 | 43/71 | 58 % | 63 % | 50 % | 43 % | 69 % | 32 % | 30 % |
| Cards separate by a step in tone | Context | 59 % | 83/136 | 52/80 | 70 % | 77 % | 32 % | 43 % | 61 % | 73 % | 24 % |
| Cards have a faint edge | Context | 47 % | 56/136 | 45/80 | 38 % | 66 % | 43 % | 29 % | 43 % | 63 % | 20 % |
| Controls are full pills and circles | Context | 59 % | 76/137 | 52/81 | 70 % | 50 % | 45 % | 38 % | 60 % | 48 % | 58 % |
| One type family | Context | 61 % | 85/137 | 56/81 | 74 % | 77 % | 38 % | 25 % | 67 % | 63 % | 37 % |
| A large figure is one of the focal elements | Context | 57 % | 83/137 | 53/81 | 66 % | 68 % | 35 % | 69 % | 55 % | 57 % | 57 % |
| A figure is the loudest thing | Option | 21 % | 26/137 | 22/81 | 38 % | 20 % | 0 % | 0 % | 16 % | 28 % | 11 % |
| A chart is the loudest thing | Weak | 3 % | 6/137 | 5/81 | 0 % | 20 % | 0 % | 0 % | 3 % | 6 % | 2 % |
| A model or 3D object is the loudest thing | Weak | 13 % | 19/137 | 16/81 | 5 % | 18 % | 19 % | 19 % | 14 % | 13 % | 15 % |
| The phone tab bar floats | Strong | 63 % | 33/53 | 26/38 | 66 % | – | – | – | 66 % | 75 % | 40 % |
| A light, wash or texture lies behind the content | Context | 53 % | 73/137 | 50/81 | 47 % | 45 % | 69 % | 62 % | 47 % | 52 % | 73 % |
| Density is low | Context | 48 % | 72/137 | 42/81 | 36 % | 16 % | 88 % | 81 % | 46 % | 56 % | 76 % |
| Glass is used somewhere | Option | 37 % | 53/137 | 36/81 | 43 % | 20 % | 45 % | 31 % | 30 % | 57 % | 31 % |
| A small label sits above the headline | Option | 32 % | 34/107 | 26/67 | 14 % | 22 % | 56 % | 50 % | 33 % | 38 % | 23 % |
| A supporting sentence sits under the headline | Context | 70 % | 81/109 | 50/69 | 75 % | 38 % | 90 % | 86 % | 69 % | 63 % | 83 % |
| A near-black block sits in a light interface | Option | 40 % | 35/88 | 28/62 | 49 % | 50 % | 17 % | 20 % | 39 % | – | – |
| One card of a set is inverted or coloured | Option | 38 % | 36/88 | 29/62 | 30 % | 58 % | 42 % | 25 % | 40 % | 33 % | 42 % |
| A notch, tab or bulge breaks the rectangle | Option | 33 % | 42/137 | 33/81 | 39 % | 9 % | 37 % | 31 % | 31 % | 29 % | 26 % |
| Disc set into a pill | Option | 34 % | 38/137 | 31/81 | 47 % | 25 % | 17 % | 19 % | 35 % | 19 % | 20 % |
| Two-tone headline | Weak | 18 % | 27/137 | 21/81 | 18 % | 0 % | 37 % | 19 % | 20 % | 17 % | 5 % |
| A picture or control stands inside the headline | Weak | 14 % | 16/137 | 15/81 | 9 % | 0 % | 35 % | 6 % | 11 % | 12 % | 20 % |
| The headline ends in a full stop | Weak | 17 % | 20/137 | 17/81 | 7 % | 0 % | 45 % | 12 % | 16 % | 11 % | 30 % |
| Serif as a second voice | Weak | 17 % | 20/137 | 18/81 | 12 % | 2 % | 26 % | 44 % | 16 % | 13 % | 24 % |
| A dark brand hue replaces black | Weak | 11 % | 16/137 | 14/81 | 15 % | 2 % | 10 % | 38 % | 12 % | 6 % | 21 % |
| One flat colour per item | Weak | 13 % | 14/137 | 13/81 | 20 % | 5 % | 6 % | 6 % | 17 % | 0 % | 7 % |
| Hatching in charts and bars | Weak | 8 % | 7/137 | 7/81 | 6 % | 14 % | 0 % | 12 % | 8 % | 6 % | 0 % |
| Monospace as a second voice | Weak | 7 % | 12/137 | 9/81 | 1 % | 11 % | 11 % | 12 % | 6 % | 12 % | 2 % |
| A mascot or character | Weak | 11 % | 11/137 | 11/81 | 4 % | 9 % | 21 % | 0 % | 7 % | 11 % | 18 % |
| Smooth (superellipse) corners | Weak | 5 % | 7/137 | 5/81 | 10 % | 0 % | 0 % | 0 % | 6 % | 0 % | 7 % |
| Script or handwriting | Weak | 3 % | 3/137 | 3/81 | 0 % | 5 % | 0 % | 12 % | 0 % | 0 % | 7 % |
| Cut corners | Weak | 3 % | 4/137 | 4/81 | 0 % | 0 % | 9 % | 0 % | 2 % | 0 % | 0 % |

*One element dominates* says that something leads, not what: the three rows on the loudest thing do. *No clear shadow* joins
references without any (47 %) and with barely visible ones (46 %). *Supporting sentence* is
strong in the references and still overruled by a house rule. *The phone tab bar floats* counts phones that show
a bar. *Even rim* is missing from the table because its absence is rarely recorded.

## Sizes

Phone in pt, the rest in px. Full pills are left out of `radius_control`.

| Size | phone median (middle half), designers | desktop median (middle half), designers | landing median (middle half), designers | shop median (middle half), designers |
|---|---|---|---|---|
| display_size | **45** (31.875–51.5), 41 | **49** (35.125–67), 22 | **99** (74.5–145), 24 | **102.5** (57.5–118.5), 8 |
| display_lh | **1.145** (1.0425–1.2), 16 | **1** (0.92–1.15), 3 | **0.9925** (0.9175–1.06), 22 | **0.9575** (0.9–1.0975), 8 |
| title_size | **24** (21.125–26.75), 41 | **22** (18–25.875), 22 | **49** (34.5–64), 17 | **37.25** (20.375–80.25), 6 |
| body_size | **15.5** (14.5–16), 41 | **15.5** (13.375–16.375), 22 | **16.5** (15.5–18), 23 | **16.25** (14.25–18.625), 8 |
| label_size | **13** (12–14), 41 | **12.5** (11.5–14.4375), 22 | **14** (12–16), 23 | **13.5** (12.625–17.0625), 8 |
| min_size | **11** (10–12), 41 | **11** (10–13.125), 22 | **12** (11–14.75), 24 | **12.75** (12–14.875), 8 |
| key_number_size | **45** (39–54), 31 | **50** (40–60), 15 | **67** (53–84), 10 | **75** (42.875–96.25), 6 |
| margin_page | **19** (16–21.75), 41 | **24.5** (19–33.75), 18 | **59** (37.5–77), 23 | **48** (29.375–64), 8 |
| pad_card | **16** (16–18), 31 | **24** (19.75–27), 18 | **25** (20.25–50.5), 10 | n=2 |
| gap_cards | **11** (8.75–14.25), 37 | **15** (11.875–18.625), 18 | **16** (10.25–16.75), 13 | **14** (5.875–16), 5 |
| gap_section | **20.75** (13.5–28.75), 14 | **32** (20–36), 9 | **140** (115–175), 13 | n=1 |
| radius_card | **24** (19.5–29.75), 41 | **23** (9.5–31.75), 22 | **16** (7–27), 21 | **11** (6–28), 6 |
| radius_control | **12** (7.5–17.5), 9 | **7** (5.125–14.5), 10 | **6** (0–11.75), 12 | **5.5** (1–15.25), 4 |
| radius_image | **26** (16–512), 19 | **20** (15–501.25), 10 | **14** (0–24.75), 16 | **8.5** (1–24.25), 4 |
| icon_size | **21.25** (20–22), 18 | **19.5** (17.125–23.75), 16 | **20** (18–21), 5 | **22** (20–22), 3 |
| icon_button | **48.5** (44.5–55.75), 40 | **44** (39.5–59), 17 | **44** (36–56), 15 | **48** (42–58.5), 5 |
| accent_n | **1** (1–2), 41 | **1** (1–2), 22 | **1** (1–1), 25 | **1** (0.5–1), 8 |

## Component coverage

| Part | References that show it | Designers |
|---|---|---|
| Buttons, cards, icon discs | 125, 127, 112 | 77, 78, 72 |
| Navigation in general | 118 | 74 |
| List rows | 102 | 68 |
| Status and badges | 95 | 59 |
| Chips; switches and tabs | 86, 51 | 61, 39 |
| Charts; progress | 69, 56 | 48, 43 |
| Search; other fields | 57, 35 | 38, 29 |
| AI panels | 29 | 26 |
| Tooltips | 27 | 22 |
| Switches, checkboxes, radios | 30 | 29 |
| Sliders, steppers | 27 | 25 |
| Sheets | 25 | 22 |
| Footers | 22 | 17 |
| Dropdown triggers | 18 | 16 |
| Tables | 14 | 13 |
| Calendars | 14 | 12 |
| Alerts | 10 | 10 |
| Sidebars | 10 | 9 |
| Empty, loading, error | 11 | 10 |

Calendars are nearly always strips of seven days, sliders are few (about eight) and most of the 27 are steppers. One
reference opens a picture viewer over a desktop page, three open a menu or a panel from a control; none shows a month
picker, a toast, a full settings page or a right-to-left layout. Ten show the same product on desktop and phone. Thirty-four describe motion.

## Confidence by area

| Area | Confidence | Why |
|---|---|---|
| Attention, hierarchy, copy with facts | high | strong in every context |
| Phone apps: geometry, navigation, blocks | high | 64 references, 41 designers, narrow spread |
| Which button colour on which ground | high | clear split, traced by hand for all references |
| Depth, borders, spacing ratio | high for shadows, medium for the ratio | the ratio can be measured in 67 references |
| Dashboards and SaaS | medium | 24 references in several distinct layouts, few real work flows |
| Maps and models | low | 8 references |
| Landing pages | medium | 38 references, but they live from pictures an agent may not have |
| Colour choice | medium | clear on how many and where, open on which hue |
| Typography | medium | character and weights are clear, names mostly unknown |
| Dark ground | medium | 27 references |
| Photo grounds and glass | low | 9 references; their values are defaults |
| Kinds and styles | see the tables above and the first lines of each direction | from more than 30 designers down to none |
| Android, macOS, Windows, watchOS, brutalist, Material | conventions | no reference |
| Tables, sidebars, alerts | low | 14, 10 and 10 references |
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
