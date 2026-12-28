# Visual refresh spec

> Status: draft · Source: the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-28 at a wide desktop, a laptop and a phone width (its home page from top to bottom, its hover, press and focus states, and its pricing, teams, news and marketplace pages; it has a dark page only), compared side by side with our documentation site and the five demo pages (portfolio, login, search, settings, landing; PRs #119 to #123, not merged yet) in both themes at the same three widths. Described in our own words; proportions are approximate. · Gap: none yet (operator request, 2026-12-28); see *Suggested order of work*.

## Purpose

[visual-language.md](visual-language.md) was written from the same reference, and 58 components were built from it. Put next to the reference, our pages still do not feel like it. This spec says **what makes the difference**, ranked by how much each point changes what the eye sees, so that implementers can close the distance without opening the reference.

It is a system-level spec, like the visual language: the template sections *Anatomy*, *States and variants* and *Interaction and keyboard* do not apply as such. It changes no component API. It corrects the visual language where that spec was wrong, vague or silent (see *Corrections to visual-language.md*; the edits are in the same PR), and it lists the points on which component specs must be amended before their components are reworked (see *Component specs to amend*).

**Precedence.** Where this spec and a component spec disagree on a point listed under *Component specs to amend*, this spec gives the direction and the component spec is amended first, in a `spec(<id>)` PR, before code changes. Nothing here overrides [accessibility.md](../standards/accessibility.md).

## The diagnosis in one paragraph

Our parts are the right parts, and several are drawn well (the split-flap display, the LED, the pixel grid, the press travel). The difference is in six things around them. (1) Our instruments are **small, sparse and unhoused**: a knob a tenth of its panel's width, keys floating on an empty face, where the reference lets each control fill its module. (2) Our surfaces are **smooth gradients on thin tiles**: no grain, no visible thickness. (3) Our stage is **tinted**: a brown-black or beige canvas with coloured glows, where the reference has a neutral near-black and lets the objects carry all the colour. (4) Our type is **heavy**: extra-bold headings and semibold labels, where the reference sets large headings in a regular weight. (5) We show **too many hues and too many kinds of instrument at once**. (6) We spread hardware over a **standard page skeleton** as decoration, where the reference concentrates it in one working device and keeps the rest of the page quiet.

## Target feel

A calm, almost monochrome page that contains **one object you want to touch**. The page is a neutral dark (or pale) stage with large, light-weight type and a lot of empty space. The object is a compact device made of moulded parts: thick slabs with a fine grain, big keys with tall walls, a deep screen, a large knob with a printed scale. It is dense, tactile and saturated, and every part of it does something. The contrast between the quiet stage and the dense object is the whole effect. Nothing else on the page competes with it.

### Principles that produce it

1. **One showcase, then calm.** Hardware appears as one composed device per page (or per view), not as garnish on every section. Around it the interface is flat and quiet.
2. **The stage has no hue.** Canvas, glass, body text and ordinary controls are neutral. Colour belongs to objects: a material, a light, a display pixel.
3. **Few hues at a time.** A view shows the two neutral materials and at most two accent materials. Status colours stay small (a dot, a light).
4. **Parts have thickness and grain.** A panel is a slab with a lit top edge and a visible lower lip; a key has a tall wall; every moulded face carries a fine grain. Nothing is a flat tinted rectangle with a shadow.
5. **The control fills its module.** A module is sized to its instrument. The instrument, with its scale and legend, takes most of the face; what is left is a title, a status ornament and a caption.
6. **Hardware works.** Every instrument on a page is a real control or a real readout of something on that page. If it does nothing and shows nothing, it is not there.
7. **Size and tone carry the hierarchy, not weight.** Large headings are regular to medium weight with tight tracking; secondary text is the muted tone. Bold is kept for legends printed on hardware.
8. **Two shapes.** Pills for controls, and one large rounded rectangle for panels and cards, nested concentrically. Nothing is nearly square.
9. **Each section has its own device.** No two consecutive sections use the same layout, and evenly sized card grids are kept for true lists.
10. **Modules hold instruments; glass holds reading.** A material face carries controls, legends and short captions. Paragraphs, forms and lists sit on glass or on the canvas.

## What the reference does

This section records the observations the departures refer to. Colours are given by role and family, sizes as ratios of the body text size or of the part itself.

### System

- **Canvas.** One flat near-black that is neutral, not brown: no texture, no gradient, no ambient colour. The only light on it is **one light event** behind the page's main object (a single narrow, bright source, off-centre, whose halo slowly shifts hue) and, at the very end of the page, one full-bleed illustrative field that fades into the canvas under the closing call to action.
- **Chrome.** Cards are one small step lighter than the canvas, with a hairline edge a little lighter again, and no shadow. Text is near-white for primary and a mid grey for secondary. The primary action is a near-white pill with dark text; secondary actions are ghost pills with a hairline, or plain text with a trailing arrow. The header's navigation sits in a pill; once the page scrolls, the whole header (mark, navigation, actions) becomes one floating frosted capsule, which is the only place where frosting is noticeable.
- **Where colour is allowed.** (a) The hardware showcase: a warm off-white, a neutral charcoal, one vivid orange and one clear light violet, and nothing else. (b) A few **flat colour cards**: large cards in one clean, fairly saturated pastel (a light violet, a green, an amber, a sky blue, a salmon), with near-black text, a faint grid of lines like graph paper, and a thin dark outline drawing; they have no bevel, no wall and no shadow. (c) Small things: a character portrait, a status dot, the tile behind a menu icon. The chrome itself is never tinted.
- **Materials.** Moulded plastic with a **fine, even, monochrome grain** on every hardware face (panels, keys, paper): visible at close range, invisible as a pattern. Dark metal on the knob (fine spun brushing, a sweeping highlight, a knurled skirt). Dark glass on the screen, with a faint cell grid, a soft diagonal reflection and a darker vignette. Glossy tube material on cables. Paper with perforated edges and a torn zigzag end.
- **Depth.** A panel is a slab: a bright thin rim along the top edge, a face with a gentle vertical gradient, and a **darker lower lip** that follows the bottom corners. The lip has a constant thickness of about a third to a half of the body text size, whatever the panel's size. Panels sit in a near-black tray (the chassis) with a hairline lighter rim; the tray's padding equals the gutter between panels, which is tiny: about half the body text size, under one percent of the device's width. Controls cast soft shadows straight down onto their panel, longer under tall parts (the knob's shadow reaches about a fifth of its diameter). Wells are black, rounded, with their own rim.
- **Radii.** Page cards: about 1.75× the body text size, with an inner frame nested concentrically. Module panels: about 1.1×. Keys: about a ninth of the key's side. Every control in the chrome is a full pill, including the active segment of a segmented control and the tag chips. Text fields are soft lozenges (radius about a third of their height) or full pills.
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
- **Knob.** About half its module's width (about 7× body across), dark and matte with a pale pointer line; a printed scale of dark ticks around it on the coloured panel (longer, thicker majors) with a minus and a plus at the ends.
- **Split-flap clock.** Four tiles that span almost the whole module, in a deep well with a rim; digits about 3.75× body tall in the palest tone; two small orange dots as the separator.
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

