# watchOS

An Apple Watch app, widget or complication: raised wrist, a few seconds, one finger or the crown. Known from
1 reference by 1 designer, a single face without sizes. **The conventions come from Apple's guidance, checked December 2026;
marked D is what this skill's taste makes of them.**

```
╭─────────────────╮
│  Steps   09:41  │   your title left, the system's time right
│  7,240          │   THE FIGURE, 40–48
│  of 9,000       │   one fact
│  ▁▃▅▇▅▂         │   or one small graphic
│  (   Start   )  │   one capsule, full width
╰─────────────────╯
```

## One screen, one answer

- **The figure or the state is the whole screen.** What takes longer than ten seconds to read belongs on the phone.
- **Black ground** (D): it melts into the frame. A dark tint over the full screen may say something (which ring, which
  line), but not on screens that stay lit for long, such as a workout or a player.
- **The accent commits** and marks the value, as on every dark ground. No near-black buttons here.
- No cards inside cards. A block is a row with radius 16 to 20 on `#17181A` or a tone of it in the style's hue, or nothing.
- **The ground stays black in every style.** A style shows in the tint of white, in the marks and in the words (D).
- A state is a word in its colour, without a pill (D).

## Navigation

- **The crown moves people** through vertical pages and lists. Three to five pages, one thought each; two levels at most.
  Everything the crown does also works by touch.
- No tab bar, no sidebar. Buttons stand in the upper corners or at the foot.
- Double tap presses the main action, so there is one at most. A page that only informs has none.

## Sizes

| | Watch |
|---|---|
| Body / smallest | 16 / 12, and it grows by at least 140 % with the setting |
| Title / figure | 19 to 28 / 40 to 48 (D) |
| Target | 44, never under 28; in one row three icons or two words at most |
| Main button | capsule across the width, 44 to 50 (D) |
| Margin / gap | 8 / 6 (D); 16 to 20 for what stands in a corner, the screen is round there |
| Long amounts | without cents first, then 40, then 34 (D) |

SF Compact, rounded only in complications. `data-size="watch"` sets these for a mock-up.

## Beyond the app

- **Most people meet it outside the app:** complication, Smart Stack widget, notification. Design those first: one figure,
  one icon, one word.
- **Always On:** with the wrist down the screen is dim and still. Keep figure and time, drop fills and seconds. Money,
  health and messages are private: show dashes until the wrist comes up.
- **Haptics are the second voice:** success, warning, turn left. Tap for tap the system's own patterns.

## Seen once

A dial in the middle and one fact in each corner, on white: name, portrait and time, place, light left today. The same dial
stands on the phone, so people read both at once.

## Avoid

A shrunk phone screen, text to read, lists of more than twenty, typing, a sheet as navigation, a picture without a job.
