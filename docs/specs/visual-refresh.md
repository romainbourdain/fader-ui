# Visual refresh spec

> Status: accepted (operator, 2026-12-28: the direction as a whole and decisions 1 to 5 and 7 under *Decisions*; decision 6 and the choices listed under *Choices made by the Observer* are fader-ui choices the operator has not been asked about) · Source: the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-28 at a wide desktop, a laptop and a phone width (its home page from top to bottom, its hover, press and focus states, and its pricing, teams, news and marketplace pages; it has a dark page only), compared side by side with our documentation site and the five demo pages (portfolio, login, search, settings, landing; PRs #119 to #123, not merged yet) in both themes at the same three widths. Described in our own words; proportions are approximate. · Gap: none yet (operator request, 2026-12-28); see *Order of work*.

## Purpose

[visual-language.md](visual-language.md) was written from the same reference, and 58 components were built from it. Put next to the reference, our pages still do not feel like it. This spec says **what makes the difference**, ranked by how much each point changes what the eye sees, so that implementers can close the distance without opening the reference.

It is a system-level spec, like the visual language: the template sections *Anatomy*, *States and variants* and *Interaction and keyboard* do not apply as such. The PR that carries it does four things:

1. It corrects the visual language where that spec was wrong, vague or silent (*Corrections to visual-language.md*).
2. It amends every component spec that restated a rule being changed, so that no spec contradicts the visual language (*Component specs amended*).
3. It lists the sentences of the standards that now disagree with the specs, for a rules PR (*Standards to amend*). An Observer does not edit a standard.
4. It lists what the components need that they do not have today (*API additions*). They are work items; nothing here is built.

Until the rules PR is merged, the standards win for code (`AGENTS.md`, rule 1), which is why it is step 0 of the *Order of work*. Nothing here overrides [accessibility.md](../standards/accessibility.md).

## Decisions

The operator's answers of 2026-12-28 (1 to 5, and 7), and one default the orchestrator took without asking (6). Each is recorded where it lands, with the same wording.

1. **Decision (operator, 2026-12-28): accents.** Orange is the default accent and lilac the second. A view shows at most two accent materials. Teal and coral stay available as materials but are kept out of showcase compositions. This supersedes the decision of 2026-12-21 that teal is the default; that sentence is marked superseded in the visual language (*Materials*), and so are the teal defaults in the [switch](switch.md) and [fader](fader.md) specs.
2. **Decision (operator, 2026-12-28): a dark knob finish** beside aluminium. In the [knob spec](knob.md), *Finish*.
3. **Decision (operator, 2026-12-28): a key bed**, a shared well that keys sit in edge to edge. It is part of the keycap family, specified in the [keycap spec](keycap.md) (*Key bed*), and not a catalogue item of its own.
4. **Decision (operator, 2026-12-28): a flat colour card**, a new surface for text: a flat saturated pastel, near-black text, no bevel. It is a variant of Card, in the [card spec](card.md) (*Flat*), with the visual language's new *Flat colour* roles.
5. **Decision (operator, 2026-12-28): corner brackets on a selected row**, as an additional selection cue that never replaces the existing non-colour cue. In the visual language, *Option rows*, which also specifies the row that carries them.
6. **Decision (2026-12-28; the orchestrator's conservative default, not an operator answer):** the active segment of a segmented control is a raised glass pill with its 3:1 edge, and the contrast neutral stays reserved for the primary action and checked boxes; the mono face is the system monospaced stack, and no font is bundled.
7. **Decision (operator, 2026-12-28): the reversals are accepted as a whole.** Cream is the default neutral material in both themes; both canvases are neutral; pages paint no ambient glows; headings are lighter; keycaps are near-square with a taller wall. (That a page may still have one light event is not part of this decision; it is listed below.) The operator also accepted that every component's visual baseline will change.

### Choices made by the Observer

These were needed to make the specs agree with each other once the decisions above were applied. They are marked **Decision** or *visual-refresh* where they stand, they are fader-ui choices that the reference does not settle, and the operator has not been asked about them:

- The keycap's taller wall is a depth role of its own, the **key wall**. The raised-high wall of fader caps and pads does not change, and a pad does not follow the key (visual language, *Elevation levels*; [pad](pad.md), [fader](fader.md)).
- Radii: the panel radius does not change and stays on modules and on the smaller glass surfaces; a larger **card radius** goes to glass and flat cards, dialogs and drawers; the control radius grows for fields only; what borrowed the control radius keeps its size under an **inner radius** (visual language, *Shape*).
- A glass or flat card's padding is about one and a half times the body text size and no longer computed from the radii; a module's padding does not change ([card](card.md)).
- A title on glass is medium weight, and so are a table's header row and an avatar's initials. On glass, selection never changes a label's weight; a legend printed on an instrument is not concerned, so the rotary selector keeps its semibold selected legend (visual language, *Typography*, *Shared states*; [rotary selector](rotary-selector.md)).
- Tabs lose their bed and plate; in a vertical list the underline becomes a bar along the leading edge (visual language, *Catalogue mapping*).
- Links take no hue; a badge takes an accent hue only when the hue says something (visual language, *Accent text*, *Catalogue mapping*, *Accessibility*).
- What a *view* is and what counts towards its two accents; a flat colour card counts (visual language, *Proportions*).
- The grain's closed list (the faces of module panels and keycaps, and nothing else: no small part, no printed dial, no paper), its one bound, and how contrast is measured on it (visual language, *Grain*).
- A page may have one light event behind its main object. The operator decided against ambient glows; this allowance is our reading of the reference (visual language, *Backdrop*).
- *Housing* is a rule of composition, and only the keycap lacks a recess of its own. A bank of keys that touch shares a bed; keys spaced apart on a module, as in a channel strip, stand on the panel (visual language, *Two registers*; [channel strip](channel-strip.md)).
- The mono *label* role is limited to counters, indices, and units and short notes printed on hardware (visual language, *Typography*).
- No ambient movement: only a display's own content moves (visual language, *Motion*).
- A rack without ears has no rails; the rack has a gutter of its own; a `Rack.Cell` gives a module a share of its row and stacks modules inside a row ([rack](rack.md)). The switch keeps its recess and its two lines ([switch](switch.md)).
- The option row that carries the corner brackets: one radio or one checkbox as a whole row, with its states (visual language, *Option rows*).
- The flat card's details: four hues, orange by default, a hover step, text only, never nested ([card](card.md)). The key bed's details, its `columns` included ([keycap](keycap.md)). The dark knob finish keeps aluminium as the default and carries an edge line; the knob gains a large size ([knob](knob.md)). The keycap gains a large size ([keycap](keycap.md)).
- The gauge's dial and the level meter's plaque follow the neutral default and become cream in both themes ([gauge](gauge.md), [level meter](level-meter.md)).

## The diagnosis in one paragraph

Our parts are the right parts, and several are drawn well (the split-flap display, the LED, the pixel grid, the press travel). The difference is in six things around them. (1) Our instruments are **small, sparse and unhoused**: a knob a tenth of its panel's width, keys floating on an empty face, where the reference lets each control fill its module. (2) Our surfaces are **smooth gradients on thin tiles**: no grain, no visible thickness. (3) Our stage is **tinted**: a brown-black or beige canvas with coloured glows, where the reference has a neutral near-black and lets the objects carry all the colour. (4) Our type is **heavy**: extra-bold headings and semibold labels, where the reference sets large headings in a regular weight. (5) We show **too many hues and too many kinds of instrument at once**. (6) We spread hardware over a **standard page skeleton** as decoration, where the reference concentrates it in one working device and keeps the rest of the page quiet.

## Target feel

A calm, almost monochrome page that contains **one object you want to touch**. The page is a neutral dark (or pale) stage with large, light-weight type and a lot of empty space. The object is a compact device made of moulded parts: thick slabs with a fine grain, big keys with tall walls, a deep screen, a large knob with a printed scale. It is dense, tactile and saturated, and every part of it does something. The contrast between the quiet stage and the dense object is the whole effect. Nothing else on the page competes with it.

### Principles that produce it

1. **One showcase, then calm.** Hardware appears as one composed device per page (or per view), not as garnish on every section. Around it the interface is flat and quiet.
2. **The stage has no hue.** Canvas, glass, body text, links and ordinary controls are neutral. Colour belongs to objects: a material, a light, a display pixel, a flat colour card.
3. **Few hues at a time.** A view shows the two neutral materials and at most two accents. Status colours stay small (a dot, a light).
4. **Parts have thickness and grain.** A panel is a slab with a lit top edge and a visible lower lip; a key has a tall wall; every moulded face carries a fine grain. No instrument is a tinted rectangle with a shadow.
5. **The control fills its module.** A module is sized to its instrument. The instrument, with its scale and legend, takes most of the face; what is left is a title, a status ornament and a caption.
6. **Hardware works.** Every instrument on a page is a real control or a real readout of something on that page. If it does nothing and shows nothing, it is not there.
7. **Size and tone carry the hierarchy, not weight.** Large headings are regular to medium weight with tight tracking; secondary text is the muted tone. Bold is kept for legends printed on hardware.
8. **Two shapes.** Pills for controls, and one large rounded rectangle for panels and cards, nested concentrically. Nothing is nearly square.
9. **Each section has its own device.** No two consecutive sections use the same layout, and evenly sized card grids are kept for true lists.
10. **Modules hold instruments; glass holds reading.** A material face carries controls, legends and short captions. Paragraphs, forms and lists sit on glass or on the canvas.

## What the reference does

This section records the observations the departures refer to. Colours are given by role and family, sizes as rough ratios of the body text size or of the part itself.

### System

- **Canvas.** One flat near-black that is neutral, not brown: no texture, no gradient, no ambient colour. The only light on it is **one light event** behind the page's main object (a single narrow, bright source, off-centre, whose halo slowly shifts hue) and, at the very end of the page, one full-bleed illustrative field that fades into the canvas under the closing call to action.
- **Chrome.** Cards are one small step lighter than the canvas, with a hairline edge a little lighter again, and no shadow. Text is near-white for primary and a mid grey for secondary. The primary action is a near-white pill with dark text; secondary actions are ghost pills with a hairline, or plain text with a trailing arrow. The header's navigation sits in a pill; once the page scrolls, the whole header (mark, navigation, actions) becomes one floating frosted capsule, which is the only place where frosting is noticeable.
- **Where colour is allowed.** (a) The hardware showcase: a warm off-white, a neutral charcoal, one vivid orange and one clear light violet, and nothing else. (b) A few **flat colour cards**: large cards in one clean, fairly saturated pastel (a light violet, a green, an amber, a sky blue, a salmon), with near-black text, a faint grid of lines like graph paper, and a thin dark outline drawing; they have no bevel, no wall and no shadow. (c) Small things: a character portrait, a status dot, the tile behind a menu icon. The chrome itself is never tinted.
- **Materials.** Moulded plastic with a **fine, even, monochrome grain** on every hardware face (panels, keys, paper): visible at close range, invisible as a pattern. Dark metal on the knob (fine spun brushing, a sweeping highlight, a knurled skirt). Dark glass on the screen, with a faint cell grid, a soft diagonal reflection and a darker vignette. Glossy tube material on cables. Paper with perforated edges and a torn zigzag end.
- **Depth.** A panel is a slab: a bright thin rim along the top edge, a face with a gentle vertical gradient, and a **darker lower lip** that follows the bottom corners. The lip has a constant thickness of about a third to a half of the body text size, whatever the panel's size. Panels sit in a near-black tray (the chassis) with a hairline lighter rim; the tray's padding equals the gutter between panels, which is tiny: about half the body text size. Controls cast soft shadows straight down onto their panel, longer under tall parts (the knob's shadow reaches about a fifth of its diameter). Wells are black, rounded, with their own rim.
- **Radii.** Page cards: nearly twice the body text size, with an inner frame nested concentrically. Module panels: tighter, a little over the body text size. Keys: about a ninth of the key's side. Every control in the chrome is a full pill, including the active segment of a segmented control and the tag chips. Text fields are soft lozenges (radius about a third of their height) or full pills.
- **Typography.** One neutral grotesque sans for nearly everything, and **one monospaced face** for a small label role: tags, counters and indices in uppercase with open tracking, at about 0.7× the body size. Display headings are large (the hero about 6× the body size, section headings about 4×), in a **regular to medium weight**, with tight tracking and a line height close to 1. Card titles are about 1.5× body, medium weight. The lead paragraph is about 1.25× body in the muted tone. Body is regular. On hardware, panel titles and key legends are semibold to bold, about 1.4× body, tightly tracked, in near-black on pale faces.
- **Density.** Chrome is generous: card padding about 2× body, sections separated by 12× body or more, text columns no wider than about half the container. The showcase is the opposite: tight gutters, every face full.
- **Icons.** Thin line icons with rounded ends, in the text colour. An icon gets a tile only inside a navigation menu, where the tile is small, rounded and saturated.
- **Motion.** Keys travel their full wall and return fast; hover barely changes anything. A few things live on their own: the pixel face on the screen blinks, a row of chips drifts sideways, a stack of colour cards slides over each other as the page scrolls, text sharpens into place when a section arrives. A pause control and a sound toggle sit next to the showcase.

### The showcase

- It is **one device**: about two thirds of a wide viewport, wider than tall (about 16:9), centred, introduced by a short centred heading and three lines of text.
- It is a **grid of modules of unequal width** in two rows, where one tall module can take the place of two stacked ones. At phone width the same modules are regrouped into a narrower grid that still has unequal cells; they are not stacked one per row.
- It contains about seven kinds of part and no more: a brand plate, a bank of three keys in a bed, a large pixel screen, a perforated grille over a knob, a strip of paper leaving a slot, a patch bay with cables, a split-flap clock with a switch.
- **Every part works and they talk to each other**: pressing a key changes what the screen, the paper and the cables show; the knob changes how many holes of the grille are lit; the clock's digits can be set. One line of plain text under the device says what just happened.
- **Module layout.** Title at the top left, a small status ornament at the top right (one LED, three dots, a row of tick bars, a switch), the instrument filling the middle, sometimes a caption row at the bottom (a label on the left, a muted note on the right). No paragraph ever sits on a module.
- **Materials are distributed, not repeated**: roughly two pale modules, two dark ones, one orange, one violet. Two modules of the same accent never touch.

### Components the reference shows that we also have

- **Key.** Footprint close to square, wall included (about 9× the body size a side). The wall is about a **sixth** of the total height, a darker shade of the face, with one soft vertical sheen. The face is slightly wider than tall (about 1.2 : 1) and is **dished**: a soft lighter line runs just inside its edge, so the top reads as a sculpted surface and not as a flat tile. A large glyph at the top left (about a third of the face's width), a bold legend at the bottom left (about 1.5× body), a recessed pill light at the top right (about a sixth of the face's width) that turns a pale yellow-green with a short halo. Keys sit **in a black bed**, almost touching (the gap is about a twentieth of a key). Pressed, the face goes down by nearly the whole wall. In the bank, the chosen key is marked by its light and returns to full height. Keyboard focus is a pale ring around the whole key, wall included.
- **Pixel screen.** A large, nearly square display that is a module by itself: a thick bezel (about a twentieth of the screen's side) with a stepped rim and four tiny screws, about fifty cells across, lit pixels in three colours (light violet, orange-red, pale yellow), each with a short glow. It shows a pictogram, not a line of text.
- **Knob.** About half its module's width (about 7× body across), dark and nearly matte with a pale pointer line; a printed scale of dark ticks around it on the coloured panel (longer, thicker majors) with a minus and a plus at the ends.
- **Split-flap clock.** Four tiles that span almost the whole module, in a deep well with a rim; digits about 4× body tall in the palest tone; two small orange dots as the separator.
- **Switch.** A pill track that fills with the vivid orange when on, a round pale cap, and a soft metal collar instead of an outline.
- **LEDs.** Round or pill, a dark socket ring, a pale warm light with a short halo; used singly or as a short row at a module's top right.
- **Button, segmented control, tag, field, menu, accordion** (chrome). Pill buttons with a leading icon; segmented controls as a pill bed whose active segment is a near-white pill; tags as tiny uppercase mono chips, tone on tone with their card; fields as filled lozenges with a soft edge; menus as floating dark panels with a hairline; a question list as bare rows separated by hairlines, with no card around them.
- **Selection in a list of options.** The chosen row gets a faint tinted plate, a filled radio mark and four small corner brackets in the accent, like crop marks.

### Page composition

- **Alignment alternates.** Centred blocks for the few *moments* (the hero, the showcase's introduction, one oversized figure treated as a graphic object, the closing call to action). Left-aligned headings with a short paragraph for the sections that inform.
- **No two sections share a device.** Among the devices used, each once: a centred hero over the product's own window; the showcase; a mosaic of feature cards of unequal size; one oversized figure with a few short claims; a two-column section where a numbered index on one side follows a stack of flat colour cards on the other; a question list beside its heading; a small even grid of link cards; a grid of flat colour cards, each a different hue; a full-bleed closing image.
- **Feature cards show the thing, not an icon.** Each card holds a small live piece of the product's interface inside an inner frame (sometimes running off the card's edge), with the title and two lines of text at the bottom left. There is no boxed icon and no badge. Cards differ in size, and one card of the group is a flat colour card.
- **No eyebrow labels.** Section headings stand alone. Small uppercase mono tags appear only inside cards, with a counter of the form *n / total* at the opposite corner.
- **Header and footer.** The header is light: mark at the left, navigation pill in the middle, a round icon button and two pills at the right. The footer opens with one large sentence beside four columns of links under small uppercase headings, then a hairline and a line of small print that ends with a mono tag.
- **Hardware appears once.** After the showcase, no screw, key or knob appears again on the page.

## Departures, ranked by visual impact

The ten that change the most, across all levels: **S1** neutral stage and pale modules, **S2** grain and thickness, **P1** one showcase then calm, **S3** controls that fill their module, **S4** lighter type, **S5** fewer and cleaner hues, **S6** no ambient glows, **C1** the keycap, **P2** sections that each have their own device, **S7** two shapes.

### System

**S1 · A neutral stage, and pale objects on it**
- *Reference.* Neutral near-black canvas. On it, most modules are pale or saturated, so the device stands out by value contrast alone; the charcoal modules separate from the canvas by their rim and lip, not by being a lighter brown.
- *Ours.* `color-canvas` is a warm near-black in the dark theme and a cream-family stone in the light theme. In the dark theme the neutral material defaults to ink (`material('neutral', inkDark)`), and its face is a mid brown-grey; the demos also ask for ink themselves (the login console, the first module of the landing device, the portfolio's sketchpad set `tone="ink"`), so most of our devices are brown-grey slabs on a brown-black page. In the light theme the canvas, the glass and the cream panels are all the same beige family. Both themes read as one tint.
- *Direction* (**Decision (operator, 2026-12-28)**). Take the warmth out of the canvas and of the glass tints in both themes: a neutral near-black, and a pale neutral that is clearly less yellow than cream, so that cream reads as a material. Make cream the default neutral material of module panels and raised instruments in **both** themes (objects do not change with the theme); ink is a choice, and a device mixes pale and dark modules. Make the ink face a true charcoal, darker and more neutral than today, that separates from the dark canvas by its top rim and lower lip.

**S2 · Grain and thickness**
- *Reference.* Every moulded face has a fine grain; every panel has a lit top edge and a visible lower lip; keys have a tall wall with a sheen.
- *Ours.* Faces are smooth two-stop gradients. A `module` Card draws its rim and its bevel as one hairline each over a soft shadow, so it reads as a tinted rectangle. There is no grain token and no lip token.
- *Direction.* Add a grain on two faces only, the face of a module panel and the face of a keycap, and a panel lip in the wall shade with a constant thickness (about a third to a half of the body size). Small parts (switch and fader caps, slider thumbs, `Kbd`, pads), the gauge's dial, the level meter's plaque and paper carry no grain: at their size it would read as dirt, and each would add contrast pairs. The grain is generated, fixed (the same on every render, so visual baselines are stable) and bounded: no speck differs from the face under it by more than a contrast ratio of about 1.1 : 1, a ceiling, and text is measured against the worst speck. See visual-language *Grain*.

**S3 · The control fills its module**
- *Reference.* Knob about half the module's width, keys edge to edge in their bed, clock tiles across the whole module.
- *Ours.* `knob-cap-size-md` is about 5× body, and the landing's *Transport* module uses the small one (2.5×): the knob takes under a tenth of the module's width. The eight pads cover under a third of their face; the fader and meter of *Output* stand in a mostly empty teal panel. Docs previews show instruments small and loose in a wide glass box.
- *Direction.* A composition rule: the instrument, with its scale and legend, spans more than half of the module's body, about three fifths, along its main axis (the width for a knob, a bank of keys, a screen or a clock; the height for a fader or a bar meter). The module's padding stays the well inset. Add the large sizes that are missing (a knob of about 7× body, a key of about 9× body; see *API additions*); the flip clock and the dot matrix already scale (font size, pixel size and grid). When a module looks empty, shrink the module, do not add ornament.

**S4 · Lighter type**
- *Reference.* Large headings in a regular to medium weight; hierarchy by size and tone; one mono face for small uppercase tags and counters.
- *Ours.* `font-weight-display` is extra-bold with the tightest tracking, `font-weight-legend` is bold, titles are semibold on glass and on modules alike, and the selected control weight is heavier than semibold. Every demo heading is a block of extra-bold. The landing announces each section with a small lilac eyebrow.
- *Direction* (**Decision (operator, 2026-12-28)** for the headings). By role:

| Role | Today | Direction |
|---|---|---|
| Display on the canvas or on glass (page headings) | extra-bold | regular to medium; may grow (a section heading about 3 to 4× body, a hero up to about 6×) |
| Display on a module (brand-sized words) | extra-bold | unchanged: heavy, rare |
| Legend (keys, big controls) | bold | unchanged |
| Panel title on a module | semibold | unchanged |
| Title on glass (card, dialog, drawer, popover, toast, alert) | semibold | medium, same size |
| Control label | medium | unchanged |
| Selected control on glass (Tabs, Toggle) | heavier than semibold | no weight change: selection is carried by its plate, edge, underline or mark |
| Selected legend on an instrument (Rotary selector) | heavier than semibold | unchanged: a legend printed on hardware, second cue after the pointer's angle |
| Table header row, Avatar initials | semibold (they read the title weight) | medium, the control weight |
| Label (new) | none | the system mono stack, uppercase, about 0.7× body, 4.5:1; see below |

- *The mono label role has a function, not a mood.* Monospace on headings and labels, used for a technical feel, is a commonly cited sign of a machine-made page. The role is kept only where fixed-width characters help: a counter or an index (*n* / *total*, a step number, a version), and, on hardware, a unit or a short footer note whose figures must line up (the caption role stays the default there). It never sets a heading, a title, an eyebrow, body text, a tag or a badge, the label of a button or a field, navigation, or a key's legend. The reference also sets its tags in mono; we do not take that. No font is bundled.

**S5 · Fewer, cleaner hues**
- *Reference.* Two accents in the showcase, both clean and saturated; neutral chrome.
- *Ours.* Four accent materials at a soft saturation (the teal is grey-green, the coral a dusty pink; the orange key fades to peach at its top), teal as the default fill, lilac links and eyebrows, tinted badge plates in several hues, status colours, and three glow hues on the canvas. The landing page shows teal, coral, orange, lilac, yellow light, green meter and violet glow in one screen.
- *Direction* (**Decision (operator, 2026-12-28)**). Orange is the default accent and lilac the second; teal and coral stay available but out of showcase compositions. A view shows at most two accents, and two modules of the same accent never touch. A *view* is what can be on screen together; module panels, keycaps, fills and flat colour cards count, and lights, pixels, status colours, tinted plates, the focus ring and palette pickers do not (visual-language *Proportions*). Accent faces are clean enough to hold against near-black and against cream, with a short face gradient so the lit end does not wash out. Links take no hue. A badge is neutral unless it states a status, or its hue says something the page defines.

**S6 · No ambient glows**
- *Reference.* A flat canvas and one light event.
- *Ours.* Every demo paints large blurred accent glows on the canvas (three on most pages), in both themes, following the earlier *Backdrop* decision of the visual language ("so the glass has something to frost"). This is the single strongest *generated-page* signal on our pages.
- *Direction* (**Decision (operator, 2026-12-28)**). Remove them. Glass on a plain canvas is a calm tint. A page may have one light event, in one hue, placed behind its main object: that allowance is the Observer's reading of the reference, not part of the operator's decision.

**S7 · Two shapes**
- *Reference.* Pills and one large rounded rectangle.
- *Ours.* Pill buttons and toggles next to fields, tab beds and toggle-group beds at `radius-control` (about a fifth of their height, nearly square), tab plates squarer still, and `radius-panel` for cards, modules, dialogs and menus alike. The login card stacks a square tab plate, square-cornered fields and a pill button within a few lines.
- *Direction.* By role, for every surface that has a radius today:

| Part | Today | Direction |
|---|---|---|
| Fields (Input, Textarea, Select and Combobox triggers, Native select, OTP cells), and the new option row | control radius, about a fifth of a control's height | control radius, raised to about a third: a soft lozenge. There is no pill field |
| Toggle group bed and its active segment | control radius | full pills |
| Tabs | a bed and a plate at the control radius | no bed and no plate (C6) |
| Small inner shapes: a highlighted row's plate, a selected table row, a skeleton block, the inner plate of an alert or a toast, a scroll area, the focus rectangle of a fader, lever switch or rotary selector | control radius | a new **inner radius** that keeps today's size, or the concentric radius where nested: they must not grow with the fields |
| Glass card, flat colour card, dialog, drawer | panel radius | a new **card radius**, nearly twice the body size; a frame or a nested card at the inset takes the inner radius |
| Module panel, rack tray | panel radius | panel radius, unchanged |
| Popover, menus, select and combobox lists, hover card, tooltip, toast, alert, table container | panel radius | panel radius, unchanged: at their height the card radius would turn them into pills |
| Keycap, fader cap, Kbd, checkbox | their own radii | unchanged |
| Buttons, chips, badges, header and navigation bars | pill | unchanged |

**S8 · Edges of glass controls**
- *Reference.* Boundaries are a low-contrast hairline plus a change of fill. (It does not meet our 3:1 rule for control boundaries; we do not follow it there.)
- *Ours.* In the dark theme a field is a near-black fill inside a pale outline well above the 3:1 it needs; in the light theme a pale fill inside a dark one. Fields read as wireframe boxes, and a form reads as a stack of outlines.
- *Direction.* Keep 3:1 for the boundary, but reach it with the least contrast that passes (an edge tone just above the threshold, not near-white), and let the fill differ from the surface by a visible step so the field reads as a filled inset first and an outline second.

**S9 · Ornament is small and quiet**
- *Reference.* Two tiny screws on one plate and four in the screen's bezel; a row of tick bars; nothing louder than the control beside it. The chassis is a plain tray with one hairline rim.
- *Ours.* Rack ears with screw heads drawn in high contrast are the loudest marks on the landing and portfolio devices; without ears a rack still draws a band of rails round its tray; embossed label tape is used as a tag style on the landing and the portfolio.
- *Direction.* An ornament never has more contrast than the nearest control. A showcase device passes `ears={false}`, and a rack without ears is the tray alone (C9).

**S10 · A little life, from displays only**
- *Reference.* The screen's face blinks, chips drift, cards stack on scroll; a pause control is provided.
- *Ours.* Pages are still until touched (correct for apps, flat for a showcase).
- *Direction.* The only things that move by themselves are displays showing their own content, where their specs already allow it: frames on a dot matrix, an activity light, a meter fed by the app. We do not take the drifting chips, the scroll-linked cards or the text that sharpens into place: motion never decorates (visual-language *Motion*). Anything that moves for more than five seconds has a visible pause control, which the app draws and wires to the displays' own props. Lowest priority of this group.

**S11 · Density**
- *Reference.* Generous chrome (card padding about 2× body, sections far apart, narrow text columns) around a dense device.
- *Ours.* The reverse. A glass card's padding is three quarters of the body size, the same as a module's, so text cards feel cramped; and the devices are loose (a gutter of three quarters of the body size, half-empty modules).
- *Direction.* Chrome opens up: a glass or flat card's padding goes to about one and a half times the body size; on a page, sections are separated by at least about eight times the body size, and a text column stays under about 65 characters. The device tightens: a rack gutter of its own, about half the body size, the same for the tray's padding, and modules sized to their instruments (S3). The shared gutter keeps its size where a channel strip reads it.

### Components

**C1 · Keycap**
- *Reference.* Near-square footprint, wall about a sixth of the height, dished face, large glyph, keys in a black bed.
- *Ours.* A 1.25 : 1 slab with a wall about a twelfth of its height (`depth-raised-high`, which the fader cap and the channel strip also read), a single flat gradient, no glyph on any key of the five demos, and no bed: keys stand apart on the panel with a drop shadow each. Because the wall is thin, the press and the latch are hard to see.
- *Direction* (**Decision (operator, 2026-12-28)** for the proportions, the wall and the bed). A near-square footprint; a taller wall of its own, the key wall, about a sixth of the height, with one soft sheen; a dished face; a large size; a glyph in showcase use. Keys in a group sit in a key bed with a gap of about a twentieth of a key. Latching stays as specified; with the taller wall it becomes visible. Amended in [keycap.md](keycap.md).

**C2 · Card `module` (the panel)**
- *Reference.* A slab with rim, grain and lip; title top left, status ornament top right, optional caption row.
- *Ours.* The anatomy is already right: the card spec has the header aside for a status and a footer with a name at the start and a muted caption at the end. What differs is the drawing (thin and smooth, S2) and the use: the card spec lets the body hold "text, fields, lists", and the demos put paragraphs on teal and coral faces (the landing's feature cards) and use four module faces as radio cards (the settings accent picker).
- *Direction.* Rim, grain, lip (S2). On a module the body holds instruments, legends and short captions only. Amended in [card.md](card.md).

**C3 · Knob**
- *Reference.* Large, dark, nearly matte, with a pale pointer and a dark printed scale.
- *Ours.* One finish, pale aluminium, usually at the small size; on a pale or coloured panel it is a pale disc that does not anchor the module.
- *Direction* (**Decision (operator, 2026-12-28)** for the finish). A large size, and a dark finish with a pale pointer for pale and accent panels. Aluminium stays the default because it holds on every surface without help; the dark finish carries a pale edge line round its collar so that it holds on dark ones too. Amended in [knob.md](knob.md).

**C4 · Dot matrix**
- *Reference.* A screen-sized, nearly square display with a thick stepped bezel, showing a pictogram in three pixel colours.
- *Ours.* The component can already do this: its spec has a bezel thicker than the reference's (about a sixteenth of the shorter side), a reflection band, two pixel sizes, bitmaps in three colours and frames. The difference is use: the demos show a line or two of pale yellow text at the medium size, and in the search demo the screen repeats a count that is printed in text beside it.
- *Direction.* A usage rule, added to [dot-matrix.md](dot-matrix.md): in a device the dot matrix is the face, large, showing a picture; it never repeats text that sits next to it. Nothing in the component changes.

**C5 · Switch**
- *Reference.* Accent fill, pale cap, soft metal collar.
- *Ours.* A recess with two boundary lines, a dark rim and a pale edge line all round, which carry 3:1 on pale and on dark surfaces. On dark surfaces the pale line is the first thing seen. The fill is teal.
- *Direction.* We do not take the collar: a raised collar is lit along its top where our recess is lit along its bottom, and the two lines are what makes the switch hold on every surface. Both lines stay; the pale one takes the quietest tone that still reaches 3:1 and stays a hairline, so the fill and the cap are seen first. The fill is orange by default (**Decision (operator, 2026-12-28)**). Amended in [switch.md](switch.md).

**C6 · Tabs, Toggle group**
- *Reference.* Either text with an underline, or a pill bed with a near-white pill segment.
- *Ours.* A bed, a raised plate with an edge, a heavier label and an underline, all at once, with near-square corners. In the settings demo the vertical tab list shows the underline under a plate.
- *Direction.* Tabs: text items with no bed and no plate; the active tab is in the primary tone with an underline at 3:1, the others in the muted tone; in a vertical list the underline becomes a bar along the leading edge. Toggle group: a pill bed, and a raised glass pill with its 3:1 edge for the active segment (decision 6: it does not take the contrast neutral). Neither changes the label's weight. Each state keeps one non-colour cue at 3:1, as the accessibility standard requires.

**C7 · Input, Select, Textarea**
- See S7 and S8: a soft lozenge, a filled inset, the quietest edge that passes.

**C8 · Badge and tags**
- *Reference.* Tiny uppercase mono chips, tone on tone; neutral small tags in lists.
- *Ours.* Pill badges on tinted plates in several hues inside one card (the search results), and `EmbossedLabel` used as a tag.
- *Direction.* A badge is raised glass by default and takes a status plate for a status. An accent plate is used only where the hue says something the page defines (a channel, a category with a key), never to decorate. Tags stay in the sans (S4). `EmbossedLabel` stays an instrument: a label stuck on a module, not a tag on glass.

**C9 · Rack**
- *Reference.* A plain tray: one hairline rim, padding equal to a tiny gutter, almost no ornament.
- *Ours.* The rack spec already makes the tray's padding equal to the gutter and makes the ears a prop. The real differences are three: the gutter itself is larger (three quarters of the body size); a rack without ears still draws rails, a band of chassis round the tray, so the tray has a double edge; and `ears` is on by default, with screws in a pale metal that is the loudest mark on a dark chassis.
- *Direction.* A rack gutter of its own, about half the body size. Without ears, no rails: the tray with its rim is the whole chassis. Screws no louder than the nearest control. A new part, `Rack.Cell`, gives a module a share of its row and stacks modules inside a row, so that a device can be a mosaic. A showcase device passes `ears={false}`; whether the default changes is *Still open*. Amended in [rack.md](rack.md). For phone widths see P6.

**C10 · Fader, Level meter, Flip clock, LED**
- The fader and the meter have no counterpart on the reference; they follow S2 and S3 (they are thin and small in a large panel today), and the fader's fill is orange by default. The flip clock and the LED are close to the reference: use them larger (the flip clock is sized with its font size), change nothing else. The level meter's plaque and the gauge's dial follow the neutral default and become cream in both themes.

**C11 · Accordion**
- *Reference.* Bare rows with hairlines and generous height.
- *Ours.* The component is already bare rows with hairlines; the demos wrap it in a glass card.
- *Direction.* A usage point: on a page, do not wrap it in a card; inside an app panel, the panel is its surface. Nothing in the component changes.

### Page composition

**P0 · What a page of ours never does**

These are the patterns that make a page read as generated. They are forbidden on the documentation site and on the demos, whatever the section:

1. The same skeleton repeated section after section: an eyebrow, a heading and a one-line subtitle, centred, above a grid.
2. A grid of identical cards, each an icon in a box, a title and a paragraph.
3. A card inside a card as a layout device. (The one level of glass in glass that the card spec allows is for an app panel that groups sub-items; an inner frame that shows a live fragment is a frame, not a card.)
4. A row of big numbers used as decoration. A figure appears only if it is true, means something on that page and stands alone as the section's point.
5. Accent-tinted links and accent-tinted eyebrows. Links have the text colour and an underline; there are no eyebrows.
6. Decoration that states nothing: an instrument that controls and reads nothing, a badge that carries no information, a mono tag for mood, a glow, a gradient on text, an ornament louder than the control beside it.

**P1 · One showcase, then calm**
- *Reference.* Hardware once, as one device; never again on the page.
- *Ours.* Hardware on almost every section: label tape as tags, tube digits and LED rows inside feature cards, gauges in a specification card, a lever switch as the theme toggle in a navigation bar, channel strips as skill meters.
- *Direction.* One device per page, placed where the page makes its point. Everything else is glass, type and space. An instrument outside the device must pass principle 6.

**P2 · Each section has its own device**
- *Reference.* As many layouts as sections; alignment alternates between centred moments and left-aligned information.
- *Ours.* The landing opens seven sections in a row with the same *eyebrow, extra-bold heading, one-line subtitle*, five of them centred, and fills them with cards of one anatomy: six feature cards, three equal quote cards, three equal price cards. The portfolio opens every section with a numbered eyebrow and an extra-bold heading.
- *Direction.* Vary the device per section and keep even grids for true lists (search results, a link index). Mix card sizes in a mosaic. Give a page one graphic moment that is not a card. Left-align sections that inform. See P0, 1 and 2.

**P3 · Feature cards show the thing**
- *Reference.* A live fragment of the product in an inner frame, title and text at the bottom left.
- *Ours.* A boxed icon at the top left, a tag at the top right, a title and a paragraph: the most recognisable template card there is.
- *Direction.* Put a small working piece of glass interface (or nothing) in the card; drop the boxed icon and the tag; anchor the text at the bottom left.

**P4 · Paragraphs never sit on a material face**
- *Reference.* Coloured text cards are flat (no bevel, no lip); slabs hold controls.
- *Ours.* Teal, coral and ink module panels carry feature copy and specification text.
- *Direction* (**Decision (operator, 2026-12-28)**). Text cards are glass. A text that deserves a colour goes on a flat colour card, the new `flat` variant of Card: one of the four accent hues as a clean pastel, near-black text at 4.5:1, text only, never nested. It counts as an accent in the limit of two per view, so we do not take the reference's grid in which every card has a different hue.

**P5 · Header and footer**
- *Reference.* A light header that becomes one floating capsule on scroll; a footer that opens with one large sentence.
- *Ours.* The landing has a full-width bar with a hairline and a navigation pill inside it, under the demo bar: three stacked strips at phone width. The portfolio's pill header is right. Footers are a mark, a tagline and columns of lilac underlined links.
- *Direction.* One capsule; no bar behind it. Links have no hue anywhere: in running text they take the text colour and keep their underline, which is what identifies them; in a list made only of links (a footer column, a navigation bar) they take the muted tone and may show the underline on hover and focus only.

**P6 · Phone width**
- *Reference.* The device regroups into a narrower mosaic that keeps unequal cells; the header shrinks to a mark, two controls and a menu button.
- *Ours.* Racks stack one module per row and keys stack vertically, so the device becomes a long column of half-empty panels.
- *Direction.* The rack spec's reflow rules stand: a module is never narrower than about 12× the body size, rows wrap in source order, nothing scrolls sideways, and the page reflows at a 320 CSS px viewport. So a rack at least about 25× the body size wide keeps two modules side by side, with unequal shares through `Rack.Cell` where the design asks for it; a narrower rack, as on a 320 px wide phone, has one module per line. What removes the "long column of half-empty panels" there is S3, not a mosaic: each module is only as tall as its instrument needs, a bank of keys wraps inside its bed, and the consumer chooses a smaller instrument size for the width. Instruments never scale by themselves.

### Demos

Each list names what was seen on the page and where to take it. The system and component points above apply to all five and are not repeated.

#### Portfolio

- *Seen.* A pill header (good) with a lever switch as theme toggle; a hero with three label-tape tags, the name in extra-bold, and on the right a small rack with ears holding a dot matrix, a small rotary selector and two stat modules (a flip clock and tube digits that only show a number); a filterable grid of six equal project cards; a rack of channel strips whose level meters are skill scores, with a gauge for availability, and beside them a sketchpad module (pads, selector, knobs, meter, key) that actually plays; four equal numbered process cards; an accordion and a table; a contact form.
- *Direction.* Make the playable sketchpad the page's one device and put it in the hero, large, with full faces. Remove the stat modules, the skill meters and the gauge (decoration, and a second and third device; P0, 4 and 6). Disciplines become plain text. Show projects as a mosaic with one featured piece, not six equal cards. The theme toggle is an ordinary control. Set the name large in a regular to medium weight.

#### Login

- *Seen.* Two cards of equal weight side by side: a *Console* module (two lines of dot matrix, three LED status rows, a flip clock, a switch) that mirrors the form's state, and a glass form with tabs, two outlined fields, a checkbox and a full-width pill. Three canvas glows. The console sets `tone="ink"`, and in the dark theme it is brown-grey on brown-black.
- *Direction.* The console mirroring the form is the right idea (hardware that works): make it the object. One slab in cream or true charcoal, a larger dot matrix as its face, LED rows large enough to read as lights, the clock only if it tells something. The form is quiet glass: a pill segmented control or underlined tabs, soft fields, one primary. Different visual weights for the two halves; no glows.

#### Search

- *Seen.* Mostly glass, which suits a search page. An extra-bold heading; an outlined search field; a filter card; a results toolbar where a dot-matrix module repeats the count printed in text beside it; an even grid of result cards (right for results), each with a heart toggle, a waveform well, several tinted badges and a button with an LED.
- *Direction.* Decide whether this page has a device at all. If it does, make it one search console (the query's readout and its state) at the top, not a strip in a toolbar; if it does not, remove the dot matrix. Neutral tags, one waveform colour, a hue only as a small type mark with a key. A large, filled search field at the control radius, a soft lozenge like every field (S7): `Input` has no pill shape and gets none.

#### Settings

- *Seen.* A glass app, which is right. An extra-bold title; a vertical tab list with plate and underline; outlined fields; an *Audio* section with two real instruments (a rotary selector for the buffer, a fader and a knob for the output check); an *Appearance* section where the accent picker is four small module faces used as radio cards; a pill save bar.
- *Direction.* Keep the page as glass and keep hardware to the *Audio* section, as one module whose instruments fill the face. The accent picker shows small swatches of material, not four slabs (a picker's swatches do not count towards the view's two accents). Its options are a natural place for option rows, with their corner brackets (visual-language *Option rows*). Navigation takes one selection cue, the leading-edge bar. A quieter title.

#### Landing

- *Seen.* The standard marketing skeleton: bar and navigation, centred hero with a tinted tag, a device (a rack with ears and four sparse modules that is live: good), then features, a tabbed try-it, specifications, quotes, pricing, questions, newsletter, footer, each introduced by the same eyebrow and heading. Feature cards are module panels with boxed icons, label-tape tags and paragraphs. At least seven kinds of instrument appear outside the device.
- *Direction.* This page is the closest counterpart of the reference and should follow *Page composition* most strictly, P0 first. One device, about two thirds of the viewport, a tight mosaic of full modules in orange and lilac on cream and charcoal, with a line of text under it that says what the last action did. These are ideas, not a layout to trace: which modules the device has, how many, in what order and what they do are our own choices, made from our own instruments, and the page's sections and their order are ours too. The try-it section merges into the device or goes. Each remaining section gets its own layout; hardware does not come back after the device. Quotes and prices are glass, and at most one of those sections is an even grid. A flat colour card, if the page has one, is in orange or lilac, so that it stays within the view's two accents.

#### Documentation site

- *Seen.* The site opens on the first component page. Previews place instruments small and loose in a wide glass box. Headings are extra-bold.
- *Direction.* A home page with one device built from the library, where every control works, as the statement of the system. Previews show an instrument at a size where the material shows; a keycap is previewed on a module or in a key bed (visual-language *Housing*). A page that lists every tone of a component is a tone sheet and is exempt from the limit of two accents.

## Corrections to visual-language.md

These edits are made in [visual-language.md](visual-language.md) in the same PR. Each changed statement is marked there with *visual-refresh*; a mark on a paragraph covers the bullets under it.

1. **Status line.** Notes the amendment and the operator's decisions of 2026-12-28, and points here.
2. **Principles.** Principle 6: "faces are smooth and matte" becomes matte, with a fine grain on the two large moulded faces. The introduction names the flat colour card as the one surface outside both registers.
3. **Space and depth.** A keycap needs a module or a key bed. The chassis' padding equals the gutter. The panel is a slab with a lit top edge and a lower lip, whose shadow is almost absent inside a chassis; the *Panel* elevation row replaces "a slightly darker bottom bevel" with a visible lip of constant thickness. *Raised high* now has two walls: the **key wall** for keycaps, about a sixth of the key's height (the earlier single wall, about a twelfth, made keys read as tiles), and the unchanged raised-high wall for fader caps and pads. *Raised low* is restated against the raised-high wall, as before; its height does not change.
4. **Materials.** Matte plastic gains a grain on module panels and keycaps only, and a keycap's wall one sheen. A *Grain* paragraph defines it: the closed list of faces that carry it, that it is generated and fixed, its one bound (a ceiling), how contrast is measured on it. *Ornament and iconography* adds generated noise to the ways a material may be drawn.
5. **Colour roles, materials table.** Cream is the neutral default in both themes. Ink is a nearly neutral charcoal and no longer the dark theme's default. Orange is the default accent, lilac the second and no longer the colour of links; teal and coral are kept out of showcase compositions.
6. **The operator's decision on the four accents (2026-12-21).** Its sentence on teal as the default is marked superseded and the decision of 2026-12-28 is recorded after it; "the theme's neutral" becomes cream in both themes.
7. **Colour roles, proportions.** Two modules of the same accent never touch (it was "not side by side unless it is deliberate"). At most two accents per view, with the definition of a view and of what counts. Accent faces are clean, with a short gradient. The default material of neutral instruments no longer follows the theme; *Themes* is updated to match.
8. **Surroundings.** The canvas is neutral in both themes, not warm. Key beds take the dark well interior, not "a shade darker than their panel".
9. **Tinted plates.** "A weight change" is no longer one of the cues that come with a plate.
10. **Flat colour** (new subsection). The flat roles of the four accents, with a hover step, for the flat colour card only.
11. **Accent text and Accessibility, *Links*.** Links take no hue: the text colour of where they sit, and an underline, which may show on hover and focus only in a list made only of links.
12. **Light colours and Fills.** Fills are orange by default, not teal. The warning amber must stay apart from the orange material, as the danger red already had to.
13. **Focus.** The ring is also checked against every flat colour.
14. **Shared states.** A tab has no plate: its cue is the underline. On glass, selection never changes a label's weight; a legend printed on an instrument is not concerned. A new subsection, *Option rows*: one radio or one checkbox as a whole row, its anatomy and states, and the corner brackets of its selected state, which never stand alone.
15. **Shape.** The key radius is one value for both key sizes. The control radius goes from about a fifth to about a third of a medium control's height, for fields and option rows only; segmented beds and their active segment become pills; an inner radius keeps the old size for what borrowed the control radius, and for a frame at a card's inset; a card radius is added for glass and flat cards, dialogs and drawers, and the panel radius stays on modules and on the smaller glass surfaces. The gutter in a chassis is given a size and becomes a role of its own. The keycap's proportions are corrected (near-square footprint, face about 1.2 : 1). A *Scale and fill* rule is added, measured along the main axis, for one instrument or for a group.
16. **Typography.** Two families (the sans, and the system mono stack for the label role). Size and tone carry the hierarchy. *Display* is split into page headings (regular to medium, larger) and panel words (heavy). A title on glass is medium, and so are a table's header row and an avatar's initials. A *Label* role is added, with the places where it may and may not appear. Sentence case keeps applying to the sans.
17. **Ornament.** Adds the contrast limit for ornaments, and that showcase compositions leave rack ears off.
18. **Motion.** A display may show content that moves by itself where its spec allows it, and nothing else moves unasked; anything that moves for more than five seconds needs a pause control, which the app draws; under reduced motion such a display shows a still frame.
19. **Two registers.** The key bed joins the keycap in the instrument list. *Housing* is added as a rule of composition, with the list of instruments that carry their own recess, and with the difference between a bank of keys that touch (one bed) and keys spaced apart on a module (the panel). *What a module carries* is added (no paragraphs on a material face). The flat colour card is named as the one surface outside both registers.
20. **Glass register.** The glass tints are as neutral as the canvas, not warm. *Backdrop* is reversed: the canvas is flat and apps do not scatter glows (the operator's decision); a page may have one light event (the Observer's choice). *Out of scope* is updated to match.
21. **Catalogue mapping.** Card gains `flat`. The row for Toggle, Toggle group and Tabs is split: toggles sit on a pill bed with a raised glass pill (which does not take the contrast neutral); tabs are text with an underline, with no bed and no plate, and (**Decision**) a bar along the leading edge in a vertical list, which the row tells apart from the keyboard highlight's marker. Checkbox and Radio can be presented as option rows. Slider and Progress fill with orange by default. Badge: neutral by default, a hue only when it says something. A note says the key bed has its operator decision and its spec.
22. **Accessibility.** Text on a grained face is measured at the worst speck. The focus ring is checked against the flat colours.
23. **For the tokens PR.** Lists the new roles, with the names the rules PR proposes, and corrects "control (glass fields and beds)".

## Component specs amended

Edited in the same PR, surgically; each changed statement is marked *visual-refresh* in its spec, and a superseded operator decision is kept and marked superseded.

| Spec | What changed |
|---|---|
| [keycap.md](keycap.md) | default material cream in both themes; near-square footprint, face about 1.2 : 1; the key wall, about a sixth, with a sheen; dished face; glyph size; a large size (`size`); focus ring round the footprint; a new *Key bed* section (what it is, `columns`, its radius, states, accessibility, when there is no bed); contrast at the worst speck |
| [card.md](card.md) | three variants; the new *Flat* variant (surface, hues, text, contents, rationing, nesting, links, hover, contrast at rest and on hover); module: grain and lower lip, default cream in both themes, body holds instruments only, accents per view; radius per variant; padding no longer computed from the control radius for glass; title weight on glass; glass on a plain canvas as the normal case |
| [knob.md](knob.md) | a large size; a second finish, dark, with its edge line and its contrast reasoning (the earlier "one finish" decision is superseded); the collar as the knob's own recess |
| [rotary-selector.md](rotary-selector.md) | its semibold selected legend is kept, as a legend printed on an instrument; the knob's dark finish is not offered |
| [lever-switch.md](lever-switch.md) | the reason for its single finish no longer cites a knob without a dark finish |
| [photo.md](photo.md) | the paper carries no grain |
| [dot-matrix.md](dot-matrix.md) | a *Use* rule: the device's face, never a repeat of adjacent text |
| [switch.md](switch.md) | fill orange by default (the teal default of the 2026-12-21 decision is superseded); the edge line takes the quietest tone that passes; why the recess stays and the collar is not taken; the cap carries no grain |
| [rack.md](rack.md) | without ears, no rails; a rack gutter of its own; quiet screws; a new part, `Rack.Cell`, for shares and stacks; what a 320 px viewport gets; a pointer to the open `ears` default |
| [gauge.md](gauge.md) | the dial is cream in both themes and carries no grain; the ink dial, its needle role and its pairs no longer apply |
| [level-meter.md](level-meter.md) | the plaque is cream in both themes and carries no grain |
| [channel-strip.md](channel-strip.md) | the default tone is cream in both themes ("the theme's neutral" in the 2026-12-21 decision is superseded); its keys stand on the panel, with no key bed; its panel carries the grain, so contrast is measured at the worst speck |
| [fader.md](fader.md) | fill orange by default (the teal default is superseded); the cap keeps the raised-high wall and carries no grain; the cream cap is no longer a departure from a rule |
| [embossed-label.md](embossed-label.md) | the rule its ink default departs from is restated; ink is no longer the dark theme's default module |
| [pad.md](pad.md) | the pad keeps its wall and does not follow the key wall |

Not edited, after reading them and searching them for the rules that changed (the default neutral, the default accent, the walls, the radii, weight as a cue, grain, finishes, glows): [flip-clock.md](flip-clock.md) (one material, sized with its font size), [led.md](led.md), [led-activity.md](led-activity.md) and [tube-digits.md](tube-digits.md). Tabs, Toggle group, Input, Badge, Accordion, Radio group, Checkbox, Table, Avatar and Kbd have no spec of their own; they follow the visual language as corrected (Kbd reads the neutral default, becomes cream in both themes and carries no grain; Radio group and Checkbox gain the option row of *Option rows*).

## Standards to amend

An Observer does not edit a standard. These sentences now disagree with the specs; a rules PR changes them (drafted as #125), and it is step 0 of the *Order of work*. Line numbers are those of `main` at `47d5e05`. Token names are those the rules PR proposes.

### `docs/standards/styling.md`

1. **Line 11**, the kinds of raw value `tokens.ts` holds ("colours, lengths, shadows, fonts, durations, easings, z-indexes") → add textures: an image generated in code in `tokens.ts`, never a bitmap file. `--fader-texture-grain` is the only one.
2. **Line 29**, "two registers (instruments and glass)" → two registers, and one surface outside both, the flat colour card.
3. **Line 31**, the list of instruments: "**Instruments** (Keycap, Knob, Fader, Slider, Progress, Switch, Led, Level meter, Flip clock, Dot matrix, Kbd, Card `module`)". → Add the key bed, and bring the list in line with the visual language's *Two registers* (it already lacks the instruments added on 2026-12-21). Say that the flat colour card belongs to neither list.
4. **Line 33**: "An instrument whose tone is not set uses the theme's neutral, `--fader-color-neutral-*` (cream in light, ink in dark)." → An instrument whose tone is not set uses the neutral default, `--fader-color-neutral-*`, which is cream in both themes; ink is chosen with `data-tone`.
5. **Line 34**: "A face is `linear-gradient(180deg, var(--_face-top), var(--_face))`; its rim is a hairline top border in `--_rim`, which follows the rounded corners." → Unchanged for every face, plus:
   - The face of a Card `module` panel and the face of a keycap, and no other face, carry `--fader-texture-grain` over that gradient. The token is the pattern itself: one fixed generated image with its strength built in (at most about 1.1 : 1 from the face under it), the same on every render, never random at runtime, never animated, removed in forced colours.
   - A module panel also has a lower lip in `--_wall`, `--fader-depth-panel-lip` thick, that follows the bottom corners. A keycap's face has a dish line just inside its edge, and its wall one sheen.
   - How the grain, the lip, the dish line and the sheen are drawn is for the rules PR to choose, within lines 35 and 48, which do not change: the root's own background and `box-shadow` stay empty, and a `box-shadow` takes one token. So they are layers of the face and wall pseudo-elements, borders, or further pseudo-elements, and never a second shadow.
6. **Line 36**: "The wall height is `--fader-depth-raised-high` or `--fader-depth-raised-low`." → Add a third depth, `--fader-depth-key-wall`, read by Keycap only; `--fader-depth-raised-high` stays for the fader cap, the pad and the channel strip. The rest of the bullet (press and latch travel, easings) applies to all three.
7. **Line 44**: "Hue on glass is a tinted plate (`--fader-color-plate-*` with its `-text`), never a material face." → Unchanged, plus one sentence: the flat colour card is neither glass nor a material face; it is `--fader-color-flat-<accent>` with its `-hover`, `-text` and `-text-muted`, with no gradient, rim, wall, lip, grain, shadow or blur.
8. **Line 49**: "Radii come from the role: `--fader-radius-key`, `-fader-cap`, `-kbd`, `-control`, `-check`, `-panel`, `-pill`. Nested corners stay concentric." → Add `-card` (glass and flat cards, dialogs, drawers) and `-inner` (small shapes inside a surface that are not fields, and a frame at a card's inset). Say that `-control` is for fields and option rows only; that `-panel` is for modules and the smaller glass surfaces; that the rack tray's radius stays derived (the panel radius plus the tray's padding); and that a surface's padding is a value of its own, not `-panel` minus `-control`.
9. **A new bullet under *Shared*** → Typography by role: `--fader-font-family-mono` is used by the label role only; a title on glass takes `--fader-font-weight-title-glass`; on glass, selection does not change `font-weight`; a selected legend printed on an instrument may (the rotary selector's).
10. **A new bullet under *Glass*** → A link has the text colour of where it sits and an underline, and no accent text shade. In a list made only of links (a navigation bar, a footer column) the underline may show on hover and on focus only.

Checked, no change needed: line 35 and line 48 (see 5) and line 50 (motion is removed under `prefers-reduced-motion`: a display that moves by itself then shows a still frame, which is what the sentence says).

### `docs/standards/accessibility.md`

1. ***Visual* 1**: "Check against the darkest and lightest point of gradient faces, and check translucent glass over the worst backdrop…" → Add: on the two grained faces (a module panel, a keycap), check against the lightest and the darkest speck at those points; a speck is at most about 1.1 : 1 from the face under it.
2. ***Visual* 2**: the ring reaches 3:1 "against any material, glass tint or canvas" → against any material, glass tint, flat colour or canvas.
3. ***Visual* 3**: "State is never shown by colour alone: a pressed key also sits lower, a lit LED also glows, a checked switch also moves." → Unchanged, plus: a link is identified by its underline, not by a hue; the corner brackets of a selected option row are an addition and never the only cue.
4. ***Checks***, the sentence on `bun run contrast`: "a PR that adds a colour role a component relies on adds its pair there." → Add: pairs on a grained face are computed at the grain's extremes; the flat colours, at rest and on hover, and the dark knob finish add their pairs.

No change is needed in `components.md`, `clean-room.md` (the mono face is a system stack, so no RFC), `testing.md` or `pull-requests.md`.

## API additions

What the components need and do not have today. These are work items: each is built in its own PR, from the spec named. Nothing in this PR changes code.

| # | Component | Addition | Specified in |
|---|---|---|---|
| 1 | Keycap | `size`: `'md'` (default) or `'lg'` | [keycap.md](keycap.md), *Sizes* |
| 2 | Keycap family | a key bed: a second small component (proposed name `KeyBed`) that takes keys as children, with `columns`, `className` and `render` | [keycap.md](keycap.md), *Key bed* |
| 3 | Knob | `size` gains `'lg'` | [knob.md](knob.md), *Sizes* |
| 4 | Knob | `finish`: `'aluminium'` (default) or `'dark'` | [knob.md](knob.md), *Finish* |
| 5 | Card | `variant` gains `'flat'`; `tone` on a flat card is one of the four accents; `Card.Link` works on a flat card | [card.md](card.md), *Flat* |
| 6 | Rack | a new part, `Rack.Cell`, with `span`: a share of the row's width, and a stack of modules inside a row | [rack.md](rack.md), *Shares and stacks* |
| 7 | Radio group, Checkbox | an option row (proposed name `OptionRow`): one radio or one checkbox as a whole row with a title and a description, whose selected look includes the corner brackets | [visual-language.md](visual-language.md), *Option rows* |

Changes of default or of look, with no new prop, that consumers will see (each needs a fragment in `changes/unreleased/`):

- Keycap, Card `module`, ChannelStrip, the Gauge's dial, the LevelMeter's plaque and Kbd without a tone are cream in both themes.
- Switch, Fader, Slider and Progress fill with orange by default (`tone` default `'teal'` → `'orange'`).
- Keycap is near-square with a taller wall, a dished face and a grained face.
- A Card module, and so a ChannelStrip, has a grained face and a lower lip. No other component gains a grain.
- Glass cards, dialogs and drawers have a larger radius; glass cards have more padding; their titles, and those of popovers, toasts and alerts, are medium weight, as are a table's header row and an avatar's initials.
- Fields are rounder (a soft lozenge).
- Tabs have no bed and no plate; a Toggle group's bed and segment are pills; neither changes weight when selected.
- Links have no hue.
- A Rack has a tighter gutter, and with `ears={false}` it draws no rails.
- New public tokens (*Order of work*, steps 1 to 4).

Checked and **not** needed, although an earlier draft or the review suggested them:

- **Accordion without a surface.** The component already draws bare rows with hairlines and no surface of its own (`src/components/Accordion/Accordion.module.css`: the root has no background, border or radius). The card around it comes from the demos.
- **A narrow layout for Rack.** The rack spec already wraps rows and drops the ears by its own width.
- **Sizes for Flip clock and Dot matrix.** The flip clock is sized with its font size; the dot matrix has two pixel sizes and a free grid.
- **A pill shape for Input.** Every field takes the control radius (S7); the search demo follows.

## What to keep

- **One light from above**, shadows straight down, recesses inverted: already consistent everywhere.
- **State is physical**: press travel, latch, lit light. The mechanism is right; C1 only makes it visible.
- **The split-flap display, the LED with its socket and halo, the pixel grid of the dot matrix, the brushed knob face**: close to the reference at close range. Change their size and housing, not their drawing.
- **The contrast-neutral primary pill**, ghost and secondary buttons, the pill header of the portfolio, hairline rows, floating glass menus: the glass register is the right idea and matches the reference's chrome.
- **Two registers**, and glass for everything that is read: principles 7 and 8 of the visual language stand.
- **Materials that do not invert with the theme**, concentric radii, tabular numerals, everything drawn and nothing bitmapped, system font stacks.
- **The accessibility guards**: the two-tone focus ring, 3:1 boundaries, text measured at both ends of a gradient, opacity floors on glass, reduced motion, reduced transparency, forced colours. The reference is weaker than us on all of these.
- **Both themes.** The reference has only a dark page; the light theme is ours and stays.
- **What the demos already do right**: the landing's device is live; the login console reflects the form; search and settings are mostly glass; result lists are even grids; demo copy says it is made up.

## Motion

Unchanged from the visual language except for S10, which adds no new kind of movement. Observed and worth keeping in mind: the reference's key travels its whole wall in well under a fifth of a second and returns without bounce; hover changes almost nothing on hardware. Its ambient movements (drifting chips, scroll-linked cards, text sharpening into place, a light whose hue shifts) are not taken. Under reduced motion, a display that moves by itself shows a still frame.

## Accessibility

Where we do not follow the reference:

- **Control boundaries.** Its fields and cards rely on edges well under 3:1. Ours keep 3:1 (S8 softens the look inside that limit; C5 keeps the switch's two lines for the same reason).
- **Muted text.** Its secondary grey is used at small sizes; ours stays at 4.5:1, including the mono label role, which is never smaller than about 0.7× the body size.
- **Uppercase.** Only the label role, for at most about three words; screen readers get the text in its normal case.
- **Grain** relaxes no ratio. Only module panels and keycaps carry it; there, text and boundaries are measured against the worst speck at each end of the face, and no speck is further than a ceiling of about 1.1 : 1 from the face under it. The pattern is fixed, so a measurement and a screenshot can be repeated.
- **Links** carry an underline, since they no longer carry a hue.
- **Movement** longer than five seconds has a visible pause control (WCAG 2.2.2) and stops under reduced motion.
- **Selection** never rests on a tint alone. Corner brackets are an addition to a mark and a 3:1 edge; the reference's own selected rows carry a mark too.
- **Focus.** The reference shows a pale ring around the whole key, wall included; ours is two-tone and stays so. With a taller wall, the ring surrounds the footprint, and in a key bed it is drawn above the neighbouring keys.
- **Dark knob finish.** It would vanish on dark surfaces, so it carries a pale edge line at 3:1; aluminium stays the default.
- **Flat colour card.** Text and muted text at 4.5:1 on each of the four colours, at rest and on the hover step; text only, so no control has to be tuned for a pastel. The focus ring is checked against the flat colours.
- **Option rows.** The control's filled mark and the row's 3:1 edge are the cues; the plate and the corner brackets are additions. Keyboard, roles and names are Base UI's.
- **Orange as the default fill** sits closer to the warning colours than teal did. The visual language required only the danger red to stay apart from the orange material; it now requires it of the warning amber too (*Light colours*). The colour step of the *Order of work* checks, in both themes:
  - *with a ratio* (`bun run contrast`): the orange fill against its track (3:1); the cream cap's rim against the orange fill (3:1, switch spec); ink text and muted text on the orange face at both ends of its gradient and at the worst speck (4.5:1);
  - *for hue, with no ratio*, because the contrast script measures luminance and not hue: the warning light, the warning text shade and the warning plate, and the danger ones likewise, each beside the orange face at both ends of its gradient. The PR states the hue difference of each pair and shows the pairs side by side in a story, in both themes, which becomes a visual baseline. "Apart" means that the two are told apart in that story at a glance and that the PR's reviewer agrees; no ratio is required, because a status always comes with a text or an icon and never rests on its colour.

## Still open

1. **The default of `ears` on Rack.** It is `true`, as the operator's brief of 2026-12-21 asked for a frame with rack ears and screws. This spec only says that a showcase device passes `ears={false}`. Whether the default should become `false` is the operator's call. Nothing in the order of work waits for it.

## Order of work

Not a ranking of `docs/gaps.md` (that is a `docs:` PR of its own). Each step is one coherent PR, or a few of the same kind, and each includes the stylesheet edits its tokens force, so that nothing is left half moved. Every step from 1 on changes visual baselines.

0. **Rules** (drafted as #125): amend `styling.md` and `accessibility.md` as listed under *Standards to amend*. Nothing below merges before it, because code follows the standards.
1. **Colour.** Tokens: neutral canvases and glass tints, cream as the default neutral, a true charcoal ink, cleaner accents. Code that goes with them: the `tone` default of Switch, Fader, Slider and Progress becomes `'orange'`; links lose their hue. The contrast script gains the pairs named under *Accessibility* (the orange checks included), and a story shows the orange and status pairs side by side. This step changes every baseline (S1, S5, S6 on the library's side, C5, C10).
2. **Shape.** Tokens: the card radius, the inner radius, the raised control radius, the rack gutter, and paddings of their own for Card, Alert, Toast and Table. In the same PR, mechanically: every stylesheet that borrows the control radius today moves to the inner radius (about fifteen read it), fields keep the control radius, cards, dialogs and drawers move to the card radius, and the Toggle group's bed and segment become pills. Rack reads its own gutter and, without ears, draws no rails (S7, S11, C9 in part).
3. **Type.** Tokens: the page display weight, the glass title weight, the mono family and the label role. In the same PR: titles on glass (Card, Dialog, Drawer, Popover, Toast, Alert), the Table header row and the Avatar initials take their new weights; Tabs and Toggle stop reading the selected weight, which the Rotary selector keeps (S4).
4. **Material.** Tokens: the grain, the panel lip, the key wall, the flat colours. Card (`module`: grain and lip; the `flat` variant) and Keycap (key wall, dish, sheen, grain, `size`) with the key bed (S2, C1, C2, P4).
5. **Instruments.** Knob (`lg`, the dark finish); `Rack.Cell`; quiet screws (S3, C3, C9).
6. **Glass controls.** Fields (the quietest edge that passes), Tabs (no bed, no plate, the leading-edge bar), Badge, and the option row with its corner brackets (S8, C6 to C8).
7. **Pages.** The landing demo rebuilt on *Page composition*; then login, portfolio, settings, search; then the documentation home page.

Steps 1 to 3 do not depend on each other and can be done in any order; 4 to 6 need 1 to 3; 7 needs all of them.

## Out of scope

- Values. Every colour, size and duration is chosen in `src/tokens/tokens.ts` by an Implementer, checked for contrast in both themes.
- New instruments beyond the key bed: a grille over a knob, a cable, a paper strip are seen on the reference and not planned.
- A dark finish for the rotary selector and for the lever switch, which keep their aluminium.
- A grid of flat colour cards in which each has a different hue, ambient movement, a light whose hue shifts, mono tags, a raised collar on the switch, a grain on paper, a pill-shaped field: seen on the reference and deliberately not taken (S5, S10, S4, C5, S2, S7).
- The reference's illustrations, characters, brand glyphs and wording; its layout as such. The composition section gives ideas, not a layout to trace.
- Sound.

## Unknowns

- **Light theme.** The reference has none, so everything said here about the light theme is extrapolated from its dark page.
- **Timings** were judged by eye; none was measured. The scroll-linked card stack and the hue cycle of the hero's light were seen but not timed.
- **Hover and focus** were checked on the header, the main buttons and the keys only. Focus styles of fields and menu rows were not seen.
- **The product window embedded in the hero** (a live application preview) was looked at for density and tone only; its components were not studied.
- **Contrast** on the reference was not measured; the statements under *Accessibility* are judgements by eye.
- **Other pages** (news, marketplace) were seen at their top only. They use the same chrome and add image-led link cards.
- **How the grain is made** on the reference is unknown and does not matter: ours is generated.
- **Whether the grain's bound leaves it visible** is not known until it is drawn: about 1.1 : 1 is a ceiling chosen for contrast, not a measurement of the reference. If a grain within it cannot be seen, the bound is revisited in a spec PR, not in code.
- **Right-to-left** and languages other than French were not looked at.
