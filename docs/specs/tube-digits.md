# Tube digits spec

> Status: draft · Source: written from the operator's brief of 2026-12-21 (paraphrased: numerals glowing inside clear glass tubes, one tube per digit, for counters and readouts, with a reduced-motion fallback for any digit change effect), with no reference observed. Everything beyond that brief and [visual-language.md](visual-language.md) is a fader-ui choice and is marked **Decision**. · Gap: `tube-digits`

Register: **instrument** (operator decision, 2026-12-21). It follows [visual-language.md](visual-language.md): *Clear glass*, *Light*, *Light colours*, *Typography* (numerals) and *Motion*. Its data model, text alternative and announcements are the [flip clock spec](flip-clock.md)'s, and its flash guard is the one shared by [`LevelMeter`](level-meter.md) and [`DotMatrix`](dot-matrix.md), so every numeric display behaves the same way.

## Purpose

A row of glass tubes, one per character, each lighting a numeral drawn like a glowing wire: a counter, a score, a frequency, a time. It is an **instrument** for a number that is the centrepiece of a module and deserves warmth and presence. Choose it over `FlipClock` when the number should feel lit rather than mechanical, and over `DotMatrix` when only numerals are needed. For numbers inside running text or tables, use plain tabular text.

The component only displays. **Decision:** like `FlipClock`, it never reads the clock or runs a timer ([components.md](../standards/components.md), *Behaviour*): the consumer passes the value and changes it.

## Anatomy

From back to front:

1. **Bezel and well**: a thick, rounded ink bezel with a lighter rim and a short drop shadow, around a *sunken deep* well with a near-black interior that holds every tube. **Decision:** ink in both themes, like every display.
2. **Sockets**: one per tube, a short dark base the tube stands in, at the bottom of the well, with a faint highlight along its top edge.
3. **Mesh** (large displays only, see *Visual description*): inside each tube, behind the numeral, a fine grid of thin dark lines, like the wire screen of a real tube. Faint, decorative, it gives the glass something to sit in front of.
4. **Numeral**: the lit character, drawn as a single wire-like stroke of even width with rounded ends (see *Glyphs*). Lit, it has a pale bright core along the stroke and a warm glow around it.
5. **Decimal dot** (when the value has one): a small round lit dot at the lower right corner of the tube before it (the row always runs left to right, see *Direction*).
6. **Separator** (optional, decorative): between groups, two small glowing dots stacked vertically (for `:`), standing in the well between tubes, without a tube of their own.
7. **Envelope**: the clear glass tube around everything above: a tall rounded column with a domed top, mostly transparent, with a soft vertical highlight band along the side facing the light and a faint rim at the dome (*Clear glass*).

**Decision (operator, 2026-12-21):** the tubes stand in a dark well rather than directly on the surface, and the digits read through the clear glass (*Clear glass* in the visual language). A glowing numeral needs a dark background behind it to keep its contrast, and a pale module, milky glass or a light canvas would not give one. So what reads through the glass is the numeral, the well's near-black and, on large displays, the mesh; the panel itself shows only around the bezel.

Everything drawn is decorative (`aria-hidden`); meaning comes from the text alternative (see *Accessibility*). The bezel makes the display a self-contained object, so it looks the same on a `Card` module and on a glass surface, and it has no prop for what it sits on.

### Glyphs

- **Decision:** the numerals are drawn in code as line drawings, one glyph per character, not set in a font: the library ships no font file (clean-room *Assets*), and system numerals differ from one platform to the next. Each glyph is a single stroke path of even width with round ends and joins, like a bent wire.
- **Decision:** the glyphs are designed for fader-ui on a tall cell (about 3 : 5), not traced from a real tube's cathode shapes, an existing typeface or another product's artwork. The Implementer PR records them as original work (AGENTS rule 17).
- The set: `0`–`9` and `-`. Numerals are tabular by construction: every glyph sits in the same cell.

## Data model

- **Value** (**Decision**, as `FlipClock`): a **string** the consumer has already formatted (`"0042"`, `"07:59"`, `"98.6"`, `"-12"`). The component never pads, rounds or localises.
- **Characters:** each of `0`–`9`, `-` and space (an unlit tube) takes one tube. `.` lights the decimal dot of the tube before it and takes no tube; `:` is a separator between groups and takes no tube.
  - **Decision (`.` edge cases):** a `.` after a space lights the dot of that unlit tube (`" .5"` shows a lone dot, then 5). A `.` with no tube before it (at the start, or right after `:`) or whose tube already has a dot (the second `.` of `"1..2"`) cannot attach, and is handled like any other invalid character below; consumers write `"0.5"`, not `".5"`. **Decision:** any other character is a consumer error: it shows as an unlit tube, a development warning is logged, and the text alternative reads it as a space (the text alternative always follows the value as drawn).
