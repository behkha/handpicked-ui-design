# Glassmorphism

See-through, blurred panels over a photo or a gradient are the main material. Known from 11 references by 9 designers, most
of them apps that sell a mood: travel, care, calm finance. Kinds seen in it: dashboard (4), finance (2), web_app (2), admin_panel (1).

**Set:** `data-ground="air"` or `air-dark`, your own picture or `--wash` behind it, class `glass` on panels, white work
blocks with `data-ground="neutral"`.

## What makes it

- **Most cards and bars are glass** (100 % against 12 %); that is what makes the style
  (100 % against 0 %).
- **One wash or picture behind every screen** (67 % against 8 %): a gradient
  (44 % against 6 %) or a strongly blurred photo
  (44 % against 2 %). It changes with place or time, not with every tap.
- **Two materials with two jobs:** glass for controls and unopened things, opaque white for work and for text that must be
  read.
- **Black or white decides** (79 %): the main action is solid.
- **A bright rim,** uneven, stronger where the light comes from, and no shadow (67 % have
  none).
- Few blocks, much air, one sentence that speaks to the person.

## Make it hold

- Tint before blur: 55 to 70 % white or black in the panel, then 20 to 30 blur. Check the text at the worst spot while the
  content scrolls beneath.
- Never glass on glass. A glass bar over a list needs an edge or a fade.
- For *reduce transparency* and *increase contrast* every panel becomes opaque.
- `backdrop-filter` is costly on long lists: glass on the frame, not on each row.
- On Apple platforms the system brings its own glass for bars and controls; use that one there, see
  [iOS](../platform/ios.md).

## Goes wrong as

- glass on a plain ground, where there is nothing to see through.
- pastel blobs behind white cards as a substitute for a picture.
