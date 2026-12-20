# Flip clock spec

> Status: draft · Source: operator's reference screenshot (2026-12-18) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-20 (its split-flap clock module, dark page only), described in our own words. Statements marked **Decision** are fader-ui choices the reference does not show. · Gap: `flip-clock`

## Purpose

A split-flap display for short numeric readouts: a time of day, a countdown, a score or a counter. It is an **instrument** (see *Two registers* in [visual-language.md](visual-language.md)): use it when a number is the centrepiece of a module and deserves a physical, mechanical look. For numbers inside running text or tables, use plain tabular text; for letters, icons or pixel art, use `DotMatrix`.

The component only displays. **Decision:** it never reads the clock or runs a timer ([components.md](../standards/components.md), *Behaviour*): the consumer passes the value and changes it.

## Anatomy

From back to front:

1. **Bezel and well**: a thick rounded bezel in dark ink, with a lighter rim, around a *sunken deep* recess with a near-black interior, holding every flap. **Decision:** the bezel and well are part of the component, so the display reads the same on any surface.
2. **Flap tiles**: one per character, grouped. Each tile is a rounded ink block split by a horizontal **hinge line** at mid-height. The upper half is slightly lighter than the lower half, and each tile casts a short shadow into the well.
3. **Character**: printed on the tile, heavy, tabular, in the palest cream. The hinge line crosses it.
4. **Separator** (optional, decorative): between groups, two small round lights stacked vertically (for `:`) or one low light (for `.`).
5. **Glass front**: the *dark glass* display front from the visual language (*Materials*): a faint reflection band across the upper part of the window, over the flaps. Decorative.

## Data model

- **Decision:** the value is a **string** the consumer has already formatted (`"07:59"`, `"0042"`, `"-3"`). Time and counter are not separate modes, and the component never pads, rounds or localises. 12- or 24-hour formatting, leading zeros and an AM/PM marker are the consumer's job; a marker goes beside the clock (for example in the card's aside slot, `Card.Aside`), not on a flap.
- **Characters**: each of `0`–`9`, `-` and space (a blank flap) takes one tile. `:` and `.` are separators: they split groups and take no tile. Any other character is a consumer error; **Decision:** it shows as a blank flap, a development warning is logged, and the text alternative reads it as a space (the text alternative always follows the value as drawn).
- **Digit count** is the number of tile characters in the value. Consumers keep it fixed (`"0042"`, not `"42"`) so the layout does not jump. When the length changes, the display lays out again with no flip.
- **Decision:** the tiles always run left to right, also in a right-to-left container, as numerals do: the tile row carries `dir="ltr"`, while the display's own placement in the page follows the container's direction.

Proposed API (Implementer refines it within [components.md](../standards/components.md)): `value` (string), `label` (accessible name, or `aria-labelledby`), `valueText` (spoken text when the characters alone are unclear, such as "42 tasks done"), `announce` (`'off' | 'polite'`, default `'off'`), `flip` (boolean, default `true`; `false` changes characters instantly, see *Motion*).

## States and variants

- **Rest**: every tile shows its character flat.
- **Flipping**: a tile whose character changed is mid-animation (see *Motion*). Only tiles that change move.
- **Decision:** one material, no tones. Flaps are ink with cream characters in both themes (materials do not invert, see *Colour roles* in the visual language). The separator lights use the *pixel orange* light.
- **Decision:** the separator is static. The reference blinks it; a permanent blink is a distraction and would need a pause control (WCAG 2.2.2).
- Not interactive: no hover, focus, pressed or disabled state.

## Interaction and keyboard

None. It is not focusable and takes no input. Setting a value (as the reference does by dragging the digits) is the job of a separate control the consumer pairs with it.

## Motion