- **Tube count** is the number of tube characters. Consumers keep it fixed (`"0042"`, not `"42"`) so the layout does not jump. When the length changes, the display lays out again with no fade.
- **Direction** (**Decision**, as `FlipClock`): the tubes always run left to right, also in a right-to-left container, as numerals do: the tube row carries `dir="ltr"`, while the display's own placement in the page follows the container's direction.
- **Glow colour** (**Decision**): one, the **pixel orange** display light (*Light colours*), with a paler, almost yellow-white core along the stroke. It is the warm glow the brief asks for and the same light as the flip clock's separators. The decimal dot and separators use the same light.

Proposed API (the Implementer refines it within [components.md](../standards/components.md)): `value` (string), `label` (accessible name, or `aria-labelledby`), `valueText` (spoken text when the characters alone are unclear, such as "98.6 megahertz"), `announce` (`'off' | 'polite'`, default `'off'`), `fade` (boolean, default `true`; `false` changes numerals instantly, see *Motion*). The same names and meanings as `FlipClock`, with `fade` in the place of `flip`.

## States and variants

- **Lit:** each tube shows its numeral glowing.
- **Unlit tube** (space): the envelope and socket only (and the mesh on large displays), no numeral and no glow; the tube still reads as present.
- **Changing:** a tube whose numeral changed is mid-fade (see *Motion*). Only tubes that change move.
- **Decision:** no unlit numerals. A real tube shows the other, unlit wires stacked behind the lit one; drawing them would put ten overlapping shapes behind every numeral and lower its legibility, so only the lit numeral is drawn.
- **Decision:** one look, no tones and no size prop. The numeral's cell is anchored at 1em of the component's font size, so a tube is about 1.6em tall and 0.9em wide; consumers size the display with `font-size`, as on `FlipClock`.
- Not interactive: no hover, focus, pressed or disabled state.

## Interaction and keyboard

None. It is not focusable and takes no input. Accessibility pattern: none (presentational with a text alternative, [accessibility.md](../standards/accessibility.md) *Behaviour* 2), as `FlipClock`.

## Motion

