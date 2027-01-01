---
type: changed
component: tokens
---

Material, step 4 of the visual refresh. A Card module, and so a ChannelStrip, is a slab: its face carries a fine fixed grain (new `--fader-texture-grain`, an image generated from a fixed seed, never random at run time; no speck is more than 1.1:1 from the face under it) and a lower lip in the wall shade (new `--fader-depth-panel-lip`). The lip adds its height to a module's block size.

Card has a third variant, `variant="flat"`: one flat pastel with near-black text and no gradient, rim, wall, lip, grain, shadow or blur, the same in both themes, for a short text that deserves a colour. Its `tone` is one of the four accents (`orange` by default; new type `CardFlatTone`), from the new `--fader-color-flat-<accent>` tokens with their `-hover`, `-text` and `-text-muted` roles. `Card.Link` stretches over a flat card as over a glass one, and the card takes its hover colour. A flat card is never nested and holds text and links only.

Keycap is a block: a near-square footprint, a wall about a sixth of its height with one soft sheen (new `--fader-depth-key-wall`, `--fader-depth-key-wall-lg`), and a dished, grained face. New `size` prop, `'md'` (default, 7rem) or `'lg'` (9rem). The glyph moves to the top left of the face and the key sizes it: give an icon a `viewBox` and no size of its own. A medium key is 7rem square (it was at least 7.5rem by 6rem, with a wall of 0.5rem); `--fader-key-min-inline-size` and `--fader-key-block-size` are replaced by `--fader-key-size-md` and `--fader-key-size-lg`. New `KeyBed`: the shallow dark well a bank of keys shares, with `columns`, `className` and `render`; it has no role or name of its own. A keycap is not placed bare on glass or on the page: put it in a `KeyBed` or on a module.

Six colours moved by a step so that their 3:1 pairs hold at the grain's extremes: the light theme's `--fader-color-focus` and `--fader-color-well-edge`, `--fader-color-danger-edge-deep`, and the coral, orange and lilac `--fader-color-label-tape-*`.
