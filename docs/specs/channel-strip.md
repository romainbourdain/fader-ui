# Channel strip spec

> Status: draft · Source: the operator's brief of 2026-12-21 (a mixing-desk channel: a tall module that lays out existing instruments, with knobs at the top, keys such as mute and solo, lights, a fader beside a level meter and a name at the bottom; a layout of existing components, not new controls). No reference product was observed; this spec applies [visual-language.md](visual-language.md) and the [card](card.md), [knob](knob.md), [keycap](keycap.md), [led](led.md), [fader](fader.md) and [level meter](level-meter.md) specs, so almost everything here is a fader-ui choice, and the main ones are marked **Decision**. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md); the amended statements are marked *visual-refresh*. · Gap: `channel-strip`

Register: **instrument** (operator decision, 2026-12-21; visual-language *Two registers*). The panel is a `Card` module; every control and display inside it is an existing component with its own spec.

## Purpose

One channel of a mixing desk: a tall, narrow module that arranges the instruments for one source (a voice, an instrument, a bus) in the familiar order, so that several strips side by side read as a mixer and the same control sits at the same height on every channel. It is a layout: it adds no control, no value and no behaviour of its own.

Use it when several sources each have the same set of controls and they should be compared at a glance. Several strips go side by side in a `Rack.Row` (see the [rack spec](rack.md)). For a single group of controls that is not a channel, use a `Card` module.

## Anatomy

From top to bottom. Every part except the Root and the Name is optional.

1. **Root** (`ChannelStrip.Root`): the module panel. **Decision:** it is a `Card` module (`variant="module"`), so it has the same material, panel elevation, radius, padding, `tone` prop and text roles as the card spec describes. It does not accept Card's own parts (Header, Title, Body, Footer); it has its own sections below. It sets its own `role` and `aria-labelledby` (see *Accessibility*) and does not use Card's automatic link to a `Card.Title`, which it has none of.
2. **Knobs** (`ChannelStrip.Knobs`): a column of `Knob`s, each with its label below it (gain, tone, pan…).
3. **Keys** (`ChannelStrip.Keys`): a column of `Keycap`s (mute, solo, record arm…). Each key carries its own status light, as the keycap spec says. The keys stand on the strip's panel, spaced apart, and the section draws no key bed (*visual-refresh*: the panel is their housing; a consumer who wants keys that touch places one key bed of one column in the section).
4. **Lights** (`ChannelStrip.Lights`): a row of **light items** (signal, clip…).
   - **Light** (`ChannelStrip.Light`): one item. It holds one `Led` and takes a `caption` (short visible text, "Clip"), which it shows in caption size under the light. **Decision:** this is the one place where the strip renders something itself, because `Led` has no visible-label part; the `Led` is still the consumer's.
5. **Level** (`ChannelStrip.Level`): a `Fader` with one or more vertical `LevelMeter` bars beside it (two for a stereo channel).
6. **Name** (`ChannelStrip.Name`): the channel's name, at the bottom, like the strip of tape or the writing area at the foot of a desk channel. Plain text, or an `EmbossedLabel` for a hand-labelled look. An `EmbossedLabel` in any tape tone works on every strip tone, including the dark theme's default ink strip under the default ink tape, because the tape always carries its edge line (embossed-label spec, *Depth*); the demonstrated Name uses the defaults.

Between two sections that are both present, a fine **engraved line** runs across the strip (visual-language *Flush*: a dark line with a faint light line just below it). Decorative.

**Decision:** the sections are slots that position what the consumer puts in them. Apart from a light item's caption, the strip never renders a knob, key, light, fader or meter itself and never changes their props: the consumer places the components with their own names, values and handlers.

## States and variants

