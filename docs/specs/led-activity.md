# Led activity spec

> Status: draft · Source: written from the operator's brief of 2026-12-25 (the `led-activity` row of [gaps.md](../gaps.md): "blinking, pulsing and chasing activity lights for `Led` … WCAG 2.2.2 (pause, stop, hide) and 2.3.1 (three flashes), and respect reduced motion"), with no reference observed. It applies the shared language of [visual-language.md](visual-language.md) and extends the [LED spec](led.md), whose vocabulary (socket, lens, core, halo, lit and unlit, tone, decorative and meaningful) it keeps. Almost everything here is therefore a fader-ui choice; the main ones are marked **Decision**. · Gap: `led-activity`

Register: **instrument** ([visual-language.md](visual-language.md), *Two registers*). Light, materials, light colours and motion come from that spec; the light itself (its four parts, tones, shapes, sizes, contrast and forced colours) comes from the LED spec and is not described again.

This spec replaces two lines of the LED spec: its *Motion* decision "no blinking or pulsing mode" and the first item of its *Out of scope*. Everything else in the LED spec still holds.

## Purpose

An activity light is a lit light that moves: it blinks, pulses, or runs along a row. On hardware this says "something is going on right now": a recorder armed and waiting, a device listening, a unit searching or busy. It draws the eye, so it is for a state that deserves attention for a moment, not for a state that simply holds.

- A state that holds ("Connected", "Power on") is a steady `Led`. Prefer it: a steady light is calmer and carries the same information.
- Loading in the glass register is `Spinner`. An amount is `LevelMeter` or `Progress`.
- Telling the user that something changed is a toast, an alert or a live region. An activity light announces nothing (see *Accessibility*).

Calm surfaces, lively details (visual-language, principle 6): **Decision:** a screen should show at most one or two activity lights at a time. The library cannot enforce this; the docs page says it.

## Anatomy

No new part. An activity light is a `Led` (socket, lens, core, halo, from back to front, as in the LED spec), and the activity only changes the lens, core and halo over time; the socket never animates. `LedChase` is a row element holding its lights, from the inline start to the inline end; the row itself draws nothing. Every part is decorative unless a `label` makes the light or the row meaningful (see *Accessibility*).

## API

