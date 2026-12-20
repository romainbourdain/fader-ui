# Gauge spec

> Status: draft · Source: written from the operator's brief of 2026-12-21 (an analogue dial with a needle over a printed scale, under glass, optionally with a peak light; refined the same day in PR #38: the dial is a printed face under clear cover glass, not dark display glass), with no reference observed. Everything beyond that brief and [visual-language.md](visual-language.md) is a fader-ui choice and is marked **Decision**. · Gap: `gauge`

Register: **instrument** (operator decision, 2026-12-21). It follows [visual-language.md](visual-language.md): *Matte plastic*, *Printed ink*, *Clear glass* (the cover glass), *Metal*, *Light*, *Colour roles* and *Motion*. Its scale geometry is the [knob spec](knob.md)'s, and its zones and value text follow the [level meter spec](level-meter.md), so the three read as one family.

## Purpose

Shows one measured value in a range as the angle of a needle over a printed scale: a temperature, a pressure, a speed, a load, a signal level. It is a measurement, like `LevelMeter`, but continuous rather than in discrete lights: use it when the value moves smoothly and its position on a scale matters more than a precise number. It is not a control (setting a value is `Knob`, `Fader` or `Slider`), not a task's completion (`Progress`), and not a time or counter (`FlipClock`, `TubeDigits`).

## Anatomy

From back to front:

1. **Bezel**: a thick, round ink frame with a lighter rim, carrying a short drop shadow. **Decision:** ink in both themes, like every display.
2. **Dial**: the round, flat face inside the bezel, a printed face in matte material. **Decision:** it is the theme's neutral material, cream in the light theme and ink in the dark theme, as the grille plaque of `LevelMeter` is. It is not dark display glass: a gauge is a printed instrument, not a screen.
3. **Scale**: printed ink on the dial: an arc of major and minor ticks, numbers at the major ticks (medium size only), and the zone bands (see *Data model*).
4. **Unit** (optional): a short word printed on the dial in the gap under the hub ("°C", "bar", "%"), caption size.
5. **Peak light** (optional): a round `Led` in the danger tone, set into the dial in the bottom gap beside the unit (see *Peak light*).
6. **Needle**: a thin tapered pointer from the hub to the scale, with a short tail on the other side of the hub. It floats just above the dial and casts a faint shadow on it.
7. **Hub**: a small round metal cap over the needle's pivot, *raised low*, in the knob's aluminium finish.
8. **Cover glass**: a clear glass disc over the whole dial, in front of the needle, inside the bezel (*Clear glass*): mostly transparent, adding no tint, with a soft curved highlight band across its upper part and a faint rim just inside the bezel.
9. **Label** and **readout** (optional): outside the bezel, below it, caption size, tabular numerals for the readout, in the surrounding text colour, which they inherit (as on `LevelMeter`).

Every drawn part (bezel, dial, scale, unit, peak light, needle, hub, cover glass) is decorative (`aria-hidden`). The meaning is carried by the meter's role, name and value text (see *Accessibility*).

**Decision:** the gauge looks the same everywhere. Its ink bezel makes it a self-contained object, so it reads on a translucent glass surface and on a `Card` module alike. It does not know what it sits on and has no prop for it.

## Data model

- **Range:** `min` and `max` (default 0 and 100), any numbers. The value is clamped to the range and maps linearly onto the scale; a non-linear quantity is expressed in the value text, as on `Knob`.
- **Arc** (**Decision**, shared with `Knob`): about 270°, centred on the top, minimum at about 7:30 on a clock face, maximum at about 4:30, the gap at the bottom. Clockwise is always more, also in a right-to-left container: the dial is a printed object and never mirrors.
- **Ticks:** `divisions`, the number of equal intervals between major ticks. **Decision:** 5 by default (majors at 0, 20, 40 … 100 on the default range), from 2 to 12. Three minor ticks between majors on the medium size; majors only on the small size.
- **Numbers:** on the medium size, each major tick has its value printed just inside the tick ring, upright (never rotated with the arc), tabular. **Decision:** they use the same formatter as the readout, without the unit, so a consumer formats once. The small size has no numbers.
- **Zones:** optional `warning` and `danger` thresholds in the value's units, as on `LevelMeter`. Each zone is a printed band along the outside of the tick ring, from its threshold to the next threshold or to `max`. **Decision:** bands are printed ink, not light, so they use the *warning* (amber) and *danger* (red) **text shades** for the dial's material (*Light colours*, *For the tokens PR*: text shades for neutral-light and neutral-dark backgrounds), not the light colours, which are too pale on a cream face.
  - **Decision:** the bands differ by more than hue. The warning band is thin, about a third of a major tick's length; the danger band is twice as thick. The difference in thickness reads without colour and survives forced colours.
  - **Decision:** `data-zone` (`safe`, `warning` or `danger`) is the zone the value is in, and the value text adds the zone in words (see *Accessibility*). Without thresholds there are no bands and no `data-zone`.
