# Rack spec

> Status: draft · Source: the operator's brief of 2026-12-21 (the chassis as a component: module panels stacked or laid out in a frame with rack ears and screws). No reference product was observed; this spec applies the chassis of [visual-language.md](visual-language.md) (*Stacking*, *Surroundings*, *Shape*) and the [card spec](card.md), so almost everything here is a fader-ui choice, and the main ones are marked **Decision**. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md) (the chassis of the public reference, viewed 2026-12-28); the amended statements are marked *visual-refresh*. · Gap: `rack`

Register: **instrument** (operator decision, 2026-12-21; visual-language *Two registers*). Rack owns the **chassis** of the visual language (*Stacking*, item 2, says Rack draws it): this spec is where the chassis is drawn.

## Purpose

A frame that holds module panels (`Card` with `variant="module"`) and makes them read as one device: a tray with narrow, even gutters, and a rack ear on each side, screwed in. Modules stack one above another, like units in an equipment rack, or sit side by side in rows. Several channel strips in one row make a mixing desk.

Use it when a group of modules is the device. Do not use it to lay out glass cards or page content: it is not a general grid, and glass never goes inside it. A single module on its own does not need a rack.

## Anatomy

From back to front:

1. **Frame**: the whole rack. With ears: a band of chassis around the tray (the **rails**), with an ear on each side. Without ears: the tray alone (*visual-refresh*). See *Geometry*.
2. **Tray**: the chassis surface the modules sit in (visual-language *Stacking*, level 2): a shade darker than the canvas, edged with a thin lighter rim, and a little recessed (see *Visual description*).
3. **Ears** (optional): a narrow flange on the inline-start side and one on the inline-end side, the full height of the frame, in the chassis tone. A fine engraved line (the seam) separates each ear from the rails. Decorative.
4. **Screws**: two per ear, one near its top and one near its bottom, each sitting in an oval slot cut into the ear. Small domed metal heads with a single slot across (visual-language *Metal*). Decorative.
5. **Content**: the modules, in source order. Each child of the rack is either a module, which spans the full width of the tray, or a **row** of modules side by side.

### Parts

**Decision:** Rack is compound, with parts named for fader-ui, like Card. It has no Base UI part.

- **Root** (`Rack.Root`): the frame, tray, ears and screws. It takes `ears` (boolean, default true; rendered as `data-ears`, present when true; *visual-refresh*: a showcase device passes `ears={false}`, and whether the default becomes `false` is left to the operator, see visual-refresh.md, *Still open*) and a `render` prop (Base UI `useRender`) to choose its element, such as `section`. Its children stack from top to bottom.
- **Row** (`Rack.Row`, optional): one shelf of modules side by side, in source order from the inline start. Rows and full-width modules can be mixed in one rack.
- **Cell** (`Rack.Cell`, optional; *visual-refresh*): inside a Row, a column that holds one module or a stack of modules and takes a share of the row's width. See *Shares and stacks*.

There is no part for a single module: a `Card` module (or a `ChannelStrip`, which is one) is placed directly in the Root or in a Row, or in a Cell when it needs a share of its own (*visual-refresh*).

## States and variants

- **Stacked** (the default when the children are modules): every module spans the tray's width, one above another, with a gutter between them.
- **Rows**: in a `Rack.Row`, modules share the row's width. **Decision:** the Row gives every child an equal share of the width by default. A component with a width of its own opts out by itself: `ChannelStrip` declares in its own styles that it neither grows nor shrinks in a row (channel-strip spec), and keeps its width. The Row never names or detects particular components, and a consumer can opt any other module out the same way through its `className`. Leftover space, if any, stays at the row's inline end, where the tray shows.
- **Shares and stacks** (**Decision**, *visual-refresh*: observed on the reference, a device is a mosaic of modules of unequal width, where one tall module stands beside two stacked ones):
  - A `Rack.Cell` takes `span`, a whole number from 1 (default 1, rendered as `data-span`). A row shares its width among its children in proportion to their spans. A module placed directly in the row counts as 1, so a row without cells behaves as before.
  - A cell's children stack from top to bottom, with the rack gutter between them. The cells of a row are as tall as the tallest one; inside a cell the modules share that height equally, unless their content needs more. A cell with one module is that module at the cell's share.
  - The visual order is still the source order. Reading and Tab go through a row cell by cell from the inline start, and through a cell from top to bottom. The rack still never reorders modules and never packs densely.
  - A cell never gets narrower than an ordinary module (about 12× the body text size), whatever its span. When the cells of a row do not fit, the remaining cells continue on a new line of the same row, in source order, and each line shares its width by span among the cells on it. A stack stays a stack.
  - A cell is a plain `div` with no role. A `ChannelStrip` is placed directly in a row and not in a cell: it keeps its own width.
