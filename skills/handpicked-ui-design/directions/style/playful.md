# Playful

It wants to make people smile. Known from 38 references by 31 designers. Kinds most often seen in it: landing_page (16), booking_service (5), finance (4), dashboard (3).

**Set:** a light ground (70 %), default shape with radii up to 32, one accent or a
fixed set of three to five flat colours. One line per view may be heavy, the loud one, `--weight-loud` 600 to
800 (42 % keep even that quiet); where a picture is loud, or nothing is, no line is heavy
(D). All other text keeps the weights of the core.

## What makes it

- **Somebody lives here** (37 % against 2 %): one creature or one kind of toy, with a job. It is
  the assistant, the team, the mood, the empty state. On a work screen it shows how things stand: it rises, sinks, waits,
  counts. If it would look the same every day, leave it out (D).
- **It speaks normally:** labels in sentence case (44 % against 23 %), short, dry humour in one
  place per screen.
- **One flat colour per item** (40 % against 8 %) where people tell items apart by it: habits,
  moods, categories, clients. The same hue deeper for its disc, near-black text on all of them. With more items than colours
  the colours take turns in a fixed order, and two neighbours never share one. Blocks part by such fields of colour
  (60 % against 27 %), less often by the step in tone the core asks for (45 %). Rows or one scene after
  another, not one grid of equal cards (B, although some references do that).
- **Such a set** takes its hues from the things it tells apart, at one lightness, so that none shouts: `oklch(.84 .11 H)`,
  the lightness of the references and a little milder than they are, with hues 50 apart or more, carries near-black text at 10 : 1. A block of the set has `data-ground="accent"` and its own
  `--accent` and `--on-accent`, in its `style` or in a class after `tokens.css`. The set is content: when the interface has no colour besides, the page is
  `data-accent="none"` (D).
- Two accents are more frequent here (60 % against 86 % keep to one at most); core rule 4 still holds.
- **Its pictures are made, not taken:** 3D figures and drawings (37 % against 10 %); photos
  are mostly small portraits.
- **Tactile things:** stickers, cut paper, plush, clay. One material for the whole product.
- **One part leans** in a layout that is level otherwise: a tag, a card, a tile (W, 5 designers in all, seen once in this style).
- **Controls and drawings by one hand** (W, 3 designers in all): the same line weight, the same corners.
- **It still works fast.** Rows, forms and amounts are as calm as in [soft](soft.md).

## Dose

One joke per screen, at the loud thing, or in the words where a screen has none. In the moment when money is sent, something fails or someone is unwell, there is
none.

## Goes wrong as

- five materials at once, emoji as icons, confetti for logging in.
- candy colours with white text. Ink on them, always.
- bouncing. Things may squash once when touched; they do not wobble by themselves.
