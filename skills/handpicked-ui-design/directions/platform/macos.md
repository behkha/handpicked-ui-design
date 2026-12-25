# macOS

A native Mac app: windows of any size, pointer, keyboard, menus, hours of use. Known from 1 reference by 1 designer, a drawn
workspace in a Mac frame, so no sizes come from it. **The conventions below come from Apple's guidance, checked December 2026
(macOS 27); marked D is what this skill's taste makes of them.**

```
┌ ● ● ●   ▯   Overview                     ( search )   [+] ┐   toolbar, part of the window frame
│ source list │  content                       │ inspector   │
│  180–240    │  THE LOUD THING                │  240–280    │
│             │  rows, chart, document         │  optional   │
└─────────────┴────────────────────────────────┴─────────────┘
```

## Navigation

- **Sidebar, toolbar, menu bar.** The sidebar floats as a glass layer and the content runs under it, the system's doing and
  no breach of the rule on glass; its icons take the accent that the person chose in the system. Every command is in the
  menu bar with its shortcut, whatever else shows it.
- The toolbar belongs to the window: few groups, icons without a shape of their own, one prominent action at the trailing
  end. People may rearrange it. The title is the place, not the app's name.
- **Several windows** side by side, tabs, full screen; each remembers its size. Details open in an inspector or a window of
  their own, never in a sheet from below.

## Sizes: about a fifth smaller than the web

| | Mac | Why |
|---|---|---|
| Body / smallest | 13 / 10; use 11 as the smallest (D) | system default, no Dynamic Type |
| Title / section | 17–22 / 13 in the system's bold, or 15 in 500 (D) | system styles Title 1 and 2, Headline |
| Loud figure | 36–44 (D) | keeps the jump of 3 : 1 to 13 |
| Control | 28 high by default, 20 at least | Apple's sizes for pointer |
| Margin / padding / gap | 20 / 16 / 10 (D) | |
| Radius of a block | 12 to 16, or the style's own (D) | concentric: the window's corner minus the margin |

`data-size="mac"` sets these for a mock-up.

## What this taste adds (D)

- Loud thing, tone instead of lines, quiet figures and few colours hold as everywhere. Dark and light are both expected.
- Inside the content a near-black or accent button may commit; in dialogs and the toolbar the system's default button does,
  Return presses it.
- Tables are at home here: 24 to 28 per row, columns people can sort and resize, several rows chosen with Shift and Command.
- Charts answer to the pointer; the value stands beside it, not in a coloured bubble.

## Ideas seen once

- One grey for window, sidebar and content; depth instead of colour: the chosen row is a raised plate, search and page are
  sunk, group names look engraved. One direction of light for all of it.
- The rail of icons stands in a tray of its own beside the window, settings in a second small tray at its foot.
- An item in the menu bar opens by letting the bar itself bulge into a small drawer under the pointer: one bright fact, one
  small picture, lit in the item's own colour.

## Behaviour

Right-click works on everything that can be chosen. Drag and drop in and out. Undo for every change. Space previews, arrows
move, Escape closes. Some Macs have a touch display now: nothing may exist only on hover, targets get more room without the
controls growing.

## Avoid

A phone dock, bottom sheets, pills 56 high or across the whole width, a hamburger menu, home-made window buttons in the real
app (a mock-up draws the system's), something important at the bottom edge of a window or sidebar, a web page in a frame.
