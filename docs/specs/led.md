# Led spec

> Status: draft · Source: operator's reference screenshot (2026-12-18) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-20 (its hardware showcase: lights on keys, on panel headers and in a row of three), described in our own words. Statements marked **Decision** are fader-ui choices that the reference does not show. · Gap: `led`

## Purpose

A small status light, like an indicator lamp on a piece of hardware. It shows that something is on, active or in a given status, next to the thing it describes: in a panel header, beside a switch, on a key. It is an **instrument** part (see [visual-language.md](visual-language.md), *Two registers*).

It is the library's status light: **Keycap** and **Switch** render it instead of drawing their own, and consumers place it anywhere else. The level meter does not render `Led`: it draws its own segments with the same shared light tokens (visual-language *Light colours*), so lit means the same thing everywhere. It is never interactive. To let the user turn something on, use `Switch` or `Keycap`; to show an amount, use `Progress` or a level meter.

## Anatomy

From back to front, all drawn by the component:

1. **Socket**: a small recess cut into the surface the light sits on, the same shape as the lens and slightly larger. It is lit like any recess (*Light*, recessed parts: shadow under the top inner edge) and has two edges, one for each kind of face:
   - **Dark rim**: a thin dark ring just inside the socket's edge, all around the lens. It carries the 3:1 against pale faces (cream, the accents, glass over a light canvas).
   - **Edge line. Decision:** a thin pale line just outside the dark rim (the same part and token as the well *edge line* in visual-language and the switch bezel's edge line), brightest along the bottom (where a recess catches the light) and at least 3:1 against dark faces all the way round (ink, dark glass, glass over a dark canvas). It is deliberately stronger than the faint bottom lip of other wells, because a small unlit light on a dark face has nothing else to separate it.

   **Decision:** the socket, with both edges, is always drawn, so the light reads the same on a cream key, an accent module, an ink panel or a glass surface. On each face, one of the two edges carries the contrast and the other is simply quiet.
2. **Lens**: the light's body, filling the socket. Unlit, it is a dark, slightly domed lens with a small soft highlight on its upper part, still clearly visible. Lit, it is filled with the light colour.
3. **Core**: when lit, the brightest zone of the lens, a little paler than the lens colour, centred slightly above the middle.
4. **Halo**: when lit, a short glow on the surface around the socket, in the light colour. It extends roughly half the light's height beyond the socket, never more.

All four parts are one visual unit. See *Accessibility* for when the unit is hidden and when it is announced.

## States and variants

- **Unlit / lit.** Unlit is the dark lens with no core and no halo. Lit adds the colour, the core and the halo. The two differ by brightness and by the halo, not by hue alone.
- **Colours** (the light colours of visual-language *Light colours*):
  - **On** (default): the pale, warm yellow-white "on" light. It stays distinct from every accent material, so a lit light on an accent module still reads as light.
  - **Success**: green.
  - **Warning**: saturated amber, clearly deeper and more yellow-orange than the on light.
  - **Danger**: red, with a hue far enough from the orange and coral materials that it is not mistaken for them.

  **Decision:** the unlit lens is the same neutral dark lens for every colour. Colour only exists while lit, so "off" looks the same whatever the light means.
- **Shapes:**
  - **Round** (default for a standalone light): a circle. Used on panel headers, in rows of status lights.
  - **Pill**: a short horizontal pill, about four times as wide as tall. Used on keys (Keycap's status light) and anywhere the light sits along an edge.
- **Size. Decision:** no size prop. The light is sized from the text around it: a round light is about two thirds of the body text height across; a pill is about one and a half body text heights long. A host component (Keycap) may size its pill to its own proportions (a fifth of the key width, as the keycap spec says).
- **Inside a disabled control:** the host fades it with the shared disabled opacity, and it dims but keeps its lit or unlit state readable (visual-language *Shared states*). The light itself has no disabled state.

## Interaction and keyboard

None. The light is not focusable and takes no pointer or keyboard input. It changes only when its `lit` state changes.

There is no Base UI part for a status light; this is a custom, presentational component (accessibility standard, *Behaviour* 2).

## Motion

- **Light on:** the core and halo fade in quickly, about 160 ms.
- **Light off:** a little slower, about 250 ms, like an afterglow.
- **Colour change while lit. Decision:** a cross-fade with the light-on timing, so the light does not go dark between two colours.
- **Reduced motion:** the light switches on and off instantly, with no fade.

**Decision:** steady by default. Blinking, pulsing and a chase row are specified in [led-activity.md](led-activity.md) (the `activity` prop and `LedChase`), which replaces the earlier "no blinking or pulsing mode".

## Visual description

- **Material:** emitted light (visual-language *Light*, *Materials*). The lens is glassy and domed: the small highlight on the upper part of the lens follows the key light from above, in both states.
- **Socket depth:** shallow. The dark rim and the edge line are each roughly a tenth of the light's height wide, all around.
- **Halo:** short and soft. On pale faces it is a gentle tint. In the dark theme it reads stronger, because there is less ambient light (visual-language *Light*). A large light may faintly tint the nearby surface; at the sizes above it does not.
- **Rows:** lights placed side by side (as a status row in a panel header) are separated by about one light's width, and sit at the top-right of a panel, on the same line as its title (visual-language *Typography*, placement). Laying out the row is up to the consumer.

### On a Card `module` panel

The socket is cut into the panel's material. The halo tints the panel face slightly around the light. On an accent module, the on light (pale yellow-white) and the dark rim keep it apart from the face.

### On a glass surface

The socket keeps both its edges and the lens is opaque, so the light never shows the blurred content behind the glass. The halo stays short, so it does not spread a coloured patch across the glass. Because glass takes the colour of what is behind it, the dark rim covers a light backdrop and the edge line covers a dark one.

## Accessibility

**Two modes. Decision:**

1. **Decorative** (default): the whole light is `aria-hidden`. Use it when the state is already given elsewhere: by its host (Keycap's `aria-pressed`, Switch's `aria-checked`) or by visible text next to it ("Connected"). Keycap and Switch always use this mode.
2. **Meaningful:** when the consumer gives the light a text label, it is exposed as an image (`role="img"`) whose accessible name is that label, which describes the status in words. The label must say both what the light means and whether it is lit ("Recording: on" and "Recording: off", or "Connected" and "Connection lost"), and the consumer changes it whenever `lit` or the colour changes; a label that stays "Recording" while the light is unlit is wrong. The colour and lit state are never the only way to know the status. The light does not announce changes: if a status change must be announced, the consumer puts the status text in a live region (out of scope here).

**Colour is never the only cue.** Lit and unlit differ by brightness and halo, and in forced colours by filled versus hollow (below). Status colours (success, warning, danger) always come with text or an icon, from the label in meaningful mode or from visible text next to a decorative light.

**Contrast risks**, to be measured in both themes and on every material:

- **Lit light on a pale face** (the on light on cream, or on a glass surface over a light canvas): the lit lens alone can fall well under 3:1. The socket's dark rim reaches 3:1 against the face, as in the keycap spec.
- **Unlit light on a dark face** (ink panel, dark glass, glass over a dark canvas): the dark lens and the dark rim can disappear into the face. The socket's edge line reaches 3:1 against the face, all the way round.
- **Lit versus unlit:** the lit core and the unlit lens must differ by at least 3:1, so the state reads without the halo (the halo is decoration, not the signal).
- **Warning versus on, and danger versus orange and coral:** the hues must stay clearly apart (visual-language *Light colours*), and they still never carry meaning without text.
- **Halo on text:** the halo must not lower the contrast of a label next to the light below 4.5:1.

**Forced colours:** gradients and glows disappear. The socket becomes a visible system-colour outline (`CanvasText`). Lit, the lens is filled with a system highlight colour; unlit, it is hollow. Filled versus hollow is the state cue.

## Out of scope

- **Blinking, pulsing or "activity" animation** in this spec: they are specified in [led-activity.md](led-activity.md), with their flash-rate (WCAG 2.3.1), duration (WCAG 2.2.2) and reduced-motion rules.
- **Light bars and segment rows** that show an amount: that is `LevelMeter`.
- **Custom colours** beyond on, success, warning and danger: theming belongs to gap F2.
- **A status-row component** grouping several lights with a shared label.
- **Moving Keycap onto this component:** a separate PR once `Led` exists. Keycap then adopts `Led`, and its light takes this spec's look (socket, lens highlight, core, slower turn-off). That is a deliberate visual change, and that PR updates Keycap's baselines.
