# Visual language spec

> Status: accepted (operator, 2026-12-20); amended 2026-12-28 on the operator's decisions of that day · Source: operator's reference screenshot (2026-12-18) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-19 and 2026-12-20 (it has a dark page only), described in our own words. Statements marked **Decision** are fader-ui choices that the reference does not show. Amended 2026-12-28 after a second comparison with the reference: every statement changed then is marked *visual-refresh* (a mark on a paragraph covers the bullets under it) and listed in [visual-refresh.md](visual-refresh.md), *Corrections to visual-language.md*, and its *Decisions* section tells the operator's decisions of that day from the Observer's own choices. · Gap: `visual-language` (F1)

## Purpose

This spec defines how fader-ui looks and moves, so that a keycap, a dialog and a text input clearly belong to the same family: physical instruments set in a calm glass interface. It covers materials, light, depth, glass, colour roles, shape, typography, ornament and motion. Component specs (`docs/specs/<id>.md`) refer to it instead of describing these things again, and the follow-up tokens PR turns it into values in `src/tokens/tokens.ts`.

It contains no values. Colours are given by role and family, and sizes as ratios.

## Principles

fader-ui speaks in two registers (see *Two registers*). **Instruments**, the parts meant to be showcased, are physical objects. **Everything else is glass**: calm, translucent and readable. Principles 1 to 6 govern instruments; 7 and 8 govern glass; light (3) is shared. One surface belongs to neither: the flat colour card (*Flat colour*; *visual-refresh*).

1. **Every element is a physical part.** It is a panel, a control, an indicator or a display, and it looks like something you could build. Nothing floats without a reason, and nothing is just a flat coloured rectangle.
2. **Depth means something.** Raised parts can be pushed or moved. Sunken parts hold a value or a reading (tracks, screens). Flush parts are printed or static (legends, scales). A component's height on the panel tells you how to use it. There are two deliberate exceptions: `Kbd` is a raised key that only depicts a key and does nothing, and (**Decision (operator, 2026-12-21)**) the raised letters of `EmbossedLabel` are relief on a label strip stuck flat on the panel; they are not controls.
3. **One light, from above.** Every highlight, edge and shadow agrees with a single light source above the panel and slightly in front of it.
4. **A whole module has one material.** Colour comes from the object itself (an orange panel, a lilac key), not from thin accent strokes on a neutral surface.
5. **State is physical.** On, pressed or selected is shown by position (lower, latched, moved) and by light (lit, glowing), with colour only as a third cue.
6. **Calm surfaces, lively details.** Faces are matte, with no gloss, and the two large moulded ones (module panels and keycaps) carry a fine grain (*visual-refresh*: "smooth" before, see *Grain*). Glows, screens and small ornaments carry the personality, and they are rationed.
7. **Readable first.** An app built with fader-ui is mostly glass: content, forms, menus and navigation stay quiet so that text reads easily and the instruments stand out. Physical depth is a reward for the few parts that deserve attention, not a texture for everything.
8. **Glass is quiet.** One tint per level, hairline edges instead of walls, no glow, no gloss. Depth is shown by how light or dark a tint is, and only floating layers cast a shadow.

## Space and depth

### Stacking, from back to front

This stack describes instruments. The glass register has its own, shorter stack (canvas → glass surface → inset or raised glass → floating glass), described in *Glass register*. Instruments sit either on a module panel or directly on a glass surface (a keycap needs a module or a key bed, see *Housing*; *visual-refresh*).

1. **Canvas**: the page or app background. It has no texture and no light of its own.
2. **Chassis** (optional): a large rounded tray that groups panels, slightly darker than the canvas and edged with a thin lighter rim. Panels sit inside it with narrow, even gutters, and the tray's own padding equals the gutter (*visual-refresh*). `Rack` is the component that draws it.
3. **Panel**: a module face (the `module` variant of `Card`). It is a slab with visible thickness: a lit top edge and a darker lower lip (*visual-refresh*). It is raised slightly off the chassis or canvas, with a soft, short shadow below it; inside a chassis that shadow is almost absent.
4. **Well**: a recess cut into a panel, holding keys, a screen, a readout or a track. Its top inner edge is dark and its bottom lip catches a faint highlight.
5. **Control**: a raised part on a panel or inside a well, such as a key, a knob, a switch cap or a slider thumb.
6. **Indicator and display**: emissive parts behind glass or in a lens, such as LEDs, dot-matrix pixels and lit grille holes.
7. **Floating layer**: popovers, menus, tooltips, dialogs and toasts. They are floating glass (see *Glass register*), even when they open from an instrument.

### Elevation levels

These are the instrument levels; glass levels are in *Glass register*. Each level is defined by its light cues. The tokens PR gives each level its own shadow tokens.

| Level | Used by | Light cues |
|---|---|---|
| Sunken deep | display wells, screen bezels, fader grooves | strong inner shadow at the top, dark interior, a thin light lip at the bottom outer edge |
| Sunken | slider, progress and switch tracks, key beds | soft inner shadow at the top, a dark interior (see *Well interior*) |
| Flush | module panel face, printed scales and legends, engraved lines on modules | no shadow; an engraved line is a dark line with a faint light line just below it |
| Raised low | small instrument parts: switch caps, slider thumbs, `Kbd` | a thin wall (about a quarter of the raised-high wall; *visual-refresh*: restated without the keycap, whose wall is now a role of its own; the height does not change), a top rim highlight, a short tight drop shadow |
| Raised high | large instrument controls: keycaps, knobs, fader caps | a visible wall, a top rim highlight, a softer and longer drop shadow. The wall has two heights (*visual-refresh*). The **key wall**, on keycaps only, is about a sixth of the key's total height: the earlier single wall, about a twelfth, made keys read as flat tiles. The **raised-high wall** of the other large controls (fader caps, pads) does not change and is about half the key wall. A knob's skirt keeps the height of its spec |
| Panel | Card `module` panels | a top rim highlight, a visible lower lip in the wall shade that follows the bottom corners (a constant thickness, about a third to a half of the body text size; *visual-refresh*: a "slightly darker bevel" read as a flat tile), a soft shadow below |

Pressing a raised control moves it down by most of its wall height: the wall shortens and the drop shadow tightens. Latching (on, selected) leaves it about halfway down. A control never only changes colour.

## Light

- The key light comes from above and slightly in front. Top edges catch a thin bright rim, faces brighten gently towards the top, and bottom edges and walls are darker. Drop shadows fall straight down, short and soft, never to one side.
- Recessed parts invert this: shadow under the top inner edge, a faint highlight on the bottom lip.
- Curved parts (knob caps, switch caps, cable-like or tubular shapes) show a soft highlight band across the side facing the light.
- **Emitted light** (LEDs, pixels, lit grille holes) is separate from the key light. A lit element has a bright core, a short halo on the surface around it, and a faint tint on nearby surfaces when it is large. Unlit, it is a dark, slightly recessed lens that is still visible.
- **Dark theme:** the same light, with less ambient fill. Shadows deepen, rim highlights are dimmer, and emitted light reads stronger.

