# Android

An app for phones, foldables and tablets of many makers. Known from no reference yet. **The conventions come from
Google's guidance, checked December 2026; marked D is what this skill's taste makes of them.** Android decides behaviour and
sizes, not the look: for a design that shows its Material origin add the style [material](../style/material.md).

## Composition

Compose as in [iOS, build](ios.md#build): one question per screen, three to five blocks, the figure first, everything for the
thumb in the lower third. Bar, back and create button are Android's own.

## Navigation

- **Navigation bar** at the bottom, 64 high, three to five places, **every one with its name.** It stands at the edge; the
  floating dock of the iPhone is foreign here. It stays on first-level screens and goes where a task or a thread needs the
  room. From 600 dp on a rail at the leading edge may take over, from 840 dp on it should (96 wide, or 220 to 360 with
  names).
- **Back belongs to the system.** The edge gesture works on every screen, shows where it leads, and closes sheets and
  keyboard first. An arrow at the top left leads up; no "‹ Back" with a word.
- **Top bar** 64 high, title at the left, up to three icons.
- **The creating action** is the floating button above the bar at the trailing side: a rounded square, not a circle.

## Sizes

| | Android |
|---|---|
| Width classes, dp | under 600 compact, 600–839 medium, 840–1199 expanded, 1200 and 1600 upwards large |
| Margin | 16 compact, 24 from medium on |
| Target | 48 × 48 with 8 between |
| Body / smallest | 16 or 14 sp / 12 sp |
| Button | 40 by default, 56 for the main one of a screen |
| Loud figure | 45 to 57 sp |
| Padding / gap | 16 / 12 (D) |

Text in sp, everything else in dp. `data-size="android"` sets these for a mock-up.

## What this taste adds (D)

- Same ground, tone steps, quiet figures, one accent. Map them to the colour roles: `--ground` surface, `--block` surface
  container lowest, `--inset` surface container high, `--commit` primary, `--accent` tertiary.
- Colour from the wallpaper only for tools without a brand. With a brand the palette is fixed.
- Radii from Android's own scale (4, 8, 12, 16, 20, 28, full): blocks 20 instead of 24, tiles 12, sheets 28.
- Depth by tone, as Android does it too.

## Behaviour

Draws edge to edge under the system bars, with controls kept out of the gesture zones. List and detail stand side by side
from 840 dp. Every gesture has a button. Works with large text, without colour and with TalkBack names.

## Avoid

iPhone parts: chevrons at the end of every row, a switch in iOS shape, sheets with *Cancel* and *Done* at the top, a share
icon with an arrow out of a box. Bars with two or six places, names left out, a toolbar and a navigation bar at once.