**Decision: blink and pulse are a prop of `Led`; the chase is a new component, `LedChase`.** The item keeps its id (`led-activity`) and this spec, and its component becomes `LedChase` (the catalogue entry and the gaps row are updated in this spec's PR).

Why not one separate `LedActivity` component for all three:

- Blink and pulse change one light's lit look over time: its lens colour, core and halo. Those are drawn by `Led`'s own styles from its private custom properties, which only `Led` may set (styling conventions). A wrapper could only fade the whole light, socket included, and an unlit socket must stay visible. So the animation has to live in `Led`.
- A wrapper would repeat `Led`'s props (tone, shape, label) for no gain, and a consumer would have two lights to choose between.

Why the chase is its own component and not a third value of the same prop:

- A chase is a pattern across several lights. Something has to own their count, their order and one shared clock, so that the lights stay in step, and give the row one accessible name instead of one per light. A row component does all of that; separate lights that each know their place would drift as soon as one of them re-renders on its own.

### On `Led`

- **`activity`**: `'blink'` or `'pulse'`. Absent, the light is steady, exactly as today. It only acts while `lit` is true: an unlit light is dark, whatever its activity.
- **`continuous`**: a boolean, false by default. See *Duration and WCAG 2.2.2*.

`Led`'s public activity does not offer the chase; only `LedChase` drives it. **Decision:** the light is drawn by an internal part in `Led`'s folder, not exported from the package, that takes a chase position (its place in the row and the row's length) in addition to `Led`'s props. `Led` renders it without a position; `LedChase` renders `count` of them, each with its position. So the per-light chase timing is drawn by `Led`'s own styles, and `LedChase` never sets `Led`'s private properties from outside (styling conventions).

**Decision:** `Keycap` and `Switch` keep their decorative, steady light and expose no activity. `Pad` keeps its own deferral (pad spec, *Out of scope*).

### `LedChase`

A row of lights that one running light crosses again and again, like the scanning row on a piece of test equipment.

- **`count`**: the number of lights, **Decision:** from 3 to 12, 5 by default. Fewer than 3 does not read as movement. Past about 12, a row of small lights starts to read as a bar graph (that is `LevelMeter`), and each pass grows slow: 12 lights take 2.4 s a pass, so a burst (below) shows just one.
- **`lit`**: whether the chase is on, false by default. Unlit, every light in the row is dark. The same word as `Led`, so "unlit" means the same thing.
- **`tone`** and **`shape`**: as on `Led` (`on` and `round` by default), for every light of the row. One tone per row.
- **`label`**: as on `Led`. With it, the row is one image named by the label; without it, the row is decorative.
- **`continuous`**: as on `Led`.
- **`className`**: merged last, on the row.

The row is an inline element laid out like the LED spec's rows: lights side by side, separated by about one light's width, sized from the text around them. **Decision:** horizontal only.

## Modes

### Blink

The light goes on and off: the lit look, then the unlit look (the dark lens in its socket), and again.

- **Rate. Decision:** one cycle a second, so one flash per second. There is no rate prop: a fixed, slow rate keeps every blink in the library far from the flash limits.
- **Duty cycle. Decision:** roughly half lit, half dark. Each edge uses the light's own fades (light on about 160 ms, light off about 250 ms, the afterglow), so the light glows up and dies away like a lamp rather than snapping like a strobe.
- It starts with the lit phase, so a light that turns on with a blink reads as lit at once, and a burst ends lit.

### Pulse

The light breathes: it stays lit and its brightness swells and settles.

- **Rate. Decision:** one cycle about every two seconds, with a slow, symmetric ease in and out (no hold at either end).
- **Range. Decision:** from fully lit down to a low point where the core is dimmer and the halo has drawn in close to the socket, then back. The light **never looks unlit**: at its low point the core still differs from the unlit lens by at least 3:1 (the LED spec's lit-versus-unlit pair, measured at the dimmest point), so a pulsing light is always "on".
- It starts and ends at full brightness.

### Chase

One light at a time is lit and the lit position steps along the row, from the inline start to the inline end, then starts again at the first light.

- **Step. Decision:** about 200 ms per light, whatever the row's length, so a row of five makes one pass a second.
- **Tail:** the light being left fades with the usual afterglow (about 250 ms), which is a little longer than a step, so the running light trails a short, fading tail of about one light. No extra part is drawn for it.
- **Direction:** follows the reading direction (from right to left in a right-to-left layout, `DirectionProvider`).
- **Decision:** one pattern only: no bounce back and forth, no several running lights, no filling up.

## Rates and WCAG 2.3.1 (three flashes)

WCAG 2.3.1 allows at most three flashes in any one second, unless the flashing stays under the general and red flash thresholds. A light is far smaller than the area those thresholds count, but **Decision:** the library does not rely on size. Every mode stays under three flashes a second for any single light, so it passes the stricter rule too (2.3.2, three flashes with no threshold):

| Mode | Flashes per second, per light | Note |
|---|---|---|
| Blink | 1 | one on/off cycle a second |
| Pulse | about 0.5 | and never dark, so each change is gentle |
| Chase | at most about 1.7 | each light lights once per pass; at 200 ms a step and at least 3 lights, a pass takes at least 0.6 s |

The danger tone is red; red flashes have their own threshold, which these rates also stay under.

**A consumer that drives `lit` from events** (a light that flickers with network traffic) is not using an activity mode: it toggles a steady light, and the light's own fades apply. It is then responsible for 2.3.1, by holding each on or off state long enough that the light changes at most three times a second. The docs page says so.

## Duration and WCAG 2.2.2 (pause, stop, hide)

WCAG 2.2.2 applies to blinking or moving content that starts on its own, runs alongside other content and lasts more than five seconds: the user must be able to pause, stop or hide it.

**Decision: by default an activity is a burst.** It runs for about four seconds, always under five, then settles into the steady state: a blinking or pulsing light stays lit, and a chase row stays with every light lit. In whole cycles:

| Mode | Burst |
|---|---|
| Blink | 4 cycles, about 4 s |
| Pulse | 2 cycles, about 4 s |
| Chase | as many whole passes as fit in about 4 s, at least one (12 lights at 200 ms make one pass of 2.4 s) |

- **When a burst starts:** each time the activity begins, that is when the light (or row) turns lit with an activity set, or when the activity changes from none or from another mode. A change of tone during a burst cross-fades as on `Led` and does not restart it. To replay a burst for the same state (a second message arriving), the consumer remounts the light (a new React key).
- **The steady state conveys "active":** the light stays lit, so a burst that has ended still says the state holds; only its call for attention is over.
- **Stopping early:** removing `activity` (or setting `lit` to false on a chase row) stops it at once. The light returns to steady lit with the light-on fade, or goes dark with the afterglow.

**`continuous`** opts out of the burst: the activity runs until the consumer removes it. **Decision:** it is a deliberate opt-in, and its documentation says that the consumer MUST then meet 2.2.2 itself, in one of these ways:

1. render a control, near the light or in the app's settings, that pauses, stops or hides the activity (it removes `activity`, or unmounts the light), or
2. remove the activity within five seconds itself, or
3. judge that the movement is essential to the activity (2.2.2's exception), which is rare: almost every activity light can be a steady light without loss.

A consumer that restarts bursts back to back is running a continuous activity and has the same duty.

**Decision:** no library-wide pause switch (a provider or an ancestor attribute that stops every activity light) for now; see *Out of scope*. `prefers-reduced-motion` stops every activity (below), but it is an extra, not the 2.2.2 mechanism: a user who has not set it must still be able to stop a continuous activity.

## States and variants

- **Unlit:** the LED spec's unlit light, whatever the activity. A chase row unlit is a row of unlit lights.
- **Lit, steady:** no activity, or a burst that has ended, or reduced motion.
- **Lit, active:** blinking, pulsing or chasing, during a burst or while continuous.
- **Tones:** the four tones of the LED spec, `on`, `success`, `warning` and `danger`, for every mode. **Decision:** no new tone. The pale yellow, orange and lilac of visual-language *Light colours* are display-pixel colours, not light tones, and custom colours are gap F2. The four accent materials (teal, coral, orange, lilac) appear only as the module surfaces an activity light sits on, as for any `Led`.
- **Shapes:** round and pill, for every mode and for the chase row.
- **Inside a disabled control:** the host fades it with the shared disabled opacity, as on `Led`; the activity is not stopped by the fade.

## Interaction and keyboard

None. Neither `Led` nor `LedChase` is focusable or takes input, whatever its activity. A pause or stop control is the consumer's own, ordinary control (a `Button`, a `Switch`).

There is no Base UI part for either; both are custom, presentational components (accessibility standard, *Behaviour* 2).

## Motion

| Movement | Feel | Rough duration |
|---|---|---|
| Blink | the light's own on and off fades, about half lit and half dark | one cycle about every 1 s |
| Pulse | a slow, symmetric swell and settle between full and a low that still reads lit | one cycle about every 2 s |
| Chase step | the next light comes on with the light-on fade, the last one dies away with the afterglow | about 200 ms per light |
| Burst | then holds steady lit | about 4 s, always under 5 s |
| End of an activity | blink and pulse end at full brightness, so there is no jump; stopping early returns to lit with the light-on fade | about 160 ms |

**Reduced motion** (`prefers-reduced-motion: reduce`): **Decision:** no activity at all. A blinking or pulsing light is steadily lit, and a chase row that is lit shows every light steadily lit. This is the same picture as the end of a burst, so it still says "active". The meaning that the motion added ("armed", "listening") is never lost, because it is always given in text too (see *Accessibility*).

## Visual description

An activity light looks exactly like a `Led`: the activity only moves between looks the LED spec already defines (unlit, lit) or, for the pulse, between full and a dimmer lit look of the same light: a dimmer core, a smaller halo, the same tone, and the same socket, rim and edge line throughout. The socket never animates.

- **On a Card `module` panel and on glass:** as the LED spec describes. On the four accent modules (teal, coral, orange, lilac) the on light stays pale yellow-white, and the warning and danger tones stay apart from orange and coral in hue (visual-language *Light colours*), in every phase.
- **Chase row on a panel:** the row sits where status lights go (top right of a panel, on the title's line) or on its own line; its layout around it is the consumer's.

## Accessibility

**The activity is never announced. Decision:**

- No live region, no `role="status"`, no `aria-live`, and no change of the accessible name over time. A blink is one state, not a stream of on and off events.
- **Decorative** (default for both): hidden from assistive technology, as a decorative `Led`. The state the light shows is given by visible text next to it ("Armed", "Listening").
- **Meaningful:** with a `label`, `Led` is an image named by it, as in the LED spec, and `LedChase` is one image for the whole row (its lights hidden, not one image per light). The label names the state the activity stands for ("Recording armed", "Searching for devices"), and the consumer changes it when that state changes. It does not mention the motion, which disappears under reduced motion and after a burst.
- If the change of state must be announced, the consumer puts the status text in its own live region (out of scope here, as for `Led`).

**Motion is never the only cue.** Blinking versus steady, or pulsing versus steady, can carry a distinction on hardware (armed versus recording). Here that distinction MUST also be in the label or the visible text, because reduced motion and the end of a burst remove it.

**WCAG 2.2.2 and 2.3.1:** see the sections above. The component docs state the consumer's duty for `continuous` and for event-driven lights.

**Contrast risks**, to be measured in both themes, for each tone, on cream, ink, teal, coral, orange and lilac modules and on glass over both canvases:

- **Every phase is a state the LED spec already measures,** except the pulse's low point. The blink's dark phase is the unlit light: the dark rim (3:1 on pale faces) and the edge line (3:1 on dark faces) keep it visible.
- **Pulse low point versus the unlit lens** (3:1): the dimmest core against the unlit lens, so a pulsing light never reads as off.
- **Halo on text** (4.5:1): at the halo's strongest, a label next to the light keeps 4.5:1, as in the LED spec; the pulse never makes the halo larger than steady lit.
- **Chase row lit, steady** (reduced motion and after a burst): every light lit side by side; measure the halos of neighbouring lights together, where they overlap, against a nearby label.

**Forced colours:** gradients and glows disappear, as on `Led` (the socket is a `CanvasText` outline; lit is filled with the highlight colour, unlit is hollow).

- **Blink:** alternates filled and hollow, at the same rate and burst.
- **Pulse. Decision:** steadily filled. Brightness has no system-colour equivalent, and an outline that changes width would be a new signal.
- **Chase:** the running light is filled and the others are hollow; the step and burst are unchanged.
- Reduced motion wins when both apply: steadily filled.

## For the implementer

The tokens this spec needs, by role (names are suggestions that follow the styling standard):

- **Durations:** the blink cycle (about 1 s), the pulse cycle (about 2 s), the chase step (about 200 ms), and the burst limit (about 4 s), or a cycle count per mode derived from it. Whichever form, the token comment says that every burst stays under 5 s and every mode under three flashes a second, and a test guards those two limits if they are computed rather than written out.
- **Easing:** a symmetric ease in and out for the pulse. The blink edges and the chase reuse the light-on and light-off durations and the ease-out easing.
- **Pulse low point:** how much of the lit look remains at the bottom of a pulse (core strength and halo reach), as one token, chosen to keep the 3:1 against the unlit lens.

**One PR.** This gap ships both halves together: the `activity` prop on `Led` and `LedChase`. Parity marks the item done as soon as `LedChase` exists, so the PR that closes the row MUST also include `Led`'s activity.

**The LED spec.** This spec replaces two lines of [led.md](led.md) (its *Motion* decision "no blinking or pulsing mode" and its first *Out of scope* item). The PR that implements this gap updates those two lines to point here, so the two specs do not disagree once the feature exists.

Visual tests run with reduced motion emulated and animations disabled, so their baselines show the steady states. The animated look is checked by hand in Storybook in both themes, and the PR says so.

## Out of scope

- **A rate prop**, tempo-synced blinking, and custom duty cycles.
- **Several running lights, a bouncing chase, a filling chase,** vertical or circular rows, and lights of different tones in one row.
- **Alternating pairs** (two lights blinking in turn, as at a level crossing) and a phase offset on `Led`.
- **Grouping arbitrary consumer-placed `Led`s into one chase.** `LedChase` renders its own lights.
- **A library-wide pause** (a provider or an ancestor attribute that stops every activity light). It can be a later gap if apps need it.
- **Activity on `Keycap`, `Switch` and `Pad`.**
- **New light tones** (pixel orange, pixel lilac or custom colours): gap F2.
- **Announcing changes:** the consumer's live region.
- **Sound.**
