---
type: added
component: photo
---

Photo: an image the app supplies, shown as a physical object. `variant="print"` (default) is a print on white paper with a deeper bottom margin, held by tape (`tape`: `top`, `corners` or `none`) and optionally tilted (`tilt`: `left`, `right`); `variant="screen"` shows the picture under fine static scanlines, optionally framed by an ink `bezel`, and switches on once when an image loads (at most three times a second, never under reduced motion). `ratio` sets the window (the image covers it); everything else follows from the width the photo is given. `src` and `alt` are required; a `caption` makes it a figure. A failed image shows its alt in the window instead of the browser's broken-image icon.
