---
type: added
component: rack
---

Rack: a chassis that holds module panels (`Card variant="module"`) and makes them read as one device, as compound parts (`Rack.Root`, `Rack.Row`). Modules stack in a recessed tray, or sit side by side in rows that share the width, stretch to the tallest module and wrap at narrow widths. A rack ear on each side, with two screws in oval slots, can be turned off with `ears={false}`, and drops out by itself when the rack is narrower than about 20x the body text. New tokens: `color-chassis-edge`, `shadow-chassis-tray`, `color-engraved-dark`, `color-engraved-light`, `color-slot`, `rack-ear-inline-size`, `rack-screw-size`, `rack-narrow-inline-size` and `rack-module-min-inline-size`.
