# Dot matrix spec

> Status: draft · Source: operator's reference screenshot (2026-12-20) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-20 (its interactive machine: a square pixel screen showing an animated face), described in our own words. Statements marked **Decision** are fader-ui choices the reference does not show. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md) (the same public reference, viewed 2026-12-28, and the operator's decisions of that day); the amended statements are marked *visual-refresh*. · Gap: `dot-matrix`

Register: **instrument** (operator decision, 2026-12-20). It follows [visual-language.md](visual-language.md): *Dark glass*, *Light*, *Display pixels* (under *Light colours*), *Typography* (dot-matrix glyphs) and *Motion*.

## Purpose

A small pixel screen behind dark glass that shows a short text, a symbol or a piece of pixel art, still or animated: a status word, a counter, a mascot's face, a tiny chart. It gives a panel personality and a readout. It is not for body text or essential long content (that stays real text), not for a time on flaps (`FlipClock`), and not for a measured level (`LevelMeter`).

**Use** (*visual-refresh*). A dot matrix shows something that is not already printed next to it: it never repeats a count, a title or a status that sits in text beside it. In a showcase device it is the device's face: a large grid at the *large* pixel size, showing a bitmap or frames, in a module that it fills (visual-language *Scale and fill*). Nothing in the component changes for this: the thick bezel, the reflection band, bitmaps and frames are specified below.

## Anatomy

From back to front:

1. **Bezel**: a thick, rounded ink frame with a lighter rim and a short drop shadow. **Decision:** ink in both themes, like every display.
2. **Glass**: the dark glass screen with its soft reflection band across the upper part.
3. **Pixel grid**: every cell of the grid, visible when unlit as a dim cell of the glass.
4. **Lit pixels**: a bright core and a short halo that bleeds a little into the gaps around it.
5. **Text alternative**: not visible (see *Accessibility*).

Everything visible is decorative (`aria-hidden`); meaning comes from the text alternative.

**Decision:** the screen looks the same everywhere. Its bezel makes it a self-contained object, so it reads on a translucent glass surface and on a `Card` module alike. It does not know what it sits on and has no prop for it.

## Data model

- **Grid:** `columns` × `rows`, fixed by the consumer. **Decision:** default 60 × 11: one line of ten characters (a word, a short status, a time with seconds), with a blank row above and below the line.
- **Pixels:** **Decision:** square cells with slightly rounded corners (as in the reference).
- **Pixel size:** **Decision:** two sizes, *medium* (default; a capital is about one and a half times body text size) and *large* (twice the pitch). The screen's size is the grid times the pixel pitch.
- **Narrow container:** **Decision:** the screen never grows. In a container narrower than itself it scales down as a whole, keeping square pixels and its grid. It never reflows text or changes the column count.
- **Content**, one of:
  - **Text**, rendered with fader-ui's own pixel font (see *Pixel font*). Text aligns to the start (default), centre or end and is centred vertically. Without scrolling, line breaks stack lines while rows allow.
  - **Bitmap**: one frame of pixel art. **Decision:** given as rows of characters, one per pixel. `.` is unlit; `y`, `o` and `l` light the pixel in pale yellow, orange or lilac (*Display pixels*). Spaces are not accepted, because editors trim them. Any other character is drawn unlit and logs a development warning. A bitmap smaller than the grid is centred; a larger one is clipped.
  - **Frames**: a list of bitmaps played in order, with a frame duration (**Decision:** about 150 ms by default) and an optional duration per frame (to hold a blink, for example).
- **Colour:** text lights in one display colour, pale yellow by default (orange or lilac on request); a bitmap picks per pixel. No other colours and no brightness levels.
- **Scrolling text:** opt-in, **single line only**. **Decision:** while scrolling, a line break is shown as a space. When the text is wider than the grid, it enters from the inline end and moves one column per step towards the inline start (mirrored in a right-to-left container), at about 15 columns per second.
- **Playback:**
  - **Decision:** scrolling and frames play once and stop on the **final frame**. That is the last frame of a sequence, or, for scrolling text, the text at its start position.
  - Looping is opt-in.
  - A `playing` prop pauses and resumes.
  - A frame index can be set directly, for stories and visual tests.
  - State: `data-playing="true"` while advancing. `data-playing="false"` when paused, ended or under reduced motion. `data-ended` is present once the final frame is reached.
- **Timers:** **Decision:** internal timers are allowed for playback only: frame steps, scrolling and the flash guard's hold. The component never reads wall-clock time for its content (`components.md`, Behaviour).

### Pixel font

- **Decision:** monospaced, on a cell 5 columns wide and 9 rows tall:
  - 7 rows from the cap line to the baseline, holding capitals, digits and ascenders, with lowercase x-height at 5 rows;
  - 2 rows below the baseline for descenders (g, j, p, q, y).
- Glyphs advance by 6 columns (one blank column between them), so numerals are tabular.
- Lines are 10 rows apart (one blank row between them).
- **Decision:** version 1 covers printable ASCII plus a few symbols: arrows, check, cross, heart, note, bullet and degree. A character the font lacks shows a hollow box.
- It is a glyph table in code, not a font file (the clean-room standard requires an RFC before a font is bundled).
- The glyphs MUST be designed for fader-ui on this grid, not traced from an existing pixel font or character ROM. The Implementer PR records them as original work (rule 17).