The ten that change the most, across all levels: **S1** neutral stage and pale modules, **S2** grain and thickness, **P1** one showcase then calm, **S3** controls that fill their module, **S4** lighter type and a mono label role, **S5** fewer and cleaner hues, **S6** no ambient glows, **C1** the keycap, **P2** sections that each have their own device, **S7** two shapes.

### System

**S1 · A neutral stage, and pale objects on it**
- *Reference.* Neutral near-black canvas. On it, most modules are pale or saturated, so the device stands out by value contrast alone; the charcoal modules separate from the canvas by their rim and lip, not by being a lighter brown.
- *Ours.* `color-canvas` is a warm near-black in the dark theme and a cream-family stone in the light theme. In the dark theme the neutral material defaults to ink (`material('neutral', inkDark)`), and its face is a mid brown-grey: the landing rack, the login console and the portfolio's device are brown-grey slabs on a brown-black page. In the light theme the canvas, the glass and the cream panels are all the same beige family. Both themes read as one tint.
- *Direction.* Take the warmth out of the canvas in both themes: a neutral near-black, and a pale neutral that is clearly less yellow than cream, so that cream reads as a material. Make cream the default neutral material of module panels and raised instruments in **both** themes (objects do not change with the theme); ink is a choice. Make the ink face a true charcoal, darker and more neutral than today, that separates from the dark canvas by its top rim and lower lip.