- **Peak light** (**Decision**): `peak` is a boolean the consumer supplies. When it is not given, no light is drawn. When it is `false` the light is drawn unlit; when `true` it is lit. The gauge neither detects nor times the peak; the consumer decides what a peak is (crossing `danger`, clipping) and how long it holds, exactly as `LevelMeter` leaves its peak to the consumer. `data-peak` mirrors it.
- **Base UI part:** **Decision:** built on Base UI `meter`: `Meter.Root` (role, value, range and value text), `Meter.Label` and `Meter.Value` (readout). The dial is drawn by us inside the Root, with the needle turned by a private custom property, the only inline style our conventions allow. `Meter.Indicator` is not used: it draws a straight fill with its own inline width, which fits neither an arc nor a needle. `Meter.Track` is not needed.
- **Decorative:** a consumer may mark the gauge decorative when the same value is shown as text nearby. The whole gauge is then hidden from assistive technology, and the information MUST appear elsewhere.

Proposed API (the Implementer refines it within [components.md](../standards/components.md)): `value`, `min`, `max`, `label` (visible label, or `aria-label`), `format` (value → text, for the value text, the readout and the numbers), `readout` (boolean, default `false`: show the value under the dial), `unit` (short printed word), `divisions`, `warning`, `danger`, `peak`, `size` (`'small' | 'medium'`, default `'medium'`), `decorative`.

## States and variants

- **At rest:** the needle points at the value.
- **At an end:** at `min` or `max` the needle rests on the end tick. A value outside the range is clamped; **Decision:** the needle never passes the end ticks and does not tremble against a stop.
- **In a zone:** the needle sits over a band; `data-zone` and the value text say which.
- **Peak:** the peak light lit, in the danger light colour, with its halo on the dial. Unlit, it is the `Led` dark lens, still visible. **Decision:** no new light colour: the peak uses the existing danger light through `Led`.
- **Sizes** (**Decision**, as on `Knob`): *small* (dial about 5× body text across, majors only, no numbers; fits beside a line of text) and *medium* (default, about 10×, numbers at the majors).
- No hover, pressed, focus or disabled states: the gauge is not interactive.

## Interaction and keyboard

None. The gauge is not focusable and has no pointer behaviour. WAI-ARIA pattern: **meter** (APG).

## Motion

- **Needle travel** (**Decision**): when the value changes, the needle swings to its new angle with an ease-out, about 250 ms whatever the distance, so it feels weighted. No overshoot and no bounce: a bounce would show values the gauge never had. If the value changes during a swing, the needle turns towards the new value from wherever it is; it never jumps back. This is visual only: the value and the value text are never smoothed or delayed.
- **First render:** the needle is drawn at the value, with no swing from `min`.
- **Peak light:** the `Led` light-on fade and afterglow (about 160 ms on, 250 ms off). **Decision:** the gauge holds each change of the light for at least a third of a second, so it changes at most three times in any second, whatever the consumer sends and whatever the gauge's size (WCAG 2.3.1). Changes that arrive in between collapse into the latest one.
- **No idle motion:** the needle never wobbles, jitters or breathes on its own, and the cover glass highlight never moves.
- **Reduced motion:** the needle jumps to its new angle and the peak light switches without fading. The gauge keeps following its value: the value is the content, not decoration. The peak light's one-third-second hold stays.
- **Pause (WCAG 2.2.2):** a gauge whose value changes on its own for more than five seconds alongside other content is moving content. When it is not essential, the app provides a way to pause or hide it; real-time monitoring is exempt as essential (as on `LevelMeter`).

## Visual description