- **Row height**: modules in a row stretch to the height of the tallest one, so their footers line up (as the card spec asks for modules in a grid).
- **Without ears** (`ears={false}`): the plain chassis of the visual language: the tray with its rim, and no rails round it (**Decision**, *visual-refresh*: before, "the tray in its rails"; the rails are the band the ears attach to, and without ears they doubled the tray's edge, where the reference's tray has one hairline rim). Use it for a showcase device, when the rack sits inside a narrow column, or when several racks stack and the ears would repeat.
- **Narrow widths** (**Decision**):
  - A row whose modules do not fit wraps: the remaining modules continue on a new line of the same row, in source order, from the inline start. An ordinary module never gets narrower than about 12× the body text size; a channel strip never gets narrower than its own width. Each wrapped line stretches to its own tallest module. *visual-refresh*: so a rack at least about 25× the body text size wide keeps two modules side by side, and a showcase device should; a narrower rack, as in a 320 CSS px viewport, has one module per line. Instruments never scale by themselves: the consumer chooses their size for the width.
  - When the rack itself is narrower than about 20× the body text size (a phone held upright, or a narrow column), the ears, their screws and the rails are left out, and the rack looks as it does without ears (*visual-refresh*: before, the rails closed round the tray). The width that counts is the rack's own, not the viewport's. **Decision:** this is a styling condition on the rack's width only. It is not the `ears` prop and changes no attribute: `data-ears` always reflects the prop, so a consumer's styles keyed on it do not flip as the rack is resized.
  - Nothing scrolls sideways and nothing is cut off. A mixer that scrolls sideways instead of wrapping is out of scope.
- No hover, pressed, focus, selected or disabled state: the rack is not interactive. Its modules' instruments keep their own states.

## Interaction and keyboard

None of its own. The rack is not focusable and adds no keys. Tab moves through the instruments of its modules in source order: all of the first module, then the next, row by row and from the inline start within a row.

**Decision:** the visual order always matches the source order. The rack never reorders modules to fill gaps (no dense packing), never reverses a row, and a wrapped row keeps its order, so reading order, tab order and what the eye sees agree (WCAG 1.3.2 and 2.4.3).

## Motion

None. Panels never move on their own and the layout never animates (visual-language *Motion*): when a row wraps on resize, the modules jump to their new place. There is nothing to change under reduced motion.

## Visual description

- **Tray**: the chassis tone, a shade darker than the canvas in both themes, with the chassis rim (a thin lighter line) along its edge (with ears, that is where it meets the rails; *visual-refresh*). **Decision:** it reads as a shallow recess: a soft shadow under its top inner edge and a faint highlight on its bottom lip, as visual-language *Light* asks for recessed parts. The modules' panel shadows fall onto it.
- **Gutter and padding**: the gutter between modules, between rows, between wrapped lines and inside a cell is the rack gutter, about half the body text size (*visual-refresh*: a role of its own; before, "the shared gutter", which keeps its size where a channel strip reads it). The tray's padding around the modules equals the gutter, so every module sits the same distance from its neighbours and from the tray's edge.
- **Geometry** (**Decision**):
  - The tray keeps rounded corners inside the frame. Its radius is the panel radius plus the padding, so it is concentric with the modules (visual-language *Shape*).
  - The **rails**, drawn only with ears (*visual-refresh*), are a band of even thickness all round the tray, about one gutter thick on every side, in the chassis tone, lit like a flush part (a faint lighter top edge). The frame's outer radius is the tray radius plus the rail thickness, so the frame is concentric with the tray. Without ears there are no rails and the frame is the tray itself (*visual-refresh*).
  - The **ears** sit against the outside of the side rails, the full height of the frame, joined to them along the engraved seam. Their inner side is square and covers the frame's corners on that side; their outer corners take the frame's outer radius. The whole silhouette is therefore one rounded rectangle with one outer radius, side thickness = rail + ear width, top and bottom thickness = rail.
  - Because the sides are thicker than the top and bottom, the outer corners are concentric with the tray along the top and bottom edges only. That is accepted: the extra width is the ear, and the screws sit in that corner region.
