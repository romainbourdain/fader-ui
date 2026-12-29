# Card spec

> Status: draft · Source: operator's reference screenshot (2026-12-18) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-20 (its hardware showcase for module panels; its feature cards, menus and header for glass; dark page only), described in our own words, plus the operator's decision on the two registers (2026-12-20). Statements marked **Decision** are fader-ui choices the reference does not show. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md) (the same public reference, viewed 2026-12-28, and the operator's decisions of that day); the amended statements are marked *visual-refresh*. · Gap: `card`

## Purpose

A card groups related content on one surface: a title, the content, and an optional footer. It comes in three variants: one per register (see *Two registers* in [visual-language.md](visual-language.md)), and a flat colour card that belongs to neither (**Decision (operator, 2026-12-28)**, *visual-refresh*; two variants before):

- **Glass** (default): the everyday surface for app content, such as settings groups, summaries, list items or a feature tile. It is a frosted glass surface (*Glass register*).
- **Module** (`variant="module"`): an opaque hardware panel in one material. It hosts instruments (keycaps, a flip clock, a knob, LEDs) and makes a group of them read as one device. It is an instrument (*Panel* elevation).
- **Flat** (`variant="flat"`; *visual-refresh*): one flat colour for a text that deserves it: a clean pastel, near-black text, no bevel. See *Flat*.

Use glass unless the card's main content is an instrument and the card should look like part of the device, or unless a short text deserves a colour (flat, sparingly; *visual-refresh*). Floating layers (popover, menu, tooltip, hover card, dialog, toast) are also glass, at the *floating* level, but they are not Cards: they are their own components on their Base UI parts and never render a Card. A card never floats, and it has no shadow of its own unless it is a module.

## Anatomy

**Decision:** Card is compound, with parts named for fader-ui. It has no Base UI part, but the header and footer need a free layout (any mix of title, description, aside, captions and actions), which slot props would make awkward. This departs from [components.md](../standards/components.md) *Shape* rule 2.

1. **Root** (`Card.Root`): the surface. It takes `variant` (`'glass' | 'module' | 'flat'`; *visual-refresh*: `'flat'` is new), `tone` (modules and flat cards), and a `render` prop (Base UI `useRender`) to choose its element, such as `section` or `article`.
2. **Header** (`Card.Header`, optional): the top row. It holds a title block at the start and the aside at the end.
3. **Title** (`Card.Title`): the card's heading, `h3` by default. Its `render` prop sets another heading level.
4. **Link** (`Card.Link`, optional, glass and flat cards; *visual-refresh*: glass only before): placed inside the Title, it makes the whole card interactive (see *Interactive cards*). It is not supported inside a module, because modules are never interactive: there it does not stretch over the card, it behaves as a plain link in the title, and a development warning is logged.
5. **Description** (`Card.Description`, optional): one or two muted lines under the title.
6. **Aside** (`Card.Aside`, optional): the top-end slot. On a module it holds a status (LEDs, a switch); on glass it holds a status badge or a single action (a menu button). It aligns with the title's first line.
7. **Body** (`Card.Body`): the content. On glass it holds text, fields, lists or a nested card; on a module, instruments, legends and short captions; on a flat card, text (*visual-refresh*: before, any of these on any card; paragraphs, lists and forms no longer go on a module, see visual-language *What a module carries*).
8. **Footer** (`Card.Footer`, optional): the bottom row. On a module it is usually a name at the start and a muted caption at the end; on glass it holds a caption or actions aligned to the end.

Header, Body and Footer are separated by space only. **Decision:** no rules or hairlines between them by default; a consumer can add a `Separator`.

## States and variants

### Glass (default)

- *Surface* level from the glass register: the base glass tint over the background blur, a hairline rim, no wall and no shadow. It is smoked in the dark theme and milky in the light theme, where the faint outer outline separates it from the pale canvas.
- **Decision:** no tones. The card has the glass tint only; hue comes from what is inside it (badges, tinted plates, instruments).
- **Decision:** no hover, unless the card is interactive.

### Module (`variant="module"`)

- *Panel* elevation in one material: a matte face with a fine grain and a gentle vertical gradient, a top rim highlight, a visible lower lip in the wall shade, and a short soft shadow below, almost absent inside a rack (*visual-refresh*: before, a smooth face with "a slightly darker bottom bevel", which read as a flat tile).
- `tone`: a neutral (`cream`, `ink`) or an accent (`teal`, `coral`, `orange`, `lilac`). **Decision (operator, 2026-12-28)**, *visual-refresh*: the default is cream in both themes (before: the theme's neutral instrument material, cream in light and ink in dark). An explicit tone stays the same in both themes, because materials do not invert.
- Title and footer name use the material's **text** role; description and footer caption use its **text muted** role.
- At most about one module in three is an accent, two modules of the same accent never touch, and a view shows at most two accents (the *Proportions* rule of the visual language; *visual-refresh*).
- **Decision:** a module is never interactive and has no hover. Its instruments react on their own; a card-wide link under knobs and keys would turn a missed press or a drag that ends off a control into navigation.

### Flat (`variant="flat"`)

**Decision (operator, 2026-12-28; *visual-refresh*).** Observed on the reference: a few large cards in one clean, fairly saturated pastel with near-black text, flat, with no bevel, wall or shadow. It is the surface for a text that deserves a colour, so that paragraphs never go on a module.

- **Surface**: one flat colour, the **flat** role of an accent family (visual-language *Flat colour*). No gradient, rim, wall, lip, grain, shadow or blur. It is opaque, and it is the same in both themes.
- `tone`: `teal`, `coral`, `orange` or `lilac`: the four accent families and no other hue. **Decision:** the default is orange, the default accent. There is no neutral flat card (that is a glass card) and no status hue (a status is an `Alert`).
- **Text**: the title uses the flat colour's **text** role (near-black); the description and captions use its **text muted** role.
- **Contents**: text only: a title, a description, a short list, links, and a counter or an index in the *label* role. **Decision:** buttons, fields, glass and instruments are not designed for it, because the glass tints and the contrast neutral are tuned for glass and for the two canvases, not for a pastel. An action on a flat card is a link, or the card itself through `Card.Link`.
- **Rationing**: a flat card counts as an accent in the limit of two per view (visual-language *Proportions*), and two flat cards of the same hue never touch.
- No hover unless the card is interactive, and never a pressed, selected or disabled look.

### Text roles for contents

**Decision:** a card provides text roles to everything inside it, not only to its own parts. A module provides its material's **text** and **text muted** roles; a glass card provides the glass (chrome) text roles of its theme; a flat card provides its flat colour's **text** and **text muted** roles (*visual-refresh*); and the canvas provides the chrome text roles by default. Instruments placed in the Body (knob and fader ticks and scale marks, captions) inherit these roles instead of choosing a material themselves, so their contrast holds on any surface. The Implementer chooses the mechanism, for example setting `color` to the text role and one inherited custom property to the muted role; the tokens PR then creates that one name.

### Nesting

- **Glass in glass** (**Decision**): one level of nesting. The inner card uses the *raised* tint, a step lighter than its parent, and keeps the hairline rim. Fields inside it stay on the *inset* tint, and their edge keeps 3:1 against the raised tint (*Control boundaries*). The inner card does not blur again, because blur over blur turns muddy and is costly. Deeper nesting is not supported: use space, a `Separator` or a list instead.
- **Module in glass**: the intended way to show instruments in an app. The module stays opaque with its own panel shadow; the glass around it does not tint or blur it.
- **Glass in module** (**Decision**): not supported. Glass needs a backdrop to frost, and translucency breaks the instrument look. Subdivide a module with its instruments' own wells.
- **Module in module** (**Decision**): not a pattern. Group modules side by side in a `Rack` (see the [rack spec](rack.md)), or use wells inside one module.
- **Inside floating glass**: a card in a popover or dialog follows the glass-in-glass rule.
- **Flat** (**Decision**, *visual-refresh*): never nested. A flat card sits on the canvas, alone or in a group of cards beside glass cards. It is not placed inside a card, a module, a rack or floating glass, and it holds no card, no module and no instrument.

### Interactive cards (glass and flat, never a module)

A card is never a button or a link itself. **Decision:** to make a whole glass or flat card open something (*visual-refresh*: flat cards added), put a `Card.Link` inside the Title. Its hit area stretches over the card. Other controls inside the card sit above that area and stay separately focusable and clickable. Then:

- **Hover** (pointer only): the card moves one tint step up (*raised*). A nested interactive card, already raised, goes one step further up. It never moves or shrinks. A flat card takes its flat colour's hover step instead, a small step towards its text tone (*visual-refresh*).
- **Focus**: when the link has visible focus, the two-tone focus ring is drawn around the whole card, offset from its edge, not around the title text. **Decision:** the ring needs room. Where cards sit closer than the ring's offset plus width (a tight grid, a card flush with a scroll container's edge), the ring is drawn inset, just inside the card's edge, instead of overlapping a neighbour or being clipped.
- **Cost**: the card-wide hit area means the card's text cannot be selected with the pointer. Cards whose text people copy should not use `Card.Link`; put a plain link or button in the footer instead.
- There is no pressed, selected or disabled card. A selectable card (a radio-like choice) is out of scope.

## Interaction and keyboard

A plain card has no interaction and is not focusable. An interactive card exposes one link (Tab reaches it; Enter follows it), plus whatever controls it contains, in DOM order.

## Motion

None, apart from the hover tint change of an interactive glass card (the *Glass hover and press* row of the visual language's motion table, about 120 ms). Cards never move, and the blur never animates. Under reduced motion the change is instant.

## Visual description

- **Radius**: the card radius for glass and flat cards and the panel radius for modules, whatever the card's size (*Radius by role* in the visual language; *visual-refresh*: the panel radius for both variants before).
- **Padding** (**Decision**, changed by *visual-refresh*): equal on all sides.
  - *Module*: padding = panel radius − the radius of a well at the inset, so a well at the inset stays concentric with the panel. (A key bed is concentric with its keys instead and keeps its own radius, see the keycap spec.) This is the earlier rule, and the value does not change (about two thirds of the panel radius).
  - *Glass and flat*: about one and a half times the body text size. It is no longer derived from the radii: the earlier rule, padding = panel radius − control radius, would shrink to almost nothing with the larger control radius, and the reference's cards are generously padded.
  - A frame at the inset of a glass card (a media frame, a nested glass card) takes the inner radius: the padding is nearly as large as the card radius, so a concentric corner would be smaller still. A nested glass card therefore does not take the card radius. Controls at the inset keep their own radius, and text does not constrain anything. A nested glass card takes the same padding as its parent; its own content keeps its usual radii. **Where they conflict, the padding rule wins:** a module inside a glass card sits at the normal padding and keeps its own panel radius, even though its corners are then not concentric with the glass card's.
- **Header**: the title uses the *panel title* role on a module (semibold, about 1.25× body) and the same size in a medium weight on glass and on a flat card (*visual-refresh*: semibold everywhere before; visual-language *Typography*). The description is at the body size in muted text. The aside is vertically centred on the title's first line. Space between header and body is about half the padding.
- **Footer**: caption-size muted text (the name in body semibold) or compact pill buttons for glass. Space above it is about half the padding. On a module, a caption that is a counter, an index or a unit may use the *label* role (*visual-refresh*).
- **Width and height**: the card fills its container's width and grows with its content. Modules in a grid stretch to the row height, so their footers line up.
- **Glass on backdrops**: over a plain canvas the card is a calm tint, which is the normal case (*visual-refresh*: pages no longer paint glows on the canvas, see visual-language *Backdrop*); over a light event or an instrument scrolled behind it, the blur turns the backdrop into soft colour. Text stays readable thanks to the minimum tint opacity (*Readability guards*).
- **Themes**: glass changes tint (smoked, milky) and keeps its rim; a module keeps its material and only its shadow strength follows the theme; a flat card keeps its colour (*visual-refresh*).

## Accessibility

- **Element and name** (**Decision**): Root is a plain `div` by default, not a landmark. Not every card needs a name. Title is a heading, `h3` by default; the consumer sets the level that fits the page outline through Title's `render` prop. When the card is a major, independent part of a page, the consumer renders Root as `section` (a region landmark) or as `article` for self-contained items in a feed. Card adds `aria-labelledby` pointing at its Title only when Root is a `section`, an `article`, or has an explicit `role`: naming a plain `div` is prohibited in ARIA 1.2. Do not make every card a landmark.
- **Interactive card**: the link's name is the title text. Other text in the card is not part of the link's name; the description can be referenced as its description.
- **Aside**: its content brings its own name (a named switch, an LED with a text label). Colour or glow alone never carries the status.
- **Contrast on glass**: title, description and footer text reach 4.5:1 following the visual language's *Readability guards*: the tint is measured over pure black and over pure white, the lower value is recorded, in both themes, both at rest and on the hovered (raised) tint of an interactive card. Stacked glass is measured as a whole stack: a nested raised card over a surface card, at rest and hovered. Muted text is the main risk. The card's rim is decorative and does not need 3:1, because the card is not a control.
- **Contrast on modules**: each tone's text and text-muted roles reach 4.5:1 at both ends of the face gradient, measured at the worst speck of the grain (visual-language *Grain*; *visual-refresh*); muted text on the accents is the main risk.
- **Contrast on flat cards** (*visual-refresh*): text and muted text reach 4.5:1 on each of the four flat colours. The surface has no gradient and no grain and does not change with the theme, so one measurement per pair is enough at rest; an interactive flat card is measured on its hover colour too, where both still reach 4.5:1. The focus ring of an interactive flat card reaches 3:1 against each flat colour and against both canvases. The card's own edge needs no ratio, because the card is not a control.
- **Reduced transparency, no blur support, forced colours**: glass becomes an opaque surface of the same tone (the glass register's fallback). In forced colours every variant becomes a system-colour surface with a visible border (*visual-refresh*: "both variants" before).

## Out of scope

- Ornaments (screw heads, tick strips) on modules. They are general instrument ornaments and get their own later gap.
- Interactive module cards.
- Selectable or checkable cards, drag and reorder, collapsible cards (put a `Collapsible` inside), loading states (use `Skeleton`).
- Tinted glass cards and media that bleed to the card's edges.
- On a flat card (*visual-refresh*): buttons, fields and instruments, a neutral or status hue, and the faint ruled grid and the line drawing that the reference prints on its colour cards.
- The chassis that groups modules: that is `Rack` (see the [rack spec](rack.md)).
- Floating layers: their own components, as described above.
