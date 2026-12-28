# Pad spec

> Status: draft · Source: written from the operator's brief of 2026-12-21 ("a square backlit pad that lights when struck, momentary or latching, like a sampler pad; a grid of pads is out of scope"), with no reference observed. It applies the shared language of [visual-language.md](visual-language.md) and reuses parts and vocabulary from the [keycap](keycap.md), [LED](led.md) and [switch](switch.md) specs. Almost everything here is therefore a fader-ui choice; the main ones are marked **Decision**. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md); the amended statement is marked *visual-refresh*. · Gap: `pad`

Register: **instrument** ([visual-language.md](visual-language.md), *Two registers*). Materials, light, elevation, well interior, shared states, focus and motion come from that spec.

## Purpose

A square pad that lights from within when it is struck, like a pad on a sampler or drum machine. It comes in two modes:

- **Momentary** (default): an action that fires each time the pad is struck ("Kick", "Clap", "Cue"). It lights while it is held and the light dies away after release. It has no on or off state.
- **Latching**: an on/off button that stays lit while it is on ("Mute", "Loop", "Hold").

Use the pad when the light itself is the feedback, for actions that are performed rather than configured. To pick options on a panel, use [`Keycap`](keycap.md) (a latching key with a small status light). For an ordinary action, use `Button`; for a setting, `Switch`.

## Anatomy

All parts below are inside the pad's root element (the Base UI button or toggle), from back to front:

1. **Well**: a square recess cut into the surface, a little larger than the pad, at the *sunken* level (visual-language lists key beds there), with the dark *Well interior*. **Decision:** it is always drawn, with the same two boundary lines as the `Switch` bezel and the `Led` socket, so the pad reads the same on a module panel or on glass:
   - **Dark rim**: a thin dark line just inside the well's edge. It carries the 3:1 against pale faces.
   - **Edge line**: a thin pale line just outside the dark rim, brightest along the bottom, at least 3:1 against dark faces all the way round.
2. **Wall**: the side of the pad, a darker shade of its face, visible as a band below the face, as on a keycap.
3. **Face**: a square with the key radius, at the *raised high* level. **Decision:** unlit, it is a smoked, near-black translucent material, the `Led`'s unlit lens made large: dark, matte, with a soft highlight along its top edge and a thin bright rim at the top. Lit, it fills with light from beneath (see *States and variants*).
4. **Legend** (optional): short text at the bottom-left of the face, placed as a keycap's label is. **Decision:** bold at caption size, not the visual-language *Legend* role (bold, about 1.4× body) that Keycap uses: the face is only about 4 body text heights wide, and at legend size a short word such as "Snare" would not fit with its inset. It is the pad's accessible name.

The well, wall and face are decorative. The pad's name comes from the legend (or `aria-label`), its role and state from Base UI.

**Decision:** the root covers the well, so the hit area and the focus ring include it.

## States and variants

| State | Look |
|---|---|
| Rest (unlit) | The face sits a full wall height above the well floor. It is dark; the legend is cream. |
| Hover (pointer only) | As in visual-language *Shared states*: the face brightens slightly and its top rim strengthens. No light. |
| Pressed (held) | The face travels down most of its wall height and its shadow tightens. **Decision:** in both modes, the pad lights while it is held, so every strike shows light at once. |
| Momentary, released | The face springs back to rest and the light dies away with the afterglow (see *Motion*). |
| Latching, on | The face rests halfway down (the shared instrument *On* latch) and stays lit. Pressing an on pad pushes it further down while held; on release it rises to rest and goes dark. |
| Lit | The face fills with the light colour: brightest in the middle, a little dimmer towards the corners. Light leaks round the pad into the gap of the well, so a thin glowing line outlines the face, and a short halo tints the surface just outside the well. The legend turns ink as the light comes on; on the way out it turns back to cream during the afterglow (see *Motion*). |
| Focus visible | The two-tone focus ring (visual-language *Focus*) runs around the well, offset by the standard gap, concentric with it. |
| Disabled | The shared disabled look: everything fades by the shared opacity, the pad does not move or light when pressed, the cursor shows "not allowed". A latched pad keeps its light, dimmed but readable. |