- **What triggers a flip**: a change of a tile's character after mount. The first render, a length change and a theme change show the value directly.
- **Per tile**: the upper half of the old character falls forward around the hinge, uncovering the upper half of the new one; then the lower half of the new character lands over the old lower half. About 160–250 ms per tile (the *Split-flap digit* row of the visual language's motion table), the fall accelerating and the landing ending with a slight settle. The falling half darkens as it turns away from the light.
- **Decision:** a tile goes straight from the old character to the new one; it does not cycle through the characters in between.
- **Decision:** when several tiles change at once (`07:59` to `08:00`), they start from the rightmost and stagger leftwards by about a fifth of a flip each, like a mechanism carrying over.
- **Decision:** if the value changes again during a flip, the tile finishes its current flip quickly and then flips once to the latest character. Intermediate values are dropped, never queued.
- **Reduced motion**: the new character replaces the old one instantly, with no rotation and no stagger.
- **Flipping off** (**Decision**): `flip={false}` gives the same instant change for everyone. It exists for WCAG 2.2.2 (Pause, Stop, Hide): a display that updates by itself for more than five seconds, such as a clock showing seconds, is moving content. The consumer drives the updates, so a consumer that updates the value every second MUST give users a way to pause or hide it (or turn flipping off); the component alone cannot meet 2.2.2.

## Visual description

- **Tile**: about two thirds as wide as tall, corner radius about a tenth of its width. The character is about 0.7 of the tile height, set tight. The hinge line is very thin (about a thirtieth of the tile height), dark, with a hairline highlight just below it; it may show tiny pins at both ends.
- **Spacing**: tiles in a group are about a twelfth of a tile width apart; groups are about a third of a tile width apart, with the separator centred in that gap. Separator lights are about a tenth of the tile width across, placed at one third and two thirds of the tile height.
- **Well**: inset from the tiles by about a sixth of a tile width on every side; its radius is concentric with the tiles' (tile radius plus the inset).
- **Light**: one light from above. Upper halves catch a faint top rim; lower halves fade darker towards the bottom. The lit separator has a small halo. The glass front's reflection band is faint, covers roughly the upper third of the window, and stays the same while the flaps move.
- **Bezel**: thick and rounded, about a fifth of a tile width, with a lighter rim on its top edge; it frames the well like a display window.
- **Size** (**Decision**): no size prop. The character is anchored at 1em of the component's font size, so the tile is about 1.4em tall and 0.95em wide; consumers size the display with `font-size`.
- **Where it sits**: on a `Card` module, typically under the title (top-left) with a status (a switch, LEDs) top-right and a caption row below, as in the reference. On cream, orange and lilac modules the dark bezel stands out strongly; on an ink module its lighter rim separates it. On glass (dark smoked or milky pale), the opaque bezel is not blurred and reads as a solid object set into the glass.

## Accessibility

- **Role and name** (**Decision**): the root has `role="group"`, named by `label` or `aria-labelledby` (usually the card title). A consumer showing elapsed or remaining time (a countdown) may pass `role="timer"` instead. No WAI-ARIA APG pattern covers clocks, so this follows the accessibility standard's rule for custom displays: presentational parts with a text alternative.
- **Text alternative**: inside the root, the value as drawn (or `valueText` when given) is rendered once as visually hidden text that is always current and never live. Tiles, separators, bezel and glass front are `aria-hidden`.
- **Announcements** (**Decision**): `announce` is `'off'` by default, so a clock never speaks on its own; a screen reader user reads the current value when they reach it. `'polite'` is for counters whose changes matter (a score, tasks done). It adds a second node, a polite live region separate from the text above, rendered empty from the first render (a region inserted together with its content is ignored by several screen readers). That region is written only when the throttle allows, and emptied again after it has spoken, so browse mode never reads the value twice. The throttle: a value is announced once it has stayed the same for about one second; a value that keeps changing is announced at most once every five seconds, always with its latest value. So a steady value is announced about a second after it settles, and a running counter speaks every five seconds at most.
- **Contrast**: cream characters on ink tiles reach 4.5:1 at both the lighter upper half and the darker lower half (the lower value is recorded), and also under the reflection band, which must not lower them below that (*Accessibility → Displays* in the visual language). The hinge line must not cut the character so deeply that it becomes illegible. Lit separators reach 3:1 against the well, but they carry no information the text alternative lacks.
- **Forced colours**: tiles keep a system-colour border, characters use the system text colour, and the hinge line stays visible.
- **Reduced motion**: as above.

## Out of scope

- Letters, symbols beyond `-`, and full split-flap message boards (use `DotMatrix` for text and glyphs).
- Reading the time, ticking, timers and countdown logic.
- Setting the value by pointer or keyboard.
- A blinking separator, flip sounds, and cycling through intermediate characters.
- A pause control: pausing is the consumer's job (see *Flipping off*).
- Locale-aware number formatting.
