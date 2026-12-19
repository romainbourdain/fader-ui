# Visual language spec

> Status: draft · Source: operator's reference screenshot (2026-12-18) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-19 (dark page only), described in our own words. Statements marked **Decision** are fader-ui choices that the reference does not show. · Gap: `visual-language` (F1)

## Purpose

This spec defines how fader-ui looks and moves, so that a keycap, a dialog and a text input clearly belong to the same object. It covers materials, light, depth, glass, colour roles, shape, typography, ornament and motion. Component specs (`docs/specs/<id>.md`) refer to it instead of describing these things again, and the follow-up tokens PR turns it into values in `src/tokens/tokens.ts`.

It contains no values. Colours are given by role and family, and sizes as ratios.

## Principles

1. **Every element is a physical part.** It is a panel, a control, an indicator or a display, and it looks like something you could build. Nothing floats without a reason, and nothing is just a flat coloured rectangle.
2. **Depth means something.** Raised parts can be pushed or moved. Sunken parts hold content or take input (fields, tracks, screens). Flush parts are printed or static (labels, scales, badges). A component's height on the panel tells you how to use it. There are two deliberate exceptions: a *ghost* button is a flush control that sinks when pressed, and `Kbd` is a raised key that only depicts a key and does nothing.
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

### Accent text

**Decision:** lilac and orange faces are too light to carry small text on cream, so each accent has a **text** shade for use on neutral materials: a deep violet (links, selected text) and a deep burnt orange (attention text), each at 4.5:1 on cream, with a light counterpart at 4.5:1 on ink. Links are also underlined, so they are never identified by colour alone.

### Light colours

- **On light**: the default "on" light. It is a pale, warm yellow-white, distinct from the orange material so that a lit LED on an orange panel still reads as light.
- **Display pixels**: pale yellow, orange and lilac, lit on dark glass; an unlit pixel is a dim cell of the glass.
- **Status (Decision)**: *success* (green), *warning* (saturated amber, clearly deeper and more yellow-orange than the pale on light) and *danger* (red) exist as light colours for LEDs, meters and alert indicators, and as text shades for messages. Danger red must be clearly distinguishable from the orange material (hue far enough apart). Every status is also paired with an icon or text, never colour alone.

### Fills

**Decision:** a fill shows an amount or an on state on a sunken track, such as a switch track that is on, the filled part of a slider or progress bar, or a toggle's latched indicator. It uses the **orange material** (face and wall roles), not a light colour. Lights are kept for indicators and displays (LEDs, level meters, pixels), so "lit" always means emitted light.

### Focus

**Decision:** the focus indicator is a ring offset from the control by a small gap, drawn in two tones: a deep violet ring with a thin pale edge outside it in the light theme, and the reverse (pale lilac ring, dark edge) in the dark theme. It reaches 3:1 against every material and both canvases, including a lilac control on a lilac panel, and it is never replaced by a glow. This extends the single-colour outline in [accessibility.md](../standards/accessibility.md) (Visual 2); that standard is updated in its own rules PR (gap F5) before components use the second tone.

## Shared states

These apply to every interactive component unless its own spec says otherwise.

| State | Look |
|---|---|
| Hover (pointer only) | **Decision:** the face brightens slightly and its top rim gets stronger, as if tilted towards the light. There is no movement and no change of hue, and nothing happens on touch. |
| Pressed | moves down by most of its wall height (see *Elevation levels*) |
| On, selected, checked | latched about halfway down, and lit or marked (a light, a fill or a printed mark) |
| Focus visible | the focus ring, see *Focus* |
| Disabled | **Decision:** the whole control fades (one shared disabled opacity), its lights dim but keep their on or off state readable, it does not move on press, and the cursor shows it is not allowed (as Keycap does). Disabled text is exempt from contrast rules but stays legible. |
| Invalid | **Decision:** the control's boundary (a well's edge line, or the outline of a checkbox, radio or switch) turns to the danger text shade, at 3:1 against the panel, and a danger icon plus a message appear next to it. The control does not shake or flash. |
| Highlighted item (menus, lists, comboboxes) | **Decision:** the row gets a flush plate in the panel's own wall shade, with a rounded radius concentric with the menu, **and** a short pill marker at its leading edge in the focus ring's main tone. The marker reaches 3:1 against the menu and is the cue keyboard users rely on, so the plate's low contrast does not matter. Text on the plate is checked at 4.5:1. Keyboard and pointer highlights look the same. A checked item also shows its printed mark. |
| Read-only | like rest, without the press movement; fields lose their inner shadow but keep the edge line |

