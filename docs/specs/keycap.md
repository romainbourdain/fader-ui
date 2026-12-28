# Keycap spec

> Status: accepted · Source: operator's reference screenshot (2026-12-18), described in our own words. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md) (the same public reference, viewed 2026-12-28, and the operator's decisions of that day); the amended statements are marked *visual-refresh*. · Gap: `keycap`
>
> Keycap is an **instrument** at the *raised high* level of [visual-language.md](visual-language.md), with the taller *key wall* (*visual-refresh*). Materials, light, depth, focus, shared states and motion come from that spec; this one only adds what is specific to a key.

## Purpose

A large mechanical key that latches on and off, used to pick one or several options in a hardware-styled panel (sources, channels, modes). It replaces a toggle button when the choice deserves physical presence.

## Anatomy

From back to front:

1. **Wall**: the side of the key, a darker shade of the cap colour, visible as a band below the face, with one soft vertical sheen (*visual-refresh*). It carries the key's drop shadow.
2. **Face**: the top of the key, a rounded rectangle lit from above (a soft highlight fading down from the top edge, a thin bright rim at the top). It is dished (*visual-refresh*): a soft lighter line runs just inside its edge, so the top reads as a sculpted surface and not as a flat tile.
3. **Status light**: a small horizontal pill near the top-right corner. Dark and recessed when off; warm, bright and glowing when on. Decorative.
4. **Glyph** (optional): a decorative symbol at the top-left of the label area. On a large key it is about a third of the face's width (*visual-refresh*).
5. **Label**: bold text, bottom-left aligned, the accessible name.

## States and variants

- **Tones**: the six materials of visual-language *Colour roles* (the neutrals cream and ink, the accents teal, coral, orange and lilac), each with its face, face top, wall, rim and text roles; the label keeps at least 4.5:1 on both ends of the face. Without a tone, the key is cream in both themes (**Decision (operator, 2026-12-28)**, *visual-refresh*; before: the theme's neutral material, cream in the light theme and ink in the dark theme).
- **Rest**: the face sits a full wall height above the base.
- **Pressed (pointer down)**: the face travels most of the way down; the wall shortens and the drop shadow tightens.
- **On**: the face rests halfway down (latched) and the light glows. Off and on are distinguishable without colour (position and glow).
- **Focus**: the two-tone focus ring of visual-language *Focus*, offset from the key's footprint, wall included (*visual-refresh*: "offset from the face" before; the accessibility standard, *Visual* 2, already puts the ring round the wall, and the taller wall makes the difference visible).
- **Disabled**: the shared disabled look (visual-language *Shared states*): faded, not interactive, no press movement.
- **Sizes** (*visual-refresh*): *medium* (default; a footprint of about 7× the body text size a side) and *large* (about 9×), through a `size` prop (`'md' | 'lg'`, rendered as `data-size`). The key radius, the wall's share of the height and the light's proportions are the same at both sizes. The legend keeps the *legend* role at both sizes.

## Interaction and keyboard

WAI-ARIA toggle button: `button` with `aria-pressed`. Click, tap, Space or Enter toggles. Controlled and uncontrolled use are both supported.

## Motion

As in visual-language *Motion*: the key goes down quickly and returns with a slight spring, in about 90 ms; the light fades in in about 160 ms and out in about 250 ms. Under reduced motion, changes are instant.

## Visual description

The footprint, wall included, is close to square, and the face is slightly wider than tall, about 1.2 : 1 (**Decision (operator, 2026-12-28)**, *visual-refresh*; before: roughly 1.25 : 1 width to height with a wall about a twelfth of the key height, which read as a flat tile). The key radius of visual-language *Shape* is one value at both sizes. The wall is the *key wall*, about a sixth of the key's total height (*visual-refresh*). The light is about a fifth of the key width and very thin. The label uses the *legend* typography role (bold, about 1.4× body text).

## Key bed

**Decision (operator, 2026-12-28; *visual-refresh*):** keys in a group sit together in a **key bed**. It is a part of the keycap family, specified here, and not a catalogue item of its own. Observed on the reference: its three keys stand in one black bed, almost touching.

- **What it is.** A shallow well at the *sunken* level (visual-language lists key beds there) with the dark *Well interior*: a rounded rectangle a little larger than the keys it holds. It has the same two boundary lines as the `Pad` well and the `Switch` bezel, a dark rim just inside its edge and a pale edge line outside it, so it reads the same on a module panel and directly on glass.
- **What it houses.** Keycaps only, one or more, all of one size, in source order: in a single row by default, or in a grid of equal cells when the bed is given a number of columns. The gap between two keys, and between a key and the bed's edge, is about a twentieth of a key's side. The bed's radius is the key radius plus that gap: the bed is concentric with its keys, not with the panel it sits on, and it keeps this radius at a module's inset, where it is rounder than a well would be. Each key's drop shadow falls on the bed's floor. Keys that do not fit the width wrap onto a new line of the same bed, in source order; nothing scrolls sideways.
- **API** (proposed; the Implementer settles the names within [components.md](../standards/components.md)). A second small component beside `Keycap`, as `LedLight` sits beside `Led`: `KeyBed`, which takes its keys as children, `columns` (a whole number; without it the keys stand in one row and wrap by width), a `className` and a `render` prop to choose its element. Keycap is a single function (*Shape* rule 2), so the bed is not a `Keycap.Bed` part. It has no variant: the keys choose their own tones and size.
- **States.** None of its own. The bed is not interactive: it has no hover, pressed, focus, selected or disabled look. The keys keep theirs: a pressed or latched key sinks into the bed, and a disabled key fades alone.
- **Focus.** A key's focus ring goes round its footprint. The gap in a bed is narrower than the ring, so the ring is drawn above the neighbouring keys and above the bed's edge; the bed never clips it.
- **Accessibility.** The bed is presentational grouping: a plain `div` with no role, whose lines and floor are decorative. Each key stays an independent toggle button (`aria-pressed`) with its own tab stop; the bed adds no keyboard model, no roving focus and no single selection (that is `ToggleGroup`). When the keys form a set with a meaning ("Sources", "Transport"), the consumer gives the bed `role="group"` and a name with `aria-label` or `aria-labelledby`, as for a `Rack.Row`. The bed never adds a name by itself, because a name on a plain `div` is prohibited in ARIA 1.2.
- **Contrast risks**, to be measured in both themes, on cream, ink and accent modules and on glass over both canvases: the bed's boundary against the surface (3:1; the dark rim on pale faces, the edge line on dark ones) and the focus ring where it crosses the bed's floor. A key needs no ratio against the floor, because its label identifies it; an ink key on the dark floor is still the pairing to look at first, since only its rim, its wall and its light set it apart.
- **Forced colours.** The bed is outlined in a system colour and its shading disappears.
- **Without a bed.** A single key, or keys spaced apart on a module (the column of keys of a channel strip), stand on the module panel as before; a bed is for a bank of keys that touch. A keycap is not placed bare on glass or on the canvas (visual-language *Housing*).

## Accessibility

Name from the label only; light and glyph are hidden. Contrast of the label is checked against both ends of the face gradient (the highlighted top and the plain face), and the lower of the two is the one recorded; on the grained face the worst speck at each end counts (visual-language *Grain*; *visual-refresh*). The light has a dark rim so that, lit, it still stands out at 3:1 or more from a pale face.

## Out of scope

Momentary (non-latching) keys: that is `Button`. Groups with single selection: `ToggleGroup`.
