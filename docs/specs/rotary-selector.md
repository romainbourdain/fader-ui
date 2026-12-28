# Rotary selector spec

> Status: draft · Source: written from the operator's brief of 2026-12-21 ("a rotary switch that clicks between labelled positions, such as off, low, mid, high; one choice among a few; it reuses the Knob's cap and tick scale"), with no reference observed. It applies the shared language of [visual-language.md](visual-language.md) and reuses the cap, collar, pointer and scale of the [knob spec](knob.md). Almost everything here is therefore a fader-ui choice; the main ones are marked **Decision**. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md); the amended statements are marked *visual-refresh*. · Gap: `rotary-selector`

Register: **instrument** ([visual-language.md](visual-language.md), *Two registers*). Materials, light, elevation, shared states, focus and motion come from that spec; the cap and its scale come from the knob spec.

## Purpose

A rotary switch that picks one of a few named positions, clicking from one to the next, like the mode or range selector on a piece of hardware ("Off · Low · Mid · High", "Sine · Square · Saw"). It behaves like a radio group: exactly one position is selected, and the choice applies at once.

- Use [`Knob`](knob.md) for a continuous value in a range.
- Use `RadioGroup` for the same choice in an ordinary glass form, and `Select` for more than eight options or long option names.
- Use `Switch` or `LeverSwitch` for on and off.

## Anatomy

From back to front. Only the Base UI radio group and its radios are exposed to assistive technology; the other drawn parts are `aria-hidden`.

1. **Scale**: the knob's tick ring, printed straight onto whatever the selector sits on, with **one major tick per position** and nothing else: no minor ticks and no "−" / "+" end marks (**Decision**: the positions have names, so there is no amount to mark).
2. **Legends**: one short text per position, printed just outside the outer end of its tick, caption size. Each legend is the visible content of its position's radio, so it is that position's name (see *Accessibility*), and together with its tick it is the position's hit area.
3. **Collar**: the knob's collar, a shallow round well with the dark *Well interior*.
4. **Cap**: the knob's *raised high* aluminium cap: knurled skirt, brushed face. The knob's dark finish is not offered here (*visual-refresh*).
5. **Pointer**: the knob's pointer line on the face. It points at the selected position's tick.
6. **Label** (optional): the group's visible name, caption size, centred below the dial, as the knob's label. It labels the radio group.

There is no readout: the selected legend is the readout.

**Decision:** like the knob, the selector looks the same on every surface; only the ink of the ticks and legends follows the text roles the surface provides.

### Positions on the dial

- **Count. Decision:** two to eight positions. Above eight, the legends crowd each other and a `Select` reads better.
- **Spacing. Decision:** the positions are evenly spaced about an eighth of a turn apart and centred on the top of the dial, as a real rotary switch has a fixed angle between detents. The whole span never exceeds the knob's 270° arc (from about 7:30 to about 4:30 on a clock face), so eight positions sit a little closer than an eighth of a turn. An eighth of a turn is an hour and a half on a clock face, so four positions run from about 9:45 to about 2:15, and seven fill the whole arc.
- **Order:** the first position is at the counter-clockwise end and each next one is clockwise from it, in the order the consumer gives them. **Decision:** the drawing never mirrors in right-to-left layouts, as the knob's does not: clockwise is always "next".
- **Legends** sit on the line from the centre through their tick, just beyond the tick ring, and are always set upright (never rotated along the arc), centred on that line. They should be one short word each. Short engraved tags of two or three capital letters ("LO", "HI") are allowed by visual-language *Typography*, but the legend is also what a screen reader announces (see *Accessibility*), so words that read well aloud ("Low", "High") are better.

## States and variants

Shared states apply, with these specifics:

- **Selected:** the pointer points at the position's tick, and its legend is printed in the surface's **text** role at semibold weight; the other legends use the **muted text** role at regular weight. (*visual-refresh*: the visual language now says that selection never changes a label's weight on glass. A legend printed on an instrument is not concerned, and this one keeps its semibold and the weight token it reads.) **Decision:** the cap does not latch lower; its angle replaces the shared instrument *On* latch, as the switch's slide does.
- **Always one position. Decision:** a rotary switch is always in some position, so the selector always has a value: when neither `value` nor `defaultValue` is given, the first enabled position is selected. There is no empty state.
- **Hover** (pointer only): over the cap, the face's highlight strengthens slightly, as on the knob. Over a legend or its tick, that legend takes the text role (without the weight), as a preview of where a click will turn the cap. **Decision:** there is no preview where a click does nothing: over a disabled position, or when the selector is disabled or read-only.
- **Turning** (dragging the cap, see *Interaction and keyboard*): as the knob's dragging state: the cap settles about a third of its wall and its shadow tightens; grabbing cursor; the root carries a `data-dragging` attribute.
- **Disabled position:** its legend and tick fade by the shared disabled opacity; it cannot be selected by click, key or drag, and the cap skips over it.
- **Focus visible:** the two-tone ring (visual-language *Focus*) is a rounded rectangle drawn **outside the whole dial and its legends** (not the group label). It does not move with the cap. **Decision:** it marks the group, not one legend: because selection follows focus in a radio group and the selector always has a value, the focused position is normally the selected one, which the pointer already shows.
- **Focus on a position that is not selected. Decision:** in read-only, Base UI lets the arrows move focus between positions without selecting them, so the focused position and the pointer disagree. Whenever that happens, the two-tone ring is drawn around the focused position's hit area (its legend and tick, a rounded rectangle) instead of around the group, so keyboard users always see where focus is. When focus returns to the selected position, the ring goes back around the group.
- **Disabled:** shared fade; no drag, click or keys, and Base UI takes the group out of the tab order.
- **Read-only:** like rest, but the cap does not settle or turn, and clicks and keys do not change the position. The cursor stays default.
- **Invalid:** **Decision:** inside a field that is invalid, the collar gains an edge line in the danger text shade for that surface, at 3:1 against it, as on `LeverSwitch`; the field shows a danger icon and an error message. Nothing shakes or flashes.
- **Size and finish. Decision:** one size, the knob's *medium* cap (about 5× body text across), because the legends need the room. One finish, the knob's *aluminium*.

## Interaction and keyboard

Pattern: **WAI-ARIA APG Radio Group**. Base UI `radio-group` (`RadioGroup`, the group) and `radio` (`Radio.Root`, one per position; `Radio.Indicator` is not used, because the pointer is the indicator). Base UI provides the `radiogroup` and `radio` roles, `aria-checked`, the roving tab stop, a hidden input for forms (`name`, `form`, `required`), `disabled` and `readOnly` (for the group and for each position), controlled (`value`) and uncontrolled (`defaultValue`) use, `onValueChange`, and its `data-checked`, `data-unchecked`, `data-disabled`, `data-readonly` and `data-invalid` attributes. We keep its behaviour and ARIA as they are.

**Our API. Decision:** one component, `RotarySelector`, not a compound, which departs from [components.md](../standards/components.md) *Shape* 2 (Base UI's radio group is compound). The dial places each position by its index and the number of positions, and a position has nothing to compose but a short legend, so a list is simpler and harder to get wrong. Its props extend `RadioGroup`'s and are forwarded to it; `className` and `ref` go to the root. We add:

- `positions`: the list of positions, in clockwise order, each with a `value`, a `legend` (short text) and an optional `disabled`;
- `label` (optional): the visible group name below the dial.

**Pointer and touch:**

- **Click or tap a legend or its tick** to select that position. The cap turns to it, and the radio takes focus (pointer focus does not show the ring).
- **Drag the cap** (**Decision**, the knob's linear drag, with detents): pressing on the cap or the collar grabs it without changing the position and focuses the selected radio. Moving up or right turns clockwise, down or left counter-clockwise, and the two add up, exactly as on the knob. Every about 32 CSS px of travel (**Decision**, so that eight positions take about the knob's full-range travel) the cap clicks to the next enabled position, which becomes selected (`onValueChange` fires once per position reached) and takes focus. The drag stops at the first and last positions; it never wraps. The drag captures the pointer and ends on release or when capture is lost; touch scrolling is blocked on the dial only.
- **A click on the cap** without a drag does nothing.

**Keyboard** (Base UI, unchanged):

- Tab moves into the group, onto the selected position, and Tab again leaves it.
- Arrow Right and Arrow Down select the next enabled position (clockwise); Arrow Left and Arrow Up select the previous one. Disabled positions are skipped.
- From the last position, the next arrow wraps to the first, and from the first, the previous arrow wraps to the last, as the APG pattern allows. The cap then turns back across the arc, never through the gap at the bottom.
- Home and End do nothing (Base UI turns them off for radio groups).
- **Decision:** we keep these keys, wrap and Arrow Up included, even though on the knob Arrow Up increases. The selector is a radio group, and people using assistive technology expect its keys; a dial-like key map would surprise them.
- **Right-to-left:** the keys follow Base UI, which takes the direction from its `DirectionProvider`: under right-to-left, Arrow Left selects the next position. The drawing does not mirror, so Arrow Left then turns the cap clockwise, as it raises the knob.

## Motion

| Movement | Feel | Rough duration |
|---|---|---|
| Turn to a new position (click, key, drag, a wrap or a value set by the app) | **Decision:** the cap clicks into the detent: ease-out, landing without bounce. One duration whatever the distance, so a wrap or a click across the dial (which turn back across the arc, never through the gap) takes as long as a single step | about 120 ms |
| Turning settle (cap grabbed) | as the knob's dragging settle | about 90 ms |
| Legend role and weight | **Decision:** change at the moment the value changes, when the turn starts, as the lever switch's legends do | instant |

**Decision:** unlike the knob, whose pointer follows a drag continuously, the selector's pointer only ever rests on a position: during a drag it moves from detent to detent.

**Reduced motion:** the cap jumps to its new position, and the settle is instant.

## Visual description

- **Proportions:** the knob's: collar outer radius about 1.1× the cap radius, tick ring from about 1.2× to 1.4× the cap radius. Legends are centred at about 1.7× the cap radius, so the dial with its legends is about four cap radii across at its widest (less with few positions, which leave the sides empty). The group label sits below the bottom gap.
- **Cap, collar, pointer, light and themes:** exactly as in the knob spec. Only the pointer and the knurl turn; the brushed highlight stays put.
- **Ticks:** the knob's major tick length and thickness.

### On a Card `module` panel and on glass

The selector is identical on both, as the knob is. The dark collar stands out on pale faces and the pale cap on dark ones. Ticks and legends use the text roles of the surface they are printed on, so on glass they take the chrome text roles that glass provides.

## Accessibility

- **Roles:** a `radiogroup` named by the visible label (`aria-labelledby`), or by `aria-label` when there is none; each position is a `radio` named by its legend, with `aria-checked`. A screen reader announces, for example, "Mid, radio button, 3 of 4, selected". The legend is the whole name, so it must make sense on its own.
- **Colour is never the only cue:** the selected position is shown by the pointer's angle against the ticks first, then by its legend's weight, then by its colour role.
- **Contrast risks**, in both themes, on cream, ink, teal, coral, orange and lilac modules and on glass over both canvases:
  - **Control boundary** (3:1): the dark collar on pale faces, the pale cap on dark ones, as for the knob.
  - **Pointer** (3:1) against the face at its brightest and darkest points.
  - **Ticks** (3:1) and **legends** (4.5:1, both the text and the muted role) against the surface they are printed on; this holds because they use the roles that surface provides.
  - **Invalid edge** (3:1) against the surface.
  - **Focus ring** (3:1) on every material, glass tint and canvas.
- **Target size:** each position's hit area (legend and tick) is at least 24 by 24 CSS px. With eight positions on a medium cap, the centres of neighbouring legends are nearly three body text heights apart, which leaves room for that.
- **Forced colours:** gradients and shadows disappear. The cap is a circle with a `ButtonText` border, and the pointer and ticks are `ButtonText`. The selected legend sits on a `Highlight` plate in `HighlightText`; the others are `CanvasText`; disabled positions are `GrayText`. The focus ring uses the system focus outline.
- **Read-only:** arrows still move focus between positions without selecting them (Base UI); the ring then moves to the focused position (see *Focus on a position that is not selected*), and the screen reader names it.

## Out of scope

- **More than eight positions**, legends on two lines, and icons as legends.
- **Sizes and finishes** other than the knob's medium aluminium cap; a pointer-shaped (bar) cap.
- **Wheel input**, and wrapping while dragging.
- **A light per position**, and lit legends.
- **Legends rotated along the arc**, numeric scales, custom angles between positions.
- **A mirrored drawing** in right-to-left layouts.
- **Choosing several positions** (use `Keycap` or `ToggleGroup`) and continuous values (use `Knob`).
- **A push-to-confirm cap** and endless rotation.
- **Sound and haptics.**