## Materials

| Material | Where | Look |
|---|---|---|
| Matte plastic | module panels, keycaps, switch caps, fader caps | matte, with a fine grain on module panels and keycaps only (see *Grain*; *visual-refresh*: "smooth" before), no gloss on faces, a gentle vertical gradient, crisp rim at the top edge, darker wall or lip below; a keycap's wall carries one soft vertical sheen (*visual-refresh*) |
| Dark glass | display fronts (dot matrix, split-flap window, level meter screen) | near-black, deep; a faint grid of unlit cells visible under it; a soft reflection band across the upper part; a thick rounded bezel with a lighter rim |
| Frosted glass | every glass-register component | a translucent tint over a strong background blur, a hairline rim, no wall; see *Glass register* |
| Metal | knob caps, screw heads | fine circular brushing that catches a sweeping highlight; knurled or ridged edge on knobs; small domed heads on screws |
| Printed ink | scales, ticks, legends, units | flat, sits on the material with no depth; same family as the label colour |
| Light | LEDs, pixels, grille lights | emissive: core plus halo, see *Light* |
| Clear glass | tube envelopes (Tube digits), the cover glass over a gauge dial | mostly transparent, so what is behind it reads through: the glowing digits, or a gauge's printed dial; a soft vertical highlight band along the curve facing the light, a faint rim at the top, and a dark socket at the base. **Decision (operator, 2026-12-21):** tubes stand in a dark well inside a bezel, so their glow always has a dark background; the panel shows only around the bezel |
| Paper | the border of a printed photo (Photo) | matte off-white, flat, no gloss and no wall; it reads as paper through its thinness and a soft, slightly uneven drop shadow, as if the print does not lie perfectly flat |
| Tape | a strip holding a print (Photo) | translucent, matte and slightly warm, so the paper and the image show through it; short, slightly crooked, with jagged torn ends |
| Scanlines | a picture on a screen (Photo) | fine, evenly spaced horizontal dark lines drawn over the image, as on an old television; the image stays recognisable between them; drawn, never a bitmap |

**Glass** comes in four forms that must not be confused: dark display glass (instruments only), clear glass (tube envelopes and gauge covers), frosted glass (the whole glass register) and the scrim behind a modal dialog (a smoked, slightly blurred layer that dims what is behind it). Text never sits on frosted glass without the readability guards in *Glass register*.

**Grain** (*visual-refresh*, 2026-12-28). Observed on the reference: every moulded face (panels, keys, paper) carries a fine, even, monochrome grain, as moulded plastic does. It is visible at close range and never reads as a pattern. **Decision:**

- **Where, a closed list.** Two faces carry it: the face of a Card `module` panel (a channel strip is one) and the face of a keycap. Nothing else does: not their walls, rims or lips; not the small plastic parts (switch caps, fader caps, slider thumbs, `Kbd`, pads, the parts of a lever switch or an embossed label, flip-clock flaps), where a grain would read as dirt at their size; not the printed faces of a gauge's dial or a level meter's plaque; not paper (the Photo print stays flat); not the chassis, glass, the canvas, display glass, metal or the flat colour card. The reference also grains its paper; we do not take that.
- **How.** It is generated (noise drawn in code), never a bitmap, and it is the same in both themes.
- **Strength, one bound.** The lightest and the darkest speck each stay within a contrast ratio of at most about 1.1 : 1 of the face directly under them. It is a ceiling.
- **Contrast.** Grain relaxes no ratio. Text, marks and boundaries on a grained face are measured at the worst point, as [accessibility.md](../standards/accessibility.md) (*Visual* 1) asks for gradient faces: against the lightest speck at the lit end of the face and the darkest speck at its plain end. The lower value is recorded, and the contrast script carries those extremes.
- **Stable.** The pattern is fixed: the same on every render, at every size and in every run (a fixed seed or a fixed tile, nothing random at runtime, as the rack spec requires of its screw angles), and it never animates, so visual baselines do not move. In forced colours it disappears with the gradients.

## Colour roles

### Materials

Six material families, two neutrals and four accents, each with the same roles: **face** (the main surface), **face top** (the lit end of the gradient), **wall** (a darker, slightly more saturated shade for sides and bevels), **rim** (the highlight on the top edge), **text** (labels printed on the face) and **text muted**.

| Family | Character | Typical use |
|---|---|---|
| Cream | warm off-white, like aged hardware plastic; walls a warm grey-beige | the neutral default for panels and keys, in both themes (**Decision (operator, 2026-12-28)**, *visual-refresh*; in the light theme only before) |
| Ink | deep graphite, close to black and nearly neutral (*visual-refresh*: a true charcoal, not a brown-grey); walls darker still; text is cream | the neutral for dark modules and displays' surroundings |
| Teal | soft grey-green blue, calm; walls deep teal; text is ink | an accent: keys, module panels and fills when a `tone` picks it; kept out of showcase compositions (*visual-refresh*: the default accent before) |
| Coral | soft pinkish orange, warm; walls deep coral; text is ink | an accent: keys, module panels and fills when a `tone` picks it; kept out of showcase compositions (*visual-refresh*: "a second identity colour" before) |
| Orange | saturated warm orange; walls burnt orange; text is ink | the default accent (**Decision (operator, 2026-12-28)**, *visual-refresh*): fills (switch "on", slider, progress) unless a component picks another, and the keys and panels that must draw the eye |
| Lilac | clear, light violet (*visual-refresh*: clean, not greyed); walls deeper violet; text is ink | the second accent (**Decision (operator, 2026-12-28)**), and the colour of selection and focus (*visual-refresh*: links no longer take a hue, see *Accent text*) |

**Decision (operator, 2026-12-21): four accents.** Teal, coral, orange and lilac are all available to every coloured component, which picks one with its `tone`. The sentence that followed here, "Teal is the default accent, because orange as the main colour was too loud; orange stays for what must draw the eye", is **superseded**. **Decision (operator, 2026-12-28; *visual-refresh*):** orange is the default accent and lilac the second; a view shows at most two accent materials; teal and coral stay available as materials but are kept out of showcase compositions. The neutrals (cream, ink) remain the base of every screen, and a component whose material is optional (Keycap, Card module) still defaults to the neutral, which is cream in both themes (*visual-refresh*: "the theme's neutral" before); orange is the default only where a component always shows an accent, such as a fill.