**S2 · Grain and thickness**
- *Reference.* Every moulded face has a fine grain; every panel has a lit top edge and a visible lower lip; keys have a tall wall with a sheen.
- *Ours.* Faces are smooth two-stop gradients. A `module` Card draws its rim and its bevel as one hairline each over a soft shadow, so it reads as a tinted rectangle. There is no grain token and no lip token.
- *Direction.* Add a grain role for instrument materials (generated, never a bitmap; the same in both themes; absent from glass, canvas and display glass) and a panel lip in the wall shade with a constant thickness (about a third to a half of the body size). See *Corrections to visual-language.md*, 2 to 4.

**S3 · The control fills its module**
- *Reference.* Knob about half the module's width, keys edge to edge in their bed, clock tiles across the whole module.
- *Ours.* `knob-cap-size-md` is about 5× body, and the landing's *Transport* module uses the small one (2.5×): the knob takes under a tenth of the module's width. The eight pads cover under a third of their face; the fader and meter of *Output* stand in a mostly empty teal panel. Docs previews show raised instruments small and loose in a wide glass box.
- *Direction.* A composition rule: the instrument, with its scale and legend, takes at least about 60 % of the module's face, and the module's padding is the well inset. Add large sizes where they are missing (a knob of about 7× body, a key of about 9× body, split-flap digits of about 4× body, a screen-sized dot matrix). When a module looks empty, shrink the module, do not add ornament.

**S4 · Lighter type, and a mono label role**
- *Reference.* Large headings in a regular to medium weight; hierarchy by size and tone; one mono face for small uppercase tags and counters.
- *Ours.* `font-weight-display` is extra-bold with the tightest tracking, `font-weight-legend` is bold, titles are semibold, and the selected control weight is heavier than semibold. Every demo heading is a block of extra-bold. There is no mono family token and no label role; the landing announces each section with a small lilac eyebrow in the sans.
- *Direction.* Page display type moves to a regular to medium weight and may grow (section headings about 3 to 4× body, a hero up to about 6×). Bold stays for what is printed on hardware (panel display words, key legends). Add a mono family from the system stack and a *label* role (uppercase, open tracking, never under about 0.7× body, 4.5:1). Remove tinted eyebrows.

**S5 · Fewer, cleaner hues**
- *Reference.* Two accents in the showcase, both clean and saturated; neutral chrome.
- *Ours.* Four accent materials at a soft saturation (the teal is grey-green, the coral a dusty pink; the orange key fades to peach at its top), teal as the default fill, lilac links and eyebrows, tinted badge plates in several hues, status colours, and three glow hues on the canvas. The landing page shows teal, coral, orange, lilac, yellow light, green meter and violet glow in one screen.
- *Direction.* At most two accent materials per view, never side by side. Accent faces clean enough to hold against near-black and against cream; keep the face gradient short so the lit end does not wash out. Tags and badges are neutral unless they state a status. Whether teal stays the default accent, and whether coral stays, is an operator decision (see *Open decisions for the operator*).

**S6 · No ambient glows**
- *Reference.* A flat canvas and one light event.
- *Ours.* Every demo paints large blurred accent glows on the canvas (three on most pages), in both themes, following the *Backdrop* decision of the visual language ("so the glass has something to frost"). This is the single strongest *generated-page* signal on our pages.
- *Direction.* Remove them. Glass on a plain canvas is a calm tint. A page may have one light event, in one hue, placed behind its main object. See *Corrections to visual-language.md*, 15.

