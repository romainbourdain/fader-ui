# Lever switch spec

> Status: draft · Source: written from the operator's brief of 2026-12-21 ("a metal toggle lever that flips up and down on a panel; an on/off setting like Switch"), with no reference observed. It applies the shared language of [visual-language.md](visual-language.md) and reuses parts and vocabulary from the [switch](switch.md), [knob](knob.md) and [LED](led.md) specs. Almost everything here is therefore a fader-ui choice; the main ones are marked **Decision**. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md); the amended statement is marked *visual-refresh*. · Gap: `lever-switch`

Register: **instrument** ([visual-language.md](visual-language.md), *Two registers*). Materials, light, elevation, well interior, shared states, focus and motion come from that spec.

## Purpose

An on/off control for one setting that takes effect immediately, drawn as a metal toggle lever mounted through a panel, like the power or bypass toggle on a piece of hardware ("Power", "Bypass", "Phantom power"). It behaves exactly like [`Switch`](switch.md): same role, same keys, same form behaviour. The two differ only in look and in where they belong:

- **Switch** is the everyday on/off control, at home in a glass settings form as well as on a panel.
- **Lever switch** is for module panels and hardware showcases, where a setting deserves a decisive, physical control. **Decision:** in a settings row of a glass form, use `Switch`; the lever still works on glass (see *On a glass surface*), but its tall shape does not fit a form row.

To pick one of a few named settings, use `RotarySelector`. For an action that fires each time it is used rather than a setting (what a momentary, spring-return lever would do), use `Button`, or `Pad` on a panel.

## Anatomy

All parts below are inside the switch's root element (Base UI's `Switch.Root`), from back to front:

1. **Legends** (optional): two short texts printed straight onto the surface, one above the lever's travel for on and one below it for off ("On" / "Off", "Arm" / "Safe"), caption size. **Decision:** each legend sits beyond the tip's full travel, separated from the tip's furthest point by a gap of about a third of the collar's diameter, so the lever never covers a legend, even the one it points to. Like the knob's scale they use the **text** and **muted text** roles **provided by the surface the lever sits on** (see the [card spec](card.md)).
2. **Collar**: a shallow round well cut into the surface, with the dark *Well interior* of visual-language, the same part as the [knob](knob.md)'s collar. The nut and the lever's shadow land in it. Like the knob's collar it has no edge line at rest, because it is not the control's boundary on dark faces: the pale metal is (see *Accessibility*).
3. **Nut**: a round pale metal ring at the *raised low* level, concentric with the collar, with a thin dark outline and a dark pivot hole in its centre. **Decision:** round, not hexagonal, so it matches the knob's round cap and stays simple to draw.
4. **Lever**: a pale metal rod that leaves the pivot hole and points straight up (on) or straight down (off). It widens slightly towards its end, which is a round **tip** about twice as wide as the rod. It has a thin dark outline all round, like the fader cap.
5. **Light** (optional): a round [`Led`](led.md) on the inline-end side of the collar (see *States and variants*), lit while the switch is on. Decorative.
6. **Label**: visible text that names the setting, associated with the switch, outside the root, exactly as for `Switch` (see *Accessibility*).

Legends, collar, nut, lever and light are decorative. The switch's name and state come from the label and from Base UI's ARIA.

**Decision:** the root covers the legends, the collar, the lever's whole travel (up and down) and the light, so the hit area and the focus ring keep the same shape whichever way the lever points.

## States and variants

| State | Look |
|---|---|
| Off | The lever points down: its tip sits below the collar. The off legend, if present, is printed in the text role and the on legend in the muted role. The light, if present, is unlit. |
| On | The lever points up: its tip sits above the collar. The on legend takes the text role and the off legend the muted role. The light, if present, is lit. **Decision:** the lever does not also sink; its direction replaces the shared instrument *On* latch (visual-language *Shared states*), as the switch's slide does. |
| Hover (pointer only) | The highlight band along the lever and the nut's rim strengthen slightly, as on the knob's face. Nothing moves. |
| Pressed | **Decision:** the lever starts to swing: it leans about a fifth of the way towards the other side (it looks a little shorter, see *Visual description*) and its shadow tightens. On release it completes the flip. If the press is cancelled (the pointer leaves before release), it swings back. |
| Focus visible | The two-tone focus ring (visual-language *Focus*) is a rounded rectangle drawn **outside the whole root**: legends, collar, both ends of the lever's travel and the light. It does not move with the lever and never has to fit between parts. |
| Disabled | The shared disabled look: everything fades by the shared opacity, the lever does not lean when pressed, the cursor shows "not allowed", and the light dims but keeps its state readable. |
| Read-only | Like rest, but the lever does not lean and the switch cannot be toggled. The cursor stays default. |
| Invalid | **Decision:** inside a field that is invalid, the collar gains a two-tone danger edge: the pale danger shade inside, against the dark well, and a deep danger red outside, so that one of the two lines reaches 3:1 against any surface (the component cannot know whether it sits on a pale or a dark face, and neither danger text shade reaches 3:1 on every material). The deep red is its own colour role, used only for this edge (visual language, *Shared states*, Invalid). The field shows a danger icon and an error message. Nothing shakes or flashes. |