## Shape

- **Rounded, concentric.** Corners are generously rounded and nested shapes are concentric: an inner element's radius is the outer radius minus the gap between them.
- **Radius by role**, not by each element's size: instrument keys (keycaps, fader caps) get the key radius, about a fifth of a keycap's height; utility controls (buttons, fields, checkboxes, tabs) get the smaller control radius, about a fifth of a medium control's height; panels get one panel radius (about a twelfth of a typical panel's short side) whatever their size; LEDs, switches and tracks are full pills; knobs, round LEDs and sockets are full circles.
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
- **Numerals** in readouts, meters and clocks are tabular. Split-flap digits are heavy, high-contrast and in the palest cream on dark ink flaps. Dot-matrix glyphs are drawn on the pixel grid, not set in a font.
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
| Light on | fast fade-in of core and halo | about 160 ms |
| Light off | a little slower than on (afterglow) | about 250 ms |
| Switch cap slide | ease-out, lands softly | about 160 ms |
| Knob, fader, slider drag | follows the pointer directly, no lag or easing | none |
| Split-flap digit | top half falls, bottom half lands, each flap in turn | about 160–250 ms per flap |
| Dot-matrix change | steps frame by frame, never tweened, because pixels are discrete | per frame |
| Floating layer in | fades in while lifting from slightly smaller (about 97 %) | about 160 ms |
| Floating layer out | faster than in | about 100 ms |
| Sheet, Drawer in | slides in from its edge, ease-out | about 200 ms |
| Accordion, Collapsible | the content area opens and closes by height, ease-out; the chevron turns | about 160 ms |
| Skeleton sweep | a faint light band crosses the well, then pauses | about 1.5 s per loop |

