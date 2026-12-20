# Level meter spec

> Status: draft · Source: operator's reference screenshot (2026-12-20) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-20 (its interactive machine: a perforated voice grille whose holes light with the voice level), described in our own words. Statements marked **Decision** are fader-ui choices the reference does not show. · Gap: `level-meter`

Register: **instrument** (operator decision, 2026-12-20). It follows [visual-language.md](visual-language.md): *Dark glass*, *Light*, *Light colours* and *Motion*.

## Purpose

Shows a measured level that changes over time (audio level, voice activity, signal strength, load) as discrete lights. It is a measurement, not a control and not a task's completion: setting a value is `Fader` or `Slider`, completion is `Progress`, a single on/off state is `Led`.

It has two forms. **Decision:** both are one component with a `variant`:

- **Bar** (default): a row of segments in a dark glass window that light from one end up to the value.
- **Grille**: a perforated speaker grille whose holes light from the centre outwards as the level rises.

## Anatomy

Bar, from back to front:

1. **Bezel**: a thick, rounded ink frame with a lighter rim, carrying a short drop shadow. **Decision:** ink in both themes, like every display.
2. **Window**: dark glass, with the soft reflection band along its upper or light-facing edge.
3. **Segments**: one light per step. Unlit, a dim cell of the glass that stays visible; lit, a core and a short halo (as *Light*, emitted light).
4. **Peak marker** (optional): one segment lit alone above the bar (see *Data model*).
5. **Scale** (optional, decorative): printed ticks on the panel beside the window, a longer tick at each zone threshold.
6. **Label** and **value readout** (optional): printed on the panel outside the window, caption size, tabular numerals for the value.

Grille, from back to front:

1. **Plate**: a round or rounded-rectangle area of material with holes cut through it. On a `Card` module the plate is the module's own material (the reference cuts the grille straight into a saturated module). **Decision:** standalone, the grille brings its own plaque in one of the material tones (cream, ink, orange, lilac; default the theme's neutral) with a panel rim and shadow.
2. **Holes**: small round recesses on a regular grid, clipped to the plate's outline. Unlit, dark, with a shadow under the top inner edge. Lit, they glow from behind, with a short halo on the plate around them.

The bezel, window, segments, scale, plate and holes are decorative (`aria-hidden`); the meaning is carried by the meter's role and value (see *Accessibility*).

**On glass or on a module:** the bezel and plaque make the meter a self-contained object, so it reads on a translucent glass surface. On a `Card` module, the bar's bezel sits in a sunken-deep well and the grille may drop its plaque and use the module's material.

## Data model

- **Range:** `min` and `max` (default 0 and 100), any numbers, so a decibel range (for example −60 to 0) works as given. The value is clamped to the range. The meter maps linearly; any curve (dB, logarithmic) is the consumer's.
- **Segments** (bar): **Decision:** 12 by default, from about 5 to 40. A segment lights once the value reaches the middle of its slice (round to the nearest segment), so `min` lights none and `max` lights all. Segments are never partly lit. **Decision:** the count sets the meter's length (segments keep their proportions); the meter does not stretch to its container.
- **Orientation** (bar): **Decision:** vertical by default, filling bottom to top; horizontal fills from the inline start, so it mirrors in a right-to-left container.
- **Zones** (bar): optional `warning` and `danger` thresholds in the value's units. Segments below `warning` light *success* green, from `warning` the *warning* amber, from `danger` the *danger* red (*Light colours*, status). **Decision:** without thresholds, every segment lights in one display colour (pale yellow by default; orange or lilac on request). The current zone is exposed as `data-zone` (`normal`, `warning`, `danger`).
- **Peak** (bar, optional): a value supplied by the consumer, at or above the current value. Its segment stays lit while the segments between the bar and it are unlit. **Decision:** the meter neither computes nor times the peak (components do not read the clock, `components.md`); the consumer holds and releases it.
- **Grille:** the value sets the radius of a lit disc centred on the plate: at `min` every hole is dark, at `max` every hole is lit. **Decision:** holes on the disc's edge light at half brightness, so the edge is soft; the pattern depends only on the value, so a given value always draws the same picture. One display colour (pale yellow by default); zones and peak do not apply.
- **Role:** **Decision:** built on Base UI `meter` (`Meter.Root`, `Meter.Label`, `Meter.Track`, `Meter.Indicator`, `Meter.Value`), so by default it is `role="meter"` with the value, range and value text. A consumer may mark it **decorative** (for example a voice grille next to a visible "Speaking" text): the whole meter is then hidden from assistive technology, and the information MUST appear elsewhere.