**S7 · Two shapes**
- *Reference.* Pills and one large rounded rectangle.
- *Ours.* Pill buttons and toggles next to fields, tab beds and toggle-group beds at `radius-control` (about a fifth of their height, nearly square), tab plates squarer still, and `radius-panel` at 1.25× body for cards and modules alike. The login card stacks a square tab plate, square-cornered fields and a pill button within a few lines.
- *Direction.* Raise the control radius to about a third of a medium control's height (a soft lozenge). Segmented beds and their active segment become pills. Raise the glass card radius to about 1.75× body with concentric inner frames; module panels keep a smaller radius (about 1.1× body). The checkbox keeps its own radius.

**S8 · Edges of glass controls**
- *Reference.* Boundaries are a low-contrast hairline plus a change of fill. (It does not meet our 3:1 rule for control boundaries; we do not follow it there.)
- *Ours.* In the dark theme a field is a near-black fill inside a pale outline well above the 3:1 it needs; in the light theme a pale fill inside a dark one. Fields read as wireframe boxes, and a form reads as a stack of outlines.
- *Direction.* Keep 3:1 for the boundary, but reach it with the least contrast that passes (an edge tone just above the threshold, not near-white), and let the fill differ from the surface by a visible step so the field reads as a filled inset first and an outline second.

**S9 · Ornament is small and quiet**
- *Reference.* Two tiny screws on one plate and four in the screen's bezel; a row of tick bars; nothing louder than the control beside it.
- *Ours.* Rack ears with screw heads drawn in high contrast are the loudest marks on the landing and portfolio devices; embossed label tape is used as a tag style on the landing and the portfolio.
- *Direction.* An ornament never has more contrast than the nearest control. Rack ears are optional and off in showcase compositions; the chassis is a plain tray whose padding equals the gutter.

**S10 · A little life**
- *Reference.* The screen's face blinks, chips drift, cards stack on scroll; a pause control is provided.
- *Ours.* Pages are still until touched (correct for apps, flat for a showcase).
- *Direction.* A display may run a short idle loop, and a showcase page may have one ambient movement, with a visible pause control when it lasts more than five seconds and nothing under reduced motion. Lowest priority of this group.

### Components

**C1 · Keycap**
- *Reference.* Near-square footprint, wall about a sixth of the height, dished face, large glyph, keys in a black bed.
- *Ours.* A 1.25 : 1 slab with a wall about a twelfth of its height (`depth-raised-high`), a single flat gradient, no glyph on any key of the five demos, and no bed: keys stand apart on the panel with a drop shadow each. Because the wall is thin, the press and the latch are hard to see.
- *Direction.* A taller wall (about a sixth) with one soft sheen; a dished face (an inner highlight line just inside the edge); a large size; a glyph in showcase use. Keys in a group sit in a well (a key bed) with a gap of about a twentieth of a key. Latching stays as specified; with the taller wall it becomes visible.

**C2 · Card `module` (the panel)**
- *Reference.* A slab with rim, grain and lip; title top left, status ornament top right, optional caption row.
- *Ours.* Thin and smooth; used as a coloured content card (the landing's feature cards put paragraphs on teal and coral faces; the settings accent picker uses four module faces as radio cards).
- *Direction.* Rim, grain, lip (S2). A module holds instruments, legends and short captions only. Give the caption row a place in the card spec.

**C3 · Knob**
- *Reference.* Large, dark, matte, with a pale pointer and a dark printed scale.
- *Ours.* One finish, pale aluminium, usually at the small size; on a pale or coloured panel it is a pale disc that does not anchor the module.
- *Direction.* A large size, and a dark finish with a pale pointer for use on pale and accent panels. The knob spec decided a single finish for contrast reasons, so this needs its spec amended first (see *Open decisions for the operator*).

**C4 · Dot matrix**
- *Reference.* A screen-sized, nearly square display with a thick stepped bezel, showing a pictogram in three pixel colours.
- *Ours.* Used only for a line or two of pale yellow text in a thin bezel; in the search demo it repeats a count that is printed in text beside it.
- *Direction.* Use it large and as a picture where it is the showcase's face; give the bezel real thickness at large sizes (about a twentieth of the screen's side) and a faint reflection. A dot matrix never duplicates text that sits next to it.

