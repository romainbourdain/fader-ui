# Visual language spec

> Status: draft · Source: operator's reference screenshot (2026-12-18) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-19 (dark page only), described in our own words. Statements marked **Decision** are fader-ui choices that the reference does not show. · Gap: `visual-language` (F1)

## Purpose

This spec defines how fader-ui looks and moves, so that a keycap, a dialog and a text input clearly belong to the same object. It covers materials, light, depth, glass, colour roles, shape, typography, ornament and motion. Component specs (`docs/specs/<id>.md`) refer to it instead of describing these things again, and the follow-up tokens PR turns it into values in `src/tokens/tokens.ts`.

It contains no values. Colours are given by role and family, and sizes as ratios.

## Principles

1. **Every element is a physical part.** It is a panel, a control, an indicator or a display, and it looks like something you could build. Nothing floats without a reason, and nothing is just a flat coloured rectangle.
2. **Depth means something.** Raised parts can be pushed or moved. Sunken parts hold content or take input (fields, tracks, screens). Flush parts are static (labels, printed scales). A component's height on the panel tells you how to use it.
3. **One light, from above.** Every highlight, edge and shadow agrees with a single light source above the panel and slightly in front of it.
4. **A whole module has one material.** Colour comes from the object itself (an orange panel, a lilac key), not from thin accent strokes on a neutral surface.
5. **State is physical.** On, pressed or selected is shown by position (lower, latched, moved) and by light (lit, glowing), with colour only as a third cue.
6. **Calm surfaces, lively details.** Faces are smooth and matte. Glows, screens and small ornaments carry the personality, and they are rationed.

## Space and depth

### Stacking, from back to front

1. **Canvas**: the page or app background. It has no texture and no light of its own.
2. **Chassis** (optional): a large rounded tray that groups panels, slightly darker than the canvas and edged with a thin lighter rim. Panels sit inside it with narrow, even gutters.
3. **Panel**: a module face (the `Card`). It is raised slightly off the chassis or canvas, with a soft, short shadow below it.
4. **Well**: a recess cut into a panel, holding keys, a screen, a readout or a field. Its top inner edge is dark and its bottom lip catches a faint highlight.
5. **Control**: a raised part on a panel or inside a well, such as a key, a knob, a switch cap or a slider thumb.
6. **Indicator and display**: emissive parts behind glass or in a lens, such as LEDs, dot-matrix pixels and lit grille holes.
7. **Floating layer**: popovers, menus, tooltips, dialogs and toasts. **Decision:** these are panels lifted well off the surface, not a different material.

### Elevation levels

Each level is defined by its light cues. The tokens PR gives each level its own shadow tokens.

