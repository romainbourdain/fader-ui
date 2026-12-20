# Card spec

> Status: draft · Source: operator's reference screenshot (2026-12-18) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-20 (its hardware showcase for module panels; its feature cards, menus and header for glass; dark page only), described in our own words, plus the operator's decision on the two registers (2026-12-20). Statements marked **Decision** are fader-ui choices the reference does not show. · Gap: `card`

## Purpose

A card groups related content on one surface: a title, the content, and an optional footer. It comes in two variants, one per register (see *Two registers* in [visual-language.md](visual-language.md)):

- **Glass** (default): the everyday surface for app content, such as settings groups, summaries, list items or a feature tile. It is a frosted glass surface (*Glass register*).
- **Module** (`variant="module"`): an opaque hardware panel in one material. It hosts instruments (keycaps, a flip clock, a knob, LEDs) and makes a group of them read as one device. It is an instrument (*Panel* elevation).

Use glass unless the card's main content is an instrument and the card should look like part of the device. Floating layers (popover, menu, tooltip, hover card, dialog, toast) are also glass, at the *floating* level, but they are not Cards: they are their own components on their Base UI parts and never render a Card. A card never floats, and it has no shadow of its own unless it is a module.

## Anatomy

**Decision:** Card is compound, with parts named for fader-ui. It has no Base UI part, but consumers need to lay out the header and footer freely and choose the heading level, which slot props would make awkward.

1. **Root** (`Card.Root`): the surface. It takes `variant` (`'glass' | 'module'`) and, for modules, `tone` and `screws`.
2. **Header** (`Card.Header`, optional): the top row. It holds a title block at the start and the status slot at the end.
3. **Title** (`Card.Title`): the card's heading.
4. **Description** (`Card.Description`, optional): one or two muted lines under the title.
5. **Status** (`Card.Status`, optional): the top-end slot. On a module it holds a status (LEDs, a switch, a tick strip); on glass it holds a status badge or a single action (a menu button). It aligns with the title's first line.
6. **Body** (`Card.Body`): the content. It holds instruments, text, fields, lists or a nested card.
7. **Footer** (`Card.Footer`, optional): the bottom row. On a module it is usually a name at the start and a muted caption at the end; on glass it holds a caption or actions aligned to the end.
8. **Ornaments** (module only, decorative): two screw heads (`screws` on Root), and `Card.Ticks`, a short row of printed tick marks meant for the status slot.

Header, Body and Footer are separated by space only. **Decision:** no rules or hairlines between them by default; a consumer can add a `Separator`.

## States and variants

### Glass (default)

- *Surface* level from the glass register: the base glass tint over the background blur, a hairline rim, no wall and no shadow. It is smoked in the dark theme and milky in the light theme, where the faint outer outline separates it from the pale canvas.
- **Decision:** no tones. The card has the glass tint only; hue comes from what is inside it (badges, tinted plates, instruments).

### Module (`variant="module"`)

- *Panel* elevation in one material: a matte face with a gentle vertical gradient, a top rim highlight, a slightly darker bottom bevel, and a short soft shadow below.
- `tone`: `cream`, `ink`, `orange` or `lilac`. **Decision:** the default is the theme's neutral instrument material (cream in light, ink in dark). An explicit tone stays the same in both themes, because materials do not invert.
- Title and footer name use the material's **text** role; description and footer caption use its **text muted** role.
- At most about one module in three is orange or lilac (the *Proportions* rule of the visual language).
- `screws`: two small domed screw heads, one in the top-start corner and one in the bottom-end corner, tucked inside the corner radius and never overlapping the title. Off by default.

### Nesting

- **Glass in glass** (**Decision**): one level of nesting. The inner card uses the *inset* tint, a step away from its parent, and keeps the hairline rim. It does not blur again, because blur over blur turns muddy and is costly. *Raised* stays free for the buttons and hovered rows that sit on it. Deeper nesting is not supported: use space, a `Separator` or a list instead.
- **Module in glass**: the intended way to show instruments in an app. The module stays opaque with its own panel shadow; the glass around it does not tint or blur it.
- **Glass in module** (**Decision**): not supported. Glass needs a backdrop to frost, and translucency breaks the instrument look. Subdivide a module with its instruments' own wells.
- **Module in module** (**Decision**): not a pattern. Group modules side by side (a future chassis), or use wells inside one module.
- **Inside floating glass**: a card in a popover or dialog follows the glass-in-glass rule.

