# Knob spec

> Status: draft · Source: operator's reference screenshot (2026-12-18) and the public reference website listed in [clean-room.md](../standards/clean-room.md), its hardware panel, viewed 2026-12-20 (look, and how its dial answers a drag), described in our own words. Statements marked **Decision** are fader-ui choices the reference does not show. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md) (the same public reference, viewed 2026-12-28, and the operator's decisions of that day); the amended statements are marked *visual-refresh*. · Gap: `knob`

Register: **instrument** ([visual-language.md](visual-language.md), *Two registers*). Materials, light, elevation, shared states, focus and motion come from that spec.

## Purpose

A rotary control that sets one value in a range (level, gain, tone, speed), for settings that deserve physical presence in a compact square. Use `Fader` when values are better read along a line (channels side by side) and `Slider` for an ordinary form field.

## Anatomy

From back to front. Only the Base UI range input is exposed to assistive technology; every drawn part is `aria-hidden`.

1. **Scale**: ticks and end marks printed straight onto whatever the knob sits on (see *Scale*).
2. **Collar**: a shallow round well, a little wider than the cap, with the dark *Well interior* of visual-language. The cap's shadow lands in it. **Decision:** with the aluminium finish, unlike other wells and grooves, it has no edge line, because it is not the control's boundary: the pale cap is (see *Accessibility*), and the collar only frames it. With the dark finish it carries one (*visual-refresh*; see *Finish*).
3. **Cap**: a *raised high* metal cylinder. The **skirt** (its wall) shows as a band below the face, with fine knurled ridges all round. The **face** is a disc of fine circular brushing (*Metal* in visual-language).
4. **Pointer**: a short rounded line on the face, pointing outward. It is the value indicator.
5. **Label** (optional): the visible name, caption or legend size, below the dial. Base UI `Slider.Label`.
6. **Readout** (optional, **Decision**): the value text (see *Value text*), caption size, tabular figures, next to the label. Base UI `Slider.Value`.

**Decision:** the knob looks the same on every surface (glass in both themes, every module material, the canvas). It has no plate of its own and nothing in it changes with the surface, except the scale's ink, which uses the surrounding text colour (see *Scale*). Its collar is the recess that visual-language *Housing* asks of an instrument standing directly on glass, so no plate is needed (*visual-refresh*).

### Scale

- **Arc**: about 270°, centred on the top: minimum at about 7:30 on a clock face, maximum at about 4:30, the gap at the bottom (as in both references).
- **Ticks** on a ring outside the cap and collar. Major ticks are about twice as long as minor ones and a little thicker. Default: a major tick at each end and every eighth of a turn, three minor ticks between majors. The small size has major ticks only.
- **End marks**: "−" just inside the gap under the minimum end, "+" under the maximum end, caption size. They are text.
- **Ink**: ticks use the **muted text** role and end marks the **text** role **provided by the surface the knob sits on**: a module card, a glass card and the canvas each provide both roles to their contents (see the [card spec](card.md)). The knob reads those two roles and never needs to know which surface it is on.

## States and variants

Shared states apply, with these specifics:

- **Hover** (pointer only): the face's highlight strengthens slightly.
- **Dragging** (**Decision**): the cap settles about a third of its wall and its shadow tightens; a knob does not push in, so it never takes the full press depth. Grabbing cursor. The Root carries Base UI's `data-dragging` attribute, as a Base UI slider does while dragging.
- **At an end**: the pointer stops; further drag that way is ignored and dragging back responds at once (no dead zone).
- **Focus visible**: the two-tone ring (visual-language *Focus*) is a circle drawn **outside the whole dial**, around the tick ring, with the end marks inside it. It never has to fit between the cap and the ticks.
- **Disabled**: shared fade; no drag or keys.
- Only the pointer (and the knurl) turns with the value. The brushed highlight stays put because it reflects a fixed light; that is what makes the cap read as metal.
- **Sizes** (**Decision**): *small* (cap about 2.5× body text across), *medium* (default, about 5×) and *large* (about 7×; *visual-refresh*: on the reference the knob takes about half its module's width, and at 5× ours cannot anchor a module). `size` is `'sm' | 'md' | 'lg'`. The large size has the major and minor ticks of the medium one. The dial area is never under 24 CSS px.
- **Finish** (**Decision (operator, 2026-12-28)**, *visual-refresh*; it supersedes the earlier **Decision** "one, *aluminium*"): two, through a `finish` prop (`'aluminium' | 'dark'`, default `'aluminium'`, rendered as `data-finish`).
  - *Aluminium*: pale brushed metal with an ink pointer, sitting in the dark collar. It works everywhere without help (see *Accessibility*), which is why it stays the default.
  - *Dark*: a dark, nearly matte metal with a pale pointer, as on the reference. It is meant for pale and accent panels, where it anchors the module. Its collar carries a pale edge line so that it also holds on dark surfaces (see *Accessibility*).

## Interaction and keyboard

Pattern: **WAI-ARIA slider**. Base UI `slider`: Root holds the value model, Thumb hosts the range input (role, ARIA, keyboard, focus, form value), Label and Value as above. Base UI's Control maps pointer position along a straight line and the Thumb positions itself along it; neither fits a dial. So the Thumb only hosts the input, the cap is a separate `aria-hidden` element turned by a private custom property (the only inline style the conventions allow), and the knob handles the pointer itself.

**Drag** (**Decision**: linear, not angular; our own code):
- Pressing on the cap or the tick ring grabs the knob without changing the value, and focuses the range input (as Base UI's Control does for a slider). Pointer focus does not show the focus ring.
- Moving up or right increases, down or left decreases, and the two add up (the reference behaves this way). About 200 CSS px of travel sweeps the full range, whatever the knob's size. With a step, the value snaps to it.
- Angular drag (the pointer following the cursor round the centre) was rejected: it needs orbiting a small target, its resolution shrinks with the knob, a finger hides the part being turned, and crossing the bottom gap jumps between ends. Linear drag is the audio-software convention and behaves the same for mouse, pen and touch.
- The drag captures the pointer and ends on release or when capture is lost. Touch scrolling is blocked on the dial only.
- **Events**, matching Base UI's semantics: `onValueChange` fires with reason `drag` each time the dragged value changes; `onValueCommitted` fires once with reason `drag` when the drag ends, only if the value changed. Keyboard changes come from Base UI unchanged (reason `keyboard`).

**Keyboard** (Base UI, unchanged): Arrow Up / Right +1 step, Arrow Down / Left −1 step; Page Up / Page Down and Shift + arrow by the large step; Home / End to minimum / maximum.

**Right-to-left** (**Decision**): the keys follow Base UI, which takes the direction from its `DirectionProvider` (not from the `dir` attribute): under right-to-left, Arrow Left increases and Arrow Right decreases. The drawing never mirrors: clockwise is always more, the minimum stays at the lower left, and drag directions do not change.

**Value text**: Base UI's own `format` prop only takes number-format options, which cannot say "−6 dB" or "30 % left". The consumer gives one function that turns a value into text; the knob feeds it to the Thumb's `getAriaValueText` (for `aria-valuetext`) and to `Slider.Value` as its `children` function (for the readout), so both always say the same. Without it, the plain formatted number is used.

## Motion

Drag and keys turn the pointer at once, without easing (visual-language *Motion*); **Decision:** values set by the app jump too. Hover and the dragging settle use the press timing (about 90 ms) and are instant under reduced motion.

## Visual description

- **Proportions**: collar outer radius about 1.1× the cap radius; tick ring from about 1.2× to 1.4× the cap radius (majors reach the outer edge); end marks inside the ring's bottom gap; the focus ring just outside the tick ring. Skirt band about a twelfth of the cap diameter; pointer from about 55 % to 85 % of the face radius, about a twentieth of the diameter thick.
- **Light**: the face brightens towards the top, and the brushing shows two soft opposite highlight bands (upper left, lower right). The knurl is bright at the top of the skirt and fades downward. The shadow falls straight down into the collar.
- **Finish**: aluminium face in a pale cool-to-neutral grey family, skirt a shade darker, pointer in ink. The collar's dark interior shows as a ring around the cap. Dark finish (*visual-refresh*): face and skirt in a near-black neutral metal, with the same brushing and knurl under a much dimmer highlight, and the pointer in the palest cream; the collar gains the shared pale edge line of wells (the one round a fader's groove), all round.
- **On glass and on a module panel** the knob is identical: collar, cap and pointer do not change; only the scale's ink follows the roles the surface provides.
- **Themes**: the cap and collar are objects and do not change with the theme; shadows deepen and the face's highlight dims slightly in the dark theme.

## Accessibility

- Role `slider` with min, max, now and value text from the Base UI input. Name from `Slider.Label`, or `aria-label` when there is no visible label.
- **Control boundary on every surface**: the knob is a pale cap inside a dark collar, so one of the two always stands out. On pale surfaces (cream, the accents, milky glass, light canvas) the dark collar reaches 3:1 against the surface; on dark ones (ink, smoked glass, dark canvas) the pale cap reaches 3:1 against the collar and the surface. This is the aluminium finish. The dark finish (*visual-refresh*) is the reverse case: on pale surfaces the dark cap and collar reach 3:1 against the surface by themselves; on dark ones (ink, smoked glass, dark canvas) they would vanish, so the dark finish always carries the pale edge line round its collar, at 3:1 against dark surfaces, as a fader's groove does. (Before, this risk was the reason to have no dark finish.)
- **Pointer**: ink on aluminium and the palest cream on the dark finish (*visual-refresh*), 3:1 against the face at its brightest point (the highlight band) and its darkest. It is the graphic that conveys the value.
- **Ticks** reach 3:1 and **end marks** (text) reach 4.5:1 against the surface they are printed on; this holds because they use the text roles that surface provides, which are already checked at those ratios.
- The value is shown by the pointer's angle against the scale and as text, never by colour.
- **Focus**: the two-tone ring around the whole dial, 3:1 on every material, glass tint and canvas. Target at least 24 × 24 CSS px.
- **Forced colours**: gradients and shadows disappear; the cap is a circle with a system-text border, pointer and ticks in system text, focus in system highlight.
- Screen-reader swipe gestures adjust the value through the range input.

## Out of scope

For a later version: wheel input, double-click reset, fine adjust with a modifier, read-only (Base UI's slider has no read-only support), sizes and finishes beyond those above (*visual-refresh*: "more sizes and finishes" before), replaceable end labels, stepped tick layouts (one tick per step), a coloured value arc, bipolar (centre-out) display and centre detents. Not planned: endless encoders, push-to-click knobs, ranges and concentric knobs, per-tick numbers and non-linear scales (express dB in the value text), angular drag.
