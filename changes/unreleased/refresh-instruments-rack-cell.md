---
type: added
component: rack
---

Rack: a new part, `Rack.Cell`, with `span` (a whole number from 1, default 1, rendered as `data-span`). In a `Rack.Row`, a cell takes `span` shares of the row's width and stacks the modules it holds, so a device can be a mosaic: a tall module beside two stacked ones. Whatever its span, a cell never gets narrower than an ordinary module (`--fader-rack-module-min-inline-size`); cells that do not fit continue on a new line of the row. A module placed directly in a row that has cells counts as 1 but keeps its own padding and border on top of its share, so it is a little wider than a cell of 1: for exact shares, put every module of the row in a cell. A row without cells behaves as before.
