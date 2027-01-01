# Mobile web

A browser on a phone. Known from 19 references by 18 designers, nearly all of them marketing pages or shops that were also
shown wide. What follows are leads and defaults (D). First decide which of two things it is: **a page people visit, or a tool
people work in.** Styles most often seen on it: bold_graphic (8), cinematic (7), soft (5), technical (4).

## A page people visit

- **A page header** with logo and menu, or up to three short links written out, a footer, a long scroll. The header may hide on
  the way down and come back on the way up (seen once). No dock: the browser has bars of its own at the foot.
- **Plain, solid controls:** no glass (D), corners like on the wide page.
- **The browser takes height and gives it back.** Size a first view with `svh`, never `vh`; keep the main action out of the
  lowest 100 pt until people scroll.

## A tool people work in (D)

None of the references shows one, so it follows the phone apps: see [iOS](ios.md) for screens, dock and sizes.

- **The floating dock** with three to five places, all of them named, above the browser's own bar
  (`env(safe-area-inset-bottom)`). No menu icon for places people need every day.
- **What creates something** is the disc beside the dock; **what finishes a task** takes the full width in place of the
  dock. An action that belongs to one block stays in that block, as wide as the block, and is not repeated as the disc.
- What needs a decision comes first, the lead figure of the wide screen drops below it. A subject in the open stays first, with
  the decision directly under it.
- The rest of the navigation waits behind the person's disc.

## Decide a page again at 390

1. What is loud here? Often the object, cropped by the lower edge, with the line above it.
2. The line starts at the left edge, set so that its longest word fills the column, but between 44 and 64, and smaller where a line would else break twice; only a line of one
   short word goes further, up to 150. Of a line split around an object the longest word of both halves decides, and both
   halves keep one size (D).
3. One action at full width, 52 to 56 high, repeated at the end of the page. A buying pill may stand at the foot
   as soon as people have scrolled and the button in the page is out of view.
4. Three columns become three blocks below each other, not a carousel. A row that does scroll sideways shows the cut-off next
   part.
5. Stepped or split headlines return to one edge.

More: [layouts, from desktop to phone](../../references/layouts.md#from-desktop-to-phone).

## Because it is a phone (D)

- Margin 20, targets 44 with 8 between them (a quiet button in a row may be drawn 36 high and still take 44), text 16 so
  that fields do not zoom.
- The menu is a full sheet with large words, the main action inside it as well.
- Fields bring the right keyboard (`inputmode`, `autocomplete`) and let the phone fill in names, cards and codes.
- Safe areas: `env(safe-area-inset-bottom)` under everything that sticks to the foot.
- Pictures in the size of the screen, `loading="lazy"` below the fold, no video that starts with sound.
- Nothing asks to install an app before people have seen the page.