**C5 · Switch**
- *Reference.* Accent fill, pale cap, soft metal collar.
- *Ours.* A pale outline ring around the track (the 3:1 bezel) is the first thing seen; the fill is teal.
- *Direction.* Draw the bezel as a collar with a lit top and a shaded bottom that still passes 3:1 where it must, and take the fill from the view's accent.

**C6 · Tabs, Toggle group**
- *Reference.* Either text with an underline, or a pill bed with a near-white pill segment. One cue each.
- *Ours.* A bed, a raised plate with an edge, a heavier label and an underline, all at once, with near-square corners. In the settings demo the vertical tab list shows the underline under a plate.
- *Direction.* Tabs: text and underline, with no bed and no plate. Segmented control: a pill bed and a pill segment. Which fill the active segment takes is an operator decision (see *Open decisions for the operator*).

**C7 · Input, Select, Textarea**
- See S7 and S8: a soft lozenge, a filled inset, the quietest edge that passes.

**C8 · Badge and tags**
- *Reference.* Tiny uppercase mono chips, tone on tone; neutral small tags in lists.
- *Ours.* Pill badges on tinted plates in several hues inside one card (the search results), and `EmbossedLabel` used as a tag.
- *Direction.* A neutral tag by default, a mono label style for counters and categories, a hue only for a status. `EmbossedLabel` stays an instrument: a label stuck on a module, not a tag on glass.

**C9 · Rack**
- See S9: plain tray, gutter-sized padding, ears optional, quiet screws; at phone width a grid that keeps unequal cells instead of one module per row.

**C10 · Fader, Level meter, Flip clock, LED**
- The fader and the meter have no counterpart on the reference; they follow S2 and S3 (they are thin and small in a large panel today). The flip clock and the LED are close to the reference: use them larger, change nothing else.

**C11 · Accordion**
- *Reference.* Bare rows with hairlines and generous height.
- *Ours.* The same rows inside a glass card.
- *Direction.* On a page, drop the card; keep it inside an app panel.

### Page composition

**P1 · One showcase, then calm**
- *Reference.* Hardware once, as one device; never again on the page.
- *Ours.* Hardware on almost every section: label tape as tags, tube digits and LED rows inside feature cards, gauges in a specification card, a lever switch as the theme toggle in a navigation bar, channel strips as skill meters.
- *Direction.* One device per page, placed where the page makes its point. Everything else is glass, type and space. An instrument outside the device must pass principle 6.

**P2 · Each section has its own device**
- *Reference.* As many layouts as sections; alignment alternates between centred moments and left-aligned information.
- *Ours.* The landing opens seven sections in a row with the same *eyebrow, extra-bold heading, one-line subtitle*, five of them centred, and fills them with cards of one anatomy: six feature cards, three equal quote cards, three equal price cards. The portfolio opens every section with a numbered eyebrow and an extra-bold heading.
- *Direction.* Vary the device per section and keep even grids for true lists (search results, a link index). Mix card sizes in a mosaic. Give a page one graphic moment that is not a card. Left-align sections that inform.

**P3 · Feature cards show the thing**
- *Reference.* A live fragment of the product in an inner frame, title and text at the bottom left.
- *Ours.* A boxed icon at the top left, a tag at the top right, a title and a paragraph: the most recognisable template card there is.
- *Direction.* Put a small working piece of glass interface (or nothing) in the card; drop the boxed icon and the tag; anchor the text at the bottom left.

**P4 · Paragraphs never sit on a material face**
- *Reference.* Coloured text cards are flat (no bevel, no lip); slabs hold controls.
- *Ours.* Teal, coral and ink module panels carry feature copy and specification text.
- *Direction.* Text cards are glass. A flat colour card would be a new surface that the library does not have; see *Open decisions for the operator*.

**P5 · Header and footer**
- *Reference.* A light header that becomes one floating capsule on scroll; a footer that opens with one large sentence.
- *Ours.* The landing has a full-width bar with a hairline and a navigation pill inside it, under the demo bar: three stacked strips at phone width. The portfolio's pill header is right. Footers are a mark, a tagline and columns of underlined links.
- *Direction.* One capsule; no bar behind it. Footer links in the muted tone without a hue.

