---
type: added
component: led-activity
---

Led: an `activity` prop makes a lit light blink (on and off once a second) or pulse (a slow swell and settle that never looks unlit). LedChase: a row of 3 to 12 lights (`count`, 5 by default) that one running light crosses from the inline start to the end, with `lit`, `tone`, `shape` and `label` as on Led. Each activity runs as a burst of about four seconds (whole cycles, at least one pass), then holds steady lit; `continuous` keeps it running, and the consumer must then let the user stop it (WCAG 2.2.2). Every mode stays under three flashes a second per light (WCAG 2.3.1). Under reduced motion nothing moves: the light, or every light of the row, is steadily lit. Activity is never announced and never changes the accessible name.

Tokens: `duration-led-blink`, `duration-led-pulse`, `duration-led-chase-step`, `duration-led-burst`, `easing-led-pulse`, `led-pulse-low` and `led-row-gap`.