- **Proportions.** Neutral materials (cream, ink) cover most of a screen. Accent modules (teal, coral, orange, lilac) take at most about one panel in three, and two modules of the same accent never touch (*visual-refresh*: "not placed side by side unless it is deliberate" left it open). A view shows at most two accent materials at once (**Decision (operator, 2026-12-28)**, *visual-refresh*).
  - *A view* is what can be on screen together: one screen of an app, or any one viewport of a scrolling page.
  - *Counted:* module panels, keycaps, fills and flat colour cards in an accent family.
  - *Not counted:* lights and display pixels, status colours, tinted plates (the lilac selection plate included), accent text shades, the focus ring, and whatever is there to show the palette itself (the swatches of an accent picker, a tone sheet in documentation or in a story).
  - Accent faces are clean and saturated enough to hold against a near-black canvas and against cream, and their gradient is short, so the lit end does not wash out (*visual-refresh*).
- **Decision:** materials do not invert with the theme. A cream panel is cream in the dark theme and an ink panel is ink in the light theme, because they are objects. The theme changes the canvas, the chassis, shadows, light and the glass tints. **Changed (Decision (operator, 2026-12-28), *visual-refresh*):** the default material of neutral instruments no longer follows the theme; it is cream in both, and ink is chosen with `tone`. An ink default left the dark theme with brown-grey modules on a near-black page, where the reference's device stands out because most of its modules are pale. Materials may be toned down slightly in the dark theme to avoid glare.
- Materials belong to instruments. Glass components never use a material face; they use the glass tints, the contrast neutral and the tinted plates below.

### Surroundings

