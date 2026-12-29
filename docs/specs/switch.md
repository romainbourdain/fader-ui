# Switch spec

> Status: draft · Source: operator's reference screenshot (2026-12-18) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-20 (its hardware showcase: a toggle on a dark panel header, switched on and off), described in our own words. Statements marked **Decision** are fader-ui choices that the reference does not show. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md) (the same public reference, viewed 2026-12-28, and the operator's decisions of that day); the amended statements are marked *visual-refresh*. · Gap: `switch`

## Purpose

An on/off control for a single setting that takes effect immediately, like a toggle on a piece of hardware ("Auto-save: on"). Use it for settings that apply at once, including the rows of a settings form. For a choice that only counts when a form is submitted, or one item of a list of options, use `Checkbox`. To pick one or several modes on a hardware panel, use `Keycap`.

**Register: instrument** ([visual-language.md](visual-language.md), *Two registers* and *Catalogue mapping*). It has the hardware look: a sunken pill track with its own bezel, a raised sliding cap, and an accent fill when on (orange by default; *visual-refresh*, teal before). It still behaves exactly like a standard form switch, and it must sit comfortably inside a glass form next to fields and labels.

## Anatomy

All parts below are inside the switch's root element (Base UI's `Switch.Root`), from back to front:

1. **Bezel**: a pill-shaped recess cut into the surface, a little larger than the track, at the existing *sunken* level (visual-language *Elevation levels*). It is lit like any recess (shadow under the top inner edge). **Decision:** the bezel is always drawn, so the switch carries its own well and reads the same on a module panel or on glass. Its boundary has two named lines, the same pair as the `Led` socket:
   - **Dark rim**: a thin dark line just inside the bezel's edge, all around. It carries the 3:1 against pale faces (cream, the accents, glass over a light canvas).
   - **Edge line. Decision:** a thin pale line just outside the dark rim (the same part and token as the well *edge line* in visual-language and the `Led` socket's edge line), brightest along the bottom and at least 3:1 against dark faces all the way round (ink, glass over a dark canvas). It is deliberately stronger than the faint bottom lip of other wells. *visual-refresh*: it takes the quietest tone that still reaches 3:1 against dark faces and stays a hairline, so that the fill and the cap are seen before the outline. The reference draws a soft metal collar here. We keep the recess and its two lines: a raised collar would be lit along its top where a recess is lit along its bottom, and the two lines are what carries 3:1 on every surface. In the invalid state, this is the line that takes the danger text shade (see *States and variants*).
2. **Track**: the pill inside the bezel. Off, it shows the dark track interior: deep ink in both themes (visual-language *Well interior*). On, it is filled with an accent material (visual-language *Fills*): orange by default (*visual-refresh*, teal before), or the switch's `tone`.
3. **Cap**: a round, raised cap that slides along the track, at the *raised low* level. It is matte cream plastic with no grain (*visual-refresh*: the grain is for module panels and keycaps only), with a soft highlight band across its upper side (visual-language *Light*, curved parts), a thin darker rim, and a short, tight drop shadow onto the track.
4. **Light** (optional): a round [`Led`](led.md) beside the bezel, inside the root, lit while the switch is on. Decorative.
5. **Label**: visible text that names the setting, associated with the switch (see *Accessibility*). It is not drawn by the track.

Bezel, track, cap and light are decorative. The switch's name and state come from the label and from Base UI's ARIA.

**Decision:** because the light is inside the root, the hit area and the focus ring cover the bezel and the light together.

## States and variants

| State | Look |
|---|---|
| Off | The cap rests at the start end of the track (left in left-to-right, right in right-to-left). The track shows the dark well interior. The light, if present, is unlit. |
| On | The cap rests at the end of the track. **Decision:** it does not also sink: the slide replaces the shared instrument *On* latch (visual-language *Shared states*), so the cap stays at its rest height. The track is filled with its accent (the face, with the wall shade along its shadowed top inner edge). The light, if present, is lit. Three cues change: position, fill and light. |
| Hover (pointer only) | As in visual-language *Shared states*: the cap brightens slightly and its rim strengthens. The track does not change. |
| Pressed | **Decision:** the cap sinks into the track by most of its small wall height, and its drop shadow tightens. It does not stretch or change shape. When the pointer is released, the cap slides to the other end. |
| Focus visible | The two-tone focus ring (visual-language *Focus*) runs around the root, offset by the standard gap: a pill concentric with the bezel, extended to include the light when there is one. |
| Disabled | The shared disabled look: everything fades by the shared opacity, the cap does not sink when pressed, the cursor shows "not allowed", and the light dims but keeps its state readable. |
| Read-only | Like rest, but the cap does not sink and the switch cannot be toggled. The cursor stays default. |
| Invalid | Inside a field that is invalid, the bezel's edge line takes the danger text shade for that surface (the light counterpart on dark faces), at 3:1 against the surface; the dark rim stays. The field shows a danger icon and an error message below. Nothing shakes or flashes. |

- **Off track:** the dark track interior (deep ink) in both themes, as visual-language *Well interior* sets for tracks. It keeps the cream cap and the accent fill strongly visible, including on a cream panel.
- **Cap. Decision:** the cap is cream in both themes, because materials do not invert (visual-language *Colour roles*).
- **Tones. Decision (operator, 2026-12-21, replacing "none, always orange"):** the fill takes a `tone`, one of the four accents (`teal`, `coral`, `orange`, `lilac`), like every coloured component (visual-language *Materials*). The default was teal; that part is **superseded (operator, 2026-12-28, *visual-refresh*)**: the default is orange, the default accent. On a module of the same accent, the dark bezel separates the fill from the panel around it.
- **Size. Decision:** one size. The track is about one and a half times the body text height tall, and never less than 24 px whatever the text size (the WCAG 2.5.8 floor), and about 1.9 times as wide as it is tall. The cap's diameter is the track height minus a small inset on each side (about a tenth of the track height). The bezel adds about the same tenth around the track. In a dense glass form, the label row sets the spacing; the switch does not shrink.
- **Light. Decision:** off by default, because the fill already shows "on". One boolean prop turns it on. It is then a round `Led` with the on colour, in its decorative mode, inside the root on the end side of the bezel, separated by about half the track height and centred vertically on the track. Its lit state always follows the checked state; it has no colour or label of its own.

## Interaction and keyboard

- **Pattern:** WAI-ARIA APG *Switch*: a `switch` role with `aria-checked` true or false. There is no mixed state.
- **Base UI part:** `switch` (`Switch.Root` with `Switch.Thumb`, which becomes our cap). Base UI provides the role, the checked state, a hidden input for forms (`name`, `value`, `uncheckedValue`, `form`, `required`), `disabled`, `readOnly`, controlled (`checked`) and uncontrolled (`defaultChecked`) use, and its `data-checked`, `data-unchecked`, `data-disabled`, `data-readonly` and `data-invalid` attributes. We keep its behaviour and ARIA as they are.
- **Our API. Decision:** one component, `Switch`, not a compound. This departs from [components.md](../standards/components.md) *Shape* 2 (Base UI's switch is compound), because no part needs composing: the bezel, track, cap and light are fixed drawing, and the label is outside the switch. It renders `Switch.Root` with our bezel, track, cap (`Switch.Thumb`) and optional light inside. Its props extend `Switch.Root`'s and are forwarded to it, `className` and `ref` go to the root, and we add only the light's boolean and the fill's `tone` (see *Tones*). No part needs to be composed by consumers: the label comes from Base UI's field and label parts or a wrapping `<label>`, as below.
- **Pointer and touch:** a click or tap anywhere on the root (bezel and light) toggles the switch. A click on the associated label also toggles it.
- **Keyboard:** Tab focuses the switch, and Space toggles it, as the APG pattern requires. Any other key handling is Base UI's own.
- **Labels:** the label is programmatically associated with the switch, through Base UI's field and label parts or a wrapping `<label>`. Placing text next to the switch is not enough. A description (help text) is associated through the field's description.
- **Decision:** dragging or swiping the cap is not supported (see *Out of scope*). The cap moves only when the switch toggles.

## Motion

| Movement | Feel | Rough duration |
|---|---|---|
| Press | the cap sinks quickly | about 90 ms |
| Cap slide on toggle | ease-out, lands softly at the other end | about 160 ms |
| Fill | **Decision:** cross-fades between the dark well and the accent fill at the same time as the slide, so the track never looks half-filled | about 160 ms |
| Light | the `Led` timings: on about 160 ms, off about 250 ms | |

**Reduced motion:** the cap jumps to its end, the fill changes at once, and the light switches without a fade.

## Visual description

- **Proportions:** a pill about 1.9 : 1, with fully rounded ends (visual-language *Shape*: switches are full pills). The cap is a full circle. Bezel, track, cap and focus ring are concentric.
- **Depth:** the bezel is at the *sunken* level, the same as slider, fader and progress tracks. The track interior is in shadow at the top and slightly lighter at the bottom. The cap stands clearly above the track: its drop shadow falls straight down onto the track and is visible in both states.
- **Light:** one key light from above. The cap's highlight band is on its upper side. The fill is slightly darker along its top inner edge, where the bezel overhangs it, and brighter towards the bottom.
- **Dark theme:** same materials. Shadows are deeper, and the light, if present, reads stronger. The edge line keeps its 3:1 against dark faces.

### Placement

- **Settings row (glass form). Decision:** the label (and optional description below it, in caption size) is on the start side, and the switch is at the end of the row, vertically centred on the label's first line. This is the default placement in settings forms.
- **Inline. Decision:** the switch first and its label right after it, on one line, separated by about half the track height.
- **Panel header (Card `module`), as in the reference:** the switch sits at the top-right of the panel, on the same line as the panel title, as status controls do (visual-language *Typography*, placement). The panel title must then be its associated label, or the switch needs its own visible label. **Decision:** we do not turn the whole header into the hit target; the label association already makes the title clickable.

### On a Card `module` panel

The bezel is cut into the panel's material. On cream, the dark track and bezel stand out strongly. On ink, the edge line separates it from the panel. On an accent panel, the dark bezel keeps the fill apart from the panel.

### On a glass surface

The bezel brings its own opaque well, so the blurred content behind the glass never shows through the track. Because glass takes the colour of what is behind it, the dark rim covers a light backdrop and the edge line covers a dark one. The cap's drop shadow stays inside the track, so nothing smudges onto the glass. Next to glass fields, the switch keeps its hardware look: it is one of the instrument parts placed on a glass surface.

## Accessibility

- **Name:** from the associated visible label. A switch without a visible label (rare, such as an icon-only toolbar) needs an `aria-label`. The label states the setting, not the action ("Auto-save", not "Turn on auto-save").
- **Role and state:** `switch` with `aria-checked`, from Base UI. Do not change the role to `button` with `aria-pressed`, which is Keycap's pattern.
- **Decorative parts:** the bezel, track, cap and light are `aria-hidden` or carry no semantics. The `Led` is used in its decorative mode.
- **Colour is never the only cue:** on and off differ by the cap's position first, then by the fill and by the light. The accessibility standard (*Visual* 3) requires that a checked switch also moves.
- **Contrast risks**, to be measured at the worst point of each gradient, in both themes, and on cream, ink and accent modules and on glass over both canvases:
  - **Bezel boundary versus the surface** (3:1). On pale faces the dark rim provides it; on ink and on glass over a dark canvas, the edge line does.
  - **Cap versus the accent fill** (3:1). Cream on an accent face can fall under 3:1 (the pale teal, coral and lilac faces especially), so the cap's darker rim must reach 3:1 against every fill tone.
  - **Cap versus the off track** (3:1). Cream on deep ink is comfortable; the measured value is still recorded.
  - **Fill versus the off track** (3:1). Each accent fill against the dark well, so on and off differ even in a reduced view of the track.
  - **Invalid edge** (3:1). The edge line in the danger shade against the surface, on pale and dark faces.
  - **Focus ring** (3:1). Against every material and both canvases (visual-language *Focus*).
  - **Label text** (4.5:1) on the surface it sits on, including glass.
- **Forced colours:** gradients, shadows and glows disappear, and the parts use system colour pairs that every contrast theme keeps apart:
  - **Off:** the track is `Canvas` with a `ButtonText` outline, and the cap is a solid `ButtonText` circle on it.
  - **On:** the track is filled with `Highlight` and keeps its `ButtonText` outline, so its boundary never depends on `Highlight` differing from `Canvas`; the cap is a solid `HighlightText` circle on it.
  - **Invalid:** the outline stays a system colour (the error message carries the state).
  - **Disabled:** `GrayText` for the outline and the cap.

  The cap's position stays the main cue. The focus ring uses the system focus outline. The light, if present, follows the `Led` forced-colour rules.
- **Target size:** the switch is never under 24 by 24 px, and the associated label extends the clickable area.

## Out of scope

- **Dragging or swiping the cap.** Base UI's switch toggles on activation, and dragging would need its own pointer and keyboard design. This can be a later gap.
- **A mixed or indeterminate state.** The APG switch has none; use `Checkbox`.
- **Text or icons inside the track** ("on", "off", a check mark).
- **Size variants.**
- **Loading or pending states** while a setting is saving.
- **A vertical switch.**
- **Making a whole panel header the hit target.** The label association covers it.
- **Sound and haptics.**