## States and variants

- **Silent** (value at `min`): every light unlit; the window or grille is still fully visible, so silence reads as "on, nothing" rather than "missing".
- **Active:** lit segments or holes up to the value.
- **Warning / danger** (bar with zones): the lit tip changes hue, **and** zones are separated by a wider gap between segments, **and** an optional threshold tick marks them on the scale. Danger is always the far end. Colour is never the only cue.
- **Peak shown:** one lit segment above a dark gap.
- **Sizes:** **Decision:** two: *compact* (fits beside a line of body text) and *instrument* (beside a fader or knob).
- No hover, pressed, focus or disabled states: the meter is not interactive.

## Relation to Led

A segment or a hole is a light in the `Led` sense: same unlit lens, core, halo and *Light colours*, so a `Led` beside a meter matches it. **Decision:** the meter draws its lights with `Led`'s light tokens rather than rendering one `Led` per segment (a `Led` carries its own semantics; a meter has one value). A status light next to a grille (lit while someone speaks, as in the reference) is a separate `Led` that the consumer places.

## Interaction and keyboard

None. The meter is not focusable and has no pointer behaviour. WAI-ARIA pattern: **meter** (APG).

## Motion

- **Rise:** a segment or hole lights at once when the value reaches it.
- **Fall:** **Decision:** it fades with the light-off afterglow (*Motion*, about 250 ms), giving the quick-attack, slow-release feel of a hardware meter. This is visual only; the value and its value text are never smoothed.
- The peak marker jumps; it never slides.
- **Reduced motion:** the afterglow is removed and lights switch instantly. The meter keeps following its value: the value is the content, not decoration.

## Visual description

- **Bar:** a long narrow slot. Segments are rounded bars about three times as long across the meter as they are thick, separated by gaps of about half their thickness (about one and a half at a zone boundary). The glass shows an even margin around the segments, about one gap wide. The bezel is about one segment thickness wide, its radius concentric with the window.
- **Grille:** holes about as wide as the gaps between them, so the plate reads as perforated rather than as a mesh; the outline is a circle by default. Lit holes are pale and bright against the dark unlit ones, with a halo that tints the plate a little around the lit disc.
- **Themes:** the window and the bezel stay dark in both themes; in the light theme the bezel shadow is softer and shorter, in the dark theme the lights read stronger (*Light*, dark theme). A grille's plaque follows its material, which does not invert with the theme.

## Accessibility

- **Name:** the visible label, or `aria-label`. **Value text:** the formatted value; **Decision:** in the warning or danger zone the zone is added in words ("82%, high"; "97%, too high"), with consumer-replaceable wording, so the zone is not conveyed by colour alone.
- **No live region:** a meter updating many times a second must not announce itself. If crossing a threshold matters (clipping), the app announces it with its own status message.
- **Contrast:** a lit segment or hole reaches 3:1 against an unlit one and against the glass; the reflection band never lowers this. The window's extent (bezel rim against glass) reaches 3:1, so the lit length can be read as a share of the whole. On a saturated plate, a lit hole keeps 3:1 against its own dark hole wall, whatever the plate colour (the same idea as the Keycap light's dark rim).
- **Flashing (WCAG 2.3.1):** the afterglow keeps the meter from going fully dark between fast peaks, and the default sizes stay well under the small-area flash threshold (about a quarter of a 341 × 256 CSS px region). A consumer who makes a meter much larger and feeds it raw audio smooths the value first; the stories say so.
- **Pause (WCAG 2.2.2):** a meter that runs on its own for more than five seconds and is not essential (ambient voice activity) needs a way to pause or hide it; that control belongs to the app. Real-time monitoring is exempt as essential.
- **Forced colours:** glass, glows and halos disappear. The window and the grille outline get a system-colour border; lit segments and holes fill with the system highlight colour, unlit ones are outlined only; zone boundaries stay visible through the wider gaps.

## Out of scope

- Audio input or analysis (no Web Audio): the consumer supplies the value.
- Built-in peak hold timing and value smoothing.
- Stereo or multi-channel meters (compose several meters) and spectrum analysers (a `DotMatrix` can draw one).
- Needle (VU) meters, arcs and circular gauges.
- Setting a value by dragging the meter: use `Fader` or `Slider`.
