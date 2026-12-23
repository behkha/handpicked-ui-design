# Windows

A native Windows 11 app: pointer, keyboard, touch and pen, snapped into halves and quarters. Known from
no reference yet. **The conventions come from Microsoft's guidance, checked December 2026; marked D is what this skill's taste makes of them.**

```
┌ ←  Name            ( search )                   – ▢ ✕ ┐   title bar 32, or 48 with search
│ ▤ Overview │                                          │
│ ▤ Orders   │   content layer: white, radius 8         │   Mica behind everything
│ ▤ People   │   THE LOUD THING                         │
│ ⚙ Settings │                                          │
└────────────┴──────────────────────────────────────────┘
```

## Navigation

- **Navigation pane** at the left for five to ten places, at the top for five or fewer of equal weight. From 1008 wide with
  names, 641 to 1007 as a rail of icons, below that behind a menu button.
- **Title bar** 32 high, 48 with search or the person's picture; Back stands at its left, search in the middle. Window
  buttons are the system's, at the top right.
- Commands live in a bar above the content and in the right-click menu; Ctrl shortcuts and Alt keys reach all of them.

## Sizes, in effective pixels

| | Windows |
|---|---|
| Body / smallest | 14 / 12 (semibold not under 14) |
| Subtitle / title / large | 20 / 28 / 40, semibold in the system's scale |
| Loud figure | 40 to 44 (D) |
| Control | 32 high (D; Microsoft names no number), a button at least 120 wide, targets 40 for touch |
| Space | multiples of 4: 8 between buttons, 12 between areas, 16 from the edge of a surface to its text |
| Radius | 8 for windows, dialogs and flyouts, 4 for controls, 0 where edges touch or the window is snapped |

Segoe UI Variable, sentence case, left aligned. `data-size="windows"` sets these for a mock-up, its corners included; leave
`data-shape` out.

## Material and depth

- **Mica** is the ground of the window, once, tinted by the wallpaper and plain when the window is inactive. Content lies on
  it as one opaque layer. This is the core's "white on off-white".
- **Acrylic** only for things that go away by themselves: menus, flyouts. Never two beside each other, no accent text on it.
- A 1 px stroke parts layers; shadows belong to flyouts and dialogs only.

## What this taste adds (D)

- Smaller corners do not change the taste: tone before lines, one loud thing, quiet figures.
- The accent is the brand's, or the person's own if the app has none. The default button in ink or accent, one per view.
- Titles keep the system's semibold, the loud figure takes regular. No bold, no italic anywhere.

## Behaviour

Focus is a double outline, 2 px and 1 px, on every control. Text grows to 225 %. High contrast replaces every colour, so
nothing may depend on one. Motion is short: 83 to 333 ms. Each snap width shows a complete task.

## Avoid

Mac habits: window buttons at the left, centred titles, sheets from below. Pills and discs everywhere, see-through panels in
the content, a dock.