- Panels never move on their own and the page layout never animates. The only exceptions are disclosures that the user opens and closes (accordion, collapsible).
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
| Toggle, Toggle group, Tabs | raised-low keys in a sunken bed; the active one is latched, lower, with its indicator showing the orange fill (see *Fills*) |
| Input, Textarea, Select trigger, OTP | sunken wells, a shade darker than the panel, with a text cursor inside |
| Checkbox, Radio | small raised-low keys that latch down, with a printed mark (check, dot) |
| Switch | a sunken pill track that fills with the orange material when on, and a raised round cap that slides |
| Slider, Progress | a sunken groove; the filled part uses the orange fill; the slider thumb is raised low |
| Separator | an engraved line |
| Badge | a flush printed tag, a pill in a material colour |
| Kbd | a miniature keycap, raised low |
| Popover, Menu, Tooltip, Hover card, Toast | floating panels |
| Dialog, Sheet, Drawer | floating panels over the smoked-glass scrim |
| Skeleton | a sunken well with a slow, faint light sweep (static under reduced motion) |
| Label, Field | printed text on the panel; field help and error text in caption size below the well |
| Input group, Native select, Combobox, Command | a sunken well as above; the lists of Combobox and Command are floating panels (a native select's list is drawn by the browser and is not styled) |
| Context menu, Menubar, Navigation menu | menu items as highlighted rows; their submenus are floating panels; a menubar is a flush strip on its panel |
| Accordion, Collapsible | flush rows separated by engraved lines; the trigger is a ghost button |
| Alert | a flush plate in the panel's wall shade with a status light, an icon and text |
| Spinner | a ring of small lights that come on in turn (a static half-lit ring under reduced motion) |
| Avatar | a round sunken well holding the image or initials |
| Table | flush rows separated by engraved lines; the header row in caption style |
| Breadcrumb, Pagination | printed links; the current page of a pagination is a latched raised-low key |
| Scroll area, Resizable | the scrollbar or handle is a sunken groove with a small raised-low thumb |
| Sidebar | a full-height panel; its items behave like menu rows |

A component not listed here is printed text and flush layout on its panel, and each interactive part inside it takes the treatment of the closest listed part (a button, a field, a menu row).

## Themes

Both themes have the same token names (styling standard). They differ in canvas, chassis, chrome text, shadow strength, light strength and default neutral material. They do not differ in material identity, radii, typography or motion. A component MUST look intentional in both, and every combination of material and theme is checked for contrast.

## Accessibility

- **Text on materials:** labels on orange and lilac faces are ink. Contrast is measured at both ends of the face gradient (the lit top and the plain bottom), and the lower value is recorded, as [accessibility.md](../standards/accessibility.md) and the keycap spec require. For ink text that is the darker bottom; for cream text on ink it is the lit top. Muted text is the main risk on orange and lilac, so muted roles are defined per material and checked at 4.5:1.
- **Indicators:** a lit LED keeps 3:1 against its face through a dark rim (as in the keycap spec). The on/off difference never relies on the glow alone: position, a label or a second cue (such as filled vs hollow) also changes.
- **Fills:** an orange fill needs 3:1 against its track. On an orange module, tracks use the ink well so the fill stays visible.
- **Control boundaries:** sunken fields and tracks need a boundary of 3:1 against the panel. A subtle inner shadow alone is not enough, so wells also have an edge line.
- **Focus:** the two-tone ring described above, checked against every material and both canvases.
- **Links:** the accent text shade and an underline.
- **Displays:** lit pixels and readout text reach 4.5:1 (text) or 3:1 (graphics) against the dark glass; the reflection band must not lower it below that.
- **Forced colours** (Windows high contrast): gradients, shadows and glows disappear. Controls and wells keep a visible system-colour border, lit states use a system highlight colour, and pressed states stay visible through position.
- **Motion:** see the reduced-motion rules above.
- Decorative parts (screws, ticks, grilles, glyphs, unlit pixels) are hidden from assistive technology.

## For the tokens PR

The Implementer turns this spec into values in `src/tokens/tokens.ts`. The groups it needs, by role (names are suggestions that follow the styling standard):

- Material colours per family: `color-<material>-face`, `-face-top`, `-wall`, `-rim`, `-text`, `-text-muted` for cream, ink, orange and lilac. They replace the current `color-key-*` tokens: the tokens PR renames them and updates Keycap's CSS in the same PR, with no aliases and no visual change to Keycap beyond what this spec asks for.
- Text shades: lilac and orange accents, and success, warning and danger, each for neutral-light and neutral-dark backgrounds.
- Surroundings: canvas, chassis, chassis rim, well, well edge, display glass, scrim (colour and blur), chrome text and muted text.
- Light: on, pixel yellow, pixel orange, pixel lilac, success, warning, danger, plus the unlit lens.
- Focus: the two ring tones and the gap width.
- Shadows per elevation level (sunken deep, sunken, raised low, raised high, panel, floating), the pressed and latched variants of the two raised levels, plus the glow halo.
- Depth: the wall height of raised low and raised high, the gutter, and the well inset.
- Radii by role: key (instrument), control (utility), panel, pill.
- Typography: the role sizes and weights (display, legend, panel title, body, caption), tracking for large sizes.
- Motion: the durations from the table, the press and ease-out easings, and the shared disabled opacity.
- Stacking: z-indexes for the floating layer and the scrim (above page content, scrim just below its dialog).

Values are fader-ui's own picks, checked for contrast in both themes. None is sampled from the reference.

## Out of scope

- Exact values. They belong to the tokens PR (separate session and PR, gap F1 second half).
- Per-component anatomy and behaviour. Each component's spec covers those.
- Consumer theming (accent ramps, custom materials). That is gap F2.
- Sound, haptics, and bitmap textures.
- Reference-only pieces with no catalogue entry (patch cables, paper receipts). They inform the light and material rules above but are not planned as components.
- The chassis as a component. It is described here so panels look right inside one, but no gap owns it yet; a layout gap can add it later.
