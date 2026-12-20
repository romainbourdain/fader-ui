# Fader spec

> Status: draft · Source: no fader appears in the references. This spec applies the shared language of [visual-language.md](visual-language.md) (itself drawn from the operator's reference screenshot of 2026-12-18 and the public reference website), and the operator's direction of 2026-12-20 that Slider and Progress reuse the fader's parts. Almost everything here is therefore a fader-ui choice; the main ones are marked **Decision**. · Gap: `fader`

Register: **instrument** ([visual-language.md](visual-language.md), *Two registers*). Materials, light, elevation, fills, shared states, focus and motion come from that spec. This spec also defines the **groove**, **fill** and **cap** that `Slider` and `Progress` reuse (see *Reuse by Slider and Progress*); they have no spec of their own.

## Purpose

A linear instrument control that sets one value by sliding a cap along a slot, like a channel fader on a mixing desk. Several faders side by side make values easy to compare at a glance. Use `Knob` when space is square and compact, and `Slider` for an ordinary form field.

## Anatomy

From back to front; everything except the Base UI range input is `aria-hidden`.

1. **Plate** (**Decision**): a flush rounded-rectangle plate (key radius) in the theme's neutral material, carrying the scale and the groove, so the fader reads on a glass surface. Inside a Card `module` panel the plate is dropped and the scale and groove sit on the panel. The module panel tells its faders; the consumer can force either (same rule as the knob).
2. **Scale**: printed ink beside the groove (see *Scale*).
3. **Groove**: a long *sunken deep* slot with full pill ends.
4. **Fill**: the orange material inside the groove, from the minimum end to the cap's index line.
5. **Cap**: a *raised high* matte plastic block across the groove, with the key radius. Its **wall** shows as a band below the face; its **face** has a shallow dish across the middle.
6. **Index line**: a thin printed line across the cap face, in the dish. It marks the value against the scale.
7. **Label** and **readout** (optional): name and value with unit, caption size, tabular figures, below the plate (channel-strip style).

## Scale

- Ticks on the start side of the groove (left in a vertical fader). **Decision:** the consumer may put them on both sides or hide them.
- Major ticks are about twice as long as minor ones and a little thicker. Default: majors at both ends and every quarter of the range, four minor ticks between majors. A stepped fader with up to about 12 steps shows one major tick per step and snaps to them (as the knob).
- End marks "+" at the maximum end and "−" at the minimum end, caption size.
- **Decision:** the consumer may give short labels for major ticks ("0", "−10", "−20"), caption size, tabular, on the outside of the ticks. A fader has room for them along its side, unlike a knob. The scale stays linear in the value; non-linear meanings (dB) go in the labels and the value text.
- Ticks sit exactly where the index line is for that value. The index line travels over the scale's whole span, and the groove extends past each end by half the cap's length so the cap always sits over the groove.

## States

Shared states apply, with these specifics:

- **Hover** (pointer only): the cap face brightens slightly.
- **Grabbed** (**Decision**, same as the knob): during a drag the cap settles about a third of its wall and its shadow tightens. A fader cap does not push in. Grabbing cursor.
- **At an end**: the cap stops at the end of the scale; the fill is empty at the minimum and full at the maximum, and the groove stays visible in both cases.
- **Focus visible**: the two-tone ring around the cap, concentric with its radius.
- **Disabled**: shared fade (cap, fill and scale together); no drag, wheel or keys.
- **Read-only** (**Decision**): focusable and announced, changes refused, no grabbed state.

## Interaction and keyboard

Pattern: **WAI-ARIA slider**, vertical. Base UI `slider` with `orientation` vertical: Root, Control (the hit area: groove and cap), Track (the groove), Indicator (the fill), Thumb (the cap, with its range input).

- **Drag**: pressing on the cap grabs it without moving the value; the offset between pointer and index line is kept during the drag. The Implementer checks that Base UI does this, and adds it if not. Pressing on the groove elsewhere moves the cap there and continues as a drag (Base UI's behaviour). The cap follows the pointer along the groove only; the other axis is ignored.
- **Wheel** (**Decision**, same as the knob): one step per notch, only while the fader has focus.
- **Double-click reset** (**Decision**, opt-in, same as the knob): with a consumer-given reset value (unity gain), double-clicking the cap returns to it.
- **Keyboard** (Base UI, unchanged): Arrow Up / Right +1 step, Arrow Down / Left −1 step; Page Up / Page Down and Shift + arrow by the large step; Home / End to minimum / maximum.
- **Value text**: `aria-valuetext` carries the value with its unit ("−6 dB"), from the consumer's format. The readout shows the same text.
- **Orientation** (**Decision**): vertical by default (maximum at the top). Horizontal is allowed (a crossfader), with the minimum at the start side and the cap turned a quarter turn. The light still comes from above, so in both orientations the cap's wall shows at its bottom edge and its shadow falls downward.

## Motion

The cap and the fill follow the pointer and the keys at once, without easing (visual-language *Motion*); values set by the app jump too. Hover and the grabbed settle use the press timing (about 90 ms) and are instant under reduced motion.

## Visual description

- **Sizes** (**Decision**): small and medium (default). Medium cap: about 2.5× body text across the groove and 1.5× along it (about 5 : 3). Small: about two thirds of that. The length is the consumer's choice; the default travel is about 12× body text, the minimum about 6×.
- **Groove**: about a third of the cap's width thick, pill ends. **Decision:** its interior is the dark well (near-ink) in both themes and on every material, so the orange fill always stands out from it. This departs from visual-language's *Sunken* track ("a shade darker than the panel"), because orange on a slightly darker cream cannot reach the 3:1 that its *Fills* rule asks for. Its top inner edge is shadowed and its bottom lip catches a faint highlight (*Sunken deep*).
- **Fill**: the orange face colour, inset from the groove by a hairline so a thin dark edge remains around it, with pill ends and a faint lighter line along its lit side. It is material, not light: no glow (visual-language *Fills*).
- **Cap**: matte plastic with the shared vertical gradient and top rim. The dish is a soft darker band across the face's middle, lighter towards the cap's ends, so the cap looks like it is shaped for a fingertip. **Decision:** default tone is the contrast neutral of what it sits on (ink cap on cream, cream cap on ink); the consumer may pick any material family (cream, ink, orange, lilac) to colour-code channels. The index line uses the cap material's text colour.
- **Ink**: ticks, end marks and labels use the text colour of the plate's or panel's material.
- **On glass**: plate, scale, groove and cap form a self-contained strip. **On a module panel**: scale, groove and cap sit on the panel's colour; on an orange module the groove is the dark well, so the orange fill still reads.

## Reuse by Slider and Progress

**Decision (operator, 2026-12-20):** Slider and Progress are instruments built from the fader's parts.

| Part | Fader | Slider | Progress |
|---|---|---|---|
| Plate | on glass; dropped on a module panel | none: the groove's dark interior and lip read on glass by themselves | none |
| Groove | vertical, about a third of the cap's width thick | horizontal by default, about 0.4× body text thick | horizontal, same as Slider |
| Fill | from minimum to the index line | from minimum to the thumb's centre; with two thumbs (a range), between them | from the start to the value |
| Cap | *raised high*, dish and index line | **thumb**: a smaller cap, *raised low*, a short pill about 1.5× body text across the groove and 1× along it, no dish or index line (the fill's end marks the value). At least 24 × 24 CSS px of hit area | none |
| Scale | yes, with end marks | none by default; optional ticks below | none |
| Wheel, double-click reset, grabbed settle | yes | no: Slider stays a plain Base UI slider | not interactive |
| Base UI part | `slider`, vertical | `slider` | `progress` (Root, Track, Indicator, Label, Value) |

Progress specifics:

- Role `progressbar`, named by its label, with the value as text (for example "40 %", or the consumer's format) shown in caption size beside or above the groove.
- **Decision:** a change of value slides the fill's end with an ease-out of about 160 ms, because progress jumps in coarse steps. Under reduced motion it jumps.
- **Indeterminate** (**Decision**): a fill segment about a quarter of the groove's length travels from start to end and repeats (about 1.5 s per pass). Under reduced motion it is replaced by a static full-length fill with diagonal hatching, which cannot be mistaken for a value; the label or text says the work is in progress.

## Accessibility

- Role `slider` with `aria-orientation` vertical and min, max, now and value text from the Base UI input. Name from the visible label, or `aria-label`.
- **Fill** at 3:1 against the groove interior; **groove boundary** at 3:1 against the plate or panel (on ink surfaces through its lip); **cap outline** at 3:1 against the groove and plate; **index line** at 3:1 against the cap face at its worst point. Ticks should reach 3:1, and tick labels 4.5:1.
- The value is shown by the cap's position against the scale, by the fill's length, and as text; never by colour alone.
- Focus: the two-tone ring, 3:1 on every material and both canvases. Target at least 24 × 24 CSS px.
- **Forced colours**: groove outlined in system text, fill in system highlight, cap as a button-face block with a button-text border and index line, focus in system highlight. Progress fill in system highlight.
- Screen-reader swipe gestures adjust the value through the range input.

## Out of scope

Motorised (moving by itself) and touch-sensing faders; bipolar (centre-out) fill and centre detents; a built-in level meter beside the groove (that is `LevelMeter`); several values on one fader; non-linear travel (taper); fine-adjust drag with a modifier.