- **What triggers a change effect:** a change of a tube's character after mount. The first render, a length change and a theme change show the value directly.
- **Digit change** (**Decision**): the old numeral fades out with the light-off afterglow (about 250 ms) while the new one fades in with the light-on timing (about 160 ms), both in place, overlapping, so the tube is never dark between two digits and the old wire lingers a little, as a cooling filament does. Nothing slides, flips, scales or blurs.
- **Decision:** a tube goes straight from the old numeral to the new one; it never cycles through the numerals in between.
- **Decision:** if the value changes again during a fade, the tube cross-fades from what it shows to the latest numeral. Intermediate values are dropped, never queued.
- **Decision:** no idle effect. The glow is steady: no flicker, no breathing, no random dimming. A flickering glow is a flash risk and a distraction for no information.
- **Flash guard (WCAG 2.3.1):** **Decision:** the guard shared with `LevelMeter` and `DotMatrix` applies, counting a tube as changed when its numeral, its decimal dot or its lit state changes. The component keeps the union of the tubes that changed during the last second, including the change about to be shown, measured in CSS px at the rendered size. While that union is larger than the WCAG small-area limit (about a quarter of a 341 × 256 CSS px field), each change is shown no sooner than about a third of a second after the previous one, and updates that arrive in between collapse into the latest one. At body sizes a display of a few tubes is well under the limit, so the guard only acts on large displays updated fast (a stopwatch's hundredths in a hero-sized readout). **Decision:** the component may use an internal timer for this limit only; it never reads wall-clock time for its content.
- **Reduced motion:** the new numeral replaces the old one instantly, with no fade. The flash guard stays.
- **Fading off** (**Decision**, as `flip={false}` on `FlipClock`): `fade={false}` gives the same instant change for everyone.
- **Pause (WCAG 2.2.2):** a display that updates by itself for more than five seconds, such as a clock showing seconds or a running counter, is moving content. The consumer drives the updates, so a consumer that updates the value that often MUST give users a way to pause or hide it; the component alone cannot meet 2.2.2.

## Visual description

- **Tube:** a tall rounded column about 0.55 as wide as tall, with a full round dome at the top and a straight base into the socket. The numeral fills about 0.6 of the tube's height, centred a little above the middle, with an even margin of glass around it. The stroke is fine, about a fifteenth of the numeral's height. **Decision:** it is never thinner than about 1.5 CSS px, so at body size it is thicker than that ratio; contrast may ask for more (see *Accessibility*).
- **Glow:** the core is a narrow pale line along the stroke; the warm orange glow spreads about one stroke width on each side and fades out within the tube, never past the envelope. In the dark theme it reads stronger (*Light*, dark theme). A faint warm tint reaches the inner side of the glass and the top of the socket.
- **Glass:** the highlight band is a narrow soft streak along one side of every tube, the same side on all of them (towards the upper light), running most of the height; the dome has a faint bright rim. The glass adds no tint of its own. **Decision:** the highlight band never crosses the numeral's area at full strength; where the two meet, the band fades out, so it never lowers the numeral's contrast.
- **Mesh:** fine lines about a third of the stroke width, spaced about one stroke width apart, slightly lighter than the well so it is just visible when the tube is unlit. **Decision:** it is drawn only while its lines can be at least 1 CSS px wide and at least about 3 CSS px apart; below that (displays at or near body size) it is left out and the tube shows the well alone, rather than a grey wash or moiré.
- **Spacing:** tubes stand about a tenth of a tube width apart; groups are about half a tube width apart, with the separator dots centred in that gap at one third and two thirds of the numeral's height. **Decision:** the decimal dot is about two and a half stroke widths across, never under about 3 CSS px, plus its glow, so "98.6" never reads as "986".
- **Well and bezel:** the well is inset from the tubes by about a sixth of a tube width; the bezel is about a fifth of a tube width, its radius concentric with the well, its lighter rim on the top edge.
- **Where it sits:** on a `Card` module, typically under the title with a caption row below. On cream, teal, coral, orange and lilac modules the dark bezel stands out strongly; on an ink module its lighter rim separates it. On glass (smoked or milky), the opaque bezel is not blurred and reads as a solid object set into the glass; the clear tubes show the well behind them, never the blurred backdrop.

## Accessibility

- **Role and name** (**Decision**, as `FlipClock`): the root has `role="group"`, named by `label` or `aria-labelledby` (usually the card title). A consumer showing elapsed or remaining time may pass `role="timer"` instead.
- **Text alternative:** inside the root, the value as drawn (or `valueText` when given) is rendered once as visually hidden text that is always current and never live. Tubes, glyphs, mesh, sockets, separators, bezel and glass are `aria-hidden`.
- **Announcements** (**Decision**, the `FlipClock` rule): `announce` is `'off'` by default. `'polite'` adds a separate polite live region, rendered empty from the first render, written only when the throttle allows and emptied after it has spoken: a value is announced once it has stayed the same for about one second, and a value that keeps changing is announced at most once every five seconds, with its latest value.
- **Contrast:**
  - the numeral (text, drawn as graphics but read as text): its core and glow together reach 4.5:1 against the well seen through the glass, in both themes, measured on the stroke itself. **Risk:** a thin stroke makes the glow carry the contrast; if the fine stroke cannot reach 4.5:1 at small sizes, the stroke gets thicker, never the glow wider.
  - the mesh must not lower the numeral's contrast: it sits behind the glow and stays faint;
  - an unlit tube (a space) is decorative, but its envelope rim and socket stay visible so the tube count reads;
  - the decimal dot reaches 3:1 against the well; separators carry nothing the text alternative lacks.
- **Images of text (WCAG 1.4.5):** the drawn numerals cannot be restyled by the user, so the component suits short numeric readouts only; a long or essential reading also appears as real text. The stories show that use.
- **Forced colours:** glass, glows, the mesh and the highlight disappear. The well gets a system-colour border, each tube a thin system-colour outline, and numerals, decimal dots and separators are stroked in the system text colour (as `DotMatrix` lights its pixels), for the most legible digits.
- **Reduced motion and flashing:** as *Motion*.

## Out of scope

- Letters, symbols beyond `-`, `.` and `:`, and alphanumeric tubes (use `DotMatrix` for text and glyphs).
- Other glow colours, a size prop, round or bulb-shaped envelopes, and side-mounted tubes.
- Unlit numerals stacked behind the lit one, cycling through all numerals ("slot machine" effects), flicker, warm-up and power-off effects.
- Bar-graph tubes, segment displays and vacuum fluorescent displays.
- Reading the time, ticking, timers and countdown logic; a pause control (the consumer's job, see *Motion*).
- Locale-aware number formatting.