- **Up is on. Decision:** always, in every theme and in right-to-left layouts. There is no prop to invert it (see *Out of scope*). The legends, when present, make the direction explicit.
- **Finish. Decision:** one, the knob's *aluminium*: pale brushed metal for the nut and lever, sitting in the dark collar. A dark metal lever would vanish on ink and smoked glass. (*visual-refresh*: this sentence ended "for the same reason the knob has no graphite finish". The knob has since gained a dark finish, which a pale edge line round its collar keeps readable. No dark lever is offered: the lever itself, and not its collar, is what must be seen.)
- **Tones. Decision:** none. The lever has no accent fill: its direction is the state, and metal has no "on" colour.
- **Size. Decision:** one size, sized from the text around it. The collar is about 1.6 times the body text height across and never under 24 px (the WCAG 2.5.8 floor). The nut is about two thirds of the collar. From the pivot to the end of its tip the lever is about 1.3 times the collar's diameter, so the tip clears the collar by a little under one collar diameter. The rod is about a sixth of the collar's diameter wide at the pivot, the tip about a third.
- **Legends. Decision:** off by default. Two optional props carry the on and off texts; give both or neither. They should be one short word each.
- **Light. Decision:** off by default, as on `Switch`. One boolean prop turns it on. It is then a round `Led` with the on colour, in its decorative mode, on the inline-end side of the collar (the right in left-to-right, the left in right-to-left, as `Switch` places its light), separated by about half the collar's diameter and centred on the pivot. **Decision:** the light follows the writing direction even though the lever does not mirror, because only the lever's vertical direction carries meaning. Its lit state always follows the checked state.

## Interaction and keyboard

- **Pattern:** WAI-ARIA APG *Switch*: a `switch` role with `aria-checked` true or false. There is no mixed state.
- **Base UI part:** `switch` (`Switch.Root` with `Switch.Thumb`, which becomes our lever). Base UI provides the role, the checked state, a hidden input for forms (`name`, `value`, `uncheckedValue`, `form`, `required`), `disabled`, `readOnly`, controlled (`checked`) and uncontrolled (`defaultChecked`) use, and its `data-checked`, `data-unchecked`, `data-disabled`, `data-readonly` and `data-invalid` attributes. We keep its behaviour and ARIA as they are.
- **Our API. Decision:** one component, `LeverSwitch`, not a compound, for the same reason as `Switch` (a departure from [components.md](../standards/components.md) *Shape* 2): the legends, collar, nut, lever and light are fixed drawing, and the label is outside. Its props extend `Switch.Root`'s and are forwarded to it; `className` and `ref` go to the root. We add only three props: `light` (boolean), and `checkedLegend` and `uncheckedLegend` (short strings, named after Base UI's checked state rather than `onLegend`, which would read as an event handler).
- **Pointer and touch:** a click or tap anywhere on the root toggles the switch. A click on the associated label also toggles it. **Decision:** where the root is clicked does not matter (clicking above the pivot while the lever is up still turns it off), so we keep Base UI's toggle unchanged.
- **Keyboard:** Tab focuses the switch, and Space toggles it, as the APG pattern requires. Any other key handling is Base UI's own. **Decision:** Arrow Up and Arrow Down do not set on and off; they are not part of the switch pattern.
- **Labels:** the label is programmatically associated with the switch, through Base UI's field and label parts or a wrapping `<label>`, as for `Switch`. Legends are not the label.

## Motion

| Movement | Feel | Rough duration |
|---|---|---|
| Press lean | quick | about 90 ms |
| Flip on toggle | **Decision:** snaps over centre: it starts slowly, speeds up through the middle and lands with a very small bounce, like a sprung toggle | about 140 ms |
| Legends | **Decision:** the text and muted roles swap at the moment the value changes, when the flip starts, as the rotary selector's legends do | instant |
| Light | the `Led` timings: on about 160 ms, off about 250 ms | |

**Reduced motion:** the lever jumps to its other side, the press lean appears and disappears without travel, and the light switches without a fade.

## Visual description