**P6 · Phone width**
- *Reference.* The device regroups into a narrower mosaic; the header shrinks to a mark, two controls and a menu button.
- *Ours.* Racks stack one module per row and keys stack vertically, so the device becomes a long column of half-empty panels.
- *Direction.* Keep at least two unequal columns in a device at phone width and scale the instruments with it.

### Demos

Each list names what was seen on the page and where to take it. The system and component points above apply to all five and are not repeated.

#### Portfolio

- *Seen.* A pill header (good) with a lever switch as theme toggle; a hero with three label-tape tags, the name in extra-bold, and on the right a small rack with ears holding a dot matrix, a small rotary selector and two stat modules (a flip clock and tube digits that only show a number); a filterable grid of six equal project cards; a rack of channel strips whose level meters are skill scores, with a gauge for availability, and beside them a sketchpad module (pads, selector, knobs, meter, key) that actually plays; four equal numbered process cards; an accordion and a table; a contact form.
- *Direction.* Make the playable sketchpad the page's one device and put it in the hero, large, with full faces. Remove the stat modules, the skill meters and the gauge (decoration, and a second and third device). Disciplines become plain text or mono labels. Show projects as a mosaic with one featured piece, not six equal cards. The theme toggle is an ordinary control. Set the name large in a regular to medium weight.

#### Login

- *Seen.* Two cards of equal weight side by side: a *Console* module (two lines of dot matrix, three LED status rows, a flip clock, a switch) that mirrors the form's state, and a glass form with tabs, two outlined fields, a checkbox and a full-width pill. Three canvas glows. In the dark theme the console is brown-grey on brown-black.
- *Direction.* The console mirroring the form is the right idea (hardware that works): make it the object. One slab in cream or true charcoal, a larger dot matrix as its face, LED rows large enough to read as lights, the clock only if it tells something. The form is quiet glass: a pill segmented control or underlined tabs, soft fields, one primary. Different visual weights for the two halves; no glows.

#### Search