### Interactive cards

A card is never a button or a link itself. **Decision:** to make a whole card open something, put one link in the title and let its hit area cover the card. Other controls inside the card sit above that area and stay separately focusable and clickable. Then:

- **Hover** (pointer only): a glass card moves one tint step up (*raised*); a module brightens its face as an instrument does on hover. Neither moves or shrinks.
- **Focus**: when the title link has visible focus, the two-tone focus ring is drawn around the whole card, offset from its edge, not around the title text.
- There is no pressed, selected or disabled card. A selectable card (a radio-like choice) is out of scope.

## Interaction and keyboard

A plain card has no interaction and is not focusable. An interactive card exposes one link (Tab reaches it; Enter follows it), plus whatever controls it contains, in DOM order.

## Motion

None, apart from the hover tint change (the *Glass hover and press* row of the visual language's motion table) or the module face brightening, about 120 ms. Cards never move, and the blur never animates. Under reduced motion the change is instant.

## Visual description

- **Radius**: the panel radius for both variants, whatever the card's size (*Radius by role* in the visual language).
- **Padding** (**Decision**): equal on all sides and chosen for concentric corners: padding = panel radius − the radius of what usually sits at the inset. That is the control radius for glass (fields, segmented beds) and a well's radius for modules. With the visual language's radii, this comes to about two thirds of the panel radius for both variants. Text at the inset does not constrain it. A nested glass card at the inset takes the concentric radius and the same padding as its parent; its own content keeps its usual radii.
- **Header**: the title uses the *panel title* role (semibold, about 1.25× body) and the description the body size in muted text. The status slot is vertically centred on the title's first line. Space between header and body is about half the padding.
- **Footer**: caption-size muted text (the name in body semibold) or compact pill buttons for glass. Space above it is about half the padding.
- **Width and height**: the card fills its container's width and grows with its content. Modules in a grid stretch to the row height, so their footers line up.
- **Glass on backdrops**: over a plain canvas the card is a calm tint; over a canvas glow or an instrument scrolled behind it, the blur turns the backdrop into soft colour. Text stays readable thanks to the minimum tint opacity (*Readability guards*).
- **Themes**: glass changes tint (smoked, milky) and keeps its rim; a module keeps its material and only its shadow strength follows the theme.

## Accessibility

- **Name and role**: Root is a plain `div` by default, not a landmark, and every card does not need a name. **Decision:** Title renders a heading, `h3` by default; the consumer sets the level that fits the page outline. When the card is a major, independent part of a page, the consumer renders Root as `section`, which Card names after its Title (a region landmark), or as `article` for self-contained items in a feed. Do not make every card a landmark.
- **Interactive card**: the link's name is the title text. Other text in the card is not part of the link's name; the description can be referenced as its description.
- **Status slot**: its content brings its own name (a named switch, an LED with a text label). Colour or glow alone never carries the status.
- **Contrast on glass**: title, description and footer text reach 4.5:1 on the glass tint composited over the worst backdrop the library draws, in both themes. Muted text is the main risk. The card's rim is decorative and does not need 3:1, because the card is not a control.
- **Contrast on modules**: each tone's text and text-muted roles reach 4.5:1 at both ends of the face gradient; muted text on orange and lilac is the main risk. A focus ring around an interactive module reaches 3:1 against the module and the surface around it.
- **Ornaments**: screws and ticks are `aria-hidden`.
- **Reduced transparency, no blur support, forced colours**: glass becomes an opaque surface of the same tone (the glass register's fallback). In forced colours both variants become a system-colour surface with a visible border, and ornaments may disappear.

## Out of scope

- Selectable or checkable cards, drag and reorder, collapsible cards (put a `Collapsible` inside), loading states (use `Skeleton`).
- Tinted glass cards and media that bleed to the card's edges.
- The chassis that groups modules (see the visual language's *Out of scope*).
- Floating layers: their own components, as described above.
