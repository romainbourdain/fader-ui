---
type: changed
component: tokens
---

Colour, step 1 of the visual refresh. The canvases and the glass tints are neutral in both themes (no brown or beige cast), and chrome text, shadows and glass edges follow. Without a `tone`, Keycap, Card `module`, ChannelStrip, Kbd, the Gauge's dial and the LevelMeter's plaque are cream in both themes (they were ink in the dark theme); pick `tone="ink"` for a dark module. Ink is a true charcoal, darker and nearly neutral. The accent faces (orange, lilac, teal, coral) are cleaner and more saturated, with a shorter gradient. Switch, Fader, Slider and Progress fill with orange by default (`tone` default `'teal'` → `'orange'`; pass `tone="teal"` to keep the old fill). Links take no hue: `HoverCard.Trigger` has the colour of the text around it and keeps its underline. The pale edge line round wells, tracks and sockets is quieter. Token names are unchanged; only values moved.
