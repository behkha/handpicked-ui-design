# Mobile web

A browser on a phone. Known from 9 references by 8 designers, nearly all of them marketing pages or shops that were also
shown wide. What follows are leads and defaults (D). First decide which of two things it is: **a page people visit, or a tool
people work in.** Styles seen on it: bold_graphic (5), cinematic (4), playful (3), editorial (2).

## A page people visit

- **A page header** with logo and menu (83 % of these), a footer, a long scroll. No dock:
  the browser has bars of its own at the foot.
- **Plain, solid controls:** no glass (88 %), corners like on the wide page.
- **The browser takes height and gives it back.** Size a first view with `svh`, never `vh`; keep the main action out of the
  lowest 100 pt until people scroll.

## A tool people work in (D)

None of the references shows one, so it follows the phone apps: see [iOS](ios.md) for screens, dock and sizes.

- **The floating dock** with three to five places and the active one named, above the browser's own bar
  (`env(safe-area-inset-bottom)`). No menu icon for places people need every day.
- **What creates something** is the disc beside the dock; **what finishes a task** takes the full width in place of the
  dock.
- What needs a decision comes first, the lead figure of the wide screen drops below it.
- The rest of the navigation waits behind the person's disc.

## Decide a page again at 390

1. What is loud here? Often the object, cropped by the lower edge, with the line above it.
2. The line starts at the left edge, set so that its longest word fills the column: 44 to 64, up to about 100 when its
   words are short.
3. One action at full width, 52 to 56 high, repeated at the end of the page. A buying pill may stay at the foot once the
   first one has left the view.
4. Rows of three become rows, not carousels. A row that scrolls sideways shows the cut-off next part.
5. Stepped or split headlines return to one edge.

More: [layouts, from desktop to phone](../../references/layouts.md#from-desktop-to-phone).

## Because it is a phone (D)

- Margin 20, targets 44 with 8 between them, text 16 so that fields do not zoom.
- The menu is a full sheet with large words, the main action inside it as well.
- Fields bring the right keyboard (`inputmode`, `autocomplete`) and let the phone fill in names, cards and codes.
- Safe areas: `env(safe-area-inset-bottom)` under everything that sticks to the foot.
- Pictures in the size of the screen, `loading="lazy"` below the fold, no video that starts with sound.
- Nothing asks to install an app before people have seen the page.