- **Tone** (**Decision (operator, 2026-12-21, rules PR #53)**): as a Card module (`cream`, `ink`, `teal`, `coral`, `orange`, `lilac`). The default is the Card module's: cream in both themes (the part of the decision that said "the theme's neutral material" is **superseded (operator, 2026-12-28, *visual-refresh*)**). The instruments keep their own looks on every tone, as their specs require.
- **Order** (**Decision**): sections appear in the order the consumer writes them, and the strip never reorders them visually, so the visual order and the source order always agree. The documented and demonstrated order is Knobs, Keys, Lights, Level, Name.
- **Width** (**Decision**): the strip is as wide as its widest section, and at least about 6× the body text size. It does not stretch to its container. Small knobs keep it narrow; medium knobs make a wider strip. **Decision:** the strip declares in its own styles that it neither grows nor shrinks when placed in a row layout, so it keeps this width in a `Rack.Row`, which gives every other child an equal share (rack spec, *Rows*).
- **Height and alignment** (**Decision**): the strip is as tall as its content. When it is stretched taller (in a `Rack.Row`, where modules match the tallest one), the extra space goes between the sections above the Level section and the Level section itself. Knobs therefore line up along the top of a row of strips, and faders and names line up along the bottom, whatever the number of knobs or keys on each channel. The Name keeps the same height on every strip (see *Name* below), so a long name does not lift its channel's fader.
- **Narrow widths**: the strip is narrow by nature and fits a 320 CSS px viewport on its own. A row of strips wraps in the rack (rack spec, *Narrow widths*). The strip never squeezes its instruments: the fader keeps at least its minimum travel (fader spec), and a short viewport scrolls vertically.
- No hover, pressed, focus, selected or disabled state for the strip itself: each instrument has its own. **Decision:** a muted channel is shown by its mute key being on, not by fading the strip; a disabled control is disabled on that control.

## Interaction and keyboard

None of its own. The strip is not focusable and adds no keys. Each instrument keeps its own pattern and keys: knobs and the fader are WAI-ARIA sliders (arrows, Page Up / Page Down, Home / End), keycaps are toggle buttons (Space, Enter). The lights and the level meter are not focusable.

**Tab order** follows the source order: the knobs from top to bottom, then the keys, then the fader. Across strips in a rack, Tab finishes one channel before moving to the next.

## Motion

None of its own. The strip and its sections never move. The instruments animate as their specs say (key press and latch, light fades, meter afterglow), each with its own reduced-motion fallback.

## Visual description

- **Panel**: the Card module panel, with the card's padding and the panel radius. The strip is roughly four to six times as tall as it is wide in its usual arrangement (two or three knobs, two keys, a fader of the default travel).
- **Sections**: each one centres its content across the strip. Space between sections is about the card's padding, with the engraved line in the middle of that space, running across the strip's inner width (from padding to padding).
- **Knobs**: one per line, each with its label under it. **Decision:** one column, not two side by side, so the strip stays narrow and every channel's knobs line up across a row.
- **Keys**: one per line, centred, at their own size. Two keys with short labels ("M", "S") may sit side by side if the consumer wraps them in a row of their own; the section does not do it. Keys showing a single letter need a name that says what they do (see *Accessibility*).
- **Lights**: light items in one row, separated by about one light's width (as the led spec places rows), each light centred over its caption. If they do not fit the strip's width, they wrap onto a second row.
- **Level**: the fader at the inline start and the meter (or meters) at the inline end, side by side with a gutter between them. The fader's scale is on its inline-start side (fader spec), away from the meter. **Decision:** the strip does not stretch either one to match the other: the fader's travel is the consumer's choice and the meter's length is set by its segment count (level meter spec). The demonstrated pairing gives them about the same length.
- **Zero line** (**Decision**): what lines up is not the boxes but the bottom of both scales: the fader's index line at its minimum and the centre of the meter's lowest segment sit on one horizontal line.
  - In the Level section the meter shows no visible label or readout (it is named with `aria-label`, see *Accessibility*), so its box ends at its bezel. The fader's label and readout, when shown, sit under its groove, above the Name.
  - The fader's minimum lies above the bottom of the fader's box by its label-and-readout area (if shown) plus half the cap's length (the groove runs that far past the minimum, fader spec). The meter's lowest segment centre lies above the bottom of its box by the bezel width, the window margin and half a segment. The section lifts the meter by the difference.
  - Every term comes from a token or from the caption role's line height, so the Implementer derives the offset from them (or places both on one shared line of a grid), never from pixels measured on a screenshot. A story shows a fader at its minimum next to a meter with its lowest segment lit, so the line can be checked by eye in the visual tests.
- **Name**: the *panel title* role (semibold, about 1.25× body) in the material's text role, centred. **Decision:** the Name always takes the height of two lines, and a one-line name sits on the upper of the two, next to the fader. A longer name wraps onto the second line rather than being cut off with an ellipsis, so names of one or two lines keep faders aligned across a row. A name that needs a third line breaks that alignment; this is accepted, and names should stay short.
- **Captions** (knob labels, light labels, the fader readout) use the text roles the module provides (card spec, *Text roles for contents*).
- **Room for focus**: no section clips its content, so the focus ring of a knob, a key or the fader, which is drawn outside the control, is never cut off. The padding and section spacing leave room for it.
- **Right-to-left**: the Level section mirrors: the fader moves to the right and the meter to the left, and the fader's scale stays on the outside (its inline-start side). Nothing else changes.
- **Themes**: as a Card module: the material does not change, the shadow strength follows the theme.

## Accessibility

- **Group and name** (**Decision**): the Root has `role="group"`, and ChannelStrip itself sets the Root's `aria-labelledby` to the Name's id (one it generates, or the consumer's own `id` on the Name). Entering a channel, a screen reader announces "Vocals, group", and each control then keeps its own short visible name ("Gain", "Mute", "Level"), so eight channels with a "Mute" key each are told apart by their group. A development warning is logged when a strip has no Name. The Name is not a heading by default, because it sits after the controls it names; a consumer who wants heading navigation renders it as one through the Name's `render` prop (Base UI `useRender`, as in Card).
- **Longer names**: where a product needs each control to carry the channel in its own name (for example so that voice control can say "Mute, Vocals"), the consumer gives that control a name that starts with its visible label (WCAG 2.5.3). The strip does not change names.
- **Sections**: plain containers with no role, so a screen reader does not announce a nested group for every section of every channel. The engraved lines are `aria-hidden`.
- **Single-letter keys**: a key that shows "M" or "S" is given a name that says what it does ("Mute", "Solo") through its `aria-label`; the name starts with the visible letter, so it stays within WCAG 2.5.3. The demonstrated strips show full words ("Mute", "Solo") and one example with letters and those names.
- **Lights** (**Decision**): they are not focusable, so their state must be available as text, and it is announced once. In a light item, the `Led` is in its meaningful mode, with a label that starts with the caption and says the state ("Clip: on", "Clip: off"; led spec). The item hides its visible caption from assistive technology, so a screen reader reads "Clip: on" once, not "Clip: on, Clip". A development warning is logged when the light in an item has no accessible name, because the hidden caption would then leave nothing to read.
- **Meter**: named with `aria-label` ("Level", or "Vocals level"), since it has no visible label in the Level section (see *Zero line*). A meter that has a visible fader next to it still needs its own name and value text (level meter spec).
- **Contrast**:
  - The Name and the captions reach 4.5:1 on every module tone, measured at both ends of the face gradient and at the worst speck of the grain, which the strip's panel carries as every module does (card spec, *Contrast on modules*; *visual-refresh*). Muted captions on the accents (teal, coral, orange, lilac) are the main risk.
  - The instruments keep the contrast their own specs guarantee on every material; the strip changes none of their colours.
  - The engraved lines are decorative and need no 3:1.
  - A light's halo must not lower its caption below 4.5:1 (led spec).
- **Reading order**: the source order matches the visual order (see *Order*), so a screen reader reads from the top knob down to the Name.
- **Forced colours**: as a Card module: a system-colour surface with a visible border. The engraved lines become thin system-colour lines. Each instrument follows its own forced-colours rules.

## Out of scope

- New controls or displays: a pan control is a `Knob`, a scribble screen would be a `DotMatrix` placed by the consumer.
- Audio processing, routing, sends and inserts, linked or grouped faders, and a master section.
- Horizontal strips, two-column knob layouts and a compact (collapsed) mode.
- A selected or highlighted channel, and fading a muted channel.
- A keyboard model across channels (arrow keys from one strip to the next, or a grid of strips).
- Reordering channels by drag and drop.
