---
type: added
component: direction
---

DirectionProvider: sets the reading direction, left to right or right to left, for everything inside it. It wraps its children in a box-less `div` with that `dir`, which the CSS and the text follow, and gives the same direction to Base UI, so the arrow keys, logical sides and swipes follow too. Text goes in a block such as a `p` inside it, since the wrapper starts no paragraph. Nest one to switch direction for a part of the page. `useDirection()` returns the closest provider's direction. Built on Base UI's Direction Provider. The right-to-left notes of the other components now point to it.
