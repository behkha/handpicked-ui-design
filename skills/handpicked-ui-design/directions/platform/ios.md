# iOS

An iPhone app, held in one hand. Known from 91 references by 63 designers, the best-supported part of the whole system. Styles seen
on it: soft (38), bold_graphic (17), playful (14), cinematic (9).

```
(back)      Title       (tool)      20 margin
 Name of the figure
 $12,480.35                         45 / 450
 ↑ 3.1 % since Monday               13
 ╭ block, radius 24 ───────────╮
 │ one graphic, one part lit   │    padding 16, gap 12
 ╰─────────────────────────────╯
 Today
 (o) Name            −$48.20
 (o) Name            −$86.00
      ╭ [Home] Cards  You ╮ (+)     dock 66
```

## What sets it apart

- **A floating tab bar** (57 % against 0 %; 59 % of all phone bars):
  three to five places, content runs out under it.
- **The committing button often spans the column** (44 % against 7 %), at the foot, 56 high. It replaces
  the dock on screens with a task: something is entered, confirmed or repaired there. On a first-level screen it may stand
  inside the lead block instead, as wide as the block and 48 to 56 high; then the dock stays.
- **Rows instead of tables** (tables: 3 % against 27 %), and **sheets** for details
  (31 % against 5 %), so the place behind stays known.
- **Write the names of all places** into the tab bar. Here the skill is stricter than its references, which often leave them
  out (34 % against 74 % name them all) and are faulted for it more than for most things. Icons alone
  only for home, search and the person.
- **Neither light nor dark is the default** (house rule;  33 % are dark). The content
  decides, and the report names why. Training, breathing, media, staged goods and use at night speak for dark; documents,
  food, care, planning and use in daylight for light (D). A native app ships both and follows the phone, money apps included;
  a mock-up shows the one the content asks for, and both only when the brief speaks of day and night (D).

## Build

- One question per screen. The first third answers it without scrolling.
- The figure stands on the ground or in one coloured block; the blocks below share one width.
- A keypad stands directly on the committing pill, 12 above it. Spare height goes between the amount and the fields, never
  between keypad and button. On a screen lower than about 780 pt (D) first fold optional fields into one row, then lower the
  keys to 56; the button keeps its height.
- More than five places: the four daily ones in the dock, the rest as rows in a sheet behind the user disc.
- Three to five blocks per screen. Lists run under the dock and fade; below the last block stays room for the dock plus 24,
  so that it can be read whole.
- One place for the thumb: main button, dock and sheet actions live in the lower third; only a button inside the lead block
  stands higher.

## Sizes, medians at 402 pt

Figure 46, title 24, body
15, label 13; margin
19, padding 17, gap
11; block radius 24, icon disc
48. The tokens round them; the smallest text stays at 12.

## The system today

(Apple's guidance, checked December 2026, iOS 27. In a native app take the system's own bars, sheets and menus. A mock-up
follows their places and their behaviour; what they are made of may be the style's, such as the near-black dock.)

- **Liquid Glass belongs to bars and controls, never to content,** and sparingly. Blocks, rows and charts stay opaque. The
  tab bar floats by itself, may shrink while people scroll, and can end in a search tab.
- **Tabs lead somewhere, they never act.** Creating is the separate disc beside the dock.
- **One prominent action** per screen, at the trailing end of the toolbar or at the foot. *Cancel* leads, *Done* trails.
- **Sheets** stop at half or full height, show a grabber and are inset from the edges at half height. Never a sheet on a
  sheet.
- **Text follows the reader's setting** up to 200 %; the system's body is 17 and nothing goes below 11 (the tokens' 16 and 12 are for mock-ups; a native app takes the system's
  text styles). Targets 44 × 44,
  about 12 between controls with a shape, 24 between bare icons.
- **Gestures have a visible twin:** swiping a row, swiping back, touch and hold.
- **iPhone Duo:** closed it is a compact screen with its bars at the side; open it is regular width, so list and detail
  stand side by side. Use size classes, not a third design.
- Light and dark both, *Reduce Motion*, *Reduce Transparency* and VoiceOver names for every icon.

## Avoid

In a native app a painted bar background (the near-black dock is for mock-ups and web apps; the system's glass bar only takes
a tint), tabs that are hidden or greyed out, two filled buttons, a hamburger menu, web headers with a logo.