- **Proportions** (medium): bezel about a twelfth of the dial's diameter wide, its radius concentric with the dial. Tick ring from about 0.78 to 0.9 of the dial's radius (majors reach the inner edge, minors about half as long); zone bands just outside it, up to about 0.95; numbers centred at about 0.65. The hub is about a tenth of the dial's diameter across.
- **Needle:** reaches from the hub to the middle of the tick ring, so its tip points into the ticks. It passes over the ring of numbers; it is thin enough that a number under it stays readable. It tapers from about a thirtieth of the diameter at the hub to a fine rounded tip; the tail is about a fifth of the needle's length. **Decision:** it is the **orange material**, the instrument accent, so it is the one saturated thing on the dial and stands out from the scale: an orange face with a thin edge in the orange wall role (burnt orange) along both sides. Its shadow falls straight down onto the dial, short and soft (*Light*).
- **Dial face:** matte and flat, with the gentle vertical gradient of *Matte plastic*, lighter towards the top. The bezel's inner edge casts a thin shadow onto the dial's top edge, so the dial reads as set a little below the bezel.
- **Scale ink** (**Decision**): printed in the dial material's **text** role for majors, numbers and the unit, and its **text muted** role for minors: dark ink on the cream dial, pale cream on the ink dial. The ink belongs to the dial, not to the surface the gauge sits on (unlike the knob's scale, which is printed on the surface itself).
- **Cover glass:** the highlight band is a soft crescent across roughly the upper third of the dial, brightest near the bezel and fading towards the hub; the rim is a faint bright line just inside the bezel, strongest at the top. Both stay fixed while the needle moves under them. The glass casts nothing and tints nothing.
- **Light:** one light from above. The bezel's rim is brighter at the top. The hub catches a small highlight on its upper side and casts a tiny shadow on the needle.
- **Peak light** sits in the bottom gap, to the inline end of the unit (centred in the gap when there is no unit), about the size the `Led` spec gives a round light next to caption text. Its halo tints the dial a little around it.
- **Themes:** the bezel stays ink in both themes; the dial is cream in the light theme and ink in the dark theme, and its ink and bands follow (see *Scale ink*). In the dark theme the ink dial is set apart from the ink bezel by the bezel's lighter inner rim and the shadow it casts onto the dial. In the light theme the bezel shadow is softer and shorter; in the dark theme the peak light reads stronger and the cover glass highlight is dimmer (*Light*, dark theme).
- **Where it sits:** on a `Card` module, often in a row with knobs or beside a fader. On cream, orange and lilac modules the dark bezel stands out strongly; on an ink module its lighter rim separates it. On glass (smoked or milky), the opaque bezel is not blurred and reads as a solid object set into the glass. The label and readout below it inherit the surface's text roles (see the [card spec](card.md), *Text roles for contents*).

## Accessibility

- **Role and name:** `meter`, named by the visible label or `aria-label`. **Decision:** the types require a name unless the gauge is decorative (axe checks that a meter has one).
- **Value text:** Base UI's default reads the percentage of the range, so a 0–150 °C gauge at 90 would read "60%". A gauge in any unit other than a percentage MUST pass `format`. **Decision:** in a zone, the zone is added in words ("92 °C, high"; "131 °C, too high"), with wording the consumer can replace, so the zone is never conveyed by colour alone. **Decision:** when `peak` is true, "peak" is added the same way ("131 °C, too high, peak"), replaceable too, because the peak light itself is hidden.
- **No live region:** a gauge updating often must not announce itself. If crossing a threshold matters, the app announces it with its own status message.
- **Contrast** (against the dial, on both the cream and the ink dial, measured at the darkest and lightest point of the dial's gradient and under the cover glass highlight, which must never lower these below the minimum):
  - numbers and the unit (text): 4.5:1;
  - major and minor ticks: 3:1. The ticks are needed to read the needle's position, so minors count too;
  - the needle: 3:1 against the dial along its whole length. **Risk:** on the cream dial, the orange face alone can fall under 3:1; there its burnt-orange edge carries the 3:1, and the Implementer checks that pair (and darkens the edge role if it does not reach it). On the ink dial the orange face carries it. Where the needle crosses printed ink (a tick or a number), one of its two tones reaches 3:1 against that ink;
  - zone bands: 3:1 against the dial, for both the warning and the danger text shades, on both dials;
  - the extent of the scale is shown by its end ticks, which are always majors, so the needle's position reads as a share of the arc. The bezel is not a control boundary and needs no ratio against what the gauge sits on.
  - the peak light: as the `Led` spec (lit against unlit at 3:1; on the cream dial the socket's dark rim carries 3:1, on the ink dial its edge line does).
- **Colour:** the value is shown by the needle's angle and in text, the zones by band thickness and in words, the peak by lit versus unlit and in words.
- **Forced colours:** the cover glass, gradients, shadows and halos disappear. The dial becomes the system background with a system-colour border (`CanvasText`), ticks, numbers, unit and zone bands are drawn in the system text colour (the bands keep their two thicknesses), and the needle in the system highlight colour, so it stays distinct from the scale. The hub is a small outlined circle. The peak light follows the `Led` spec: filled when lit, hollow when unlit.

## Out of scope

- Rectangular "VU" windows with a pivot below the scale, half-circle dials and other arcs: one round 270° dial keeps this gap at size M.
- Non-linear and bipolar (centre-zero) scales, per-step ticks, and replaceable end labels.
- Several needles on one dial, a peak-hold needle, and a needle that drags a marker.
- Peak detection or timing, value smoothing and ballistics standards (VU, PPM): the consumer supplies the value and the peak.
- A backlit dial, dark display glass, dial tones other than the theme's neutral (orange, lilac), other needle colours, and other bezel finishes.
- A printed word next to the peak light; the unit slot and the value text carry the meaning.
- Setting a value by dragging the needle: use `Knob`, `Fader` or `Slider`.