- **View:** the lever is seen from the front, as if the panel faced the viewer. Its tilt shows as its apparent length: full length when it rests up or down, shorter while it leans, and down to its tip alone over the nut as it swings through the middle. The tip stays a circle throughout.
- **Proportions:** a portrait column about 1 : 2.6 (width to height) for the lever's travel alone; with legends, each one adds its gap and a caption line above and below that column, so the whole root, without the light, is about 1 : 4. Collar, nut and pivot hole are concentric circles; the lever is centred on them.
- **Depth:** the collar is a shallow well; the nut is *raised low* above it; the lever stands out from the nut, and its short drop shadow falls straight down, onto the nut and collar when the lever is up and onto the surface below the collar when it is down.
- **Light:** from above. The lever, a curved part, shows a soft highlight band along its length; the tip catches a small bright spot on its upper side; the nut's rim is brightest at the top. The brushed highlight stays put while the lever moves, because it reflects a fixed light.
- **Finish:** aluminium in a pale cool-to-neutral grey family, the nut a shade darker than the lever; dark outlines and pivot hole in ink. The collar's dark interior shows as a ring around the nut.
- **Themes:** the metal and the collar are objects and do not change with the theme; shadows deepen and the highlights dim slightly in the dark theme.

### Placement

- **On a module panel. Decision:** the usual place. Levers in a row are spaced about one collar diameter apart. Each one's label sits below the column (below the off legend when there is one), caption size, as the knob's label.
- **Panel header:** a lever does not fit the header line (too tall); use `Switch` there.

### On a Card `module` panel

The collar is cut into the panel's material, and the legends are printed on it. On cream, teal, coral, orange and lilac, the dark collar and the lever's dark outline stand out; on ink, the pale nut and lever do. The light's socket brings its own edges (`Led`).

### On a glass surface

The collar is opaque, so the blurred content behind the glass never shows through it. Because glass takes the colour of what is behind it, the lever's dark outline covers a light backdrop and its pale metal covers a dark one; the same holds for the nut against the collar. The shadow stays short, so nothing smudges onto the glass. The legends use the chrome text roles that glass provides.

## Accessibility

- **Name:** from the associated visible label; without one, an `aria-label`. The label states the setting, not the action ("Phantom power", not "Turn on phantom power").
- **Role and state:** `switch` with `aria-checked`, from Base UI, exactly as `Switch`.
- **Decorative parts:** the legends, collar, nut, lever and light are `aria-hidden` or carry no semantics. The legends repeat the state that `aria-checked` already gives, so they are not announced. The `Led` is used in its decorative mode.
- **Colour is never the only cue:** on and off differ by the lever's direction (a position, as the accessibility standard's *Visual* 3 asks), then by which legend is in the text role, then by the light.
- **Contrast risks**, to be measured at the worst point of each gradient, in both themes, on cream, ink, teal, coral, orange and lilac modules and on glass over both canvases:
  - **Lever versus the surface** (3:1). The tip and the end of the rod lie outside the collar, on the surface itself: on pale faces the dark outline provides 3:1, on dark faces the pale metal does. This is what carries the state, so it is the first pair to measure.
  - **Collar boundary versus the surface** (3:1): the dark collar on pale faces, the pale nut on dark faces (as for the knob).
  - **Lever and nut versus the collar** (3:1): pale metal on the dark well, at the darkest point of the brushing.
  - **Legends** (4.5:1): both roles, against the surface they are printed on; this holds because they use the text roles that surface provides.
  - **Invalid edge** (3:1): at least one of the two danger edge lines against the surface, on every canvas, material and glass tint.
  - **Focus ring** (3:1): against every material and both canvases.
- **Forced colours:** gradients, shadows and glows disappear, and the parts use system colours:
  - The collar is `Canvas` with a `ButtonText` outline; the nut is a `ButtonText` ring.
  - **Off:** the lever is a solid `ButtonText` shape. **On:** it is filled with `Highlight` and keeps a `ButtonText` outline, so it never depends on `Highlight` differing from `Canvas`.
  - Legends are `CanvasText`. **Disabled:** `GrayText` for every part.

  The lever's direction stays the main cue. The focus ring uses the system focus outline. The light, if present, follows the `Led` forced-colour rules.
- **Target size:** the root is never under 24 by 24 px (it is much taller), and the associated label extends the clickable area.

## Out of scope

- **Three-position levers** (on, off, on) and **momentary** (spring-return) levers.
- **Horizontal levers**, and **down-is-on** (some regions wire wall switches that way; a prop to invert it would make the drawing lie about the state).
- **A safety cover** over the lever.
- **Dragging or flicking the lever**, and clicks that depend on where the root is pressed.
- **Arrow keys** that set on and off.
- **A mixed or indeterminate state**: use `Checkbox`.
- **Size, tone and finish variants**, and text on the lever.
- **Layout of rows of levers**: the consumer places them.
- **Sound and haptics.**
