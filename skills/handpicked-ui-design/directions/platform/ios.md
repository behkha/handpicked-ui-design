# iOS

An iPhone app, held in one hand. Known from 66 references by 41 designers, the best-supported part of the whole system. Styles seen
on it: soft (26), bold_graphic (10), playful (9), natural (6).

```
(back)      Title       (tool)      20 margin
 Name of the figure
 $12,480.35                         45 / 450
 ↑ 3.1 % · since Monday             13
 ╭ block, radius 24 ───────────╮
 │ one graphic, one part lit   │    padding 16, gap 12
 ╰─────────────────────────────╯
 Today
 (o) Name            −$48.20
 (o) Name            −$86.00
      ╭ [⌂ Home]  ○  ○  ○ ╮ (+)     dock 66
```

## What sets it apart

- **A floating tab bar** (64 % against 0 %; 66 % of all phone bars):
  three to five places, content runs out under it.
- **The committing button spans the column** (53 % against 11 %), at the foot, 56 high. It replaces
  the dock on screens with a task.
- **Rows instead of tables** (tables: 5 % against 37 %), and **sheets** for details
  (33 %), so the place behind stays known.

## Build

- One question per screen. The first third answers it without scrolling.
- The figure stands on the ground or in one coloured block; the blocks below share one width.
- A keypad stands directly on the committing pill, 12 above it. Spare height goes between the amount and the fields, never
  between keypad and button. When height is short (D), first fold optional fields into one row, then lower the keys to 56;
  the button keeps its height.
- More than five places: the four daily ones in the dock, the rest as rows in a sheet behind the user disc.
- Three to five blocks per screen. Lists run under the dock and fade.
- One place for the thumb: main button, dock and sheet actions all live in the lower third.

## Sizes, medians at 402 pt

Figure 45, title 24, body
15.5, label 13; margin
19, padding 16, gap
11; block radius 24, icon disc
48.5. The tokens round them; the smallest text stays at 12.

## The system today

(Apple's guidance, checked December 2026, iOS 27. In a native app take the system's own bars, sheets and menus; in a mock-up
draw them like this.)

- **Liquid Glass belongs to bars and controls, never to content,** and sparingly. Blocks, rows and charts stay opaque. The
  tab bar floats by itself, may shrink while people scroll, and can end in a search tab.
- **Tabs lead somewhere, they never act.** Creating is the separate disc beside the dock.
- **One prominent action** per screen, at the trailing end of the toolbar or at the foot. *Cancel* leads, *Done* trails.
- **Sheets** stop at half or full height, show a grabber and are inset from the edges at half height. Never a sheet on a
  sheet.
- **Text follows the reader's setting** up to 200 %; the system's body is 17 and nothing goes below 11. Targets 44 × 44,
  about 12 between controls with a shape, 24 between bare icons.
- **Gestures have a visible twin:** swiping a row, swiping back, touch and hold.
- **iPhone Duo:** closed it is a compact screen with its bars at the side; open it is regular width, so list and detail
  stand side by side. Use size classes, not a third design.
- Light and dark both, *Reduce Motion*, *Reduce Transparency* and VoiceOver names for every icon.

## Avoid

A painted bar background, tabs that are hidden or greyed out, two filled buttons, a hamburger menu, web headers with a logo.