## States and variants

- **Blank:** no content, the grid of unlit cells visible: a screen that is on but empty.
- **Still:** text or bitmap.
- **Playing / paused / ended:** as *Playback*. Paused and ended look like a still frame.
- **Overflowing text without scrolling:** clipped at the inline end, with the last visible glyph replaced by an ellipsis of three single pixels (**Decision**), so the cut is visible. Lines beyond the rows are dropped the same way.
- No hover, pressed, focus or disabled states: the screen is not interactive.

## Interaction and keyboard

None. The screen is not focusable and ignores the pointer. **Decision:** a consumer who wants a clickable screen (the reference changes the face when the screen is pressed) wraps it in a `Button`, which gives the name, focus and keyboard; the screen stays presentational inside it. Accessibility pattern: none (presentational with a text alternative, `accessibility.md` Behaviour 2).

## Motion

- Every change steps frame by frame, never tweened (*Motion*, dot-matrix change). Pixels switch with no fade.
- **Flash guard (WCAG 2.3.1):**
  - **Decision (flash guard, shared with `LevelMeter` and `DotMatrix`):** the component keeps the union of the lit cells (pixels, segments or holes) that turned on, turned off or changed colour during the last second, including the change about to be shown, measured in CSS px at the rendered size. While that union is larger than the WCAG small-area limit (about a quarter of a 341 × 256 CSS px field), each change is shown no sooner than about a third of a second after the previous one, so the display makes at most three changes in any one-second window; updates that arrive in between collapse into the latest one. Changes count whatever their colour or brightness, so the red-flash threshold is met as well.
  - The guard covers every source of change: frame steps, scrolling, frame-index changes from the consumer, and content swaps.
  - On the default grid at medium size and at the default text size, the whole screen is under the small-area limit, so the guard only acts on larger screens.
- **Reduced motion:** **Decision:** overrides `playing`. The screen shows the final frame directly and stays still: no scrolling, no frame playback, `data-playing="false"` and `data-ended` present. Overflowing text is clipped as above.

## Visual description

- **Grid:** the gap between pixels is about a fifth of the pixel size. Unlit cells are faint but visible, so the grid reads as a screen even when blank. A lit pixel's halo spreads into the gaps around it, so neighbouring lit pixels merge a little into a solid shape while the grid stays readable.
- **Glass and bezel:** the glass keeps an even margin of one to two pixel pitches around the grid. The bezel is thick, about a sixteenth of the screen's shorter side and never less than two pitches, with radii concentric with the glass.
- **Colours together:** pixel art may mix the three display colours in one frame. **Decision:** text uses one colour per screen.
- **Themes:** the glass and bezel stay dark in both themes; in the light theme the bezel shadow is softer and shorter, in the dark theme the pixels read stronger (*Light*, dark theme).

## Accessibility

- **Text content:** **Decision:** the full string is present as real, visually hidden text (even when scrolling or clipped), and the pixels are hidden, so screen readers read it in place. It changes when the text changes, not on each scroll step.
- **Bitmap or frames:** `role="img"` with an accessible name; it describes the picture or the whole animation ("Smiling face, blinking"), not each frame. Or the consumer marks it decorative, hiding it completely. **Decision:** the types require either a name or `decorative` for bitmap and frame content.
- **Live updates:** no live region by default; a consumer whose text is a status message may make it polite.
- **Images of text (WCAG 1.4.5):** pixel text cannot be resized or restyled by the user, so it suits short strings only (a word, a number); essential or long content also appears as real text. The stories show that use.
- **Contrast:** lit text pixels reach 4.5:1 against unlit cells and the glass; lit art pixels reach 3:1. All three display colours meet this on the glass, in both themes, and the reflection band never lowers it.
- **Colour:** a bitmap's meaning never rests on its colours alone (forced colours removes them, below).
- **Pause (WCAG 2.2.2):** any playback (once or looped) that runs for more than five seconds needs a pause path. At about 15 columns per second, a scrolling text of a few words already runs that long. The component exposes `playing`; the consumer MUST offer a visible control that drives it, and the stories show one. Reduced motion stops playback on its own (see *Motion*).
- **Forced colours:** **Decision:** glass, glows and the reflection disappear. The screen gets a system-colour border. Lit pixels use the system text colour on the system background, for the most legible text, rather than the highlight colour used for lit states elsewhere. Unlit cells are not drawn.

## Out of scope

- Accented and other non-ASCII letters: a later gap (the hollow box stands in until then). Scripts the font does not cover (non-Latin, right-to-left glyph shaping); right-to-left containers mirror alignment and scrolling only.
- Round dots, bezel screws and a third pixel size, to keep this gap within its size.
- Brightness levels, greyscale, and colours other than the three display colours.
- Drawing or editing pixels by the user, and pointer interaction on the screen.
- Loading fonts or images (GIF, PNG): content comes as text or character rows.
- Smooth (sub-pixel) scrolling, vertical scrolling and multi-line scrolling.
- Charts with axes and data mapping; a consumer can draw a tiny chart as a bitmap.
