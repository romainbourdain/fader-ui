---
type: added
component: card
---

Card: groups related content on one surface, as compound parts (`Card.Root`, `Header`, `Title`, `Description`, `Aside`, `Body`, `Footer`, `Link`). It is frosted glass by default, one tint step lighter when nested in another card, and `variant="module"` makes it an opaque hardware panel in the theme's neutral or a `tone` (cream, ink, orange, lilac) that hosts instruments. A `Card.Link` in the title makes a glass card open something, with a card-wide hit area, a hover tint and a focus ring around the card (`focusRing="inset"` for tight grids). A card rendered as `section` or `article` is named by its title, and it gives its contents the text and muted text roles of its surface (`--fader-color-text-muted-current`). New tokens: `z-card-link` and `z-card-control`.
