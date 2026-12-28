# Fader spec

> Status: draft · Source: no fader appears in the references. This spec applies the shared language of [visual-language.md](visual-language.md) (itself drawn from the operator's reference screenshot of 2026-12-18 and the public reference website), and the operator's direction of 2026-12-20 that Slider and Progress reuse the fader's parts. Almost everything here is therefore a fader-ui choice; the main ones are marked **Decision**. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md) and the operator's decisions of that day; the amended statements are marked *visual-refresh*. · Gap: `fader`

Register: **instrument** ([visual-language.md](visual-language.md), *Two registers*). Materials, light, elevation, well interior, fills, shared states, focus and motion come from that spec. This spec also defines the **groove**, **fill** and **cap** that `Slider` and `Progress` reuse (see *Parts reused by Slider and Progress*); they have no spec of their own.

## Purpose

A vertical instrument control that sets one value by sliding a cap along a slot, like a channel fader on a mixing desk. Several faders side by side make values easy to compare at a glance. Use `Knob` when space is square and compact, and `Slider` for an ordinary form field or a horizontal control.

## Anatomy

From back to front. Only the Base UI range input is exposed to assistive technology; every drawn part is `aria-hidden`.

1. **Scale**: ticks and end marks printed straight onto whatever the fader sits on (see *Scale*).
2. **Groove**: a long *sunken deep* slot (visual-language lists fader grooves at that level) with full pill ends, a dark interior (*Well interior*) and an edge line (see *Visual description*).
3. **Fill**: an accent material inside the groove (visual-language *Fills*), chosen with the fill tone below, from the minimum end (bottom) to the cap's index line (visual-language *Fills*).
4. **Cap**: a *raised high* matte plastic block across the groove, with the fader-cap radius (visual language, *Shape*). Its **wall** shows as a band below the face (the raised-high wall, which does not change; the taller *key wall* is for keycaps only; *visual-refresh*); its **face** has a shallow dish across the middle.
5. **Index line**: a thin printed line across the cap face, in the dish. It marks the value against the scale.
6. **Label** and **readout** (optional): the name (Base UI `Slider.Label`) and the value text (`Slider.Value`, see *Value text*), caption size, tabular figures, below the fader (channel-strip style).

**Decision:** the fader looks the same on every surface (glass in both themes, every module material, the canvas). It has no plate of its own and nothing in it changes with the surface, except the scale's ink, which uses the surrounding text colour.

### Scale

- Ticks on the **inline-start side** of the groove: the left in a left-to-right layout, the right in a right-to-left one. **Decision:** the consumer may hide the scale; it is never on both sides.
- Major ticks are about twice as long as minor ones and a little thicker. Default: majors at both ends and every quarter of the range, four minor ticks between majors.
- End marks: "+" beside the maximum end and "−" beside the minimum end, caption size. They are text.
- Ticks sit exactly where the index line is for that value. The index line travels over the scale's whole span, and the groove extends past each end by half the cap's length so the cap always sits over the groove. This is Base UI's `thumbAlignment="edge"` (the Thumb is inset within the Control); the Implementer does not compute the inset by hand.
- Ticks start beyond the cap's half-width plus a small gap, so the moving cap never covers them. The focus ring is drawn around the whole control (see *States and variants*), so it never covers them either.
- **Ink**: ticks use the **muted text** role and end marks the **text** role **provided by the surface the fader sits on**: a module card, a glass card and the canvas each provide both roles to their contents (see the [card spec](card.md)). The fader reads those two roles and never needs to know which surface it is on.

### Parts reused by Slider and Progress

**Decision (operator, 2026-12-20):** Slider and Progress are instruments built from the fader's parts.

| Part | Fader | Slider | Progress |
|---|---|---|---|
| Groove | vertical, *sunken deep*, about a third of the cap's width thick | horizontal, *sunken*, about 0.4× body text thick | horizontal, same as Slider |
| Edge line and dark interior | yes | yes | yes |
| Fill | from the minimum to the index line | from the minimum to the thumb's centre; with two thumbs (a range), between them | from the start to the value |
| Cap | *raised high*, dish and index line | **thumb**: a smaller cap, *raised low*, a short pill about 1.5× body text across the groove and 1× along it, no dish or index line (the fill's end marks the value); same tone and outline as the fader cap; at least 24 × 24 CSS px of hit area | none |
| Scale | inline-start side, or none | none | none |
| Base UI part | `slider`, vertical | `slider`, horizontal | `progress` (Root, Track, Indicator, Label, Value) |

**Fill tone (Decision, operator, 2026-12-21):** Fader, Slider and Progress each take `tone` (`'teal' | 'coral' | 'orange' | 'lilac'`) on their root. The default was `'teal'`; that part is **superseded (operator, 2026-12-28, *visual-refresh*)**: the default is `'orange'`, the default accent. It sets the fill's accent material only; the cap keeps the one cream tone of *Cap tone*.

A range Slider gives each thumb its own accessible name through the Thumb's `getAriaLabel` ("Minimum price", "Maximum price").

## States and variants

Shared states apply, with these specifics:

- **Hover** (pointer only): the cap face brightens slightly.
- **Dragging** (**Decision**): while Base UI reports a drag (`data-dragging`), the cap settles about a third of its wall and its shadow tightens. A fader cap does not push in, so it never takes the full press depth. Grabbing cursor.
- **At an end**: the cap stops at the end of the scale; the fill is empty at the minimum and full at the maximum, and the groove stays visible in both cases.
- **Focus visible**: the two-tone ring (visual-language *Focus*) is a rounded rectangle drawn **outside the whole control**: groove, cap travel, scale and end marks. It does not move with the cap and never has to fit between parts.
- **Disabled**: shared fade (cap, fill and scale together); no drag or keys.
- **Sizes** (**Decision**): small and medium (default). Medium cap: about 2.5× body text across the groove and 1.5× along it (about 5 : 3); small is about two thirds of that. The length is the consumer's choice; the default travel is about 12× body text, the minimum about 6×.
- **Cap tone** (**Decision**): one, a pale cream cap with a dark outline and an ink index line, in both themes. It was a deliberate departure from the rule that neutral instruments defaulted to ink in the dark theme; that rule is gone (*visual-refresh*: neutral instruments are cream in both themes), so the cap is no longer an exception. The reason stands: an ink cap would fall below 3:1 against the dark groove under it and against dark surfaces. See *Accessibility*.

## Interaction and keyboard

Pattern: **WAI-ARIA slider**, vertical. Base UI `slider` with `orientation` vertical: Root, Control (the hit area: groove and cap), Track (the groove), Indicator (the fill), Thumb (the cap, hosting the range input), plus Label and Value.

- **Drag** (Base UI): pressing on the cap keeps its value until the pointer moves, and the offset between the pointer and the cap is kept during the drag. Pressing on the groove elsewhere moves the cap there and continues as a drag. The cap follows the pointer along the groove only. Change and commit events are Base UI's (`onValueChange` while dragging, `onValueCommitted` on release).
- **Keyboard** (Base UI, unchanged): Arrow Up / Right +1 step, Arrow Down / Left −1 step; Page Up / Page Down and Shift + arrow by the large step; Home / End to minimum / maximum.
- **Right-to-left**: the keys follow Base UI, which takes the direction from its `DirectionProvider` (not from the `dir` attribute): under right-to-left, Arrow Left increases and Arrow Right decreases, even on this vertical slider. The scale moves to the inline-start side (the right). Nothing else mirrors: the maximum stays at the top.
- **Value text**: Base UI's own `format` prop only takes number-format options, which cannot say "−6 dB". The consumer gives one function that turns a value into text; the fader feeds it to the Thumb's `getAriaValueText` (for `aria-valuetext`) and to `Slider.Value` as its `children` function (for the readout), so both always say the same. Without it, the plain formatted number is used. Slider and Progress use the same mechanism (Progress through its Root's `getAriaValueText` and its Value's `children` function).

## Motion

- The cap and the fill follow the pointer and the keys at once, without easing (visual-language *Motion*); values set by the app jump too. Hover and the dragging settle use the press timing (about 90 ms) and are instant under reduced motion. Slider behaves the same.
- **Progress** (**Decision**): a change of value slides the fill's end with an ease-out of about 160 ms, because progress jumps in coarse steps; under reduced motion it jumps.
- **Indeterminate progress** (**Decision**): a fill segment about a quarter of the groove's length travels from start to end and repeats (about 1.5 s per pass). Under reduced motion it is replaced by a still, **dashed** fill: short segments of the fill's accent with dark gaps along the whole groove, drawn as separate shapes (not a gradient) so they survive forced colours. It cannot be mistaken for a full bar, and `aria-valuenow` is absent (Base UI omits it when the value is null); the label says the work is in progress.

## Visual description

- **Groove**: about a third of the cap's width thick, pill ends, dark interior in both themes and on every material (*Well interior*). Its top inner edge is shadowed (*Sunken deep*). **Edge line** (**Decision**): a thin pale line all round the groove, a real line rather than a faint lip. The groove is therefore two-toned, a pale edge around a dark interior: on pale surfaces the dark interior stands out, on dark surfaces the pale edge does (see *Accessibility*).
- **Fill**: the accent's face colour, inset from the edge line by a hairline of dark interior, with pill ends and a faint lighter line along its lit side. It is material, not light: no glow.
- **Cap**: cream matte plastic with the shared vertical gradient and top rim, and no grain (*visual-refresh*: the grain is for module panels and keycaps only; the slider thumb has none either), a darker cream wall below, and a thin dark outline around face and wall. The dish is a soft darker band across the face's middle, lighter towards the cap's ends, so the cap looks shaped for a fingertip. The index line is ink.
- **Light**: from above, so the cap's wall shows at its bottom edge and its shadow falls downward onto the groove and the surface.
- **On glass and on a module panel** the fader is identical; only the scale's ink follows the roles the surface provides. On an accent module the dark groove keeps a fill of the same accent visible.
- **Themes**: groove, fill and cap are objects and do not change with the theme; shadows deepen and highlights dim slightly in the dark theme.

## Accessibility

- Role `slider` with `aria-orientation` vertical and min, max, now and value text from the Base UI input. Name from `Slider.Label`, or `aria-label` when there is no visible label. Progress: role `progressbar` from Base UI `progress`, named by its Label.
- **Groove boundary on every surface**: no single colour reaches 3:1 against both a cream and an ink surface, so the groove has two tones. On pale surfaces (cream, the accents, milky glass, light canvas) the dark interior reaches 3:1 against the surface; on dark ones (ink, smoked glass, dark canvas) the pale edge line does. The edge line and the interior reach 3:1 against each other. This holds for Slider and Progress, including directly on glass.
- **Cap** (**Decision**: cream, not ink): a pale cap reaches 3:1 against the dark groove under it and against dark surfaces; its dark outline reaches 3:1 against pale surfaces. An ink cap would vanish into the dark groove. The same holds for the Slider thumb.
- **Fill** at 3:1 against the groove interior (guaranteed by the dark *Well interior*). **Index line** at 3:1 against the cap face at its brightest and darkest points.
- **Ticks** reach 3:1 and **end marks** (text) reach 4.5:1 against the surface they are printed on; this holds because they use the text roles that surface provides, which are already checked at those ratios.
- The value is shown by the cap's position against the scale, by the fill's length, and as text; never by colour alone.
- **Focus**: the two-tone ring around the whole control, 3:1 on every material, glass tint and canvas. Target at least 24 × 24 CSS px.
- **Forced colours**: groove outlined in system text, fill in system highlight, cap as a button-face block with a button-text border and index line, focus in system highlight. Indeterminate progress keeps its dashes (separate shapes), so it never reads as 100 %.
- Screen-reader swipe gestures adjust the value through the range input.

## Out of scope

For a later version: horizontal faders (use `Slider`), wheel input, double-click reset, fine adjust with a modifier, read-only (Base UI's slider has no read-only support), more cap tones, ticks on both sides, tick labels ("0", "−10"), bipolar (centre-out) fill and centre detents. Not planned: motorised or touch-sensing faders, a built-in level meter (that is `LevelMeter`), several values on one fader, non-linear travel (express dB in the value text).
