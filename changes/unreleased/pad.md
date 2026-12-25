---
type: added
component: pad
---

Pad: a square backlit pad that lights from within when it is struck, like a pad on a sampler. Momentary by default (Base UI's Button): it lights while held and its light dies away after release; `mode="latching"` (Base UI's Toggle) makes it an on/off button that sits halfway down and stays lit while on. `tone` picks the light (`on`, `orange`, `lilac`). Every activation lights it, Enter included (a short strike); a press that slides off the pad rises and goes dark. It is sized from the surrounding text. Reduced motion removes the travel and the afterglow.

Tokens: `pad-face-size`, `pad-face-min-size`, `pad-legend-font-size`, `color-pad-falloff`, `color-pad-rim-hover`, `shadow-glow-pad` and `easing-swap`.