| Level | Used by | Light cues |
|---|---|---|
| Sunken deep | display wells, screen bezels | strong inner shadow at the top, dark interior, a thin light lip at the bottom outer edge |
| Sunken | text fields, slider and switch tracks, key beds | soft inner shadow at the top, interior a shade darker than the surrounding panel |
| Flush | panel face, badges, printed scales, separators (engraved) | no shadow; an engraved line is a dark line with a faint light line just below it |
| Raised low | utility controls: buttons, checkboxes, switch caps, slider thumbs, tabs | a thin wall (about a quarter of a keycap's wall), a top rim highlight, a short tight drop shadow |
| Raised high | instrument controls: keycaps, knobs, fader caps | a visible wall (about a twelfth of the key height), a top rim highlight, a softer and longer drop shadow |
| Panel | cards, modules | a top rim highlight, a slightly darker bottom bevel, a soft shadow below |
| Floating | popovers, menus, tooltips, dialogs, toasts | panel cues plus a large, diffuse ambient shadow that separates it from everything below |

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
| Matte plastic | panels, keycaps, buttons, switch caps | smooth, no gloss, a gentle vertical gradient, crisp rim at the top edge, darker wall or bevel below |
| Dark glass | display fronts (dot matrix, split-flap window, level meter screen) | near-black, deep; a faint grid of unlit cells visible under it; a soft reflection band across the upper part; a thick rounded bezel with a lighter rim |
| Metal | knob caps, screw heads | fine circular brushing that catches a sweeping highlight; knurled or ridged edge on knobs; small domed heads on screws |
| Printed ink | scales, ticks, legends, units | flat, sits on the material with no depth; same family as the label colour |
| Light | LEDs, pixels, grille lights | emissive: core plus halo, see *Light* |

**Glass (Decision):** the library uses glass in two places only. One is a display front (dark glass, above). The other is the scrim behind a modal dialog: a smoked, slightly blurred layer that dims what is behind it. Floating panels themselves stay opaque plastic, so text on them always has a solid background for contrast.

## Colour roles

### Materials

Four material families, each with the same roles: **face** (the main surface), **face top** (the lit end of the gradient), **wall** (a darker, slightly more saturated shade for sides and bevels), **rim** (the highlight on the top edge), **text** (labels printed on the face) and **text muted**.

| Family | Character | Typical use |
|---|---|---|
| Cream | warm off-white, like aged hardware plastic; walls a warm grey-beige | the neutral default for panels and keys in the light theme |
| Ink | deep warm graphite, close to black; walls darker still; text is cream | the neutral for dark modules, displays' surroundings, and the default in the dark theme |
| Orange | saturated warm orange; walls burnt orange; text is ink | the primary accent: primary buttons, switch "on" tracks, active fills, attention |
| Lilac | soft, light violet; walls deeper violet; text is ink | the secondary accent: selection, links, focus, a second identity colour |

- **Proportions.** Neutral materials (cream, ink) cover most of a screen. Saturated modules (orange, lilac) take at most about one panel in three and are not placed side by side unless it is deliberate.
- **Decision:** materials do not invert with the theme. A cream panel is cream in the dark theme and an ink panel is ink in the light theme, because they are objects. The theme changes the canvas, the chassis, shadows, light, and the default material of neutral components (cream in light, ink in dark). Materials may be toned down slightly in the dark theme to avoid glare.

### Surroundings

- **Canvas:** light theme is a warm pale stone, a little darker than cream panels so that panels stand out. Dark theme is a warm near-black.
- **Chassis:** a shade darker than the canvas in both themes, with a lighter rim.
- **Well interior:** for displays, near-black in both themes. For text fields, a shade darker than the panel around it.
- **Chrome text:** text sitting directly on the canvas (outside panels): primary and muted, per theme.

### Light colours

- **Amber**: the default "on" light. It is warm yellow-white, distinct from the orange material so that a lit LED on an orange panel still reads as light.
- **Display pixels**: amber, orange and lilac, lit on dark glass; an unlit pixel is a dim cell of the glass.
- **Status (Decision)**: *success* (green), *warning* (amber) and *danger* (red) exist as light colours for LEDs, meters and alert indicators, and as text colours for messages. Danger red must be clearly distinguishable from the orange material (hue far enough apart, and always paired with an icon or text).

### Focus

**Decision:** the focus indicator is a ring offset from the control by a small gap, drawn in two tones (a light ring with a dark edge, or the reverse) so that it reaches 3:1 against every material and both canvases, including a lilac control on a lilac panel. It is never replaced by a glow.

## Shape

- **Rounded, concentric.** Corners are generously rounded and nested shapes are concentric: an inner element's radius is the outer radius minus the gap between them.
- **Radius by size**: about a fifth of the height for keys and buttons; about a twelfth of the short side for panels; full pill for LEDs, switches and tracks; full circle for knobs, round LEDs and sockets.
- **Gutters** between panels are narrow and uniform, about the same as the inset of a well from its panel edge.
- **Proportions**: keycaps are slightly wider than tall (about 1.25 : 1); LEDs on keys are thin pills about a fifth of the key width; panels are laid out on a grid where a large display or knob module can span rows.

## Typography

- **One family:** a neo-grotesque sans from the system stack (the library ships no font, see clean-room). Large sizes have tight tracking.
- **Roles**:
  - *Display*: brand-sized words on a panel, heavy and tight, several times body size. Rare.
  - *Legend*: labels on keys and big controls, bold, about 1.4× body.
  - *Panel title*: semibold, about 1.25× body, top-left of a panel.
  - *Body*: regular weight, for content.
  - *Caption*: about 0.8× body, muted, for units, scale marks, secondary info (often bottom-right of a panel).
- **Numerals** in readouts, meters and clocks are tabular. Split-flap digits are heavy, high-contrast and white on dark flaps. Dot-matrix glyphs are drawn on the pixel grid, not set in a font.
- **Sentence case** everywhere. No all-caps labels except very short engraved tags (two or three letters).
- **Placement:** labels on keys sit bottom-left, with the glyph top-left and the indicator top-right. Panel titles sit top-left, with status (LEDs, a switch, a tick strip) top-right.

## Ornament and iconography

- **Ornaments** are optional, always decorative (`aria-hidden`) and rationed. They are: screw heads in panel corners (at most two per panel), short rows of tick marks or striped tags, tick scales around knobs and beside faders (two lengths: major and minor), perforated grilles, and small "−"/"+" marks at the ends of a scale.
- **Icons and glyphs** are line drawings made for fader-ui (clean-room rule 17). Stroke weight matches the label weight next to them, ends are rounded, and they are drawn in the label colour.
- **No photographic textures or bitmaps.** Every material effect is drawn with gradients, shadows and shapes, so it scales and themes.

## Motion

Motion imitates mechanics. It is short, it has weight, and it never decorates.

| Movement | Feel | Rough duration |
|---|---|---|
| Key or button press | quick down, slightly springy return | about 90 ms |
| Latch (on/selected) | settles at the halfway position | about 90 ms |
| Light on | fast fade-in of core and halo | about 150 ms |
| Light off | a little slower than on (afterglow) | about 250 ms |
| Switch cap slide | ease-out, lands softly | about 150 ms |
| Knob, fader, slider drag | follows the pointer directly, no lag or easing | none |
| Split-flap digit | top half falls, bottom half lands, each flap in turn | about 150–250 ms per flap |
| Dot-matrix change | steps frame by frame, never tweened, because pixels are discrete | per frame |
| Floating layer in | fades in while lifting from slightly smaller (about 97 %) | about 150 ms |
| Floating layer out | faster than in | about 100 ms |

- Panels and layout never animate.
- **Reduced motion** (`prefers-reduced-motion: reduce`): every transition becomes an instant change. Split-flap and dot-matrix animations show the final frame directly. Lights switch on and off without fading.

## Two registers

**Decision:** the same language is used at two intensities, so an app can be dense without losing the hardware feel.

- **Instrument**: our hardware components: keycap, knob, fader, LED, level meter, flip clock, dot matrix, and the card as a module panel. These are large, with deep walls (*raised high*), material-coloured faces, legends and ornaments.
- **Utility**: the catalogue components (button, input, select, tabs, menus, dialogs…). They use the same materials, light, radii rules and motion, but have shallow depth (*raised low* or *sunken*), body-size labels, no ornaments, and a compact height (a medium control is about two and a half times the body text size).

### Catalogue mapping

| Component | Becomes |
|---|---|
| Card | a panel; tone picks the material |
| Button | a raised-low key. *Primary* is orange. *Secondary* uses the theme's neutral material. *Ghost* is flush, with no wall, and sinks slightly when pressed |
| Toggle, Toggle group, Tabs | raised-low keys in a sunken bed; the active one is latched, lower, with a lit indicator or underline-light |
| Input, Textarea, Select trigger, OTP | sunken wells, a shade darker than the panel, with a text cursor inside |
| Checkbox, Radio | small raised-low keys that latch down, with a printed mark (check, dot) |
| Switch | a sunken pill track that lights (orange) when on, and a raised round cap that slides |
| Slider, Progress | a sunken groove; the filled part is lit; the slider thumb is raised low |
| Separator | an engraved line |
| Badge | a flush printed tag, a pill in a material colour |
| Kbd | a miniature keycap, raised low |
| Popover, Menu, Tooltip, Hover card, Toast | floating panels |
| Dialog, Sheet, Drawer | floating panels over the smoked-glass scrim |
| Skeleton | a sunken well with a slow, faint light sweep (static under reduced motion) |

## Themes

Both themes have the same token names (styling standard). They differ in canvas, chassis, chrome text, shadow strength, light strength and default neutral material. They do not differ in material identity, radii, typography or motion. A component MUST look intentional in both, and every combination of material and theme is checked for contrast.

## Accessibility

- **Text on materials:** labels on orange and lilac faces are ink. Contrast is measured at the lit top of the gradient, where it is lowest on pale faces. Muted text is the main risk on orange and lilac, so muted roles are defined per material and checked at 4.5:1.
- **Indicators:** a lit LED keeps 3:1 against its face through a dark rim (as in the keycap spec). The on/off difference never relies on the glow alone: position, a label or a second cue (such as filled vs hollow) also changes.
- **Control boundaries:** sunken fields and tracks need a boundary of 3:1 against the panel. A subtle inner shadow alone is not enough, so wells also have an edge line.
- **Focus:** the two-tone ring described above, checked against every material and both canvases.
- **Displays:** lit pixels and readout text reach 4.5:1 (text) or 3:1 (graphics) against the dark glass; the reflection band must not lower it below that.
- **Forced colours** (Windows high contrast): gradients, shadows and glows disappear. Controls and wells keep a visible system-colour border, lit states use a system highlight colour, and pressed states stay visible through position.
- **Motion:** see the reduced-motion rules above.
- Decorative parts (screws, ticks, grilles, glyphs, unlit pixels) are hidden from assistive technology.

## For the tokens PR

The Implementer turns this spec into values in `src/tokens/tokens.ts`. The groups it needs, by role (names are suggestions that follow the styling standard):

- Material colours per family: `color-<material>-face`, `-face-top`, `-wall`, `-rim`, `-text`, `-text-muted` for cream, ink, orange and lilac. These generalise the current `color-key-*` tokens.
- Surroundings: canvas, chassis, chassis rim, well, well edge, display glass, chrome text and muted text.
- Light: amber, pixel amber, pixel orange, pixel lilac, success, warning, danger, plus the unlit lens.
- Focus: the two ring tones and the gap width.
- Shadows per elevation level (sunken deep, sunken, raised low, raised high, panel, floating) and their pressed variants, plus the glow halo.
- Radii by role (key, control, panel, pill), the scrim colour and blur, and the motion durations from the table.

Values are fader-ui's own picks, checked for contrast in both themes. None is sampled from the reference.

## Out of scope

- Exact values. They belong to the tokens PR (separate session and PR, gap F1 second half).
- Per-component anatomy and behaviour. Each component's spec covers those.
- Consumer theming (accent ramps, custom materials). That is gap F2.
- Sound, haptics, and bitmap textures.
- Reference-only pieces with no catalogue entry (patch cables, paper receipts). They inform the light and material rules above but are not planned as components.
