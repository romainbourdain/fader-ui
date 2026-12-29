# Level meter spec

> Status: draft · Source: operator's reference screenshot (2026-12-20) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-20 (its interactive machine: a perforated voice grille whose holes light with the voice level), described in our own words. Statements marked **Decision** are fader-ui choices the reference does not show. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md) (the default neutral material no longer follows the theme); the amended statements are marked *visual-refresh*. · Gap: `level-meter`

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
3. **Segments**: one light per step. Unlit, a dim cell of the display glass that stays visible; lit, a core and a short halo (as *Light*, emitted light).
4. **Peak marker** (optional): one segment lit alone above the bar (see *Data model*).
5. **Label** and **value readout** (optional): outside the bezel, caption size, tabular numerals for the value, in the surrounding text colour, which it inherits.

Grille, from back to front:

1. **Plaque**: a round plate of material with holes cut through it, with a panel rim and a short shadow. **Decision:** it is the default neutral material: cream in both themes (*visual-refresh*, following **Decision (operator, 2026-12-28)**; before: the theme's neutral, cream in the light theme and ink in the dark theme). It carries no grain (*visual-refresh*: the grain is for module panels and keycaps only).
2. **Holes**: small round recesses on a regular grid, clipped to the plaque's outline. Unlit, dark, with a shadow under the top inner edge. Lit, they glow from behind, with a short halo on the plaque around them.

The bezel, window, segments, plaque and holes are decorative (`aria-hidden`); the meaning is carried by the meter's role and value (see *Accessibility*).

**Decision:** the meter looks the same everywhere. Its bezel or plaque makes it a self-contained object, so it reads on a translucent glass surface and on a `Card` module alike. It does not know what it sits on and has no prop for it.

## Data model

- **Range:** `min` and `max` (default 0 and 100), any numbers, so a decibel range (for example −60 to 0) works as given. The value is clamped to the range. The meter maps linearly; any curve (dB, logarithmic) is the consumer's.
- **Segments** (bar): **Decision:** 12 by default, from about 5 to 40. A segment lights once the value reaches the middle of its slice (round to the nearest segment), so `min` lights none and `max` lights all. Segments are never partly lit. **Decision:** the count sets the meter's length (segments keep their proportions); the meter does not stretch to its container.
- **Orientation** (bar): **Decision:** vertical by default, filling bottom to top; horizontal fills from the inline start, so it mirrors in a right-to-left container.
- **Zones** (bar): optional `warning` and `danger` thresholds in the value's units, lit in the status light colours (*Light colours*): *success* green, *warning* amber, *danger* red.
  - **Decision:** each segment takes the zone of the upper end of its slice. A threshold that falls inside a slice therefore colours that whole segment with the higher zone.
  - **Decision:** the wider zone gap sits exactly where the colour changes: at the lower edge of the segment that holds the threshold.
  - **Decision:** `data-zone` (`safe`, `warning` or `danger`) and the zone word in the value text follow the same boundary: they are the zone of the highest lit segment (`safe` when none is lit). The colour, the gap, `data-zone` and the value text therefore always agree.
  - **Decision:** without thresholds, every segment lights pale yellow (*Display pixels*) and there is no `data-zone`.
- **Peak** (bar, optional): a value supplied by the consumer. Its segment stays lit, in the colour of its own zone, while the segments between the bar and it are unlit. **Decision:** a peak at or below the current value is ignored. The meter neither computes nor times the peak; the consumer holds and releases it.
- **Grille:** the value sets the radius of a lit disc centred on the plaque: at `min` every hole is dark, at `max` every hole is lit. **Decision:** holes on the disc's edge light at half brightness, so the edge is soft; the pattern depends only on the value, so a given value always draws the same picture. Pale yellow only; zones and peak do not apply.
- **Base UI part:** **Decision:** built on Base UI `meter`: `Meter.Root` (role, value, range and value text), `Meter.Label`, `Meter.Value` and `Meter.Track`. Segments and holes are rendered by us inside `Meter.Track`, computed from the value. `Meter.Indicator` is not used: it draws one continuous fill with its own inline width from the inline start, which fits neither discrete segments, the vertical bar nor the grille, and our styling rules allow inline style only for custom properties.
- **Decorative:** a consumer may mark the meter decorative (for example a voice grille next to a visible "Speaking" text). The whole meter is then hidden from assistive technology, and the information MUST appear elsewhere.

## States and variants

- **Silent** (value at `min`): every light unlit; the window or grille is still fully visible, so silence reads as "on, nothing" rather than "missing".
- **Active:** lit segments or holes up to the value.
- **Warning / danger** (bar with zones): the lit tip changes hue **and** zones are separated by a wider gap between segments. Danger is always the far end. Colour is never the only cue.
- **Peak shown:** one lit segment above a dark gap.
- **Sizes:** **Decision:** two: *compact* (fits beside a line of body text) and *instrument* (beside a fader or knob).
- No hover, pressed, focus or disabled states: the meter is not interactive.

## Relation to Led

**Decision:** the meter does not render `Led`. It draws its own segments and holes with the shared light tokens (*Light colours*, from the visual-language tokens). An unlit segment is a dim cell of the display glass, not Led's lens. A status light next to a grille (lit while someone speaks, as in the reference) is a separate `Led` that the consumer places.

## Interaction and keyboard

None. The meter is not focusable and has no pointer behaviour. WAI-ARIA pattern: **meter** (APG).

## Motion

- **Rise:** **Decision:** a segment or hole lights at once when the value reaches it, not with the usual light-on fade (*Motion*, about 160 ms), because the meter follows a fast value and a fade would lag behind it.
- **Fall:** **Decision:** it fades with the light-off afterglow (*Motion*, about 250 ms), giving the quick-attack, slow-release feel of a hardware meter. This is visual only; the value and its value text are never smoothed.
- The peak marker jumps; it never slides.
- **Flash limit:** see *Accessibility*. It applies with and without reduced motion.
- **Reduced motion:** the afterglow is removed and lights switch instantly. The meter keeps following its value: the value is the content, not decoration.

## Visual description

- **Bar:** a long narrow slot. Segments are rounded bars about three times as long across the meter as they are thick, separated by gaps of about half their thickness (about one and a half at a zone boundary). The glass shows an even margin around the segments, about one gap wide. The bezel is about one segment thickness wide, its radius concentric with the window.
- **Grille:** holes about as wide as the gaps between them, so the plaque reads as perforated rather than as a mesh. Lit holes are pale and bright against the dark unlit ones, with a halo that tints the plaque a little around the lit disc.
- **Themes:** the window and the bezel stay dark in both themes; in the light theme the bezel shadow is softer and shorter, in the dark theme the lights read stronger (*Light*, dark theme).

## Accessibility

- **Name:** the visible label, or `aria-label`. **Decision:** the types require a name unless the meter is decorative (axe checks that a meter has one).
- **Value text:** Base UI's default is the percentage of the range, so a −60..0 dB meter at −6 would read "90%". A meter in any unit other than a percentage MUST pass `format` or its own value text. **Decision:** in the warning or danger zone, the zone is added in words ("82%, high"; "97%, too high"), with wording the consumer can replace, so the zone is not conveyed by colour alone.
- **No live region:** a meter updating many times a second must not announce itself. If crossing a threshold matters (clipping), the app announces it with its own status message.
- **Contrast:** a lit segment or hole reaches 3:1 against an unlit one and against the glass; the reflection band never lowers this. A half-brightness edge hole also reaches 3:1 against an unlit hole, so it reads as lit; the difference between half and full brightness is decorative. The window's extent (bezel rim against glass) reaches 3:1, so the lit length can be read as a share of the whole. A lit hole keeps 3:1 against its own dark hole wall, whatever the plaque colour (the same idea as the Keycap light's dark rim).
- **Flashing (WCAG 2.3.1):** the meter shows values supplied by the consumer, and they can change fast.
  - **Decision (flash guard, shared with `LevelMeter` and `DotMatrix`):** the component keeps the union of the lit cells (pixels, segments or holes) that turned on, turned off or changed colour during the last second, including the change about to be shown, measured in CSS px at the rendered size. While that union is larger than the WCAG small-area limit (about a quarter of a 341 × 256 CSS px field), each change is shown no sooner than about a third of a second after the previous one, so the display makes at most three changes in any one-second window; updates that arrive in between collapse into the latest one. Changes count whatever their colour or brightness, so the red-flash threshold is met as well.
  - `aria-valuenow` and the value text always follow the value without delay.
  - Danger segments are saturated red; the rule above counts them like any other segment.
  - **Decision:** the component may use an internal timer for this limit only. It never reads wall-clock time for its content.
- **Pause (WCAG 2.2.2):** a meter that runs on its own for more than five seconds and is not essential (ambient voice activity) needs a way to pause or hide it; that control belongs to the app. Real-time monitoring is exempt as essential.
- **Forced colours:** glass, glows and halos disappear. The window and the grille outline get a system-colour border. Lit segments and holes, including half-brightness edge holes (forced colours has no half brightness), fill with the system highlight colour; unlit ones are outlined only. Zone boundaries stay visible through the wider gaps.

## Out of scope

- Audio input or analysis (no Web Audio): the consumer supplies the value.
- Built-in peak hold timing and value smoothing.
- Printed scale ticks beside the bar, grille plaques in other material tones (orange, lilac), and orange or lilac segment colours. These are deferred to a later gap, to keep this one at size M.
- Stereo or multi-channel meters (compose several meters) and spectrum analysers (a `DotMatrix` can draw one).
- Needle (VU) meters, arcs and circular gauges.
- Setting a value by dragging the meter: use `Fader` or `Slider`.