- **Canvas:** neutral in both themes (**Decision (operator, 2026-12-28)**, *visual-refresh*: the reference's canvas is not brown, and a warm canvas under warm materials made each theme read as one tint). Light theme is a pale stone, a little darker than cream panels and clearly less yellow, so that panels stand out and cream reads as a material. Dark theme is a near-black with at most a trace of warmth.
- **Chassis:** a shade darker than the canvas in both themes, with a lighter rim.
- **Well interior:** dark in both themes and on every material: near-black for displays, deep ink for tracks, so that every accent fill keeps 3:1 against its track. Key beds take the same dark interior (*visual-refresh*: "a shade darker than their panel" described a tint; on the reference the bed is black).
- **Chrome text:** text sitting directly on the canvas or on glass: primary and muted, per theme.
- **Glass tints** (per theme): surface, inset, raised and floating, plus the rim (a light hairline) and, in the light theme, a faint darker outline outside the rim so a milky surface still separates from a pale canvas. See *Glass register*.

### Contrast neutral

**Decision (operator, 2026-12-20):** the primary action in the glass register is a solid fill in the **contrast neutral**: a pale cream in the dark theme and ink in the light theme, with text in the opposite tone. Among glass controls it is the strongest fill, which is what makes it the primary; only a checked checkbox or radio shares it. The accent materials are kept for instruments, fills and "on" states.

### Tinted plates

Glass that needs a hue uses a **tinted plate**: the glass tint mixed with a little of a colour, with text in that colour's text shade, at 4.5:1 against the plate under the same worst-backdrop rule as other glass (see *Readability guards*). There are plates for the four accents (teal, coral, orange, lilac; lilac also marks selection) and for success, warning and danger (badges, alerts, destructive actions). Coral and danger plates are both pale warm pinks: their text shades differ, and a status badge always says its status in words. A tinted plate is never the only cue: it comes with a mark, an icon or a label (*visual-refresh*: "or a weight change" before; on glass, selection no longer changes weight).

### Flat colour

**Decision (operator, 2026-12-28; *visual-refresh*).** One surface carries text on a saturated colour: the flat colour card (card spec). Observed on the reference: a few large cards in one clean pastel, with near-black text, flat, with no bevel, wall or shadow.

- Each accent family (teal, coral, orange, lilac) has a **flat** role: a clean pastel of the family, with **text** (near-black ink) and **text muted** roles, both at 4.5:1 on it, and a **hover** step, the flat colour moved a little towards its text tone, on which both still reach 4.5:1. There is no neutral and no status flat colour.
- It is flat: no gradient, rim, wall, lip, grain, shadow or blur. It is not a material face and it is not glass, and it is the same in both themes.
- Only the flat colour card uses it, and a flat colour card counts as an accent in the limit of two per view (*Proportions*).

### Accent text

**Decision:** accent faces are too light to carry small text on cream, so each accent has a **text** shade for use on neutral materials: a deep teal, a deep coral, a deep burnt orange (attention text) and a deep violet (selected text), each at 4.5:1 on cream, with a light counterpart at 4.5:1 on ink. Links take no hue (*visual-refresh*: the violet shade tinted every paragraph and footer): a link has the text colour of where it sits, and an underline (see *Accessibility*, *Links*).

### Light colours

- **On light**: the default "on" light. It is a pale, warm yellow-white, distinct from every accent material so that a lit LED on an accent panel still reads as light.
- **Display pixels**: pale yellow, orange and lilac, lit on dark glass; an unlit pixel is a dim cell of the glass.
- **Status (Decision)**: *success* (green), *warning* (saturated amber, clearly deeper and more yellow-orange than the pale on light) and *danger* (red) exist as light colours for LEDs, meters and alert indicators, and as text shades for messages. Danger red must be clearly distinguishable from the orange and coral materials (hue far enough apart); coral, the closer of the two, is never used to mean danger. The warning amber must stay apart from the orange material in the same way (*visual-refresh*: orange is now the default fill, so a warning light can sit beside an orange fill). Every status is also paired with an icon or text, never colour alone.

### Fills

**Decision:** a fill shows an amount or an on state on a sunken track, such as a switch track that is on, or the filled part of a slider or progress bar (all instruments). It uses an **accent material** (face and wall roles), orange unless the component's `tone` picks teal, coral or lilac (**Decision (operator, 2026-12-28)**, *visual-refresh*; teal before), not a light colour. Lights are kept for indicators and displays (LEDs, level meters, pixels), so "lit" always means emitted light.

### Focus

**Decision:** the focus indicator is a ring offset from the control by a small gap, drawn in two tones: a deep violet ring with a thin pale edge outside it in the light theme, and the reverse (pale lilac ring, dark edge) in the dark theme. It is the same in both registers. It reaches 3:1 against every material, every glass tint, every flat colour (*visual-refresh*) and both canvases, including a lilac control on a lilac panel, and it is never replaced by a glow. [accessibility.md](../standards/accessibility.md) (Visual 2) says how to draw it.

## Shared states

These apply to every interactive component unless its own spec says otherwise.

| State | Look |
|---|---|
| Hover (pointer only) | **Decision:** *instrument*: the face brightens slightly and its top rim gets stronger, as if tilted towards the light; no movement, no change of hue. *Glass*: the tint moves one step up (lighter in the dark theme, whiter in the light theme): a ghost control gains the raised tint, and a raised control gains a hover step of its own above raised (**Decision**, tokens PR #17: raised is the lightest glass tint, above floating, so a highlighted row stays a step up on a menu). The primary's opaque fill moves a little towards the canvas tone instead. Nothing happens on touch in either register. |
| Pressed | *Instrument*: moves down by most of its wall height (see *Elevation levels*). *Glass* (**Decision**): the tint moves one step down from rest (a ghost shows the inset tint; the primary's fill moves a little further than on hover) and the control shrinks to about 98 %; no vertical travel. |
| On, selected, checked | *Instrument*: latched about halfway down, and lit or marked (a light, a fill or a printed mark). *Glass*: a raised or tinted plate **and** a non-colour cue at 3:1: a check mark or dot, a 3:1 edge around a selected segment, or a 3:1 edge around the plate of the current item in a navigation menu (the leading marker stays reserved for the keyboard highlight, so an item that is both current and highlighted shows the edge and the marker). A tab has no plate (*visual-refresh*): its cue is the underline at 3:1, and the other tabs take the muted tone. On glass, selection never changes a label's weight (*visual-refresh*: "a heavier label" came on top of the other cues; see *Typography*). A legend printed on an instrument is not concerned: the rotary selector prints its selected legend heavier, after the pointer's angle. A selected option row adds corner brackets (see *Option rows*). Current pages and items also set `aria-current`. |
| Focus visible | the focus ring, see *Focus* |
| Disabled | **Decision:** the whole control fades (one shared disabled opacity), its lights dim but keep their on or off state readable, it does not move on press, and the cursor shows it is not allowed (as Keycap does). Disabled text is exempt from contrast rules but stays legible. |
| Invalid | **Decision:** the control's boundary (a well's edge line, a glass field's edge, or the outline of a checkbox, radio or switch) turns to the danger text shade, at 3:1 against the surface around it, and a danger icon plus a message appear next to it. A control that cannot know whether it sits on a pale or a dark face (a lever switch's collar) takes a two-tone edge instead: the pale danger shade inside and a deep danger red outside, so that one of the two reaches 3:1 on any surface. The control does not shake or flash. |
| Highlighted item (menus, lists, comboboxes) | **Decision:** the row gets a plate in the raised glass tint, with a rounded radius concentric with the menu, **and** a short pill marker at its leading edge in the focus ring's main tone. The marker reaches 3:1 against the menu and is the cue keyboard users rely on, so the plate's low contrast does not matter. Text on the plate is checked at 4.5:1. Keyboard and pointer highlights look the same. A checked item also shows its printed mark. |
| Read-only | like rest, without the press feedback; fields lose their inset tint (they sit on the surface tint) but keep the edge line |

### Option rows

*visual-refresh*, 2026-12-28. **Decision (operator, 2026-12-28):** a selected option may carry corner brackets, as an additional selection cue that never replaces the non-colour cue. Observed on the reference: the chosen row of a list of options carries a faint tinted plate, a filled mark and four small corner marks, like crop marks. The row that carries them is specified here (**Decision**, the Observer's), because `RadioGroup` and `Checkbox` have no spec of their own.

- **What it is.** One radio or one checkbox presented as a whole row, with a title and a line of description: a plan among plans, a method among methods. Register: glass. It is for a short list of options that each need a description; a plain radio or checkbox with its label stays the default.
- **API** (proposed; the Implementer settles the names within [components.md](../standards/components.md)). One small component, `OptionRow`, placed inside a `RadioGroup` or used alone for a checkbox. Its children are the control (a `Radio` or a `Checkbox`, unchanged) and two text parts, a title and an optional description; it takes a `className`. It has no variant and no state of its own: it reads the checked, disabled and invalid state of the control it holds, through Base UI's data attributes.
- **Anatomy**, from back to front:
  1. *Row*: a rounded rectangle with the control radius.
  2. *Control*: the `Radio` or the `Checkbox`, at the row's leading edge, aligned with the first line of the title.
  3. *Title*: body size, control weight, in the text role.
  4. *Description* (optional): one or two lines in the muted text role.
  5. *Brackets*: four corner marks, on a selected row only.

  The whole row is the hit target: it is the control's label.
- **States.**

  | State | Look |
  |---|---|
  | Rest | no fill, and the hairline glass rim |
  | Hover (pointer only) | the raised tint |
  | Pressed | the inset tint; the row does not shrink, because it is not a button |
  | Selected, checked | the lilac tinted plate (the selection plate), the row's edge in the lilac text shade at 3:1 against the surface, the control's filled mark, and the four brackets; text on the plate keeps 4.5:1 |
  | Indeterminate (checkbox) | as at rest, with the control's dash; no brackets |
  | Focus visible | the two-tone ring round the whole row while its control has visible focus, as for an interactive card |
  | Disabled | the shared fade; a disabled selected row keeps its plate, mark and brackets |
  | Invalid | the row's edge takes the danger text shade at 3:1; the message sits under the group |

- **The non-colour cue.** The control's filled mark (a dot or a check) at 3:1, as for every radio and checkbox, and the row's 3:1 edge. The plate's tint and the brackets are additions: brackets alone never mark a selection.
- **Brackets.** Four small right-angle marks, one at each corner, just outside the row's edge; each arm is about half the body text size long and about as thick as the focus ring. They are in the lilac text shade (the selection colour) at 3:1 against the surface, decorative (`aria-hidden`), and not drawn in forced colours, where the mark and the edge carry the selection in system colours. They need room, so rows are spaced at least about half the body text size apart. They appear and go with the tint (about 120 ms, at once under reduced motion) and do not move.
- **Interaction and keyboard.** Unchanged from Base UI. In a `RadioGroup`, Tab enters and leaves the group and the arrow keys move the choice; a checkbox row is its own tab stop and Space toggles it. A click or a tap anywhere on the row acts on the control.
- **Accessibility.** Role, state and name come from the control. The title is its name; the description is its description (`aria-describedby`) and not part of the name. The row adds no role.
- **Not elsewhere.** Menu, select and combobox rows, tabs, segments, table rows, navigation items and instruments keep the cues listed in *Shared states* and take no brackets.

## Shape

- **Rounded, concentric.** Corners are generously rounded and nested shapes are concentric: an inner element's radius is the outer radius minus the gap between them.
- **Radius by role**, not by each element's size (a header bar, menubar or navigation bar is a full pill like a button): keycaps get the key radius, one value for both key sizes: about a sixth of a medium key's side and about an eighth of a large key's (*visual-refresh*: "about a fifth of a keycap's height" before, when a key was a flatter slab of one size); fader caps get the fader-cap radius, the key radius's ratio applied to the medium cap's side along the groove, about a fifth of it, one radius for both fader sizes, small and medium (**Decision (operator, 2026-12-21):** the key radius made the short cap read as a pill; PR #49, PR #56); keyboard keys shown in text (Kbd) get the kbd radius, the key radius scaled down to the small cap, about a fifth of its height (**Decision (operator, 2026-12-20):** a fixed key radius would make the inline cap read as a pill, and the check radius belongs to checkbox boxes; PR #30, PR #31); glass fields (inputs, text areas, select and combobox triggers, OTP cells) and option rows get the control radius, about a third of a medium control's height, so that a field reads as a soft lozenge beside pill buttons (*visual-refresh*: at a fifth, fields read as square boxes); a segmented bed and its active segment are full pills (*visual-refresh*: the control radius before); small shapes inside a surface that are not fields (a highlighted row's plate, a selected table row, a skeleton block, the inner plate of an alert or a toast, a scroll area, the focus rectangle of a fader, a lever switch or a rotary selector) get the inner radius, which keeps the size the control radius had, about a fifth of a medium control's height, or the concentric radius where they are nested (*visual-refresh*: they borrowed the control radius and must not grow with it); checkboxes get the check radius, about a fifth of the box (**Decision (operator, 2026-12-20):** the control radius made the small box read as a circle, the radio's shape; PR #25); glass buttons, chips and badges are full pills; glass cards, flat colour cards, dialogs and drawers get the card radius, nearly twice the body text size whatever their size; a frame or a nested card at their inset takes the inner radius, since the padding is nearly as large as the card radius and a concentric corner would be smaller still (*visual-refresh*: one radius made slabs and cards look alike; on the reference the cards are rounder than the slabs); module panels, the rack tray derived from them, and the smaller glass surfaces (popovers, menus, list popups, hover cards, tooltips, toasts, alerts, table containers) keep the panel radius, a little over the body text size, unchanged (*visual-refresh*: at their height the card radius would turn a menu or a toast into a pill); LEDs, switches and tracks are full pills; knobs, round LEDs and sockets are full circles.
- **Gutters** between panels are narrow and uniform, about the same as the inset of a well from its panel edge. In a chassis the gutter is about half the body text size, and the chassis' padding is the same (*visual-refresh*). It is a role of its own, the rack gutter; the shared gutter keeps its size wherever else it is read (a channel strip's sections).
- **Proportions**: a keycap's footprint, wall included, is close to square, and its face is slightly wider than tall (about 1.2 : 1; *visual-refresh*: with the taller wall, the earlier 1.25 : 1 describes the face, not the footprint); LEDs on keys are thin pills about a fifth of the key width; panels are laid out on a grid where a large display or knob module can span rows.
- **Scale and fill** (*visual-refresh*, 2026-12-28). Observed on the reference: a control fills its module (a knob about half its module's width, keys edge to edge in their bed, clock tiles across the whole face). A module is sized to its instrument: the instrument, with its scale and legend, spans more than half of the module's body, about three fifths, along its main axis (the width for a knob, a bank of keys, a screen or a clock; the height for a fader or a bar meter). The body is the face inside its padding, between the header and the footer; the rest is a title, a status ornament and a caption. With several instruments in one module (a channel strip, a module with a selector, a fader and a knob), the rule applies to the group: together, with their scales, their legends and the gaps between them, they span about three fifths of the body along the axis they are laid out on, and across it the largest of them does. A module that looks empty is made smaller, not decorated.

## Typography

- **Two families** from system stacks (the library ships no font, see clean-room): a neo-grotesque sans for everything that is read, and the system monospaced stack for the *label* role only (*visual-refresh*: one family before. **Decision**, 2026-12-28: the system stack, no bundled font). Large sizes have tight tracking. Size and tone carry the hierarchy, not weight (*visual-refresh*): body text and controls are regular or medium, secondary text takes the muted tone, and on glass selection does not change a label's weight.
- **Roles**:
  - *Display*, in two uses (**Decision (operator, 2026-12-28)**, *visual-refresh*: the earlier single heavy role made every page heading extra-bold). On the canvas or on glass, page headings: large (a section heading about 3 to 4× body, a hero up to about 6×), regular to medium weight, tight tracking, a line height close to 1. On a module panel, brand-sized words: heavy and tight, several times body size, rare.
  - *Legend*: labels on keys and big controls, bold, about 1.4× body.
  - *Panel title*: semibold, about 1.25× body, top-left of a module panel. A title on glass (of a card, a dialog, a drawer, a popover, a toast or an alert) has the same size in a medium weight (*visual-refresh*: semibold and bold are kept for what is printed on hardware). The header row of a table and the initials of an avatar take the control weight, medium, and no longer the title weight (*visual-refresh*).
  - *Body*: regular weight, for content.
  - *Caption*: about 0.8× body, muted, for units, scale marks, secondary info (often bottom-right of a panel).
  - *Label* (*visual-refresh*): the mono face, about 0.7× body and never smaller, uppercase with open tracking, at 4.5:1, for at most about three words. **Decision:** it has a function, not a mood. It sets short machine-like annotations where fixed-width characters help: a counter or an index (*n* / *total*, a step number, a version), and, on hardware, a unit or a short footer note whose figures must line up (the *caption* role stays the default there). It never sets a heading, a title, an eyebrow above a heading, body text, a tag or a badge, the label of a button or a field, navigation, or the legend of a key. (The reference also sets its tags in a mono face; we do not take that.)
- **Numerals** in readouts, meters and clocks are tabular. Split-flap digits are heavy, high-contrast and in the palest cream on dark ink flaps. Dot-matrix glyphs are drawn on the pixel grid, not set in a font.
- **Sentence case** for everything set in the sans, with no all-caps there except very short engraved tags (two or three letters). The *label* role is uppercase (*visual-refresh*).
- **Placement:** labels on keys sit bottom-left, with the glyph top-left and the indicator top-right. Panel titles sit top-left, with status (LEDs, a switch, a tick strip) top-right.

## Ornament and iconography

- **Ornaments** are optional, always decorative (`aria-hidden`) and rationed. They are: screw heads in panel corners (at most two per panel) and on rack ears (`Rack`), short rows of tick marks or striped tags, tick scales around knobs and beside faders (two lengths: major and minor), perforated grilles, and small "−"/"+" marks at the ends of a scale. They belong to instruments and module panels, never to glass. An ornament never has more contrast than the control nearest to it, and showcase compositions leave rack ears off (*visual-refresh*: on the reference the chassis is a plain tray and its few screws are tiny and quiet).
- **Icons and glyphs** are line drawings made for fader-ui (clean-room rule 17). Stroke weight matches the label weight next to them, ends are rounded, and they are drawn in the label colour.
- **No photographic textures or bitmaps.** Every material effect is drawn with gradients, shadows, shapes and generated noise (the grain; *visual-refresh*), so it scales and themes. `Photo` shows an image the app supplies; its paper border, tape and scanlines are drawn like every other material.

## Motion

Motion imitates mechanics. It is short, it has weight, and it never decorates.

| Movement | Feel | Rough duration |
|---|---|---|
| Key press (instrument) | quick down, slightly springy return | about 90 ms |
| Glass hover and press | the tint fades to its new step; the press shrink is quick and returns without spring | about 90 ms (press), about 120 ms (hover tint) |
| Latch (on/selected) | settles at the halfway position | about 90 ms |
| Light on | fast fade-in of core and halo | about 160 ms |
| Light off | a little slower than on (afterglow) | about 250 ms |
| Switch cap slide | ease-out, lands softly | about 160 ms |
| Knob, fader, slider drag | follows the pointer directly, no lag or easing | none |
| Split-flap digit | top half falls, bottom half lands, each flap in turn | about 160–250 ms per flap |
| Dot-matrix change | steps frame by frame, never tweened, because pixels are discrete | per frame |
| Floating layer in | fades in while growing from slightly smaller (about 97 %); the blur behind it is present from the first frame | about 160 ms |
| Floating layer out | faster than in | about 100 ms |
| Drawer in | slides in from its edge, ease-out | about 200 ms |
| Accordion, Collapsible | the content area opens and closes by height, ease-out; the chevron turns | about 160 ms |
| Skeleton sweep | a faint light band crosses the shape, then pauses | about 1.5 s per loop |

- Panels never move on their own and the page layout never animates. The only exceptions are disclosures that the user opens and closes (accordion, collapsible). A display may show content that moves by itself where its spec allows it (frames on a dot matrix, an activity light, a meter fed by the app): that is the display's content, not decoration, and nothing else moves unasked (*visual-refresh*). Anything that moves by itself for more than five seconds needs a visible pause control (WCAG 2.2.2): the app draws it, as a glass button next to the device, and it drives the displays' own props (`playing` on a dot matrix, `flip` on a flip clock).
- **Reduced motion** (`prefers-reduced-motion: reduce`): every transition becomes an instant change, including the glass press shrink. Split-flap and dot-matrix animations show the final frame directly. Lights switch on and off without fading. A display that moves by itself shows a still frame (*visual-refresh*).

## Two registers

**Decision (operator, 2026-12-20):** fader-ui speaks in two registers. Only the parts meant to be showcased are physical objects. The everyday interface around them is calm glass, so that an app built with the library stays readable.

- **Instrument**: Keycap (with its key bed; **Decision (operator, 2026-12-28)**, *visual-refresh*), Knob, Fader, Slider, Progress, Switch, LED, Level meter, Flip clock, Dot matrix, Kbd, the `module` variant of Card, and (**Decision (operator, 2026-12-21)**) Lever switch, Rotary selector, Pad, Gauge, Tube digits, Photo, Embossed label, Rack and Channel strip. Everything in *Space and depth*, *Light* and *Materials* (except frosted glass) applies to them: walls, rims, material faces, legends and ornaments. Large instruments (keys, knobs, fader caps) are *raised high*; small parts (switch caps, slider thumbs, `Kbd`) are *raised low*. Every instrument must read both on a module panel and directly on glass: its tracks, screens, caps and lights keep 3:1 against whatever it sits on (a module panel, glass or the canvas), with a bezel, a plate or a well where its own spec calls for one.
- **Glass**: every other component (buttons, fields, checkboxes, tabs, menus, dialogs, tables, cards by default…). See *Glass register*.
- The registers meet by design: a glass app hosts instruments, either directly or on a module panel, as a hardware showcase sits in a calm page. A glass component never gains walls or material faces, and an instrument is never frosted.
- **Housing** (*visual-refresh*, 2026-12-28). On the reference no raised control stands bare on the page: each sits on a slab or in a well. This is a rule for whoever composes a page (an app, a demo, a documentation preview). It adds no requirement to components, which still read on every surface as the *Instrument* bullet asks.
  - An instrument that carries a recess of its own may stand directly on glass: a knob and a rotary selector (the collar), a fader, a slider and a progress bar (the groove), a switch (the bezel), a pad (its well), a lever switch (its collar), a display (its bezel), an LED (its socket). `Kbd` sits in text.
  - A keycap carries none. It is placed on a module panel or in a key bed (keycap spec), and the consumer supplies either one. A bank of keys that touch shares one bed; keys spaced apart on a module, such as the column of keys of a channel strip, stand on the panel.
  - In a showcase device every instrument sits on a module.
- **What a module carries** (*visual-refresh*). Instruments, legends and short captions. Paragraphs, lists, forms and feature copy sit on glass or on the canvas, never on a material face. Text that deserves a colour goes on a flat colour card.
- **One surface outside both registers** (**Decision (operator, 2026-12-28)**; *visual-refresh*). The flat colour card (`Card` with `variant="flat"`): text on one flat colour. It is neither glass nor a material face (see *Flat colour* below and the card spec).

### Glass register

Observed on the reference: around its hardware showcase, the interface is flat, dark and translucent. The header is a pill-shaped bar that frosts what scrolls under it, menus are smoked glass with a hairline light rim, buttons and chips are pills, cards are large and softly rounded, and fields are plain. fader-ui takes that idea and draws it in both themes.

- **Material.** Frosted glass: a translucent tint over a strong background blur, so whatever is behind becomes soft colour, never readable shapes. In the dark theme the tint is smoked, a near-black as neutral as the canvas (*visual-refresh*: "warm" before). **Decision:** in the light theme it is milky, a pale white over the pale canvas, as neutral as the canvas (*visual-refresh*: "warm" before).
- **Edges, not walls.** A glass part has a thin hairline rim and no wall, bevel or drop shadow. In the light theme the rim is a bright inner line plus a faint darker outline. In agreement with the single light (principle 3), the top of the rim may be a touch brighter than the sides; there is no gloss highlight.
- **Depth by tint.** A higher or more active layer is a lighter tint in the dark theme and a whiter tint in the light theme. Only floating glass casts a shadow.

| Level | Used by | Look |
|---|---|---|
| Surface | glass cards, sidebars, header bars, table containers | the base tint and rim |
| Inset | fields, search boxes, composers, segmented-control beds | a tint one step away from its surface and a stronger hairline edge; no inner shadow |
| Raised | secondary buttons, chips, hovered or highlighted rows, the selected segment | a lighter tint and rim |
| Floating | popovers, menus, tooltips, dialogs, toasts, a sticky header once content scrolls under it | a stronger blur, the floating tint, the rim, and one large diffuse ambient shadow |

- **Controls.**
  - Buttons are pills at a compact height (a medium control is about two and a half times the body text size).
  - *Primary* is the contrast neutral (see *Colour roles*); *secondary* is raised glass; *ghost* has no fill until hovered; *destructive* is a danger tinted plate with danger text.
  - Labels are body size, and there are no ornaments.
- **Backdrop (*visual-refresh*: reversed. Decision (operator, 2026-12-28): no ambient glows).** The canvas is flat. The reference has no ambient colour on its canvas: frosting shows only where content scrolls under a floating layer, and the one light on the page is a single light event behind its main object. Apps do not scatter blurred colour glows on the canvas to give glass something to frost (the earlier wording invited them, and every demo page grew several); on a plain canvas, glass is simply a calm tint. A page may have one light event, in one hue, placed behind its main object; the library does not paint it. (**Decision**, the Observer's: the operator decided against ambient glows; allowing one light event is our reading of the reference.)
- **Readability guards (Decision).**
  - Glass can sit over anything: app content, images, instruments, a module panel or a glow. So each tint keeps a minimum opacity high enough that, whatever is behind it, its text reaches 4.5:1 and its edges, markers and the focus ring reach 3:1. In practice glass is mostly tint, with only a softened hint of the backdrop showing through.
  - **How to check:** axe cannot measure translucent surfaces. A component PR computes each contrast against the tint laid over a pure black and over a pure white backdrop, and records the lower value. Stacked glass (a plate on a menu, a button on a card) is measured as the whole stack.
  - When the user asks for reduced transparency, and when background blur is unsupported, frosted glass becomes an opaque surface of the same tone. The scrim keeps dimming the page but loses its blur.
  - In forced colours, the system keeps a background's transparency and blur, so components make glass opaque themselves and draw borders, checked or selected states and the highlight marker in system colours.

### Catalogue mapping

| Component | Register | Becomes |
|---|---|---|
| Card | glass, or instrument as `module` | a glass surface by default; `module` is an opaque panel whose tone picks the material; `flat` is a flat colour card for text, outside both registers (**Decision (operator, 2026-12-28)**, *visual-refresh*; see the card spec) |
| Button | glass | a pill: primary in the contrast neutral, secondary raised glass, ghost without fill, destructive a danger plate |
| Toggle, Toggle group | glass | items on an inset pill bed; the active item is a raised glass pill with a 3:1 edge (*visual-refresh*: pills, and no heavier label; this row also covered Tabs before. **Decision**, 2026-12-28: the active item does not take the contrast neutral, which stays reserved for the primary action and checked boxes) |
| Tabs | glass | text items with no bed and no plate; the active tab is in the primary text tone with an underline in the text colour (3:1), and the other tabs are in the muted tone (*visual-refresh*: a bed, a plate, an underline and a heavier label were four cues for one state). **Decision** (*visual-refresh*): in a vertical list the underline becomes a bar along the tab's leading edge, because an underline under each stacked label reads as a rule between rows. This bar is not the marker of the keyboard highlight (*Shared states*): that one is a short pill in the focus ring's tone, inside the plate of a highlighted row of a menu or a list; the tab's bar is in the text colour, as long as the tab's row is tall, and has no plate |
| Input, Textarea, Select trigger, OTP | glass | inset glass fields with a hairline edge and a text cursor inside |
| Checkbox, Radio | glass | small inset boxes (radio: circles); checked fills with the contrast neutral and shows the mark (check, dot). Either can be presented as an option row (*Option rows*; *visual-refresh*) |
| Switch | instrument | a sunken pill track that fills with an accent material when on, and a raised-low round cap that slides (see the switch spec) |
| Slider, Progress | instrument | a sunken groove with an accent fill (orange by default; *visual-refresh*, teal before); the slider thumb is raised low (see the fader spec, which defines the shared groove and cap) |
| Separator | glass | a hairline in the edge tone (light in the dark theme, a faint dark line in the light theme) |
| Badge | glass | a small pill: raised glass by default; a status plate when it states a status; an accent plate (teal, coral, orange, lilac) only where the hue itself says something the page defines, such as a channel or a category with a key (*visual-refresh*: a hue on a tag is information, never decoration); text in that colour's text shade |
| Kbd | instrument | a miniature keycap, raised low |
| Popover, Menu, Tooltip, Hover card, Toast | glass | floating glass |
| Dialog, Drawer | glass | floating glass over the smoked scrim |
| Skeleton | glass | a shape in the surface's muted text colour at about a fifth of its strength, so a module holding one looks the same in both themes, with a slow, faint light sweep (static under reduced motion). **Decision (operator, 2026-12-23):** not the inset glass tint, which left dark patches on pale modules in the dark theme and a pale patch on ink in the light theme, only because of the placeholder; PR #79 |
| Label, Field | glass | text; field help and error text in caption size below the field |
| Native select, Combobox | glass | inset fields as above; the list of a Combobox is floating glass (a native select's list is drawn by the browser and is not styled) |
| Context menu, Menubar, Navigation menu | glass | items as highlighted rows; submenus are floating glass; a menubar or navigation bar is a glass surface pill, like a header bar; the current item takes the glass selected state |
| Accordion, Collapsible | glass | rows separated by hairlines; the trigger is a ghost button |
| Alert | glass | a glass surface with a status tinted plate behind its icon, the status icon and the text |
| Spinner | glass | a ring of small dots in the muted text colour that brighten in turn (a static ring under reduced motion) |
| Avatar | glass | a round inset holding the image or initials |
| Table | glass | rows separated by hairlines inside a glass surface; the header row in caption style |
| Scroll area | glass | a thin pill thumb at 3:1 against what it sits on |
| Keycap, Knob, Fader, LED, Level meter, Flip clock, Dot matrix | instrument | see their own specs |
| Lever switch, Rotary selector, Pad, Gauge, Tube digits, Embossed label | instrument | see their own specs (**Decision (operator, 2026-12-21)**) |
| Photo | instrument | an image as a physical object: a print on paper held by tape, or a picture on a screen with horizontal scanlines (see its spec) |
| Rack, Channel strip | instrument | layouts that hold module panels and instruments: the chassis with rack ears, and a tall channel module (see their specs) |

A component not listed here is glass. Each interactive part inside it takes the treatment of the closest listed part (a button, a field, a menu row). A new instrument needs an operator decision and a spec. (The key bed has both: **Decision (operator, 2026-12-28)**, in the keycap spec; *visual-refresh*.)

## Themes

Both themes have the same token names (styling standard). They differ in canvas, chassis, chrome text, glass tints (smoked in dark, milky in light), the contrast neutral (pale in dark, ink in light), shadow strength and light strength. They do not differ in material identity, in the default neutral instrument material (cream in both; *visual-refresh*), in the flat colours (*visual-refresh*), radii, typography or motion. A component MUST look intentional in both, and every combination of material and theme is checked for contrast.

## Accessibility

- **Text on materials:** labels on accent faces (teal, coral, orange, lilac) are ink. Contrast is measured at both ends of the face gradient (the lit top and the plain bottom), and the lower value is recorded, as [accessibility.md](../standards/accessibility.md) and the keycap spec require. For ink text that is the darker bottom; for cream text on ink it is the lit top. On a grained face the worst speck at that end counts (see *Grain*; *visual-refresh*). Muted text is the main risk on accent faces, so muted roles are defined per material and checked at 4.5:1.
- **Indicators:** a lit LED keeps 3:1 against its face through a dark rim (as in the keycap spec). The on/off difference never relies on the glow alone: position, a label or a second cue (such as filled vs hollow) also changes.
- **Fills:** every accent fill needs 3:1 against its track, which is why track interiors are dark everywhere (see *Well interior*).
- **Control boundaries:** sunken tracks and wells need a boundary of 3:1 against whatever they sit on (a module panel or glass). A subtle inner shadow alone is not enough, so wells also have an edge line. Glass fields, checkboxes and radios need the same 3:1 for their hairline edge against the surface around them; the low-contrast tints themselves do not count as a boundary.
- **Text on glass:** checked at 4.5:1 over the worst backdrop, as the readability guards in *Glass register* require. Secondary buttons and chips must still be identifiable as controls without their tint (a 3:1 edge, or a label that reads as an action).
- **Reduced transparency:** when the user asks for it (`prefers-reduced-transparency`), frosted glass becomes opaque and the scrim drops its blur, as *Readability guards* says.
- **Selection on glass:** a raised or tinted plate always comes with a non-colour cue (see *Shared states*).
- **Focus:** the two-tone ring described above, checked against every material, every glass tint, every flat colour (*visual-refresh*) and both canvases.
- **Links:** an underline, in the text colour of where the link sits (*visual-refresh*: "the lilac text shade and an underline" before). The underline is what identifies a link, so it is always present in and beside other text; in a list made only of links (a navigation bar, a footer column) it may show on hover and on focus only.
- **Displays:** lit pixels and readout text reach 4.5:1 (text) or 3:1 (graphics) against the dark glass; the reflection band must not lower it below that.
- **Forced colours** (Windows high contrast): gradients, shadows and glows disappear, and glass is made opaque by the component (see *Readability guards*). Controls, wells and glass surfaces keep a visible system-colour border, lit states use a system highlight colour, and pressed instruments stay visible through position (glass, which does not move, relies on the system colours).
- **Motion:** see the reduced-motion rules above.
- Decorative parts (screws, ticks, grilles, glyphs, unlit pixels) are hidden from assistive technology.

## For the tokens PR

The Implementer turns this spec into values in `src/tokens/tokens.ts`. The groups it needs, by role (names are suggestions that follow the styling standard):

- Material colours per family: `color-<material>-face`, `-face-top`, `-wall`, `-rim`, `-text`, `-text-muted` for cream, ink, teal, coral, orange and lilac. They replace the current `color-key-*` tokens: the tokens PR renames them and updates Keycap's CSS in the same PR, with no aliases and no visual change to Keycap beyond what this spec asks for.
- Text shades: teal, coral, orange and lilac accents, and success, warning and danger, each for neutral-light and neutral-dark backgrounds. A deep danger red for the outer line of a two-tone invalid edge, used only there.
- Surroundings: canvas, chassis, chassis rim, well, well edge, display glass, scrim (colour and blur), chrome text and muted text.
- Glass: the four tints (surface, inset, raised, floating) per theme, the rim and the light theme's outer outline, the separator edge tone, the field edge (3:1), the blur amounts (surface and floating), and the opaque fallback for each tint.
- Contrast neutral: its fill and its text, per theme. Tinted plates: teal, coral, orange, lilac, success, warning and danger, per theme, each with a text shade at 4.5:1 on the plate.
- Light: on, pixel yellow, pixel orange, pixel lilac, success, warning, danger, plus the unlit lens.
- Clear glass, paper, tape and scanlines: the roles their specs name (glass highlight and socket; paper face and shadow; tape tint and opacity; scanline tone and spacing).
- Focus: the two ring tones and the gap width.
- Shadows per instrument elevation level (sunken deep, sunken, raised low, raised high, panel), the pressed and latched variants of the two raised levels, the glow halo, and the one floating glass shadow.
- Depth: the wall height of raised low and raised high, the gutter, the well inset, and the glass press scale.
- Radii by role: key (keycaps), fader cap, kbd (keyboard keys in text), control (glass fields; *visual-refresh*: "and beds" before, beds are pills now), check (checkbox boxes), panel, pill.
- Typography: the role sizes and weights (display, legend, panel title, body, caption), tracking for large sizes.
- Motion: the durations from the table, the press and ease-out easings, and the shared disabled opacity.
- Stacking: z-indexes for the floating layer and the scrim (above page content, scrim just below its dialog).

Added by *visual-refresh* (2026-12-28), for the PRs that follow the rules PR amending the standards ([visual-refresh.md](visual-refresh.md), *Standards to amend* and *Order of work*). Names are those the rules PR proposes:

- the grain, `texture-grain`: one texture token that holds the pattern itself, a fixed generated image whose strength is within the bound of *Grain*;
- the panel lip, `depth-panel-lip`, and the key wall, `depth-key-wall`, a depth of its own beside raised high;
- the mono family, `font-family-mono`, and the *label* role;
- the page display weight and the glass title weight, `font-weight-title-glass`. The selected-control weight is no longer read by Tabs and Toggle; the rotary selector keeps it for its selected legend;
- the card radius, `radius-card`, beside the panel radius, and the inner radius, `radius-inner`, beside the control radius;
- surface paddings that are no longer computed from the control radius (the card spec; Alert, Toast and Table compute theirs the same way today);
- the rack gutter, beside the shared gutter;
- the flat colours, `color-flat-<accent>`, each with `-hover`, `-text` and `-text-muted`;
- the corner bracket of a selected option row (its size; its colour is the lilac text shade);
- the default accent (orange) and the default neutral (cream in both themes);
- the large instrument sizes (visual-refresh.md, S3 and *API additions*).

Values are fader-ui's own picks, checked for contrast in both themes. None is sampled from the reference.

## Out of scope

- Exact values. They belong to the tokens PR (separate session and PR, gap F1 second half).
- Per-component anatomy and behaviour. Each component's spec covers those.
- Consumer theming (accent ramps, custom materials). That is gap F2.
- Sound, haptics, and bitmap textures.
- Reference-only pieces with no catalogue entry (patch cables, paper receipts). They inform the light and material rules above but are not planned as components.
- A light event behind a page's main object. It is an app's choice, at most one per page (see *Backdrop* in *Glass register*); the library may offer a helper later (*visual-refresh*: this line replaces "Canvas glows behind glass").
