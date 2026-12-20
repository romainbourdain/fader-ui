# Switch spec

> Status: draft · Source: operator's reference screenshot (2026-12-18) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-20 (its hardware showcase: a toggle on a dark panel header, switched on and off), described in our own words. Statements marked **Decision** are fader-ui choices that the reference does not show. · Gap: `switch`

## Purpose

An on/off control for a single setting that takes effect immediately, like a toggle on a piece of hardware ("Routines: on"). Use it for a setting that applies at once. For a choice that is submitted later with a form, or one item of a list of options, use `Checkbox`. To pick one or several modes on a hardware panel, use `Keycap`.

**Register: instrument.** The operator has placed Switch among the instruments, so this spec gives it the hardware look of [visual-language.md](visual-language.md): a sunken pill track with its own bezel, a raised sliding cap, and the orange fill when on. This replaces the *utility* treatment that visual-language's *Catalogue mapping* lists for Switch, which is being revised in another PR. It still behaves exactly like a standard form switch, and it must sit comfortably inside a glass form next to fields and labels.

## Anatomy

From back to front:

1. **Bezel**: a pill-shaped recess cut into the surface, a little larger than the track. Its top inner edge is in shadow and its outer bottom lip catches a faint highlight (visual-language *Light*, recessed parts). **Decision:** the bezel is always drawn, so the switch carries its own well and reads the same on a module panel or on glass.
2. **Track**: the pill inside the bezel, at the *sunken* level. Off, it shows the dark well interior. On, it is filled with the orange material (visual-language *Fills*).
3. **Cap**: a round, raised cap that slides along the track, at the *raised low* level. It is matte cream plastic, with a soft highlight band across its upper side (visual-language *Light*, curved parts), a thin darker rim, and a short, tight drop shadow onto the track.
4. **Light** (optional): a round [`Led`](led.md) beside the bezel, lit while the switch is on. Decorative.
5. **Label**: visible text that names the setting, associated with the switch (see *Accessibility*). It is not drawn by the track.

Bezel, track, cap and light are decorative. The switch's name and state come from the label and from Base UI's ARIA.

## States and variants

| State | Look |
|---|---|
| Off | The cap rests at the start end of the track (left in left-to-right, right in right-to-left). The track shows the dark well interior. The light, if present, is unlit. |
| On | The cap rests at the end of the track. The track is filled with orange (the face, with the wall shade along its shadowed top inner edge). The light, if present, is lit. Three cues change: position, fill and light. |
| Hover (pointer only) | As in visual-language *Shared states*: the cap brightens slightly and its rim strengthens. The track does not change. |
| Pressed | **Decision:** the cap sinks into the track by most of its small wall height, and its drop shadow tightens. It does not stretch or change shape. When the pointer is released, the cap slides to the other end. |
| Focus visible | The two-tone focus ring (visual-language *Focus*) runs around the bezel, as a pill concentric with it and offset by the standard gap. |
| Disabled | The shared disabled look: everything fades by the shared opacity, the cap does not sink when pressed, the cursor shows "not allowed", and the light dims but keeps its state readable. |
| Read-only | Like rest, but the cap does not sink and the switch cannot be toggled. The cursor stays default. |
| Invalid | Inside a field that is invalid, the bezel's edge line turns to the danger text shade at 3:1 against the surface, and the field shows a danger icon and an error message below. Nothing shakes or flashes. |

- **Off track. Decision:** the off track uses the dark well interior (deep ink) in both themes, as display wells do, instead of a shade of the panel. This keeps the cream cap and the orange fill strongly visible against it, and keeps the instrument look on a cream panel.
- **Cap. Decision:** the cap is cream in both themes, because materials do not invert (visual-language *Colour roles*).
- **Tones. Decision:** none. The fill is always orange: it is the library's one "on" fill. On an orange module, the dark bezel separates the orange fill from the orange panel around it.
- **Size. Decision:** one size. The track is about one and a half times the body text height tall, which meets the 24 by 24 px minimum target at the default text size, and about 1.9 times as wide as it is tall. The cap's diameter is the track height minus a small inset on each side (about a tenth of the track height). The bezel adds about the same tenth around the track. In a dense glass form, the label row sets the spacing; the switch does not shrink.
- **Light. Decision:** off by default, because the fill already shows "on". When enabled, the light is a round `Led` with the on colour. It sits on the end side of the bezel, separated by about half the track height, centred vertically on the track.

## Interaction and keyboard

- **Pattern:** WAI-ARIA APG *Switch*: a `switch` role with `aria-checked` true or false. There is no mixed state.
- **Base UI part:** `switch` (`Switch.Root` with `Switch.Thumb`, which becomes our cap). Base UI provides the role, the checked state, a hidden input for forms (`name`, `value`, `uncheckedValue`, `form`, `required`), `disabled`, `readOnly`, controlled (`checked`) and uncontrolled (`defaultChecked`) use, and its `data-checked`, `data-unchecked`, `data-disabled`, `data-readonly` and `data-invalid` attributes. We keep its behaviour and ARIA as they are.
- **Pointer and touch:** a click or tap anywhere on the bezel toggles the switch. A click on the associated label also toggles it.
- **Keyboard:** Tab focuses the switch, and Space toggles it, as the APG pattern requires. Any other key handling is Base UI's own.
- **Labels:** the label is programmatically associated with the switch, through Base UI's field and label parts or a wrapping `<label>`. Placing text next to the switch is not enough. A description (help text) is associated through the field's description.
- **Decision:** dragging or swiping the cap is not supported (see *Out of scope*). The cap moves only when the switch toggles.

