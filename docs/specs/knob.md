# Knob spec

> Status: draft · Source: operator's reference screenshot (2026-12-18) and the public reference website listed in [clean-room.md](../standards/clean-room.md), its hardware panel, viewed 2026-12-20 (look, and how its dial answers a drag), described in our own words. Statements marked **Decision** are fader-ui choices the reference does not show. · Gap: `knob`

Register: **instrument** ([visual-language.md](visual-language.md), *Two registers*). Materials, light, elevation, shared states, focus and motion come from that spec.

## Purpose

A rotary control that sets one value in a range (level, gain, tone, speed), for settings that deserve physical presence in a compact square. Use `Fader` when values are better read along a line (channels side by side) and `Slider` for an ordinary form field.

## Anatomy

From back to front; everything except the Base UI range input is `aria-hidden`.

1. **Dial plate** (**Decision**): a flush rounded-square plate (key radius) in the theme's neutral material, carrying the scale. It gives the knob its own solid ground on a glass surface. Inside a Card `module` panel the plate is dropped and the scale is printed on the panel, as in the reference. The module panel tells its knobs; the consumer can force either.
2. **Scale**: printed ink around the cap (see *Scale*).
3. **Collar**: a shallow round well a little wider than the cap; the cap's shadow lands in it.
4. **Cap**: a *raised high* metal cylinder. The **skirt** (its wall) shows as a band below the face, with fine knurled ridges all round. The **face** is a disc of fine circular brushing (*Metal* in visual-language).
5. **Pointer**: a short pale rounded line on the face, pointing outward. It is the value indicator.
6. **Label** (optional): visible name, caption or legend size, below the dial.
7. **Readout** (optional, **Decision**): the value with its unit, caption size, tabular figures, next to the label.

## Scale

- **Arc**: about 270°, centred on the top: minimum at about 7:30 on a clock face, maximum at about 4:30, the gap at the bottom (as in both references).
- **Ticks** on a ring outside the cap, separated from it by about a tenth of the cap radius (room for the focus ring). Major ticks are about twice as long as minor ones and a little thicker. Default: a major tick at each end and every eighth of a turn, three minor ticks between majors.
- **Decision:** a stepped knob with up to about 12 steps shows one major tick per step and snaps to them.
- **End marks**: "−" under the minimum end, "+" under the maximum end, caption size. **Decision:** replaceable by short end labels ("L"/"R", "0"/"10").

## States

Shared states apply, with these specifics:

- **Hover** (pointer only): the face's highlight strengthens slightly.
- **Grabbed** (**Decision**): during a drag the cap settles about a third of its wall and its shadow tightens; a knob does not push in, so it never takes the full press depth. Grabbing cursor.
- **At an end**: the pointer stops; further drag that way is ignored and dragging back responds at once (no dead zone).
- **Focus visible**: the two-tone ring is a circle around the cap, inside the tick ring.
- **Disabled**: shared fade; no drag, wheel or keys.
- **Read-only** (**Decision**): focusable and announced; changes refused; no grabbed state.
- Only the pointer (and the knurl) turns with the value. The brushed highlight stays put because it reflects a fixed light; that is what makes the cap read as metal.

## Interaction and keyboard

Pattern: **WAI-ARIA slider**. Base UI `slider` (Root, and Thumb with its range input) supplies the value model, keyboard, ARIA, form value and focus. Its Control maps pointer position along a straight track, which does not fit a dial, so the knob handles pointer input itself and sets the value through the slider's value API.

- **Drag** (**Decision**: linear, not angular). Pressing on the cap or tick ring grabs the knob without changing the value. Moving up or right increases, down or left decreases, and the two add up (the reference behaves this way). About 200 CSS px of travel sweeps the full range, whatever the knob's size. Angular drag (the pointer following the cursor round the centre) was rejected: it needs orbiting a small target, its resolution shrinks with the knob, a finger hides the part being turned, and crossing the bottom gap jumps between ends. Linear drag is the audio-software convention and behaves the same for mouse, pen and touch.
- **Fine adjust** (**Decision**): Shift while dragging makes travel ten times slower; pressing or releasing it mid-drag causes no jump.
- The drag captures the pointer and ends on release or cancel. Touch scrolling is blocked on the dial only.
- **Wheel** (**Decision**): one step per notch, only while the knob has focus, so an unfocused knob never steals page scroll.
- **Double-click reset** (**Decision**, opt-in): when the consumer gives a reset value (the neutral of a gain or pan), double-clicking the cap returns to it; otherwise double-click does nothing. Every value stays reachable by keyboard.
- **Keyboard** (Base UI, unchanged): Arrow Up / Right +1 step, Arrow Down / Left −1 step; Page Up / Page Down and Shift + arrow by the large step; Home / End to minimum / maximum. **Decision:** the dial never mirrors in right-to-left layouts (clockwise is always more).
- **Value text**: `aria-valuetext` carries the value with its unit and meaning ("−6 dB", "30 % left"), from the consumer's format. The readout shows the same text.

## Motion

Drag, wheel and keys turn the pointer at once, without easing (visual-language *Motion*); **Decision:** values set by the app jump too. Hover and the grabbed settle use the press timing (about 90 ms) and are instant under reduced motion.

## Visual description

- **Sizes** (**Decision**): small, medium (default), large; the cap is about 3×, 5× and 8× body text across, never under 24 CSS px. Small omits minor ticks.
- **Proportions**: tick ring outer radius about 1.35× the cap radius; skirt band about a twelfth of the cap diameter; pointer from about 55 % to 85 % of the face radius, about a twentieth of the diameter thick.
- **Light**: the face brightens towards the top, and the brushing shows two soft opposite highlight bands (upper left, lower right). The knurl is bright at the top of the skirt and fades downward. The shadow falls straight down into the collar.
- **Cap finishes** (**Decision**): *graphite* (dark metal, pale cream pointer; the reference) and *aluminium* (pale metal, ink pointer). The default follows the surface for contrast: graphite on cream, orange and lilac; aluminium on ink. On glass the plate follows the theme, so the default is graphite in light and aluminium in dark.
- **Ink**: ticks and end marks use the text colour of the plate's or panel's material.
- **On glass**: plate, collar and cap form a small self-contained instrument. **On a module panel**: cap, collar and scale sit on the panel's colour (a graphite knob with ink ticks on orange, as in the reference).

## Accessibility

- Role `slider` with min, max, now and value text from the Base UI input. Name from the visible label, or `aria-label`.
- **Pointer**: 3:1 against the face at its worst point, including the highlight band. It is the graphic that conveys the value.
- **Cap outline** (skirt highlight, collar edge): 3:1 against the plate or panel; this is why the finish follows the surface. Ticks should also reach 3:1.
- Value is shown by angle against the scale and as text, never by colour.
- Focus: the two-tone ring, 3:1 on every material and both canvases. Target at least 24 × 24 CSS px.
- **Forced colours**: the cap becomes a circle with a system-text border, pointer and ticks in system text, focus in system highlight.
- Screen-reader swipe gestures adjust the value through the range input.

## Out of scope

Endless encoders and push-to-click knobs; a coloured value arc, bipolar (centre-out) display and centre detents; ranges and concentric knobs; per-tick numbers and non-linear scales (express dB in the value text); angular drag.