- **Light colours. Decision:** the pad's light uses the shared light colours of visual-language *Light colours*: the **on** light (default, the pale warm yellow-white), or the display pixels' **orange** or **lilac**, through a `tone` prop typed `'on' | 'orange' | 'lilac'`, default `'on'`, rendered as `data-tone`. Status colours (success, warning, danger) are not offered, because a pad does not report a status. The unlit face is the same dark material for every tone: colour only exists while lit, as for `Led`.
- **Size. Decision:** one size, sized from the text around it, as `Led` is. The face is about 4 times the body text height on each side; the well adds a gap of about a twelfth of the face's side all round. Consumers resize a pad by setting its font size. The face is never under 24 by 24 px.
- **Wall. Decision:** the *raised high* wall of large instruments (about a twelfth of the face's side). *visual-refresh*: it was "as a keycap's"; the keycap now has a taller wall of its own (the *key wall*), and the pad does not follow it: a pad is a low, soft part in a well, and it keeps this wall.
- **No legend:** a pad may have no visible text (a pad in a row of numbered pads still needs a name, see *Accessibility*).

## Interaction and keyboard

- **Pattern:** WAI-ARIA APG *Button*. A momentary pad is a plain `button`; a latching pad is a toggle button, a `button` with `aria-pressed`, as `Keycap` is.
- **Base UI parts. Decision:** `button` for a momentary pad, `toggle` for a latching one. Base UI provides the role, the pressed state of the toggle (`pressed`, `defaultPressed`, `onPressedChange`, `data-pressed`), `disabled` and `data-disabled`, and the button's focus and key handling. We keep their behaviour and ARIA as they are.
- **Our API. Decision:** one component, `Pad`, with a `mode` prop (`'momentary' | 'latching'`, default `'momentary'`, rendered as `data-mode`). Its props are a union keyed on `mode`: a momentary pad takes and forwards Base UI button props (`onClick` and the rest), a latching pad takes and forwards toggle props. We add `mode` and `tone` (`'on' | 'orange' | 'lilac'`, default `'on'`, rendered as `data-tone`; see *States and variants*); the legend is `children`. `className` and `ref` go to the root.
- **Pointer and touch:** pressing the pad pushes it down and lights it; releasing over the pad activates it (a momentary pad fires its click; a latching pad toggles). **Decision:** activation is on release, as for every button, so a press that slides off the pad is cancelled: the pad rises, its light goes out, and nothing fires (WCAG 2.5.2, pointer cancellation). Firing on pointer down, as a sampler does, is out of scope.
- **Keyboard:** Tab focuses the pad. Space pushes it down and lights it while held and activates it on release; Enter activates it at once (native button behaviour). **Decision:** whatever the input (click, tap, Space or Enter), every activation lights the pad at least briefly: Enter, which has no held phase, shows a short strike (the pad dips and lights, then the light dies away).
- **Repeated strikes:** each strike lights the pad again from full, even if the previous afterglow has not finished.
- **Held Enter. Decision:** we keep the native behaviour: a held Enter repeats activations at the system's key-repeat rate. Each repeat is a strike, so a momentary pad restrikes its light (and fires) each time, and a latching pad toggles each time, as any toggle button does. The pad does not stay down for a held Enter; only Space and the pointer hold it.

## Motion

| Movement | Feel | Rough duration |
|---|---|---|
| Press | quick down, slightly springy return (the key press) | about 90 ms |
| Latch | settles at the halfway position | about 90 ms |
| Light on (strike) | **Decision:** at once, with no fade-in, so the pad feels percussive; this departs from the shared light-on fade (about 160 ms), which suits indicators, not a struck surface | none |
| Light off | the shared afterglow | about 250 ms |
| Legend back to cream | **Decision:** at the point of the afterglow where cream and ink have equal contrast against the fading face (roughly its midpoint), which is the best either colour can do there | instant, at about 125 ms |
| Short strike (Enter) | down and lit, then up and the afterglow | about 90 ms down, then the afterglow |

**Reduced motion:** the face changes height without travel, and the light switches off without the afterglow, so the legend turns cream at the same moment. A short strike from Enter still shows the lit state for about the press duration, so the activation stays visible.

## Visual description

- **Proportions:** a square face with the key radius; the well a rounded square concentric with it. The legend sits bottom-left with an inset of about a tenth of the face's side, as on a keycap.
- **Material:** the face is a deep, smoky translucent material, matte, darker at the bottom than at the top, like a large unlit lens. **Decision:** it is drawn like other materials, with gradients and shadows, and needs no new material entry: unlit it uses the `Led`'s unlit-lens role, lit the light colours.
- **Light:** from above for the key light (top rim, highlight along the top edge, darker wall below, short shadow straight down into the well). The pad's own emitted light is separate (visual-language *Light*): a bright centre fading slightly towards the corners, a glowing gap all round, a short halo. Because the pad is a large light, it faintly tints the surface around the well, never more than about a quarter of the face's side beyond it.
- **Dark theme:** the same objects. Shadows deepen, and the lit pad and its halo read stronger.

### On a Card `module` panel

The well is cut into the panel's material. On cream, teal, coral, orange and lilac, the dark rim separates the well from the panel; on ink, the edge line does. The lit halo tints the panel face slightly around the well. On a teal module, all three lights stay clearly apart from the teal material. On an orange module, the on and lilac lights stay clearly apart from the orange material; on a lilac module, the on and orange lights do; on a coral module, the on and lilac lights do, while the orange light is close to coral in hue. **Decision:** a light of the module's own hue (the orange light on an orange module, the lilac light on a lilac one) is allowed: the dark well frames the lit face, so the pad is held apart from the panel by the dark rim and by being much brighter than the material. Its halo barely shows on a panel of the same hue, which does not matter, because the halo is decoration, not the signal. **Decision:** the orange light on a coral module is treated the same way, as a light close to the module's hue.

### On a glass surface

The well and the face are opaque, so the blurred content behind the glass never shows through. Because glass takes the colour of what is behind it, the dark rim covers a light backdrop and the edge line covers a dark one. The halo stays short, so it does not spread a coloured patch across the glass.

## Accessibility

- **Name:** from the legend; a pad without a legend needs an `aria-label`. The name says what the pad does or plays ("Kick", "Mute drums"), not its colour or position.
- **Role and state:** momentary, `button` with no `aria-pressed` at all, even while held: its light is feedback, not a state. Latching, `button` with `aria-pressed`, from Base UI's toggle. Do not use `switch`; that is `Switch` and `LeverSwitch`.
- **Colour is never the only cue:** a latched pad sits lower and is lit; lit and unlit differ by brightness (at least 3:1, below) and by the glowing gap, not by hue.
- **Contrast risks**, to be measured in both themes and for each light tone, on cream, ink, teal, coral, orange and lilac modules and on glass over both canvases:
  - **Well boundary versus the surface** (3:1): the dark rim on pale faces, the edge line on dark ones.
  - **Lit versus unlit face** (3:1), at the dimmest point of the lit face (its corners) against the unlit face's brightest point (its top), so the state reads without the halo.
  - **Legend** (4.5:1): cream on the unlit face, ink on the lit face, each at the worst point of its gradient, for every tone.
  - **Lit pad of the module's own or a close hue** (3:1): the orange light on an orange or a coral module and the lilac light on a lilac one, measured between the lit face and the dark rim, and between the dark rim and the panel.
  - **Well boundary and focus ring against the halo** (3:1): when the pad is lit, the halo tints the surface where the well's edge line and the focus ring sit. Measure both there, at the halo's brightest point, for each tone; a latched pad with keyboard focus is the common case.
  - **Legend during the afterglow:** at the moment it turns back to cream (see *Motion*), record the contrast it reaches. This is a transition of about a quarter of a second; the steady lit and unlit states are the ones held to 4.5:1.
  - **Halo on text:** the halo must not lower a nearby label below 4.5:1.
  - **Focus ring** (3:1) against every material and both canvases.
- **Flashing:** rapid strikes make a pad flash, but only because the user strikes it, and a single pad is far smaller than the WCAG 2.3.1 general flash area. A grid of pads lit together would need its own check (out of scope).
- **Forced colours:** gradients, shadows and glows disappear. The well is outlined in `CanvasText`. Unlit, the face is `ButtonFace` with a `ButtonText` border and legend; lit (held or latched), it is filled with `Highlight` with a `HighlightText` legend. The pressed and latched positions remain. The focus ring uses the system focus outline.
- **Target size:** the face alone is well over 24 by 24 px.

## Out of scope

- **A grid of pads** (a sequencer or a drum-machine layout), and groups with single selection (`ToggleGroup`).
- **Velocity and pressure:** how hard or how long a pad is struck does not change the light or the event.
- **Firing on pointer down**, and note-on / note-off events.
- **Lighting a pad from the app without a strike** (to show playback), and dimmed "armed" levels between lit and unlit.
- **Blinking or pulsing** (see the `led-activity` gap).
- **Status colours, custom colours and several sizes.**
- **Icons and glyphs on the face**, and legends outside the pad.
- **Sound and haptics.**