- *Seen.* Mostly glass, which suits a search page. An extra-bold heading; an outlined search field; a filter card; a results toolbar where a dot-matrix module repeats the count printed in text beside it; an even grid of result cards (right for results), each with a heart toggle, a waveform well, several tinted badges and a button with an LED.
- *Direction.* Decide whether this page has a device at all. If it does, make it one search console (the query's readout and its state) at the top, not a strip in a toolbar; if it does not, remove the dot matrix. Neutral tags, one waveform colour, a hue only as a small type mark. A large filled pill for the search field.

#### Settings

- *Seen.* A glass app, which is right. An extra-bold title; a vertical tab list with plate and underline; outlined fields; an *Audio* section with two real instruments (a rotary selector for the buffer, a fader and a knob for the output check); an *Appearance* section where the accent picker is four small module faces used as radio cards; a pill save bar.
- *Direction.* Keep the page as glass and keep hardware to the *Audio* section, as one module whose instruments fill the face. The accent picker shows small swatches of material, not four slabs. Navigation takes one selection cue. A quieter title.

#### Landing

- *Seen.* The standard marketing skeleton: bar and navigation, centred hero with a tinted tag, a device (a rack with ears and four sparse modules that is live: good), then features, a tabbed try-it, specifications, quotes, pricing, questions, newsletter, footer, each introduced by the same eyebrow and heading. Feature cards are module panels with boxed icons, label-tape tags and paragraphs. At least seven kinds of instrument appear outside the device.
- *Direction.* This page is the closest counterpart of the reference and should follow *Page composition* most strictly. One device, about two thirds of the viewport, a tight mosaic of full modules in at most two accents, with a line of text under it that says what the last action did. The try-it section merges into the device or goes. Each remaining section gets its own layout; hardware does not come back after the device. Quotes and prices are glass; at most one of those sections is an even grid.

#### Documentation site

- *Seen.* The site opens on the first component page. Previews place raised instruments small and unhoused in a wide glass box. Headings are extra-bold.
- *Direction.* A home page with one device built from the library, where every control works, as the statement of the system. Previews of raised instruments stage them on a module or in a well, at a size where the material shows.

## Corrections to visual-language.md

These edits are made in [visual-language.md](visual-language.md) in the same PR. Each is marked there with *visual-refresh*. Statements carrying an operator decision are not edited (see *Open decisions for the operator*).

1. **Status line.** Notes the amendment and points here.
2. **Principle 6.** "Faces are smooth and matte" becomes matte with a fine grain. The old wording explains S2.
3. **Space and depth.** The chassis' padding equals the gutter. The panel is described as a slab with a lit top edge and a lower lip, whose shadow is almost absent inside a chassis; the *Panel* elevation row replaces "a slightly darker bottom bevel" with a visible lip of constant thickness. The *raised high* wall is corrected from about a twelfth to about a sixth of a keycap's height (the earlier figure produced keys that read as tiles; C1), and *raised low* is restated against the new wall so that its own height does not change.
4. **Materials.** Matte plastic gains the grain and one sheen on tall walls. A *Grain* paragraph defines it: generated, the same in both themes, absent from glass, canvas, display glass and metal, without effect on measured contrast. *Ornament and iconography* adds generated noise to the ways a material may be drawn.
5. **Colour roles, materials table.** Cream is the neutral default in both themes; ink is described as a nearly neutral charcoal, and is no longer the dark theme's default.
6. **Colour roles, proportions and themes.** Adds the limit of two accent materials per view. The default material of neutral instruments no longer follows the theme (S1); *Themes* is updated to match.
7. **Surroundings.** The canvas is corrected from "warm" to neutral in both themes (the reference's canvas is not brown; S1).
8. **Shared states.** A tab is named as the one glass selection that has no plate (see 13).
9. **Shape.** The control radius goes from about a fifth to about a third of a medium control's height, and segmented beds and their active segment become pills (S7). Glass cards get a larger card radius, apart from the tighter module panel radius. The key radius is said to be one value whatever the key's size. The keycap's proportions are corrected (near-square footprint, face about 1.2 : 1). The gutter in a chassis is given a size. A *Scale and fill* rule is added (S3).
10. **Typography.** Two families (the sans, and a mono for the label role). *Display* is split into page headings (regular to medium, larger) and panel words (heavy). A *Label* role is added. Sentence case keeps applying to the sans, and the label role is uppercase. A sentence states that size and tone carry the hierarchy (S4).
11. **Ornament.** Adds the contrast limit for ornaments and makes rack ears optional (S9).
12. **Motion.** Adds the idle loop of a display, the one ambient movement of a showcase and the pause control, and says they do not run under reduced motion (S10).
13. **Catalogue mapping.** The row for Toggle, Toggle group and Tabs is split: toggles sit on a pill bed with a raised pill; tabs are text with an underline, with no bed and no plate (C6).
14. **Two registers.** Adds *Housing* (a raised instrument sits on a module or brings a well or bed; small instruments sit on glass) and *What a module carries* (no paragraphs on a material face) (S3, P4).
15. **Glass register, *Backdrop*.** Reversed: the canvas is flat, apps do not scatter glows, a page may have one light event. *Out of scope* is updated to match (S6).
16. **For the tokens PR.** Lists the new roles: grain, panel lip, mono family and label role, page display weight, the two radii, large instrument sizes.

One sentence is left as it is although it now reads loosely: the operator's decision on the four accents (2026-12-21) says that a component whose material is optional "defaults to the theme's neutral". With correction 6 that neutral is cream in both themes.

## Component specs to amend

Before the matching component is reworked, an Observer amends its spec on these points (no new observation of the reference is needed; this spec is the source):

| Spec | Points |
|---|---|
| `keycap.md` | default material (cream in both themes), proportions (near-square footprint, face about 1.2 : 1), wall about a sixth, dished face, sheen on the wall, large size, glyph size, the key bed |
| `card.md` | module: default material (cream in both themes), grain, rim and lip, the tighter radius, caption row, "no paragraphs"; glass: the larger radius and the inner frame |
| `knob.md` | a large size; a dark finish (operator decision) |
| `dot-matrix.md` | screen-sized use, bezel thickness at large sizes, reflection, "never duplicates adjacent text" |
| `switch.md` | the bezel drawn as a collar |
| `rack.md` | padding equal to the gutter, ears optional, quiet screws, the phone-width mosaic |
| `flip-clock.md`, `fader.md`, `level-meter.md` | large sizes and the fill rule only |

Tabs, Toggle group, Input, Badge and Accordion have no spec of their own: their changes follow the visual language as corrected, and decision 3 under *Open decisions for the operator*.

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

Unchanged from the visual language except for S10. Observed and worth keeping in mind: the reference's key travels its whole wall in well under a fifth of a second and returns without bounce; hover changes almost nothing on hardware; ambient movements are slow (several seconds per cycle). Under reduced motion, idle loops and ambient movements do not run.

## Accessibility

Where we do not follow the reference:

- **Control boundaries.** Its fields and cards rely on edges well under 3:1. Ours keep 3:1 (S8 softens the look inside that limit).
- **Muted text.** Its secondary grey is used at small sizes; ours stays at 4.5:1, including the new mono label role, which is never smaller than about 0.7× the body size.
- **Uppercase.** Only the label role, for at most about three words; screen readers get the text in its normal case.
- **Grain** must not change a measured contrast: text contrast is measured on the face without grain, and the grain's strength stays below a visible step of the face.
- **Idle and ambient movement** longer than five seconds has a visible pause control (WCAG 2.2.2) and does not run under reduced motion.
- **Selection** never rests on a tint alone; the reference's own selected rows carry a mark and corner brackets, which agrees with our rule.
- **Focus.** The reference shows a pale ring around the whole key, wall included; ours is already two-tone and stays so. With a taller wall, the ring surrounds the footprint, not only the face.

## Open decisions for the operator

1. **Accents.** The visual language says, as an operator decision (2026-12-21), that there are four accents and teal is the default. The reference's device uses two, a vivid orange and a clear light violet, and no teal. Proposal: keep the four, limit a view to two (already added), make orange and lilac the pair used in showcase compositions, and choose whether the default fill stays teal.
2. **Knob finish.** A dark finish beside aluminium (C3) reverses a decision of the knob spec.
3. **Active segment.** Whether the active segment of a segmented control may take the contrast neutral, which the operator reserved on 2026-12-20 for the primary action and checked boxes (C6). The alternative is a raised glass pill with its 3:1 edge.
4. **Flat colour card.** A new surface (flat, saturated pastel, near-black text, no bevel) that is neither glass nor a module (P4). It needs a decision and a variant in the card spec; until then, text cards are glass.
5. **Selected row marks.** Corner brackets on a selected option (seen on the reference's pricing page) as an addition to our selection cues.
6. **A second face.** A bundled mono font would need an RFC; this spec assumes the system mono stack.

## Suggested order of work

Not a ranking of `docs/gaps.md` (that is a `docs:` PR of its own). By impact and dependency:

1. Tokens: neutral canvases, cream as default neutral, true charcoal ink, cleaner accents, type weights and the label role, radii, grain and lip (S1, S2, S4, S5, S7).
2. `card.md` and `keycap.md` amended, then Card `module`, Keycap and the key bed (C1, C2).
3. Large sizes and the fill rule: Knob, Flip clock, Dot matrix, Rack (S3, C3, C4, C9).
4. Glass controls: fields, tabs, segmented control, badge (S7, S8, C6 to C8).
5. The landing demo rebuilt on *Page composition*; then login, portfolio, settings, search; then the documentation home page.

## Out of scope

- Values. Every colour, size and duration is chosen in `src/tokens/tokens.ts` by an Implementer, checked for contrast in both themes.
- Component APIs, and new components (a key bed, a grille, a cable, a paper strip are described only as ideas).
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
- **Right-to-left** and languages other than French were not looked at.
