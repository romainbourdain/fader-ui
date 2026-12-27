---
type: added
component: channel-strip
---

ChannelStrip: one channel of a mixing desk, a tall Card module that lays out existing instruments, as compound parts (`ChannelStrip.Root`, `Knobs`, `Keys`, `Lights`, `Light`, `Level`, `Name`). Sections stack in source order with an engraved line between them; the strip keeps its own width in a `Rack.Row`, and when stretched the extra height goes above the Level, so knobs line up along the top of a row and faders and names along the bottom. In the Level section the fader's minimum and the meter's lowest segment sit on one line. The strip is a group named by its Name (plain text or an `EmbossedLabel`), and a light item shows a caption under the consumer's `Led`. No new tokens.