- **Ears**: each about 1.5× the body text size wide, in the chassis tone, flush with the rails and lit the same way (a faint lighter top edge). The engraved seam between ear and rail is a dark line with a faint light line beside it (visual-language *Flush*).
- **Screws**: about 0.6× the body text size across, domed, brushed metal with a soft highlight towards the top and a short shadow below, in the same pale metal family as the knob's aluminium. They stay quiet (*visual-refresh*): a screw never has more contrast against its ear than the nearest control has against its panel (visual-language *Ornament*), so on a dark chassis the metal is toned down towards the chassis. Each sits in an oval slot about twice as wide as the screw, a little recessed and dark inside. **Decision:** each screw's slot is turned to a fixed angle of its own, so the screws look hand-fitted, and the angles never change between renders (no randomness, so every render and every screenshot is the same). **Decision:** two screws per ear whatever the rack's height. The ornament rule allows screw heads on rack ears in addition to the at most two per panel corner (visual-language *Ornament and iconography*); two per ear keeps them rationed.
- **Width and height**: the rack fills its container's width and grows with its content.
- **Tokens** (for the Implementer): the chassis tone, the chassis rim and the gutter exist. New roles: the tray's recess shadow and its lip highlight; the rail and ear top edge; the engraved line (its dark line and its light line; `ChannelStrip` uses the same engraved line between its sections); the screw metal (face, highlight and shadow: the same metal roles as Knob's aluminium, created by whichever of the two is built first); the slot interior (dark, like a well interior); and the sizes: ear width, screw diameter and the narrow-width threshold. The rail thickness is the rack gutter, a new role too (*visual-refresh*).
- **On the canvas or on glass**: the rack is opaque and looks the same; it sits on the canvas or on a glass surface. It never sits inside a module (*Nesting*).
- **Themes**: the tray and ears follow the theme's chassis tone and rim; the screws are metal objects and do not change, except that their highlight dims slightly in the dark theme.

### Nesting (**Decision**)

- **Modules in a rack**: the intended use. They keep their own tone, panel shadow and text roles (card spec).
- **Glass in a rack**: not supported. Glass needs a backdrop to frost, and the chassis only holds panels. A loose instrument (a knob or a key outside any module) is not supported either: put it in a module.
- **Rack in a rack, rack in a module**: not supported. Use rows, or a second rack below the first.
- **Rack in a glass card**: allowed, as a module in glass is (card spec).

The rack does not check its children; unsupported content is simply not designed for.

## Accessibility

- **Element and name** (**Decision**): the Root is a plain `div` by default, with no role. A rack is a layout, and most racks need no name of their own because their modules carry the titles. When a rack is a major part of the page (a mixer, an effects chain), the consumer renders the Root as a `section` (a region landmark) and names it with `aria-label` or `aria-labelledby`. As in the card spec, a name on a plain `div` is prohibited in ARIA 1.2, so the rack never adds one by itself. A `Rack.Row` is a plain `div` too; a row that forms a meaningful bank ("Inputs") can be given `role="group"` and a name by the consumer.
- **Decorative parts**: the ears, the screws, the slots and the engraved lines are `aria-hidden` (visual-language *Ornament and iconography*). They carry no meaning.
- **Contrast**: the rack has no text and no control of its own, so its tray, rim and ears need no 3:1 against the canvas (like a card's rim). Everything inside keeps its own contrast: module text on its material, instruments against their panel. The chassis tone sits behind the modules, never behind their text.
- **Reflow** (WCAG 1.4.10): rows wrap and the ears drop out at narrow widths, so at a 320 CSS px wide viewport the rack scrolls only vertically.
- **Forced colours**: the tray's shading, the ears' engraving and the screws disappear. **Decision:** the frame (rails and ears together) keeps one system-colour border around its silhouette and the tray keeps one round its edge (without ears, the tray's border is the only one; *visual-refresh*); the seam, the screws and the slots are not drawn. The modules keep their own system-colour borders (card spec).

## Out of scope

- Fixed rack-unit heights and a unit grid; heights follow the content.
- Modules that span several rows of the rack, and a grid with fixed tracks. A `Rack.Cell` gives a module a share of its row and stacks modules inside one row instead (*visual-refresh*: before, "modules that span several rows or columns").
- Blank filler plates, handles, vents, cables and patch bays.
- Ornaments on the modules themselves (screw heads in a panel's corners): a later ornament gap, as the card spec says.
- Sideways scrolling, drag and drop to reorder modules, collapsing or hiding modules.
- A keyboard model across modules (arrow keys between channels): each instrument keeps its own keys.
- Chassis tones other than the theme's (an orange or lilac rack).
