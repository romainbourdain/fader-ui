# Keycap spec

> Status: accepted · Source: operator's reference screenshot (2026-12-18), described in our own words; to be revisited after F1 (visual language) · Gap: `keycap`

## Purpose

A large mechanical key that latches on and off, used to pick one or several options in a hardware-styled panel (sources, channels, modes). It replaces a toggle button when the choice deserves physical presence.

## Anatomy

From back to front:

1. **Wall**: the side of the key, a darker shade of the cap colour, visible as a band below the face. It carries the key's drop shadow.
2. **Face**: the top of the key, a rounded rectangle lit from above (a soft highlight fading down from the top edge, a thin bright rim at the top).
3. **Status light**: a small horizontal pill near the top-right corner. Dark and recessed when off; warm, bright and glowing when on. Decorative.
4. **Glyph** (optional): a decorative symbol at the top-left of the label area.
5. **Label**: bold text, bottom-left aligned, the accessible name.

## States and variants

- **Tones**: cream, orange, lilac, ink. Each has a face colour, a darker wall and a label colour with at least 4.5:1 contrast on the face.
- **Rest**: the face sits a full wall height above the base.
- **Pressed (pointer down)**: the face travels most of the way down; the wall shortens and the drop shadow tightens.
- **On**: the face rests halfway down (latched) and the light glows. Off and on are distinguishable without colour (position and glow).
- **Focus**: a clear ring around the key, offset from the face.
- **Disabled**: faded, not interactive, no press movement.

## Interaction and keyboard

WAI-ARIA toggle button: `button` with `aria-pressed`. Click, tap, Space or Enter toggles. Controlled and uncontrolled use are both supported.

## Motion

Press and release take about 90 ms with a quick, slightly springy ease; the light fades in about 160 ms. Under reduced motion, changes are instant.

## Visual description

Roughly 1.25 : 1 width to height, large corner radius (about a fifth of the height). The wall is about a twelfth of the key height. The light is about a fifth of the key width and very thin. The label is large (about 1.4× body text).

## Accessibility

Name from the label only; light and glyph are hidden. Contrast of the label is checked against both ends of the face gradient (the highlighted top and the plain face), and the lower of the two is the one recorded. The light has a dark rim so that, lit, it still stands out at 3:1 or more from a pale face.

## Out of scope

Momentary (non-latching) keys: that is `Button`. Groups with single selection: `ToggleGroup`.