## Motion

| Movement | Feel | Rough duration |
|---|---|---|
| Press | the cap sinks quickly | about 90 ms |
| Cap slide on toggle | ease-out, lands softly at the other end | about 160 ms |
| Fill | **Decision:** cross-fades between the dark well and the orange fill at the same time as the slide, so the track never looks half-filled | about 160 ms |
| Light | the `Led` timings: on about 160 ms, off about 250 ms | |

**Reduced motion:** the cap jumps to its end, the fill changes at once, and the light switches without a fade.

## Visual description

- **Proportions:** a pill about 1.9 : 1, with fully rounded ends (visual-language *Shape*: switches are full pills). The cap is a full circle. Bezel, track, cap and focus ring are concentric.
- **Depth:** the bezel is a clear recess, deeper than a text field's well and shallower than a display's bezel. The track interior is in shadow at the top and slightly lighter at the bottom. The cap stands clearly above the track: its drop shadow falls straight down onto the track and is visible in both states.
- **Light:** one key light from above. The cap's highlight band is on its upper side. The fill is slightly darker along its top inner edge, where the bezel overhangs it, and brighter towards the bottom.
- **Dark theme:** same materials. Shadows are deeper, the bezel's lower lip highlight is a little dimmer, and the light, if present, reads stronger.

### Placement

- **Settings row (glass form):** the label (and optional description below it, in caption size) is on the start side, and the switch is at the end of the row, vertically centred on the label's first line. This is the default use in forms.
- **Inline:** the switch first and its label right after it, on one line, separated by about half the track height.
- **Panel header (Card `module`):** the switch sits at the top-right of the panel, on the same line as the panel title, as status controls do (visual-language *Typography*, placement). The panel title must then be its associated label, or the switch needs its own visible label. **Decision:** we do not turn the whole header into the hit target; the label association already makes the title clickable.

### On a Card `module` panel

The bezel is cut into the panel's material. On cream, the dark track and bezel stand out strongly. On ink, the bezel's lower lip highlight and outer rim separate it from the panel. On orange, the dark bezel keeps the orange fill apart from the panel.

### On a glass surface

The bezel brings its own opaque well, so the blurred content behind the glass never shows through the track. Its outer rim and lower lip give it a clear edge on the translucent surface. The cap's drop shadow stays inside the track, so nothing smudges onto the glass. Next to glass fields, the switch keeps its hardware look: it is one of the instrument parts placed on a glass surface.

## Accessibility

- **Name:** from the associated visible label. A switch without a visible label (rare, such as an icon-only toolbar) needs an `aria-label`. The label states the setting, not the action ("Morning brief", not "Turn on morning brief").
- **Role and state:** `switch` with `aria-checked`, from Base UI. Do not change the role to `button` with `aria-pressed`, which is Keycap's pattern.
- **Decorative parts:** the bezel, track, cap and light are `aria-hidden` or carry no semantics. The `Led` is used in its decorative mode.
- **Colour is never the only cue:** on and off differ by the cap's position first, then by the fill and by the light. The accessibility standard (*Visual* 3) requires that a checked switch also moves.
- **Contrast risks**, to be measured at the worst point of each gradient, in both themes, and on cream, ink and orange modules and on glass over both canvases:
  - **Bezel boundary versus the surface** (3:1). A dark bezel on an ink panel or on dark glass is the main risk; the outer rim or lower lip highlight must provide the 3:1.
  - **Cap versus the orange fill** (3:1). Cream on orange can fall under 3:1, so the cap's darker rim must reach 3:1 against the fill.
  - **Cap versus the off track** (3:1). Cream on deep ink is comfortable; the measured value is still recorded.
  - **Fill versus the off track** (3:1). The orange fill against the dark well, so on and off differ even in a reduced view of the track.
  - **Invalid edge** (3:1). The danger shade against the surface.
  - **Focus ring** (3:1). Against every material and both canvases (visual-language *Focus*).
  - **Label text** (4.5:1) on the surface it sits on, including glass.
- **Forced colours:** gradients, shadows and glows disappear. The bezel becomes a system-colour outline (`ButtonText`). On, the track is filled with the system highlight colour. The cap is a solid circle in a system text colour, with an outline. The cap's position stays the main cue, and the light (if present) follows the `Led` forced-colour rules.
- **Target size:** the switch is at least 24 by 24 px, and the associated label extends the clickable area.

## Out of scope

- **Dragging or swiping the cap.** Base UI's switch toggles on activation, and dragging would need its own pointer and keyboard design. This can be a later gap.
- **A mixed or indeterminate state.** The APG switch has none; use `Checkbox`.
- **Text or icons inside the track** ("on", "off", a check mark).
- **Size and tone variants.**
- **Loading or pending states** while a setting is saving.
- **A vertical switch.**
- **Making a whole panel header the hit target.** The label association covers it.
- **Sound and haptics.**
